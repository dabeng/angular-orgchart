import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/options-compact-drag.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  compact: true,
  draggable: true,
  pan: true,
  zoom: true,
  zoomoutLimit: 0.5,
  zoominLimit: 2,
  createNode: (el, person) => { el.dataset['kind'] = String(person['kind']); },
  dropCriteria: (node, parent, target) => node.dataset['kind'] === 'member' && target.dataset['kind'] === 'team' && parent !== target
};

@Component({
  selector: 'example-options-compact-drag',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class DemoOptionsCompactDrag {
  readonly data = team;
  readonly options = chartOptions;
}
