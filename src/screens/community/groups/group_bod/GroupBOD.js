import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Header2 from '../../../../components/Header2';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  SECONDARY_COLOR,
} from '../../../../constants/Constants';
import {Image} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {Spacer} from '../../../../components/Spacer';
import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  fetchGroupBODData,
  setDefaultState,
} from '../../../../redux/features/group/group_BOD_data';
import {apiCallPost} from '../../../../services/Services';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CheckModal from './CheckModal';
import {toast} from '../../../../global/GlobalFunctions';

const STATIC_TILE = ({
  item,
  designation,
  navigation,
  GROUP_ID,
  UNIT_ID,
  BOD_POSITION_ID,
}) => {
  return (
    <View
      style={{
        borderWidth: 0.7,
        borderColor: '#a9a9a9',
        backgroundColor: '#fff',
        borderRadius: BORDER_RADIUS,
        padding: 10,
      }}>
      <Text
        style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>
        {designation}
      </Text>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Image
          source={require('../../../../assets/Avataar.jpg')}
          style={{height: 90, width: 90, borderRadius: 45}}
          resizeMode="cover"
        />

        <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>
          {item?.NAME}
        </Text>
        <Text style={{fontFamily: 'Poppins-Light', fontSize: 10}}>
          {item?.MOBILE_NUMBER}
        </Text>

        <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>
          {item?.FEDERATION_NAME}
        </Text>

        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>
          {item?.GROUP_NAME}
        </Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('AddMemberInGroupBOD', {
              designation,
              BOD_POSITION_ID,
              GROUP_ID: GROUP_ID,
              UNIT_ID: UNIT_ID,
            });
          }}
          style={{
            borderRadius: BORDER_RADIUS,
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            paddingHorizontal: 13,
            paddingVertical: 6,
          }}>
          <Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const GroupBOD = ({navigation, route}) => {
  const GROUP_ID = route.params.GROUP_ID;
  const UNIT_ID = route.params.UNIT_ID;
  const FEDERATION_ID = route.params.FEDERATION_ID;
  let GROUP_NAME = route.params.GROUP_NAME;
  const dispatch = useDispatch();

  const status = useSelector(state => state.group.status);
  const groupActualData = useSelector(state => state.group);

  console.log('president', route.params.FEDERATION_ID);
  console.log('president', route.params.FEDERATION_ID);
  console.log('secretory', route.params.FEDERATION_ID);
  console.log('route', route.params.FEDERATION_ID);
  console.log('route', route.params.FEDERATION_ID);

  const [showApprovalButton, setShowApprovalButton] = useState([
    {GROUP_BOD_STATUS: null},
  ]);
  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});
  const [checkModal, setCheckModal] = useState({visible: false, item: null});

  // {groupActualData && console.log('groupActualData',groupActualData.length);}

  useEffect(() => {
    // getBOD();

    console.log('\n\n\n\nhello GroupBOD.js dependency use effect ');
    // console.log('status::::', status);
    if (status == 'idle') {
      console.log(
        '\n\n\n\n\ncalling the fetchGroupBODData in GroupBOD effect hook',
      );
      dispatch(fetchGroupBODData(route.params.param));
    }

    // return () =>  dispatch(setDefaultState());
  }, [status, dispatch]);

  useEffect(() => {
    console.log('single GroupBOD.js dependency use effect called');
    getUserDetails();
    gettingGroupBODStatus();

    return () => {
      console.log('clean up of group BOD function gets called');
      console.log('clean up group BOD function gets called');
      console.log('clean up function gets called');
      console.log('clean up function gets called');
      dispatch(setDefaultState());
    };
  }, []);

  const gettingGroupBODStatus = async () => {
    try {
      let currentMonth = new Date().getMonth() + 1;
      let currentYear = new Date().getFullYear();
      if (currentMonth <= 3) {
        currentYear = currentYear - 1 + 1;
      } else {
        currentYear = currentYear + 1;
      }

      let body = {
        filter: ' AND GROUP_ID=' + GROUP_ID + ' AND YEAR=' + currentYear,
      };
      let res = await apiCallPost('api/groupBODStatus/get', body);
      console.log('res of groupBODStatus', res);
      console.log('res of groupBODStatus', res);
      console.log('res of groupBODStatus', res);
      console.log('res of groupBODStatus', res);

      if (res.code == 200) {
        setShowApprovalButton(res.data);
      }
    } catch (error) {}
  };

  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('COOKIE');
    // console.log("\n\n\n\n\n\nresssss",res);
    // console.log("resssss",res);
    // console.log("resssss",res);

    if (res) {
      let details = await JSON.parse(res);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);
  };
  const sendForApprovalUnitDirectorHandler = async () => {
    console.log('sendForApprovalUnitDirectorHandler');
    let currentMonth = new Date().getMonth() + 1;
    let currentYear = new Date().getFullYear();
    if (currentMonth <= 3) {
      currentYear = currentYear - 1 + 1;
    } else {
      currentYear = currentYear + 1;
    }

    let body = {
      GROUP_ID: GROUP_ID,
      YEAR: currentYear,
    };

    console.log('sendForApprovalUnitDirectorHandler body', body);

    // return;

    let res = await apiCallPost('api/groupBODStatus/checkGroupBOD', body);

    if (res.code == 200) {
      toast(res.message);
      gettingGroupBODStatus();
    } else {
      toast(res.message);
    }
  };

  // const

  const Check = () => {
    try {
    } catch (error) {
      console.error('Check error', error);
    }
  };

  console.log('loggedInUserDetails', loggedInUserDetails);

  return (
    <View style={{flex: 1}}>
      <Header2 title="Add BOD Member" onBack={() => navigation.goBack()} />

      {status == 'loading' ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
        </View>
      ) : (
        <ScrollView style={{flex: 1, padding: 10}}>
          <STATIC_TILE
            item={groupActualData.president}
            designation={'President'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={1}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.vpi}
            designation={'VPI'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={2}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.vpe}
            designation={'VPE'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={3}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.secretory}
            designation={'Secretory'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={4}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.treasurer}
            designation={'Treasurer'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={5}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director1}
            designation={'Director 1'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={6}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director2}
            designation={'Director 2'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={7}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director3}
            designation={'Director 3'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={8}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director4}
            designation={'Director 4'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={9}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director5}
            designation={'Director 5'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={10}
          />
          <Spacer />
          {/* <STATIC_TILE item={groupActualData.director1} designation={"Director 1"} navigation={navigation} BOD_POSITION_ID={6} />
          <Spacer/>
          <STATIC_TILE item={groupActualData.director2} designation={"Director 2"} navigation={navigation} BOD_POSITION_ID={7} />
          <Spacer/>
          <STATIC_TILE item={groupActualData.director3} designation={"Director 3"} navigation={navigation} BOD_POSITION_ID={8} />
          <Spacer/>
          <STATIC_TILE item={groupActualData.director4} designation={"Director 4"} navigation={navigation} BOD_POSITION_ID={9} />
          <Spacer/>
          <STATIC_TILE item={groupActualData.director5} designation={"Director 5"} navigation={navigation} BOD_POSITION_ID={10} /> */}
        </ScrollView>
      )}

      {/* Lower Button */}

      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '#fff',
          padding: 10,
          borderTopColor: BOX_BORDER_COLOR,
          borderTopWidth: 1,
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          flexWrap: 'wrap',
        }}>
        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'P' &&
          loggedInUserDetails.GROUP_ID == GROUP_ID && (
            <Text style={{fontFamily: 'Poppins-Regular', color: 'blue'}}>
              New BOD Finalised
            </Text>
          )}

        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'A' &&
          loggedInUserDetails.GROUP_ID == GROUP_ID && (
            <Text>New BOD Finalised & Approved</Text>
          )}

        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'R' &&
          loggedInUserDetails.GROUP_ID == GROUP_ID && (
            <Text>New BOD Finalised & Rejected </Text>
          )}

        {(showApprovalButton.length == 0 ||
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'R') && (loggedInUserDetails.GROUP_ID == GROUP_ID) && (
          <TouchableOpacity
            onPress={sendForApprovalUnitDirectorHandler}
            style={{
              borderWidth: 1,
              borderColor: SECONDARY_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <Text
              style={{fontFamily: 'Poppins-Regular', color: SECONDARY_COLOR}}>
              {/* Send Email for approval to unit director */}
              Finalise
            </Text>
          </TouchableOpacity>
        )}

        {/* {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'P' &&
          loggedInUserDetails.UNIT_ID > 0 &&
          loggedInUserDetails.UNIT_ID == UNIT_ID && (
            <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>
              Group president sends you, group's new BOD for approval
            </Text>
          )} */}
        {/* check button and above text is corelated */}
        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'P' &&
          loggedInUserDetails.GROUP_ID == GROUP_ID &&
           (
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: SECONDARY_COLOR,
                padding: 10,
                borderRadius: BORDER_RADIUS,
                marginHorizontal: 10,
              }}
              onPress={() => {
                setCheckModal({
                  visible: true,
                  item: {GROUP_ID: GROUP_ID, UNIT_ID: UNIT_ID},
                });
              }}>
              <Text
                style={{fontFamily: 'Poppins-Regular', color: SECONDARY_COLOR}}>
                Approve
              </Text>
            </TouchableOpacity>
          )}

        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'A' &&
          loggedInUserDetails.UNIT_ID > 0 &&
          loggedInUserDetails.UNIT_ID == UNIT_ID && (
            <Text style={{fontFamily: 'Poppins-Regular', color: '#008000'}}>Group's new BOD Finalised</Text>
          )}

        {showApprovalButton.length > 0 &&
          showApprovalButton[0]['GROUP_BOD_STATUS'] == 'R' &&
          loggedInUserDetails.UNIT_ID > 0 &&
          loggedInUserDetails.UNIT_ID == UNIT_ID && (
            <Text style={{fontFamily: 'Poppins-Regular', color: 'red'}}>Group's new BOD Rejected</Text>
          )}
      </View>

      {checkModal.visible && (
        <CheckModal
          item={checkModal.item}
          GROUP_NAME={GROUP_NAME}
          GROUP_ID={GROUP_ID}
          UNIT_ID={UNIT_ID}
          FEDERATION_ID={FEDERATION_ID}
          onClose={() => {
            gettingGroupBODStatus()
            setCheckModal({
              visibl: false,
              item: {GROUP_ID: GROUP_ID, GROUP_NAME: GROUP_NAME},
            });
          }}
        />
      )}
    </View>
  );
};

export default GroupBOD;

const styles = StyleSheet.create({});
