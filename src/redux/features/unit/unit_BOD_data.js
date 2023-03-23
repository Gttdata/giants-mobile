import { createSlice, nanoid, createAsyncThunk } from '@reduxjs/toolkit'
import { apiCallPost } from '../../../services/Services';
const PAGE_SIZE = 10;

const initialState = {
  value: 0,
  unitArray: [],
  bod: "You are trying to access unit bod",
  posts: [],
  director: null,
  officer1: null,
  officer2: null,
  vp: null,
  status: 'idle',
  error: null
}

export const fetchUnitArray = createAsyncThunk('unit/fetchUnitArray', async () => {
  console.log('\n\n\n\n fetchUnitArray gets called');
  let res = await apiCallPost('api/unit/getTilesUnitCount', {
    filter: '',
    pageIndex: 1,
    pageSize: PAGE_SIZE,
    sortKey: 'ID',
    sortValue: 'desc',
  });

  console.log('unit get res', res);
  if (res.code == 200) {
    return res.data;
    // dispatch(setUnitArray(res.data));
    // setData(res.data);
  }
})

export const fetchUnitBODData = createAsyncThunk('unit/fetchUnitBOD', async initialData  => {

  let id = initialData.unitBODID.join();
  console.log('action action action action action action action action', initialData.unitBODID );
  // console.log('action id action action action action action id', argument1 );
  console.log('async method gets called',id);
  console.log('async method gets called');
  let res = await apiCallPost('api/member/get',{
    // filter: " AND ID IN (1057,1055,1056,1054)"
    filter: ` AND ID IN (${id})`
  })

  if(res.code === 200){
    return res.data;
  }
  // res.code === 200 ? setUnitBODList(res.data) : console.log('something went wrong');
})

export const unitSlice = createSlice({
  name: 'unit',
  initialState,
  reducers: {
    increment: (state) => {
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value += 1
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    bodChanger: (state, action) => {
      console.log('action',action);
      state.bod = action.payload.newBodString;
    },
    setDefaultState: (state, action) => {
      console.log('action',action);
      state.status = 'idle';
      state.posts = [];
      state.director = null;
      state.officer1 = null;
      state.officer2 = null;
      state.vp = null;
      // state.bod = action.payload.newBodString;
    },
    setUnitArray: (state, action) => {

      state.unitArray = action.payload;
    },
    setLoadMoreUnitArray: (state, action) => {
      let updatedList = [...state.unitArray, ...action.payload];
      state.unitArray = updatedList;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(fetchUnitBODData.pending, (state, action) => {
        console.log('loading');
        state.status = 'loading'
      })
      .addCase(fetchUnitBODData.fulfilled, (state, action) => {
        console.log('succeedded');
        console.log('succeeddedddddddddddddd',action);
        let unitBodIdArray = action.meta.arg.initialData;
        let resultArray = action.payload;
        console.log('arggggggg',action.meta.arg);
        let arg = action.meta.arg;
        if(arg.OFFICER2){
          for(let i=0; i<resultArray.length; i++){
            
            if(resultArray[i].ID == arg.OFFICER2)  {
              state.officer2 = resultArray[i];
              break;
            }

          }
        }

        console.log('check point 11.22');

        if(arg.OFFICER1){
          for(let i=0; i<resultArray.length; i++){
            
            if(resultArray[i].ID == arg.OFFICER1)  {
              state.officer1 = resultArray[i];
              break;
            }

          }
        }


        if(arg.DIRECTOR){
          for(let i=0; i<resultArray.length; i++){
            
            if(resultArray[i].ID == arg.DIRECTOR)  {
              state.director = resultArray[i];
              break;
            }

          }
        }

        if(arg.VP){
          for(let i=0; i<resultArray.length; i++){
            
            if(resultArray[i].ID == arg.VP)  {
              state.vp = resultArray[i];
              break;
            }

          }
        }




        state.status = 'succeeded'
        // Add any fetched posts to the array
        // state.posts = state.posts.concat(action.payload)
        state.posts = action.payload;
      })
      .addCase(fetchUnitBODData.rejected, (state, action) => {
        console.error('fetchUnitBODData failed');
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchUnitArray.pending, (state, action) => {
        console.log('\n\n\n\nfetchUnitBODData pending pending pending');
        // state.status = 'failed'
        // state.error = action.error.message
      })
      .addCase(fetchUnitArray.fulfilled, (state, action) => {
        console.log('\n\n\nfetchUnitBODData fulfilled fulfilled fulfilled');
        state.unitArray = action.payload;
      })
      .addCase(fetchUnitArray.rejected, (state, action) => {
        console.error('\n\n\n\n\nfetchUnitArray failed failed failed');
        console.error('fetchUnitArray failed failed failed');
        // state.status = 'failed'
        // state.error = action.error.message
      })
  }
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount, bodChanger, setDefaultState, setUnitArray, setLoadMoreUnitArray } = unitSlice.actions

export default unitSlice.reducer

export const selectAllPosts = state => state.unit.posts