import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Header2 from '../../../components/Header2';
import {
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_COLOR,
} from '../../../constants/Constants';
import {Image} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {ScrollView} from 'react-native';
import {Spacer} from '../../../components/Spacer';
import {useState} from 'react';
import {apiCallPost} from '../../../services/Services';
import {useEffect} from 'react';
import {FlatList} from 'react-native';
import {useSelector} from 'react-redux';
import {useMemo} from 'react';
import {useRef} from 'react';
import FullScreenLoader from '../../../components/FullScreenLoader';


//SPECIAL_COMMITTEE1 34
const staticFedOfficerList = [
  {"BOD_DESIGNATION":   "CENTRAL_COMMITTEE1", "BOD_POSITION_ID": 31}, 
  {  "BOD_DESIGNATION":   "CENTRAL_COMMITTEE2", "BOD_POSITION_ID": 32},
  {  "BOD_DESIGNATION":   "CENTRAL_COMMITTEE3", "BOD_POSITION_ID": 33},
  {"BOD_DESIGNATION":   "SPECIAL_COMMITTEE1", "BOD_POSITION_ID": 34}, 
  {  "BOD_DESIGNATION":   "SPECIAL_COMMITTEE2", "BOD_POSITION_ID": 35},
  {  "BOD_DESIGNATION":   "SPECIAL_COMMITTEE3", "BOD_POSITION_ID": 36},
  {  "BOD_DESIGNATION":   "PRESIDENT", "BOD_POSITION_ID": 1},
  {  "BOD_DESIGNATION":   "IPP", "BOD_POSITION_ID": 2},

  {"BOD_DESIGNATION":   "VP1", "BOD_POSITION_ID": 3}, 
{  "BOD_DESIGNATION":   "VP2", "BOD_POSITION_ID": 4},
{  "BOD_DESIGNATION":   "VP3", "BOD_POSITION_ID": 5},
{  "BOD_DESIGNATION":   "SECRETORY", "BOD_POSITION_ID": 6},
{  "BOD_DESIGNATION":   "CO_SECRETORY", "BOD_POSITION_ID": 7},
{  "BOD_DESIGNATION":   "TREASURER", "BOD_POSITION_ID": 8},
{  "BOD_DESIGNATION":   "CO_ORDINATOR", "BOD_POSITION_ID": 11},
{  "BOD_DESIGNATION":   "PRO1", "BOD_POSITION_ID": 9},
{  "BOD_DESIGNATION":   "PRO2", "BOD_POSITION_ID": 10},
{  "BOD_DESIGNATION":   "SPECIAL_OFFICER1", "BOD_POSITION_ID": 12},
{  "BOD_DESIGNATION":   "SPECIAL_OFFICER2", "BOD_POSITION_ID": 13},
{  "BOD_DESIGNATION":   "SPECIAL_OFFICER3", "BOD_POSITION_ID": 14},
{  "BOD_DESIGNATION":   "SPECIAL_OFFICER4", "BOD_POSITION_ID": 15},





{"BOD_DESIGNATION":   "FEDERATION_OFFICER1", "BOD_POSITION_ID": 16}, 
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER2", "BOD_POSITION_ID": 17},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER3", "BOD_POSITION_ID": 18},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER4", "BOD_POSITION_ID": 19},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER5", "BOD_POSITION_ID": 20},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER6", "BOD_POSITION_ID": 21},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER7", "BOD_POSITION_ID": 22},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER8", "BOD_POSITION_ID": 23},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER9", "BOD_POSITION_ID": 24},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER10", "BOD_POSITION_ID": 25},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER11", "BOD_POSITION_ID": 26},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER12", "BOD_POSITION_ID": 27},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER13", "BOD_POSITION_ID": 28},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER14", "BOD_POSITION_ID": 29},
{  "BOD_DESIGNATION":   "FEDERATION_OFFICER15", "BOD_POSITION_ID": 30},

]

