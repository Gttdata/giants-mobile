import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {apiCallPost, apiCallPut} from '../../../services/Services';
import {useState} from 'react';
import {useEffect} from 'react';
import Header2 from '../../../components/Header2';
import moment from 'moment/moment';
import {Dropdown} from 'react-native-element-dropdown';
import {BORDER_RADIUS, PRIMARY_COLOR} from '../../../constants/Constants';
// import {toast} from '../../global/GlobalFunctions';
import {toast} from '../../../global/GlobalFunctions';
import PlusBtn from '../../../components/PlusBtn';
import AddMember from './AddMember';
import {ActivityIndicator} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  setCentralCommittee1,
  setCentralCommittee2,
  setCentralCommittee3,
  setDPM,
  updateFedCouncilList,
  updateFEDUSER,
} from '../../../redux/features/userDataSlice';
import { fetchFederationArray, fetchFederationBODData, fetchUnitDirectorArray } from '../../../redux/features/federation/federation_BOD_data';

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

const AddMemberInCouncil = ({navigation, route}) => {

  const shouldFedCouncilListUpdate = useSelector(
    state => state.user.shouldFedCouncilListUpdate,
  );


  const dispatch = useDispatch();
  const reduxState = useSelector(
    state => state.user.shouldFedCouncilListUpdate,
  );

  const BOD_TYPE = route.params.BOD_TYPE;

  const UNIT_ID = route.params.UNIT_ID;
  const FED_ID = route.params.FED_ID;
  const BOD_POSITION_ID = route.params.BOD_POSITION_ID;
  const TYPE = route.params.TYPE;

  const [bod, setBOD] = useState([]);
  const [addMember, setAddMember] = useState(false);

  const [screenLoader, setScreenLoader] = useState(false);

  useEffect(() => {
    route.params.BOD_TYPE == "UNIT_DIRECTOR" ? getUnitBOD() : getFedBod();
    getDropdownMemberDataForAddMember();
    // getFedBod();
    // getUnitBOD();
  }, []);

  const getDropdownMemberDataForAddMember = async () => {

    try {


      let filter1 = ` AND ACTIVE_STATUS='A' AND FEDERATION_ID=${FED_ID}`;

      let filter2 = ` AND ACTIVE_STATUS='A' AND UNIT_ID=${UNIT_ID}`;

    let body ={
      filter: BOD_TYPE == "UNIT_DIRECTOR" ?  filter2 : filter1,
      sortKey: "NAME",
      sortValue: "asc",
    }
    let res = await apiCallPost('api/member/get',body);
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember res',res.count);
    console.log('getDropdownMemberDataForAddMember res',res.count);
    if (res.code === 200){
      dispatch(setDPM(res.data));
    }
    } catch (error) {
      console.error('getDropdownMemberDataForAddMember', error);
    }
    
  }

  const getFedBod = async () => {
    try {
      setScreenLoader(true);
      let body = {
        filter: ` AND BOD_POSITION_ID=${BOD_POSITION_ID} AND FEDERATION_ID=${FED_ID}`,
      };
      let res = await apiCallPost('api/federationBOD/get', body);
      console.log('FEDDDDDDDDDres',res);
      if (res.code == 200) {
        setBOD(res.data);
      }
    } catch (error) {
      console.error('in getFedBod method of AddMemberInCouncil page', error);
    } finally {
      setScreenLoader(false);
    }
  };

  console.log('bodddddddddddddddd', bod);  
  const getUnitBOD = async () => {
    try {
      let body = {
        filter: ` AND BOD_POSITION_ID=1 AND UNIT_ID=${UNIT_ID}`,
      };
      let res = await apiCallPost('api/unitBOD/get', body);
      console.log('getUnitBOD', res);
      if (res.code === 200) {
        setBOD(res.data);
      }else {
        console.log("heeeeeeeeeeeee");
      }
    } catch (error) {
      console.error("getUnitBOD",error);
    } 
    
  };

  const updateFedBOD = async (dropdownItem_ID, item, witchDropdown) => {
    try {
      let body = {
        ACTIVE_STATUS:
          witchDropdown == 'right' ? dropdownItem_ID : item.ACTIVE_STATUS,
        APPLICATION_DATE: item.APPLICATION_DATE,
        APPLIED_BY_ID: item.APPLIED_BY_ID,
        APPROVER_ID: item.APPROVER_ID,
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        BOD_POSITION_ID: item.BOD_POSITION_ID,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        END_DATE: item.END_DATE,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        ID: item.ID,
        MEMBER_ID: item.MEMBER_ID,
        MEMBER_NAME: item.MEMBER_NAME,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        READ_ONLY: item.READ_ONLY,
        REMARK: item.REMARK,
        ROLE_NAME: item.ROLE_NAME,
        START_DATE: item.START_DATE,
        STATUS: witchDropdown == 'left' ? dropdownItem_ID : item.STATUS,
        // UNIT_ID: UNIT_ID,
        // UNIT_NAME: item.UNIT_NAME,
      };

      let res = await apiCallPut('api/federationBOD/update', body);
      // console.log('ACTIVE STATUS res', res);
      if (res.code == 200) {
        if (witchDropdown == 'right' && dropdownItem_ID == 'A') {
          toast('Updated Successfully');
          getFedBod();
          if(witchDropdown == 'left') return
          let federationRes = await apiCallPost('api/federation/get',{
          filter: ` AND ID=${FED_ID}`
        });

        if(federationRes.code != 200) return
        console.log('first check');
        let param = {};
        let tempAr = [];
        console.log('check 1.0', federationRes.data[0]['CENTRAL_COMMITTEE1']);
        if(federationRes.data[0]['CENTRAL_COMMITTEE1']) {
          console.log('check 1.1',federationRes.data[0]['CENTRAL_COMMITTEE1']);
          tempAr.push(federationRes.data[0]['CENTRAL_COMMITTEE1']);
          param['CENTRAL_COMMITTEE1'] = federationRes.data[0]['CENTRAL_COMMITTEE1'];
          console.log('check 1.2',tempAr);
        }
        if(federationRes.data[0]['CENTRAL_COMMITTEE2']) {
          tempAr.push(federationRes.data[0]['CENTRAL_COMMITTEE2']);
          param['CENTRAL_COMMITTEE2'] = federationRes.data[0]['CENTRAL_COMMITTEE2'];
        }
        if(federationRes.data[0]['CENTRAL_COMMITTEE3']) {
          tempAr.push(federationRes.data[0]['CENTRAL_COMMITTEE3']);
          param['CENTRAL_COMMITTEE3'] = federationRes.data[0]['CENTRAL_COMMITTEE3'];
        }
        if(federationRes.data[0]['SPECIAL_COMMITTEE1']) {
          tempAr.push(federationRes.data[0]['SPECIAL_COMMITTEE1']);
          param['SPECIAL_COMMITTEE1'] = federationRes.data[0]['SPECIAL_COMMITTEE1'];
        }
        if(federationRes.data[0]['SPECIAL_COMMITTEE2']) {
          tempAr.push(federationRes.data[0]['SPECIAL_COMMITTEE2']);
          param['SPECIAL_COMMITTEE2'] = federationRes.data[0]['SPECIAL_COMMITTEE2'];
        }
        if(federationRes.data[0]['SPECIAL_COMMITTEE3']) {
          tempAr.push(federationRes.data[0]['SPECIAL_COMMITTEE3']);
          param['SPECIAL_COMMITTEE3'] = federationRes.data[0]['SPECIAL_COMMITTEE3'];
        }
        if(federationRes.data[0]['PRESIDENT']) {
          tempAr.push(federationRes.data[0]['PRESIDENT']);
          param['PRESIDENT'] = federationRes.data[0]['PRESIDENT'];
        }
        if(federationRes.data[0]['IPP']) {
          tempAr.push(federationRes.data[0]['IPP']);
          param['IPP'] = federationRes.data[0]['IPP'];
        }
        if(federationRes.data[0]['VP1']) {
          tempAr.push(federationRes.data[0]['VP1']);
          param['VP1'] = federationRes.data[0]['VP1'];
        }
        if(federationRes.data[0]['VP2']) {
          tempAr.push(federationRes.data[0]['VP2']);
          param['VP2'] = federationRes.data[0]['VP2'];
        }
        if(federationRes.data[0]['VP3']) {
          tempAr.push(federationRes.data[0]['VP3']);
          param['VP3'] = federationRes.data[0]['VP3'];
        }
        if(federationRes.data[0]['SECRETORY']) {
          tempAr.push(federationRes.data[0]['SECRETORY']);
          param['SECRETORY'] = federationRes.data[0]['SECRETORY'];
        }
        if(federationRes.data[0]['CO_SECRETORY']) {
          tempAr.push(federationRes.data[0]['CO_SECRETORY']);
          param['CO_SECRETORY'] = federationRes.data[0]['CO_SECRETORY'];
        }
        if(federationRes.data[0]['TREASURER']) {
          tempAr.push(federationRes.data[0]['TREASURER']);
          param['TREASURER'] = federationRes.data[0]['TREASURER'];
        }
        if(federationRes.data[0]['PRO1']) {
          tempAr.push(federationRes.data[0]['PRO1']);
          param['PRO1'] = federationRes.data[0]['PRO1'];
        }
        if(federationRes.data[0]['PRO2']) {
          tempAr.push(federationRes.data[0]['PRO2']);
          param['PRO2'] = federationRes.data[0]['PRO2'];
        }
        if(federationRes.data[0]['CO_ORDINATOR']) {
          tempAr.push(federationRes.data[0]['CO_ORDINATOR']);
          param['CO_ORDINATOR'] = federationRes.data[0]['CO_ORDINATOR'];
        }
        if(federationRes.data[0]['SPECIAL_OFFICER1']) {
          tempAr.push(federationRes.data[0]['SPECIAL_OFFICER1']);
          param['SPECIAL_OFFICER1'] = federationRes.data[0]['SPECIAL_OFFICER1'];
        }
        if(federationRes.data[0]['SPECIAL_OFFICER2']) {
          tempAr.push(federationRes.data[0]['SPECIAL_OFFICER2']);
          param['SPECIAL_OFFICER2'] = federationRes.data[0]['SPECIAL_OFFICER2'];
        }
        if(federationRes.data[0]['SPECIAL_OFFICER3']) {
          tempAr.push(federationRes.data[0]['SPECIAL_OFFICER3']);
          param['SPECIAL_OFFICER3'] = federationRes.data[0]['SPECIAL_OFFICER3'];
        }
        if(federationRes.data[0]['SPECIAL_OFFICER4']) {
          tempAr.push(federationRes.data[0]['SPECIAL_OFFICER4']);
          param['SPECIAL_OFFICER4'] = federationRes.data[0]['SPECIAL_OFFICER4'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER1']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER1']);
          param['FEDERATION_OFFICER1'] = federationRes.data[0]['FEDERATION_OFFICER1'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER2']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER2']);
          param['FEDERATION_OFFICER2'] = federationRes.data[0]['FEDERATION_OFFICER2'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER3']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER3']);
          param['FEDERATION_OFFICER3'] = federationRes.data[0]['FEDERATION_OFFICER3'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER4']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER4']);
          param['FEDERATION_OFFICER4'] = federationRes.data[0]['FEDERATION_OFFICER4'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER5']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER5']);
          param['FEDERATION_OFFICER5'] = federationRes.data[0]['FEDERATION_OFFICER5'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER6']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER6']);
          param['FEDERATION_OFFICER6'] = federationRes.data[0]['FEDERATION_OFFICER6'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER7']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER7']);
          param['FEDERATION_OFFICER7'] = federationRes.data[0]['FEDERATION_OFFICER7'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER8']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER8']);
          param['FEDERATION_OFFICER8'] = federationRes.data[0]['FEDERATION_OFFICER8'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER9']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER9']);
          param['FEDERATION_OFFICER9'] = federationRes.data[0]['FEDERATION_OFFICER9'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER10']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER10']);
          param['FEDERATION_OFFICER10'] = federationRes.data[0]['FEDERATION_OFFICER10'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER11']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER11']);
          param['FEDERATION_OFFICER11'] = federationRes.data[0]['FEDERATION_OFFICER11'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER12']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER12']);
          param['FEDERATION_OFFICER12'] = federationRes.data[0]['FEDERATION_OFFICER12'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER13']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER13']);
          param['FEDERATION_OFFICER13'] = federationRes.data[0]['FEDERATION_OFFICER13'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER14']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER14']);
          param['FEDERATION_OFFICER14'] = federationRes.data[0]['FEDERATION_OFFICER14'];
        }
        if(federationRes.data[0]['FEDERATION_OFFICER15']) {
          tempAr.push(federationRes.data[0]['FEDERATION_OFFICER15']);
          param['FEDERATION_OFFICER15'] = federationRes.data[0]['FEDERATION_OFFICER15'];
        }

        param['federationBODID'] = tempAr;
        param['FEDERATION_ID'] = item.ID;


        dispatch(fetchFederationBODData(param));
        dispatch(fetchFederationArray());


        }

        toast('Updated Successfully');
        getFedBod();

        // getUnitBOD();
      } else {
        toast('Something went worng');
      }
      return;
    } catch (error) {
      console.error('change error', error);
    }
  };

  const updateUnitDirectorBOD = async (dropdownItem_ID, item, witchDropdown) => {
    try {
      let body = {
        ACTIVE_STATUS:
          witchDropdown == 'right' ? dropdownItem_ID : item.ACTIVE_STATUS,
        APPLICATION_DATE: item.APPLICATION_DATE,
        APPLIED_BY_ID: item.APPLIED_BY_ID,
        APPROVER_ID: item.APPROVER_ID,
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        BOD_POSITION_ID: BOD_POSITION_ID,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        END_DATE: item.END_DATE,
        // FEDERATION_ID: item.FEDERATION_ID,
        // FEDERATION_NAME: item.FEDERATION_NAME,
        ID: item.ID,
        MEMBER_ID: item.MEMBER_ID,
        MEMBER_NAME: item.MEMBER_NAME,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        READ_ONLY: item.READ_ONLY,
        REMARK: item.REMARK,
        ROLE_NAME: item.ROLE_NAME,
        START_DATE: item.START_DATE,
        STATUS: witchDropdown == 'left' ? dropdownItem_ID : item.STATUS,
        UNIT_ID: UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
      };

      let res = await apiCallPut('api/unitBOD/update', body);
      // console.log('ACTIVE STATUS res', res);
      if (res.code == 200) {
        if (witchDropdown == 'right' && dropdownItem_ID == 'A') {
          dispatch(fetchUnitDirectorArray(FED_ID));
          // dispatch(updateFedCouncilList(!shouldFedCouncilListUpdate))
        }

        toast('Updated Successfully');
        getUnitBOD();
        // getFedBod();

        // getUnitBOD();
      } else {
        toast('Something went worng');
      }
      return;
    } catch (error) {
      console.error('change error', error);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title="Federation Members for Central Committee"
        onBack={() => {
          navigation.goBack();
        }}
      />

      {screenLoader ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="small" color={PRIMARY_COLOR} />
        </View>
      ) : (
        <View style={{padding: 10}}>
          <FlatList
            data={bod}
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


           BOD_TYPE == "UNIT_DIRECTOR" ?  updateUnitDirectorBOD(dropdownItem.ID, item, 'left') : updateFedBOD(dropdownItem.ID, item, 'left');
                          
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

                          // changeStatus(item.ID, dropdown.ID);

                          BOD_TYPE == "UNIT_DIRECTOR" ? updateUnitDirectorBOD(dropdownItem.ID, item, 'right') : updateFedBOD(dropdownItem.ID, item, 'right');

                         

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
          FED_ID={FED_ID}
          UNIT_ID={UNIT_ID}
          getFedBod={getFedBod}
          BOD_POSITION_ID={BOD_POSITION_ID}
          BOD_TYPE={BOD_TYPE}
          getUnitBOD={getUnitBOD}
        />
      )}
      <PlusBtn onPress={() => setAddMember(true)} />
    </View>
  );
};

export default AddMemberInCouncil;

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
