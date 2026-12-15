import { Component } from '@angular/core';
import { OrgChartComponent, type GraphEdge } from '@dabeng/angular-orgchart';
import { InteractiveChart } from './interactive-chart';

const teams = ['People', 'IT', 'Payroll'];
const services = [
  { name: 'Onboarding', roles: ['Owner', 'Backup', ''] },
  { name: 'Access', roles: ['Backup', 'Owner', ''] },
  { name: 'Expenses', roles: ['', 'Backup', 'Owner'] }
];

@Component({
  selector: 'demo-service-coverage', imports: [OrgChartComponent],
  template: `<label>View by <select #lens (change)="project(lens.value, backups.checked)">
      <option value="service">Service → teams</option><option value="team">Team → services</option></select></label>
    <label><input #backups type="checkbox" checked (change)="project(lens.value, backups.checked)"> Include backup assignments</label>
    <angular-orgchart [data]="data()" [options]="options()" />`
})
export class DemoServiceCoverage extends InteractiveChart {
  constructor() {
    super();
    this.options.set({ nodeContent: 'category', edgeTypes: { Owner: { label: 'Owner' }, Backup: { lineStyle: 'dashed' } } });
    this.project('service', true);
  }
  project(lens: string, backups: boolean) {
    const edges: GraphEdge[] = [];
    for (const s of services) s.roles.forEach((kind, i) => {
      if (!kind || (!backups && kind === 'Backup')) return;
      const [from, to] = lens === 'service' ? [s.name, teams[i]] : [teams[i], s.name];
      edges.push({ from, to, kind });
    });
    this.data.set({ nodes: [...teams.map(name => ({ id: name, name, category: 'Team' })),
      ...services.map(({ name }) => ({ id: name, name, category: 'Service' }))], edges });
  }
}
