import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Header2 from '../../../components/Header2';
import {
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import {Image} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {ScrollView} from 'react-native';
import {Spacer} from '../../../components/Spacer';
import {useState} from 'react';
import {apiCallPost} from '../../../services/Services';
import {useEffect} from 'react';
import {FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useMemo} from 'react';
import {useRef} from 'react';
import FullScreenLoader from '../../../components/FullScreenLoader';
import {current} from '@reduxjs/toolkit';
import { fetchFederationBODData, fetchUnitDirectorArray, setDefaultState } from '../../../redux/features/federation/federation_BOD_data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../../color/Color';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';

 

const STATIC_TILE = ({item, index, designation, BOD_POSITION_ID, FEDERATION_ID, navigation, loggedInUserDetails}) => {
  return (
    <View style={styles.tileContainer} key={`${index}_key`}>
    {/* <Text style={styles.topRightText}>{designation}</Text> */}
    <View
      style={{
        justifyContent: 'flex-start',
        flexDirection: 'row',
      }}>
      <Image
        source={require('../../../assets/Avataar.jpg')}
        // source={require('../../../../assets/Avataar.jpg')}
        style={styles.imageStyle}
        resizeMode="cover"
      />
      <View>
        <Text
          style={{
            fontFamily: 'Poppins-Bold',
            fontSize: 14,
            color: NEW_TEXT_DARK_COLOR,
          }}>
          {item?.NAME}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  } */}
        </Text>

        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            fontSize: 12,
            color: NEW_PRIMARY_COLOR,
          }}>
          {designation}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>

      </View>
    </View>

 


      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10}}>
      <View style={{ flexDirection: 'row' }}>
        <FontAwesome5 name='globe' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.FEDERATION_NAME}  
        </Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <MaterialIcons name='call' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.MOBILE_NUMBER}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>
        </View>
      </View>



      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
      <View style={{ flexDirection: 'row' }}>
        <FontAwesome5 name='unity' style={{marginRight: 10, transform:[{rotate: '-25deg'}]}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.UNIT_NAME} 
        </Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <Fontisto name='email' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.EMAIL_ID}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>
        </View>
      </View>




      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <FontAwesome name='group' style={{marginRight: 10, marginTop: 3}}  />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.GROUP_NAME} 
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <MaterialIcons name='cake' style={{marginRight: 10, marginTop: 3}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.BOD ? moment(item?.DOB).format('DD/MMM/YYYY') : null}
        </Text>
        </View>
      </View>

      <Text style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 12,
            color: NEW_TEXT_COLOR,
            marginTop: 10
          }}>Location : {item?.ADDRESS1} {item?.ADDRESS2}</Text>


      <Text style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 12,
            color: NEW_TEXT_COLOR,
            marginTop: 10
          }}>I/C : {(item?.INCHARGE_OF == 0 || item?.INCHARGE_OF == "0") ? "" : item?.INCHARGE_OF }</Text>

  </View>
    )
}










const UnitBodStaticTile = ({item, index, UPPER_TILE_ID, navigation, FED_ID, UNIT_ID, loggedInUserDetails}) => {
  return (
    <View style={styles.tileContainer} key={`${index}_key`}>
    {/* <Text style={styles.topRightText}>Unit {UPPER_TILE_ID} Director</Text> */}
    <View
      style={{
        justifyContent: 'flex-start',
        flexDirection: 'row',
      }}>
      <Image
        source={require('../../../assets/Avataar.jpg')}
        // source={require('../../../../assets/Avataar.jpg')}
        style={styles.imageStyle}
        resizeMode="cover"
      />
      <View>
        <Text
          style={{
            fontFamily: 'Poppins-Bold',
            fontSize: 14,
            color: NEW_TEXT_DARK_COLOR,
          }}>
          {item?.NAME}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  } */}
        </Text>

        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            fontSize: 12,
            color: NEW_PRIMARY_COLOR,
          }}>
          Unit {UPPER_TILE_ID} Director
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>

      </View>
    </View>

 


      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10}}>
      <View style={{ flexDirection: 'row' }}>
        <FontAwesome5 name='globe' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.FEDERATION_NAME}  
        </Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <MaterialIcons name='call' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.MOBILE_NUMBER}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>
        </View>
      </View>



      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
      <View style={{ flexDirection: 'row' }}>
        <FontAwesome5 name='unity' style={{marginRight: 10, transform:[{rotate: '-25deg'}]}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.UNIT_NAME} 
        </Text>
      </View>

      <View style={{ flexDirection: 'row' }}>
        <Fontisto name='email' style={{marginRight: 10}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.EMAIL_ID}
          {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
        </Text>
        </View>
      </View>




      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <FontAwesome name='group' style={{marginRight: 10, marginTop: 3}}  />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.GROUP_NAME} 
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <MaterialIcons name='cake' style={{marginRight: 10, marginTop: 3}} />
        <Text
          style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 10,
            color: NEW_TEXT_COLOR,
          }}>
          {item?.BOD ? moment(item?.DOB).format('DD/MMM/YYYY') : null}
        </Text>
        </View>
      </View>

      <Text style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 12,
            color: NEW_TEXT_COLOR,
            marginTop: 10
          }}>Location : {item?.ADDRESS1} {item?.ADDRESS2}</Text>

  </View>
  );
};

