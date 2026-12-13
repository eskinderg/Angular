import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import * as fromMainApp from 'src/app/store/reducers/main.app.reducer';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-loading',
    template: `
        <div [class.show]="loading || (appLoading | async)" class="app-progress">
            <div class="app-loading"></div>
        </div>
    `,
    styleUrls: ['appLoading.component.scss'],
    imports: [AsyncPipe],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppLoadingComponent {
    private cd = inject(ChangeDetectorRef);

    mainAppStore = inject<Store<fromMainApp.IMainAppState>>(Store);
    private _loading: boolean = true;

    @Input()
    public set loading(val: boolean) {
        this._loading = val;
        this.cd.detectChanges();
    }

    public get loading() {
        return this._loading;
    }

    public setLoading(value: boolean) {
        this._loading = value;
        this.cd.detectChanges();
    }

    get appLoading() {
        return this.mainAppStore.select(fromMainApp.getAppLoading);
    }

    // public get loading(): Observable<boolean> {
    //     return combineLatest([of(this._loading), this.store.select(fromPreference.isLoading)]).pipe(
    //         map(([loading, preferenceLoading]) => {
    //             return loading || preferenceLoading;
    //         })
    //     );
    // }
}
