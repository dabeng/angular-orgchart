import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/custom-icons.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  verticalLevel: 5,
  icons: {"theme":"fa-solid fa-sm","parentNode":"fa-user-tie","expandToUp":"fa-angles-up","collapseToDown":"fa-angles-down","collapseToLeft":"fa-angles-left","expandToRight":"fa-angles-right","collapsed":"fa-circle-plus","expanded":"fa-circle-minus"}
};

@Component({
  selector: 'example-custom-icons',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoCustomIcons {
  readonly data = team;
  readonly options = chartOptions;
}
