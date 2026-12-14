import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  signal,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { CODE_KEYWORDS, TYPE_DECLARATION_KEYWORDS } from '../../../shared/models/code-keywords';
import { CSS_PROPERTIES } from '../../../shared/models/css-properties';
import type { ICode } from '../../../shared/models/docs';
import type { TokenColor } from '../../../shared/models/token-color';

@Component({
  selector: 'docs-code',
  imports: [],
  templateUrl: './docs-code.html',
  styleUrl: './docs-code.scss',
  encapsulation: ViewEncapsulation.None,
})
export class DocsCode implements OnDestroy {
  @Input({ required: true })
  set url(file: ICode) {
    void this.loadCode(file);
  }

  @Input() showLineNumbers = true;

  @ViewChild('codeViewport')
  set codeViewportElement(element: ElementRef<HTMLDivElement> | undefined) {
    this.codeViewport = element?.nativeElement;
    this.observeCodeContent();
  }

  @ViewChild('codeContent')
  set codeContentElement(element: ElementRef<HTMLElement> | undefined) {
    this.codeContent = element?.nativeElement;
    this.observeCodeContent();
  }

  code = '';
  highlightedCode = '';
  language = '';
  lineCount = 0;
  expanded = false;
  hasOverflow = signal(false);
  copied = false;
  errorMessage = '';
  copyError = '';

  private loadedUrl = '';
  private codeViewport?: HTMLDivElement;
  private codeContent?: HTMLElement;
  private resizeObserver?: ResizeObserver;
  private requestId = 0;
  private copyFeedbackTimeout?: number;

