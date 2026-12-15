import { Component, signal } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';
import org from './data/multi-parent.json';

@Component({
  selector: 'demo-multi-parent', imports: [OrgChartComponent],
  template: `<p>Close each manager's reports in turn. The assistant stays visible until the last open path closes.</p>
    <button (click)="download('png')">Export visible PNG</button> <button (click)="download('pdf')">Export visible PDF</button>
    <details><summary>Edit the graph</summary><textarea #editor aria-label="Graph JSON" rows="8" [value]="json()"></textarea>
      <button (click)="reload(editor.value)">Reload edited graph</button></details>
    <output>{{ status() }}</output>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoMultiParent extends InteractiveChart {
  readonly json = signal(JSON.stringify(org, null, 2));
  readonly status = signal('');
  constructor() { super(); this.data.set(org); this.options.set({ dataFormat: 'graph' }); }
  reload(text: string) {
    try {
      this.api.init({ data: JSON.parse(text), dataFormat: 'graph' });
      this.json.set(JSON.stringify(this.api.getGraph(), null, 2));
      this.status.set('Graph reloaded.');
    } catch (e) { this.status.set(e instanceof Error ? e.message : String(e)); }
  }
  async download(type: 'png' | 'pdf') {
    try { await this.api.export('reporting', type); }
    catch (e) { this.status.set(e instanceof Error ? e.message : String(e)); }
  }
}
