import { createSlice } from '@reduxjs/toolkit';
import { actions } from 'react-native-pell-rich-editor';

const initialState = {
    userData : {},
    profilePhoto : '',
    token : null,
    drawerDetails: [],
    dpMembers : [],
    shouldFedCouncilListUpdate: false,
    centralCommittee1: null,
    centralCommittee2: null,
    centralCommittee3: null,
    specialCommittee1: null,
    specialCommittee2: null,
    specialCommittee3: null,
    president: null,
    ipp: null,
    vicePresident1: null,
    vicePresident2: null,
    vicePresident3: null,
                 secretory: null,
                co_secretory: null,
                treasurer: null,
                pro1: null,
                pro2:null,
                co_ordinator: null,
                specialOfficer1:null,
                specialOfficer2:null,
                specialOfficer3:null,
                specialOfficer4:null,

                federationOfficer1: null,
                federationOfficer2: null,
                federationOfficer3: null,
                federationOfficer4: null,
                federationOfficer5: null,
                federationOfficer6: null,
                federationOfficer7: null,
                federationOfficer8: null,
                federationOfficer9: null,
                federationOfficer10: null,
                federationOfficer11: null,
                federationOfficer12: null,
                federationOfficer13: null,
                federationOfficer14: null,
                federationOfficer14: null,  
                federationOfficer15: null,  

  }

