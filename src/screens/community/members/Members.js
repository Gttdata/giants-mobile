import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Linking,
  RefreshControl
} from 'react-native';
import { withTheme , useTheme } from 'react-native-paper';
import email from 'react-native-email'
import React, {useCallback, useEffect, useRef, useState} from 'react';
// import Header2 from '../../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons'; 
import {apiCallPost, apiCallPut} from '../../../services/Services';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  storagemmkv,
} from '../../../constants/Constants';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import PlusBtn from '../../../components/PlusBtn';
import FullScreenLoader from '../../../components/FullScreenLoader';
import {useSelector} from 'react-redux';
import Fontisto from 'react-native-vector-icons/Fontisto';
import call from 'react-native-phone-call';
import CreateMember from './CreateMember';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';
import PaymentDetails from './PaymentDetails';
import { FlashList } from '@shopify/flash-list';
import { toast } from '../../../global/GlobalFunctions';
import moment from 'moment';
import Header2 from './Header2';
import FilterModal from './FilterModal';
import DropReviveLoadingModal from './DropReviveLoadingModal';

const PAGE_SIZE = 10;

const Members = ({ theme, navigation, route}) => {

  const colors = theme.colors;
  const [loader, setLoader] = useState(false);
  const [member, setMember] = useState([]);
  const [searchText, setSearchText] = useState('');

  const flatRef = useRef(null);
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [createMemberModal, setCreateMemberModal] = useState(false);

  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});

  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [dropStatus, setDropStatus] = useState(false);
  const [activeStatus, setActiveStatus] = useState(true);

  const [paymentDetailsModal, setPaymentDetailsModal] = useState({
    visible: false,
    ID: null,
    NAME: '',
  });

  const [dropReviveModal, setDropReviveModal] = useState({visible: false, title: ""});

  const count = useSelector(state => state.community);

  // useEffect(() => {
  //   getUserDetails();
  //   getMembers();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
      getUserDetails();
      getMembers();
    }, []),
  );

  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('COOKIE');
    // console.log("\n\n\n\n\n\nresssss",res);

    if (res) {
      let details = await JSON.parse(res);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);
  };

  const getMembers = async item => {
    try {
      console.log('chek',item);
      // if (!item?.searchText) {
        setLoader(true);
      // }
      console.log('check 1');
      isLoadingRef.current = true;
      pageIndexRef.current = 1;
      // let filter = " AND STATUS=1 AND ACTIVE_STATUS='A'";
      let filter = " AND STATUS=1 ";
      // let filter = "";

      //if both are selected
      if(( item?.dropStatus == true && item?.activeStatus == true) || (activeStatus && dropStatus) ){
        setActiveStatus(true);
        setDropStatus(true);
        filter = filter + ` AND (ACTIVE_STATUS='A' OR DROPPED_STATUS=1)`;
      }else if(item?.dropStatus == true ){ //if drop is selected
        setDropStatus(true);
        setActiveStatus(false);
        filter = filter + ` AND DROPPED_STATUS=1`
      }else if(item?.activeStatus == true ){ //if active is selected
        setActiveStatus(true);
        setDropStatus(false);
        filter = filter + ` AND ACTIVE_STATUS='A'`
      }else if(dropStatus){ //if active is selected
        // setActiveStatus(true);
        // setDropStatus(false);
        filter = filter + ` AND DROPPED_STATUS=1`
      }else if(activeStatus){ //if active is selected
        // setActiveStatus(true);
        // setDropStatus(false);
        filter = filter + ` AND ACTIVE_STATUS='A'`
      }

      if (route.params?.item?.GROUP_ID && route.params?.fromWhichScreen == 'group') {
        console.log('groups condition satisfied');
        filter = ` AND GROUP_ID=${route.params?.item.GROUP_ID}`;
      }

      if (route.params?.item?.UNIT_ID && route.params?.fromWhichScreen == 'unit') {
        filter = ` AND UNIT_ID=${route.params?.item.UNIT_ID}`;
      }

      if (
        route.params?.item?.FEDERATION_ID &&
        route.params?.fromWhichScreen == 'federation'
      ) {
        filter = ` AND FEDERATION_ID=${route.params?.item.FEDERATION_ID}`;
      }

      console.log('check 2');
      console.log('check 2 item',item);
      let searchFilter = '';
      if (item && item != undefined && item.searchText != undefined && item.searchText && item?.searchText.length >= 2) {
        console.log("in searchText 1");
        searchFilter = ` AND (NAME like '%${item.searchText}%' OR MOBILE_NUMBER like '%${item.searchText}%' OR GENDER like '%${item.searchText}%' OR MARITAL_STATUS like '%${item.searchText}%' OR MEMBERSHIP_DATE like '%${item.searchText}%' OR FEDERATION_NAME like '%${item.searchText}%' OR UNIT_NAME like '%${item.searchText}%' OR GROUP_NAME like '%${item.searchText}%')` + filter ;

        console.log("in searchText 2");
      }
      console.log('check 3');

      let body = {
        filter: item?.searchText ? searchFilter : filter,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'NAME',
        sortValue: 'asc',
      }
      console.log('bodyyyyyyy =>',body);
      // return;
      let res = await apiCallPost('api/member/get', body);
      console.log('body', body);
      // console.log('ressss ', res);
      if(res.code == 200){
        console.log('ressss code', res.count);
        console.log(' resss size', res.data.length);
        setMember(res.data);
        isLoadingRef.current = false;
        // let lastPageNumber = Math.ceil(count.totalMembersCount / PAGE_SIZE);
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
      }

    } catch (error) {
      console.warn('get units error', error);
    } finally {
      setLoader(false);
    }
  };

  const loadMoreMembers = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;
    // let filter = " AND STATUS=1 AND ACTIVE_STATUS='A'";
    let filter = " AND STATUS=1";

    if(activeStatus && dropStatus ){
      // setActiveStatus(true);
      // setDropStatus(true);
      filter = filter + ` AND (ACTIVE_STATUS='A' OR DROPPED_STATUS=1)`;
    }else if(dropStatus){ //if drop is selected
      // setDropStatus(true);
      filter = filter + ` AND DROPPED_STATUS=1`
    }else if(activeStatus){ //if active is selected
      // setActiveStatus(true);
      filter = filter + ` AND ACTIVE_STATUS='A'`
    }

    if (route.params?.item?.GROUP_ID && route.params?.fromWhichScreen == 'group') {
      filter = ` AND GROUP_ID=${route.params?.item.GROUP_ID}`;
    }

    if (route.params?.item?.UNIT_ID && route.params?.fromWhichScreen == 'unit') {
      filter = ` AND UNIT_ID=${route.params?.item.UNIT_ID}`;
    }

    if (
      route.params?.item?.ID &&
      route.params?.fromWhichScreen == 'federation'
    ) {
      filter = ` AND FEDERATION_ID=${route.params?.item.ID}`;
    }

    let searchFilter = '';
    if (searchText != '') {
      searchFilter = ` AND (NAME like '%${searchText}%' OR MOBILE_NUMBER like '%${searchText}%' OR GENDER like '%${searchText}%' OR MARITAL_STATUS like '%${searchText}%' OR MEMBERSHIP_DATE like '%${searchText}%' OR FEDERATION_NAME like '%${searchText}%' OR UNIT_NAME like '%${searchText}%' OR GROUP_NAME like '%${searchText}%')` + filter ;
    }
    let res = await apiCallPost('api/member/get', {
      filter: searchText != '' ? searchFilter : filter,
      pageIndex: pageIndex,
      pageSize: 10,
      sortKey: 'NAME',
      sortValue: 'asc',
    });

    setMember([...member, ...res.data]);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  const myList = () => {
    return footerLoader ? (
      <View
        style={{
          width: '100%',
          marginVertical: 10,
          height: 50,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        {searchText.length >= 1 ? null : (
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        )}
      </View>
    ) : (
      <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
        {searchText.length >= 1 ? null : (
          <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current.scrollToOffset({
                x: 0,
                y: 0,
                animated: false,
              })
            }
          />
        )}
      </View>
    );
  };

  const ListFooterHandler = useCallback(() => {
    () =>
      footerLoader ? (
        <View
          style={{
            width: '100%',
            marginVertical: 10,
            height: 50,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
          {searchText.length >= 1 ? (
            <FontAwesome5
              name="arrow-up"
              size={26}
              color={PRIMARY_COLOR}
              style={styles.goToUpBtnStyle}
              onPress={() =>
                flatRef.current.scrollToOffset({
                  x: 0,
                  y: 0,
                  animated: false,
                })
              }
            />
          ) : null}
        </View>
      );
  }, [footerLoader]);

  const onSearch = async text => {
    setSearchText(text);
    // getMembers({text: text });
    getMembers({searchText: text });
    // let res = await apiCallPost('api/member/get',{
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // setMember(res.data);
  };



  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreMembers(pageIndexRef.current);
    }
  };

  const sendEmail = async () => {
    let to = 'sahil@uvtechsoft.com';
    let subject = 'Subject';
    let body = 'Body';
    let cc = 'sahil@uvtechsoft.com';
    let bcc = 'sahil@uvtechsoft.com';
    let url = `mailto:${to}`; 

    // Create email link query
    const query = qs.stringify({
        subject: subject,
        body: body,
        cc: cc,
        bcc: bcc
    });

    if (query.length) {
        // url += `?${query}`;
        url = `mailto: <sahil@uvtechsoft.com>
        ?subject=<'We need your feedback'>&
        body=<'UserName, we need 2 minutes of your time to fill this quick survey [link]'>&`
        
    }

    // check if we can use this link
    const canOpen = await Linking.canOpenURL(url);

    if (!canOpen) {
        throw new Error('Provided URL can not be handled');
    }

    return Linking.openURL(url);
  }


  const dropped = async (item) => {
    // dropMember(item);


    try {

    setDropReviveModal({visible: true, title: `Dropping ${item.NAME}`});

      let body = {
        ACTIVE_STATUS: "P", //just remain this as it is
        ADDRESS1: item.ADDRESS1,
        ADDRESS2: item.ADDRESS2,
        ANNIVERSARY_DATE: item.ANNIVERSARY_DATE,
        APPLICATION_DATE: item.APPLICATION_DATE,
        AVG_ATTENDENCE: item.AVG_ATTENDENCE,
        BIODATA_URL: item.BIODATA_URL,
        BUSSINESS_EMAIL: item.BUSSINESS_EMAIL,
        CIRCULAR_COUNT: item.CIRCULAR_COUNT,
        CITY: item.CITY,
        CLIENT_ID: 1,
        CLOUD_ID: item.CLOUD_ID,
        COMMENT_COUNT: item.COMMENT_COUNT,
        COMMUNICATION_MOBILE_NUMBER: item.COMMUNICATION_MOBILE_NUMBER,
        DOB: item.DOB,
        DROPPED_DATE: moment(new Date()).format('YYYY-MM-DD'), // this is right
        DROPPED_STATUS: true, //just remain this as it is
        DUE_AMOUNT: item.DUE_AMOUNT,
        EDUCATIONAL_QUALIFICATION: item.EDUCATIONAL_QUALIFICATION,
        EMAIL_ID: item.EMAIL_ID,
        EVENT_PLANNED: item.EVENT_PLANNED,
        EXPIRY_DATE: item.EXPIRY_DATE,
        EXTRA_AMOUNT: item.EXTRA_AMOUNT,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        FEE: item.FEE,
        GENDER: item.GENDER,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        ID: item.ID,
        INCHARGE_OF: item.INCHARGE_OF,
        IS_FEDERATION_OFFICER: item.IS_FEDERATION_OFFICER,
        IS_HONORABLE: item.IS_HONORABLE,
        IS_NCF: item.IS_NCF,
        IS_PASSWORD_SET: item.IS_PASSWORD_SET,
        IS_SHOW_YEAR: item.IS_SHOW_YEAR,
        LIKED_COUNT: item.LIKED_COUNT,
        MARITAL_STATUS: item.MARITAL_STATUS,
        MEETING_ATTEMPTED: item.MEETING_ATTEMPTED,
        MEETING_INVITED: item.MEETING_INVITED,
        MEETING_PLANNED: item.MEETING_PLANNED,
        MEMBERSHIP_DATE: item.MEMBERSHIP_DATE,
        MEMBERSHIP_OTHER_ORGANISATION: item.MEMBERSHIP_OTHER_ORGANISATION,
        MEMBERSHIP_PAID_UPTO: item.MEMBERSHIP_PAID_UPTO,
        MEMBER_ROLE: item.MEMBER_ROLE,
        MEMBER_STATUS: item.MEMBER_STATUS,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        MUID_NUMBER: item.MUID_NUMBER,
        NAME: item.NAME,
        NAME_SPOUSE: item.NAME_SPOUSE,
        NICK_NAME: item.NICK_NAME,
        OCCUPATIONAL_PARTICULARS: item.OCCUPATIONAL_PARTICULARS,
        PASSWORD: item.PASSWORD,
        PAYMENT_COLLETED: item.PAYMENT_COLLETED,
        PINCODE: item.PINCODE,
        POST_COUNT: item.POST_COUNT,
        PROFILE_IMAGE: item.PROFILE_IMAGE,
        REVIVED_DATE: "1900-01-01", //just remain this as it is
        REVIVED_STATUS: false, //just remain this as it is
        ROLE_ID: item.ROLE_ID,
        SIGNATURE: item.SIGNATURE,
        SPONSORS_ADDRESS: item.SPONSORS_ADDRESS,
        SPONSORS_NAME: item.SPONSORS_NAME,
        STATUS: item.STATUS,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        WEB_FEDERATION_STATUS: item.WEB_FEDERATION_STATUS,
        WEB_GROUP_STATUS: item.WEB_GROUP_STATUS,
        WEB_MEMBER_STATUS: item.WEB_MEMBER_STATUS,
        WEB_UNIT_STATUS: item.WEB_UNIT_STATUS,
        W_CLOUD_ID: item.W_CLOUD_ID,
        YEAR: item.YEAR,
      }
  
      console.log("body of drop method when it's red =>",body);
  
      let res = await apiCallPut('api/member/update',body);
  
      console.log('res of drop =>',res);
      if(res.code == 200){
        toast('Member Dropped Successfully');
        setSearchText('');
        getMembers();
      }else{
        toast(res.message+ "" );
      }
    } catch (error) {
      console.warn("drop methoed",error);
    } finally{
      setDropReviveModal({visible: false, title: ``});
    }

  }

  const reviveMember = async(item) => {
    // reviveMember(item);

    // console.log('hi');
    try {
      setDropReviveModal({visible: true, title: `Reviving ${item.NAME}`});


      let body = {
        ACTIVE_STATUS: "A", //just remain this as it is
        ADDRESS1: item.ADDRESS1,
        ADDRESS2: item.ADDRESS2,
        ANNIVERSARY_DATE: item.ANNIVERSARY_DATE,
        APPLICATION_DATE: item.APPLICATION_DATE,
        AVG_ATTENDENCE: item.AVG_ATTENDENCE,
        BIODATA_URL: item.BIODATA_URL,
        BUSSINESS_EMAIL: item.BUSSINESS_EMAIL,
        CIRCULAR_COUNT: item.CIRCULAR_COUNT,
        CITY: item.CITY,
        CLIENT_ID: 1,
        CLOUD_ID: item.CLOUD_ID,
        COMMENT_COUNT: item.COMMENT_COUNT,
        COMMUNICATION_MOBILE_NUMBER: item.COMMUNICATION_MOBILE_NUMBER,
        DOB: item.DOB,
        DROPPED_DATE: "1900-01-01", // this is right
        DROPPED_STATUS: false, //just remain this as it is
        DUE_AMOUNT: item.DUE_AMOUNT,
        EDUCATIONAL_QUALIFICATION: item.EDUCATIONAL_QUALIFICATION,
        EMAIL_ID: item.EMAIL_ID,
        EVENT_PLANNED: item.EVENT_PLANNED,
        EXPIRY_DATE: item.EXPIRY_DATE,
        EXTRA_AMOUNT: item.EXTRA_AMOUNT,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        FEE: item.FEE,
        GENDER: item.GENDER,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        ID: item.ID,
        INCHARGE_OF: item.INCHARGE_OF,
        IS_FEDERATION_OFFICER: item.IS_FEDERATION_OFFICER,
        IS_HONORABLE: item.IS_HONORABLE,
        IS_NCF: item.IS_NCF,
        IS_PASSWORD_SET: item.IS_PASSWORD_SET,
        IS_SHOW_YEAR: item.IS_SHOW_YEAR,
        LIKED_COUNT: item.LIKED_COUNT,
        MARITAL_STATUS: item.MARITAL_STATUS,
        MEETING_ATTEMPTED: item.MEETING_ATTEMPTED,
        MEETING_INVITED: item.MEETING_INVITED,
        MEETING_PLANNED: item.MEETING_PLANNED,
        MEMBERSHIP_DATE: item.MEMBERSHIP_DATE,
        MEMBERSHIP_OTHER_ORGANISATION: item.MEMBERSHIP_OTHER_ORGANISATION,
        MEMBERSHIP_PAID_UPTO: item.MEMBERSHIP_PAID_UPTO,
        MEMBER_ROLE: item.MEMBER_ROLE,
        MEMBER_STATUS: item.MEMBER_STATUS,
        MOBILE_NUMBER: item.MOBILE_NUMBER,
        MUID_NUMBER: item.MUID_NUMBER,
        NAME: item.NAME,
        NAME_SPOUSE: item.NAME_SPOUSE,
        NICK_NAME: item.NICK_NAME,
        OCCUPATIONAL_PARTICULARS: item.OCCUPATIONAL_PARTICULARS,
        PASSWORD: item.PASSWORD,
        PAYMENT_COLLETED: item.PAYMENT_COLLETED,
        PINCODE: item.PINCODE,
        POST_COUNT: item.POST_COUNT,
        PROFILE_IMAGE: item.PROFILE_IMAGE,
        REVIVED_DATE: moment(new Date()).format('YYYY-MM-DD'), //just remain this as it is
        REVIVED_STATUS: true, //just remain this as it is
        ROLE_ID: item.ROLE_ID,
        SIGNATURE: item.SIGNATURE,
        SPONSORS_ADDRESS: item.SPONSORS_ADDRESS,
        SPONSORS_NAME: item.SPONSORS_NAME,
        STATUS: item.STATUS,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        WEB_FEDERATION_STATUS: item.WEB_FEDERATION_STATUS,
        WEB_GROUP_STATUS: item.WEB_GROUP_STATUS,
        WEB_MEMBER_STATUS: item.WEB_MEMBER_STATUS,
        WEB_UNIT_STATUS: item.WEB_UNIT_STATUS,
        W_CLOUD_ID: item.W_CLOUD_ID,
        YEAR: item.YEAR,
      }
  
      console.log("body of drop method when it's red =>",body);
  
      let res = await apiCallPut('api/member/update',body);
  
      console.log('res of drop =>',res);
      if(res.code == 200){
        toast('Member Revived Successfully');
        setSearchText('');
        getMembers();
      }else{
        // toast('Something Went Wrong');
        toast(res.message+ "" );
      }
    } catch (error) {
      console.warn('revive method',error);
    } finally {
      setDropReviveModal({visible: false, title: ``});
    }

    // return;
    // dropMember(item);



  }
// console.log("DROPPED_STATUS",member);
  const renderItem = useCallback(
    ({item, index}) => (
      <View
        style={{
          borderRadius: BORDER_RADIUS,
          padding: 10,
          backgroundColor: '#fff',
          elevation: 7,
        }}>
        {/* Image View */}
        <View
          style={{
            flexDirection: 'row',
            borderBottomColor: '#A9A9A9',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            paddingBottom: 10,
            marginBottom: 10,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingBottom: 10,
              marginBottom: 10,
              flex: 1,
            }}>
            <View style={{flex: 1}}>
              <Image
                source={
                  item.PROFILE_IMAGE == null || item.PROFILE_IMAGE == ' '
                    ? require('../../../assets/Avataar.jpg')
                    : {
                        uri: `${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`,
                      }
                }
                style={{height: 70, width: 70, borderRadius: 35}}
              />
            </View>

            <View
              style={{
                marginLeft: 14,
                flex: 3.5,
                overflow: 'hidden',
                flexWrap: 'wrap',
                paddingHorizontal: 4,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  overflow: 'hidden',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    flex: 5,
                    overflow: 'hidden',
                    flexWrap: 'wrap',
                  }}>
                  <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: PRIMARY_TEXT_COLOR}}>
                    {item.NAME}
                  </Text>

                  <Text
                    style={{
                      fontFamily: 'Poppins-Bold',
                      fontSize: 12,
                      marginLeft: 10,
                      color: SECONDARY_COLOR,
                    }}>
                    {item.MUID_NUMBER}
                  </Text>
                </View>

{/* {item.DROPPED_STATUS == 1 ? <Text>DROP is 1</Text> : item.DROPPED_STATUS == 0 ? <Text>Drop is 0</Text> : <Text>It's null</Text> } */}
                {/* put here signs */}
                <View
                  style={{
                    flexDirection: 'row',
                    flex: 1.4,
                    justifyContent: 'flex-end',
                  }}>
                  { storagemmkv.getString('designation').toLowerCase() != "member" ? (
                    (item.DROPPED_STATUS == 0 ) ? <Entypo
                      onPress={() => dropped(item)}
                      style={{marginRight: 10, color: '#ff0000'}}
                      name="circle-with-cross"
                      size={20}
                      // color="#fff"
                    /> : (item.DROPPED_STATUS == 1) ? <Entypo
                    onPress={() => reviveMember(item)}
                    style={{marginRight: 10, color: '#008000'}}
                    name="check"
                    size={20}
                    // color="#fff"
                  /> : null
                  ) : null}
                  { global.userID == item.ID || (loggedInUserDetails.FEDERATION_ID > 0 &&
                    loggedInUserDetails.FEDERATION_ID == item.FEDERATION_ID) ||
                  loggedInUserDetails.UNIT_ID == item.UNIT_ID ||
                  loggedInUserDetails.GROUP_ID == item.GROUP_ID ||
                  loggedInUserDetails.ROLE_ID == 59 ||
                  loggedInUserDetails.ROLE_ID == 60 ||
                  loggedInUserDetails.ROLE_ID == 61 ? (
                    <Feather
                      onPress={() => {
                        navigation.navigate('CommunityEditMember', {item});
                        //     *ngIf="((federationID > 0) && (federationID == data.FEDERATION_ID)) || (unitID == data.UNIT_ID) || (groupID == data.GROUP_ID) || (roleID == 59) || (roleID == 60) || (roleID == 61)"
                      }}
                      style={{marginRight: 10, color: '#1890ff'}}
                      name="edit"
                      size={20}
                      // color="#fff"
                    />
                  ) : null}

                  {(loggedInUserDetails.FEDERATION_ID > 0 &&
                    loggedInUserDetails.FEDERATION_ID == item.FEDERATION_ID) ||
                  loggedInUserDetails.UNIT_ID == item.UNIT_ID ||
                  loggedInUserDetails.GROUP_ID == item.GROUP_ID ||
                  loggedInUserDetails.ROLE_ID == 59 ||
                  loggedInUserDetails.ROLE_ID == 60 ||
                  loggedInUserDetails.ROLE_ID == 61 ? (
                    <FontAwesome5
                      onPress={() => {
                        setPaymentDetailsModal({
                          visible: true,
                          ID: item.ID,
                          NAME: item.NAME,
                        });
                      }}
                      style={{color: SECONDARY_COLOR}}
                      name="rupee-sign"
                      size={20}
                      // color="#fff"  ngIf="((federationID > 0) && (federationID == data.FEDERATION_ID)) || (unitID == data.UNIT_ID) || (groupID == data.GROUP_ID) || (roleID == 59) || (roleID == 60) || (roleID == 61)"
                    />
                  ) : null}
                </View>
              </View>

              <View style={{flexDirection: 'row'}}>
                <Fontisto
                  name="unity"
                  size={14}
                  color={SECONDARY_COLOR}
                  style={{}}
                />
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: 10,
                    paddingLeft: 4,
                    color: SECONDARY_TEXT_COLOR
                  }}>
                  {item.UNIT_NAME} / {item.GROUP_NAME}
                </Text>
              </View>

              {item.ADDRESS1 && (
                <View style={{flexDirection: 'row'}}>
                  <Ionicons name="location-outline" size={14} color="#FF7A7A" />
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 10,
                      paddingLeft: 4,
                      color: SECONDARY_TEXT_COLOR
                    }}>
                    {item.ADDRESS1} {item.ADDRESS2}
                  </Text>
                </View>
              )}

              {item.MOBILE_NUMBER && (
                <TouchableOpacity
                  onPress={() => {
                    // Check for perfect 10 digit length
                    if (item?.MOBILE_NUMBER.length != 10) {
                      alert('Please insert correct contact number');
                      return;
                    }

                    const args = {
                      number: item?.MOBILE_NUMBER,
                      prompt: true,
                    };
                    // Make a call
                    call(args).catch((reason) => {console.warn(
                      "Make a call" , reason
                    )} );
                  }}
                  style={{flexDirection: 'row'}}>
                  <Entypo name="mobile" size={14} color="#FF7A7A" />
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 10,
                      paddingLeft: 4,
                      color: SECONDARY_TEXT_COLOR
                    }}>
                    {item.MOBILE_NUMBER}
                  </Text>
                </TouchableOpacity>
              )}



              <View
                style={{
                  flexDirection: 'row',
                  overflow: 'hidden',
                  flexWrap: 'wrap',
                }}>
                <Fontisto name="email" size={14} color="#FF7A7A" />

                {item.EMAIL_ID &&
                  item.EMAIL_ID.split(',').map((item, index) => (
                    <Text
                    key={`index${index}`}
                      onPress={async () => {
                        handleEmail(item);
                      }
                    }
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: 10,
                        marginRight: 4,
                        paddingLeft: 4,
                        color: SECONDARY_TEXT_COLOR
                      }}>
                      {item}
                    </Text>
                  ))}
              </View>
            </View>
          </View>
        </View>

        <View
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View>
            <Text style={styles.countsStyle}>{ item.POST_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Posts</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {item.LIKED_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Likes</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>0{item.COMMENT_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Comments</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              0{item.MEETING_ATTEMPTED}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Meeting Attended</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {item.CIRCULAR_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Circulars Created</Text>
          </View>
        </View>
      </View>
    ),
    [member],
  );

  const onRefresh = () => {
    setRefreshing(true);
    getMembers();
    setRefreshing(false);
  };

  const  handleEmail = (to) => {
    // const to = 'sahil@uvtechsoft.com' // string or array of email addresses
    if(to == undefined || to == null || to == "") return;
    email(to, {
        // Optional additional arguments
        cc: null, // string or array of email addresses
        bcc: null, // string or array of email addresses
        subject: null,
        body: null,
        checkCanOpen: false // Call Linking.canOpenURL prior to Linking.openURL
    }).catch((reason) => {console.warn("handleEmail",reason)})
}


  return (
    <View style={{flex: 1, 
    
      backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    
    }}>
      <Header2
        title="Members"
        onBack={() => {
          navigation.goBack();
        }}
        onPress={() => setFilterModal(true)}
      />

      {createMemberModal && (
        <CreateMember
          onClose={() => {
            setCreateMemberModal(false);
          }}
        />
      )}

      {paymentDetailsModal.visible && (
        <PaymentDetails
          ID={paymentDetailsModal.ID}
          NAME={paymentDetailsModal.NAME}
          onClose={() => {
            setPaymentDetailsModal({visible: false, ID: null});
          }}
        />
      )}

      {dropReviveModal.visible && <DropReviveLoadingModal title={dropReviveModal.title} onClose={() => setDropReviveModal({visible: false, title: ``})} />}

      <View style={{flex: 1}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#A9A9A9',
            borderRadius: BORDER_RADIUS,
            paddingHorizontal: 10,
            backgroundColor: '#fff',
            marginHorizontal: 10,
            marginTop: 10,
          }}>
          <TextInput
            placeholder="Seach Member"
            value={searchText}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            onChangeText={e => {
              onSearch(e);
            }}
            style={{flex: 1, backgroundColor: '#fff', color: PRIMARY_TEXT_COLOR}}
          />
          {searchText.length >= 1 ? (
            <Entypo
              onPress={() => {
                setSearchText('');
                getMembers();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>

        {/* New Tile  */}

        {/* <Text>Hello Members</Text> */}

        {loader ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
          </View>
        ) : (
          <FlashList
          // <FlatList
            data={member}
            ref={flatRef}
            estimatedItemSize={193}
            contentContainerStyle={{
              paddingBottom: 70,
              paddingHorizontal: 10,
              paddingTop: 10,
            }}
            // estimatedItemSize={153.1}
            getItemLayout={(data, index) => ({
              length: 153.1,
              offset: 153.1 * index + 10,
              index,
            })}
            ItemSeparatorComponent={() => <View style={{height: 10}} />}
            ListFooterComponent={myList}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.05}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={renderItem}
          />
        )}

        {/* {footerLoader ? (
          <ActivityIndicator size={'large'} color="blue" />
        ) : null} */}
      </View>
{ global.memberRole != 'Member' ?  <PlusBtn
        onPress={() => { 
          setCreateMemberModal(true);
          // navigation.push('CommunityCreateMember')
        }}
      /> : null}

      {filterModal && <FilterModal dropStatus={dropStatus} activeStatus={activeStatus} getMembers={getMembers}  onClose={() => setFilterModal(false)} />}
    </View>
  );
};

export default withTheme(Members);

const styles = StyleSheet.create({
  footerStyle: {
    width: '100%',
    marginVertical: 10,
    height: 50,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 9,
    textAlign: 'center',
    color: PRIMARY_TEXT_COLOR
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 9,
    color: SECONDARY_TEXT_COLOR
  },
});
