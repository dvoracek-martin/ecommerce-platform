// src/app/app.module.server.ts
import {NgModule} from '@angular/core';
import {ServerModule} from '@angular/platform-server';
import {AppModule} from './app.module';
import {AppComponent} from './app.component';
import {provideServerRendering, withRoutes} from '@angular/ssr';
import {serverRoutes} from './app.routes.server';

@NgModule({
  imports: [
    AppModule,
    ServerModule
  ],
  providers: [provideServerRendering(withRoutes(serverRoutes))],
  bootstrap: [AppComponent]
})
export class AppServerModule {
}
