import { on, createFeatureSelector, createReducer, createSelector } from '@ngrx/store';
import * as AppActions from '../actions/app.action';

export interface IMainAppState {
    appLoading: boolean;
}

const initialState: IMainAppState = {
    appLoading: true
};

export const mainAppReducer = createReducer<IMainAppState>(
    initialState,
    on(AppActions.mainAppLoadSuccess, (state, _action): IMainAppState => ({
        ...state,
        appLoading: false
    })),
    on(AppActions.mainAppLoad, (state, _action): IMainAppState => ({
        ...state,
        appLoading: true
    })),
    on(AppActions.mainAppLoadFail, (state, _action): IMainAppState => ({
        ...state,
        appLoading: true
    }))
);

export const getMainAppState = createFeatureSelector<IMainAppState>('app');

export const getAppLoading = createSelector(getMainAppState, (state: IMainAppState) => state.appLoading);
