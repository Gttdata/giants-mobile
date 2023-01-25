import { createSlice } from '@reduxjs/toolkit';
import { actions } from 'react-native-pell-rich-editor';
import { apiCallPost } from '../../services/Services';

const initialState = {
    userData : {},
    token : null,
    dropdownMemberData: []
  }

export const federationCouncilEssentials = createSlice({
    name: 'fedCouncil',
    initialState,
    reducers: {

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
        },
        setDropdownMemberData: async (state, actions) => {
            // console.log("\n\n\n\nredux method set Fed drop member called", actions.payload);

            state.dropdownMemberData = actions.payload;
        },
        cleanToken: (state, actions) => {
            state.token = null;
        }
    }
})

export const {  setUserData, setToken, setDropdownMemberData } = federationCouncilEssentials.actions;

export default federationCouncilEssentials.reducer;