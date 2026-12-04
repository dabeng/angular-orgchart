import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/nodes-of-different-widths.json';
import { chartOptions } from '@demo-source/nodes-of-different-widths.component';

@Component({
  selector: 'demo-nodes-of-different-widths',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .orgchart .node .title {
      width: auto;
    }
:host ::ng-deep .orgchart .node .content {
      width: auto;
      padding: 0 3px;
    }`,
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoNodesOfDifferentWidths extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
