import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/color-coded.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-color-coded',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .orgchart { background: #fff; }
:host ::ng-deep .orgchart td.left, .orgchart td.right, .orgchart td.top { border-color: #aaa; }
:host ::ng-deep .orgchart td>.down { background-color: #aaa; }
:host ::ng-deep .orgchart .middle-level .title { background-color: #006699; }
:host ::ng-deep .orgchart .middle-level .content { border-color: #006699; }
:host ::ng-deep .orgchart .product-dept .title { background-color: #009933; }
:host ::ng-deep .orgchart .product-dept .content { border-color: #009933; }
:host ::ng-deep .orgchart .rd-dept .title { background-color: #993366; }
:host ::ng-deep .orgchart .rd-dept .content { border-color: #993366; }
:host ::ng-deep .orgchart .pipeline1 .title { background-color: #996633; }
:host ::ng-deep .orgchart .pipeline1 .content { border-color: #996633; }
:host ::ng-deep .orgchart .frontend1 .title { background-color: #cc0066; }
:host ::ng-deep .orgchart .frontend1 .content { border-color: #cc0066; }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoColorCoded {
  readonly data = team;
  readonly options = chartOptions;
}
