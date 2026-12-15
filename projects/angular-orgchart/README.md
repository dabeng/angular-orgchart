# Angular OrgChart

Full API guide: [English](https://github.com/dabeng/angular-orgchart/blob/HEAD/docs/README.md) | [简体中文](https://github.com/dabeng/angular-orgchart/blob/HEAD/docs/README.zh-cn.md) | [繁體中文](https://github.com/dabeng/angular-orgchart/blob/HEAD/docs/README.zh-tw.md) · [Live demos](https://dabeng.github.io/angular-orgchart/)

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

`[data]` accepts nested records, unordered flat `parent_id` rows, grouped family arrays, graph records, or a native `HTMLUListElement`. `[data]` takes precedence over `options.data`. Pass a new input reference to change data or options. Options are partial patches, like `setOptions`; use explicit values to disable a setting. Navigation-only updates retain edits, focus and node elements. Layout updates may replace nodes; reacquire them after calling a method that rebuilds a branch. Input records are not mutated.

Use `(ready)` to receive the `ChartApi`, or read `api()` from a component reference after view initialization. `(nodeClick)` emits the clicked record. Original bubbling DOM events, including `nodedrop.orgchart` and `export-error.orgchart`, remain available on the host. Angular destroys the chart with its owning view. Server rendering emits an empty host; the interactive chart initializes in the browser.

For live Angular bindings, pass a template reference instead of an HTML string:

```html
<ng-template #person let-node><strong>{{ node.name }}</strong></ng-template>
<angular-orgchart [data]="team" [nodeTemplate]="person" />
```

`ChartOptions` and `ChartApi` are the typed option and method references. The default renderer escapes labels. The compatibility callback `options.nodeTemplate` accepts **trusted HTML only**; prefer Angular templates for application data. PNG export requires `window.html2canvas`; PDF additionally requires `window.jspdf.jsPDF` or `window.jsPDF`. Load the corresponding `html2canvas` and `jspdf` browser bundles only on pages that need export.

### New in 9.0.0

Pass a `GraphData` object to `[data]` for multiple managers, cross-level relationships or multiple roots:

```ts
const data = { nodes: [{ id: 'eng', name: 'Engineering' }, { id: 'lead', name: 'Project lead' }, { id: 'lin', name: 'Lin' }],
  edges: [{ from: 'eng', to: 'lin' }, { from: 'lead', to: 'lin', kind: 'project' }] };
const options: ChartOptions = { edgeTypes: { project: { label: 'Delivery', lineStyle: 'dashed' } } };
```

Use `getParents(node)`, `getEdges(filter?)` and `getGraph()` for graph inspection/export. An open path through any manager keeps a shared report visible. Graphs are top-down; tree drag and sibling editing do not apply. Change the graph structure with `init({ data })`. Use `updateNode(id, patch)` in either mode to update card content or business fields without replacing the Angular view.

Use `sortableSiblings: true` to reorder siblings by drag or `addSiblings(anchor, nodes, 'before' | 'after')` to insert an ordered batch. Tree controls respond to focus and Enter/Space; `keyboardNavigation: true` enables a roving card tab stop and arrow-key navigation. The included stylesheet provides green paper and white cards by default. Switch to `data-oc-theme="red"` or `"blue"` on the component or an ancestor, or customize `.orgchart` variables such as `--oc-line-color`, `--oc-selected-color`, `--oc-node-width` and `--oc-duration`.
