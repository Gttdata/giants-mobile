import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    userData : {},
    token : '',
    totalFederationCount: 10,
    totalUnitsCount: 70,
    totalGroupsCount: 500,
    totalMembersCount: 2000,
  }

export const communitySlice = createSlice({
    name: 'community',
    initialState,
    reducers: {
        setGroupsCount: (state,actions) => {
            console.log("actions",actions);
            // state.currentStatus = true;
        },
        setMembersCount: (state,actions) => {
            console.log("actions members",actions);
            // state.currentStatus = false
        },
        setUnitsCount: (state,actions) => {
            console.log("actions units",actions);
            // state.currentStatus = false
        },
        setUserData: (state,actions) => {
            // console.log("\n\n\n\nredux method called");
            // console.log("actions",actions);
            // console.log("payloads",actions.payload);
            state.userData = actions.payload;
            // state
        },
        setToken: (state, actions) => {
            console.log("\n\n\n\nredux method setToken called", actions.payload);
            state.token = actions.payload;
        }
    }
})

export const { login, logout, setUserData, setToken, setGroupsCount, setMembersCount, setUnitsCount  } = communitySlice.actions;

export default communitySlice.reducer;