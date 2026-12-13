import { createAction, props } from '@ngrx/store';

export const mainAppLoad = createAction('[APP] LOAD');
export const mainAppLoadSuccess = createAction('[APP] LOAD_SUCCESS');
export const mainAppLoadFail = createAction('[APP] LOAD_FAIL', props<{ payload: any }>());
