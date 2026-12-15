export interface ChartNode {
  [field: string]: unknown;
  children?: ChartNode[] | ChartNode[][];
}

export type NodeId = string | number;
export interface GraphEdge { from: NodeId; to: NodeId; kind?: string }
export interface EdgeType { label?: string; lineStyle?: 'solid' | 'dashed' }
export interface GraphData {
  nodes: (ChartNode & { children?: never; parent_id?: never })[];
  edges: GraphEdge[];
}
export type NodePatch = Record<string, unknown> & Partial<Record<
  'id' | 'children' | 'parent_id' | 'parentId' | 'family_id' | 'level' | 'relationship' |
  'className' | 'collapsed' | 'compact' | 'hybrid' | 'vertical' | 'associatedCompact' | 'outsider', never>>;
export type SiblingPosition = 'before' | 'after';
export type ChartSource = ChartNode | readonly ChartNode[] | readonly ChartNode[][] | HTMLUListElement | GraphData;
export type Relation = 'parent' | 'children' | 'siblings';
export type Side = 'left' | 'right';
type Extension = 'png' | 'pdf';
type Icon = 'theme' | 'parentNode' | 'expandToUp' | 'collapseToDown' | 'collapseToLeft' | 'expandToRight' |
  'backToCompact' | 'backToLoose' | 'collapsed' | 'expanded' | 'spinner';

export interface ChartOptions {
  data?: ChartSource;
  dataFormat?: 'auto' | 'tree' | 'graph';
  edgeTypes?: Record<string, EdgeType>;
  pan?: boolean;
  zoom?: boolean;
  minimap?: boolean;
  zoominLimit?: number;
  zoomoutLimit?: number;
  direction?: 't2b' | 'b2t' | 'l2r' | 'r2l';
  verticalLevel?: number;
  toggleSiblingsResp?: boolean;
  visibleLevel?: boolean | number;
  nodeTitle?: string;
  nodeContent?: string;
  nodeId?: string;
  nodeTemplate?: (data: ChartNode) => string;
  createNode?: (node: HTMLElement, data: ChartNode) => void;
  initCompleted?: (chart: HTMLElement) => void;
  exportButton?: boolean;
  exportButtonName?: string;
  exportFilename?: string;
  exportFileextension?: Extension;
  exportScale?: number;
  chartClass?: string;
  draggable?: boolean;
  sortableSiblings?: boolean;
  keyboardNavigation?: boolean;
  drag?: boolean;
  dropCriteria?: (draggedNode: HTMLElement, dragZone: HTMLElement | null, dropZone: HTMLElement) => boolean;
  icons?: Partial<Record<Icon, string>>;
  compact?: boolean | ((data: ChartNode) => boolean);
}

export interface ChartApi {
  readonly chartContainer: HTMLElement;
  readonly chart: HTMLElement | null;
  readonly options: Readonly<ChartOptions>;
  init(options?: ChartOptions): this;
  destroy(): this;
  setOptions(options: ChartOptions): this;
  setOptions<Key extends keyof ChartOptions>(key: Key, value: ChartOptions[Key]): this;
  attachMinimap(): void;
  detachMinimap(): void;
  updateMinimap(forceRefresh?: boolean): void;
  addAncestors(data: ChartNode, parentId: string | number): void;
  addDescendants(data: ChartNode[] | ChartNode[][], parent: HTMLElement): void;
  addParent(currentRoot: HTMLElement, data: ChartNode): void;
  addSiblings(node: HTMLElement, data: ChartNode | ChartNode[] | ChartNode[][]): void;
  addSiblings(node: HTMLElement, data: ChartNode[] | ChartNode[][], position?: SiblingPosition): void;
  addChildren(node: HTMLElement, data: ChartNode[] | ChartNode[][]): void;
  removeNodes(node: HTMLElement): void;
  updateNode(id: NodeId, patch: NodePatch): HTMLElement | null;
  getGraph(): GraphData;
  getEdges(filter?: Partial<GraphEdge>): GraphEdge[];
  getParents(node: HTMLElement): HTMLElement[];
  getHierarchy(includeNodeData?: boolean): ChartNode | ChartNode[][] | string;
  getFlatDatasource(): ChartNode[] | string;
  getNodeState(node: HTMLElement, relation?: Relation | 'self'): { exist: boolean; visible: boolean };
  getParent(node: HTMLElement): HTMLElement | null;
  getChildren(node: HTMLElement): HTMLElement[];
  getSiblings(node: HTMLElement): HTMLElement[];
  getRelatedNodes(node: HTMLElement, relation: 'parent'): HTMLElement | null;
  getRelatedNodes(node: HTMLElement, relation: 'siblings' | 'children'): HTMLElement[];
  hideParent(node: HTMLElement): void;
  showParent(node: HTMLElement): void;
  hideSiblings(node: HTMLElement, direction?: Side): void;
  showSiblings(node: HTMLElement, direction?: Side): void;
  hideChildren(node: HTMLElement): void;
  showChildren(node: HTMLElement): void;
  setChartScale(chart: HTMLElement, multiplier: number, anchor?: { x: number; y: number }): void;
  export(filename?: string, extension?: Extension): Promise<HTMLCanvasElement> | false;
  exportPNG(canvas: HTMLCanvasElement, filename: string): void;
  exportPDF(canvas: HTMLCanvasElement, filename: string, exportScale?: number): void;
}