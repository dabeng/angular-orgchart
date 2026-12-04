import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource, type ChartNode } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/filter-node.json';
import { chartOptions } from '@demo-source/report-path.component';

@Component({
  selector: 'demo-report-path',
  imports: [OrgChartComponent],
  template: `
    <div class="demo-actions"><button [disabled]="!selected()" (click)="showPath(true)">Draw reporting path</button><button [disabled]="!report()" (click)="showPath(false)">Clear path</button></div>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoReportPath extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);

  override select(node: ChartNode) {
    super.select(node);
    this.inspect('Reporting path');
  }
}
