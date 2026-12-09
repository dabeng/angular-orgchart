import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/family-tree.json';

export const chartOptions: ChartOptions = {
  nodeContent: "title",
  nodeId: "id"
};

@Component({
  selector: 'example-family-tree',
  imports: [OrgChartComponent],
  styles: `.portrait { width: 40px; height: 40px; border-radius: 50%; }`,
  template: `
    <ng-template #personTemplate let-person>
      <img class="portrait" [src]="'img/avatar/' + person.id + '.jpg'" alt=""><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoFamilyTree {
  readonly data = team;
  readonly options = chartOptions;
}
