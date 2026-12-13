import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable, of } from 'rxjs';

@Component({
    selector: 'app-loading',
    template: `
        <div [class.show]="getLoading() | async" class="app-progress">
            <div class="app-loading"></div>
        </div>
    `,
    styleUrls: ['appLoading.component.scss'],
    imports: [AsyncPipe],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppLoadingComponent {
    private _loading: Observable<boolean> = of(true);
    private cd = inject(ChangeDetectorRef);

    public getLoading() {
        return this._loading;
    }

    public setLoading(value: Observable<boolean>) {
        this._loading = value;
        this.cd.detectChanges();
    }
}
