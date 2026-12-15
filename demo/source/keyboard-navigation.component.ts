import { Component } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

@Component({
  selector: 'demo-keyboard-navigation', imports: [OrgChartComponent],
  template: `<p>Tab to Engineering. Enter or Space toggles reports; use the arrow keys to visit a manager,
    report or sibling. Tab again to leave the chart.</p>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoKeyboardNavigation extends InteractiveChart {
  constructor() {
    super();
    this.options.set({ keyboardNavigation: true, visibleLevel: 1 });
    this.data.set({ id: 'engineering', name: 'Engineering', children: [
      { id: 'platform', name: 'Platform' }, { id: 'product', name: 'Product' }
    ] });
  }
}
