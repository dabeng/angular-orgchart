import sources from './standalone-sources.json';
import type { Type } from '@angular/core';
import type { ChartExample } from './chart-example';
import { DemoLocalDatasource } from './examples/local-datasource.component';
import { DemoFlatDatasource } from './examples/flat-datasource.component';
import { DemoUlDatasource } from './examples/ul-datasource.component';
import { DemoAjaxDatasource } from './examples/ajax-datasource.component';
import { DemoOndemandLoadingData } from './examples/ondemand-loading-data.component';
import { DemoReloadData } from './examples/reload-data.component';
import { DemoBottom2top } from './examples/bottom2top.component';
import { DemoLeft2right } from './examples/left2right.component';
import { DemoRight2left } from './examples/right2left.component';
import { DemoVerticalLevel } from './examples/vertical-level.component';
import { DemoDataPropHybrid } from './examples/data-prop-hybrid.component';
import { DemoDataPropCompact } from './examples/data-prop-compact.component';
import { DemoLevelOffset } from './examples/level-offset.component';
import { DemoNodesOfDifferentWidths } from './examples/nodes-of-different-widths.component';
import { DemoResponsiveDesign } from './examples/responsive-design.component';
import { Demo10000Nodes } from './examples/10000-nodes.component';
import { DemoPanZoom } from './examples/pan-zoom.component';
import { DemoMinimap } from './examples/minimap.component';
import { DemoToggleSibsResp } from './examples/toggle-sibs-resp.component';
import { DemoDefaultCollapsed } from './examples/default-collapsed.component';
import { DemoExpandToGivenDepth } from './examples/expand-to-given-depth.component';
import { DemoCenterOnSelectedNode } from './examples/center-on-selected-node.component';
import { DemoFilterNode } from './examples/filter-node.component';
import { DemoReportPath } from './examples/report-path.component';
import { DemoGetRelatedNodes } from './examples/get-related-nodes.component';
import { DemoEditChart } from './examples/edit-chart.component';
import { DemoEditHybridChart } from './examples/edit-hybrid-chart.component';
import { DemoDragDrop } from './examples/drag-drop.component';
import { DemoDragDropHybridChart } from './examples/drag-drop-hybrid-chart.component';
import { DemoGetHierarchy } from './examples/get-hierarchy.component';
import { DemoGetFlatDatasource } from './examples/get-flat-datasource.component';
import { DemoColorCoded } from './examples/color-coded.component';
import { DemoOptionCreateNode } from './examples/option-createNode.component';
import { DemoCustomTemplate } from './examples/custom-template.component';
import { DemoCustomIcons } from './examples/custom-icons.component';
import { DemoExportChart } from './examples/export-chart.component';
import { DemoExportChartPdf } from './examples/export-chart-pdf.component';
import { DemoExportChartWithPictures } from './examples/export-chart-with-pictures.component';
import { DemoFamilyTree } from './examples/family-tree.component';
import { DemoFamilyTreeWithFlatDatasource } from './examples/family-tree-with-flat-datasource.component';
import { DemoFamilytreeCustomProperties } from './examples/familytree-custom-properties.component';
import { DemoIntegrateMap } from './examples/integrate-map.component';
import { DemoOptionsCompactDrag } from './examples/options-compact-drag.component';
import { DemoOptionsExportNavigation } from './examples/options-export-navigation.component';
import { DemoOptionsHorizontalTemplate } from './examples/options-horizontal-template.component';
import { DemoOptionsHybridNavigation } from './examples/options-hybrid-navigation.component';

import { DemoKeyboardNavigation } from '@demo-source/keyboard-navigation.component';
import { DemoSortSiblings } from '@demo-source/sort-siblings.component';
import { DemoInsertSiblings } from '@demo-source/insert-siblings.component';
import { DemoUpdateNode } from '@demo-source/update-node.component';
import { DemoMultiParent } from '@demo-source/multi-parent.component';
import { DemoLayeredLayout } from '@demo-source/layered-layout.component';
import { DemoMatrixReporting } from '@demo-source/matrix-reporting.component';
import { DemoGlobalReporting } from '@demo-source/global-reporting.component';
import { DemoJointVentures } from '@demo-source/joint-ventures.component';
import { DemoServiceCoverage } from '@demo-source/service-coverage.component';
import { DemoReorgTimeline } from '@demo-source/reorg-timeline.component';
import { DemoBicycleParts } from '@demo-source/bicycle-parts.component';

