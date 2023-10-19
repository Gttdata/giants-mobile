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
  BASE_URL,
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
import moment from 'moment';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import ImageView from 'react-native-image-viewing';
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../../../color/Color';
import SimpleHeader from '../../../../components/new_components/SimpleHeader';

const STATIC_TILE = ({
  item,
  designation,
  navigation,
  GROUP_ID,
  UNIT_ID,
  BOD_POSITION_ID,
  showImage
}) => {
  console.log('item?.BOD',item?.BOD);
  return (
    <View style={styles.tileContainer} key={`${item?.ID}_key`}>
      <Text style={styles.topRightText}>{designation}</Text>
      <View
        style={{
          justifyContent: 'flex-start',
          flexDirection: 'row',
        }}>
          <TouchableOpacity 
          onPress={() => {
            if(item?.PROFILE_IMAGE && item?.PROFILE_IMAGE.length >= 4){
              console.log('heeeeello');
              console.log(`${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`);
              showImage(`${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`)
            }
          }}
            >
        <Image
          source={ (item?.PROFILE_IMAGE == null)||(item.PROFILE_IMAGE && item.PROFILE_IMAGE.trim() == "" ) ?  require('../../../../assets/Avataar.jpg')
        :
        {uri: `${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`}
        }
          style={styles.imageStyle}
          resizeMode="cover"
        />
        </TouchableOpacity>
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




        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, }}>
        <View style={{ flexDirection: 'row',  }}>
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

        <View style={{ flexDirection: 'row',  }}>
          <MaterialIcons name='cake' style={{marginRight: 10, marginTop: 3}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.DOB ? moment(item?.DOB).format('DD/MMM/YYYY') : null}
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

  const [imageData, setImageData] = useState({visible: false, data: []});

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

  const showImage = (image) => {
    setImageData({ visible: true, data: [{uri: image ? image : ""}]});
  }

  const onRequestClose = () => {
    setImageData({visible: false, data: []})
  }
  // console.log('loggedInUserDetails', loggedInUserDetails);
  console.log('groupActualData.ipp', groupActualData.ipp);

  return (
    <View style={{flex: 1}}>
      {/* <Header2 title="Add BOD Member" onBack={() => navigation.goBack()} /> */}
      <SimpleHeader label="BOD Member" backHandler={() => navigation.goBack()} />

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
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.ipp}
            designation={'IPP'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={1}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.vpi}
            designation={'VPI'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={2}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.vpe}
            designation={'VPE'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={3}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.secretory}
            designation={'Secretory'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={4}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.treasurer}
            designation={'Treasurer'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={5}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director1}
            designation={'Director 1'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={6}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director2}
            designation={'Director 2'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={7}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director3}
            designation={'Director 3'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={8}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director4}
            designation={'Director 4'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={9}
            showImage={showImage}
          />
          <Spacer />
          <STATIC_TILE
            item={groupActualData.director5}
            designation={'Director 5'}
            navigation={navigation}
            GROUP_ID={GROUP_ID}
            UNIT_ID={UNIT_ID}
            BOD_POSITION_ID={10}
            showImage={showImage}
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

            <ImageView
              images={imageData.data}
              imageIndex={0}
              visible={imageData.visible}
              presentationStyle="overFullScreen"
              backgroundColor="#000"
              onRequestClose={onRequestClose}
              // onRequestClose={() => {
              //   setImageData([]);
              //   setImageView(false);
              // }}
            />
    </View>
  );
};

export default GroupBOD;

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
