import { ChangeDetectionStrategy, Component, ComponentRef, createComponent, signal } from '@angular/core';
import { bootstrapApplication, createApplication } from '@angular/platform-browser';
import { ChartOptions, OrgChartComponent } from '@dabeng/angular-orgchart';

@Component({
  selector: 'app-root', imports: [OrgChartComponent], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header><img src="/demo/img/logo.png" alt="" width="40" height="40"><h1>Angular OrgChart</h1><a href="/demo/index.html">All examples</a></header>
    <main><fieldset><legend>Chart options</legend>
      <label>Direction <select #direction [value]="options().direction" (change)="setDirection(direction.value)">
        <option value="t2b">Top to bottom</option><option value="b2t">Bottom to top</option>
        <option value="l2r">Left to right</option><option value="r2l">Right to left</option>
      </select></label>
      <label><input type="checkbox" #overview (change)="minimap(overview.checked)"> Minimap</label>
    </fieldset><angular-orgchart [data]="team" [options]="options()" /></main>`,
  styles: `:host {display:block;color:#222;font:1rem/1.5 'Segoe UI',sans-serif} header,fieldset{display:flex;align-items:center;gap:1rem;flex-wrap:wrap} header{border-bottom:1px solid #ddd;padding:1rem 4%} h1{font-size:1.55rem;margin:0} header a{margin-left:auto;color:#ac0030} main{padding:1rem 4%} fieldset{margin:0 0 1rem;border:0;padding:0} legend{font-weight:600;margin-bottom:.5rem} select{font:inherit} angular-orgchart{height:65vh;border:1px solid #ddd;text-align:center}`
})
class ExampleApp {
  readonly options = signal<ChartOptions>({ direction: 't2b', nodeContent: 'title', pan: true, zoom: true });
  readonly team = { name: 'Lao Lao', title: 'general manager', children: [
    { name: 'Bo Miao', title: 'department manager' }, { name: 'Su Miao', title: 'department manager', children: [
      { name: 'Tie Hua', title: 'senior engineer' }, { name: 'Hei Hei', title: 'senior engineer' }
    ] }, { name: 'Hong Miao', title: 'department manager' }
  ] };
  setDirection(value: string) { this.options.update(options => ({ ...options, direction: value as ChartOptions['direction'] })); }
  minimap(value: boolean) { this.options.update(options => ({ ...options, minimap: value })); }
}

async function startExamples() {
  if (document.querySelector('app-root')) { await bootstrapApplication(ExampleApp); return; }
  const app = await createApplication();
  const mounted = new Map<HTMLElement, ComponentRef<OrgChartComponent>>();
  const mountChart = ({ chartContainer, ...options }: ChartOptions & { chartContainer: string | HTMLElement }) => {
    const host = typeof chartContainer === 'string' ? document.querySelector<HTMLElement>(chartContainer) : chartContainer;
    if (!host) throw new Error('Chart container not found');
    mounted.get(host)?.destroy();
    const component = createComponent(OrgChartComponent, { hostElement: host, environmentInjector: app.injector });
    component.setInput('options', options);
    app.attachView(component.hostView);
    mounted.set(host, component);
    component.changeDetectorRef.detectChanges();
    return component.instance.api();
  };
  document.dispatchEvent(new CustomEvent('angular-chart-ready', { detail: mountChart }));
  window.addEventListener('pagehide', event => { if (!event.persisted) app.destroy(); }, { once: true });
}

void startExamples();
