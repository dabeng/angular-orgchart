![Angular OrgChart](../cover.jpg)

# Angular OrgChart [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](../projects/angular-orgchart/LICENSE) [![npm version](https://img.shields.io/npm/v/@dabeng/angular-orgchart)](https://www.npmjs.com/package/@dabeng/angular-orgchart)

[简体中文](./README.zh-cn.md) | [繁體中文](./README.zh-tw.md)

Angular 22 standalone library and interactive examples based on the MIT-licensed OrgChart v9.0.0 behavior. The interaction engine is part of this package, not an `orgchart` npm dependency. The public Angular API uses signal inputs, live `TemplateRef` views, outputs, and automatic teardown. This is a new major version, not a drop-in replacement for the Angular 8 NgModule API.

**Other versions:** [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vanilla JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart) · [React](https://github.com/dabeng/react-orgchart)

## Foreword

[jOrgChart](https://github.com/wesnolte/jOrgChart) used nested tables to draw a hierarchy. [OrgChart](https://github.com/dabeng/OrgChart) carried that idea forward with nested lists and native DOM rendering. The Angular component keeps that engine and provides Angular bindings for data, options and live node templates.

## Features

- Render JSON trees, flat records, HTML lists or grouped family data.
- Expand and collapse branches, choose among four directions, and mix horizontal, vertical and compact layouts.
- Pan, zoom or navigate a large chart with the minimap.
- Edit or drag nodes, then save the current structure as nested data or flat records.
- Customize nodes with Angular templates and export charts to PNG or PDF.

## What's new in 9.0.0

**Multiple managers without duplicate cards.** Bind a directed acyclic graph to `[data]`. An edge points from a manager to a report. IDs must be unique (including numeric/string equivalents); missing endpoints, duplicate edges and cycles are rejected. Records are copied. Parallel paths, multiple roots and disconnected nodes are supported.

```ts
import type { GraphData, ChartOptions } from '@dabeng/angular-orgchart';

const data: GraphData = {
  nodes: [{ id: 'eng', name: 'Engineering' }, { id: 'project', name: 'Project' }, { id: 'lin', name: 'Lin' }],
  edges: [{ from: 'eng', to: 'lin' }, { from: 'project', to: 'lin', kind: 'delivery' }]
};
const options: ChartOptions = { edgeTypes: { delivery: { label: 'Delivery', lineStyle: 'dashed' } } };
```

`dataFormat` defaults to `'auto'`; set `'tree'` or `'graph'` to disambiguate business fields. Graphs are top-down: no compact/vertical layout, reparenting or sibling sort. Click or focus a card to trace direct relationships, Escape to clear. Collapsing one manager only hides a report when no expanded path remains. `getParents(node)` returns **all** managers; `getParent(node)` is `null` for a shared report. Use `getGraph()` for a snapshot and `getEdges({ from, to, kind })` to filter (all keys optional). Tree snapshots cannot represent multiple parents. To change graph structure call `init({ data: nextGraph })`.

**Edit without losing position.** `updateNode(id, patch)` changes display or business fields, preserves the card and live Angular view, and emits `update.orgchart`. It returns the card, or `null` if not found. ID, layout and relationship fields cannot be patched. In a tree, `addSiblings(anchor, batch, 'before' | 'after')` inserts in input order. `sortableSiblings: true` enables same-manager edge drops; add `draggable: true` for center drops that change the manager. Existing `dropCriteria` and cancelable `nodedrop.orgchart` apply.

**Keyboard and color.** Controls appear on hover **or focus**, and support Enter/Space. Opt into `keyboardNavigation: true` in a tree for one card tab stop: ↑ manager, ↓ first visible report, ←/→ siblings, Enter/Space toggle reports. The stylesheet now uses green paper and white cards. Set `data-oc-theme="red"` or `"blue"` on `<angular-orgchart>` or an ancestor to switch palettes without rebuilding. Set it to `"green"` at the outer theme boundary for the default.

Try [multiple managers](https://dabeng.github.io/angular-orgchart/#/multi-parent), [matrix reporting](https://dabeng.github.io/angular-orgchart/#/matrix-reporting), [layered layout](https://dabeng.github.io/angular-orgchart/#/layered-layout), [keyboard navigation](https://dabeng.github.io/angular-orgchart/#/keyboard-navigation), [drag sorting](https://dabeng.github.io/angular-orgchart/#/sort-siblings), [sibling insertion](https://dabeng.github.io/angular-orgchart/#/insert-siblings) and [in-place editing](https://dabeng.github.io/angular-orgchart/#/update-node). Application examples: [joint ventures](https://dabeng.github.io/angular-orgchart/#/joint-ventures), [global reporting](https://dabeng.github.io/angular-orgchart/#/global-reporting), [service coverage](https://dabeng.github.io/angular-orgchart/#/service-coverage), [reorganization timeline](https://dabeng.github.io/angular-orgchart/#/reorg-timeline) and [bicycle bill of materials](https://dabeng.github.io/angular-orgchart/#/bicycle-parts).

## Installation

In a project using `@angular/core` and `@angular/common` compatible with `^22.3.0`, install the package below. Import the standalone component directly; no `NgModule`, jQuery or additional stylesheet is required.

```sh
npm install @dabeng/angular-orgchart
```

## Development

From the repository root, use Node.js 24.15+ (24.x) or another version supported by the workspace manifest:

```sh
npm ci
npm start
```

| Command | Result |
| --- | --- |
| `npm start` | Local Angular workbench at `http://localhost:4200/`; `/home.html` is the standalone Angular example. |
| `npm run build` | Publishable Angular Package Format library in `dist/angular-orgchart`, and production site in `dist/demo/browser`. |
| `npm test` | Original unit and DOM integration suites, plus Angular TestBed/Vitest component contracts. |
| `npm run test:pack` | Build and import the actual npm tarball without a browser. |
| `npm run test:examples` | Builds the public library, strictly template-checks all 58 standalone file sets in isolation and exercises representative interactions in Angular TestBed. |
| `npm run e2e` | Starts a local server, runs the Cypress browser suites, and stops the server. |

The legacy imperative pages in [test fixtures](../test/fixtures) are used by the separate Cypress compatibility server; Pages ships the Angular workbench and [standalone sources](../demo/source). To template-check the shipped sources and assets, build the library and demo site, then run `node test/standalone/check-sources.mjs --pages`.

## [Demos](https://dabeng.github.io/angular-orgchart/)

Choose an example in the left sidebar. The right side shows the live Angular preview and copyable **Standalone Angular usage**. Expand **Use this example in your app** for required scripts, providers and assets. Links below open the selected Angular example directly.

The illustrations below show the shared OrgChart layouts; use the linked Angular previews for live interactions.

- [Render a chart with 10,000 nodes](https://dabeng.github.io/angular-orgchart/#/10000-nodes)

![Render a chart with 10,000 nodes](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [Build a chart from an HTML list](https://dabeng.github.io/angular-orgchart/#/ul-datasource)

- [Build a chart from local JSON](https://dabeng.github.io/angular-orgchart/#/local-datasource)

- [Load flat records with `parent_id`](https://dabeng.github.io/angular-orgchart/#/flat-datasource)

Bind these rows to `[data]` directly; the engine resolves the parent references.

- [Pan and zoom the chart](https://dabeng.github.io/angular-orgchart/#/pan-zoom)

- [Draw the chart from bottom to top](https://dabeng.github.io/angular-orgchart/#/bottom2top)

- [Draw the chart from left to right](https://dabeng.github.io/angular-orgchart/#/left2right)

- [Draw the chart from right to left](https://dabeng.github.io/angular-orgchart/#/right2left)

- [Toggle left and right siblings independently](https://dabeng.github.io/angular-orgchart/#/toggle-sibs-resp)

- [Fetch the entire hierarchy from a remote source](https://dabeng.github.io/angular-orgchart/#/ajax-datasource)

- [Load relatives on demand](https://dabeng.github.io/angular-orgchart/#/ondemand-loading-data)

![Load relatives on demand](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

Fetch in the Angular application and pass the returned records to `ChartApi`. Expand/collapse does not fetch missing relations.

- [Customize a node with `createNode`](https://dabeng.github.io/angular-orgchart/#/option-createNode)

- [Export the chart as PNG](https://dabeng.github.io/angular-orgchart/#/export-chart)

- [Export a chart containing portraits](https://dabeng.github.io/angular-orgchart/#/export-chart-with-pictures)

![Export a chart containing portraits](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [Export the chart as PDF](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf)

Load html2canvas and jsPDF before downloading PDF.

- [Connect a chart to an OpenLayers map](https://dabeng.github.io/angular-orgchart/#/integrate-map)

The map preview needs network access to OpenStreetMap.

- [Add and remove nodes interactively](https://dabeng.github.io/angular-orgchart/#/edit-chart)

- [Edit a chart with mixed horizontal and vertical branches](https://dabeng.github.io/angular-orgchart/#/edit-hybrid-chart)

- [Change reporting lines by dragging nodes](https://dabeng.github.io/angular-orgchart/#/drag-drop)

- [Save the current hierarchy with `getHierarchy()`](https://dabeng.github.io/angular-orgchart/#/get-hierarchy)

- [Save the current hierarchy as flat records](https://dabeng.github.io/angular-orgchart/#/get-flat-datasource)

- [Color-code nodes by CSS class](https://dabeng.github.io/angular-orgchart/#/color-coded)

- [Switch to vertical layout from a given level](https://dabeng.github.io/angular-orgchart/#/vertical-level)

- [Collapse selected branches initially](https://dabeng.github.io/angular-orgchart/#/default-collapsed)

- [Expand descendants to a given depth](https://dabeng.github.io/angular-orgchart/#/expand-to-given-depth)

- [Refresh the chart with new data or options](https://dabeng.github.io/angular-orgchart/#/reload-data)

- [Render a custom node template](https://dabeng.github.io/angular-orgchart/#/custom-template)

Use an Angular `TemplateRef` through `[nodeTemplate]` for live bindings.

- [Place a node at a specific level](https://dabeng.github.io/angular-orgchart/#/level-offset)

![Place a node at a specific level](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [Use different widths for individual nodes](https://dabeng.github.io/angular-orgchart/#/nodes-of-different-widths)

![Use different widths for individual nodes](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [Adapt the chart to a narrow viewport](https://dabeng.github.io/angular-orgchart/#/responsive-design)

- [Drag nodes in a hybrid chart](https://dabeng.github.io/angular-orgchart/#/drag-drop-hybrid-chart)

- [Arrange only selected branches vertically](https://dabeng.github.io/angular-orgchart/#/data-prop-hybrid)

![Arrange only selected branches vertically](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [Replace built-in icons with Font Awesome](https://dabeng.github.io/angular-orgchart/#/custom-icons)

- [Pack a branch with many children into a compact layout](https://dabeng.github.io/angular-orgchart/#/data-prop-compact)

![Pack a branch with many children into a compact layout](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [Draw a family tree with spouse groups](https://dabeng.github.io/angular-orgchart/#/family-tree)

![Draw a family tree with spouse groups](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [Build the same family tree from flat records](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)

Convert rows to household groups before binding them. `family_id` is not interpreted by the ordinary flat-row loader.

- [Add custom property tags to a family tree](https://dabeng.github.io/angular-orgchart/#/familytree-custom-properties)

![Add custom property tags to a family tree](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [Navigate the chart with a minimap](https://dabeng.github.io/angular-orgchart/#/minimap)

![Navigate the chart with a minimap](https://dabeng.github.io/OrgChart/img/minimap.png)

- [Center the chart on the selected node](https://dabeng.github.io/angular-orgchart/#/center-on-selected-node)

- [Filter the chart by node name](https://dabeng.github.io/angular-orgchart/#/filter-node)

- [Highlight a reporting path](https://dabeng.github.io/angular-orgchart/#/report-path)

- [Highlight parents, children or siblings](https://dabeng.github.io/angular-orgchart/#/get-related-nodes)

- [Combine hybrid layout, depth, sibling toggles and navigation](https://dabeng.github.io/angular-orgchart/#/options-hybrid-navigation)

- [Combine compact layout, drop rules, pan and zoom](https://dabeng.github.io/angular-orgchart/#/options-compact-drag)

- [Combine horizontal layout, custom fields, templates and icons](https://dabeng.github.io/angular-orgchart/#/options-horizontal-template)

- [Combine bottom-to-top layout, navigation and PDF export](https://dabeng.github.io/angular-orgchart/#/options-export-navigation)

### How to start up demos locally

Run `npm start` and open [localhost:4200](http://localhost:4200/).

### Expand/collapse regression tests

Run the Cypress spec below to check expand/collapse on desktop and narrow screens, including keyboard controls and transition frames.

```sh
npm run e2e -- --spec test/cypress/e2e/demo-collapse.cy.js
```

### Family tree regression tests

Run the Cypress spec below to check spouse groups, ancestor and descendant visibility, and restoration after repeated toggles.

```sh
npm run e2e -- --spec test/cypress/e2e/family-tree.cy.js
```

## Usage

### Instantiation Statement

```ts
import { Component, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';

@Component({
	selector: 'team-chart', imports: [OrgChartComponent],
	template: `<angular-orgchart [data]="team" [options]="options" />`
})
export class TeamChart {
	readonly team = { id: 'ops', name: 'Operations', children: [{ id: 'lead', name: 'Alex', role: 'Lead' }] };
	readonly options: ChartOptions = { nodeContent: 'role', zoom: true, minimap: true };
	readonly chart = viewChild(OrgChartComponent);
	snapshot() { return this.chart()?.api()?.getHierarchy(true); }
}
```

### Angular bindings

| Binding | Contract |
| --- | --- |
| `[data]` | A `ChartSource`; takes precedence over `options.data`. Pass a new reference to load new data. Chart edits do not mutate your input records. |
| `[options]` | A `ChartOptions` patch. Replace the object and set explicit values (e.g. `zoom: false`); omitting a previous key does not reset it. |
| `[nodeTemplate]` | An Angular `TemplateRef<NodeContext>`; `let-node` receives the `ChartNode`. Bindings stay live. Takes precedence over `options.nodeTemplate`. |
| `(ready)` | Emits the `ChartApi` after the browser view initializes. `api()` on a component reference returns the same instance, or `null` before initialization. |
| `(nodeClick)` | Emits the clicked node's data, not a `MouseEvent` or DOM element. |

```html
<ng-template #person let-node><strong>{{ node.name }}</strong></ng-template>
<angular-orgchart [data]="team" [nodeTemplate]="person" />
```

The host stays empty during server rendering. Angular destroys the engine, listeners and embedded views when the component is removed. Prefer Angular templates for application data; the string-returning `options.nodeTemplate` inserts **trusted HTML only**.

The package exports `OrgChartComponent`, `NodeContext`, `ChartNode`, `ChartSource`, `ChartOptions`, `ChartApi`, `GraphData`, `GraphEdge`, `EdgeType`, `NodeId`, `NodePatch`, `SiblingPosition`, `Relation` and `Side`. `NodeContext` exposes the current node as `$implicit`. `(ready)` is a component output, not a notification on every rebuild; use `initCompleted` or `init.orgchart` for rebuilds. If both `[data]` and `[options]` are bound, keep changes to the datasource in `[data]`.

### Structure of Datasource

`ChartNode` is a record with application-defined fields. Put layout flags on the **node**; put the field *names* used to read labels and IDs in **options**. `ChartSource` accepts five shapes:

| Source | Shape and interpretation |
| --- | --- |
| Nested tree | One root object. Its `children` array holds its direct reports; omit it at leaves. See `team` above. |
| Flat rows | An array of records with `parent_id`; the root omits this field or sets it to `null`. Order is arbitrary; siblings retain input order. For example, `[{ id: 2, parent_id: 0, name: 'Alex' }, { id: 0, name: 'Ops' }]` has root `0`. |
| Grouped family | An array of groups, each containing one or more people. Put descendant groups in the appropriate member's `children`, e.g. `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`. [Family example](https://dabeng.github.io/angular-orgchart/#/family-tree). |
| HTML list | Pass a browser `HTMLUListElement`, not an HTML string or selector. The first root `li` supplies the label and `data-*` fields; nested `ul` elements supply children. [List example](https://dabeng.github.io/angular-orgchart/#/ul-datasource). |
| Directed acyclic graph | `{ nodes, edges }`, with `from` and `to` IDs on each edge. Shared reports are rendered once. |

#### Flat Arrays with parent_id

Bind these rows to `[data]` directly; the engine resolves the parent references:

```ts
readonly rows = [
  { id: 2, parent_id: 0, name: 'Support' },
  { id: 0, parent_id: null, name: 'Operations' }
];
```

```html
<angular-orgchart [data]="rows" />
```

Nonempty flat input must have exactly one root. The `nodeId` field must contain a nonempty string or finite number. `0` is valid; `1` and `'1'` identify the same node. Missing or duplicate IDs, missing parents, multiple roots and cycles are errors. An empty array renders no nodes.

### Data Props

| Node field | Effect |
| --- | --- |
| `id`, `name`, custom fields | By default `id` identifies the DOM node and `name` supplies the title. Give **every** node a unique ID to export its hierarchy. Fields such as `role` are available in templates and callbacks. |
| `collapsed`, `className` | `collapsed: true` initially hides this node's children. `className` adds CSS classes to this node, not to the whole chart. |
| `hybrid`, `compact` | `hybrid: true` lays out descendants vertically; `compact: true` packs a branch into a compact group. Vertical layout takes precedence. |
| `outsider` | Marks an outside member in a family group; grouping and descendants still come from the array structure. |
| `children` | Direct children in a tree, or descendant groups under the corresponding person in a family source. |
| `parent_id` | Only for flat rows; points to a parent by the configured `nodeId`. Use `null` or omit it for the root. |

### Options

Pass a `ChartOptions` object to `[options]` or `api.setOptions()`. A dash means no value is configured by default. See the [TypeScript signatures](../projects/angular-orgchart/src/lib/chart-api.ts) for callback types.

| Option | Type | Default | What it controls |
| --- | --- | --- | --- |
| `data` | `ChartSource` | — | A `ChartSource`. Use this or the higher-priority `[data]` input. |
| `dataFormat`<br>`edgeTypes` | `'auto' \| 'tree' \| 'graph'`<br>`Record<string, EdgeType>` | `'auto'`<br>— | Select tree/graph detection; declare typed edge labels and solid/dashed lines. |
| `sortableSiblings` | `boolean` | `false` | Enable ordered edge drops within a sibling list; independent of reparenting. |
| `keyboardNavigation` | `boolean` | `false` | Use one tree card tab stop with arrow navigation. |
| `nodeTitle`<br>`nodeContent`<br>`nodeId` | `string`<br>`string`<br>`string` | `'name'`<br>—<br>`'id'` | Field names, not literal labels. Set `nodeContent: 'role'` for a second line. The default renderer treats both labels as text. |
| `nodeTemplate`<br>`createNode` | `(data: ChartNode) => string`<br>`(node: HTMLElement, data: ChartNode) => void` | —<br>— | `nodeTemplate(data)` returns trusted HTML; it does not compile Angular bindings. `createNode(element, data)` runs per rendered node, after Angular template content is attached when used. Do not expect hover controls to exist yet. |
| `initCompleted` | `(chart: HTMLElement) => void` | — | `(chart: HTMLElement) => void` after the rendered chart is attached; unlike `(ready)`, it receives the DOM element, not the API. |
| `direction` | `'t2b' \| 'b2t' \| 'l2r' \| 'r2l'` | `'t2b'` | Top to bottom; alternatives: `'b2t'` bottom to top, `'l2r'` left to right, `'r2l'` right to left. Other values throw `RangeError`. |
| `visibleLevel` | `boolean \| number` | `999` | Initially expanded depth, root = level 1. `true` restores 999, `false` shows only level 1, `0` hides all nodes. Other numeric values must be nonnegative integers. |
| `verticalLevel`<br>`compact` | `number`<br>`boolean \| ((data: ChartNode) => boolean)` | —<br>— | Start vertical layout at a level (e.g. `3`); use `compact: true` for all branches or `(data) => boolean` to select branches. Node-level compact flags still apply. |
| `toggleSiblingsResp` | `boolean` | `false` | When enabled, left and right controls toggle siblings on their own side independently. |
| `pan`<br>`zoom`<br>`minimap` | `boolean`<br>`boolean`<br>`boolean` | `false`<br>`false`<br>`false` | Drag the background to pan; use the wheel or pinch to zoom. Drag the minimap viewport to navigate. Its wheel works even if main-chart zoom is off. |
| `zoomoutLimit`<br>`zoominLimit` | `number`<br>`number` | `0.5`<br>`7` | Inclusive min/max scale. Both must be positive and finite, minimum ≤ maximum, otherwise `RangeError`. |
| `draggable`<br>`drag`<br>`dropCriteria` | `boolean`<br>`boolean`<br>`(draggedNode: HTMLElement, dragZone: HTMLElement \| null, dropZone: HTMLElement) => boolean` | `false`<br>`false`<br>— | Enable node reparenting. `drag` is an alias; `draggable` wins in the same patch. `dropCriteria(draggedNode, oldParent, candidate)` receives DOM elements (`oldParent` may be `null`); return `false` to exclude a target. |
| `chartClass`<br>`icons` | `string`<br>`Partial<Record<Icon, string>>` | `''`<br>`oci` | Add classes to `.orgchart`; override individual icon class names without replacing the rest. Keys: `theme`, `parentNode`, `expandToUp`, `collapseToDown`, `collapseToLeft`, `expandToRight`, `backToCompact`, `backToLoose`, `collapsed`, `expanded`, `spinner`. |
| `exportButton`<br>`exportButtonName` | `boolean`<br>`string` | `false`<br>`'Export'` | Show the built-in download button next to the chart; change its label. An application button can call `api.export()` instead. |
| `exportFilename`<br>`exportFileextension`<br>`exportScale` | `string`<br>`Extension`<br>`number` | `'OrgChart'`<br>`'png'`<br>`2` | Base filename, `'png'` or `'pdf'`, and canvas resolution multiplier. Nonpositive scale falls back to `1`; increasing scale adds detail without enlarging the logical PDF page. |

### Methods

Get the `ChartApi` from `(ready)` or `chart().api()` as in the example. `chartContainer` is the host, `chart` the rendered `.orgchart` (nullable), and `options` the current read-only settings. Methods taking `node` expect a **rendered `.node` HTMLElement**, not a record, ID or selector. Here is an edit followed by a snapshot suitable for persistence:

```ts
import type { ChartApi } from '@dabeng/angular-orgchart';

function addAnalyst(api: ChartApi) {
	const parent = api.chart?.querySelector<HTMLElement>('#ops');
	if (!parent) return;
	api.addChildren(parent, [{ id: 'analyst', name: 'Morgan' }]);
	const rows = api.getFlatDatasource();
	if (typeof rows === 'string') throw new Error(rows);
	return rows;
}
```

#### Data and lifecycle contracts

The engine edits its own records, not your input. After branch rebuilds, reacquire affected node elements. For on-demand loading, fetch records in your application and then call `addChildren` or `addAncestors`; a hidden relation does not imply a server request.

For programmatic edits, use the methods in the table rather than moving DOM elements. To add peers to an ordinary root using the typed API, first call `addParent` and then call `addSiblings` with the now non-root node. The public `ChartApi` does not expose `moveNode()` or `expandToDepth()`; use drag-and-drop to reparent interactively, or supply a new datasource. Use `visibleLevel` to configure initial depth.

#### API reference

The signatures below use `ChartApi` types. Pass rendered `.node` elements for node parameters; a mutation may replace nodes in the affected branch.

| Method | Parameters, return value and behavior |
| --- | --- |
| `getParents(node)` | All parents of a card (tree or graph). |
| `getGraph()`, `getEdges(filter?)` | Graph snapshot and optionally filtered edges. Tree-only snapshots cannot represent shared reports. |
| `updateNode(id, patch)` | Update business fields in place. Returns the card or `null`; structural fields are rejected. |
| `addSiblings(anchor, batch, position)` | Insert a batch adjacent to the anchor without changing its parent. `position: 'before' \| 'after'`. |
| [`init(options?)`](#init), [`destroy()`](#destroy) | Rebuild with partial options, or tear down listeners, observers, generated controls and chart. Both return the API. `destroy()` is repeatable and sets `chart` to `null`; Angular normally handles it. |
| [`setOptions(patch)`](#setoptions), [`setOptions(key, value)`](#setoptions) | Return the API. Pan, zoom, minimap, zoom limits and export filename/extension/scale update in place. Data, layout and renderer options rebuild; reacquire DOM nodes afterward. |
| [`attachMinimap()`](#attachminimap), [`detachMinimap()`](#detachminimap), [`updateMinimap(forceRefresh?)`](#updateminimap) | Create/remove the overlay or synchronously refresh its viewport; pass `true` to redraw the preview nodes too. Normally use `setOptions('minimap', true)` to keep the setting in sync. Return `void`. |
| [`setChartScale(chart, multiplier, anchor?)`](#setchartscale) | Pass the rendered chart and a positive **relative** multiplier: `1.2` enlarges the current scale by 20%, within the limits. Optional `{ x, y }` in viewport coordinates stays fixed; defaults to the container center. Returns `void`. |
| [`addParent(currentRoot, data)`](#addparent) | Wrap the rendered root with one new parent record. |
| [`addAncestors(data, parentId)`](#addancestors) | Supply an ancestor tree and the ID **in that new tree** under which the existing root belongs. |
| [`addChildren(node, data)`](#addchildren), [`addDescendants(data, parent)`](#adddescendants) | Append child records (which may have descendants) or grouped family arrays to a rendered parent. Note the reversed argument order. |
| [`addSiblings(node, data)`](#addsiblings) | Add an array of peers at the rendered node's level. |
| [`removeNodes(node)`](#removenodes) | Remove this node and its whole subtree; removing a tree root tears down its chart. |
| [`getHierarchy(includeNodeData?)`](#gethierarchy) | By default returns IDs and children; pass `true` for node fields too. Family sources retain grouped arrays. A missing chart, empty chart or node without an ID returns an **error string**. |
| [`getFlatDatasource()`](#getflatdatasource) | A depth-first snapshot including hidden nodes; `parent_id` reflects the current parent, or `null` at roots. Same error strings as above. Family `family_id` values are generated per snapshot; use the [family converter](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource) to restore groups. |
| [`getParent(node)`](#getparent), [`getChildren(node)`](#getchildren), [`getSiblings(node)`](#getsiblings) | Direct relatives as DOM elements: one element or `null` for parent; arrays (possibly empty) for children and siblings. |
| [`getRelatedNodes(node, relation)`](#getrelatednodes), [`getNodeState(node, relation)`](#getnodestate) | Use `'parent'`, `'children'` or `'siblings'`. The first returns the corresponding element(s), even if hidden. The second returns `{ exist, visible }` for **loaded** relatives; `visible` is chart state, not whether the node is on screen. |
| [`hideParent(node)`](#hideparent), [`showParent(node)`](#showparent), [`hideChildren(node)`](#hidechildren), [`showChildren(node)`](#showchildren) | Collapse or reveal the related branch without removing its data. Return `void`. |
| [`hideSiblings(node, side?)`](#hidesiblings), [`showSiblings(node, side?)`](#showsiblings) | Act on both sides or pass `'left'` or `'right'` for one side. Return `void`. |
| [`export(filename?, extension?)`](#export) | Uses the option defaults. Returns `false` if busy or no chart is available; otherwise a promise that resolves to the rendered `HTMLCanvasElement` after download. Errors reject the promise and emit `export-error.orgchart`; handle them in the caller. |
| [`exportPNG(canvas, filename)`](#exportpng), [`exportPDF(canvas, filename, exportScale?)`](#exportpdf) | Download a canvas you already have. The filename excludes the extension. PDF scale defaults to `1` and accounts for canvas resolution when sizing the page. Return `void`. |

#### init

```ts
init(options?: ChartOptions): this
```

Rebuilds with the options patch and returns the API. Set `data` to replace the source; in a bound component, change the `[data]` reference instead so Angular and the chart agree.

```ts
api.init({ data: { id: 'ops', name: 'Operations' } });
```

#### destroy

```ts
destroy(): this
```

Releases the chart and sets `chart` to `null`. Returns the API; repeated calls are safe. Angular normally calls this when the component is destroyed.

#### setOptions

```ts
setOptions(options: ChartOptions): this
setOptions<Key extends keyof ChartOptions>(key: Key, value: ChartOptions[Key]): this
```

Return the API. Pan, zoom, minimap, zoom limits and export filename/extension/scale update in place. Data, layout and renderer options rebuild; reacquire DOM nodes afterward.

```ts
api.setOptions({ pan: true, zoom: true });
api.setOptions('minimap', true);
```

#### attachMinimap

```ts
attachMinimap(): void
```

Creates the minimap for the current chart. Returns `void`. Use `setOptions('minimap', true)` instead when the enabled state must persist.

#### detachMinimap

```ts
detachMinimap(): void
```

Removes the minimap overlay. Returns `void`. To update the option and the overlay together, use `setOptions('minimap', false)`.

#### updateMinimap

```ts
updateMinimap(forceRefresh?: boolean): void
```

Synchronously refreshes the viewport. Pass `true` to redraw preview nodes too. Returns `void`.

#### addAncestors

```ts
addAncestors(data: ChartNode, parentId: string | number): void
```

Supply an ancestor tree and the ID **in that new tree** under which the existing root belongs.

```ts
api.addAncestors({ id: 'company', name: 'Company' }, 'company');
```

#### addDescendants

```ts
addDescendants(data: ChartNode[] | ChartNode[][], parent: HTMLElement): void
```

Append child records (which may have descendants) or grouped family arrays to a rendered parent. Note the reversed argument order.

#### addParent

```ts
addParent(currentRoot: HTMLElement, data: ChartNode): void
```

Wrap the rendered root with one new parent record.

#### addSiblings

```ts
addSiblings(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

Add an array of peers at the rendered node's level.

#### addChildren

```ts
addChildren(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

Append child records (which may have descendants) or grouped family arrays to a rendered parent. Note the reversed argument order.

#### removeNodes

```ts
removeNodes(node: HTMLElement): void
```

Remove this node and its whole subtree; removing a tree root tears down its chart.

#### getHierarchy

```ts
getHierarchy(includeNodeData?: boolean): ChartNode | ChartNode[][] | string
```

By default returns IDs and children; pass `true` for node fields too. Family sources retain grouped arrays. A missing chart, empty chart or node without an ID returns an **error string**.

```ts
const tree = api.getHierarchy(true);
if (typeof tree === 'string') throw new Error(tree);
```

#### getFlatDatasource

```ts
getFlatDatasource(): ChartNode[] | string
```

A depth-first snapshot including hidden nodes; `parent_id` reflects the current parent, or `null` at roots. Same error strings as above. Family `family_id` values are generated per snapshot; use the [family converter](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource) to restore groups.

#### hideParent

```ts
hideParent(node: HTMLElement): void
```

Hides the parent branch above the given node without removing records. Returns `void`.

#### showParent

```ts
showParent(node: HTMLElement): void
```

Reveals the immediate parent of the given node. Returns `void`.

#### hideChildren

```ts
hideChildren(node: HTMLElement): void
```

Collapses descendants of the given node without removing their records. Returns `void`.

#### showChildren

```ts
showChildren(node: HTMLElement): void
```

Reveals the next child level of the given node. Returns `void`.

#### hideSiblings

```ts
hideSiblings(node: HTMLElement, direction?: Side): void
```

Act on both sides or pass `'left'` or `'right'` for one side. Return `void`.

#### showSiblings

```ts
showSiblings(node: HTMLElement, direction?: Side): void
```

Act on both sides or pass `'left'` or `'right'` for one side. Return `void`.

#### getNodeState

```ts
getNodeState(node: HTMLElement, relation: Relation): { exist: boolean; visible: boolean }
```

Pass a rendered node and a relation (`parent`, `children` or `siblings`). Returns `{ exist, visible }` for loaded nodes. Visibility is chart state, not whether a node is in the viewport.

```ts
const root = api.chart?.querySelector<HTMLElement>('.node');
if (root && api.getNodeState(root, 'children').exist) api.showChildren(root);
```

#### getRelatedNodes

```ts
getRelatedNodes(node: HTMLElement, relation: 'parent'): HTMLElement | null
getRelatedNodes(node: HTMLElement, relation: 'siblings' | 'children'): HTMLElement[]
```

For `parent`, returns one element or `null`; for `children` and `siblings`, returns an array. A hidden relation can still be returned.

#### getParent

```ts
getParent(node: HTMLElement): HTMLElement | null
```

Returns the direct parent `.node`, or `null` at a root.

#### getSiblings

```ts
getSiblings(node: HTMLElement): HTMLElement[]
```

Returns an array of other `.node` elements with the same parent; it may be empty.

#### getChildren

```ts
getChildren(node: HTMLElement): HTMLElement[]
```

Returns an array of direct child `.node` elements, including hidden elements. A leaf returns an empty array.

#### setChartScale

```ts
setChartScale(chart: HTMLElement, multiplier: number, anchor?: { x: number; y: number }): void
```

Pass the rendered chart and a positive **relative** multiplier: `1.2` enlarges the current scale by 20%, within the limits. Optional `{ x, y }` in viewport coordinates stays fixed; defaults to the container center. Returns `void`.

```ts
if (api.chart) api.setChartScale(api.chart, 1.2);
```

#### export

```ts
export(filename?: string, extension?: Extension): Promise<HTMLCanvasElement> | false
```

Uses the option defaults. Returns `false` if busy or no chart is available; otherwise a promise that resolves to the rendered `HTMLCanvasElement` after download. Errors reject the promise and emit `export-error.orgchart`; handle them in the caller.

Load the browser bundle providing `window.html2canvas` before exporting; PDF additionally needs `window.jspdf.jsPDF` or `window.jsPDF`. These are optional for chart rendering. See the [PDF demo](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf) for script order.

```ts
const result = api.export('team', 'pdf');
if (result !== false) await result;
```

#### exportPNG

```ts
exportPNG(canvas: HTMLCanvasElement, filename: string): void
```

Downloads an existing canvas as PNG. Pass a base filename without the extension. Returns `void`.

#### exportPDF

```ts
exportPDF(canvas: HTMLCanvasElement, filename: string, exportScale?: number): void
```

Downloads an existing canvas as PDF. Pass a base filename without extension and, optionally, its render scale (default `1`) to preserve logical page dimensions. Returns `void`.

### Events

Angular outputs are listed under [Angular bindings](#angular-bindings). For native bubbling events, use `api.chartContainer.addEventListener(...)`. Listening on the host survives internal chart replacements. Use the full event name, including `.orgchart`, and remove application-owned listeners when your view is destroyed.

| DOM event | When and what to read |
| --- | --- |
| `init.orgchart` | After a chart is rendered; `event.target` is the chart element. |
| `show-children.orgchart`, `hide-children.orgchart` | Emitted by the node's edge controls. Substitute `parent` or `siblings` for `children` to observe those controls. |
| `nodedrop.orgchart` | **Before** moving a node: `event.detail` contains `draggedNode`, `dragZone` (old parent) and `dropZone` (new parent). Call `event.preventDefault()` to veto the move. |
| `otherdropped.orgchart` | An external item was dropped; read `detail.draggedItem` and `detail.dropZone`. |
| `export-error.orgchart` | Rendering or download failed; the underlying exception is `detail.error`. |

Use `(ready)` to obtain the host and subscribe to native events. The engine dispatches `init.orgchart` asynchronously after inserting the chart. Use `(nodeClick)` for plain node selection instead of relying on internal DOM fields.

For example, bind `(ready)="listenForDrops($event)"` and scope your listener to the Angular view:

```ts
import { DestroyRef, inject } from '@angular/core';
import type { ChartApi } from '@dabeng/angular-orgchart';

// Members of the component that hosts <angular-orgchart>:
private readonly destroyRef = inject(DestroyRef);

listenForDrops(api: ChartApi) {
	const listeners = new AbortController();
	api.chartContainer.addEventListener('nodedrop.orgchart', (event) => {
		if (event instanceof CustomEvent && event.detail.dropZone.id === 'restricted') {
			event.preventDefault();
		}
	}, { signal: listeners.signal });
	this.destroyRef.onDestroy(() => listeners.abort());
}
```

### Tips

For styling, set CSS variables on `.orgchart` in the application's global stylesheet: `--oc-node-width`, `--oc-row-height`, `--oc-line-color`, `--oc-hover-color`, `--oc-control-color`, `--oc-control-hover-color`, `--oc-duration`. A node's `className` is useful for department colors. Expand/collapse controls appear on hover or focus; a focused control accepts Enter or Space.

#### How do I hide the default expand/collapse arrows?

Set `chartClass: 'noncollapsable'` in `[options]` to hide the edge controls without removing chart data.

#### Why can’t I see the chart after panning?

Collapsing a branch does not reset its transform. Clear the transform and update the minimap to reset the view:

```ts
if (api.chart) {
  api.chart.style.transform = '';
  api.updateMinimap();
}
```

## Browser Compatibility

Use a modern browser supported by [Angular](https://angular.dev/reference/versions#browser-support), with CSS `:has()` and the DOM APIs required by the chart. The Cypress suite checks chart behavior in a real browser. Internet Explorer is not supported. The chart initializes in the browser; server rendering leaves the host empty.
