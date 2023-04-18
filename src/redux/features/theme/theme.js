import { createSlice } from "@reduxjs/toolkit";


const theme_pallete = {
    backgroundColor: '#fff0f5',
    primaryTextColor: '#2E2E2E',
    secondaryTextColor: '#828282',
    tirnaryTextColor: '#707070',
    primaryColor: '#FF4B4B',
    secondaryTextColor: '#FF7A7A',
    boxBorderColor: '#D9D9D9',
    shimmeringColor: '#ffeded',
}

const initialState= {
    backgroundColor: 'white',

}

export const themeSlice = createSlice({
    name: 'themer',
    initialState,
    reducers: {
        setDefaultState: (state, action) => {
            console.log('default color');
            state.backgroundColor= 'white'
        },
      setBackgroundColor: (state, action) => {
        console.log('dispatch called');
        console.log('color action called',action);

        state.backgroundColor = action.payload;
      },
    },
  })

    // Action creators are generated for each case reducer function
export const { setDefaultState, setBackgroundColor,  } = themeSlice.actions

export default themeSlice.reducer