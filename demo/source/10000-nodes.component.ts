import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';

export function buildTeam(): ChartNode {
  let next = 0;
  const node = () => ({ id: String(++next), name: 'Node ' + next });
  return { ...node(), children: Array.from({ length: 99 }, () => ({
    ...node(), children: Array.from({ length: 100 }, node)
  })) };
}

export const chartOptions: ChartOptions = {
  verticalLevel: 3
};

@Component({
  selector: 'example-10000-nodes',
  imports: [OrgChartComponent],
  styles: `angular-orgchart { height: min(60vh, 32rem); }`,
  template: `
    <angular-orgchart [data]="data" [options]="options" />
  `
})
export class Demo10000Nodes {
  readonly data = buildTeam();
  readonly options = chartOptions;
}
