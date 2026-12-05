![Angular OrgChart](./cover.jpg)

# Angular OrgChart

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

适用于 Angular 22 的独立组织架构图和家谱组件。布局和交互引擎随包发布，不依赖 jQuery 或 `orgchart`。这一版沿用了原版 OrgChart v8 的交互，但 Angular 的入口是独立组件，不是旧版 Angular 8 的 NgModule。

[快速开始](#快速开始) · [组件绑定](#组件绑定) · [数据源](#数据源) · [配置选项](#配置选项) · [实例方法](#实例方法) · [事件与导出](#事件与导出) · [运行示例](#运行示例) · [发布](#发布)

## 快速开始

在 `@angular/core` 和 `@angular/common` 满足 `^22.3.0` 的项目中执行 `npm install @dabeng/angular-orgchart`，然后直接导入组件。组件自带样式，无需另行引入 CSS 或注册模块。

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
  readonly chart = viewChild.required(OrgChartComponent);
  snapshot() { return this.chart().api()?.getHierarchy(true); }
}
```

## 组件绑定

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

## 数据源

`ChartNode` 可以携带业务字段。决定某个节点如何排列的标志写在**节点记录**上；用哪个字段作为标题或 ID 则写在**配置选项**里。`ChartSource` 支持四种结构：

| 类型 | 写法与规则 |
| --- | --- |
| 嵌套树 | 一个根对象，`children` 是直接子节点数组，叶子可省略它。见上方的 `team`。 |
| 扁平记录 | 一维数组通过 `parent_id` 关联父节点。根节点省略该字段或设为 `null`。例如 `[{ id: 2, parent_id: 0, name: '陈宇' }, { id: 0, name: '运营部' }]` 的根是 `0`。子节点可以先出现，同级保留输入顺序。 |
| 分组家谱 | 外层数组包含家庭组，每组可有一人或多人。后代的分组放在对应成员的 `children` 内，例如 `[[{ id: 'a', name: '甲' }, { id: 'b', name: '乙', children: [[{ id: 'c', name: '丙' }]] }]]`。见[家谱示例](demo/family-tree.html)。 |
| HTML 列表 | 传浏览器中的 `HTMLUListElement`，不是 HTML 字符串或选择器。首个根 `li` 的文本和 `data-*` 属性形成记录，嵌套 `ul` 表示子节点。见[列表示例](demo/ul-datasource.html)。 |

非空扁平数组必须恰有一个根。`nodeId` 指定的字段必须是非空字符串或有限数值；`0` 合法，`1` 和 `'1'` 视为同一 ID。缺少 ID、重复 ID、找不到父节点、多根或存在环都会报错。空数组不渲染节点。

| 节点字段 | 作用 |
| --- | --- |
| `id`、`name`、业务字段 | 默认以 `id` 标识节点、以 `name` 显示标题。要导出结构，请给**每个节点**分配唯一 ID。模板和回调可读取 `role` 等业务字段。 |
| `collapsed`、`className` | `collapsed: true` 初始隐藏该节点的子节点；`className` 把 CSS 类加在该节点上，而不是整张图上。 |
| `hybrid`、`compact` | `hybrid: true` 将后代纵向排列；`compact: true` 将分支紧凑排列。两者同时适用时，纵向布局优先。 |
| `outsider` | 标记家谱组中的外部成员；组和后代关系仍由数组结构决定。 |

## 配置选项

将 `ChartOptions` 传给 `[options]` 或 `api.setOptions()`。下表的“未设”表示默认没有配置该值。可对照[完整类型声明](projects/angular-orgchart/src/lib/chart-api.ts)。

| 选项 | 默认值 | 含义 |
| --- | --- | --- |
| `data` | 未设 | 图表数据源。如果同时传入组件的 `[data]`，以 `[data]` 为准。 |
| `nodeTitle`、`nodeContent`、`nodeId` | `'name'`、未设、`'id'` | 都是字段名，不是要显示的字面值。设 `nodeContent: 'role'` 可以增加第二行。默认按纯文本渲染标题和正文。 |
| `nodeTemplate`、`createNode` | 未设 | `nodeTemplate(data)` 返回可信 HTML，不会编译 Angular 绑定。`createNode(element, data)` 可调整每个节点；使用 Angular 模板时，其内容已挂载。此时悬浮控件尚未生成。 |
| `initCompleted` | 未设 | 图表挂载后调用 `(chart: HTMLElement) => void`。与 `(ready)` 不同，参数是 DOM 元素，不是 API。 |
| `direction` | `'t2b'` | 自上而下。另可选 `'b2t'`（向上）、`'l2r'`（向右）、`'r2l'`（向左）；其他值抛出 `RangeError`。 |
| `visibleLevel` | `999` | 初始展开深度，根为第 1 层。`true` 恢复 999，`false` 只显示第一层，`0` 初始隐藏所有节点。数值必须是非负整数。 |
| `verticalLevel`、`compact` | 未设 | 前者指定从哪一层开始纵排，如 `3`。`compact: true` 压紧所有分支，也可用 `(data) => boolean` 选择分支；节点本身的紧凑标志仍有效。 |
| `toggleSiblingsResp` | `false` | 开启后左右箭头分别展开或折叠各自一侧的同级节点。 |
| `pan`、`zoom`、`minimap` | 均为 `false` | 拖动背景平移；滚轮或双指缩放。在缩略图中拖动视口可以导航；即使主图关闭缩放，缩略图的滚轮仍可用。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7` | 缩放的下限、上限，包含边界。必须均为有限正数且下限不大于上限，否则抛出 `RangeError`。 |
| `draggable`、`drag`、`dropCriteria` | `false`、别名、未设 | 允许拖动节点更换父节点。`drag` 为别名，同一次设置中 `draggable` 优先。`dropCriteria(draggedNode, oldParent, candidate)` 的参数是 DOM 元素，原父节点可为 `null`；返回 `false` 排除该目标。 |
| `chartClass`、`icons` | `''`、内置 `oci` 类 | 为 `.orgchart` 增加类名；图标类可按键单独覆盖。键：`theme`、`parentNode`、`expandToUp`、`collapseToDown`、`collapseToLeft`、`expandToRight`、`backToCompact`、`backToLoose`、`collapsed`、`expanded`、`spinner`。 |
| `exportButton`、`exportButtonName` | `false`、`'Export'` | 在图旁显示内置下载按钮，并设置按钮文字。自定义按钮可以直接调用 `api.export()`。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `'OrgChart'`、`'png'`、`2` | 文件基本名、格式（`'png'` 或 `'pdf'`）、画布分辨率倍率。非正倍率按 `1` 处理；提高倍率增加细节，不改变 PDF 页面的逻辑尺寸。 |

