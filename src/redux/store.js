import { configureStore, createSerializableStateInvariantMiddleware, getDefaultMiddleware } from '@reduxjs/toolkit'
// import { curryGetDefaultMiddleware } from '@reduxjs/toolkit/dist/getDefaultMiddleware'
import communitySlice from './features/communitySlice'
import federationCouncilEssentials from './features/federationCouncilEssentials'
// import LoginStateSlice from './features/LoginStateSlice'
// import { loginStateSlice } from './features/LoginStateSlice'
import loginStateSlice from './features/loginStateSlice'
import shouldRefreshSlice from './features/shouldRefreshSlice'
import userDataSlice from './features/userDataSlice'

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
    // fedCouncil: federationCouncilEssentials,
    // middleware: curryGetDefaultMiddleware => curryGetDefaultMiddleware({
    //   serializableCheck: false
    // }),
    // middleware: [serializableMiddleware],

  },
})