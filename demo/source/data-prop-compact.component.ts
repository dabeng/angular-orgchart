import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/data-prop-compact.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  compact: person => (person.children?.length ?? 0) >= 10
};

@Component({
  selector: 'example-data-prop-compact',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoDataPropCompact {
  readonly data = team;
  readonly options = chartOptions;
}
