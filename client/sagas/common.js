import { all, call, put, takeLatest } from 'redux-saga/effects';

import { axiosAPI } from '../api';
import { showPopup } from '../reducers/global';
import {
  matlListRequest, matlListSuccess,
  custListRequest, custListSuccess,
  modelListRequest, modelListSuccess,
  equipListRequest, equipListSuccess,
  procListRequest, procListSuccess,
  loadHomeCalenderListRequest, loadHomeCalenderListSuccess,
} from '../reducers/common';

function getMatlListAPI(params) {
  return axiosAPI.get('/common/matlList', { params });
}
function* getMatlList(action) {
  try {
    const result = yield call(getMatlListAPI, action.payload);
    yield put(matlListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '/',
    }));
  }
}

function getCustListAPI(params) {
  return axiosAPI.get('/common/custList', { params });
}
function* getCustList(action) {
  try {
    const result = yield call(getCustListAPI, action.payload);
    yield put(custListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '/',
    }));
  }
}

function getModelListAPI(params) {
  return axiosAPI.get('/common/modelList', { params });
}
function* getModelList(action) {
  try {
    const result = yield call(getModelListAPI, action.payload);
    yield put(modelListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '/',
    }));
  }
}

function getEquipListAPI(params) {
  return axiosAPI.get('/common/equipList', { params });
}
function* getEquipList(action) {
  try {
    const result = yield call(getEquipListAPI, action.payload);
    yield put(equipListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '/',
    }));
  }
}

function getProcListAPI(params) {
  return axiosAPI.get('/common/procList', { params });
}
function* getProcList(action) {
  try {
    const result = yield call(getProcListAPI, action.payload);
    yield put(procListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '/',
    }));
  }
}

function loadHomeCalenderListAPI(data) {
  return axiosAPI.post('/common/loadHomeCalenderList', data);
}
function* loadHomeCalenderList(action) {
  try {
    const result = yield call(loadHomeCalenderListAPI, action.payload);
    yield put(loadHomeCalenderListSuccess(result.data));
  } catch (error) {
    console.error(error);
    yield put(showPopup({
      isShowing: true,
      content: error.response?.data?.message || String(error),
      redirect: '',
    }));
  }
}
export default function* commonSaga() {
  yield all([
    takeLatest(matlListRequest, getMatlList),
    takeLatest(custListRequest, getCustList),
    takeLatest(modelListRequest, getModelList),
    takeLatest(equipListRequest, getEquipList),
    takeLatest(procListRequest, getProcList),
    takeLatest(loadHomeCalenderListRequest, loadHomeCalenderList),
  ]);
}
