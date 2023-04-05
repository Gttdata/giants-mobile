import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Header2 from '../../../../components/Header2';
import {apiCallPost, apiCallPut} from '../../../../services/Services';
import AddMember from './AddMember';
import {Dropdown} from 'react-native-element-dropdown';
import moment from 'moment';
import PlusBtn from '../../../../components/PlusBtn';
import {BORDER_RADIUS, PRIMARY_COLOR} from '../../../../constants/Constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {toast} from '../../../../global/GlobalFunctions';
import { useDispatch } from 'react-redux';
import { fetchGroupArray, fetchGroupBODData } from '../../../../redux/features/group/group_BOD_data';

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

const AddMemberInGroupBOD = ({navigation, route}) => {
  const GROUP_ID = route.params.GROUP_ID;
  const UNIT_ID = route.params.UNIT_ID;

  const dispatch = useDispatch();

  const [memberList, setMemberList] = useState([]);
  const [addMember, setAddMember] = useState(false);

  const [screenLoader, setScreenLoader] = useState(false);

  const [loggedInUserDetails, setLoggedInUserDetails] = useState({}); 

  console.log('\n\n\n\nrotueee', route);
  console.log('memeberList', memberList);

  useEffect(() => {
    getUserDetails();
    getGroupBod();
  }, []);

  console.log('loggedInUserDetails', loggedInUserDetails);
  console.log(
    'loggedInUserDetails.UNIT_ID == UNIT_ID:::::::::::::::::',
    loggedInUserDetails.UNIT_ID == UNIT_ID,
  );
  console.log('UNIT_ID', UNIT_ID);

  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('COOKIE');
    // console.log("\n\n\n\n\n\nresssss",res);
    // console.log("resssss",res);
    // console.log("resssss",res);

    if (res) {
      let details = await JSON.parse(res);
      console.log('\n\n\n\nCOOKIE details', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      console.log('details cookie', details);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);
  };

  const getGroupBod = async () => {
    try {
      if (screenLoader == false) {
        setScreenLoader(true);
      }
      // const {UNIT_ID} = route.params;
      let res = await apiCallPost('api/groupBOD/get', {
        filter: ` AND BOD_POSITION_ID=${route.params.BOD_POSITION_ID} AND GROUP_ID=${route.params.GROUP_ID}`,
        sortKey: 'id',
        sortValue: 'desc',
      });

      console.log('addmember in group bod', res);
      res.code === 200 ? setMemberList(res.data) : null;
    } catch (error) {
      console.error('getUnitBod method error', error);
    } finally {
      setScreenLoader(false);
    }
  };

  const leftSideCallback = async (dropdownItemID, item) => {
    try {
      console.log('leftSideCallback');
      console.log('dropdown id:::::', dropdownItemID);
      console.log('item:::::', item);
      // return;

      let body = {
        ACTIVE_STATUS: item.ACTIVE_STATUS,
        ADDRESS1: item.ADDRESS1,
        ADDRESS2: item.ADDRESS2,
        APPLICATION_DATE: item.APPLICATION_DATE,
        APPLIED_BY_ID: item.APPLIED_BY_ID,
        APPROVER_ID: item.APPROVER_ID,
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        BIODATA_URL: item.BIODATA_URL,
        BOD_POSITION_ID: item.BOD_POSITION_ID,
        CITY: item.CITY,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        END_DATE: item.END_DATE,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        ID: item.ID,
        MEMBER_ID: item.MEMBER_ID,
        MEMBER_NAME: item.MEMBER_NAME,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        PINCODE: item.PINCODE,
        PROFILE_IMAGE: item.PROFILE_IMAGE,
        READ_ONLY: item.READ_ONLY,
        REMARK: item.REMARK,
        // ROLE_NAME: 'PRESIDENT Testing',
        SPONSERED_GROUP_NAME: item.SPONSERED_GROUP_NAME,
        START_DATE: item.START_DATE,
        STATUS: dropdownItemID,
      };

      let res = await apiCallPut('api/groupBOD/update', body);

      console.log('update left call res', res);

      if (res.code == 200) {
        getGroupBod();
        toast('Status Updated Successfully', body);
      } else {
        toast(res.message);
      }
    } catch (error) {
      console.error('leftSideCallback', error);
    }
  };

  console.log('upser id',global.userID);

  const rightSideCallback = async (dropdownItemID, item) => {
    try {
      console.log('rightSideCallback');
      console.log('dropdown id:::::', dropdownItemID);
      console.log('item:::::', item);

      let body = {
        ACTIVE_STATUS: dropdownItemID,
        ADDRESS1: item.ADDRESS1,
        ADDRESS2: item.ADDRESS2,
        APPLICATION_DATE: item.APPLICATION_DATE,
        APPLIED_BY_ID: item.APPLIED_BY_ID,
        APPROVER_ID: item.APPROVER_ID,
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        BIODATA_URL: item.BIODATA_URL,
        BOD_POSITION_ID: item.BOD_POSITION_ID,
        CITY: item.CITY,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        END_DATE: item.END_DATE,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        ID: item.ID,
        MEMBER_ID: item.MEMBER_ID,
        MEMBER_NAME: item.MEMBER_NAME,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        PINCODE: item.PINCODE,
        PROFILE_IMAGE: item.PROFILE_IMAGE,
        READ_ONLY: item.READ_ONLY,
        REMARK: item.REMARK,
        // ROLE_NAME: 'PRESIDENT Testing',
        SPONSERED_GROUP_NAME: item.SPONSERED_GROUP_NAME,
        START_DATE: item.START_DATE,
        STATUS: item.STATUS,
      };



      console.log('bdoy',body);

      let res = await apiCallPut('api/groupBOD/update',body);

      if(res.code == 200){
        getGroupBod();

        let body ={filter: ` AND ID=${GROUP_ID}`}
        let groupRes = await apiCallPost('api/group/get',body);

        if(groupRes.code != 200) return;

        let param = {};
        let tempAr = [];
        if(groupRes.data[0].PRESIDENT){
          tempAr.push(groupRes.data[0].PRESIDENT);
          param['PRESIDENT'] = groupRes.data[0].PRESIDENT;
        }
        if(groupRes.data[0].TREASURER){
          tempAr.push(groupRes.data[0].TREASURER);
          param['TREASURER'] = groupRes.data[0].TREASURER;
        }
        if(groupRes.data[0].VPE){
          tempAr.push(groupRes.data[0].VPE);
          param['VPE'] = groupRes.data[0].VPE;
        }
        if(groupRes.data[0].VPI){
          tempAr.push(groupRes.data[0].VPI);
          param['VPI'] = groupRes.data[0].VPI;
        }
        if(groupRes.data[0].SECRETORY){
          tempAr.push(groupRes.data[0].SECRETORY);
          param['SECRETORY'] = groupRes.data[0].SECRETORY;
        }
        if(groupRes.data[0].DIRECTOR1){
          tempAr.push(groupRes.data[0].DIRECTOR1);
          param['DIRECTOR1'] = groupRes.data[0].DIRECTOR1;
        }
        if(groupRes.data[0].DIRECTOR2){
          tempAr.push(groupRes.data[0].DIRECTOR2);
          param['DIRECTOR2'] = groupRes.data[0].DIRECTOR2;
        }
        if(groupRes.data[0].DIRECTOR3){
          tempAr.push(groupRes.data[0].DIRECTOR3);
          param['DIRECTOR3'] = groupRes.data[0].DIRECTOR3;
        }
        if(groupRes.data[0].DIRECTOR4){
          tempAr.push(groupRes.data[0].DIRECTOR4);
          param['DIRECTOR4'] = groupRes.data[0].DIRECTOR4;
        }
        if(groupRes.data[0].DIRECTOR5){
          tempAr.push(groupRes.data[0].DIRECTOR5);
          param['DIRECTOR5'] = groupRes.data[0].DIRECTOR5;
        }
        param['groupBODID'] = tempAr;
        param['GROUP_ID'] = item.ID;
        param['UNIT_ID'] = item.UNIT_ID;

        dispatch(fetchGroupBODData(param));
        // dispatch(fetchGroupArray());
        toast('Status Updated Successfully');

      }


    } catch (error) {
      console.error('rightSideCallback', error);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title={`Group Member for ${route.params.designation}`}
        onBack={() => {
          navigation.goBack();
        }}
      />
      {/* <Text>AddMemberInGroupBOD</Text> */}

      {screenLoader ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="small" color={PRIMARY_COLOR} />
        </View>
      ) : (
        <View style={{padding: 10}}>
          <FlatList
            data={memberList}
            ItemSeparatorComponent={() => <View style={{height: 20}} />}
            contentContainerStyle={{padding: 10, paddingBottom: 20}}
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
                        // disable={item.STATUS == 'P' ? false : true}
                        disable={
                          item.STATUS == 'P' &&
                          loggedInUserDetails.UNIT_ID == UNIT_ID
                            ? false
                            : true
                        }
                        // disable={() => {
                        //   if ((item.STATUS == "P") && (loggedInUserDetails.UNIT_ID == UNIT_ID))
                        //   return false;
                        //   else
                        //   return true;
                        // }}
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
                          // console.log('BOD_TYPE',BOD_TYPE);
                          console.log('dropdownItem', dropdownItem.ID);
                          leftSideCallback(dropdownItem.ID, item);

                          // updateUnitBODCall(dropdownItem.ID, item, 'left');
                          // if(BOD_TYPE == 'VP'){
                          //     console.log('condition satisfied');
                          //     updateUnitBODCall(dropdownItem.ID, item, 'left');
                          // }
                        }}
                      />

                      <Dropdown
                        style={[
                          styles.dropdown,
                          item.STATUS == 'R' ? {opacity: 0.3} : {opacity: 1},
                        ]}
                        // disable={item.STATUS == 'R' ? true : false}
                        disable={false}
                        // disable={ ((item.STATUS == "A") && (loggedInUserDetails.UNIT_ID == UNIT_ID)) ? false : true }
                        // disable={() => {
                        //   if ((item.STATUS == "A") && (loggedInUserDetails.UNIT_ID == UNIT_ID))
                        //   return false;
                        //   else
                        //    return true;
                        // }}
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

                          // console.log('BOD_TYPE', BOD_TYPE);
                          rightSideCallback(dropdownItem.ID, item);

                          // updateUnitBODCall(dropdownItem.ID, item, 'right');
                          //   if(BOD_TYPE == 'VP'){
                          //       console.log('condition satisfied');
                          //       updateUnitBODCall(dropdownItem.ID, item, 'right');
                          //   }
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
          GROUP_ID={route.params.GROUP_ID}
          getGroupBod={getGroupBod}
          BOD_POSITION_ID={route.params.BOD_POSITION_ID}
          //   FED_ID={FED_ID}
          // UNIT_ID={UNIT_ID}
          // getUnitBod={getUnitBod}
          // BOD_POSITION_ID={BOD_POSITION_ID}
          // BOD_TYPE={BOD_TYPE}
          //   getUnitBOD={getUnitBOD}
        />
      )}
      <PlusBtn
        onPress={() => {
          setAddMember(true);
        }}
      />
    </View>
  );
};

export default AddMemberInGroupBOD;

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
