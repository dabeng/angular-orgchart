![Angular OrgChart](../cover.jpg)

# Angular OrgChart [![授權：MIT](https://img.shields.io/badge/license-MIT-blue)](../projects/angular-orgchart/LICENSE) [![npm 版本](https://img.shields.io/npm/v/@dabeng/angular-orgchart)](https://www.npmjs.com/package/@dabeng/angular-orgchart)

[简体中文](./README.zh-cn.md) | [English](./README.md)

適用於 Angular 22 的獨立組織圖與家譜元件。套件內含版面配置與互動引擎，不依賴 jQuery 或 `orgchart`。本版沿用原版 OrgChart v9.0.0 的互動方式，但 Angular 應用程式匯入的是獨立元件，不能直接取代 Angular 8 的 NgModule。

**其他版本:** [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vanilla JavaScript](https://github.com/dabeng/orgchartjs) · [Web Components](https://github.com/dabeng/webcomponents-orgchart) · [Vue.js](https://github.com/dabeng/vue-orgchart) · [React](https://github.com/dabeng/react-orgchart)

## 寫在前面的話

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用巢狀表格繪製階層，[OrgChart](https://github.com/dabeng/OrgChart) 延續這個想法，改用巢狀清單與原生 DOM。Angular 版保留原有引擎，並透過元件繫結提供資料、設定與即時節點範本。

## 功能特性

- 支援 JSON 樹、扁平記錄、HTML 清單和分組家譜。
- 支援展開與收合、四種排列方向，以及橫向、縱向和緊密混排。
- 使用平移、縮放和小地圖瀏覽大型圖表。
- 編輯或拖放節點，再將目前結構儲存成樹或扁平記錄。
- 以 Angular 範本自訂節點，可將組織圖匯出成 PNG 或 PDF。

## 9.0.0 新功能

**一人可有多位主管，不必複製卡片。** 將有向無環圖繫結至 `[data]`；每條邊從主管指向部屬。支援多個根、跨層關係與孤立節點。節點 ID 必須唯一，數字與同值字串視為同一 ID；缺少端點、重複邊或形成循環時會拒絕載入。

```ts
import type { GraphData, ChartOptions } from '@dabeng/angular-orgchart';
const data: GraphData = {
  nodes: [{ id: 'eng', name: '工程部' }, { id: 'project', name: '專案組' }, { id: 'lin', name: '小林' }],
  edges: [{ from: 'eng', to: 'lin' }, { from: 'project', to: 'lin', kind: 'delivery' }]
};
const options: ChartOptions = { edgeTypes: { delivery: { label: '專案交付', lineStyle: 'dashed' } } };
```

`dataFormat` 預設為 `'auto'`；業務欄位同名時可明確選擇 `'tree'` 或 `'graph'`。圖採由上而下的配置，不支援緊密/縱向配置、拖曳更換主管或同層排序。點選或聚焦卡片可標示直接關係，按 Escape 清除。只要還有一條展開的路徑，共用部屬就不會被隱藏。以 `getParents(node)` 取得所有主管；多位主管時 `getParent(node)` 傳回 `null`。用 `getGraph()` 匯出節點與邊，或用 `getEdges({ from, to, kind })` 篩選邊（各欄位皆可省略）。修改結構後呼叫 `init({ data: nextGraph })`，不要用樹狀快照儲存多重關係。

`updateNode(id, patch)` 就地更新顯示或業務欄位，保留卡片與 Angular 範本檢視，觸發 `update.orgchart` 並傳回卡片；找不到時傳回 `null`。不能修改 ID、配置及關係欄位。在樹中，`addSiblings(anchor, batch, 'before' | 'after')` 依輸入順序插入同層節點。`sortableSiblings: true` 允許拖到同層卡片邊緣排序；另設 `draggable: true` 可拖到中央更換主管。`dropCriteria` 與可取消的 `nodedrop.orgchart` 仍然生效。

控制項在滑鼠停留或取得焦點時出現，支援 Enter/空白鍵。樹可選用 `keyboardNavigation: true`：Tab 進入或離開卡片區，上/下移至主管或第一位可見部屬，左/右切換同層，Enter/空白鍵展開或收合。預設配色為綠色方格紙與白色卡片。在元件或其外層設定 `data-oc-theme="red"` 或 `"blue"` 即可切換配色而不重建圖表。

範例：[多位主管](https://dabeng.github.io/angular-orgchart/#/multi-parent)、[矩陣匯報](https://dabeng.github.io/angular-orgchart/#/matrix-reporting)、[分層配置](https://dabeng.github.io/angular-orgchart/#/layered-layout)、[鍵盤導覽](https://dabeng.github.io/angular-orgchart/#/keyboard-navigation)、[拖曳排序](https://dabeng.github.io/angular-orgchart/#/sort-siblings)、[插入同層](https://dabeng.github.io/angular-orgchart/#/insert-siblings)、[就地編輯](https://dabeng.github.io/angular-orgchart/#/update-node)。應用情境：[合資持股](https://dabeng.github.io/angular-orgchart/#/joint-ventures)、[全球匯報](https://dabeng.github.io/angular-orgchart/#/global-reporting)、[服務涵蓋](https://dabeng.github.io/angular-orgchart/#/service-coverage)、[重組時間軸](https://dabeng.github.io/angular-orgchart/#/reorg-timeline)、[自行車物料清單](https://dabeng.github.io/angular-orgchart/#/bicycle-parts)。

## 安裝

在 `@angular/core` 與 `@angular/common` 符合 `^22.3.0` 的專案中安裝下方套件。直接匯入獨立元件，不需要 `NgModule`、jQuery 或額外的樣式表。

```sh
npm install @dabeng/angular-orgchart
```

## 開發

在儲存庫根目錄使用 Node.js 24.15+（24.x），或根套件宣告的其他相容版本：

```sh
npm ci
npm start
```

| 指令 | 結果 |
| --- | --- |
| `npm start` | 在 `http://localhost:4200/` 執行 Angular 範例網站；`/home.html` 是獨立 Angular 範例。 |
| `npm run test:pack` | 建置實際的 npm 壓縮檔，並在無瀏覽器的環境中匯入。 |
| `npm run test:examples` | 建置公開套件，對每個獨立範例的檔案分別執行嚴格的 Angular 範本檢查，再測試編輯、篩選、按需載入等互動。 |
| `npm run build` | 程式庫輸出至 `dist/angular-orgchart`，範例網站輸出至 `dist/demo/browser`。 |
| `npm test`、`npm run e2e` | 前者執行單元、DOM 整合與 Angular 元件測試；後者啟動本機伺服器並執行 Cypress 瀏覽器測試。 |

[測試資料](../test/fixtures)中的舊命令式頁面只供 Cypress 相容性伺服器使用；Pages 發佈的是 Angular 範例網站與[獨立範例原始碼](../demo/source)。若要檢查發佈產物中的範本與資源，請先建置程式庫及範例網站，再執行 `node test/standalone/check-sources.mjs --pages`。

## [線上範例](https://dabeng.github.io/angular-orgchart/)

在左側目錄選擇範例，右側顯示互動預覽與可複製的 **Standalone Angular usage**。展開 **Use this example in your app**，即可查看所需的指令碼、提供者與資源。下列連結可直接開啟對應的 Angular 範例。

圖片用於說明各版本共用的 OrgChart 配置；實際互動請開啟對應的 Angular 範例。

- [繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/angular-orgchart/#/10000-nodes)

![繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 清單建立組織圖](https://dabeng.github.io/angular-orgchart/#/ul-datasource)

- [用本機 JSON 建立組織圖](https://dabeng.github.io/angular-orgchart/#/local-datasource)

- [載入含 `parent_id` 的扁平記錄](https://dabeng.github.io/angular-orgchart/#/flat-datasource)

將記錄直接繫結至 `[data]`；非空陣列必須恰有一個根，其 `parent_id` 可省略或設為 `null`。

- [平移與縮放組織圖](https://dabeng.github.io/angular-orgchart/#/pan-zoom)

- [由下而上繪製](https://dabeng.github.io/angular-orgchart/#/bottom2top)

- [由左至右繪製](https://dabeng.github.io/angular-orgchart/#/left2right)

- [由右至左繪製](https://dabeng.github.io/angular-orgchart/#/right2left)

- [分別展開與收合左右同層節點](https://dabeng.github.io/angular-orgchart/#/toggle-sibs-resp)

- [從遠端資料來源取得完整階層](https://dabeng.github.io/angular-orgchart/#/ajax-datasource)

- [按需載入相關節點](https://dabeng.github.io/angular-orgchart/#/ondemand-loading-data)

![按需載入相關節點](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

由 Angular 應用程式發出請求，再用 `ChartApi` 加入回傳的記錄；展開與收合不會請求尚未載入的關係。

- [用 `createNode` 自訂節點](https://dabeng.github.io/angular-orgchart/#/option-createNode)

- [將組織圖匯出為 PNG](https://dabeng.github.io/angular-orgchart/#/export-chart)

- [匯出含頭像的組織圖](https://dabeng.github.io/angular-orgchart/#/export-chart-with-pictures)

![匯出含頭像的組織圖](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

- [將組織圖匯出為 PDF](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf)

下載 PDF 前載入 html2canvas 與 jsPDF。

- [將組織圖與 OpenLayers 地圖連動](https://dabeng.github.io/angular-orgchart/#/integrate-map)

地圖預覽需要存取 OpenStreetMap。

- [互動式新增與移除節點](https://dabeng.github.io/angular-orgchart/#/edit-chart)

- [編輯橫向與縱向混排的組織圖](https://dabeng.github.io/angular-orgchart/#/edit-hybrid-chart)

- [拖放節點以調整隸屬關係](https://dabeng.github.io/angular-orgchart/#/drag-drop)

- [用 `getHierarchy()` 儲存目前階層](https://dabeng.github.io/angular-orgchart/#/get-hierarchy)

- [將目前階層儲存為扁平記錄](https://dabeng.github.io/angular-orgchart/#/get-flat-datasource)

- [用 CSS 類別為節點上色](https://dabeng.github.io/angular-orgchart/#/color-coded)

- [從指定階層改為垂直排列](https://dabeng.github.io/angular-orgchart/#/vertical-level)

- [預先收合指定分支](https://dabeng.github.io/angular-orgchart/#/default-collapsed)

- [將後代節點展開至指定深度](https://dabeng.github.io/angular-orgchart/#/expand-to-given-depth)

- [用新資料或選項更新組織圖](https://dabeng.github.io/angular-orgchart/#/reload-data)

- [使用自訂節點範本](https://dabeng.github.io/angular-orgchart/#/custom-template)

透過 `[nodeTemplate]` 傳入 Angular `TemplateRef`，保留即時繫結。

- [將節點放在特定階層](https://dabeng.github.io/angular-orgchart/#/level-offset)

![將節點放在特定階層](https://dabeng.github.io/OrgChart/img/level-offset.png)

- [設定不同的節點寬度](https://dabeng.github.io/angular-orgchart/#/nodes-of-different-widths)

![設定不同的節點寬度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [讓組織圖適應窄螢幕](https://dabeng.github.io/angular-orgchart/#/responsive-design)

- [在混合配置中拖放節點](https://dabeng.github.io/angular-orgchart/#/drag-drop-hybrid-chart)

- [只將選定的分支垂直排列](https://dabeng.github.io/angular-orgchart/#/data-prop-hybrid)

![只將選定的分支垂直排列](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

- [用 Font Awesome 替換內建圖示](https://dabeng.github.io/angular-orgchart/#/custom-icons)

- [緊密排列含有大量子節點的分支](https://dabeng.github.io/angular-orgchart/#/data-prop-compact)

![緊密排列含有大量子節點的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

- [繪製包含配偶群組的家譜](https://dabeng.github.io/angular-orgchart/#/family-tree)

![繪製包含配偶群組的家譜](https://dabeng.github.io/OrgChart/img/family-tree.png)

- [從扁平記錄建立同一棵家譜樹](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)

先將扁平記錄轉成家庭群組再繫結。一般扁平資料載入器不會依 `family_id` 分組。

- [在家譜中顯示自訂欄位標籤](https://dabeng.github.io/angular-orgchart/#/familytree-custom-properties)

![在家譜中顯示自訂欄位標籤](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地圖瀏覽組織圖](https://dabeng.github.io/angular-orgchart/#/minimap)

![用小地圖瀏覽組織圖](https://dabeng.github.io/OrgChart/img/minimap.png)

- [將選取的節點置中](https://dabeng.github.io/angular-orgchart/#/center-on-selected-node)

- [依名稱篩選節點](https://dabeng.github.io/angular-orgchart/#/filter-node)

- [標示隸屬路徑](https://dabeng.github.io/angular-orgchart/#/report-path)

- [標示父節點、子節點或同層節點](https://dabeng.github.io/angular-orgchart/#/get-related-nodes)

- [搭配混合配置、展開深度、同層切換與導覽](https://dabeng.github.io/angular-orgchart/#/options-hybrid-navigation)

- [搭配緊密配置、拖放規則、平移與縮放](https://dabeng.github.io/angular-orgchart/#/options-compact-drag)

- [搭配橫向配置、自訂欄位、範本與圖示](https://dabeng.github.io/angular-orgchart/#/options-horizontal-template)

- [搭配由下而上配置、導覽與 PDF 匯出](https://dabeng.github.io/angular-orgchart/#/options-export-navigation)

### 在本機執行範例

執行 `npm start`，再開啟 [localhost:4200](http://localhost:4200/) 。

### 展開與收合迴歸測試

執行下方單一 Cypress 測試檔，檢查桌面與窄螢幕的展開與收合互動，包括鍵盤操作和轉場中間影格。

```sh
npm run e2e -- --spec test/cypress/e2e/demo-collapse.cy.js
```

### 家譜迴歸測試

執行下方單一 Cypress 測試檔，檢查配偶分組、祖先與後代的可見性，以及反覆切換後的復原。

```sh
npm run e2e -- --spec test/cypress/e2e/family-tree.cy.js
```

## 使用

### 實例化組織結構圖

```ts
import { Component, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';

@Component({
  selector: 'team-chart', imports: [OrgChartComponent],
  template: `<angular-orgchart [data]="team" [options]="options" />`
})
export class TeamChart {
  readonly team = { id: 'ops', name: '營運部', children: [{ id: 'lead', name: '陳宇', role: '主管' }] };
  readonly options: ChartOptions = { nodeContent: 'role', zoom: true, minimap: true };
  readonly chart = viewChild(OrgChartComponent);
  snapshot() { return this.chart()?.api()?.getHierarchy(true); }
}
```

### 元件繫結

| 繫結 | 型別與行為 |
| --- | --- |
| `[data]` | `ChartSource`。優先於 `options.data`。載入新資料時請傳入新的物件或陣列參考；圖上的編輯不會寫回原始節點。 |
| `[options]` | `ChartOptions`，只合併變更的項目。替換物件時請明確指定值，例如 `zoom: false`；只移除原有的鍵不會重設該選項。 |
| `[nodeTemplate]` | `TemplateRef<NodeContext>`。以 `let-node` 取得目前的 `ChartNode`，可使用 Angular 繫結與事件；優先於 `options.nodeTemplate`。 |
| `(ready)` | 瀏覽器端的檢視初始化後發出 `ChartApi`。也可在元件參考上呼叫 `api()`；初始化之前為 `null`。 |
| `(nodeClick)` | 發出被點選節點的資料，不是 `MouseEvent` 或 DOM 元素。 |

```html
<ng-template #person let-node><strong>{{ node.name }}</strong></ng-template>
<angular-orgchart [data]="team" [nodeTemplate]="person" />
```

伺服器端只渲染空的宿主元素，互動功能在瀏覽器中初始化。元件銷毀時會清理圖表、事件監聽器與內嵌檢視。顯示應用程式資料時優先使用 Angular 範本；回傳字串的 `options.nodeTemplate` 僅適用於**可信任的 HTML**。

### 資料來源範例

套件入口匯出 `OrgChartComponent`、`NodeContext`、`ChartNode`、`ChartSource`、`ChartOptions`、`ChartApi`、`GraphData`、`GraphEdge`、`EdgeType`、`NodeId`、`NodePatch`、`SiblingPosition`、`Relation` 和 `Side`。`NodeContext.$implicit` 是目前的節點；`(ready)` 只在元件初始化時發出，後續重建可監聽 `initCompleted` 或 `init.orgchart`。若同時繫結 `[data]` 和 `[options]`，建議只透過 `[data]` 更新資料來源。

`ChartNode` 可攜帶業務欄位。決定個別節點如何排列的旗標放在**節點資料**裡；指定用哪個欄位作為標題或 ID，則放在**設定選項**裡。`ChartSource` 支援五種結構：

| 類型 | 寫法與規則 |
| --- | --- |
| 巢狀樹 | 一個根物件，`children` 是直屬子節點陣列，葉節點可省略。見上方的 `team`。 |
| 扁平資料列 | 一維陣列以 `parent_id` 關聯父節點。根節點省略該欄或設為 `null`。例如 `[{ id: 2, parent_id: 0, name: '陳宇' }, { id: 0, name: '營運部' }]` 的根是 `0`。子節點可以先出現，同層維持輸入順序。 |
| 分組家譜 | 外層陣列包含家庭群組，每組可有一人或多人。後代的群組放在對應成員的 `children` 中，例如 `[[{ id: 'a', name: '甲' }, { id: 'b', name: '乙', children: [[{ id: 'c', name: '丙' }]] }]]`。見[家譜範例](https://dabeng.github.io/angular-orgchart/#/family-tree)。 |
| HTML 清單 | 傳入瀏覽器中的 `HTMLUListElement`，而非 HTML 字串或選擇器。第一個根 `li` 的文字與 `data-*` 屬性形成節點，巢狀 `ul` 表示子節點。見[清單範例](https://dabeng.github.io/angular-orgchart/#/ul-datasource)。 |
| 有向無環圖 | `{ nodes, edges }`，邊的 `from` 和 `to` 對應節點 ID。共用部屬只繪製一次。 |

#### 帶 parent_id 的扁平陣列

將下列記錄直接繫結至 `[data]`，引擎會解析父節點參照：

```ts
readonly rows = [
  { id: 2, parent_id: 0, name: 'Support' },
  { id: 0, parent_id: null, name: 'Operations' }
];
```

```html
<angular-orgchart [data]="rows" />
```

非空的扁平陣列必須恰有一個根。`nodeId` 指定的欄位須為非空字串或有限數值；`0` 合法，`1` 與 `'1'` 視為同一個 ID。缺少 ID、重複 ID、找不到父節點、多個根或循環關聯都會報錯。空陣列不繪製節點。

### 資料屬性

| 節點欄位 | 用途 |
| --- | --- |
| `id`、`name`、業務欄位 | 預設以 `id` 識別節點、`name` 顯示標題。要匯出結構，請為**每個節點**指定唯一 ID。範本與回呼可讀取 `role` 等業務欄位。 |
| `collapsed`、`className` | `collapsed: true` 一開始會隱藏該節點的子節點；`className` 將 CSS 類別加在這個節點上，而非整張圖。 |
| `hybrid`、`compact` | `hybrid: true` 將後代垂直排列；`compact: true` 將該分支緊密排列。兩者皆適用時，垂直配置優先。 |
| `outsider` | 標記家譜群組中的外部成員；群組與後代關係仍由陣列結構決定。 |
| `children` | 樹中的直屬子節點，或家譜中對應成員的後代群組。 |
| `parent_id` | 僅用於扁平記錄；依設定的 `nodeId` 指向父節點。根節點應設為 `null` 或省略此欄位。 |

### 選項

將 `ChartOptions` 傳給 `[options]` 或 `api.setOptions()`。「未設」代表預設沒有設定該值。型別可對照[完整的 TypeScript 宣告](../projects/angular-orgchart/src/lib/chart-api.ts)。

| 選項 | 型別 | 預設值 | 用途 |
| --- | --- | --- | --- |
| `data` | `ChartSource` | — | 圖表資料來源；若元件同時傳入 `[data]`，以 `[data]` 為準。 |
| `dataFormat`<br>`edgeTypes` | `'auto' \| 'tree' \| 'graph'`<br>`Record<string, EdgeType>` | `'auto'`<br>— | 選擇資料格式；設定關係類型的標籤及實線/虛線。 |
| `sortableSiblings` | `boolean` | `false` | 允許拖到同層卡片邊緣排序；獨立於更換主管。 |
| `keyboardNavigation` | `boolean` | `false` | 樹中只保留一個卡片 Tab 停駐點，以方向鍵導覽。 |
| `nodeTitle`<br>`nodeContent`<br>`nodeId` | `string`<br>`string`<br>`string` | `'name'`<br>—<br>`'id'` | 都是欄位名稱，不是要顯示的字面值。設定 `nodeContent: 'role'` 可增加第二行。預設將標題與內文當作純文字。 |
| `nodeTemplate`<br>`createNode` | `(data: ChartNode) => string`<br>`(node: HTMLElement, data: ChartNode) => void` | —<br>— | `nodeTemplate(data)` 回傳可信任的 HTML，不會編譯 Angular 繫結。`createNode(element, data)` 可調整每個節點；使用 Angular 範本時，內容已掛載。此時滑鼠停留才會出現的控制項尚未建立。 |
| `initCompleted` | `(chart: HTMLElement) => void` | — | 圖表掛載後呼叫 `(chart: HTMLElement) => void`。與 `(ready)` 不同，參數是 DOM 元素，不是 API。 |
| `direction` | `'t2b' \| 'b2t' \| 'l2r' \| 'r2l'` | `'t2b'` | 由上往下。也可用 `'b2t'`（向上）、`'l2r'`（向右）、`'r2l'`（向左）；其他值會擲出 `RangeError`。 |
| `visibleLevel` | `boolean \| number` | `999` | 初始展開深度，根為第 1 層。`true` 還原為 999，`false` 只顯示第一層，`0` 初始隱藏所有節點。數值必須是非負整數。 |
| `verticalLevel`<br>`compact` | `number`<br>`boolean \| ((data: ChartNode) => boolean)` | —<br>— | 前者指定從哪一層起垂直排列，如 `3`。`compact: true` 對所有分支採用緊密配置，也可用 `(data) => boolean` 選擇分支；節點本身的緊密配置旗標仍有效。 |
| `toggleSiblingsResp` | `boolean` | `false` | 開啟後，左右箭頭可分別展開或收合同層中各自那一側的節點。 |
| `pan`<br>`zoom`<br>`minimap` | `boolean`<br>`boolean`<br>`boolean` | `false`<br>`false`<br>`false` | 拖曳背景可平移；以滾輪或雙指縮放。在縮圖中拖曳檢視框可以導覽；即使主圖關閉縮放，縮圖仍可使用滾輪。 |
| `zoomoutLimit`<br>`zoominLimit` | `number`<br>`number` | `0.5`<br>`7` | 縮放下限與上限，包含邊界。兩者必須是有限正數，且下限不得大於上限，否則擲出 `RangeError`。 |
| `draggable`<br>`drag`<br>`dropCriteria` | `boolean`<br>`boolean`<br>`(draggedNode: HTMLElement, dragZone: HTMLElement \| null, dropZone: HTMLElement) => boolean` | `false`<br>`false`<br>— | 允許拖曳節點以改變父節點。`drag` 是別名，同次設定中 `draggable` 優先。`dropCriteria(draggedNode, oldParent, candidate)` 的參數是 DOM 元素，原父節點可為 `null`；回傳 `false` 可排除該目標。 |
| `chartClass`<br>`icons` | `string`<br>`Partial<Record<Icon, string>>` | `''`<br>`oci` | 為 `.orgchart` 增加類別；圖示類別可逐鍵覆寫。鍵名：`theme`、`parentNode`、`expandToUp`、`collapseToDown`、`collapseToLeft`、`expandToRight`、`backToCompact`、`backToLoose`、`collapsed`、`expanded`、`spinner`。 |
| `exportButton`<br>`exportButtonName` | `boolean`<br>`string` | `false`<br>`'Export'` | 在圖表旁顯示內建下載按鈕並設定按鈕文字。自訂按鈕也可以直接呼叫 `api.export()`。 |
| `exportFilename`<br>`exportFileextension`<br>`exportScale` | `string`<br>`Extension`<br>`number` | `'OrgChart'`<br>`'png'`<br>`2` | 基本檔名、格式（`'png'` 或 `'pdf'`）、畫布解析度倍率。非正倍率以 `1` 處理；提高倍率可增加細節，不會放大 PDF 頁面的邏輯尺寸。 |

### 方法

透過 `(ready)` 或上例的 `chart().api()` 取得 `ChartApi`。`chartContainer` 是宿主元素，`chart` 是渲染出的 `.orgchart`（可為 `null`），`options` 是目前唯讀的設定。方法參數中的 `node` 指的是**畫面上的 `.node` 元素**，不是 ID、選擇器或資料物件。以下在營運部新增職位，然後取得可儲存的資料列：

```ts
import type { ChartApi } from '@dabeng/angular-orgchart';

function addAnalyst(api: ChartApi) {
  const parent = api.chart?.querySelector<HTMLElement>('#ops');
  if (!parent) return;
  api.addChildren(parent, [{ id: 'analyst', name: '分析師' }]);
  const rows = api.getFlatDatasource();
  if (typeof rows === 'string') throw new Error(rows);
  return rows;
}
```

#### 資料與生命週期契約

編輯只作用於圖表所持有的資料；分支重建後需重新取得分支內的元素。若要按需載入，請由應用程式發送請求，取得資料後呼叫 `addChildren` 或 `addAncestors`。收合或查詢關係本身不會發出網路請求。

若要為一般樹的根加入同層節點，可先呼叫 `addParent()`，再用 `addSiblings()` 為已不是根的節點新增同層節點。`ChartApi` 未公開 `moveNode()` 或 `expandToDepth()`。若要變更父節點，可啟用拖放，或在應用程式中修改資料後提供新的資料來源；初始展開深度由 `visibleLevel` 設定。

#### API 參考

以下簽名使用 `ChartApi` 的型別。節點引數應為已繪製的 `.node` 元素；編輯可能替換受影響分支的 DOM 節點。

| 方法 | 引數、回傳值與行為 |
| --- | --- |
| `getParents(node)` | 傳回卡片的所有父節點（樹或圖皆可）。 |
| `getGraph()`, `getEdges(filter?)` | 取得圖快照或依條件篩選邊。樹狀快照不能表示多重關係。 |
| `updateNode(id, patch)` | 就地修改業務欄位，傳回卡片或 `null`，不得修改結構欄位。 |
| `addSiblings(anchor, batch, position)` | 將一批節點依序插在錨點前後，不改變父節點。 `position: 'before' \| 'after'`. |
| [`init(options?)`](#init)、[`destroy()`](#destroy) | 前者接受部分設定並重建圖表；後者釋放監聽器、觀察器、控制項與圖表，將 `chart` 設為 `null`，可重複呼叫。兩者皆回傳 API 實例。通常由 Angular 負責銷毀。 |
| [`setOptions(patch)`](#setoptions)、[`setOptions(key, value)`](#setoptions) | 回傳 API 實例。平移、縮放、縮圖、縮放邊界以及匯出檔名、格式、倍率會就地更新；資料、版面與節點渲染選項則會重建圖表，之後須重新取得節點元素。 |
| [`attachMinimap()`](#attachminimap)、[`detachMinimap()`](#detachminimap)、[`updateMinimap(forceRefresh?)`](#updateminimap) | 建立或移除縮圖，或同步更新其檢視框。傳 `true` 也會重繪預覽節點。一般開關宜用 `setOptions('minimap', true)`，讓設定與畫面保持一致。回傳 `void`。 |
| [`setChartScale(chart, multiplier, anchor?)`](#setchartscale) | 接受圖表 DOM 與**相對倍率**：`1.2` 是在目前比例上放大 20%，受上下限約束。可傳入檢視區座標 `{ x, y }` 固定縮放中心，預設使用容器中心。回傳 `void`。 |
| [`addParent(currentRoot, data)`](#addparent) | 在目前的根元素外新增一個父節點，`data` 是新父節點的資料。 |
| [`addAncestors(data, parentId)`](#addancestors) | 加入一棵祖先樹，把原本的根接在**新樹中** ID 為 `parentId` 的節點下。 |
| [`addChildren(node, data)`](#addchildren)、[`addDescendants(data, parent)`](#adddescendants) | 向指定父元素加入子節點陣列或家譜群組，可包含多層後代。兩個方法的引數順序相反。 |
| [`addSiblings(node, data)`](#addsiblings) | 將陣列中的節點加入指定節點所在的同一層。 |
| [`removeNodes(node)`](#removenodes) | 移除該節點與整棵子樹；移除樹根時也會清理圖表。 |
| [`getHierarchy(includeNodeData?)`](#gethierarchy) | 預設只回傳 ID 與子節點；傳 `true` 一併回傳節點欄位。家譜保留群組陣列。圖表不存在、沒有節點或有節點缺少 ID 時回傳**錯誤字串**。 |
| [`getFlatDatasource()`](#getflatdatasource) | 以深度優先順序回傳扁平快照，包含已隱藏的節點。`parent_id` 反映目前的父節點，根為 `null`；錯誤回傳與上一項相同。家譜的 `family_id` 每次匯出才產生，還原群組請見[家譜轉換範例](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)。 |
| [`getParent(node)`](#getparent)、[`getChildren(node)`](#getchildren)、[`getSiblings(node)`](#getsiblings) | 回傳直接關係的 DOM 元素：父節點是一個元素或 `null`；子節點、同層節點是陣列，可以是空陣列。 |
| [`getRelatedNodes(node, relation)`](#getrelatednodes)、[`getNodeState(node, relation)`](#getnodestate) | `relation` 為 `'parent'`、`'children'` 或 `'siblings'`。前者回傳對應的元素或陣列，包含隱藏節點；後者回傳 `{ exist, visible }`，只描述**已載入**的關係，且可見不表示出現在畫面內。 |
| [`hideParent(node)`](#hideparent)、[`showParent(node)`](#showparent)、[`hideChildren(node)`](#hidechildren)、[`showChildren(node)`](#showchildren) | 收合或顯示相關分支，不刪除資料，回傳 `void`。 |
| [`hideSiblings(node, side?)`](#hidesiblings)、[`showSiblings(node, side?)`](#showsiblings) | 預設作用於兩側；傳 `'left'` 或 `'right'` 只操作單側，回傳 `void`。 |
| [`export(filename?, extension?)`](#export) | 省略參數時使用選項的預設值。忙碌或沒有可用圖表時回傳 `false`；否則回傳 Promise，下載完成後得到 `HTMLCanvasElement`。失敗時 Promise 會被拒絕，並發出 `export-error.orgchart`，呼叫端應處理例外。 |
| [`exportPNG(canvas, filename)`](#exportpng)、[`exportPDF(canvas, filename, exportScale?)`](#exportpdf) | 直接下載現有畫布；檔名不含副檔名。PDF 倍率預設 `1`，用於依照畫布解析度決定頁面尺寸。回傳 `void`。 |

#### init

```ts
init(options?: ChartOptions): this
```

合併設定並重建圖表，回傳 API 執行個體。可傳入 `data` 替換資料來源；若元件已繫結 `[data]`，建議替換該輸入的參照，讓 Angular 輸入與圖表保持一致。

```ts
api.init({ data: { id: 'ops', name: 'Operations' } });
```

#### destroy

```ts
destroy(): this
```

釋放圖表並將 `chart` 設為 `null`。回傳 API，可重複呼叫。元件銷毀時通常由 Angular 清理。

#### setOptions

```ts
setOptions(options: ChartOptions): this
setOptions<Key extends keyof ChartOptions>(key: Key, value: ChartOptions[Key]): this
```

回傳 API 實例。平移、縮放、縮圖、縮放邊界以及匯出檔名、格式、倍率會就地更新；資料、版面與節點渲染選項則會重建圖表，之後須重新取得節點元素。

```ts
api.setOptions({ pan: true, zoom: true });
api.setOptions('minimap', true);
```

#### attachMinimap

```ts
attachMinimap(): void
```

為目前圖表建立小地圖，回傳 `void`。若要持續啟用，請用 `setOptions('minimap', true)`。

#### detachMinimap

```ts
detachMinimap(): void
```

移除小地圖，回傳 `void`。若要同時更新選項，請用 `setOptions('minimap', false)`。

#### updateMinimap

```ts
updateMinimap(forceRefresh?: boolean): void
```

同步更新小地圖的檢視範圍。傳入 `true` 也會重繪預覽節點。回傳 `void`。

#### addAncestors

```ts
addAncestors(data: ChartNode, parentId: string | number): void
```

加入一棵祖先樹，把原本的根接在**新樹中** ID 為 `parentId` 的節點下。

```ts
api.addAncestors({ id: 'company', name: 'Company' }, 'company');
```

#### addDescendants

```ts
addDescendants(data: ChartNode[] | ChartNode[][], parent: HTMLElement): void
```

向指定父元素加入子節點陣列或家譜群組，可包含多層後代。兩個方法的引數順序相反。

#### addParent

```ts
addParent(currentRoot: HTMLElement, data: ChartNode): void
```

在目前的根元素外新增一個父節點，`data` 是新父節點的資料。

#### addSiblings

```ts
addSiblings(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

將陣列中的節點加入指定節點所在的同一層。

#### addChildren

```ts
addChildren(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void
```

向指定父元素加入子節點陣列或家譜群組，可包含多層後代。兩個方法的引數順序相反。

#### removeNodes

```ts
removeNodes(node: HTMLElement): void
```

移除該節點與整棵子樹；移除樹根時也會清理圖表。

#### getHierarchy

```ts
getHierarchy(includeNodeData?: boolean): ChartNode | ChartNode[][] | string
```

預設只回傳 ID 與子節點；傳 `true` 一併回傳節點欄位。家譜保留群組陣列。圖表不存在、沒有節點或有節點缺少 ID 時回傳**錯誤字串**。

```ts
const tree = api.getHierarchy(true);
if (typeof tree === 'string') throw new Error(tree);
```

#### getFlatDatasource

```ts
getFlatDatasource(): ChartNode[] | string
```

以深度優先順序回傳扁平快照，包含已隱藏的節點。`parent_id` 反映目前的父節點，根為 `null`；錯誤回傳與上一項相同。家譜的 `family_id` 每次匯出才產生，還原群組請見[家譜轉換範例](https://dabeng.github.io/angular-orgchart/#/family-tree-with-flat-datasource)。

#### hideParent

```ts
hideParent(node: HTMLElement): void
```

隱藏指定節點上方的父層分支但保留記錄，回傳 `void`。

#### showParent

```ts
showParent(node: HTMLElement): void
```

顯示指定節點的直屬父節點，回傳 `void`。

#### hideChildren

```ts
hideChildren(node: HTMLElement): void
```

收合指定節點的後代但保留記錄，回傳 `void`。

#### showChildren

```ts
showChildren(node: HTMLElement): void
```

顯示指定節點的下一層子節點，回傳 `void`。

#### hideSiblings

```ts
hideSiblings(node: HTMLElement, direction?: Side): void
```

預設作用於兩側；傳 `'left'` 或 `'right'` 只操作單側，回傳 `void`。

#### showSiblings

```ts
showSiblings(node: HTMLElement, direction?: Side): void
```

預設作用於兩側；傳 `'left'` 或 `'right'` 只操作單側，回傳 `void`。

#### getNodeState

```ts
getNodeState(node: HTMLElement, relation: Relation): { exist: boolean; visible: boolean }
```

傳入已繪製的節點與關係（`parent`、`children` 或 `siblings`），回傳已載入關係的 `{ exist, visible }`。可見不代表位於檢視區內。

```ts
const root = api.chart?.querySelector<HTMLElement>('.node');
if (root && api.getNodeState(root, 'children').exist) api.showChildren(root);
```

#### getRelatedNodes

```ts
getRelatedNodes(node: HTMLElement, relation: 'parent'): HTMLElement | null
getRelatedNodes(node: HTMLElement, relation: 'siblings' | 'children'): HTMLElement[]
```

關係為 `parent` 時回傳元素或 `null`；`children` 和 `siblings` 回傳陣列。也可以查到隱藏的節點。

#### getParent

```ts
getParent(node: HTMLElement): HTMLElement | null
```

回傳直屬父節點的 `.node` 元素；根節點回傳 `null`。

#### getSiblings

```ts
getSiblings(node: HTMLElement): HTMLElement[]
```

回傳同一父節點下的其他 `.node` 元素陣列，可以為空。

#### getChildren

```ts
getChildren(node: HTMLElement): HTMLElement[]
```

回傳直屬子節點的 `.node` 陣列，包含隱藏的子節點；葉節點回傳空陣列。

#### setChartScale

```ts
setChartScale(chart: HTMLElement, multiplier: number, anchor?: { x: number; y: number }): void
```

接受圖表 DOM 與**相對倍率**：`1.2` 是在目前比例上放大 20%，受上下限約束。可傳入檢視區座標 `{ x, y }` 固定縮放中心，預設使用容器中心。回傳 `void`。

```ts
if (api.chart) api.setChartScale(api.chart, 1.2);
```

#### export

```ts
export(filename?: string, extension?: Extension): Promise<HTMLCanvasElement> | false
```

省略參數時使用選項的預設值。忙碌或沒有可用圖表時回傳 `false`；否則回傳 Promise，下載完成後得到 `HTMLCanvasElement`。失敗時 Promise 會被拒絕，並發出 `export-error.orgchart`，呼叫端應處理例外。

一般繪圖不需要匯出用的套件。匯出前載入提供 `window.html2canvas` 的瀏覽器指令碼；PDF 另需 `window.jspdf.jsPDF` 或 `window.jsPDF`。載入順序見 [PDF 範例](https://dabeng.github.io/angular-orgchart/#/export-chart-pdf)。

```ts
const result = api.export('team', 'pdf');
if (result !== false) await result;
```

#### exportPNG

```ts
exportPNG(canvas: HTMLCanvasElement, filename: string): void
```

將現有畫布下載為 PNG。檔名不含副檔名，回傳 `void`。

#### exportPDF

```ts
exportPDF(canvas: HTMLCanvasElement, filename: string, exportScale?: number): void
```

將現有畫布下載為 PDF。檔名不含副檔名，可傳入建立畫布時的倍率（預設 `1`）以保留頁面的邏輯尺寸。回傳 `void`。

### 事件

可在 `(ready)` 中取得宿主元素並訂閱原生事件。引擎插入圖表後會非同步派發 `init.orgchart`。一般節點點擊可用 `(nodeClick)`，不必讀取內部 DOM 欄位。見[使用 `DestroyRef` 的拖放監聽範例](./README.md#events)。

Angular 的輸出見[元件繫結](#元件繫結)。原生事件會向上傳遞，可用 `api.chartContainer.addEventListener(...)` 在宿主元素監聽，讓圖表重建後仍可接收事件。事件名稱須包含 `.orgchart`；應用程式自行註冊的監聽器也應自行清理。

| DOM 事件 | 觸發時機與參數 |
| --- | --- |
| `init.orgchart` | 圖表渲染後觸發；`event.target` 是圖表元素。 |
| `show-children.orgchart`、`hide-children.orgchart` | 節點邊緣的控制項展開或收合子節點時觸發。將 `children` 換成 `parent` 或 `siblings` 可監聽其他兩種關係。 |
| `nodedrop.orgchart` | 在節點移動**之前**觸發。`event.detail` 含 `draggedNode`、`dragZone`（原父節點）、`dropZone`（目標父節點）；呼叫 `event.preventDefault()` 可取消移動。 |
| `otherdropped.orgchart` | 放入圖表外部的可拖曳項目時觸發，可讀取 `detail.draggedItem` 與 `detail.dropZone`。 |
| `export-error.orgchart` | 渲染或下載失敗；原始例外位於 `detail.error`。 |

### 使用技巧

在應用程式的全域樣式中，於 `.orgchart` 設定 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-duration`，可調整尺寸、顏色與動畫。不同部門可用節點的 `className` 區分。滑鼠停留或取得焦點時出現展開與收合控制項；控制項取得焦點後也可用 Enter 或空白鍵操作。

#### 如何隱藏預設的展開與收合箭頭？

在 `[options]` 設定 `chartClass: 'noncollapsable'` 可隱藏邊緣控制項，不會移除圖表資料。

#### 為什麼平移後看不到圖表？

收合分支不會還原平移或縮放。可以清除圖表變換並更新小地圖來重設檢視：

```ts
if (api.chart) {
  api.chart.style.transform = '';
  api.updateMinimap();
}
```

## 瀏覽器相容性

請使用 [Angular 支援的現代瀏覽器](https://angular.dev/reference/versions#browser-support)，並確認支援 CSS `:has()` 與圖表使用的 DOM API。Cypress 會在實際瀏覽器中檢查圖表互動。不支援 Internet Explorer。伺服器算繪時宿主元素為空，圖表在瀏覽器中初始化。
