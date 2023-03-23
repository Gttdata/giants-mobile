import {createSlice, nanoid, createAsyncThunk} from '@reduxjs/toolkit';
import {apiCallPost} from '../../../services/Services';
const PAGE_SIZE = 10;

const initialState = {
  federationArray: [],

  bodDataArray: [],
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
  secretary: null,
  coSecretary: null,
  treasurer: null,
  pro1: null,
  pro2: null,
  coOrdinator: null,
  specialOfficer1: null,
  specialOfficer2: null,
  specialOfficer3: null,
  specialOfficer4: null,
  unitDirector1: null,
  unitDirector2: null,
  unitDirector3: null,
  unitDirector4: null,
  unitDirector5: null,
  unitDirector6: null,
  unitDirector7: null,
  unitDirector8: null,
  unitDirector9: null,
  unitDirector10: null,
  unitDirector11: null,
  unitDirector12: null,
  unitDirector13: null,
  unitDirector14: null,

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
  federationOfficer15: null,

  status: 'idle',
  error: null,
};

export const fetchUnitDirectorArray = createAsyncThunk(
  'federation/fetchUnitDirectorArray',
  async FED_ID => {
    console.log('\n\n\n\n\nfetchUnitDirectorArray fired');
    console.log('initial data of fetchUnitDirectorArray', FED_ID);
    console.log('initial data of fetchUnitDirectorArray', FED_ID);
    console.log('initial data of fetchUnitDirectorArray', FED_ID);

    // let apiUnitGet = [];
    // const FED_ID = initialData.FED_ID;

    // try {
    // setLoader(true);
    // new Promise(async (resolve, reject) => {
    let directorArray = [];
    let vpArray = [];

    let body = {
      filter: ` AND FEDERATION_ID=${FED_ID}`,
      pageIndex: 0,
      pageSize: 0,
      sortKey: 'ID',
      sortValue: 'asc',
    };

    let res = await apiCallPost('api/unit/get', body);
    // console.log('ress of unit',res);
    // console.log('ress of unit body',body);
    if (res.code === 200) {
      // apiUnitGet.current = res.data;
      const apiUnitGet = res.data;
      res.data.forEach((item, index) => {
        item.DIRECTOR ? directorArray.push(item.DIRECTOR) : null;
        item.VP ? vpArray.push(item.VP) : null;
      });

      console.log('direc', directorArray);
      // console.log('direc',directorArray);
      //   resolve({
      //     directorArray,
      //     vpArray,
      //     apiUnitGet
      //   });
      // } else {
      //   resolve({
      //     directorArray: null,
      //     vpArray: null,
      //     apiUnitGet: null
      //   });
      // }
      // })
      // .then(async res => {
      if (directorArray) {

        let dIDStr = directorArray.join();

        let dbody = {filter: ` AND ID IN (${dIDStr})`};

        let dres = await apiCallPost('api/member/get', dbody);
        // console.log('unit bod get dbodydbody member',dbody);
        // console.log('unit bod get member',dres);
        if (dres.code === 200) {
          // for (let i =0; i< apiUnitGet.length; i++){
          //   if(apiUnitGet[i]['DIRECTOR']){
          //       apiUnitGet.forEach((eachUnit, index) => {

          //       })
          //   }
          // }

          let unit1 = null;
          let unit2 = null;
          let unit3 = null;
          let unit4 = null;
          let unit5 = null;
          let unit6 = null;
          let unit7 = null;
          let unit8 = null;
          let unit9 = null;
          let unit10 = null;
          let unit11 = null;
          let unit12 = null;
          let unit13 = null;
          let unit14 = null;

          if (apiUnitGet[0]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[0].DIRECTOR) {
                // setU1d(dres.data[i]);
                unit1 = dres.data[i];
              }
            }
          }
          if (apiUnitGet[1]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[1].DIRECTOR) {
                // setU2d(dres.data[i]);
                unit2 = dres.data[i];
              }
            }
          }
          if (apiUnitGet[2]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[2].DIRECTOR) {
                unit3 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[3]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[3].DIRECTOR) {
                unit4 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[4]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[4].DIRECTOR) {
                unit5 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[5]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[5].DIRECTOR) {
                unit6 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[6]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[6].DIRECTOR) {
                unit7 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[7]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[7].DIRECTOR) {
                unit8 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[8]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[8].DIRECTOR) {
                unit9 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[9]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[9].DIRECTOR) {
                unit10 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[10]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[10].DIRECTOR) {
                unit11 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[11]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[11].DIRECTOR) {
                unit12 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[12]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[12].DIRECTOR) {
                unit13 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }
          if (apiUnitGet[13]['DIRECTOR']) {
            for (let i = 0; i < dres.data.length; i++) {
              if (dres.data[i].ID === apiUnitGet[13].DIRECTOR) {
                unit14 = dres.data[i];
                // setU3d(dres.data[i]);
              }
            }
          }

          let myArray = [
            unit1,
            unit2,
            unit3,
            unit4,
            unit5,
            unit6,
            unit7,
            unit8,
            unit9,
            unit10,
            unit11,
            unit12,
            unit13,
            unit14
          ];
          console.log('\n\n\n\nmyArray', typeof myArray);
          console.log('myArray', myArray.length);
          console.log('myArray');
          console.log('myArray');

          return myArray;
        }
      }
    }
  },
);

