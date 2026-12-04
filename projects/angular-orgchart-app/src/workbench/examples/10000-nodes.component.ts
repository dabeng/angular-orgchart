import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import { DecimalPipe } from '@angular/common';
import { chartOptions, buildTeam } from '@demo-source/10000-nodes.component';

@Component({
  selector: 'demo-10000-nodes',
  imports: [OrgChartComponent, DecimalPipe],
  template: `
    <p role="status">{{ rows().length | number }} nodes initialized in {{ elapsed() }} ms</p>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class Demo10000Nodes extends ChartExample {
  readonly data = signal<ChartSource>(buildTeam());
  readonly options = signal<ChartOptions>(chartOptions);
}