  constructor(private readonly changeDetector: ChangeDetectorRef) {}

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.clearTimeout(this.copyFeedbackTimeout);
    }
    this.resizeObserver?.disconnect();
  }

  async loadCode(file: ICode): Promise<void> {
    const requestedUrl = file?.url.trim() || '';
    const url = requestedUrl
      ? /^[a-z][a-z\d+.-]*:/i.test(requestedUrl)
        ? requestedUrl
        : `/${requestedUrl.replace(/^\/+/, '')}`
      : '';
    const language =
      file?.lenguage ||
      url.split('?')[0].split('.').pop()?.toLowerCase() ||
      'text';

    if (url === this.loadedUrl && language === this.language) {
      return;
    }

    this.loadedUrl = url;
    const requestId = ++this.requestId;
    this.expanded = false;
    this.hasOverflow.set(false);
    this.code = '';
    this.lineCount = 0;
    this.errorMessage = '';
    this.copyError = '';
    this.highlightedCode = '';
    this.language = language;

    if (!url) {
      this.changeDetector.markForCheck();
      return;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Unable to load code (${response.status})`);
      }
      const code = await response.text();
      if (requestId !== this.requestId) {
        return;
      }
      this.code = code;
      this.highlightedCode = this.highlight(code);
      this.lineCount = code ? code.split(/\r?\n/).length : 0;
    } catch (error) {
      if (requestId !== this.requestId) {
        return;
      }
      this.errorMessage =
        error instanceof Error ? error.message : `Unable to load code from "${url}".`;
    } finally {
      if (requestId === this.requestId) {
        this.changeDetector.markForCheck();
      }
    }
  }

  async copyCode(): Promise<void> {
    if (!this.code || this.errorMessage) {
      return;
    }

    try {
      await navigator.clipboard.writeText(this.code);
      this.copied = true;
      this.copyError = '';
      this.changeDetector.markForCheck();
      window.clearTimeout(this.copyFeedbackTimeout);
      this.copyFeedbackTimeout = window.setTimeout(() => {
        this.copied = false;
        this.changeDetector.markForCheck();
      }, 1600);
    } catch (error) {
      this.copyError =
        error instanceof Error ? error.message : 'No se pudo copiar el codigo.';
      this.changeDetector.markForCheck();
    }
  }

  toggleExpanded(): void {
    this.expanded = !this.expanded;
  }

  get lineNumbers(): number[] {
    return Array.from({ length: this.lineCount }, (_, index) => index + 1);
  }

  private observeCodeContent(): void {
    if (!this.codeViewport || !this.codeContent || typeof ResizeObserver === 'undefined') {
      return;
    }

    this.resizeObserver ??= new ResizeObserver(() => {
      this.updateOverflow();
    });
    this.resizeObserver.observe(this.codeContent);
    this.updateOverflow();
  }

  private updateOverflow(): void {
    if (this.codeViewport) {
      this.hasOverflow.set(this.codeViewport.scrollHeight > 440);
    }
  }

  private highlight(source: string): string {
    const language = this.language;
    const isHtml = language === 'html';
    const isJson = language === 'json';
    const isCss = language === 'css' || language === 'scss';
    const output: string[] = [];
    let index = 0;
    let inMarkup = false;
    let expectTag = false;
    let previousWord = '';
    const identifier = isHtml || isCss ? /[\w$-]+/y : /[\w$]+/y;
    const number = /(?:0x[\da-f]+|\d+(?:\.\d+)?%?)/iy;
    let lastCssProperty = false;
    let inCssValue = false;

    const append = (value: string, color?: TokenColor) => {
      const escaped = this.escapeHtml(value);
      output.push(
        color
          ? `<span class="docs-code__token docs-code__token--${color}">${escaped}</span>`
          : escaped,
      );
    };

    const findQuotedEnd = (quote: string, start: number): number => {
      let end = start + 1;
      while (end < source.length) {
        if (source[end] === '\\') {
          end += 2;
        } else if (source[end] === quote) {
          return end + 1;
        } else {
          end++;
        }
      }
      return source.length;
    };

    const nextNonWhitespace = (start: number): string => {
      while (/\s/.test(source[start] || '') && start < source.length) {
        start++;
      }
      return source[start] || '';
    };

    while (index < source.length) {
      const remaining = source.slice(index);
      const current = source[index];

      if (isHtml && remaining.startsWith('<!--')) {
        const end = source.indexOf('-->', index + 4);
        const commentEnd = end === -1 ? source.length : end + 3;
        append(source.slice(index, commentEnd), 'comment');
        index = commentEnd;
        continue;
      }

      if (!isHtml && (remaining.startsWith('//') || remaining.startsWith('/*'))) {
        const end =
          remaining.startsWith('//')
            ? source.indexOf('\n', index)
            : source.indexOf('*/', index + 2);
        const commentEnd =
          end === -1
            ? source.length
            : remaining.startsWith('//')
              ? end
              : end + 2;
        append(source.slice(index, commentEnd), 'comment');
        index = commentEnd;
        continue;
      }

      if (isHtml && current === '<' && /[!?/a-z]/i.test(source[index + 1] || '')) {
        const closingTag = source[index + 1] === '/';
        const delimiter = closingTag ? '</' : '<';
        append(delimiter, 'tag-delimiter');
        index += delimiter.length;
        inMarkup = true;
        expectTag = true;
        continue;
      }

      if (isHtml && inMarkup) {
        if (/\s/.test(current)) {
          append(current);
          index++;
          continue;
        }
        if (source.startsWith('/>', index)) {
          append('/>', 'tag-delimiter');
          index += 2;
          inMarkup = false;
          expectTag = false;
          continue;
        }
        if (current === '>') {
          append(current, 'tag-delimiter');
          index++;
          inMarkup = false;
          expectTag = false;
          continue;
        }
        if (current === '=' || current === '/') {
          append(current, current === '=' ? 'operator' : 'tag-delimiter');
          index++;
          continue;
        }
        if (current === '"' || current === "'") {
          const end = findQuotedEnd(current, index);
          append(source.slice(index, end), 'string');
          index = end;
          continue;
        }
      } else if (!isHtml && (current === '"' || current === "'" || current === '`')) {
        const end = findQuotedEnd(current, index);
        const text = source.slice(index, end);
        const isJsonKey = isJson && nextNonWhitespace(end) === ':';
        const isObjectKey =
          !isJson &&
          !isCss &&
          nextNonWhitespace(end) === ':' &&
          /[\w$"']/.test(source[index - 1] || '');
        append(text, isJsonKey ? 'attribute' : isObjectKey ? 'attribute' : 'string');
        index = end;
        continue;
      }

      identifier.lastIndex = index;
      const wordMatch = identifier.exec(source);
      if (wordMatch) {
        const word = wordMatch[0];
        const end = identifier.lastIndex;
        let color: TokenColor = 'identifier';

        if (isHtml && inMarkup) {
          if (expectTag) {
            color = 'tag';
            expectTag = false;
          } else if (nextNonWhitespace(end) === '=') {
            color = 'attribute';
          }
        } else if (isCss) {
          const previousSignificant = source.slice(0, index).trimEnd().slice(-1);
          if (CSS_PROPERTIES.has(word.toLowerCase())) {
            color = 'css-property';
            lastCssProperty = true;
          } else if (nextNonWhitespace(end) === '{' || previousSignificant === '.') {
            color = 'css-selector';
            lastCssProperty = false;
          } else if (inCssValue) {
            color = 'css-value';
          }
        } else if (CODE_KEYWORDS.has(word)) {
          color = 'keyword';
        } else if (TYPE_DECLARATION_KEYWORDS.has(previousWord)) {
          color = 'type';
        } else if (nextNonWhitespace(end) === '(') {
          color = 'method';
        }

        append(word, color);
        previousWord = word;
        index = end;
        continue;
      }

      number.lastIndex = index;
      const numberMatch = number.exec(source);
      if (numberMatch) {
        append(numberMatch[0], 'number');
        index = number.lastIndex;
        continue;
      }

      if ((isCss || isJson) && current === '#') {
        const hex = /^#[\da-f]{3,8}\b/i.exec(remaining);
        if (hex) {
          append(hex[0], 'literal');
          index += hex[0].length;
          continue;
        }
      }

      if ('=+-*%<>!&|?:'.includes(current)) {
        append(current, 'operator');
        if (isCss && current === ':') {
          inCssValue = lastCssProperty;
          lastCssProperty = false;
        }
      } else if ('{}[](),.;'.includes(current)) {
        append(current, 'punctuation');
        if (isCss && (current === ';' || current === '{' || current === '}')) {
          inCssValue = false;
          lastCssProperty = false;
        }
      } else if (isCss && current === ':') {
        append(current, 'operator');
      } else if (isCss && current === '$') {
        append(current, 'literal');
      } else {
        append(current);
      }
      index++;
    }

    return output.join('');
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
