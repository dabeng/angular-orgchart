import { NgComponentOutlet } from '@angular/common';
import { Component, Type, afterNextRender, input, viewChild } from '@angular/core';
import type { InteractiveChart } from '@demo-source/interactive-chart';
import { ChartExample } from './chart-example';

/** Mount the exact component shown in the source panel and connect the site controls to it. */
@Component({
  selector: 'demo-standalone-preview', imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="component()" />`
})
export class StandalonePreview extends ChartExample {
  readonly component = input.required<Type<unknown>>();
  private readonly outlet = viewChild.required(NgComponentOutlet);
  private get example() { return this.outlet().componentInstance as InteractiveChart; }
  get data() { return this.example.data; }
  get options() { return this.example.options; }

  constructor() {
    super();
    afterNextRender(() => {
      const chart = this.example.chart();
      this.connect(chart.api()!);
      chart.nodeClick.subscribe(node => this.select(node));
    });
  }
}
