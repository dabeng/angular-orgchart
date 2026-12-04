import { Component, computed, signal } from '@angular/core';
import { OrgChartComponent, type ChartNode, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/filter-node.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title"
};

@Component({
  selector: 'example-filter-node',
  imports: [OrgChartComponent],
  styles: `:host ::ng-deep .node.match { outline: 2px solid #ba6532; }`,
  template: `
    <label>Find matching branches <input #search type="search" (input)="query.set(search.value)"></label>
    @if (filtered(); as data) {
      <angular-orgchart [data]="data" [options]="options" />
    } @else { <p>No matching nodes.</p> }
  `
})
export class DemoFilterNode {
  readonly options = chartOptions;
  readonly query = signal('');
  readonly filtered = computed(() => {
    const text = this.query().trim().toLowerCase();
    function keep(node: ChartNode): ChartNode | null {
      const { children = [], ...person } = node;
      const matches = [person['name'], person['title']].some(value => String(value).toLowerCase().includes(text));
      const branch = (children as ChartNode[]).map(keep).filter(child => child !== null);
      return matches || branch.length ? { ...person, children: branch, className: matches ? 'match' : '' } : null;
    }
    return text ? keep(team) : team;
  });
}
