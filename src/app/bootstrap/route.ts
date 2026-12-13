import { ApplicationRef, ComponentRef, createComponent } from '@angular/core';
import {
    Router,
    RouterEvent,
    NavigationStart,
    NavigationEnd,
    NavigationCancel,
    NavigationError,
    Event
} from '@angular/router';
import { combineLatestWith, filter, map, of } from 'rxjs';
import { AppComponent } from '../app.component';
import { AppLoadingComponent } from '../fragments/components/appLoading/appLoading.component';
import { Store } from '@ngrx/store';
import * as fromMainApp from 'src/app/store/reducers/main.app.reducer';

export function bootstrapAppRouteFactory(
    router: Router,
    appRef: ApplicationRef,
    store: Store
): (appComponentRef: ComponentRef<AppComponent>) => void {
    return (appComponentRef: ComponentRef<AppComponent>) => {
        const appLoadingComponentRef = createComponent(AppLoadingComponent, {
            environmentInjector: appRef.injector
        });

        appRef.attachView(appLoadingComponentRef.hostView);
        appComponentRef.location.nativeElement.append(appLoadingComponentRef.location.nativeElement);
        router.events
            .pipe(filter((e: Event | RouterEvent): e is RouterEvent => e instanceof RouterEvent))
            .subscribe((routerEvent: RouterEvent) => {
                navigationInterceptor(routerEvent, store, appLoadingComponentRef.instance);
            });
    };
}

function navigationInterceptor(
    event: RouterEvent,
    store: Store,
    appLoadingComponent: AppLoadingComponent
): void {
    switch (event.constructor) {
        case NavigationEnd:
            setComponentLoading(false, store, appLoadingComponent);
            break;

        case NavigationError:
        case NavigationCancel:
        case NavigationStart:
            setComponentLoading(true, store, appLoadingComponent);
            break;

        default:
            break;
    }
}

function setComponentLoading(loading: boolean, store: Store, appLoadingComponent: AppLoadingComponent) {
    const combined$ = of(loading).pipe(
        combineLatestWith(store.select(fromMainApp.getAppLoading)),
        map(([loading, appLoading]) => loading || appLoading)
    );

    appLoadingComponent.setLoading(combined$);
}