export const userDataSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state) => {
            // state.currentStatus = true;
        },
        logout: (state) => {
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
        },
        setDPM: (state, actions) => {
            console.log("\n\n\n\nredux method DPMemberssssssssssssssss called", actions.payload.length);
            state.dpMembers = actions.payload;
        },
        cleanToken: (state, actions) => {
            state.token = null;
        },
        setCompleteBOD: (state, actions) => {
            console.log("in redux method payload",actions.payload);
            state.centralCommittee1 = actions.payload.centralCommittee1
            state.centralCommittee2= actions.payload.centralCommittee2
            state.centralCommittee3= actions.payload.centralCommittee3
            state.specialCommittee1 = actions.payload.specialCommittee1
            state.specialCommittee2= actions.payload.specialCommittee2
            state.specialCommittee3= actions.payload.specialCommittee3
            state.president = actions.payload.president
            state.ipp = actions.payload.ipp
            state.vicePresident1 = actions.payload.vicePresident1
            state.vicePresident2= actions.payload.vicePresident2
            state.vicePresident3= actions.payload.vicePresident3

            state.secretory = actions.payload.secretory
            state.co_secretory = actions.payload.co_secretory
            state.treasurer = actions.payload.treasurer
            
            state.pro1 = actions.payload.pro1
            state.pro2 = actions.payload.pro2
            
            state.co_ordinator= actions.payload.co_ordinator
            state.specialOfficer1= actions.payload.specialOfficer1
            state.specialOfficer2= actions.payload.specialOfficer2
            state.specialOfficer3= actions.payload.specialOfficer3
            state.specialOfficer4= actions.payload.specialOfficer4

            state.federationOfficer1 = actions.payload.federationOfficer1
            state.federationOfficer2 = actions.payload.federationOfficer2
            state.federationOfficer3 = actions.payload.federationOfficer3
            state.federationOfficer4 = actions.payload.federationOfficer4
            state.federationOfficer5 = actions.payload.federationOfficer5
            state.federationOfficer6 = actions.payload.federationOfficer6
            state.federationOfficer7 = actions.payload.federationOfficer7
            state.federationOfficer8 = actions.payload.federationOfficer8
            state.federationOfficer9 = actions.payload.federationOfficer9
            state.federationOfficer10 = actions.payload.federationOfficer10
            state.federationOfficer11 = actions.payload.federationOfficer11
            state.federationOfficer12 = actions.payload.federationOfficer12
            state.federationOfficer13 = actions.payload.federationOfficer13
            state.federationOfficer14 = actions.payload.federationOfficer14
            state.federationOfficer15 = actions.payload.federationOfficer15

        },
        updateFedCouncilList: (state, actions) => {

            state.shouldFedCouncilListUpdate = actions.payload;

        },
        setCentralCommittee1: (state, actions) => {
            state.centralCommittee1 = actions.payload;
        },
        setCentralCommittee2: (state, actions) => {
            state.centralCommittee2 = actions.payload;
        },
        setCentralCommittee3: (state, actions) => {
            state.centralCommittee3 = actions.payload;
        },
        updateFEDUSER: (state, actions) => {
            switch(actions.payload.BOD_TYPE){
                case "CENTRAL_COMMITTEE1":
                    state.centralCommittee1 = actions.payload.ID;
                    break;
                case "CENTRAL_COMMITTEE2":
                    state.centralCommittee2 = actions.payload.ID;
                    break;
                case "CENTRAL_COMMITTEE3":
                    state.centralCommittee3 = actions.payload.ID;
                    break;
                case "SPECIAL_COMMITTEE1":
                    state.specialCommittee1 = actions.payload.ID;
                    break;
                case "SPECIAL_COMMITTEE2":
                    state.specialCommittee2 = actions.payload.ID;
                    break;
                case "SPECIAL_COMMITTEE3":
                    state.specialCommittee3 = actions.payload.ID;
                    break;
                case "VP1":
                    state.vicePresident1 = actions.payload.ID;
                    break;
                case "VP2":
                    state.vicePresident2 = actions.payload.ID;
                    break;
                case "VP3":
                    state.vicePresident3 = actions.payload.ID;
                    break;
                case "PRESIDENT":
                    state.president = actions.payload.ID;
                    break;
                case "IPP":
                    state.ipp = actions.payload.ID;
                    break;
                case "SECRETORY":
                    state.secretory = actions.payload.ID;
                    break;
                case "CO_SECRETORY":
                    state.co_secretory = actions.payload.ID;
                    break;
                case "TREASURER":
                    state.treasurer = actions.payload.ID;
                    break;
                case "CO_ORDINATOR":
                    state.co_ordinator = actions.payload.ID;
                    break;
                case "SPECIAL_OFFICER1":
                    state.specialOfficer1 = actions.payload.ID;
                    break;
                case "SPECIAL_OFFICER2":
                    state.specialOfficer2 = actions.payload.ID;
                    break;
                case "SPECIAL_OFFICER3":
                    state.specialOfficer3 = actions.payload.ID;
                    break;
                case "SPECIAL_OFFICER4":
                    state.specialOfficer4 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER1":
                    state.federationOfficer1 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER2":
                    state.federationOfficer2 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER3":
                    state.federationOfficer3 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER4":
                    state.federationOfficer4 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER5":
                    state.federationOfficer5 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER6":
                    state.federationOfficer6 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER7":
                    state.federationOfficer7 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER8":
                    state.federationOfficer8 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER9":
                    state.federationOfficer9 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER10":
                    state.federationOfficer10 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER11":
                    state.federationOfficer11 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER12":
                    state.federationOfficer12 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER13":
                    state.federationOfficer13 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER14":
                    state.federationOfficer14 = actions.payload.ID;
                    break;
                case "FEDERATION_OFFICER15":
                    state.federationOfficer15 = actions.payload.ID;
                    break;

                default:
                    break;
            }
        },
        setDrawerDetails: (state, actions) => {
            state.drawerDetails = actions.payload;
        },
        setProfilePhoto: (state, actions) => {
            state.profilePhoto = actions.payload;
        }
    }
})
//
export const { login, logout, setUserData, setToken, cleanToken, updateFEDUSER, setDPM, setCompleteBOD, updateFedCouncilList, setCentralCommittee1, setCentralCommittee2, setCentralCommittee3, setDrawerDetails, setProfilePhoto} = userDataSlice.actions;

export default userDataSlice.reducer;