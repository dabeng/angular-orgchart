import { Component } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import team from './data/flat-datasource.json';

@Component({
  selector: 'example-flat-datasource',
  imports: [OrgChartComponent],
  template: `
    <angular-orgchart [data]="data" />
  `
})
export class DemoFlatDatasource {
  readonly data = team;
}
