import { Component, signal } from '@angular/core';
import { OrgChartComponent, type ChartApi } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

@Component({
  selector: 'demo-update-node', imports: [OrgChartComponent],
  template: `<form (submit)="$event.preventDefault(); save(name.value, title.value, note.value)">
      <label>Name <input #name value="Taylor" required></label>
      <label>Job title <input #title value="Engineering lead"></label>
      <label>Note <input #note></label><button>Apply changes</button>
    </form>
    <angular-orgchart [data]="data()" [options]="options()" (ready)="snapshot($event)" />
    <button (click)="download()">Download JSON</button><pre>{{ json() }}</pre>`
})
export class DemoUpdateNode extends InteractiveChart {
  readonly json = signal('');
  constructor() {
    super();
    this.options.set({ nodeContent: 'title' });
    this.data.set({ id: 'director', name: 'Jordan', title: 'Director', children: [
      { id: 'lead', name: 'Taylor', title: 'Engineering lead', note: '', children: [{ id: 'engineer', name: 'Sam', title: 'Engineer' }] },
      { id: 'operations', name: 'Morgan', title: 'Operations lead' }
    ] });
  }
  snapshot(api: ChartApi) { this.json.set(JSON.stringify(api.getHierarchy(true), null, 2)); }
  save(name: string, title: string, note: string) {
    this.api.updateNode('lead', { name, title, note });
    this.snapshot(this.api);
  }
  download() {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([this.json()], { type: 'application/json' }));
    link.download = 'hierarchy.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href));
  }
}
