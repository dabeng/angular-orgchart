import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ApplicationRef, ChangeDetectionStrategy, Component, DestroyRef, ElementRef,
  EmbeddedViewRef, PLATFORM_ID, SimpleChanges, TemplateRef, ViewEncapsulation, inject, input, output, signal } from '@angular/core';
import Engine from './engine';
import type { ChartApi, ChartNode, ChartOptions, ChartSource } from './chart-api';

export interface NodeContext { $implicit: ChartNode }

const ChartEngine = Engine as unknown as new (host: HTMLElement, options: ChartOptions) => ChartApi;

@Component({
  selector: 'angular-orgchart', template: '', changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None, styleUrl: './orgchart.css', host: { ngSkipHydration: 'true' }
})
export class OrgChartComponent implements AfterViewInit {
  readonly data = input<ChartSource>();
  readonly options = input<ChartOptions>({});
  readonly nodeTemplate = input<TemplateRef<NodeContext>>();
  readonly ready = output<ChartApi>();
  readonly nodeClick = output<ChartNode>();
  private readonly instance = signal<ChartApi | null>(null);
  readonly api = this.instance.asReadonly();
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly app = inject(ApplicationRef);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly views = new Map<HTMLElement, EmbeddedViewRef<NodeContext>>();
  private observer?: MutationObserver;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.observer?.disconnect();
      this.host.removeEventListener('click', this.onClick);
      this.host.removeEventListener('update.orgchart', this.onUpdate);
      this.instance()?.destroy();
      for (const view of this.views.values()) view.destroy();
      this.views.clear();
      this.instance.set(null);
    });
  }

  ngAfterViewInit(): void {
    if (!this.browser) return;
    const options = { ...this.options(), ...this.templateOptions() };
    if (this.data() !== undefined) options.data = this.data();
    const chart = new ChartEngine(this.host, options);
    this.instance.set(chart);
    this.host.addEventListener('click', this.onClick);
    this.host.addEventListener('update.orgchart', this.onUpdate);
    this.ready.emit(chart);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const chart = this.instance();
    if (!chart) return;
    const next: ChartOptions = {};
    const options = this.options();
    if (changes['options']) {
      const previous: ChartOptions = changes['options'].previousValue ?? {};
      for (const key of Object.keys(options) as (keyof ChartOptions)[]) {
        if (previous[key] !== options[key]) Object.assign(next, { [key]: options[key] });
      }
    }
    if (changes['data'] || ('data' in next && this.data() !== undefined)) next.data = this.data() ?? options.data;
    if (changes['nodeTemplate'] || (this.nodeTemplate() && ('nodeTemplate' in next || 'createNode' in next))) {
      Object.assign(next, this.templateOptions());
    }
    if (Object.keys(next).length) chart.setOptions(next);
  }

  private readonly onClick = (event: MouseEvent) => {
    const node = (event.target as Element | null)?.closest<HTMLElement & { __ocNodeData?: ChartNode }>('.node');
    if (node?.__ocNodeData && node.closest('.orgchart') === this.instance()?.chart) this.nodeClick.emit(node.__ocNodeData);
  };

  private readonly onUpdate = (event: Event) => {
    // updateNode patches the record used as the view context without remounting its DOM.
    const node = event.target as HTMLElement;
    this.views.get(node)?.detectChanges();
  };

  private templateOptions(): Pick<ChartOptions, 'createNode' | 'nodeTemplate'> {
    const template = this.nodeTemplate();
    const { nodeTemplate, createNode } = this.options();
    if (!template) return { nodeTemplate, createNode };
    if (!this.observer) {
      this.observer = new MutationObserver(() => {
        for (const [node, view] of this.views) {
          if (!this.host.contains(node)) { view.destroy(); this.views.delete(node); }
        }
      });
      this.observer.observe(this.host, { childList: true, subtree: true });
    }
    return { nodeTemplate: () => '', createNode: (node, data) => {
      const view = template.createEmbeddedView({ $implicit: data });
      this.views.set(node, view);
      this.app.attachView(view);
      view.detectChanges();
      node.append(...view.rootNodes);
      createNode?.(node, data);
    } };
  }
}