//SPECIAL_COMMITTEE1 34
const staticFedOfficerList = [
  {BOD_DESIGNATION: 'CENTRAL_COMMITTEE1', BOD_POSITION_ID: 31},
  {BOD_DESIGNATION: 'CENTRAL_COMMITTEE2', BOD_POSITION_ID: 32},
  {BOD_DESIGNATION: 'CENTRAL_COMMITTEE3', BOD_POSITION_ID: 33},
  {BOD_DESIGNATION: 'SPECIAL_COMMITTEE1', BOD_POSITION_ID: 34},
  {BOD_DESIGNATION: 'SPECIAL_COMMITTEE2', BOD_POSITION_ID: 35},
  {BOD_DESIGNATION: 'SPECIAL_COMMITTEE3', BOD_POSITION_ID: 36},
  {BOD_DESIGNATION: 'PRESIDENT', BOD_POSITION_ID: 1},
  {BOD_DESIGNATION: 'IPP', BOD_POSITION_ID: 2},

  {BOD_DESIGNATION: 'VP1', BOD_POSITION_ID: 3},
  {BOD_DESIGNATION: 'VP2', BOD_POSITION_ID: 4},
  {BOD_DESIGNATION: 'VP3', BOD_POSITION_ID: 5},
  {BOD_DESIGNATION: 'SECRETORY', BOD_POSITION_ID: 6},
  {BOD_DESIGNATION: 'CO_SECRETORY', BOD_POSITION_ID: 7},
  {BOD_DESIGNATION: 'TREASURER', BOD_POSITION_ID: 8},
  {BOD_DESIGNATION: 'CO_ORDINATOR', BOD_POSITION_ID: 11},
  {BOD_DESIGNATION: 'PRO1', BOD_POSITION_ID: 9},
  {BOD_DESIGNATION: 'PRO2', BOD_POSITION_ID: 10},
  {BOD_DESIGNATION: 'SPECIAL_OFFICER1', BOD_POSITION_ID: 12},
  {BOD_DESIGNATION: 'SPECIAL_OFFICER2', BOD_POSITION_ID: 13},
  {BOD_DESIGNATION: 'SPECIAL_OFFICER3', BOD_POSITION_ID: 14},
  {BOD_DESIGNATION: 'SPECIAL_OFFICER4', BOD_POSITION_ID: 15},

  {BOD_DESIGNATION: 'FEDERATION_OFFICER1', BOD_POSITION_ID: 16},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER2', BOD_POSITION_ID: 17},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER3', BOD_POSITION_ID: 18},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER4', BOD_POSITION_ID: 19},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER5', BOD_POSITION_ID: 20},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER6', BOD_POSITION_ID: 21},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER7', BOD_POSITION_ID: 22},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER8', BOD_POSITION_ID: 23},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER9', BOD_POSITION_ID: 24},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER10', BOD_POSITION_ID: 25},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER11', BOD_POSITION_ID: 26},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER12', BOD_POSITION_ID: 27},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER13', BOD_POSITION_ID: 28},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER14', BOD_POSITION_ID: 29},
  {BOD_DESIGNATION: 'FEDERATION_OFFICER15', BOD_POSITION_ID: 30},
];

