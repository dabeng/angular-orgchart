import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource, type ChartNode } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/get-related-nodes.json';
import { chartOptions } from '@demo-source/get-related-nodes.component';

@Component({
  selector: 'demo-get-related-nodes',
  imports: [OrgChartComponent],
  template: `
    <p class="legend"><span>Parent</span> · <span>Children</span> · <span>Siblings</span></p>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoGetRelatedNodes extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  override select(node: ChartNode) {
    super.select(node);
    this.inspect('Relation state');
  }
}
