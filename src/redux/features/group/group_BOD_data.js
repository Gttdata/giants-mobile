import { createSlice, nanoid, createAsyncThunk } from '@reduxjs/toolkit'
import { apiCallPost } from '../../../services/Services';
const PAGE_SIZE = 10;

const initialState = {

    groupsArray: [],

    bodDataArray: [],
    director1: null,
    director2: null,
    director3: null,
    director4: null,
    director5: null,
    president: null,
    treasurer: null,
    vpe: null,
    vpi: null,
    ipp: null,
    secretory: null,

    status: 'idle',
    error: null
  }

  export const fetchGroupArray = createAsyncThunk('group/fetchGroupArray', async () => {
    console.log('\n\n\n\n fetchGroupArray gets called');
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


  export const fetchGroupBODData = createAsyncThunk('group/fetchGroupBODData', async initialData  => {

    console.log('action action action action action action action action', initialData );
    let id = initialData.groupBODID.join();

    // console.log('action id action action action action action id', argument1 );
    console.log('async method gets called',id);
    let res = await apiCallPost('api/member/get',{
      // filter: " AND ID IN (1057,1055,1056,1054)"
      filter: ` AND ID IN (${id})`
    })
  
    if(res.code === 200){
      return res.data;
    }
    // res.code === 200 ? setUnitBODList(res.data) : console.log('something went wrong');
  })


  export const groupSlice = createSlice({
    name: 'group',
    initialState,
    reducers: {
      setDefaultState: (state, action) => {
        console.log('action',action);
        state.status = 'idle';
        state.bodDataArray = [];
        state.director1= null;
        state.director2= null;
        state.director3= null;
        state.director4= null;
        state.director5= null;
        state.president= null;
        state.treasurer= null;
        state.vpe= null;
        state.vpi= null;
        state.ipp= null;
        state.secretory= null;
        // state.bod = action.payload.newBodString;
      },
      setGroupArray: (state, action) => {
  
        state.groupsArray = action.payload;
      },
      setLoadMoreGroupArray: (state, action) => {
        let updatedList = [...state.groupsArray, ...action.payload];
        state.groupsArray = updatedList;
      }
    },
    extraReducers(builder) {
      builder
        .addCase(fetchGroupBODData.pending, (state, action) => {
          console.log('loading');
          state.status = 'loading'
        })
        .addCase(fetchGroupBODData.fulfilled, (state, action) => {
          console.log('succeedded');
          console.log('succeeddedddddddddddddd',action);
          let unitBodIdArray = action.meta.arg.initialData;
          let resultArray = action.payload;
          console.log('arggggggg',action.meta.arg);
          let arg = action.meta.arg;
          if(arg.DIRECTOR1){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.DIRECTOR1)  {
                state.director1 = resultArray[i];
                break;
              }
  
            }
          }
  
          console.log('check point 11.22');
  
          if(arg.DIRECTOR2){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.DIRECTOR2)  {
                state.director2 = resultArray[i];
                break;
              }
  
            }
          }
  
  
          if(arg.DIRECTOR3){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.DIRECTOR3)  {
                state.director3 = resultArray[i];
                break;
              }
  
            }
          }
  
          if(arg.DIRECTOR4){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.DIRECTOR4)  {
                state.director4 = resultArray[i];
                break;
              }
  
            }
          }


          if(arg.DIRECTOR5){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.DIRECTOR5)  {
                state.director5 = resultArray[i];
                break;
              }
  
            }
          }
  
  
          if(arg.PRESIDENT){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.PRESIDENT)  {
                state.president = resultArray[i];
                break;
              }
  
            }
          }
  
          if(arg.TREASURER){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.TREASURER)  {
                state.treasurer = resultArray[i];
                break;
              }
  
            }
          }


          if(arg.VPE){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.VPE)  {
                state.vpe = resultArray[i];
                break;
              }
  
            }
          }
  
  
          if(arg.VPI){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.VPI)  {
                state.vpi = resultArray[i];
                break;
              }
  
            }
          }

          if(arg.IPP){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.IPP)  {
                state.ipp = resultArray[i];
                break;
              }
  
            }
          }
  
          if(arg.SECRETORY){
            for(let i=0; i<resultArray.length; i++){
              
              if(resultArray[i].ID == arg.SECRETORY)  {
                state.secretory = resultArray[i];
                break;
              }
  
            }
          }
  
  
  
  
          state.status = 'succeeded'
          // Add any fetched posts to the array
          // state.posts = state.posts.concat(action.payload)
          state.bodDataArray = action.payload;
        })
        .addCase(fetchGroupBODData.rejected, (state, action) => {
          console.error('fetchGroupBODDataaaaaaa failed');
          state.status = 'failed'
          state.error = action.error.message
        })
        .addCase(fetchGroupArray.pending, (state, action) => {
          console.log('\n\n\n\fetchGroupArray pending pending pending');
          // state.status = 'failed'
          // state.error = action.error.message
        })
        .addCase(fetchGroupArray.fulfilled, (state, action) => {
          console.log('\n\n\fetchGroupArray fulfilled fulfilled fulfilled');
          console.log('fulfilled fulfilled');
          console.log('fulfilled fulfilled');
          console.log('fulfilled fulfilled');
          console.log('fulfilled fulfilled');
          console.log('fulfilled fulfilled');
          state.groupsArray = action.payload;
        })
        .addCase(fetchGroupArray.rejected, (state, action) => {
          console.error('\n\n\n\n\fetchGroupArray failed failed failed');
          console.error('fetchGroupArray failed failed failed');
          console.error('failed failed');
          console.error('failed failed');
          console.error('failed failed');
          console.error('failed failed');
          console.error('failed failed');
          // state.status = 'failed'
          // state.error = action.error.message
        })
    }
  })

  // Action creators are generated for each case reducer function
export const { setDefaultState, setGroupArray, setLoadMoreGroupArray } = groupSlice.actions

  export default groupSlice.reducer

// export const selectAllPosts = state => state.unit.posts