export const fetchFederationArray = createAsyncThunk(
  'group/fetchFederationArray',
  async () => {
    console.log('\n\n\n\n fetchFederationArray gets called');
    let res = await apiCallPost('api/federation/getTilesFederationCount', {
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
  },
);

export const fetchFederationBODData = createAsyncThunk(
  'group/fetchFederationBODData',
  async initialData => {
    // console.log(
    //   '\n\n\n\n\naction action action action action action action action',
    //   initialData,
    // );
    // console.log(
    //   'action action action action action action action action',
    //   initialData,
    // );
    // console.log('before method gets called', initialData.federationBODID);
    // console.log('before method gets called', );
    let id = initialData.federationBODID.join();

    // console.log('action id action action action action action id', argument1 );
    // console.log('async method gets called', id);
    let res = await apiCallPost('api/member/get', {
      // filter: " AND ID IN (1057,1055,1056,1054)"
      filter: ` AND ID IN (${id})`,
    });

    console.log('\n\n\n\ncheck 911', res.code);
    console.log('check 911', res.code);
    console.log('check 911', res.code);

    if (res.code === 200) {
      return res.data;
    }
    // res.code === 200 ? setUnitBODList(res.data) : console.log('something went wrong');
  },
);

export const federationSlice = createSlice({
  name: 'federation',
  initialState,
  reducers: {
    setDefaultState: (state, action) => {
      console.log('action', action);
      state.status = 'idle';
      (state.bodDataArray = []),
        (state.centralCommittee1 = null),
        (state.centralCommittee2 = null),
        (state.centralCommittee3 = null),
        (state.specialCommittee1 = null),
        (state.specialCommittee2 = null),
        (state.specialCommittee3 = null),
        (state.president = null),
        (state.ipp = null),
        (state.vicePresident1 = null),
        (state.vicePresident2 = null),
        (state.vicePresident3 = null),
        (state.secretary = null),
        (state.coSecretary = null),
        (state.treasurer = null),
        (state.pro1 = null),
        (state.pro2 = null),
        (state.coOrdinator = null),
        (state.specialOfficer1 = null),
        (state.specialOfficer2 = null),
        (state.specialOfficer3 = null),
        (state.specialOfficer4 = null),
        (state.unitDirector1 = null),
        (state.unitDirector2 = null),
        (state.unitDirector3 = null),
        (state.unitDirector4 = null),
        (state.unitDirector5 = null),
        (state.unitDirector6 = null),
        (state.unitDirector7 = null),
        (state.unitDirector8 = null),
        (state.unitDirector9 = null),
        (state.unitDirector10 = null),
        (state.unitDirector11 = null),
        (state.unitDirector12 = null),
        (state.unitDirector13 = null),
        (state.unitDirector14 = null),
        (state.federationOfficer1 = null),
        (state.federationOfficer2 = null),
        (state.federationOfficer3 = null),
        (state.federationOfficer4 = null),
        (state.federationOfficer5 = null),
        (state.federationOfficer6 = null),
        (state.federationOfficer7 = null),
        (state.federationOfficer8 = null),
        (state.federationOfficer9 = null),
        (state.federationOfficer10 = null),
        (state.federationOfficer11 = null),
        (state.federationOfficer12 = null),
        (state.federationOfficer13 = null),
        (state.federationOfficer14 = null),
        (state.federationOfficer15 = null),
        // state.bod = action.payload.newBodString;
        console.log('states setted to default');
    },
    setFederationArray: (state, action) => {
      state.federationArray = action.payload;
    },
    // setLoadMoreGroupArray: (state, action) => {
    //   let updatedList = [...state.federationArray, ...action.payload];
    //   state.federationArray = updatedList;
    // },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchFederationBODData.pending, (state, action) => {
        console.log('loading');
        state.status = 'loading';
      })
      .addCase(fetchFederationBODData.fulfilled, (state, action) => {
        console.log('succeedded');
        // console.log('succeeddedddddddddddddd', action);
        let unitBodIdArray = action.meta.arg.initialData;
        let resultArray = action.payload;
        console.log('arggggggg', action.meta.arg);
        let arg = action.meta.arg;
        if (arg.CENTRAL_COMMITTEE1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.CENTRAL_COMMITTEE1) {
              state.centralCommittee1 = resultArray[i];
              break;
            }
          }
        }

        console.log('check point 11.22');

        if (arg.CENTRAL_COMMITTEE2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.CENTRAL_COMMITTEE2) {
              state.centralCommittee2 = resultArray[i];
              break;
            }
          }
        }

        if (arg.CENTRAL_COMMITTEE3) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.CENTRAL_COMMITTEE3) {
              state.centralCommittee3 = resultArray[i];
              break;
            }
          }
        }

        if (arg.SPECIAL_COMMITTEE1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_COMMITTEE1) {
              state.specialCommittee1 = resultArray[i];
              break;
            }
          }
        }

        if (arg.SPECIAL_COMMITTEE2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_COMMITTEE2) {
              state.specialCommittee2 = resultArray[i];
              break;
            }
          }
        }

        if (arg.SPECIAL_COMMITTEE3) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_COMMITTEE3) {
              state.specialCommittee3 = resultArray[i];
              break;
            }
          }
        }

        if (arg.PRESIDENT) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.PRESIDENT) {
              state.president = resultArray[i];
              break;
            }
          }
        }

        if (arg.IPP) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.IPP) {
              state.ipp = resultArray[i];
              break;
            }
          }
        }

        if (arg.VP1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.VP1) {
              state.vicePresident1 = resultArray[i];
              break;
            }
          }
        }

        if (arg.VP2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.VP2) {
              state.vicePresident2 = resultArray[i];
              break;
            }
          }
        }

        if (arg.VP3) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.VP3) {
              state.vicePresident3 = resultArray[i];
              break;
            }
          }
        }

        if (arg.SECRETORY) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SECRETORY) {
              state.secretary = resultArray[i];
              break;
            }
          }
        }

        if (arg.CO_SECRETORY) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.CO_SECRETORY) {
              state.coSecretary = resultArray[i];
              break;
            }
          }
        }
        if (arg.TREASURER) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.TREASURER) {
              state.treasurer = resultArray[i];
              break;
            }
          }
        }
        if (arg.PRO1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.PRO1) {
              state.pro1 = resultArray[i];
              break;
            }
          }
        }
        if (arg.PRO2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.PRO2) {
              state.pro2 = resultArray[i];
              break;
            }
          }
        }
        if (arg.CO_ORDINATOR) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.CO_ORDINATOR) {
              state.coOrdinator = resultArray[i];
              break;
            }
          }
        }
        if (arg.SPECIAL_OFFICER1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_OFFICER1) {
              state.specialOfficer1 = resultArray[i];
              break;
            }
          }
        }
        if (arg.SPECIAL_OFFICER2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_OFFICER2) {
              state.specialOfficer2 = resultArray[i];
              break;
            }
          }
        }
        if (arg.SPECIAL_OFFICER3) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_OFFICER3) {
              state.specialOfficer3 = resultArray[i];
              break;
            }
          }
        }
        if (arg.SPECIAL_OFFICER4) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.SPECIAL_OFFICER4) {
              state.specialOfficer4 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER1) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER1) {
              state.federationOfficer1 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER2) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER2) {
              state.federationOfficer2 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER3) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER3) {
              state.federationOfficer3 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER4) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER4) {
              state.federationOfficer4 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER5) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER5) {
              state.federationOfficer5 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER6) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER6) {
              state.federationOfficer6 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER7) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER7) {
              state.federationOfficer7 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER8) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER8) {
              state.federationOfficer8 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER9) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER9) {
              state.federationOfficer9 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER10) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER10) {
              state.federationOfficer10 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER11) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER11) {
              state.federationOfficer11 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER12) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER12) {
              state.federationOfficer12 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER13) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER13) {
              state.federationOfficer13 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER14) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER14) {
              state.federationOfficer14 = resultArray[i];
              break;
            }
          }
        }
        if (arg.FEDERATION_OFFICER15) {
          for (let i = 0; i < resultArray.length; i++) {
            if (resultArray[i].ID == arg.FEDERATION_OFFICER15) {
              state.federationOfficer15 = resultArray[i];
              break;
            }
          }
        }

        state.status = 'succeeded';
        // Add any fetched posts to the array
        // state.posts = state.posts.concat(action.payload)
        state.bodDataArray = action.payload;
      })
      .addCase(fetchFederationBODData.rejected, (state, action) => {
        console.error('fetchFederationBODDataaaaaaa failed');
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchFederationArray.pending, (state, action) => {
        console.log('\n\n\n\fetchFederationArray pending pending pending');
        // state.status = 'failed'
        // state.error = action.error.message
      })
      .addCase(fetchFederationArray.fulfilled, (state, action) => {
        console.log('\n\n\fetchFederationArray fulfilled fulfilled fulfilled');
        state.federationArray = action.payload;
      })
      .addCase(fetchFederationArray.rejected, (state, action) => {
        console.error('\n\n\n\n\fetchFederationArray failed failed failed');
        console.error('fetchFederationArray failed failed failed');
        // state.status = 'failed'
        // state.error = action.error.message
      })
      .addCase(fetchUnitDirectorArray.pending, (state, action) => {
        console.log('\n\n\n\fetchFederationArray pending pending pending');
        // state.status = 'failed'
        // state.error = action.error.message
      })
      .addCase(fetchUnitDirectorArray.fulfilled, (state, action) => {
        console.log(
          '\n\n\fetchUnitDirectorArray fulfilled fulfilled fulfilled',
        );
        console.log(
          'fetchUnitDirectorArray fulfilled fulfilled fulfilled',
          action.payload,
        );
        console.log(
          'fetchUnitDirectorArray fulfilled fulfilled fulfilled',
          action.payload,
        );
        console.log('fetchUnitDirectorArray fulfilled fulfilled fulfilled');
        console.log('fetchUnitDirectorArray fulfilled fulfilled fulfilled');
        console.log('fetchUnitDirectorArray fulfilled fulfilled fulfilled');
        console.log(
          'fetchUnitDirectorArrayfetchUnitDirectorArray action',
          action,
        );
        console.log(
          'fetchUnitDirectorArrayfetchUnitDirectorArray payload',
          action.payload,
        );
        console.log(
          'fetchUnitDirectorArrayfetchUnitDirectorArray meta',
          action.meta,
        );
        console.log(
          'fetchUnitDirectorArrayfetchUnitDirectorArray arg',
          action.meta.arg,
        );
        console.log(
          '14 14 fetchUnitDirectorArrayfetchUnitDirectorArray payload',
          action.payload[14],
        );

        state.unitDirector1 = action.payload[0];
        state.unitDirector2 = action.payload[1];
        state.unitDirector3 = action.payload[2];
        state.unitDirector4 = action.payload[3];
        state.unitDirector5 = action.payload[4];
        state.unitDirector6 = action.payload[5];
        state.unitDirector7 = action.payload[6];
        state.unitDirector8 = action.payload[7];
        state.unitDirector9 = action.payload[8];
        state.unitDirector10 = action.payload[9];
        state.unitDirector11 = action.payload[10];
        state.unitDirector12 = action.payload[11];
        state.unitDirector13 = action.payload[12];
        state.unitDirector14 = action.payload[13];
        // state.federationArray = action.payload;
      })
      .addCase(fetchUnitDirectorArray.rejected, (state, action) => {
        console.error('\n\n\n\n\fetchFederationArray failed failed failed');
        console.error('fetchFederationArray failed failed failed');
        // state.status = 'failed'
        // state.error = action.error.message
      });
  },
});

// Action creators are generated for each case reducer function
export const {setDefaultState, setFederationArray} = federationSlice.actions;

export default federationSlice.reducer;

// export const selectAllPosts = state => state.unit.posts
