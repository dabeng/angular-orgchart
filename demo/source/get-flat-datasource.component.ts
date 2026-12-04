import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartOptions } from '@dabeng/angular-orgchart';

export const chartOptions: ChartOptions = {
  draggable: true
};

@Component({
  selector: 'example-get-flat-datasource',
  imports: [OrgChartComponent, JsonPipe],
  template: `
    <details><summary>Nested list datasource</summary><ul #list><li data-id="n1">Lao Lao
      <ul>
        <li data-id="n2">Bo Miao</li>
        <li data-id="n3">Su Miao
          <ul>
            <li data-id="n4">Tie Hua</li>
            <li data-id="n5">Hei Hei
              <ul>
                <li data-id="n6">Pang Pang</li>
                <li data-id="n7">Xiang Xiang</li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </li></ul></details>
    <button (click)="snapshot.set(chart.api()?.getFlatDatasource())">Inspect flat records</button>
    @if (snapshot(); as value) { <pre>{{ value | json }}</pre> }
    <angular-orgchart #chart [data]="list" [options]="options" />
  `
})
export class DemoGetFlatDatasource {
  readonly snapshot = signal<unknown>(null);
  readonly options = chartOptions;
}
