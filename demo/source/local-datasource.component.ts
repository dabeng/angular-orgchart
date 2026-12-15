import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/local-datasource.json';
import { GridPaper } from './grid-paper.directive';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-local-datasource',
  imports: [OrgChartComponent, GridPaper],
  template: `
    <angular-orgchart gridPaper [data]="data" [options]="options" />
  `
})
export class DemoLocalDatasource {
  readonly data = team;
  readonly options = chartOptions;
}
