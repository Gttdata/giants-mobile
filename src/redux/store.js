import { configureStore, createSerializableStateInvariantMiddleware, getDefaultMiddleware } from '@reduxjs/toolkit'
// import { curryGetDefaultMiddleware } from '@reduxjs/toolkit/dist/getDefaultMiddleware'
import communitySlice from './features/communitySlice'
import federationCouncilEssentials from './features/federationCouncilEssentials'
// import LoginStateSlice from './features/LoginStateSlice'
// import { loginStateSlice } from './features/LoginStateSlice'
import loginStateSlice from './features/loginStateSlice'
import shouldRefreshSlice from './features/shouldRefreshSlice'
import userDataSlice from './features/userDataSlice'
import unitReducer from './features/unit/unit_BOD_data';
import groupReducer from './features/group/group_BOD_data';
import federationReducer from './features/federation/federation_BOD_data';
import themeReducer from './features/theme/theme';
// import { userDataSlice } from './features/userDataSlice'

const serializableMiddleware = createSerializableStateInvariantMiddleware({
  isSerializable : false,
  // getEntries,
})

export const store = configureStore({
  reducer: {
    login:loginStateSlice,
    user: userDataSlice,
    should: shouldRefreshSlice,
    community: communitySlice,
    unit: unitReducer,
    group: groupReducer,
    federation: federationReducer,
    themer: themeReducer
    // fedCouncil: federationCouncilEssentials,
    // middleware: curryGetDefaultMiddleware => curryGetDefaultMiddleware({
    //   serializableCheck: false
    // }),
    // middleware: [serializableMiddleware],

  },
})