// TypeScript 4.6 (Angular 13) uses legacy node module resolution and cannot
// read the "exports" map in dynamsoft-document-viewer's package.json. Webpack
// does understand it, so declare the subpath here for type-checking only.
declare module 'dynamsoft-document-viewer/annotation' {
  import type { DDVPlugin } from 'dynamsoft-document-viewer';
  export const AnnotationPlugin: DDVPlugin;
}