const staticUnitDirectorList = [
  {BOD_DESIGNATION: 'Unit 1 Director', UNIT_ID: 4},
  {BOD_DESIGNATION: 'Unit 2 Director', UNIT_ID: 5},
  {BOD_DESIGNATION: 'Unit 3 Director', UNIT_ID: 6},
  {BOD_DESIGNATION: 'Unit 4 Director', UNIT_ID: 7},
  {BOD_DESIGNATION: 'Unit 5 Director', UNIT_ID: 8},
  {BOD_DESIGNATION: 'Unit 6 Director', UNIT_ID: 9},
  {BOD_DESIGNATION: 'Unit 7 Director', UNIT_ID: 10},
  {BOD_DESIGNATION: 'Unit 8 Director', UNIT_ID: 11},
  {BOD_DESIGNATION: 'Unit 9 Director', UNIT_ID: 12},
  {BOD_DESIGNATION: 'Unit 10 Director', UNIT_ID: 13},
  {BOD_DESIGNATION: 'Unit 11 Director', UNIT_ID: 14},
  {BOD_DESIGNATION: 'Unit 12 Director', UNIT_ID: 15},
  {BOD_DESIGNATION: 'Unit 13 Director', UNIT_ID: 16},
  {BOD_DESIGNATION: 'Unit 14 Director', UNIT_ID: 17},
];

