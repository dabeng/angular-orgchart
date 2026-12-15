import { DestroyRef, Directive, afterNextRender, inject } from '@angular/core';
import { OrgChartComponent } from '@dabeng/angular-orgchart';

/** Keep the local example's top-down paper centered at its unfolded dimensions. */
@Directive({ selector: 'angular-orgchart[gridPaper]' })
export class GridPaper {
  private readonly component = inject(OrgChartComponent);
  private readonly destroy = inject(DestroyRef);
  constructor() {
    afterNextRender(() => {
      const api = this.component.api()!;
      const frame = api.chartContainer;
      const center = () => {
        if (frame.classList.contains('oc-grid-frame')) frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
      };
      const measure = () => {
        const paper = api.chart;
        if (!paper) return;
        const topDown = api.options.direction === 't2b' && !paper.classList.contains('graph-chart');
        frame.classList.toggle('oc-grid-frame', topDown);
        if (!topDown) return;
        const step = parseFloat(getComputedStyle(paper).getPropertyValue('--oc-grid-step')) || 20;
        paper.style.minWidth = `${Math.ceil(paper.offsetWidth / step) * step}px`;
        paper.style.minHeight = `${Math.ceil(paper.offsetHeight / step) * step}px`;
        center();
      };
      measure();
      frame.addEventListener('init.orgchart', measure);
      const observer = new ResizeObserver(center);
      observer.observe(frame);
      this.destroy.onDestroy(() => { observer.disconnect(); frame.removeEventListener('init.orgchart', measure); });
    });
  }
}
