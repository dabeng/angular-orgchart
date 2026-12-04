import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/familytree-custom-properties.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  nodeId: "id"
};

@Component({
  selector: 'example-familytree-custom-properties',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div><small>{{ person.gender }} @if (person.ex) { · Ex } @if (person.adpoted || person.adopted) { · Adopted }</small>
    </ng-template>
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoFamilytreeCustomProperties {
  readonly data = team;
  readonly options = chartOptions;
}