const staticUnitDirectorList = [
{"BOD_DESIGNATION":   "Unit 1 Director", "UNIT_ID": 4},
{"BOD_DESIGNATION":   "Unit 2 Director", "UNIT_ID": 5},
{"BOD_DESIGNATION":   "Unit 3 Director", "UNIT_ID": 6},
{"BOD_DESIGNATION":   "Unit 4 Director", "UNIT_ID": 7},
{"BOD_DESIGNATION":   "Unit 5 Director", "UNIT_ID": 8},
{"BOD_DESIGNATION":   "Unit 6 Director", "UNIT_ID": 9},
{"BOD_DESIGNATION":   "Unit 7 Director", "UNIT_ID": 10},
{"BOD_DESIGNATION":   "Unit 8 Director", "UNIT_ID": 11},
{"BOD_DESIGNATION":   "Unit 9 Director", "UNIT_ID": 12},
{"BOD_DESIGNATION":   "Unit 10 Director", "UNIT_ID": 13},
{"BOD_DESIGNATION":   "Unit 11 Director", "UNIT_ID": 14},
{"BOD_DESIGNATION":   "Unit 12 Director", "UNIT_ID": 15},
{"BOD_DESIGNATION":   "Unit 13 Director", "UNIT_ID": 16},
{"BOD_DESIGNATION":   "Unit 14 Director", "UNIT_ID": 17},


] 








