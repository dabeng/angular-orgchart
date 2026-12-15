import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartApi } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import matrix from './data/matrix-reporting.json';

@Component({
  selector: 'demo-matrix-reporting', imports: [OrgChartComponent],
  template: `<p>Focus or select a card to inspect its incoming reporting lines.</p><output>{{ duties() }}</output>
    <angular-orgchart [data]="data()" [options]="options()" (ready)="describe('lin', $event)"
      (focusin)="onFocus($event)" (nodeClick)="describe($event['id'])" />`
})
export class DemoMatrixReporting extends InteractiveChart {
  readonly duties = signal('');
  constructor() {
    super();
    this.data.set(matrix);
    this.options.set({ edgeTypes: {
      functional: { label: 'Professional development' }, project: { label: 'Delivery', lineStyle: 'dashed' }
    } });
  }
  onFocus(event: FocusEvent) {
    const node = (event.target as Element).closest('.node');
    if (node) this.describe(node.id);
  }
  describe(id: unknown, api: ChartApi = this.api) {
    const edges = api.getEdges({ to: String(id) });
    this.duties.set(edges.map(e => matrix.nodes.find(n => n.id === e.from)?.name + ': ' +
      this.options().edgeTypes?.[e.kind!]?.label).join('; ') || 'No incoming reporting lines.');
  }
}
