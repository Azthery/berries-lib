import { Component, input } from '@angular/core';
import { Route, RouterLink, RouterLinkActive, Routes } from '@angular/router';
import { routes } from '../../../app.routes';

interface MenuLink {
  title: string;
  url: string;
}

interface MenuSection {
  title: string;
  links: MenuLink[];
}

@Component({
  selector: 'app-menu-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-sidebar.html',
  styleUrl: './menu-sidebar.scss',
})
export class MenuSidebar {
  public readonly open = input(false);
  public readonly sections = this.buildSections(routes);

  private buildSections(appRoutes: Routes): MenuSection[] {
    const sections = new Map<string, MenuLink[]>();

    const visit = (routeList: Route[], parentPath = ''): void => {
      for (const route of routeList) {
        if (!route.path) {
          if (route.children) {
            visit(route.children, parentPath);
          }
          continue;
        }

        const url = parentPath
          ? `${parentPath}/${route.path}`.replace(/\/+/g, '/')
          : `/${route.path}`;
        const sectionTitle = route.data?.['menuSection'] as string | undefined;
        const linkTitle = route.data?.['menuTitle'] as string | undefined;

        if (sectionTitle && linkTitle) {
          const sectionLinks = sections.get(sectionTitle) ?? [];
          sectionLinks.push({ title: linkTitle, url });
          sections.set(sectionTitle, sectionLinks);
        }

        if (route.children) {
          visit(route.children, url);
        }
      }
    };

    visit(appRoutes);

    return Array.from(sections, ([title, links]) => ({ title, links }));
  }
}