const FedCouncilList = ({navigation, route}) => {
  const myRef = useRef(false);


  let FED_ID = route.params.FED_ID;
  let item = route.params.item;

  const shouldFedCouncilListUpdate = useSelector(
    state => state.user.shouldFedCouncilListUpdate,
  );
  const redux = useSelector(state => state.user);
  const redux_centralCommittee1 = useSelector(
    state => state.user.centralCommittee1,
  );

  const [BOD, setBOD] = useState(false);

  const [directorArray, setDirectorArray] = useState([]);
  const [vpArray, setVpArray] = useState([]);
  const [loader, setLoader] = useState(false);

  // const [centralCommitte1, setCentralCommitte1] = useState({
  //   NAME: '', MOBILE_NUMBER: '', FEDERATION_NAME: '', UNIT_NAME: '', GROUP_NAME: ''
  // });
  const [ selectedBOD, setSelectedBOD] = useState([]);

  useEffect(() => {
    getData();

    let myArray = [];
    let IDArray = [];
    redux.centralCommittee1 ? myArray.push({"BOD_DESIGNATION": "CENTRAL_COMMITTEE1", "BOD_POSITION": 34, "ID":   redux.centralCommittee1}): null;
redux.centralCommittee2 ? myArray.push({"BOD_DESIGNATION": "CENTRAL_COMMITTEE2", "BOD_POSITION": 35, "ID":   redux.centralCommittee2}) : null;
redux.centralCommittee3 ? myArray.push({"BOD_DESIGNATION": "CENTRAL_COMMITTEE3", "BOD_POSITION": 36, "ID":   redux.centralCommittee3}) : null;
    redux.specialCommittee1 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_COMMITTEE1", "BOD_POSITION": 34, "ID":   redux.specialCommittee1}): null;
redux.specialCommittee2 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_COMMITTEE2", "BOD_POSITION": 35, "ID":   redux.specialCommittee2}) : null;
redux.specialCommittee3 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_COMMITTEE3", "BOD_POSITION": 36, "ID":   redux.specialCommittee3}) : null;
redux.president ? myArray.push({"BOD_DESIGNATION": "PRESIDENT", "BOD_POSITION": 35, "ID":   redux.president}) : null;
redux.ipp ? myArray.push({"BOD_DESIGNATION": "IPP", "BOD_POSITION": 36, "ID":   redux.ipp}) : null;


redux.vicePresident1 ? myArray.push({"BOD_DESIGNATION": "VP1", "BOD_POSITION": 3, "ID":   redux.vicePresident1}): null;
redux.vicePresident2 ? myArray.push({"BOD_DESIGNATION": "VP2", "BOD_POSITION": 4, "ID":   redux.vicePresident2}) : null;
redux.vicePresident3 ? myArray.push({"BOD_DESIGNATION": "VP3", "BOD_POSITION": 5, "ID":   redux.vicePresident3}) : null;
redux.secretory ? myArray.push({"BOD_DESIGNATION": "SECRETORY", "BOD_POSITION": 6, "ID":   redux.secretory}) : null;
redux.co_secretory ? myArray.push({"BOD_DESIGNATION": "CO_SECRETORY", "BOD_POSITION": 7, "ID":   redux.co_secretory}) : null;
redux.treasurer ? myArray.push({"BOD_DESIGNATION": "TREASURER", "BOD_POSITION": 8, "ID":   redux.treasurer}) : null;
redux.co_ordinator ? myArray.push({"BOD_DESIGNATION": "CO_ORDINATOR", "BOD_POSITION": 11, "ID":   redux.co_ordinator}) : null;
redux.pro1 ? myArray.push({"BOD_DESIGNATION": "PRO1", "BOD_POSITION": 9, "ID":   redux.pro1}) : null;
redux.pro2 ? myArray.push({"BOD_DESIGNATION": "PRO2", "BOD_POSITION": 10, "ID":   redux.pro2}) : null;
redux.specialOfficer1 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_OFFICER1", "BOD_POSITION": 12, "ID":   redux.specialOfficer1}) : null;
redux.specialOfficer2 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_OFFICER2", "BOD_POSITION": 13, "ID":   redux.specialOfficer2}) : null;
redux.specialOfficer3 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_OFFICER3", "BOD_POSITION": 14, "ID":   redux.specialOfficer3}) : null;
redux.specialOfficer4 ? myArray.push({"BOD_DESIGNATION": "SPECIAL_OFFICER4", "BOD_POSITION": 15, "ID":   redux.specialOfficer4}) : null;





    redux.federationOfficer1 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER1", "BOD_POSITION": 16, "ID":   redux.federationOfficer1}): null;
redux.federationOfficer2 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER2", "BOD_POSITION": 17, "ID":   redux.federationOfficer2}) : null;
redux.federationOfficer3 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER3", "BOD_POSITION": 18, "ID":   redux.federationOfficer3}) : null;
redux.federationOfficer4 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER4", "BOD_POSITION": 19, "ID":   redux.federationOfficer4}) : null;
redux.federationOfficer5 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER5", "BOD_POSITION": 20, "ID":   redux.federationOfficer5}) : null;
redux.federationOfficer6 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER6", "BOD_POSITION": 21, "ID":   redux.federationOfficer6}) : null;
redux.federationOfficer7 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER7", "BOD_POSITION": 22, "ID":   redux.federationOfficer7}) : null;
redux.federationOfficer8 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER8", "BOD_POSITION": 23, "ID":   redux.federationOfficer8}) : null;
redux.federationOfficer9 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER9", "BOD_POSITION": 24, "ID":   redux.federationOfficer9}) : null;
redux.federationOfficer10 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER10", "BOD_POSITION": 25, "ID":   redux.federationOfficer10}) : null;
redux.federationOfficer11 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER11", "BOD_POSITION": 26, "ID":   redux.federationOfficer11}) : null;
redux.federationOfficer12 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER12", "BOD_POSITION": 27, "ID":   redux.federationOfficer12}) : null;
redux.federationOfficer13 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER13", "BOD_POSITION": 28, "ID":   redux.federationOfficer13}) : null;
redux.federationOfficer14 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER14", "BOD_POSITION": 29, "ID":   redux.federationOfficer14}) : null;
redux.federationOfficer15 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER15", "BOD_POSITION": 30, "ID":   redux.federationOfficer15}) : null;
    myArray.forEach((item) => {
      IDArray.push(item.ID); 
    });

    let IDStr = IDArray.join();

    console.log("myResult::::::::",IDStr);

    getSelectedBOD(IDStr, myArray);
  }, [
    shouldFedCouncilListUpdate,
    redux.centralCommittee1,
    redux.centralCommittee2,
    redux.centralCommittee3,
    redux.ipp,
    redux.president,
    redux.vicePresident1,
    redux.vicePresident2,
    redux.vicePresident3,

    redux.secretory,
    redux.co_secretory,
    redux.treasurer,
    redux.pro1,
    redux.pro2,
    redux.co_ordinator,
    redux.specialOfficer1,
    redux.specialOfficer2,
    redux.specialOfficer3,
    redux.specialOfficer4,

    redux.federationOfficer1,
    redux.federationOfficer2,
    redux.federationOfficer3,
    redux.federationOfficer4,
    redux.federationOfficer5,
    redux.federationOfficer6,
    redux.federationOfficer7,
    redux.federationOfficer8,
    redux.federationOfficer9,
    redux.federationOfficer10,
    redux.federationOfficer11,
    redux.federationOfficer12,
    redux.federationOfficer13,
    redux.federationOfficer14,
    redux.federationOfficer15,
  ]);

  const getSelectedBOD = async (id, myArray) => {

    let body = {filter: ` AND ID IN(${id})`}
    let res = await apiCallPost('api/member/get',body)
    console.log("bodyyyyyyyyyyyyyy",body);
    console.log('ressssssss of selected',res);
    if(res.code == 200){
      res.data.forEach((item) => {
        // item.ID == 
        myArray.forEach((myItem) => {
          if (item.ID == myItem.ID){
            item["BOD_POSITION_ID"] = myItem.BOD_POSITION;
            item["BOD_DESIGNATION"] = myItem.BOD_DESIGNATION;
          }
        })
      })
      setSelectedBOD(res.data);

    }else {
      alert('some thing went wrong'+res.message);
    }
  }



const getIdOfArray = (str) => {
  for(let i = 0 ; i<selectedBOD.length ; i++){
    if(selectedBOD[i].BOD_DESIGNATION == str ){
      alert
      return i;
    }
  }

  return -1;
}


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
            console.log('SPECIAL_COMMITTEE2', res);
            console.log('SPECIAL_COMMITTEE2 bodyyyyyyy', body);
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
      console.error('gegetBODMemberDatatBOD in FedCouncilList.js', error);
    } finally {
      setLoader(false);
    }
  };

  const getData = async () => {
    console.log("\n\ngetData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");
    console.log("getData fired");

    new Promise(async (resolve, reject) => {
      let directorArray = [];
      let vpArray = [];

      let body = {
        filter: ` AND FEDERATION_ID=${FED_ID}`,
      };

      let res = await apiCallPost('api/unit/get', body);
      console.log('ress of unit',res);
      console.log('ress of unit body',body);
      if (res.code === 200) {
        res.data.forEach((item, index) => {
          item.DIRECTOR ? directorArray.push(item.DIRECTOR) : null;
          item.VP ? vpArray.push(item.VP) : null;
        });

        console.log('direc',directorArray);
        console.log('direc',directorArray);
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
          console.log('unit bod get dbodydbody member',dbody);
          // console.log('unit bod get member',dres);
          if (dres.code === 200) {
            setDirectorArray(dres.data);
          }
        }
      })
      .catch(err => {
        console.log('promise err', err);
      });
  };

  // console.log('directorArraydirectorArray',directorArray);

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title="Add Federation Members"
        onBack={() => {
          navigation.goBack();
        }}
      />

      {loader && <FullScreenLoader />}

      <ScrollView contentContainerStyle={{padding: 10}}>



        {/* FEDERATION_OFFICER 1 */}


        {staticFedOfficerList.map((item,index) => (
        <View style={styles.tileContainer} key={`${index}_key`} >
        <Text style={styles.topRightText}>{item.BOD_DESIGNATION}</Text>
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
              { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  }
            </Text>
            <Text style={{fontFamily: 'Poppins-Light', fontSize: 10}}>
              { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER }
            </Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 11}}>
                { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].FEDERATION_NAME  }
            </Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>

    { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].UNIT_NAME  }
            </Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 13}}>

    { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].GROUP_NAME  }
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AddMemberInCouncil', {
              BOD_POSITION_ID: item.BOD_POSITION_ID,
              UNIT_ID: selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].UNIT_ID,
              FED_ID,
              TYPE: 'FED_HIGHER_AUTH',
              BOD_TYPE: item.BOD_DESIGNATION,
            })
          }
          style={styles.manageBtnStyle}>
          <Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text>
        </TouchableOpacity>
      </View>
        ))}




        {directorArray.map((item,index) => (
                  <View style={styles.tileContainer} key={`${index}_key`} >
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
                        {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  } */}
                      </Text>
                      <Text style={{fontFamily: 'Poppins-Light', fontSize: 10}}>
                        {item.MOBILE_NUMBER}
                        {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
                      </Text>
          
                      <Text style={{fontFamily: 'Poppins-Regular', fontSize: 11}}>
                        {item.FEDERATION_NAME}
                          { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].FEDERATION_NAME  }
                      </Text>
          
                      <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
          {item.UNIT_NAME}
              {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].UNIT_NAME  } */}
                      </Text>
          
                      <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 13}}>
          {item.GROUP_NAME}
              {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].GROUP_NAME  } */}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('AddMemberInCouncil', {
                        BOD_POSITION_ID: 1,
                        UNIT_ID: item.UNIT_ID,
                        FED_ID,
                        TYPE: 'UNIT_DIRECTOR_AUTH',
                        BOD_TYPE: "UNIT_DIRECTOR",
                      })
                    }
                    style={styles.manageBtnStyle}>
                    <Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text>
                  </TouchableOpacity>
                </View>
        ))}




      </ScrollView>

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
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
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
  imageStyle: {height: 90, width: 90, borderRadius: 45, marginRight: 10},
  viewBODBtnStyle: {
    height: 48,
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
