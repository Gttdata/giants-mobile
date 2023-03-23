import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {apiCallPost, apiCallPut} from '../../../../services/Services';
import PlusBtn from '../../../../components/PlusBtn';
import {ActivityIndicator} from 'react-native';
import {BORDER_RADIUS, PRIMARY_COLOR} from '../../../../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import {FlatList} from 'react-native';
import moment from 'moment';
import { toast } from '../../../../global/GlobalFunctions';
import AddMember from './AddMember';
import { useDispatch } from 'react-redux';
import { fetchUnitArray, fetchUnitBODData } from '../../../../redux/features/unit/unit_BOD_data';
import Header2 from '../../../../components/Header2';

const dropdownData2 = [
  {NAME: 'NA', ID: 'N'},
  {NAME: 'Upcoming', ID: 'U'},
  {NAME: 'Active', ID: 'A'},
  {NAME: 'Expired', ID: 'E'},
  {NAME: 'Retired', ID: 'R'},
];
const dropdownData1 = [
  {NAME: 'Pending', ID: 'P'},
  {NAME: 'Rejected', ID: 'R'},
  {NAME: 'Approve', ID: 'A'},
];

const AddMemberInUnitBOD = ({route, navigation}) => {
  // let routeInfo = route.params;
  console.log('rounteInfo', route.params);

  const dispatch = useDispatch();

  const BOD_TYPE = route.params.BOD_TYPE;
  const BOD_POSITION_ID = route.params.BOD_POSITION_ID;
  const UNIT_ID = route.params.UNIT_ID;
  console.log('\n\n\n\nUNIT_ID',UNIT_ID);
  console.log('BOD_TYPE',BOD_TYPE);

  const [memberList, setMemberList] = useState([]);
  const [addMember, setAddMember] = useState(false);

  const [screenLoader, setScreenLoader] = useState(false);

  useEffect(() => {
    getUnitBod();
  }, []);

  const getUnitBod = async () => {
    try {
      if(screenLoader == false){
        setScreenLoader(true);
      }
          // const {UNIT_ID} = route.params;
    let res = await apiCallPost('api/unitBOD/get', {
      filter: ` AND BOD_POSITION_ID=${BOD_POSITION_ID} AND UNIT_ID=${UNIT_ID}`,
      sortKey: 'id',
      sortValue: 'desc',
    });

    console.log('addmember in unit bod', res);
    res.code === 200 ? setMemberList(res.data) : null;
    } catch (error) {
      console.error('getUnitBod method error',error);
    } finally {
      setScreenLoader(false);
    }


  };

  const updateUnitBODCall = async (dropdownItem_ID, item, witchDropdown) => {

    setScreenLoader(true);
    console.log('updateUnitBODCall gets called');
    console.log('updateUnitBODCall gets called',BOD_TYPE);
    console.log('updateUnitBODCall gets called',route.params);
    try {
        let ROLE_NAME = ''
    if(BOD_TYPE == 'VP'){
        ROLE_NAME = 'VICE PRECIDENT' + ' ' + item.UNIT_NAME;
    }
    if(BOD_TYPE == 'OFFICER 1'){
        ROLE_NAME = 'OFFICER 1' + ' ' + item.UNIT_NAME;
    }
    if(BOD_TYPE == 'OFFICER 2'){
        ROLE_NAME = 'OFFICER 2' + ' ' + item.UNIT_NAME;
    }
    if(BOD_TYPE == 'DIRECTOR'){
        ROLE_NAME = 'DIRECTOR' + ' ' + item.UNIT_NAME;
    }

    let body = {
      ACTIVE_STATUS: witchDropdown == 'right' ? dropdownItem_ID : 'N',
      APPLICATION_DATE: item.APPLICATION_DATE,
      APPLIED_BY_ID: item.APPLIED_BY_ID,
      APPROVER_ID: item.APPROVER_ID,
      ARCHIVE_FLAG: item.ARCHIVE_FLAG,
      BOD_POSITION_ID: BOD_POSITION_ID,
      CLIENT_ID: 1,
      CREATED_MODIFIED_DATE: moment(new Date()).format('YYYY-MM-DD HH:mm:SS'),
      END_DATE: item.END_DATE,
      ID: item.ID,
      MEMBER_ID: item.MEMBER_ID,
      MEMBER_NAME: item.MEMBER_NAME,
      MOBILE_NUMBER: item.MOBILE_NUMBER,
      READ_ONLY: item.READ_ONLY,
      REMARK: item.REMARK,
      ROLE_NAME: ROLE_NAME,
      START_DATE: item.START_DATE,
      STATUS: witchDropdown == 'left' ? dropdownItem_ID : item.STATUS,
      UNIT_ID: item.UNIT_ID,
      UNIT_NAME: item.UNIT_NAME,
    };

    console.log('update object checking officer 2',body);
    // return;
    let res = await apiCallPut('api/unitBOD/update', body);

    console.log('update method res   ',res);
    if(res.code === 200){
      try {
        toast("Updated Successfully");
        getUnitBod();
        if(witchDropdown == 'left') return
        let unitRes = await apiCallPost('api/unit/get',{
          filter: ` AND ID=${UNIT_ID}`
        });

        if(unitRes.code != 200) return
        console.log('first check');
        let param = {};
        let tempAr = [];
        console.log('check 1.0', unitRes.data[0]['DIRECTOR']);
        if(unitRes.data[0]['DIRECTOR']) {
          console.log('check 1.1',unitRes.data[0]['DIRECTOR']);
          tempAr.push(unitRes.data[0]['DIRECTOR']);
          param['DIRECTOR'] = unitRes.data[0]['DIRECTOR'];
          console.log('check 1.2',tempAr);
        }
        if(unitRes.data[0]['OFFICER1']) {
          tempAr.push(unitRes.data[0]['OFFICER1']);
          param['OFFICER1'] = unitRes.data[0]['OFFICER1'];
        }
        if(unitRes.data[0]['OFFICER2']) {
          tempAr.push(unitRes.data[0]['OFFICER2']);
          param['OFFICER2'] = unitRes.data[0]['OFFICER2'];
        }
        if(unitRes.data[0]['VP']) {
          tempAr.push(unitRes.data[0]['VP']);
          param['VP'] = unitRes.data[0]['VP'];
        }
        console.log('second check');

        // let argument1 = tempAr.join();
        param['unitBODID'] = tempAr;
        console.log('third check');
        console.log('\n\n\n\nfinal object check',param);
        // return
        // dispatch(fetchUnitBODData({ unitBODID: tempAr , disignation : tempAr2 }));
        dispatch(fetchUnitBODData(param));
        // dispatch(fetchUnitArray());
      } catch (error) {
        console.error('unit get and async fetch error', error);
      }

    }
    } catch (error) {
        console.error('update method error',error);
    } finally {
      setScreenLoader(false);
    }
    

  };
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2 title={`Unit Member for ${BOD_TYPE}`} onBack={() => {navigation.goBack()}}/>
      {/* <Text>{routeInfo}</Text> */}

      {screenLoader ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="small" color={PRIMARY_COLOR} />
        </View>
      ) : (
        <View style={{padding: 10}}>
          <FlatList
            data={memberList}
            ItemSeparatorComponent={() => <View style={{height: 20}} />}
            contentContainerStyle={{padding: 10}}
            renderItem={({item, index}) => {
              return (
                <View>
                  <View style={styles.viewContainer}>
                    <Text
                      style={{
                        fontFamily: 'Poppins-SemiBold',
                        fontSize: 14,
                        textAlign: 'center',
                      }}>
                      {item.MEMBER_NAME}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text style={styles.dateStyle}>
                        {moment(item.APPLICATION_DATE).format('DD/MMM/YYYY')}
                      </Text>
                      <Text style={styles.dateStyle}>
                        {moment(item.END_DATE).format('DD/MMM/YYYY')}
                      </Text>
                    </View>

                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Dropdown
                        style={[
                          styles.dropdown,
                          item.STATUS == 'P' ? {opacity: 1} : {opacity: 0.3},
                        ]}
                        disable={item.STATUS == 'P' ? false : true}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={dropdownData1}
                        // search
                        maxHeight={300}
                        labelField="NAME"
                        valueField="ID"
                        placeholder="NA..."
                        searchPlaceholder="Search..."
                        value={item.STATUS}
                        onChange={dropdownItem => {

                            console.log('BOD_TYPE',BOD_TYPE);
                            updateUnitBODCall(dropdownItem.ID, item, 'left');
                            if(BOD_TYPE == 'VP'){
                                console.log('condition satisfied');
                                updateUnitBODCall(dropdownItem.ID, item, 'left');
                            }

                          //    BOD_TYPE == "UNIT_DIRECTOR" ?  updateUnitDirectorBOD(dropdownItem.ID, item, 'left') : updateFedBOD(dropdownItem.ID, item, 'left');
                          // console.log('hello', dropdownItem.ID);
                          // let updatedList = bod.map((elem, index) => {
                          //   if (item.ID == elem.ID) {
                          //     console.log('FOunt it');
                          //     console.log('item.ID', item.ID);
                          //     console.log('elem.ID', elem.ID);
                          //     return {
                          //       ...elem,
                          //       ACTIVE_STATUS: dropdownItem.ID,
                          //     };
                          //   } else {
                          //     return elem;
                          //   }
                          // });
                          // console.log('updatedList', updatedList);
                          // setBOD(updatedList);
                          // _getHashtags(item.ID);
                        }}
                      />

                      <Dropdown
                        style={[
                          styles.dropdown,
                          item.STATUS == 'R' ? {opacity: 0.3} : {opacity: 1},
                        ]}
                        disable={item.STATUS == 'R' ? true : false}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        data={dropdownData2}
                        // search
                        maxHeight={300}
                        labelField="NAME"
                        valueField="ID"
                        placeholder="Select Event Type"
                        searchPlaceholder="Search..."
                        value={item.ACTIVE_STATUS}
                        onChange={async dropdownItem => {
                          console.log('hello', dropdownItem.ID);

                          console.log('BOD_TYPE',BOD_TYPE);
                          updateUnitBODCall(dropdownItem.ID, item, 'right');
                            if(BOD_TYPE == 'VP'){
                                console.log('condition satisfied');
                                updateUnitBODCall(dropdownItem.ID, item, 'right');
                            }

                          // changeStatus(item.ID, dropdown.ID);

                          //   BOD_TYPE == "UNIT_DIRECTOR" ? updateUnitDirectorBOD(dropdownItem.ID, item, 'right') : updateFedBOD(dropdownItem.ID, item, 'right');

                          // _getHashtags(item.ID);
                        }}
                      />
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </View>
      )}

{addMember && (
        <AddMember
          onClose={() => setAddMember(false)}
        //   FED_ID={FED_ID}
          UNIT_ID={UNIT_ID}
          getUnitBod={getUnitBod}
          BOD_POSITION_ID={BOD_POSITION_ID}
          BOD_TYPE={BOD_TYPE}
        //   getUnitBOD={getUnitBOD}
        />
      )}
      <PlusBtn
        onPress={() => setAddMember(true)}
      />
    </View>
  );
};

export default AddMemberInUnitBOD;

const styles = StyleSheet.create({
  dateStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    marginTop: 5,
  },
  viewContainer: {
    flex: 1,
    // borderWidth: 0.7,
    // borderColor: '#000',
    padding: 10,
    borderRadius: BORDER_RADIUS,
    backgroundColor: '#fff',
    shadowColor: '#000',
    elevation: 7,
  },
  dropdown: {
    height: 48,
    width: '40%',
    // flex:1,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    borderWidth: 0.7,
    borderColor: '#D9D9D9',
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  placeholderStyle: {
    fontSize: 14,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});
