import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio/install' },
  {
    path: 'inicio',
    children: [
      {
        path: 'install',
        loadComponent: () =>
          import('./doc/inicio/doc-install/doc-install').then((component) => component.DocInstall),
        data: {
          menuSection: 'Inicio',
          menuTitle: 'Instalación',
        },
      },
      { path: '', pathMatch: 'full', redirectTo: 'install' },
    ],
  },
  {
    path: 'assets',
    children: [
      {
        path: 'colors',
        loadComponent: () =>
          import('./doc/assets/doc-colors/doc-colors').then((component) => component.DocColors),
        data: {
          menuSection: 'Assets',
          menuTitle: 'Colores',
        },
      },
      { path: '', pathMatch: 'full', redirectTo: 'colors' },
    ],
  },
  {
    path: 'utilidades',
    loadComponent: () =>
      import('./doc/utils/doc-page/doc-page').then((component) => component.DocPage),
    data: {
      title: 'Utilidades',
      description: 'Funciones y ayudas reutilizables para construir interfaces consistentes.',
      menuSection: 'Utilidades',
      menuTitle: 'Utilidades',
    },
  },
  {
    path: 'componentes',
    children: [
      {
        path: 'button',
        loadComponent: () =>
          import('./doc/components/doc-button/doc-button').then((component) => component.DocButton),
        data: {
          menuSection: 'Componentes',
          menuTitle: 'Button',
        },
      },
      {
        path: 'card',
        loadComponent: () =>
          import('./doc/components/doc-card/doc-card').then((component) => component.DocCard),
        data: {
          menuSection: 'Componentes',
          menuTitle: 'Card',
        },
      },
      { path: '', pathMatch: 'full', redirectTo: 'button' },
    ],
  },
  { path: '**', redirectTo: 'inicio/install' },
];
