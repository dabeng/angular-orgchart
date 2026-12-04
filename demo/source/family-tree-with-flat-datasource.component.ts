import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartNode } from '@dabeng/angular-orgchart';
import team from './data/family-tree-with-flat-datasource.json';

export function groupFamilies(records: ChartNode[]): ChartNode[][] {
  const people = records.map(person => ({ ...person }));
  const families = new Map<unknown, ChartNode[]>();
  for (const person of people) {
    const group = families.get(person['family_id']) ?? [];
    group.push(person); families.set(person['family_id'], group);
  }
  const roots: ChartNode[][] = [];
  for (const group of families.values()) {
    const parent = people.find(person => person['id'] === group[0]['parent_id']);
    if (parent) (parent.children as ChartNode[][] | undefined ?? (parent.children = [])).push(group);
    else roots.push(group);
  }
  return roots;
}

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  nodeId: "id"
};

@Component({
  selector: 'example-family-tree-with-flat-datasource',
  imports: [OrgChartComponent],
  styles: `.portrait { width: 40px; height: 40px; border-radius: 50%; }`,
  template: `
    <ng-template #personTemplate let-person>
      <img class="portrait" [src]="'img/avatar/' + person.id + '.jpg'" alt=""><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoFamilyTreeWithFlatDatasource {
  readonly data = groupFamilies(team);
  readonly options = chartOptions;
}
