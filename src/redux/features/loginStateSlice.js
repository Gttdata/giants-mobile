import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    currentStatus : false,
  }

export const loginStateSlice = createSlice({
    name: 'login',
    initialState,
    reducers: {
        login: (state) => {
            state.currentStatus = true;
        },
        logout: (state) => {
            state.currentStatus = false
        }
    }
})

export const { login, logout } = loginStateSlice.actions;

export default loginStateSlice.reducer;