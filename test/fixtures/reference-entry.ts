import { ComponentRef, createComponent } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { ChartOptions, OrgChartComponent } from '@dabeng/angular-orgchart';

async function startExamples() {
  if (document.querySelector('app-root')) { await import('../../projects/angular-orgchart-app/src/main'); return; }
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
