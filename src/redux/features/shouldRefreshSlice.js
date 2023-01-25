import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  needToReload: false,
};

export const shouldRefreshSlice = createSlice({
  name: 'should',
  initialState,
  reducers: {
    goReload: state => {
      state.needToReload = true;
    },
    keepQuit: state => {
      state.needToReload = false;
    },
  },
});

export const {goReload, keepQuit, } = shouldRefreshSlice.actions;

export default shouldRefreshSlice.reducer;
