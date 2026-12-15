import { DestroyRef, Directive, Injectable, WritableSignal, computed, inject, signal } from '@angular/core';
import type { ChartApi, ChartNode, ChartOptions, ChartSource, GraphData, Relation } from '@dabeng/angular-orgchart';

export type DataTab = 'Graph' | 'Hierarchy' | 'Flat records' | 'Reporting path' | 'Relation state' | 'Datasource';

/** Allows the surrounding workbench to inspect the currently mounted example. */
@Injectable({ providedIn: 'root' })
export class DemoSelection {
  readonly current = signal<ChartExample | null>(null);
}

@Directive()
export abstract class ChartExample {
  abstract readonly data: WritableSignal<ChartSource>;
  abstract readonly options: WritableSignal<ChartOptions>;
  readonly api = signal<ChartApi | null>(null);
  readonly selected = signal<ChartNode | null>(null);
  readonly hierarchy = signal<ChartNode | ChartNode[][] | string | null>(null);
  readonly graph = signal<GraphData | null>(null);
  readonly rows = signal<ChartNode[]>([]);
  readonly path = signal<ChartNode[]>([]);
  readonly relations = signal<Partial<Record<Relation, { exist: boolean; visible: boolean }>>>({});
  readonly families = computed(() => new Set(this.rows().map(n => n['family_id']).filter(v => v != null)).size);
  readonly tab = signal<DataTab>('Hierarchy');
  readonly json = signal('');
  readonly error = signal('');
  readonly elapsed = signal(0);
  readonly filter = signal('');
  readonly report = signal(false);
  protected readonly destroyRef = inject(DestroyRef);
  private readonly selection = inject(DemoSelection);
  private readonly started = performance.now();
  private frame = 0;
  private marked: HTMLElement[] = [];

