import { Component, signal, afterNextRender, ElementRef, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';
import { chartOptions } from '@demo-source/get-flat-datasource.component';

@Component({
  selector: 'demo-get-flat-datasource',
  imports: [OrgChartComponent],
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
    <button (click)="inspect('Flat records')">Inspect flat records</button>
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoGetFlatDatasource extends ChartExample {
  readonly data = signal<ChartSource>([]);
  readonly options = signal<ChartOptions>(chartOptions);

  private readonly list = viewChild.required<ElementRef<HTMLUListElement>>('list');
  constructor() {
    super();
    afterNextRender(() => this.useList(this.list().nativeElement));
  }
}
