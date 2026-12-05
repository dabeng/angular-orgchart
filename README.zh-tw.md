![Angular OrgChart](./cover.jpg)

# Angular OrgChart

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

適用於 Angular 22 的獨立組織圖與家譜元件。套件內含版面配置與互動引擎，不依賴 jQuery 或 `orgchart`。本版沿用原版 OrgChart v8 的互動方式，但 Angular 應用程式匯入的是獨立元件，不能直接取代 Angular 8 的 NgModule。

[快速入門](#快速入門) · [元件繫結](#元件繫結) · [資料來源](#資料來源) · [設定選項](#設定選項) · [實例方法](#實例方法) · [事件與匯出](#事件與匯出) · [執行範例](#執行範例) · [發佈](#發佈)

## 快速入門

在 `@angular/core` 與 `@angular/common` 符合 `^22.3.0` 的專案中執行 `npm install @dabeng/angular-orgchart`，然後直接匯入元件。樣式已隨元件載入，不需要另外匯入 CSS 或註冊模組。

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
  readonly chart = viewChild.required(OrgChartComponent);
  snapshot() { return this.chart().api()?.getHierarchy(true); }
}
```

## 元件繫結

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

## 資料來源

`ChartNode` 可攜帶業務欄位。決定個別節點如何排列的旗標放在**節點資料**裡；指定用哪個欄位作為標題或 ID，則放在**設定選項**裡。`ChartSource` 支援四種結構：

| 類型 | 寫法與規則 |
| --- | --- |
| 巢狀樹 | 一個根物件，`children` 是直屬子節點陣列，葉節點可省略。見上方的 `team`。 |
| 扁平資料列 | 一維陣列以 `parent_id` 關聯父節點。根節點省略該欄或設為 `null`。例如 `[{ id: 2, parent_id: 0, name: '陳宇' }, { id: 0, name: '營運部' }]` 的根是 `0`。子節點可以先出現，同層維持輸入順序。 |
| 分組家譜 | 外層陣列包含家庭群組，每組可有一人或多人。後代的群組放在對應成員的 `children` 中，例如 `[[{ id: 'a', name: '甲' }, { id: 'b', name: '乙', children: [[{ id: 'c', name: '丙' }]] }]]`。見[家譜範例](demo/family-tree.html)。 |
| HTML 清單 | 傳入瀏覽器中的 `HTMLUListElement`，而非 HTML 字串或選擇器。第一個根 `li` 的文字與 `data-*` 屬性形成節點，巢狀 `ul` 表示子節點。見[清單範例](demo/ul-datasource.html)。 |

非空的扁平陣列必須恰有一個根。`nodeId` 指定的欄位須為非空字串或有限數值；`0` 合法，`1` 與 `'1'` 視為同一個 ID。缺少 ID、重複 ID、找不到父節點、多個根或循環關聯都會報錯。空陣列不繪製節點。

| 節點欄位 | 用途 |
| --- | --- |
| `id`、`name`、業務欄位 | 預設以 `id` 識別節點、`name` 顯示標題。要匯出結構，請為**每個節點**指定唯一 ID。範本與回呼可讀取 `role` 等業務欄位。 |
| `collapsed`、`className` | `collapsed: true` 一開始會隱藏該節點的子節點；`className` 將 CSS 類別加在這個節點上，而非整張圖。 |
| `hybrid`、`compact` | `hybrid: true` 將後代垂直排列；`compact: true` 將該分支緊密排列。兩者皆適用時，垂直配置優先。 |
| `outsider` | 標記家譜群組中的外部成員；群組與後代關係仍由陣列結構決定。 |

## 設定選項

將 `ChartOptions` 傳給 `[options]` 或 `api.setOptions()`。「未設」代表預設沒有設定該值。型別可對照[完整的 TypeScript 宣告](projects/angular-orgchart/src/lib/chart-api.ts)。

| 選項 | 預設值 | 用途 |
| --- | --- | --- |
| `data` | 未設 | 圖表資料來源；若元件同時傳入 `[data]`，以 `[data]` 為準。 |
| `nodeTitle`、`nodeContent`、`nodeId` | `'name'`、未設、`'id'` | 都是欄位名稱，不是要顯示的字面值。設定 `nodeContent: 'role'` 可增加第二行。預設將標題與內文當作純文字。 |
| `nodeTemplate`、`createNode` | 未設 | `nodeTemplate(data)` 回傳可信任的 HTML，不會編譯 Angular 繫結。`createNode(element, data)` 可調整每個節點；使用 Angular 範本時，內容已掛載。此時滑鼠停留才會出現的控制項尚未建立。 |
| `initCompleted` | 未設 | 圖表掛載後呼叫 `(chart: HTMLElement) => void`。與 `(ready)` 不同，參數是 DOM 元素，不是 API。 |
| `direction` | `'t2b'` | 由上往下。也可用 `'b2t'`（向上）、`'l2r'`（向右）、`'r2l'`（向左）；其他值會擲出 `RangeError`。 |
| `visibleLevel` | `999` | 初始展開深度，根為第 1 層。`true` 還原為 999，`false` 只顯示第一層，`0` 初始隱藏所有節點。數值必須是非負整數。 |
| `verticalLevel`、`compact` | 未設 | 前者指定從哪一層起垂直排列，如 `3`。`compact: true` 對所有分支採用緊密配置，也可用 `(data) => boolean` 選擇分支；節點本身的緊密配置旗標仍有效。 |
| `toggleSiblingsResp` | `false` | 開啟後，左右箭頭可分別展開或收合同層中各自那一側的節點。 |
| `pan`、`zoom`、`minimap` | 均為 `false` | 拖曳背景可平移；以滾輪或雙指縮放。在縮圖中拖曳檢視框可以導覽；即使主圖關閉縮放，縮圖仍可使用滾輪。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7` | 縮放下限與上限，包含邊界。兩者必須是有限正數，且下限不得大於上限，否則擲出 `RangeError`。 |
| `draggable`、`drag`、`dropCriteria` | `false`、別名、未設 | 允許拖曳節點以改變父節點。`drag` 是別名，同次設定中 `draggable` 優先。`dropCriteria(draggedNode, oldParent, candidate)` 的參數是 DOM 元素，原父節點可為 `null`；回傳 `false` 可排除該目標。 |
| `chartClass`、`icons` | `''`、內建 `oci` 類別 | 為 `.orgchart` 增加類別；圖示類別可逐鍵覆寫。鍵名：`theme`、`parentNode`、`expandToUp`、`collapseToDown`、`collapseToLeft`、`expandToRight`、`backToCompact`、`backToLoose`、`collapsed`、`expanded`、`spinner`。 |
| `exportButton`、`exportButtonName` | `false`、`'Export'` | 在圖表旁顯示內建下載按鈕並設定按鈕文字。自訂按鈕也可以直接呼叫 `api.export()`。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `'OrgChart'`、`'png'`、`2` | 基本檔名、格式（`'png'` 或 `'pdf'`）、畫布解析度倍率。非正倍率以 `1` 處理；提高倍率可增加細節，不會放大 PDF 頁面的邏輯尺寸。 |

