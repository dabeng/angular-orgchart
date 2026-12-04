import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource, type ChartNode } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/center-on-selected-node.json';
import { chartOptions } from '@demo-source/center-on-selected-node.component';

@Component({
  selector: 'demo-center-on-selected-node',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoCenterOnSelectedNode extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  override select(node: ChartNode) {
    super.select(node);
    this.center();
  }
}
