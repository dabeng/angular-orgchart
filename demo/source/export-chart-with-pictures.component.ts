import { Component } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';
import team from './data/option-createNode.json';

export const chartOptions: ChartOptions = {
  exportButton: true,
  exportFilename: "MyOrgChart",
  nodeContent: "title",
  nodeId: "id"
};

@Component({
  selector: 'example-export-chart-with-pictures',
  imports: [OrgChartComponent],
  styles: `.portrait { width: 40px; height: 40px; border-radius: 50%; }`,
  template: `
    <ng-template #personTemplate let-person>
      <img class="portrait" [src]="'img/avatar/' + person.id + '.jpg'" alt=""><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data" [options]="options" [nodeTemplate]="personTemplate" />
  `
})
export class DemoExportChartWithPictures {
  readonly data = team;
  readonly options = chartOptions;
}
