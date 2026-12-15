![Angular OrgChart](../cover.jpg)

# Angular OrgChart [![许可证：MIT](https://img.shields.io/badge/license-MIT-blue)](../projects/angular-orgchart/LICENSE) [![npm 版本](https://img.shields.io/npm/v/@dabeng/angular-orgchart)](https://www.npmjs.com/package/@dabeng/angular-orgchart)

[繁體中文](./README.zh-tw.md) | [English](./README.md)

适用于 Angular 22 的独立组织架构图和家谱组件。布局和交互引擎随包发布，不依赖 jQuery 或 `orgchart`。这一版沿用了原版 OrgChart v9.0.0 的交互，但 Angular 的入口是独立组件，不是旧版 Angular 8 的 NgModule。

**其他版本:** [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vanilla JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart) · [React](https://github.com/dabeng/react-orgchart)

## 写在前面的话

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用嵌套表格绘制层级，[OrgChart](https://github.com/dabeng/OrgChart) 延续这一思路，改用嵌套列表和原生 DOM。Angular 版保留原有引擎，并通过组件绑定提供数据、配置和实时节点模板。

## 功能特性

- 支持 JSON 树、扁平记录、HTML 列表和分组家谱。
- 支持展开和折叠、四个布局方向，以及横向、纵向和紧凑混排。
- 使用平移、缩放和小地图浏览大型图表。
- 编辑或拖放节点，再将当前结构保存为树或扁平记录。
- 用 Angular 模板自定义节点，可将组织图导出为 PNG 或 PDF。

## 9.0.0 新功能

**一个人可以有多位经理，无须重复节点。** 将有向无环图绑定到 `[data]`；每条边从经理指向下属。支持多个根、跨层关系及孤立节点。节点 ID 必须唯一，数字与同值字符串视为同一 ID；缺失端点、重复边及环路会被拒绝。

```ts
import type { GraphData, ChartOptions } from '@dabeng/angular-orgchart';
const data: GraphData = {
  nodes: [{ id: 'eng', name: '工程部' }, { id: 'project', name: '项目组' }, { id: 'lin', name: '小林' }],
  edges: [{ from: 'eng', to: 'lin' }, { from: 'project', to: 'lin', kind: 'delivery' }]
};
const options: ChartOptions = { edgeTypes: { delivery: { label: '项目交付', lineStyle: 'dashed' } } };
```

`dataFormat` 默认为 `'auto'`；业务字段同名时可显式选择 `'tree'` 或 `'graph'`。图采用自上而下的布局，不支持紧凑/纵向布局、拖动换主管或同级排序。点击或聚焦卡片会突出直接关系，按 Escape 取消。只要还有一条展开的路径，共享下属就不会被隐藏。用 `getParents(node)` 获取所有经理；多位经理时 `getParent(node)` 返回 `null`。用 `getGraph()` 导出节点和边，或用 `getEdges({ from, to, kind })` 筛选边（各字段均可省略）。修改结构后调用 `init({ data: nextGraph })`，不要使用树形快照保存多父关系。

`updateNode(id, patch)` 原位更新显示或业务字段，保留卡片和 Angular 模板视图，触发 `update.orgchart` 并返回卡片；找不到时返回 `null`。不能修改 ID、布局及关系字段。在树中，`addSiblings(anchor, batch, 'before' | 'after')` 按输入顺序插入同级节点。`sortableSiblings: true` 允许拖到同级卡片边缘排序；另设 `draggable: true` 可拖到中央更换主管。`dropCriteria` 和可取消的 `nodedrop.orgchart` 仍然生效。

控件在悬停或聚焦时出现，支持 Enter/空格键。树可选 `keyboardNavigation: true`：Tab 进入或离开卡片区，上/下访问主管或第一个可见下属，左/右访问同级，Enter/空格展开或折叠。默认主题为绿色网格纸和白色卡片。在组件或其外层设置 `data-oc-theme="red"` 或 `"blue"` 可原位切换配色。

示例：[多位经理](https://dabeng.github.io/angular-orgchart/#/multi-parent)、[矩阵汇报](https://dabeng.github.io/angular-orgchart/#/matrix-reporting)、[分层布局](https://dabeng.github.io/angular-orgchart/#/layered-layout)、[键盘导航](https://dabeng.github.io/angular-orgchart/#/keyboard-navigation)、[拖动排序](https://dabeng.github.io/angular-orgchart/#/sort-siblings)、[插入同级](https://dabeng.github.io/angular-orgchart/#/insert-siblings)、[原位编辑](https://dabeng.github.io/angular-orgchart/#/update-node)。业务场景：[合资持股](https://dabeng.github.io/angular-orgchart/#/joint-ventures)、[全球汇报](https://dabeng.github.io/angular-orgchart/#/global-reporting)、[服务覆盖](https://dabeng.github.io/angular-orgchart/#/service-coverage)、[重组时间线](https://dabeng.github.io/angular-orgchart/#/reorg-timeline)、[自行车物料清单](https://dabeng.github.io/angular-orgchart/#/bicycle-parts)。

## 安装

在 `@angular/core` 和 `@angular/common` 满足 `^22.3.0` 的项目中安装下方的包。直接导入独立组件，无需 `NgModule`、jQuery 或额外的样式表。

```sh
npm install @dabeng/angular-orgchart
```

## 开发

在仓库根目录使用 Node.js 24.15+（24.x），或根包声明的其他兼容版本：

```sh
npm ci
npm start
```

| 命令 | 结果 |
| --- | --- |
| `npm start` | 在 `http://localhost:4200/` 运行 Angular 演示站点；`/home.html` 是独立 Angular 示例。 |
| `npm run test:pack` | 构建实际 npm 压缩包，并在没有浏览器的环境中导入。 |
| `npm run test:examples` | 构建公共库，对每个独立示例的文件单独进行严格的 Angular 模板检查，再测试编辑、筛选、按需加载等交互。 |
| `npm run build` | 库输出至 `dist/angular-orgchart`，示例站点输出至 `dist/demo/browser`。 |
| `npm test`、`npm run e2e` | 前者运行单元、DOM 集成和 Angular 组件测试；后者启动本地服务并运行 Cypress 浏览器测试。 |

[测试夹具](../test/fixtures)中的旧命令式页面仅供 Cypress 的兼容性服务使用；Pages 发布的是 Angular 演示站点及[独立示例源码](../demo/source)。要检查发布产物中的模板和资源，先构建库和演示站点，再运行 `node test/standalone/check-sources.mjs --pages`。

## [在线示例](https://dabeng.github.io/angular-orgchart/)

在左侧目录选择示例，右侧显示交互预览和可复制的 **Standalone Angular usage**。展开 **Use this example in your app** 查看示例需要的脚本、提供器和资源。下列链接可直接打开对应的 Angular 示例。

配图用于说明各版本共有的 OrgChart 布局，实际交互请打开对应的 Angular 示例。

- [渲染包含 10,000 个节点的组织图](https://dabeng.github.io/angular-orgchart/#/10000-nodes)

![渲染包含 10,000 个节点的组织图](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 列表生成组织图](https://dabeng.github.io/angular-orgchart/#/ul-datasource)

- [用本地 JSON 生成组织图](https://dabeng.github.io/angular-orgchart/#/local-datasource)

- [载入带 `parent_id` 的扁平记录](https://dabeng.github.io/angular-orgchart/#/flat-datasource)

把记录直接绑定到 `[data]`；非空数组必须恰有一个根，其 `parent_id` 省略或设为 `null`。

- [平移和缩放组织图](https://dabeng.github.io/angular-orgchart/#/pan-zoom)

- [从下到上绘制](https://dabeng.github.io/angular-orgchart/#/bottom2top)

- [从左到右绘制](https://dabeng.github.io/angular-orgchart/#/left2right)

- [从右到左绘制](https://dabeng.github.io/angular-orgchart/#/right2left)

- [分别展开和折叠左右同级节点](https://dabeng.github.io/angular-orgchart/#/toggle-sibs-resp)

- [从远程数据源获取完整层级](https://dabeng.github.io/angular-orgchart/#/ajax-datasource)

- [按需加载关联节点](https://dabeng.github.io/angular-orgchart/#/ondemand-loading-data)

![按需加载关联节点](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

由 Angular 应用发起请求，再用 `ChartApi` 加入返回的记录；展开和折叠不会请求尚未加载的关系。

- [用 `createNode` 自定义节点](https://dabeng.github.io/angular-orgchart/#/option-createNode)

- [将组织图导出为 PNG](https://dabeng.github.io/angular-orgchart/#/export-chart)

- [导出带头像的组织图](https://dabeng.github.io/angular-orgchart/#/export-chart-with-pictures)

![导出带头像的组织图](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [将组织图导出为 PDF](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf)

下载 PDF 前加载 html2canvas 和 jsPDF。

- [将组织图与 OpenLayers 地图联动](https://dabeng.github.io/angular-orgchart/#/integrate-map)

地图预览需要访问 OpenStreetMap。

- [交互式添加和删除节点](https://dabeng.github.io/angular-orgchart/#/edit-chart)

- [编辑横向与纵向混排的组织图](https://dabeng.github.io/angular-orgchart/#/edit-hybrid-chart)

- [拖放节点以调整汇报关系](https://dabeng.github.io/angular-orgchart/#/drag-drop)

- [用 `getHierarchy()` 保存当前层级](https://dabeng.github.io/angular-orgchart/#/get-hierarchy)

- [将当前层级保存为扁平记录](https://dabeng.github.io/angular-orgchart/#/get-flat-datasource)

- [用 CSS 类给节点分类着色](https://dabeng.github.io/angular-orgchart/#/color-coded)

- [从指定层级改为垂直布局](https://dabeng.github.io/angular-orgchart/#/vertical-level)

- [初始折叠指定分支](https://dabeng.github.io/angular-orgchart/#/default-collapsed)

- [将后代节点展开到指定深度](https://dabeng.github.io/angular-orgchart/#/expand-to-given-depth)

- [用新数据或选项刷新组织图](https://dabeng.github.io/angular-orgchart/#/reload-data)

- [使用自定义节点模板](https://dabeng.github.io/angular-orgchart/#/custom-template)

通过 `[nodeTemplate]` 传入 Angular `TemplateRef`，保留实时绑定。

- [将节点放在特定层级](https://dabeng.github.io/angular-orgchart/#/level-offset)

![将节点放在特定层级](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [设置不同的节点宽度](https://dabeng.github.io/angular-orgchart/#/nodes-of-different-widths)

![设置不同的节点宽度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [让组织图适应窄屏](https://dabeng.github.io/angular-orgchart/#/responsive-design)

- [在混合布局中拖放节点](https://dabeng.github.io/angular-orgchart/#/drag-drop-hybrid-chart)

- [只垂直排列选定的分支](https://dabeng.github.io/angular-orgchart/#/data-prop-hybrid)

![只垂直排列选定的分支](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [用 Font Awesome 替换内置图标](https://dabeng.github.io/angular-orgchart/#/custom-icons)

- [紧凑排列含有大量子节点的分支](https://dabeng.github.io/angular-orgchart/#/data-prop-compact)

![紧凑排列含有大量子节点的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [绘制包含配偶分组的家谱](https://dabeng.github.io/angular-orgchart/#/family-tree)

![绘制包含配偶分组的家谱](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [从扁平记录构建同一棵家谱树](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)

先把扁平记录转成家庭分组再绑定。普通扁平数据加载器不会根据 `family_id` 分组。

- [在家谱中显示自定义属性标签](https://dabeng.github.io/angular-orgchart/#/familytree-custom-properties)

![在家谱中显示自定义属性标签](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地图浏览组织图](https://dabeng.github.io/angular-orgchart/#/minimap)

![用小地图浏览组织图](https://dabeng.github.io/OrgChart/img/minimap.png)

- [将选中的节点居中显示](https://dabeng.github.io/angular-orgchart/#/center-on-selected-node)

- [按名称筛选节点](https://dabeng.github.io/angular-orgchart/#/filter-node)

- [突出显示汇报路径](https://dabeng.github.io/angular-orgchart/#/report-path)

- [突出显示父、子或同级节点](https://dabeng.github.io/angular-orgchart/#/get-related-nodes)

- [搭配混合布局、展开深度、同级切换与导航](https://dabeng.github.io/angular-orgchart/#/options-hybrid-navigation)

- [搭配紧凑布局、拖放规则、平移和缩放](https://dabeng.github.io/angular-orgchart/#/options-compact-drag)

- [搭配横向布局、自定义字段、模板和图标](https://dabeng.github.io/angular-orgchart/#/options-horizontal-template)

- [搭配自下而上布局、导航与 PDF 导出](https://dabeng.github.io/angular-orgchart/#/options-export-navigation)

### 在本地运行示例

运行 `npm start`，然后打开 [localhost:4200](http://localhost:4200/) 。

### 展开与折叠回归测试

运行下方单个 Cypress 测试文件，检查桌面和窄屏下的展开和折叠交互，包括键盘操作及过渡中间帧。

```sh
npm run e2e -- --spec test/cypress/e2e/demo-collapse.cy.js
```

### 家谱回归测试

运行下方单个 Cypress 测试文件，检查配偶分组、祖先和后代的可见性以及反复切换后的恢复。

```sh
npm run e2e -- --spec test/cypress/e2e/family-tree.cy.js
```

## 使用

### 实例化组织结构图

```ts
import { Component, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';

@Component({
  selector: 'team-chart', imports: [OrgChartComponent],
  template: `<angular-orgchart [data]="team" [options]="options" />`
})
export class TeamChart {
  readonly team = { id: 'ops', name: '运营部', children: [{ id: 'lead', name: '陈宇', role: '主管' }] };
  readonly options: ChartOptions = { nodeContent: 'role', zoom: true, minimap: true };
  readonly chart = viewChild(OrgChartComponent);
  snapshot() { return this.chart()?.api()?.getHierarchy(true); }
}
```

### 组件绑定

| 绑定 | 类型及行为 |
| --- | --- |
| `[data]` | `ChartSource`。优先于 `options.data`。加载新数据时传入新的对象或数组引用；图上的编辑不会回写原始节点。 |
| `[options]` | `ChartOptions`，按变更项合并。替换对象并传入明确的值，例如 `zoom: false`；只删除旧键不会重置该设置。 |
| `[nodeTemplate]` | `TemplateRef<NodeContext>`。`let-node` 接收当前 `ChartNode`，支持 Angular 绑定和事件；优先于 `options.nodeTemplate`。 |
| `(ready)` | 浏览器视图初始化后发出 `ChartApi`。也可在组件引用上调用 `api()`；初始化之前为 `null`。 |
| `(nodeClick)` | 发出被点击节点的数据记录，不是 `MouseEvent`，也不是 DOM 元素。 |

```html
<ng-template #person let-node><strong>{{ node.name }}</strong></ng-template>
<angular-orgchart [data]="team" [nodeTemplate]="person" />
```

服务端渲染时宿主元素为空，交互在浏览器中初始化。组件销毁时会清理图表、监听器和嵌入视图。展示应用数据优先使用 Angular 模板；返回字符串的 `options.nodeTemplate` 只适合**可信 HTML**。

### 数据源示例

包入口导出 `OrgChartComponent`、`NodeContext`、`ChartNode`、`ChartSource`、`ChartOptions`、`ChartApi`、`GraphData`、`GraphEdge`、`EdgeType`、`NodeId`、`NodePatch`、`SiblingPosition`、`Relation` 和 `Side`。`NodeContext.$implicit` 是当前节点；`(ready)` 只在组件初始化时发出，后续重建用 `initCompleted` 或 `init.orgchart` 观察。如果同时绑定 `[data]` 和 `[options]`，建议只通过 `[data]` 更新数据源。

`ChartNode` 可以携带业务字段。决定某个节点如何排列的标志写在**节点记录**上；用哪个字段作为标题或 ID 则写在**配置选项**里。`ChartSource` 支持五种结构：

| 类型 | 写法与规则 |
| --- | --- |
| 嵌套树 | 一个根对象，`children` 是直接子节点数组，叶子可省略它。见上方的 `team`。 |
| 扁平记录 | 一维数组通过 `parent_id` 关联父节点。根节点省略该字段或设为 `null`。例如 `[{ id: 2, parent_id: 0, name: '陈宇' }, { id: 0, name: '运营部' }]` 的根是 `0`。子节点可以先出现，同级保留输入顺序。 |
| 分组家谱 | 外层数组包含家庭组，每组可有一人或多人。后代的分组放在对应成员的 `children` 内，例如 `[[{ id: 'a', name: '甲' }, { id: 'b', name: '乙', children: [[{ id: 'c', name: '丙' }]] }]]`。见[家谱示例](https://dabeng.github.io/angular-orgchart/#/family-tree)。 |
| HTML 列表 | 传浏览器中的 `HTMLUListElement`，不是 HTML 字符串或选择器。首个根 `li` 的文本和 `data-*` 属性形成记录，嵌套 `ul` 表示子节点。见[列表示例](https://dabeng.github.io/angular-orgchart/#/ul-datasource)。 |
| 有向无环图 | `{ nodes, edges }`，边的 `from` 和 `to` 对应节点 ID。共享下属只绘制一次。 |

#### 带 parent_id 的扁平数组

把以下记录直接绑定到 `[data]`，引擎会解析父节点引用：

```ts
readonly rows = [
  { id: 2, parent_id: 0, name: 'Support' },
  { id: 0, parent_id: null, name: 'Operations' }
];
```

```html
<angular-orgchart [data]="rows" />
```

非空扁平数组必须恰有一个根。`nodeId` 指定的字段必须是非空字符串或有限数值；`0` 合法，`1` 和 `'1'` 视为同一 ID。缺少 ID、重复 ID、找不到父节点、多根或存在环都会报错。空数组不渲染节点。

### 数据属性

| 节点字段 | 作用 |
| --- | --- |
| `id`、`name`、业务字段 | 默认以 `id` 标识节点、以 `name` 显示标题。要导出结构，请给**每个节点**分配唯一 ID。模板和回调可读取 `role` 等业务字段。 |
| `collapsed`、`className` | `collapsed: true` 初始隐藏该节点的子节点；`className` 把 CSS 类加在该节点上，而不是整张图上。 |
| `hybrid`、`compact` | `hybrid: true` 将后代纵向排列；`compact: true` 将分支紧凑排列。两者同时适用时，纵向布局优先。 |
| `outsider` | 标记家谱组中的外部成员；组和后代关系仍由数组结构决定。 |
| `children` | 树中的直接子节点，或家谱中对应成员的后代分组。 |
| `parent_id` | 仅用于扁平记录；按配置的 `nodeId` 指向父节点。根节点应设为 `null` 或省略此字段。 |

### 选项

将 `ChartOptions` 传给 `[options]` 或 `api.setOptions()`。下表的“未设”表示默认没有配置该值。可对照[完整类型声明](../projects/angular-orgchart/src/lib/chart-api.ts)。

| 选项 | 类型 | 默认值 | 含义 |
| --- | --- | --- | --- |
| `data` | `ChartSource` | — | 图表数据源。如果同时传入组件的 `[data]`，以 `[data]` 为准。 |
| `dataFormat`<br>`edgeTypes` | `'auto' \| 'tree' \| 'graph'`<br>`Record<string, EdgeType>` | `'auto'`<br>— | 选择数据格式；设置关系类型的标签及实线/虚线。 |
| `sortableSiblings` | `boolean` | `false` | 允许拖到同级卡片边缘排序；独立于更换主管。 |
| `keyboardNavigation` | `boolean` | `false` | 树中只保留一个卡片 Tab 停靠点，用方向键导航。 |
| `nodeTitle`<br>`nodeContent`<br>`nodeId` | `string`<br>`string`<br>`string` | `'name'`<br>—<br>`'id'` | 都是字段名，不是要显示的字面值。设 `nodeContent: 'role'` 可以增加第二行。默认按纯文本渲染标题和正文。 |
| `nodeTemplate`<br>`createNode` | `(data: ChartNode) => string`<br>`(node: HTMLElement, data: ChartNode) => void` | —<br>— | `nodeTemplate(data)` 返回可信 HTML，不会编译 Angular 绑定。`createNode(element, data)` 可调整每个节点；使用 Angular 模板时，其内容已挂载。此时悬浮控件尚未生成。 |
| `initCompleted` | `(chart: HTMLElement) => void` | — | 图表挂载后调用 `(chart: HTMLElement) => void`。与 `(ready)` 不同，参数是 DOM 元素，不是 API。 |
| `direction` | `'t2b' \| 'b2t' \| 'l2r' \| 'r2l'` | `'t2b'` | 自上而下。另可选 `'b2t'`（向上）、`'l2r'`（向右）、`'r2l'`（向左）；其他值抛出 `RangeError`。 |
| `visibleLevel` | `boolean \| number` | `999` | 初始展开深度，根为第 1 层。`true` 恢复 999，`false` 只显示第一层，`0` 初始隐藏所有节点。数值必须是非负整数。 |
| `verticalLevel`<br>`compact` | `number`<br>`boolean \| ((data: ChartNode) => boolean)` | —<br>— | 前者指定从哪一层开始纵排，如 `3`。`compact: true` 压紧所有分支，也可用 `(data) => boolean` 选择分支；节点本身的紧凑标志仍有效。 |
| `toggleSiblingsResp` | `boolean` | `false` | 开启后左右箭头分别展开或折叠各自一侧的同级节点。 |
| `pan`<br>`zoom`<br>`minimap` | `boolean`<br>`boolean`<br>`boolean` | `false`<br>`false`<br>`false` | 拖动背景平移；滚轮或双指缩放。在缩略图中拖动视口可以导航；即使主图关闭缩放，缩略图的滚轮仍可用。 |
| `zoomoutLimit`<br>`zoominLimit` | `number`<br>`number` | `0.5`<br>`7` | 缩放的下限、上限，包含边界。必须均为有限正数且下限不大于上限，否则抛出 `RangeError`。 |
| `draggable`<br>`drag`<br>`dropCriteria` | `boolean`<br>`boolean`<br>`(draggedNode: HTMLElement, dragZone: HTMLElement \| null, dropZone: HTMLElement) => boolean` | `false`<br>`false`<br>— | 允许拖动节点更换父节点。`drag` 为别名，同一次设置中 `draggable` 优先。`dropCriteria(draggedNode, oldParent, candidate)` 的参数是 DOM 元素，原父节点可为 `null`；返回 `false` 排除该目标。 |
| `chartClass`<br>`icons` | `string`<br>`Partial<Record<Icon, string>>` | `''`<br>`oci` | 为 `.orgchart` 增加类名；图标类可按键单独覆盖。键：`theme`、`parentNode`、`expandToUp`、`collapseToDown`、`collapseToLeft`、`expandToRight`、`backToCompact`、`backToLoose`、`collapsed`、`expanded`、`spinner`。 |
| `exportButton`<br>`exportButtonName` | `boolean`<br>`string` | `false`<br>`'Export'` | 在图旁显示内置下载按钮，并设置按钮文字。自定义按钮可以直接调用 `api.export()`。 |
| `exportFilename`<br>`exportFileextension`<br>`exportScale` | `string`<br>`Extension`<br>`number` | `'OrgChart'`<br>`'png'`<br>`2` | 文件基本名、格式（`'png'` 或 `'pdf'`）、画布分辨率倍率。非正倍率按 `1` 处理；提高倍率增加细节，不改变 PDF 页面的逻辑尺寸。 |

### 方法

通过 `(ready)` 或上例的 `chart().api()` 获取 `ChartApi`。`chartContainer` 是宿主，`chart` 是渲染出的 `.orgchart`（可为 `null`），`options` 是当前只读配置。方法参数里的 `node` 是**渲染后的 `.node` 元素**，不要传 ID、选择器或数据记录。例如，在运营部下增加一个职位，再取得可保存的记录：

```ts
import type { ChartApi } from '@dabeng/angular-orgchart';

function addAnalyst(api: ChartApi) {
  const parent = api.chart?.querySelector<HTMLElement>('#ops');
  if (!parent) return;
  api.addChildren(parent, [{ id: 'analyst', name: '分析师' }]);
  const rows = api.getFlatDatasource();
  if (typeof rows === 'string') throw new Error(rows);
  return rows;
}
```

#### 数据与生命周期契约

编辑的是图表自己的记录；分支重建后应重新获取分支内的元素。按需加载由应用发起请求，取得数据后再调用 `addChildren` 或 `addAncestors`。折叠或查询关系本身不会发起网络请求。

要给普通树的根添加同级节点，可先调用 `addParent()`，再用 `addSiblings()` 给已不是根的节点添加同级节点。`ChartApi` 不暴露 `moveNode()` 或 `expandToDepth()`。需要更换父节点时可启用拖放，或在应用中修改数据后提供新的数据源；初始展开深度由 `visibleLevel` 设置。

#### API 参考

以下签名使用 `ChartApi` 的类型。节点参数应为已渲染的 `.node` 元素；编辑可能替换受影响分支的 DOM 节点。

| 方法 | 参数、返回值与行为 |
| --- | --- |
| `getParents(node)` | 返回卡片的全部父节点（树或图均可）。 |
| `getGraph()`, `getEdges(filter?)` | 取得图快照或按条件筛选边。树快照不能表示多父关系。 |
| `updateNode(id, patch)` | 原位修改业务字段，返回卡片或 `null`，不允许修改结构字段。 |
| `addSiblings(anchor, batch, position)` | 将一批节点按顺序插在锚点前后，不改变父节点。 `position: 'before' \| 'after'`. |
| [`init(options?)`](#init)、[`destroy()`](#destroy) | 前者接受部分配置并重建；后者释放监听器、观察器、控件和图表，将 `chart` 设为 `null`，可重复调用。两者均返回 API 实例。一般由 Angular 负责销毁。 |
| [`setOptions(patch)`](#setoptions)、[`setOptions(key, value)`](#setoptions) | 返回 API 实例。平移、缩放、缩略图、缩放边界及导出文件名、格式、倍率就地更新；数据、布局和节点渲染选项会重建图表，之后应重新获取节点元素。 |
| [`attachMinimap()`](#attachminimap)、[`detachMinimap()`](#detachminimap)、[`updateMinimap(forceRefresh?)`](#updateminimap) | 创建或移除缩略图，或同步刷新其视口。传 `true` 还会重绘预览节点。日常开关宜用 `setOptions('minimap', true)` 保持配置一致。返回 `void`。 |
| [`setChartScale(chart, multiplier, anchor?)`](#setchartscale) | 接受图表 DOM 和**相对倍率**：`1.2` 是在当前比例上放大 20%，结果受上下限约束。可传视口坐标 `{ x, y }` 固定缩放中心，默认使用容器中心。返回 `void`。 |
| [`addParent(currentRoot, data)`](#addparent) | 在当前根元素外增加一个父节点，`data` 是新父节点记录。 |
| [`addAncestors(data, parentId)`](#addancestors) | 加入一棵祖先树，原根挂到**新树中** ID 为 `parentId` 的节点下。 |
| [`addChildren(node, data)`](#addchildren)、[`addDescendants(data, parent)`](#adddescendants) | 向指定父元素追加子记录或家谱分组，可包含多层后代。注意两个方法的参数顺序相反。 |
| [`addSiblings(node, data)`](#addsiblings) | 把数组中的记录加入指定节点所在的同一层。 |
| [`removeNodes(node)`](#removenodes) | 连同整棵子树一起删除；删除树根也会清理图表。 |
| [`getHierarchy(includeNodeData?)`](#gethierarchy) | 默认只取 ID 和子节点，传 `true` 同时返回节点字段；家谱保留分组数组。图不存在、没有节点或有节点缺少 ID 时返回**错误字符串**。 |
| [`getFlatDatasource()`](#getflatdatasource) | 深度优先的扁平快照，包含已隐藏节点。`parent_id` 反映当前父节点，根为 `null`；错误返回与上项相同。家谱的 `family_id` 每次导出时生成，重建分组可参考[家谱转换示例](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)。 |
| [`getParent(node)`](#getparent)、[`getChildren(node)`](#getchildren)、[`getSiblings(node)`](#getsiblings) | 返回直接关系的 DOM 元素：父节点是一个元素或 `null`；子节点、同级节点是数组，可为空。 |
| [`getRelatedNodes(node, relation)`](#getrelatednodes)、[`getNodeState(node, relation)`](#getnodestate) | `relation` 为 `'parent'`、`'children'` 或 `'siblings'`。前者返回对应元素或数组，包括隐藏节点；后者返回 `{ exist, visible }`，只描述**已加载**的关系，且可见不等同于出现在屏幕内。 |
| [`hideParent(node)`](#hideparent)、[`showParent(node)`](#showparent)、[`hideChildren(node)`](#hidechildren)、[`showChildren(node)`](#showchildren) | 折叠或显示相关分支，不删除数据，返回 `void`。 |
| [`hideSiblings(node, side?)`](#hidesiblings)、[`showSiblings(node, side?)`](#showsiblings) | 默认作用于两侧；传 `'left'` 或 `'right'` 只操作一侧，返回 `void`。 |
| [`export(filename?, extension?)`](#export) | 省略参数时使用配置值。忙碌或无图可导出时返回 `false`；否则返回 Promise，下载成功后得到 `HTMLCanvasElement`。失败会拒绝 Promise 并发出 `export-error.orgchart`，调用方应处理异常。 |
| [`exportPNG(canvas, filename)`](#exportpng)、[`exportPDF(canvas, filename, exportScale?)`](#exportpdf) | 直接下载已有画布，文件名不含扩展名。PDF 倍率默认 `1`，用于根据画布分辨率计算页面尺寸。返回 `void`。 |

#### init

```ts
init(options?: ChartOptions): this
```

合并配置并重建图表，返回 API 实例。可以传入 `data` 替换数据源；如果组件已绑定 `[data]`，建议直接替换该输入的引用，使 Angular 输入和图表保持一致。

```ts
api.init({ data: { id: 'ops', name: 'Operations' } });
```

#### destroy

```ts
destroy(): this
```

释放图表并将 `chart` 设为 `null`。返回 API，可重复调用。组件销毁时 Angular 通常会负责清理。

#### setOptions

```ts
setOptions(options: ChartOptions): this
setOptions<Key extends keyof ChartOptions>(key: Key, value: ChartOptions[Key]): this
```

返回 API 实例。平移、缩放、缩略图、缩放边界及导出文件名、格式、倍率就地更新；数据、布局和节点渲染选项会重建图表，之后应重新获取节点元素。

```ts
api.setOptions({ pan: true, zoom: true });
api.setOptions('minimap', true);
```

#### attachMinimap

```ts
attachMinimap(): void
```

为当前图表创建小地图，返回 `void`。要持久开启，请用 `setOptions('minimap', true)`。

#### detachMinimap

```ts
detachMinimap(): void
```

移除小地图，返回 `void`。要同时更新选项，请用 `setOptions('minimap', false)`。

#### updateMinimap

```ts
updateMinimap(forceRefresh?: boolean): void
```

同步刷新小地图视口。传 `true` 还会重绘预览节点。返回 `void`。

#### addAncestors

```ts
addAncestors(data: ChartNode, parentId: string | number): void
```

加入一棵祖先树，原根挂到**新树中** ID 为 `parentId` 的节点下。

```ts
api.addAncestors({ id: 'company', name: 'Company' }, 'company');
```

#### addDescendants

```ts
addDescendants(data: ChartNode[] | ChartNode[][], parent: HTMLElement): void
```

向指定父元素追加子记录或家谱分组，可包含多层后代。注意两个方法的参数顺序相反。

#### addParent

```ts
addParent(currentRoot: HTMLElement, data: ChartNode): void
```

在当前根元素外增加一个父节点，`data` 是新父节点记录。

#### addSiblings

```ts
addSiblings(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

把数组中的记录加入指定节点所在的同一层。

#### addChildren

```ts
addChildren(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

向指定父元素追加子记录或家谱分组，可包含多层后代。注意两个方法的参数顺序相反。

#### removeNodes

```ts
removeNodes(node: HTMLElement): void
```

连同整棵子树一起删除；删除树根也会清理图表。

#### getHierarchy

```ts
getHierarchy(includeNodeData?: boolean): ChartNode | ChartNode[][] | string
```

默认只取 ID 和子节点，传 `true` 同时返回节点字段；家谱保留分组数组。图不存在、没有节点或有节点缺少 ID 时返回**错误字符串**。

```ts
const tree = api.getHierarchy(true);
if (typeof tree === 'string') throw new Error(tree);
```

#### getFlatDatasource

```ts
getFlatDatasource(): ChartNode[] | string
```

深度优先的扁平快照，包含已隐藏节点。`parent_id` 反映当前父节点，根为 `null`；错误返回与上项相同。家谱的 `family_id` 每次导出时生成，重建分组可参考[家谱转换示例](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)。

#### hideParent

```ts
hideParent(node: HTMLElement): void
```

隐藏指定节点上方的父级分支但保留记录，返回 `void`。

#### showParent

```ts
showParent(node: HTMLElement): void
```

显示指定节点的直接父节点，返回 `void`。

#### hideChildren

```ts
hideChildren(node: HTMLElement): void
```

折叠指定节点的后代但保留记录，返回 `void`。

#### showChildren

```ts
showChildren(node: HTMLElement): void
```

显示指定节点的下一层子节点，返回 `void`。

#### hideSiblings

```ts
hideSiblings(node: HTMLElement, direction?: Side): void
```

默认作用于两侧；传 `'left'` 或 `'right'` 只操作一侧，返回 `void`。

#### showSiblings

```ts
showSiblings(node: HTMLElement, direction?: Side): void
```

默认作用于两侧；传 `'left'` 或 `'right'` 只操作一侧，返回 `void`。

#### getNodeState

```ts
getNodeState(node: HTMLElement, relation: Relation): { exist: boolean; visible: boolean }
```

传入已渲染的节点以及关系（`parent`、`children` 或 `siblings`），返回已加载关系的 `{ exist, visible }`。可见不等同于处在视口内。

```ts
const root = api.chart?.querySelector<HTMLElement>('.node');
if (root && api.getNodeState(root, 'children').exist) api.showChildren(root);
```

#### getRelatedNodes

```ts
getRelatedNodes(node: HTMLElement, relation: 'parent'): HTMLElement | null
getRelatedNodes(node: HTMLElement, relation: 'siblings' | 'children'): HTMLElement[]
```

关系为 `parent` 时返回元素或 `null`；`children` 和 `siblings` 返回数组。隐藏的节点也可以被查询到。

#### getParent

```ts
getParent(node: HTMLElement): HTMLElement | null
```

返回直接父节点的 `.node` 元素；根节点返回 `null`。

#### getSiblings

```ts
getSiblings(node: HTMLElement): HTMLElement[]
```

返回同一父节点下的其他 `.node` 元素数组，可以为空。

#### getChildren

```ts
getChildren(node: HTMLElement): HTMLElement[]
```

返回直接子节点的 `.node` 数组，包含已隐藏的子节点；叶子返回空数组。

#### setChartScale

```ts
setChartScale(chart: HTMLElement, multiplier: number, anchor?: { x: number; y: number }): void
```

接受图表 DOM 和**相对倍率**：`1.2` 是在当前比例上放大 20%，结果受上下限约束。可传视口坐标 `{ x, y }` 固定缩放中心，默认使用容器中心。返回 `void`。

```ts
if (api.chart) api.setChartScale(api.chart, 1.2);
```

#### export

```ts
export(filename?: string, extension?: Extension): Promise<HTMLCanvasElement> | false
```

省略参数时使用配置值。忙碌或无图可导出时返回 `false`；否则返回 Promise，下载成功后得到 `HTMLCanvasElement`。失败会拒绝 Promise 并发出 `export-error.orgchart`，调用方应处理异常。

普通绘图无需导出依赖。导出前加载提供 `window.html2canvas` 的浏览器脚本，PDF 还需要 `window.jspdf.jsPDF` 或 `window.jsPDF`。加载顺序见 [PDF 示例](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf)。

```ts
const result = api.export('team', 'pdf');
if (result !== false) await result;
```

#### exportPNG

```ts
exportPNG(canvas: HTMLCanvasElement, filename: string): void
```

将现有画布下载为 PNG。文件名不含扩展名，返回 `void`。

#### exportPDF

```ts
exportPDF(canvas: HTMLCanvasElement, filename: string, exportScale?: number): void
```

将现有画布下载为 PDF。文件名不含扩展名，可传入生成画布时的倍率（默认 `1`）以保持页面的逻辑尺寸。返回 `void`。

### 事件

可在 `(ready)` 中取得宿主元素并订阅原生事件。引擎插入图表后异步派发 `init.orgchart`。普通节点点击使用 `(nodeClick)`，不必读取内部 DOM 字段。见[基于 `DestroyRef` 的拖放监听示例](./README.md#events)。

组件输出见[组件绑定](#组件绑定)。原生事件会冒泡，可用 `api.chartContainer.addEventListener(...)` 在宿主上监听，避免图表重建后失效。事件名要包含 `.orgchart`；应用自行注册的监听器也应自行清理。

| DOM 事件 | 触发时机及参数 |
| --- | --- |
| `init.orgchart` | 图表渲染后触发，`event.target` 是图表元素。 |
| `show-children.orgchart`、`hide-children.orgchart` | 节点边缘控件展开或折叠子节点时触发。将 `children` 换为 `parent` 或 `siblings` 可监听其他两种关系。 |
| `nodedrop.orgchart` | 节点移动**之前**触发。`event.detail` 含 `draggedNode`、`dragZone`（原父节点）、`dropZone`（目标父节点）；调用 `event.preventDefault()` 可取消移动。 |
| `otherdropped.orgchart` | 放入图表外部的可拖动项时触发，读取 `detail.draggedItem` 和 `detail.dropZone`。 |
| `export-error.orgchart` | 渲染或下载失败，原始异常在 `detail.error`。 |

### 使用技巧

在应用全局样式的 `.orgchart` 上设置 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-duration` 可定制尺寸、颜色和动画。不同部门可用节点的 `className` 区分。悬停或聚焦时出现展开/折叠控件；控件取得焦点后可按 Enter 或空格操作。

#### 如何隐藏默认的展开和折叠箭头？

在 `[options]` 设置 `chartClass: 'noncollapsable'`，可以隐藏边缘控件，不会删除图表数据。

#### 为什么平移后看不到图表？

折叠分支不会还原平移或缩放。可以清除图表变换并刷新小地图来重置视图：

```ts
if (api.chart) {
  api.chart.style.transform = '';
  api.updateMinimap();
}
```

## 浏览器兼容性

请使用 [Angular 支持的现代浏览器](https://angular.dev/reference/versions#browser-support)，并确保支持 CSS `:has()` 及图表使用的 DOM API。Cypress 会在真实浏览器中检查图表交互。不支持 Internet Explorer。服务端渲染时宿主为空，图表在浏览器中初始化。
