import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/nodes-of-different-widths.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-nodes-of-different-widths',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .orgchart .node .title {
      width: auto;
    }
:host ::ng-deep .orgchart .node .content {
      width: auto;
      padding: 0 3px;
    }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoNodesOfDifferentWidths {
  readonly data = team;
  readonly options = chartOptions;
}