const FedCouncilList = ({navigation, route}) => {
  const myRef = useRef(false);

  const apiUnitGet = useRef([]);

  const dispatch = useDispatch();
  const status = useSelector(state => state.group.status);
  const federationActualData = useSelector(state => state.federation);



  console.log("\n\n\n\nYESSSSSSSSSSSSS unitDIrector1",federationActualData.unitDirector1);
  console.log("\n\n\n\nYESSSSSSSSSSSSS unitDIrector14",federationActualData.unitDirector14);

  let FED_ID = route.params.FEDERATION_ID;
  let item = route.params.item;

  const shouldFedCouncilListUpdate = useSelector(
    state => state.user.shouldFedCouncilListUpdate,
  );
  const redux = useSelector(state => state.user);
  const redux_centralCommittee1 = useSelector(
    state => state.user.centralCommittee1,
  );

  const [unitMaster, setUnitMaster] = useState({
    unit1Director: null,
    unit2Director: null,
    unit3Director: null,
    unit4Director: null,
    unit5Director: null,
    unit6Director: null,
    unit7Director: null,
    unit8Director: null,
    unit9Director: null,
    unit10Director: null,
    unit11Director: null,
    unit12Director: null,
    unit13Director: null,
    unit14Director: null,
  });
  const [u2d, setU2d] = useState(null);
  const [u3d, setU3d] = useState(null);
  const [u4d, setU4d] = useState(null);

  const [BOD, setBOD] = useState(false);

  const [directorArray, setDirectorArray] = useState([]);
  const [vpArray, setVpArray] = useState([]);
  const [loader, setLoader] = useState(false);

  // const [centralCommitte1, setCentralCommitte1] = useState({
  //   NAME: '', MOBILE_NUMBER: '', FEDERATION_NAME: '', UNIT_NAME: '', GROUP_NAME: ''
  // });
  const [selectedBOD, setSelectedBOD] = useState([]);
  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});


  useEffect(() => {
    // getBOD();
    getUserDetails();

    console.log('\n\n\n\nhello FedCouncil.js dependency use effect ');
    console.log('status::::', status);
    if (status == 'idle') {
      console.log('\n\n\n\n\ncalling the fetchFederationBODData in FedCouncil effect hook');
      dispatch(fetchUnitDirectorArray(FED_ID));
      dispatch(fetchFederationBODData(route.params.param));
      // getData();
    }

    // return () =>  dispatch(setDefaultState());
  }, [status, dispatch]);

  useEffect(() => {
    console.log('single FedCounciList.js dependency use effect called');

    return () => {
      console.log('clean up function gets called');
      console.log('clean up function gets called');
      console.log('clean up of group BOD function gets called');
      console.log('clean up federation BOD function gets called');
      console.log('clean up function gets called');
      console.log('clean up function gets called');
      dispatch(setDefaultState());
    };
  }, []);

  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('GET_USER');
    // console.log("\n\n\n\n\n\nresssss",res);
    // console.log("resssss",res);
    // console.log("resssss",res);

    if(res){
      let details = await JSON.parse(res);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);

  }

  const getSelectedBOD = async (id, myArray) => {
    let body = {filter: ` AND ID IN(${id})`};
    let res = await apiCallPost('api/member/get', body);
    // console.log("bodyyyyyyyyyyyyyy",body);
    // console.log('ressssssss of selected',res);
    if (res.code == 200) {
      res.data.forEach(item => {
        // item.ID ==
        myArray.forEach(myItem => {
          if (item.ID == myItem.ID) {
            item['BOD_POSITION_ID'] = myItem.BOD_POSITION;
            item['BOD_DESIGNATION'] = myItem.BOD_DESIGNATION;
          }
        });
      });
      setSelectedBOD(res.data);
    } else {
      alert('some thing went wrong' + res.message);
    }
  };

  const getIdOfArray = str => {
    for (let i = 0; i < selectedBOD.length; i++) {
      if (selectedBOD[i].BOD_DESIGNATION == str) {
        // alert
        return i;
      }
    }

    return -1;
  };

  const getBODMemberData = async (ID, key) => {
    try {
      if (key == 'CENTRAL_COMMITTEE1') {
        setLoader(true);
      }

      let body = {
        filter: ` AND ID=${ID}`,
      };

      let res = await apiCallPost('api/member/get', body);
      // console.log('res of central committe',res);
      if (res.code === 200) {
        switch (key) {
          case 'CENTRAL_COMMITTEE1':
            setCentralCommittee1(res.data[0]);
            break;
          case 'CENTRAL_COMMITTEE2':
            setCentralCommittee2(res.data[0]);
            break;
          case 'CENTRAL_COMMITTEE3':
            setCentralCommittee3(res.data[0]);
            break;
          case 'SPECIAL_COMMITTEE1':
            setSpecialCommittee1(res.data[0]);
            break;
          case 'SPECIAL_COMMITTEE2':
            // console.log('SPECIAL_COMMITTEE2', res);
            // console.log('SPECIAL_COMMITTEE2 bodyyyyyyy', body);
            setSpecialCommittee2(res.data[0]);
            break;
          case 'SPECIAL_COMMITTEE3':
            setSpecialCommittee3(res.data[0]);
            break;
          case 'PRESIDENT':
            setPresident(res.data[0]);
            break;
          case 'IPP':
            setIpp(res.data[0]);
            break;
          case 'VP1':
            setVicePresident1(res.data[0]);
            break;
          case 'VP2':
            setVicePresident2(res.data[0]);
            break;
          case 'VP3':
            setVicePresident3(res.data[0]);
            break;
          case 'SECRETORY':
            setSecretory(res.data[0]);
            break;
          case 'CO_SECRETORY':
            setCo_secretory(res.data[0]);
            break;
          case 'TREASURER':
            setTreasurer(res.data[0]);
            break;
          case 'CO_ORDINATOR':
            setCo_ordinator(res.data[0]);
            break;
          case 'SPECIAL_OFFICER1':
            setSpecialOfficer1(res.data[0]);
            break;
          case 'SPECIAL_OFFICER2':
            setSpecialOfficer2(res.data[0]);
            break;
          case 'SPECIAL_OFFICER3':
            setSpecialOfficer3(res.data[0]);
            break;
          case 'SPECIAL_OFFICER4':
            setSpecialOfficer4(res.data[0]);
            break;
          case 'PRO1':
            setPro1(res.data[0]);
            break;
          case 'PRO2':
            setPro2(res.data[0]);
            break;

          default:
            break;
        }
      }
    } catch (error) {
      console.warn('gegetBODMemberDatatBOD in FedCouncilList.js', error);
    } finally {
      setLoader(false);
    }
  };

  const getData = async () => {
    console.log('\n\ngetData fired');

    // let apiUnitGet = [];

    try {
      setLoader(true);
      new Promise(async (resolve, reject) => {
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
          apiUnitGet.current = res.data;
          res.data.forEach((item, index) => {
            item.DIRECTOR ? directorArray.push(item.DIRECTOR) : null;
            item.VP ? vpArray.push(item.VP) : null;
          });

          console.log('direc', directorArray);
          // console.log('direc',directorArray);
          resolve({
            directorArray,
            vpArray,
          });
        } else {
          resolve({
            directorArray: null,
            vpArray: null,
          });
        }
      })
        .then(async res => {
          if (res.directorArray) {
            // let dIDStr = '';
            // for (let i = 0; i < res.directorArray.length; i++) {
            //   if (i == 0) {
            //     dIDStr = res.directorArray[i] + '';
            //     continue;
            //   }
            //   if (i == res.directorArray.length - 1) {
            //     dIDStr = dIDStr + ',' + res.directorArray[i];
            //     continue;
            //   }

            //   dIDStr = dIDStr + ',' + res.directorArray[i];
            // }

            let dIDStr = res.directorArray.join();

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

              if (apiUnitGet.current[0]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[0].DIRECTOR) {
                    // setU1d(dres.data[i]);
                    unit1 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[1]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[1].DIRECTOR) {
                    // setU2d(dres.data[i]);
                    unit2 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[2]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[2].DIRECTOR) {
                    unit3 = dres.data[i];
                    // setU3d(dres.data[i]);
                  }
                }
              }
              if (apiUnitGet.current[3]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[3].DIRECTOR) {
                    unit4 = dres.data[i];
                    // setU4d(dres.data[i]);
                  }
                }
              }

              if (apiUnitGet.current[4]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[4].DIRECTOR) {
                    // setU1d(dres.data[i]);
                    unit5 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[5]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[5].DIRECTOR) {
                    // setU2d(dres.data[i]);
                    unit6 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[6]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[6].DIRECTOR) {
                    unit7 = dres.data[i];
                    // setU3d(dres.data[i]);
                  }
                }
              }
              if (apiUnitGet.current[7]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[7].DIRECTOR) {
                    unit8 = dres.data[i];
                    // setU4d(dres.data[i]);
                  }
                }
              }

              if (apiUnitGet.current[8]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[8].DIRECTOR) {
                    // setU1d(dres.data[i]);
                    unit9 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[9]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[9].DIRECTOR) {
                    // setU2d(dres.data[i]);
                    unit10 = dres.data[i];
                  }
                }
              }
              if (apiUnitGet.current[10]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[10].DIRECTOR) {
                    unit11 = dres.data[i];
                    // setU3d(dres.data[i]);
                  }
                }
              }
              if (apiUnitGet.current[11]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[11].DIRECTOR) {
                    unit12 = dres.data[i];
                    // setU4d(dres.data[i]);
                  }
                }
              }

              if (apiUnitGet.current[12]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[12].DIRECTOR) {
                    unit13 = dres.data[i];
                    // setU3d(dres.data[i]);
                  }
                }
              }

              if (apiUnitGet.current[13]['DIRECTOR']) {
                for (let i = 0; i < dres.data.length; i++) {
                  if (dres.data[i].ID === apiUnitGet.current[13].DIRECTOR) {
                    unit14 = dres.data[i];
                    // setU4d(dres.data[i]);
                  }
                }
              }

              // console.log('desired data unit1', unit1);
              // console.log('desired data unit2', unit2);
              // console.log('desired data unit3', unit3);
              // console.log('desired data unit4', unit4);

              setUnitMaster({
                unit1Director: unit1,
                unit2Director: unit2,
                unit3Director: unit3,
                unit4Director: unit4,
                unit5Director: unit5,
                unit6Director: unit6,
                unit7Director: unit7,
                unit8Director: unit8,
                unit9Director: unit9,
                unit10Director: unit10,
                unit11Director: unit11,
                unit12Director: unit12,
                unit13Director: unit13,
                unit14Director: unit14,
              });

              // setDirectorArray(dres.data);
            }
          }
        })
        .catch(err => {
          console.log('promise err', err);
        })
        .finally(() => {
          setLoader(false);
        });
    } catch (error) {
      console.log('getData error in fedcouncillist', error);
    } finally {
    }
  };

  // console.log('directorArraydirectorArray',directorArray);
  // console.log('loaderrrrrr',loader);
  // console.log('selectedBOD',selectedBOD);

  // console.log('centralCommittee1', federationActualData.centralCommittee1);
  // console.log('loggedInUserDetails={loggedInUserDetails}',loggedInUserDetails);
  // console.log('loggedInUserDetails={FED_ID}',FED_ID);

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title="Add Federation Members"
        onBack={() => {
          navigation.goBack();
        }}
      />

      {/* {loader && <FullScreenLoader />} */}

      {loader ? (
        <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
      ) : (
        <ScrollView contentContainerStyle={{padding: 10}}>
          {/* FEDERATION_OFFICER 1 */}

          {status == 'loading' ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
        </View>
      ) : (  
        <>
        <STATIC_TILE navigation={navigation}  item={federationActualData.centralCommittee1} designation={'Central Committee 1'} BOD_POSITION_ID={31} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}  item={federationActualData.centralCommittee2} designation={'Central Committee 2'} BOD_POSITION_ID={32} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}  item={federationActualData.centralCommittee3} designation={'Central Committee 3'} BOD_POSITION_ID={33} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation} item={federationActualData.specialCommittee1} designation={'Special Committee 1'} BOD_POSITION_ID={34} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}  item={federationActualData.specialCommittee2} designation={'Special Committee 2'} BOD_POSITION_ID={35} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}  item={federationActualData.specialCommittee3} designation={'Special Committee 3'} BOD_POSITION_ID={36} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}  item={federationActualData.president} designation={'President'} BOD_POSITION_ID={1} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.ipp} designation={'IPP'} BOD_POSITION_ID={2} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.vicePresident1} designation={'Vice President 1'} BOD_POSITION_ID={3} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.vicePresident2} designation={'Vice President 2'} BOD_POSITION_ID={4} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.vicePresident3} designation={'Vice President 3'} BOD_POSITION_ID={5} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}   item={federationActualData.secretary} designation={'Secretory'} BOD_POSITION_ID={6} FEDERATION_ID={FED_ID} loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.coSecretary} designation={'Co-Secretary'} BOD_POSITION_ID={7}FEDERATION_ID={FED_ID}   loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE  navigation={navigation}   item={federationActualData.treasurer} designation={'Treasurer'} BOD_POSITION_ID={8}FEDERATION_ID={FED_ID}   loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.pro1} designation={'PRO1'} BOD_POSITION_ID={9} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.pro2} designation={'PRO2'} BOD_POSITION_ID={10} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}   item={federationActualData.coOrdinator} designation={'Co-Ordinator'} BOD_POSITION_ID={11} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.specialOfficer1} designation={'Special Officer 1'} BOD_POSITION_ID={12} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation}    item={federationActualData.specialOfficer2} designation={'Special Officer 2'} BOD_POSITION_ID={13} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.specialOfficer3} designation={'Special Officer 3'} BOD_POSITION_ID={14} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.specialOfficer4} designation={'Special Officer 4'} BOD_POSITION_ID={15} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer1} designation={'Federation Officer 1'} BOD_POSITION_ID={16} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer2} designation={'Federation Officer 2'} BOD_POSITION_ID={17} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer3} designation={'Federation Officer 3'} BOD_POSITION_ID={18} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer4} designation={'Federation Officer 4'} BOD_POSITION_ID={19} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer5} designation={'Federation Officer 5'} BOD_POSITION_ID={20} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer6} designation={'Federation Officer 6'} BOD_POSITION_ID={21} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer7} designation={'Federation Officer 7'} BOD_POSITION_ID={22} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer8} designation={'Federation Officer 8'} BOD_POSITION_ID={23} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer9} designation={'Federation Officer 9'} BOD_POSITION_ID={24} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer10} designation={'Federation Officer 10'} BOD_POSITION_ID={25} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer11} designation={'Federation Officer 11'} BOD_POSITION_ID={26} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer12} designation={'Federation Officer 12'} BOD_POSITION_ID={27} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer13} designation={'Federation Officer 13'} BOD_POSITION_ID={28} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer14} designation={'Federation Officer 14'} BOD_POSITION_ID={29} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        <Spacer/>
        <STATIC_TILE navigation={navigation} item={federationActualData.federationOfficer15} designation={'Federation Officer 15'} BOD_POSITION_ID={30} FEDERATION_ID={FED_ID}  loggedInUserDetails={loggedInUserDetails}/>
        </>

      )}







            <UnitBodStaticTile
              UPPER_TILE_ID={1}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector1}
              navigation={navigation}
              UNIT_ID={4}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={2}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector2}
              navigation={navigation}
              UNIT_ID={5}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={3}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector3}
              navigation={navigation}
              UNIT_ID={6}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={4}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector4}
              navigation={navigation}
              UNIT_ID={7}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={5}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector5}
              navigation={navigation}
              UNIT_ID={8}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={6}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector6}
              navigation={navigation}
              UNIT_ID={9}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={7}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector7}
              navigation={navigation}
              UNIT_ID={10}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={8}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector8}
              navigation={navigation}
              UNIT_ID={11}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={9}
              FED_ID={FED_ID}
              item={federationActualData.unitDirector9}
              navigation={navigation}
              UNIT_ID={12}
              loggedInUserDetails={loggedInUserDetails}
            />
            <UnitBodStaticTile
              UPPER_TILE_ID={10}
              item={federationActualData.unitDirector10}
              UNIT_ID={13}
              navigation={navigation}
              FED_ID={FED_ID}
              loggedInUserDetails={loggedInUserDetails}
            />
    

            <UnitBodStaticTile
              UPPER_TILE_ID={11}
              item={federationActualData.unitDirector11}
              UNIT_ID={14}
              navigation={navigation}
              FED_ID={FED_ID}
              loggedInUserDetails={loggedInUserDetails}
            />
  
   
            <UnitBodStaticTile
              UPPER_TILE_ID={12}
              item={federationActualData.unitDirector12}
              UNIT_ID={15}
              navigation={navigation}
              FED_ID={FED_ID}
              loggedInUserDetails={loggedInUserDetails}
            />
      
    
            <UnitBodStaticTile
              UPPER_TILE_ID={13}
              item={federationActualData.unitDirector13}
              UNIT_ID={16}
              navigation={navigation}
              FED_ID={FED_ID}
              loggedInUserDetails={loggedInUserDetails}
            />
      
      
            <UnitBodStaticTile
              UPPER_TILE_ID={14}
              item={federationActualData.unitDirector14}
              UNIT_ID={17}
              navigation={navigation}
              FED_ID={FED_ID}
              loggedInUserDetails={loggedInUserDetails}
            />
          






        </ScrollView>
      )}

      {/* <FlatList
      data={directorArray}
      renderItem={({item,index}) => (
        <View style={styles.tileContainer}>
              <Text style={styles.topRightText}>{item.MEMBER_ROLE}</Text>
              <View
                style={{
                  justifyContent: 'flex-start',
                  flexDirection: 'row',
                }}>
                <Image
                  source={require('../../../assets/Avataar.jpg')}
                  style={styles.imageStyle}
                  resizeMode="cover"
                />
                <View>
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 14}}>
                    {item.NAME}
                  </Text>
                  <Text style={{fontFamily: 'Poppins-Light', fontSize: 10}}>
                    {item.MOBILE_NUMBER}
                  </Text>

                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 11}}>
                    {item.FEDERATION_NAME}
                  </Text>

                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
                    {item.UNIT_NAME}
                  </Text>

                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 13}}>
                    {item.GROUP_NAME}
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('AddMemberInCouncil',{UNIT_ID: item.UNIT_ID})} style={styles.manageBtnStyle}>
                <Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text>
              </TouchableOpacity>
            </View>

      )}
                
      /> */}
    </View>
  );
};

export default FedCouncilList;

const styles = StyleSheet.create({
  manageBtnStyle: {
    borderRadius: BORDER_RADIUS,
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
    paddingHorizontal: 13,
    paddingVertical: 6,
    alignItems: 'center',
  },
  tileContainer: {
    // borderWidth: 0.7,
    // borderColor: '#a9a9a9',
    elevation: 7,
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS,
    padding: 10,
    marginBottom: 10,
  },
  topRightText: {
    textAlign: 'right',
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    marginTop: -10,
  },
  imageStyle: {height: 40, width: 40, borderRadius: 20, marginRight: 10},
  viewBODBtnStyle: {
    height: 48,
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
});