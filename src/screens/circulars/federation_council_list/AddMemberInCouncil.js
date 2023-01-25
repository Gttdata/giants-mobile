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
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember',body);
    console.log('getDropdownMemberDataForAddMember res',res.count);
    console.log('getDropdownMemberDataForAddMember res',res.count);
    console.log('getDropdownMemberDataForAddMember res',res.count);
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
      // console.log('FEDDDDDDDDDres',res);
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
      // console.log('getMEMMEMEMEEM', res);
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
          switch (BOD_TYPE) {
            case 'CENTRAL_COMMITTEE1':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'CENTRAL_COMMITTEE1',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'CENTRAL_COMMITTEE2':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'CENTRAL_COMMITTEE2',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'CENTRAL_COMMITTEE3':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'CENTRAL_COMMITTEE3',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'PRESIDENT':
              dispatch(
                updateFEDUSER({BOD_TYPE: 'PRESIDENT', ID: item.MEMBER_ID}),
              );
              break;
            case 'IPP':
              dispatch(updateFEDUSER({BOD_TYPE: 'IPP', ID: item.MEMBER_ID}));
              break;
            case 'SPECIAL_COMMITTEE1':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'SPECIAL_COMMITTEE1',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'SPECIAL_COMMITTEE2':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'SPECIAL_COMMITTEE2',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'SPECIAL_COMMITTEE3':
              dispatch(
                updateFEDUSER({
                  BOD_TYPE: 'SPECIAL_COMMITTEE3',
                  ID: item.MEMBER_ID,
                }),
              );
              break;
            case 'VP1':
              dispatch(updateFEDUSER({BOD_TYPE: 'VP1', ID: item.MEMBER_ID}));
              break;
            case 'VP2':
              dispatch(updateFEDUSER({BOD_TYPE: 'VP1', ID: item.MEMBER_ID}));
              break;
            case 'VP3':
              dispatch(updateFEDUSER({BOD_TYPE: 'VP1', ID: item.MEMBER_ID}));
              break;
            case 'PRO1':
              dispatch(updateFEDUSER({BOD_TYPE: 'PRO1', ID: item.MEMBER_ID}));
              break;
            case 'PRO2':
              dispatch(updateFEDUSER({BOD_TYPE: 'PRO1', ID: item.MEMBER_ID}));
              break;
            case 'SECRETORY':
              dispatch(updateFEDUSER({BOD_TYPE: 'SECRETORY', ID: item.MEMBER_ID}));
              break;
            case 'CO_SECRETORY':
              dispatch(updateFEDUSER({BOD_TYPE: 'CO_SECRETORY', ID: item.MEMBER_ID}));
              break;
            case 'TREASURER':
              dispatch(updateFEDUSER({BOD_TYPE: 'TREASURER', ID: item.MEMBER_ID}));
              break;
            case 'CO_ORDINATOR':
              dispatch(updateFEDUSER({BOD_TYPE: 'CO_ORDINATOR', ID: item.MEMBER_ID}));
              break;
            case 'SPECIAL_OFFICER1':
                dispatch(
                  updateFEDUSER({
                    BOD_TYPE: 'SPECIAL_OFFICER1',
                    ID: item.MEMBER_ID,
                  }),
                );
                break;
              case 'SPECIAL_OFFICER2':
                dispatch(
                  updateFEDUSER({
                    BOD_TYPE: 'SPECIAL_OFFICER2',
                    ID: item.MEMBER_ID,
                  }),
                );
                break;
              case 'SPECIAL_OFFICER3':
                dispatch(
                  updateFEDUSER({
                    BOD_TYPE: 'SPECIAL_OFFICER3',
                    ID: item.MEMBER_ID,
                  }),
                );
                break;
              case 'SPECIAL_OFFICER4':
                dispatch(
                  updateFEDUSER({
                    BOD_TYPE: 'SPECIAL_OFFICER4',
                    ID: item.MEMBER_ID,
                  }),
                );
                break;
              case 'FEDERATION_OFFICER1':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER1',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER2':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER2',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER3':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER3',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER4':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER4',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER5':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER5',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER6':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER6',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER7':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER7',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER8':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER8',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER9':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER9',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER10':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER10',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER11':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER11',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER12':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER12',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER13':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER13',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER14':dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER14',ID: item.MEMBER_ID,}),);
                break;
              case 'FEDERATION_OFFICER15':
                dispatch(updateFEDUSER({BOD_TYPE: 'FEDERATION_OFFICER15',ID: item.MEMBER_ID,}),);
                break;
            default:
              break;
          }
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
          dispatch(updateFedCouncilList(!shouldFedCouncilListUpdate))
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
