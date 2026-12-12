export interface IDoc {
  title: string;
  description: string;
  section?: 'Inicio' | 'Assets' | 'Utilidades' | 'Componentes';
  import: string;
  code: ICode[];
  attributes: IAttribute[] | IAttribute;
}

export interface ICode {
  name: string;
  url: string;
  lenguage: 'ts' | 'html' | 'scss' | 'css' | 'js' | 'json';  
}

export interface IAttribute {
  name: string;
  description: string;
  type: string;
  default: string;
  requered?: boolean;
}