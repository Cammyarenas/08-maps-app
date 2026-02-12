import { Component, inject } from '@angular/core';
import { routes } from '../../../app.routes';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './navbar.html',

})
export class Navbar {

  //Router: ahi esta toda la info de la ruta
  router = inject(Router)


  routes = routes.map ( route => ({
    path: route.path,
    title: `${route.title ?? 'Maps in Angular'}`,
  })).filter( route => route.path !== '**');

  //como se cual es la ruta en la que me encuentro?
  //como esta funcionando esto?
  // Funciona como observable
   $pageTitle = this.router.events.pipe(
    filter( event => event instanceof NavigationEnd ),
    tap( event => console.log(event) ),
    map( event => event.url ),
    map( url => routes.find( route => `/${ route.path }` === url  )?.title ?? 'Mapas' )
  );

  // Funciona como signal
  // pageTitle = toSignal (this.router.events.pipe(
  //   filter( event => event instanceof NavigationEnd ),
  //   tap( event => console.log(event) ),
  //   map( event => event.url ),
  //   map( url => routes.find( route => `/${ route.path }` === url  )?.title ?? 'Mapas' ))
  // );

}