## 實例方法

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

| 生命週期與導覽 | 參數、回傳值及影響 |
| --- | --- |
| `init(options?)`、`destroy()` | 前者接受部分設定並重建圖表；後者釋放監聽器、觀察器、控制項與圖表，將 `chart` 設為 `null`，可重複呼叫。兩者皆回傳 API 實例。通常由 Angular 負責銷毀。 |
| `setOptions(patch)`、`setOptions(key, value)` | 回傳 API 實例。平移、縮放、縮圖、縮放邊界以及匯出檔名、格式、倍率會就地更新；資料、版面與節點渲染選項則會重建圖表，之後須重新取得節點元素。 |
| `attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)` | 建立或移除縮圖，或同步更新其檢視框。傳 `true` 也會重繪預覽節點。一般開關宜用 `setOptions('minimap', true)`，讓設定與畫面保持一致。回傳 `void`。 |
| `setChartScale(chart, multiplier, anchor?)` | 接受圖表 DOM 與**相對倍率**：`1.2` 是在目前比例上放大 20%，受上下限約束。可傳入檢視區座標 `{ x, y }` 固定縮放中心，預設使用容器中心。回傳 `void`。 |

| 編輯方法（皆回傳 `void`） | 對結構的影響 |
| --- | --- |
| `addParent(currentRoot, data)` | 在目前的根元素外新增一個父節點，`data` 是新父節點的資料。 |
| `addAncestors(data, parentId)` | 加入一棵祖先樹，把原本的根接在**新樹中** ID 為 `parentId` 的節點下。 |
| `addChildren(node, data)`、`addDescendants(data, parent)` | 向指定父元素加入子節點陣列或家譜群組，可包含多層後代。兩個方法的引數順序相反。 |
| `addSiblings(node, data)` | 將陣列中的節點加入指定節點所在的同一層。 |
| `removeNodes(node)` | 移除該節點與整棵子樹；移除樹根時也會清理圖表。 |

