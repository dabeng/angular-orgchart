# Angular OrgChart

Full API guide: [English](https://github.com/dabeng/angular-orgchart/blob/HEAD/README.md) | [简体中文](https://github.com/dabeng/angular-orgchart/blob/HEAD/README.zh-cn.md) | [繁體中文](https://github.com/dabeng/angular-orgchart/blob/HEAD/README.zh-tw.md) · [Live demos](https://dabeng.github.io/angular-orgchart/)

Standalone organization and family charts for Angular 22.3 or later within Angular 22. The chart owns its interaction and layout code; no `orgchart`, jQuery, React, or Zone.js dependency is required. If you are upgrading from the legacy `NgModule` API, import `OrgChartComponent` directly and update your bindings as shown below.

```sh
npm install @dabeng/angular-orgchart
```

```ts
import { Component, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';

@Component({
  selector: 'team-chart', imports: [OrgChartComponent],
  template: `<angular-orgchart [data]="team" [options]="options" />`
})
export class TeamChart {
  readonly chart = viewChild.required(OrgChartComponent);
  readonly options: ChartOptions = { nodeContent: 'role', zoom: true, minimap: true };
  readonly team = { id: 'ops', name: 'Operations', children: [{ id: 'lead', name: 'Alex', role: 'Lead' }] };
  snapshot() { return this.chart().api()?.getHierarchy(true); }
}
```

`[data]` accepts nested records, unordered flat `parent_id` rows, grouped family arrays, or a native `HTMLUListElement`. `[data]` takes precedence over `options.data`. Pass a new input reference to change data or options. Options are partial patches, like `setOptions`; use explicit values to disable a setting. Navigation-only updates retain edits, focus and node elements. Layout updates may replace nodes; reacquire them after calling a method that rebuilds a branch. Input records are not mutated.

Use `(ready)` to receive the `ChartApi`, or read `api()` from a component reference after view initialization. `(nodeClick)` emits the clicked record. Original bubbling DOM events, including `nodedrop.orgchart` and `export-error.orgchart`, remain available on the host. Angular destroys the chart with its owning view. Server rendering emits an empty host; the interactive chart initializes in the browser.

For live Angular bindings, pass a template reference instead of an HTML string:

```html
<ng-template #person let-node><strong>{{ node.name }}</strong></ng-template>
<angular-orgchart [data]="team" [nodeTemplate]="person" />
```

`ChartOptions` and `ChartApi` are the typed option and method references. The default renderer escapes labels. The compatibility callback `options.nodeTemplate` accepts **trusted HTML only**; prefer Angular templates for application data. PNG export requires `window.html2canvas`; PDF additionally requires `window.jspdf.jsPDF` or `window.jsPDF`. Load the corresponding `html2canvas` and `jspdf` browser bundles only on pages that need export.

Use `.orgchart` CSS variables to customize the Angular-red default: `--oc-line-color`, `--oc-hover-color`, `--oc-control-color`, `--oc-control-hover-color`, `--oc-node-width`, `--oc-row-height`, and `--oc-duration`. The default stylesheet is included by the component.
