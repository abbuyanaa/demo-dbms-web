import { createAction, createSlice } from '@reduxjs/toolkit';

const name = 'common';

const initialState = {
  matlList: [],
  custList: [],
  modelList: [],
  equipList: [],
  procList: [],
  homeCalenderInfo: [],
};

export const matlListRequest = createAction(`${name}/matlListRequest`);
export const custListRequest = createAction(`${name}/custListRequest`);
export const modelListRequest = createAction(`${name}/modelListRequest`);
export const equipListRequest = createAction(`${name}/equipListRequest`);
export const procListRequest = createAction(`${name}/procListRequest`);

export const loadHomeCalenderListRequest = createAction(`${name}/loadHomeCalenderListRequest`);

const commonSlice = createSlice({
  name,
  initialState,
  reducers: {
    matlListSuccess: (state, action) => {
      state.matlList = action.payload;
    },
    custListSuccess: (state, action) => {
      state.custList = action.payload;
    },
    modelListSuccess: (state, action) => {
      state.modelList = action.payload;
    },
    equipListSuccess: (state, action) => {
      state.equipList = action.payload;
    },
    procListSuccess: (state, action) => {
      state.procList = action.payload;
    },
    loadHomeCalenderListSuccess: (state, action) => {
      state.homeCalenderInfo = action.payload;
    },
  },
});

export const {
  matlListSuccess, custListSuccess,
  modelListSuccess, equipListSuccess,
  procListSuccess,
  loadHomeCalenderListSuccess,
} = commonSlice.actions;

export default commonSlice.reducer;