編輯只作用於圖表所持有的資料；分支重建後需重新取得分支內的元素。若要按需載入，請由應用程式發送請求，取得資料後呼叫 `addChildren` 或 `addAncestors`。收合或查詢關係本身不會發出網路請求。

| 查詢與顯示 | 回傳值與用途 |
| --- | --- |
| `getHierarchy(includeNodeData?)` | 預設只回傳 ID 與子節點；傳 `true` 一併回傳節點欄位。家譜保留群組陣列。圖表不存在、沒有節點或有節點缺少 ID 時回傳**錯誤字串**。 |
| `getFlatDatasource()` | 以深度優先順序回傳扁平快照，包含已隱藏的節點。`parent_id` 反映目前的父節點，根為 `null`；錯誤回傳與上一項相同。家譜的 `family_id` 每次匯出才產生，還原群組請見[家譜轉換範例](demo/family-tree-with-flat-datasource.html)。 |
| `getParent(node)`、`getChildren(node)`、`getSiblings(node)` | 回傳直接關係的 DOM 元素：父節點是一個元素或 `null`；子節點、同層節點是陣列，可以是空陣列。 |
| `getRelatedNodes(node, relation)`、`getNodeState(node, relation)` | `relation` 為 `'parent'`、`'children'` 或 `'siblings'`。前者回傳對應的元素或陣列；後者回傳 `{ exist, visible }`，只描述**已載入**的關係。 |
| `hideParent(node)`、`showParent(node)`、`hideChildren(node)`、`showChildren(node)` | 收合或顯示相關分支，不刪除資料，回傳 `void`。 |
| `hideSiblings(node, side?)`、`showSiblings(node, side?)` | 預設作用於兩側；傳 `'left'` 或 `'right'` 只操作單側，回傳 `void`。 |

## 事件與匯出

