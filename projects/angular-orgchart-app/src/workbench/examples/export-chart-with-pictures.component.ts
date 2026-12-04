import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import team from '@demo-source/data/option-createNode.json';
import { chartOptions } from '@demo-source/export-chart-with-pictures.component';

@Component({
  selector: 'demo-export-chart-with-pictures',
  imports: [OrgChartComponent],
  template: `
    <ng-template #personTemplate let-person>
      <img class="portrait" [src]="'demo/img/avatar/' + person.id + '.jpg'" alt=""><div class="title">{{ person.name }}</div><div class="content">{{ person.title }}</div>
    </ng-template>
    <angular-orgchart [data]="data()" [options]="options()" [nodeTemplate]="personTemplate"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoExportChartWithPictures extends ChartExample {
  readonly data = signal<ChartSource>(team);
  readonly options = signal<ChartOptions>(chartOptions);
}
