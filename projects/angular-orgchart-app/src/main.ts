import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { Workbench } from './workbench/workbench.component';
import { HomeComponent } from './home.component';

void bootstrapApplication(location.pathname.endsWith('/home.html') ? HomeComponent : Workbench, {
  providers: [provideHttpClient()]
});
