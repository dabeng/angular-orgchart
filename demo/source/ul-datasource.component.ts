import { Component } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';

@Component({
  selector: 'example-ul-datasource',
  imports: [OrgChartComponent],
  template: `
    <details><summary>Nested list datasource</summary><ul #list><li data-id="li-1">Lao Lao
      <ul>
        <li data-id="li-2">Bo Miao</li>
        <li data-id="li-3">Su Miao
          <ul>
            <li data-id="li-4">Tie Hua</li>
            <li data-id="li-5">Hei Hei
              <ul>
                <li data-id="li-6">Pang Pang</li>
                <li data-id="li-7">Xiang Xiang</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </li></ul></details>
    <angular-orgchart [data]="list" />
  `
})
export class DemoUlDatasource {}
