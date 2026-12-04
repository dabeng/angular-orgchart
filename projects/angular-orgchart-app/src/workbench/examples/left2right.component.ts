import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/bottom2top.json';
import { chartOptions } from '@demo-source/left2right.component';

@Component({
  selector: 'demo-left2right',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoLeft2right extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