  constructor() {
    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(this.frame);
      if (this.selection.current() === this) this.selection.current.set(null);
    });
  }

  connect(api: ChartApi) {
    this.api.set(api);
    this.selection.current.set(this);
    this.elapsed.set(Math.round(performance.now() - this.started));
    const changed = () => this.scheduleRefresh();
    for (const event of ['update', 'nodedrop', 'show-children', 'hide-children', 'show-parent', 'hide-parent', 'show-siblings', 'hide-siblings', 'init']) {
      api.chartContainer.addEventListener(`${event}.orgchart`, changed, true);
      this.destroyRef.onDestroy(() => api.chartContainer.removeEventListener(`${event}.orgchart`, changed, true));
    }
    this.refresh();
    this.json.set(JSON.stringify(this.data() instanceof HTMLUListElement ? this.hierarchy() : this.data(), null, 2));
  }

  scheduleRefresh() {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => { this.refresh(); this.highlightFilter(); });
  }
  refresh() {
    const api = this.api();
    if (!api) return;
    if (api.chart?.classList.contains('graph-chart')) {
      const graph = api.getGraph();
      this.graph.set(graph);
      this.hierarchy.set(null);
      this.rows.set(graph.nodes);
      if (!['Datasource', 'Graph', 'Relation state'].includes(this.tab())) this.tab.set('Graph');
    } else {
      this.graph.set(null);
      if (this.tab() === 'Graph') this.tab.set('Hierarchy');
      this.hierarchy.set(api.getHierarchy(true));
      const flat = api.getFlatDatasource();
      this.rows.set(typeof flat === 'string' ? [] : flat);
    }
    this.refreshSelection();
  }
  key(node: ChartNode) { return String(node[this.options().nodeId ?? 'id']); }
  label(node: ChartNode) { return String(node[this.options().nodeTitle ?? 'name'] ?? this.key(node)); }
  element(node: ChartNode) { return this.api()?.chart?.querySelector<HTMLElement>(`[id="${CSS.escape(this.key(node))}"].node`) ?? null; }
  select(node: ChartNode) {
    this.selected.set(node);
    this.report.set(false);
    this.refreshSelection();
  }
  private refreshSelection() {
    const api = this.api(), selected = this.selected();
    const node = selected && this.element(selected);
    const path: ChartNode[] = [];
    if (node && api) {
      const byId = new Map(this.rows().map(row => [this.key(row), row]));
      for (let el: HTMLElement | null = node; el; el = api.getParent(el)) {
        const row = byId.get(el.id);
        if (row) path.unshift(row);
      }
      this.relations.set(Object.fromEntries((['parent', 'siblings', 'children'] as const).map(key => [key, api.getNodeState(node, key)])));
    } else { this.selected.set(null); this.relations.set({}); }
    this.path.set(path);
    this.paintRelationships();
  }
  showPath(active: boolean) { this.report.set(active); this.paintRelationships(); }
  private paintRelationships() {
    for (const el of this.marked) delete el.dataset['highlight'];
    this.marked = [];
    const mark = (el: HTMLElement | null, kind: string) => {
      if (el) { el.dataset['highlight'] = kind; this.marked.push(el); }
    };
    const api = this.api(), selected = this.selected(), node = selected && this.element(selected);
    if (!api || !node) return;
    if (this.report()) this.path().forEach(row => mark(this.element(row), 'path'));
    else if (this.tab() === 'Relation state') {
      api.getParents(node).forEach(n => mark(n, 'parent'));
      api.getChildren(node).forEach(n => mark(n, 'children'));
      api.getSiblings(node).forEach(n => mark(n, 'siblings'));
    }
  }
  inspect(tab: DataTab) {
    if (tab === 'Datasource' && this.graph()) this.json.set(JSON.stringify(this.api()!.getGraph(), null, 2));
    this.tab.set(tab); this.paintRelationships();
  }
  useList(list: HTMLUListElement) {
    this.data.set(list);
    this.scheduleRefresh();
    requestAnimationFrame(() => { if (!this.destroyRef.destroyed) this.json.set(JSON.stringify(this.hierarchy(), null, 2)); });
  }
  expandTo(depth: number) {
    const snapshot = this.api()?.getHierarchy(true);
    if (!snapshot || typeof snapshot === 'string') return;
    const clearCollapsed = (node: ChartNode | ChartNode[] | ChartNode[][]) => {
      if (Array.isArray(node)) node.forEach(clearCollapsed);
      else { delete node['collapsed']; if (node.children) clearCollapsed(node.children); }
    };
    clearCollapsed(snapshot);
    this.data.set(snapshot);
    this.setOptions({ visibleLevel: depth });
  }
  setOptions(patch: ChartOptions) {
    this.options.update(old => ({ ...old, ...patch }));
    this.scheduleRefresh();
  }
  replaceData(data: ChartSource) {
    this.data.set(data);
    this.selected.set(null); this.report.set(false); this.error.set('');
    this.json.set(JSON.stringify(data, null, 2)); this.scheduleRefresh();
  }
  applyJson() {
    this.run(() => {
      const data: unknown = JSON.parse(this.json());
      if (this.graph()) {
        const graph = data as Partial<GraphData> | null;
        if (!Array.isArray(graph?.nodes) || !Array.isArray(graph.edges)) throw new Error('Expected nodes and edges arrays.');
        this.api()!.init({ data: { nodes: graph.nodes, edges: graph.edges } });
        this.selected.set(null);
        return;
      }
      this.validateDatasource(data, this.options().nodeId ?? 'id');
      this.replaceData(data);
    });
  }

  // The inspector and node editor address nodes by ID, including zero and custom key fields.
  private validateDatasource(data: unknown, key: string): asserts data is Exclude<ChartSource, HTMLUListElement> {
    const ids = new Set<string>();
    const visit = (item: unknown) => {
      if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error('Expected a node object.');
      const node: Record<string, unknown> = { ...item };
      const id = node[key];
      if (!((typeof id === 'string' && id.trim()) || (typeof id === 'number' && Number.isFinite(id)))) {
        throw new Error(`Each node needs a nonempty ${key} field.`);
      }
      if (ids.has(String(id))) throw new Error(`Duplicate ${key}: ${id}`);
      ids.add(String(id));
      if (node['children'] != null) {
        if (!Array.isArray(node['children'])) throw new Error('children must be an array.');
        for (const child of node['children']) Array.isArray(child) ? child.forEach(visit) : visit(child);
      }
    };
    if (!Array.isArray(data)) { visit(data); return; }
    if (Array.isArray(data[0])) {
      for (const group of data) {
        if (!Array.isArray(group) || !group.length) throw new Error('Expected nonempty family groups.');
        group.forEach(visit);
      }
    } else if (data.length) {
      data.forEach(visit);
      const children = new Map<string, string[]>(), roots: string[] = [];
      for (const row of data) {
        const parent = row.parent_id, id = String(row[key]);
        if (parent == null) roots.push(id);
        else {
          if (!ids.has(String(parent))) throw new Error(`Missing parent: ${parent}`);
          const group = children.get(String(parent)) ?? [];
          group.push(id); children.set(String(parent), group);
        }
      }
      if (roots.length !== 1) throw new Error('Flat records must have exactly one root.');
      let visited = 0;
      while (roots.length) { visited++; for (const child of children.get(roots.pop()!) ?? []) roots.push(child); }
      if (visited !== data.length) throw new Error('Flat records contain a cycle.');
    }
  }
  run(action: () => void) {
    this.error.set('');
    try { action(); this.scheduleRefresh(); }
    catch (e) { this.error.set(e instanceof Error ? e.message : String(e)); }
  }
  zoom(factor: number) {
    const api = this.api();
    if (api?.chart) api.setChartScale(api.chart, factor);
  }
  resetView() {
    const api = this.api();
    if (!api?.chart) return;
    api.chart.style.removeProperty('transform');
    api.chartContainer.scrollTo(0, 0); api.updateMinimap(true);
  }
  center() {
    const selected = this.selected(), api = this.api();
    const el = selected && this.element(selected);
    if (!el || !api?.chart) return;
    const box = api.chartContainer.getBoundingClientRect(), rect = el.getBoundingClientRect();
    const transform = new DOMMatrix(getComputedStyle(api.chart).transform === 'none' ? undefined : getComputedStyle(api.chart).transform);
    transform.e += box.left + box.width / 2 - rect.left - rect.width / 2;
    transform.f += box.top + box.height / 2 - rect.top - rect.height / 2;
    api.chart.style.transform = transform.toString(); api.updateMinimap(true);
  }
  filterNodes(value: string) { this.filter.set(value); this.highlightFilter(); }
  private highlightFilter() {
    const nodes = this.api()?.chart?.querySelectorAll<HTMLElement>('.node');
    if (!nodes) return;
    const query = this.filter().trim().toLowerCase();
    for (const node of nodes) {
      const branch = node.closest<HTMLElement>('.hierarchy');
      if (branch) branch.classList.toggle('filtered-branch', !!query && !branch.textContent?.toLowerCase().includes(query));
      node.classList.toggle('filter-match', !!query && !!node.textContent?.toLowerCase().includes(query));
    }
  }
  async export(format: 'png' | 'pdf') {
    try { await this.api()?.export(this.options().exportFilename || 'OrgChart', format); }
    catch (e) { this.error.set(e instanceof Error ? e.message : String(e)); }
  }
}