## 实例方法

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

| 生命周期与导航 | 参数、返回值及影响 |
| --- | --- |
| `init(options?)`、`destroy()` | 前者接受部分配置并重建；后者释放监听器、观察器、控件和图表，将 `chart` 设为 `null`，可重复调用。两者均返回 API 实例。一般由 Angular 负责销毁。 |
| `setOptions(patch)`、`setOptions(key, value)` | 返回 API 实例。平移、缩放、缩略图、缩放边界及导出文件名、格式、倍率就地更新；数据、布局和节点渲染选项会重建图表，之后应重新获取节点元素。 |
| `attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)` | 创建或移除缩略图，或同步刷新其视口。传 `true` 还会重绘预览节点。日常开关宜用 `setOptions('minimap', true)` 保持配置一致。返回 `void`。 |
| `setChartScale(chart, multiplier, anchor?)` | 接受图表 DOM 和**相对倍率**：`1.2` 是在当前比例上放大 20%，结果受上下限约束。可传视口坐标 `{ x, y }` 固定缩放中心，默认使用容器中心。返回 `void`。 |

| 编辑方法（均返回 `void`） | 对结构的影响 |
| --- | --- |
| `addParent(currentRoot, data)` | 在当前根元素外增加一个父节点，`data` 是新父节点记录。 |
| `addAncestors(data, parentId)` | 加入一棵祖先树，原根挂到**新树中** ID 为 `parentId` 的节点下。 |
| `addChildren(node, data)`、`addDescendants(data, parent)` | 向指定父元素追加子记录或家谱分组，可包含多层后代。注意两个方法的参数顺序相反。 |
| `addSiblings(node, data)` | 把数组中的记录加入指定节点所在的同一层。 |
| `removeNodes(node)` | 连同整棵子树一起删除；删除树根也会清理图表。 |

编辑的是图表自己的记录；分支重建后应重新获取分支内的元素。按需加载由应用发起请求，取得数据后再调用 `addChildren` 或 `addAncestors`。折叠或查询关系本身不会发起网络请求。

| 查询与可见性 | 返回值与用途 |
| --- | --- |
| `getHierarchy(includeNodeData?)` | 默认只取 ID 和子节点，传 `true` 同时返回节点字段；家谱保留分组数组。图不存在、没有节点或有节点缺少 ID 时返回**错误字符串**。 |
| `getFlatDatasource()` | 深度优先的扁平快照，包含已隐藏节点。`parent_id` 反映当前父节点，根为 `null`；错误返回与上项相同。家谱的 `family_id` 每次导出时生成，重建分组可参考[家谱转换示例](demo/family-tree-with-flat-datasource.html)。 |
| `getParent(node)`、`getChildren(node)`、`getSiblings(node)` | 返回直接关系的 DOM 元素：父节点是一个元素或 `null`；子节点、同级节点是数组，可为空。 |
| `getRelatedNodes(node, relation)`、`getNodeState(node, relation)` | `relation` 为 `'parent'`、`'children'` 或 `'siblings'`。前者返回对应元素或数组；后者返回 `{ exist, visible }`，只描述**已加载**的关系。 |
| `hideParent(node)`、`showParent(node)`、`hideChildren(node)`、`showChildren(node)` | 折叠或显示相关分支，不删除数据，返回 `void`。 |
| `hideSiblings(node, side?)`、`showSiblings(node, side?)` | 默认作用于两侧；传 `'left'` 或 `'right'` 只操作一侧，返回 `void`。 |

## 事件与导出

