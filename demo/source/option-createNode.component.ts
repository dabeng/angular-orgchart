import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/option-createNode.json';

export const chartOptions: ChartOptions = {
  visibleLevel: 2,
  nodeContent: "title",
  nodeId: "id",
  createNode: (el, person) => {
    const tag = document.createElement('span');
    tag.className = 'badge'; tag.textContent = 'ID ' + person['id'];
    el.append(tag);
  }
};

@Component({
  selector: 'example-option-createnode',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .badge { display: inline-block; font-size: 10px; background: #f5ecdf; border-radius: 4px; padding: 2px 5px; }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoOptionCreateNode {
  readonly data = team;
  readonly options = chartOptions;
}
