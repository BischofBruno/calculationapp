import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'exercise-reihen1/:reihe',
    renderMode: RenderMode.Server  // oder RenderMode.Client
  },

  {
    path: 'exercise-reihen2/:reihe',
    renderMode: RenderMode.Server  // oder RenderMode.Client
  },
  
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