组件输出见[组件绑定](#组件绑定)。原生事件会冒泡，可用 `api.chartContainer.addEventListener(...)` 在宿主上监听，避免图表重建后失效。事件名要包含 `.orgchart`；应用自行注册的监听器也应自行清理。

| DOM 事件 | 触发时机及参数 |
| --- | --- |
| `init.orgchart` | 图表渲染后触发，`event.target` 是图表元素。 |
| `show-children.orgchart`、`hide-children.orgchart` | 节点边缘控件展开或折叠子节点时触发。将 `children` 换为 `parent` 或 `siblings` 可监听其他两种关系。 |
| `nodedrop.orgchart` | 节点移动**之前**触发。`event.detail` 含 `draggedNode`、`dragZone`（原父节点）、`dropZone`（目标父节点）；调用 `event.preventDefault()` 可取消移动。 |
| `otherdropped.orgchart` | 放入图表外部的可拖动项时触发，读取 `detail.draggedItem` 和 `detail.dropZone`。 |
| `export-error.orgchart` | 渲染或下载失败，原始异常在 `detail.error`。 |

普通绘图无需导出依赖。导出前加载提供 `window.html2canvas` 的浏览器脚本，PDF 还需要 `window.jspdf.jsPDF` 或 `window.jsPDF`。加载顺序见 [PDF 示例](demo/export-chart-pdf.html)。

| 下载方法 | 返回值及注意事项 |
| --- | --- |
| `export(filename?, extension?)` | 省略参数时使用配置值。忙碌或无图可导出时返回 `false`；否则返回 Promise，下载成功后得到 `HTMLCanvasElement`。失败会拒绝 Promise 并发出 `export-error.orgchart`，调用方应处理异常。 |
| `exportPNG(canvas, filename)`、`exportPDF(canvas, filename, exportScale?)` | 直接下载已有画布，文件名不含扩展名。PDF 倍率默认 `1`，用于根据画布分辨率计算页面尺寸。返回 `void`。 |

在应用全局样式的 `.orgchart` 上设置 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-duration` 可定制尺寸、颜色和动画。不同部门可用节点的 `className` 区分。悬停时出现展开/折叠控件；控件取得焦点后可按 Enter 或空格操作。

## 运行示例

使用 Node 24.15+（24.x），或根包声明的兼容版本。克隆仓库后运行 `npm ci` 安装依赖。

| 命令 | 结果 |
| --- | --- |
| `npm start` | 在 `http://localhost:4200/` 浏览 46 个原生 Angular 预览，可调整图表、编辑节点和检查数据。旧的 `/demo/*.html` 链接仍可使用。 |
| `npm run test:examples` | 构建公共库，对每个独立示例的文件单独进行严格的 Angular 模板检查，再测试编辑、筛选、按需加载等交互。 |
| `npm run build` | 库输出至 `dist/angular-orgchart`，示例站点输出至 `dist/demo/browser`。 |
| `npm test`、`npm run e2e` | 前者运行单元、DOM 集成和 Angular 组件测试；后者启动本地服务并运行 Cypress 浏览器测试。 |

**Standalone Angular usage** 展示如何用 `@dabeng/angular-orgchart` 在自己的应用中实现当前功能，而不是预览工作台的源码。按标签下方的路径复制[独立示例文件](demo/source)；展开 **Use this example in your app** 查看所需的配置、脚本或图片。

[示例目录](demo/index.html) · [按需加载](demo/ondemand-loading-data.html) · [编辑](demo/edit-chart.html) · [拖放](demo/drag-drop.html) · [缩略图](demo/minimap.html)

## 发布

**演示站点（GitHub Pages）：** 安装依赖（`npm ci`）后，使用有权推送到 `origin` 的 Git 账号运行 `npm run deploy:demo`。它只将 `dist/demo/browser` 的构建产物发布到专用的 `gh-pages` 分支，替换旧站点文件。首次推送后，在仓库 **Settings → Pages → Deploy from a branch** 选择 **gh-pages / (root)** 并保存。[站点首页](https://dabeng.github.io/angular-orgchart/)直接列出所有示例。只构建、不推送可用 `npm run build:demo`；两者都不会发布 npm 包。

若 npm 尚无此包，先用拥有 `@dabeng` 权限的账号，在仓库根目录依次运行 `npm ci`、`npm test`、`npm run build:lib`、`npm publish ./dist/angular-orgchart --access public`，完成首次发布。

后续版本使用 [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)。在 npm 包设置中选 GitHub Actions，所有者填 `dabeng`，仓库填 `angular-orgchart`，工作流文件名填 `publish.yaml`，勾选允许 `npm publish`，环境名留空。GitHub 无需保存 npm 令牌。

在[库的发布清单](projects/angular-orgchart/package.json)中更新版本并提交，然后给该提交打上对应的 `v` 标签。例如版本 `2.0.1`：

```sh
git tag v2.0.1
git push origin v2.0.1
```

[发布工作流](.github/workflows/publish.yaml)会验证标签、运行测试、构建库，再从 `dist/angular-orgchart` 发布带来源证明的 npm 包。不必创建 GitHub Release。
