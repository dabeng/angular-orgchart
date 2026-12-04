import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import { NodeEditor } from '../node-editor.component';
import team from '@demo-source/data/edit-chart.json';

@Component({
  selector: 'demo-edit-chart',
  imports: [OrgChartComponent, NodeEditor],
  template: `
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
    <demo-node-editor [example]="this" [batch]="true" />
  `
})
export class DemoEditChart extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>({});
}
