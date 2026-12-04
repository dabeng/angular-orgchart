import { Component, signal, afterNextRender, ElementRef, viewChild } from '@angular/core';
import { OrgChartComponent, type ChartOptions, type ChartSource } from '@dabeng/angular-orgchart';
import { ChartExample } from '../chart-example';

@Component({
  selector: 'demo-ul-datasource',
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
    <angular-orgchart [data]="data()" [options]="options()"
      (ready)="connect($event)" (nodeClick)="select($event)" />
  `
})
export class DemoUlDatasource extends ChartExample {
  readonly data = signal<ChartSource>([]);
  readonly options = signal<ChartOptions>({});

  private readonly list = viewChild.required<ElementRef<HTMLUListElement>>('list');
  constructor() {
    super();
    afterNextRender(() => this.useList(this.list().nativeElement));
  }
}
