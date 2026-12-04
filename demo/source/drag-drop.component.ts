import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/drag-drop.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  draggable: true,
  dropCriteria: (dragged, _parent, target) =>
    !(dragged.querySelector('.content')?.textContent?.includes('manager') && target.querySelector('.content')?.textContent?.includes('engineer'))
};

@Component({
  selector: 'example-drag-drop',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoDragDrop {
  readonly data = team;
  readonly options = chartOptions;
}