export interface StandaloneSource { files: string[]; publicData?: string[]; assets?: string[] }
export interface Demo { id: keyof typeof sources; name: string; category: string; subtitle: string; component: Type<ChartExample | import('@demo-source/interactive-chart').InteractiveChart>; standalone?: boolean; source: StandaloneSource }
const catalog: Omit<Demo, 'source'>[] = [
  { id: 'local-datasource', name: "Local datasource", category: 'Data', subtitle: "Bind a local team to the chart's data input. Open the JSON tab to see the records used by the component.", component: DemoLocalDatasource },
  { id: 'flat-datasource', name: "Flat datasource", category: 'Data', subtitle: "This demo builds a hierarchy from flat records linked by parent IDs.", component: DemoFlatDatasource },
  { id: 'ul-datasource', name: "UL datasource", category: 'Data', subtitle: "Expand the source list to compare the nested markup with the chart. The component reads the list through an Angular view query.", component: DemoUlDatasource },
  { id: 'ajax-datasource', name: "Remote JSON", category: 'Data', subtitle: "Fetch team records with Angular HttpClient and update the signal bound to the chart when the response arrives.", component: DemoAjaxDatasource },
  { id: 'ondemand-loading-data', name: "On-demand loading", category: 'Data', subtitle: "This demo loads ancestors and descendants only when users expand the corresponding branches.", component: DemoOndemandLoadingData },
  { id: 'reload-data', name: "Reload data", category: 'Data', subtitle: "This demo re-initializes the same chart container with different datasources so you can compare how option changes refresh the chart.", component: DemoReloadData },
  { id: 'bottom2top', name: "Bottom to top", category: 'Layout', subtitle: "This demo renders the chart in bottom-to-top mode instead of the default top-to-bottom direction.", component: DemoBottom2top },
  { id: 'left2right', name: "Left to right", category: 'Layout', subtitle: "This demo renders the chart from left to right instead of the default top-to-bottom layout.", component: DemoLeft2right },
  { id: 'right2left', name: "Right to left", category: 'Layout', subtitle: "This demo renders the chart from right to left instead of the default top-to-bottom layout.", component: DemoRight2left },
  { id: 'vertical-level', name: "Vertical level", category: 'Layout', subtitle: "This demo switches deeper levels into vertical layout to create a hybrid horizontal and vertical chart.", component: DemoVerticalLevel },
  { id: 'data-prop-hybrid', name: "Hybrid branches", category: 'Layout', subtitle: "This demo uses the hybrid data property to mix horizontal and vertical descendant layouts in the same chart.", component: DemoDataPropHybrid },
  { id: 'data-prop-compact', name: "Compact branches", category: 'Layout', subtitle: "This demo marks selected branches as compact so dense child groups consume less horizontal space.", component: DemoDataPropCompact },
  { id: 'level-offset', name: "Level offset", category: 'Layout', subtitle: "This demo offsets selected nodes to specific levels so branches can intentionally break the default depth alignment.", component: DemoLevelOffset },
  { id: 'nodes-of-different-widths', name: "Different node widths", category: 'Layout', subtitle: "This demo removes fixed title and content widths so node sizing follows the actual text length.", component: DemoNodesOfDifferentWidths },
  { id: 'responsive-design', name: "Responsive design", category: 'Layout', subtitle: "This demo shows how the chart behaves inside a constrained container across different viewport sizes.", component: DemoResponsiveDesign },
  { id: '10000-nodes', name: "10,000 nodes", category: 'Layout', subtitle: "This demo generates exactly 10,000 nodes and renders the full chart immediately after the page loads.", component: Demo10000Nodes },
  { id: 'pan-zoom', name: "Pan and zoom", category: 'Navigation', subtitle: "Mouse wheel zoom is anchored to the current mouse position inside the chart container, so the content under the pointer should stay under the pointer while zooming.", component: DemoPanZoom },
  { id: 'minimap', name: "Minimap", category: 'Navigation', subtitle: "This demo enables the new minimap option and renders a live overview in the bottom-right corner of the chart container.", component: DemoMinimap },
  { id: 'toggle-sibs-resp', name: "Toggle siblings separately", category: 'Navigation', subtitle: "This demo lets users collapse and expand left and right sibling groups independently.", component: DemoToggleSibsResp },
  { id: 'default-collapsed', name: "Default collapsed", category: 'Navigation', subtitle: "This demo starts selected branches in a collapsed state so users expand them only when needed.", component: DemoDefaultCollapsed },
  { id: 'expand-to-given-depth', name: "Expand to a given depth", category: 'Navigation', subtitle: "The chart starts with two visible levels. Change Depth and choose Apply depth to expand the tree to a different level.", component: DemoExpandToGivenDepth },
  { id: 'center-on-selected-node', name: "Center selected node", category: 'Navigation', subtitle: "This demo keeps the selected node centered in the viewport so large charts are easier to navigate.", component: DemoCenterOnSelectedNode },
  { id: 'filter-node', name: "Filter nodes", category: 'Navigation', subtitle: "This demo filters nodes by keyword and highlights the visible path that leads to each match.", component: DemoFilterNode },
  { id: 'report-path', name: "Reporting path", category: 'Navigation', subtitle: "This demo lets you select a node and then draw the reporting path back through its management chain.", component: DemoReportPath },
  { id: 'get-related-nodes', name: "Related nodes", category: 'Navigation', subtitle: "This demo highlights the selected node's parents, siblings, and children and explains the meaning of each color in the legend.", component: DemoGetRelatedNodes },
  { id: 'edit-chart', name: "Edit chart", category: 'Editing', subtitle: "This demo uses the edit panel to add parent, child, and sibling nodes, delete nodes, and reset the chart state.", component: DemoEditChart },
  { id: 'edit-hybrid-chart', name: "Edit hybrid chart", category: 'Editing', subtitle: "This demo applies the same add, delete, and reset editing flow to a hybrid horizontal and vertical chart.", component: DemoEditHybridChart },
  { id: 'drag-drop', name: "Drag and drop", category: 'Editing', subtitle: "This demo enables node drag and drop and uses dropCriteria to reject invalid moves between branches.", component: DemoDragDrop },
  { id: 'drag-drop-hybrid-chart', name: "Drag and drop hybrid chart", category: 'Editing', subtitle: "This demo applies drag and drop to a hybrid chart that mixes horizontal and vertical descendant branches.", component: DemoDragDropHybridChart },
  { id: 'get-hierarchy', name: "Get hierarchy", category: 'Editing', subtitle: "This demo builds a chart from nested list markup and exports the current chart back to hierarchy JSON with getHierarchy().", component: DemoGetHierarchy },
  { id: 'get-flat-datasource', name: "Get flat datasource", category: 'Editing', subtitle: "This demo builds a chart from nested list markup and exports its current node data as flat records with parent_id references. Rearrange a branch and export again to capture the updated parent relationships.", component: DemoGetFlatDatasource },
  { id: 'color-coded', name: "Color-coded chart", category: 'Customization', subtitle: "This demo assigns branch-specific class names so different departments can be styled with different colors.", component: DemoColorCoded },
  { id: 'option-createNode', name: "createNode callback", category: 'Customization', subtitle: "This demo uses the createNode callback to append custom secondary UI after each node is created.", component: DemoOptionCreateNode },
  { id: 'custom-template', name: "Custom template", category: 'Customization', subtitle: "This demo uses the nodeTemplate option to fully customize the internal markup rendered for each node.", component: DemoCustomTemplate },
  { id: 'custom-icons', name: "Custom icons", category: 'Customization', subtitle: "This demo replaces the built-in expand, collapse, and edge icons with Font Awesome icons.", component: DemoCustomIcons },
  { id: 'export-chart', name: "Export PNG", category: 'Export', subtitle: "This demo enables the built-in export button so the current chart can be saved as an image file.", component: DemoExportChart },
  { id: 'export-chart-pdf', name: "Export PDF", category: 'Export', subtitle: "This demo enables the export button and routes the chart export flow to PDF output.", component: DemoExportChartPdf },
  { id: 'export-chart-with-pictures', name: "Export with pictures", category: 'Export', subtitle: "This demo exports a chart whose nodes include avatars and richer custom content.", component: DemoExportChartWithPictures },
  { id: 'family-tree', name: "Family tree", category: 'Family trees', subtitle: "This demo uses the family-tree datasource format to render spouses, descendants, and pedigree relationships.", component: DemoFamilyTree },
  { id: 'family-tree-with-flat-datasource', name: "Family tree from flat records", category: 'Family trees', subtitle: "This demo recreates the original four-generation family tree from flat, database-style records, preserving the same people, portraits, spouse groups, and descendant relationships.", component: DemoFamilyTreeWithFlatDatasource },
  { id: 'familytree-custom-properties', name: "Family tree properties", category: 'Family trees', subtitle: "This demo extends the family-tree layout with custom relationship properties such as gender, ex, and adopted markers.", component: DemoFamilytreeCustomProperties },
  { id: 'integrate-map', name: "Map integration", category: 'Integration', subtitle: "Select an office to recenter the OpenStreetMap view below the chart. Its coordinates come from the selected node signal; the map needs a network connection.", component: DemoIntegrateMap },
  { id: 'options-compact-drag', name: "Compact layout and drag", category: 'Combinations', subtitle: "Mixed options: compact layout, drag and drop criteria, pan and zoom", component: DemoOptionsCompactDrag },
  { id: 'options-export-navigation', name: "Export and navigation", category: 'Combinations', subtitle: "Mixed options: bottom-to-top layout, custom fields, styling, pan, zoom and PDF export", component: DemoOptionsExportNavigation },
  { id: 'options-horizontal-template', name: "Horizontal layout and template", category: 'Combinations', subtitle: "Mixed options: horizontal layout, custom fields, template, icons and sibling toggles", component: DemoOptionsHorizontalTemplate },
  { id: 'options-hybrid-navigation', name: "Hybrid layout and navigation", category: 'Combinations', subtitle: "Mixed options: hybrid layout, visible depth, sibling toggles, pan, zoom and minimap", component: DemoOptionsHybridNavigation },
  { id: 'keyboard-navigation', name: "Keyboard navigation", category: 'Navigation', subtitle: "Use Tab or Shift + Tab to enter or leave the chart. Press Enter or Space on a card to expand or collapse its reports.", component: DemoKeyboardNavigation, standalone: true },
  { id: 'sort-siblings', name: "Sort siblings", category: 'Editing', subtitle: "Drag a team toward either edge of a sibling. The blue line shows its new position. Enable manager changes to also drop a team in the center of another node.", component: DemoSortSiblings, standalone: true },
  { id: 'insert-siblings', name: "Insert siblings", category: 'Editing', subtitle: "Each click inserts two teams next to Design. Compare the chart with the exported order: the teams stay in the order they were passed to addSiblings. No dragging is needed.", component: DemoInsertSiblings, standalone: true },
  { id: 'update-node', name: "Update node", category: 'Editing', subtitle: "Collapse the Engineering lead's team, then edit the lead below. The branch stays collapsed. The note is saved in JSON even though it is not shown on the chart.", component: DemoUpdateNode, standalone: true },
  { id: 'multi-parent', name: "Multi parent", category: 'Multi-parent graphs', subtitle: "The shared assistant reports to the sponsor, finance lead and operations lead. Collapse their reports one at a time: only closing the last path hides the assistant. The specialist also reports directly to Finance. Click or tab to a card to trace just its managers and direct reports; press Escape to see all relationships again.", component: DemoMultiParent, standalone: true },
  { id: 'layered-layout', name: "Layered layout", category: 'Multi-parent graphs', subtitle: "A and B manage X; B and C manage Y. Z reports directly to A, X and Y. Follow A's line past the middle row. A break at a crossing is not a junction.", component: DemoLayeredLayout, standalone: true },
  { id: 'matrix-reporting', name: "Matrix reporting", category: 'Multi-parent graphs', subtitle: "Lin reports to Engineering for professional development and to the Project lead for delivery. Neither manager is primary. Click or tab to a card to read its reporting relationships.", component: DemoMatrixReporting, standalone: true },
  { id: 'global-reporting', name: "Global reporting", category: 'Multi-parent graphs', subtitle: "Start with the regional chain of command. Add functional reporting to see the global R&D lead's remit across Shanghai and Berlin. The lab teams and their local leads still appear once each.", component: DemoGlobalReporting, standalone: true },
  { id: 'joint-ventures', name: "Joint ventures", category: 'Applications', subtitle: "A line goes from an investor to a company it owns. Several paths can lead from one investor to Delta. Multiply the stakes along each path, then add the results. These are economic interests, not voting rights.", component: DemoJointVentures, standalone: true },
  { id: 'service-coverage', name: "Service coverage", category: 'Applications', subtitle: "Read the same coverage matrix in two directions: which teams support a service, or which services depend on a team? These lines represent assignments, not management.", component: DemoServiceCoverage, standalone: true },
  { id: 'reorg-timeline', name: "Reorg timeline", category: 'Applications', subtitle: "Studio moves from Product to Design. During the handover both directors manage the same team. Its research group moves with it, without anyone being duplicated.", component: DemoReorgTimeline, standalone: true },
  { id: 'bicycle-parts', name: "Bicycle parts", category: 'Applications', subtitle: "This partial bill of materials covers a bicycle's brakes and bottle cage. Each card shows the quantity per parent and the quantity for the order. The same M5 bolt has two positions in the tree but only one line on the picking list.", component: DemoBicycleParts, standalone: true },
];

export const demos: Demo[] = catalog.map(demo => ({ ...demo, source: sources[demo.id] }));
