import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/company.json';

export const chartOptions: ChartOptions = {
  visibleLevel: 2,
  nodeContent: "title",
  exportButton: true,
  exportFileextension: "pdf",
  exportFilename: "MyOrgChart"
};

@Component({
  selector: 'example-export-chart-pdf',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoExportChartPdf {
  readonly data = team;
  readonly options = chartOptions;
}