Angular 的輸出見[元件繫結](#元件繫結)。原生事件會向上傳遞，可用 `api.chartContainer.addEventListener(...)` 在宿主元素監聽，讓圖表重建後仍可接收事件。事件名稱須包含 `.orgchart`；應用程式自行註冊的監聽器也應自行清理。

| DOM 事件 | 觸發時機與參數 |
| --- | --- |
| `init.orgchart` | 圖表渲染後觸發；`event.target` 是圖表元素。 |
| `show-children.orgchart`、`hide-children.orgchart` | 節點邊緣的控制項展開或收合子節點時觸發。將 `children` 換成 `parent` 或 `siblings` 可監聽其他兩種關係。 |
| `nodedrop.orgchart` | 在節點移動**之前**觸發。`event.detail` 含 `draggedNode`、`dragZone`（原父節點）、`dropZone`（目標父節點）；呼叫 `event.preventDefault()` 可取消移動。 |
| `otherdropped.orgchart` | 放入圖表外部的可拖曳項目時觸發，可讀取 `detail.draggedItem` 與 `detail.dropZone`。 |
| `export-error.orgchart` | 渲染或下載失敗；原始例外位於 `detail.error`。 |

一般繪圖不需要匯出用的套件。匯出前載入提供 `window.html2canvas` 的瀏覽器指令碼；PDF 另需 `window.jspdf.jsPDF` 或 `window.jsPDF`。載入順序見 [PDF 範例](demo/export-chart-pdf.html)。

| 下載方法 | 回傳值與注意事項 |
| --- | --- |
| `export(filename?, extension?)` | 省略參數時使用選項的預設值。忙碌或沒有可用圖表時回傳 `false`；否則回傳 Promise，下載完成後得到 `HTMLCanvasElement`。失敗時 Promise 會被拒絕，並發出 `export-error.orgchart`，呼叫端應處理例外。 |
| `exportPNG(canvas, filename)`、`exportPDF(canvas, filename, exportScale?)` | 直接下載現有畫布；檔名不含副檔名。PDF 倍率預設 `1`，用於依照畫布解析度決定頁面尺寸。回傳 `void`。 |

在應用程式的全域樣式中，於 `.orgchart` 設定 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color`、`--oc-control-hover-color`、`--oc-duration`，可調整尺寸、顏色與動畫。不同部門可用節點的 `className` 區分。滑鼠停留時出現展開與收合控制項；控制項取得焦點後也可用 Enter 或空白鍵操作。

## 執行範例

使用 Node 24.15+（24.x），或根套件宣告的相容版本。複製此儲存庫後，執行 `npm ci` 安裝相依套件。

| 指令 | 結果 |
| --- | --- |
| `npm start` | 在 `http://localhost:4200/` 瀏覽 46 個原生 Angular 預覽，可調整圖表、編輯節點和檢查資料。舊的 `/demo/*.html` 連結仍可使用。 |
| `npm run test:examples` | 建置公開套件，對每個獨立範例的檔案分別執行嚴格的 Angular 範本檢查，再測試編輯、篩選、按需載入等互動。 |
| `npm run build` | 程式庫輸出至 `dist/angular-orgchart`，範例網站輸出至 `dist/demo/browser`。 |
| `npm test`、`npm run e2e` | 前者執行單元、DOM 整合與 Angular 元件測試；後者啟動本機伺服器並執行 Cypress 瀏覽器測試。 |

**Standalone Angular usage** 示範如何以 `@dabeng/angular-orgchart` 在自己的應用程式中實作目前的功能，而非預覽工作台的原始碼。依分頁下方的路徑複製[獨立範例檔案](demo/source)；展開 **Use this example in your app** 即可查看所需的設定、指令碼或圖片。

[範例目錄](demo/index.html) · [按需載入](demo/ondemand-loading-data.html) · [編輯](demo/edit-chart.html) · [拖放](demo/drag-drop.html) · [縮圖](demo/minimap.html)

## 發佈

**示範網站（GitHub Pages）：** 安裝相依套件（`npm ci`）後，以有權推送至 `origin` 的 Git 帳號執行 `npm run deploy:demo`。此指令只將 `dist/demo/browser` 的建置產物發佈到專用的 `gh-pages` 分支，取代原有的網站檔案。首次推送後，在儲存庫的 **Settings → Pages → Deploy from a branch** 選擇 **gh-pages / (root)** 並儲存。[網站首頁](https://dabeng.github.io/angular-orgchart/)直接列出所有範例。只建置而不推送可用 `npm run build:demo`；兩者都不會發佈 npm 套件。

若 npm 尚無此套件，請先以擁有 `@dabeng` 權限的帳號，在儲存庫根目錄依序執行 `npm ci`、`npm test`、`npm run build:lib`、`npm publish ./dist/angular-orgchart --access public`，完成首次發佈。

後續版本使用 [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)。在 npm 套件設定中選 GitHub Actions，擁有者填 `dabeng`，儲存庫填 `angular-orgchart`，工作流程檔名填 `publish.yaml`，勾選允許 `npm publish`，環境名稱留空。GitHub 無需儲存 npm 權杖。

在[程式庫的發佈資訊檔](projects/angular-orgchart/package.json)中更新版本並提交，再於該次提交建立相符的 `v` 標籤。例如版本 `2.0.1`：

```sh
git tag v2.0.1
git push origin v2.0.1
```

[發佈工作流程](.github/workflows/publish.yaml)會核對標籤、執行測試、建置程式庫，再從 `dist/angular-orgchart` 發佈附有來源證明的 npm 套件。無須另行建立 GitHub Release。
