import {
  View,
  Text,
  Image,
  ScrollView,
  BackHandler,
  Alert,
  NativeModules,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {styles} from './Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import PostSVG from '../../assets/svg/Post.svg';
import MeetingsSVG from '../../assets/svg/Meetings.svg';
import EventsSVG from '../../assets/svg/Events.svg';
import CircularsSVG from '../../assets/svg/Circulars.svg';
import CommunitySVG from '../../assets/svg/Community.svg';
import CollectedFeeSVG from '../../assets/svg/CollectedFee.svg';
import {apiCallPost} from '../../services/Services';
import {
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SHIMMERING_HIGHLITER,
} from '../../constants/Constants';
import DashFilter from './DashFilter';
import {Dropdown} from 'react-native-element-dropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WebViewForReports from './WebViewForReports';
import {TouchableOpacity} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {RefreshControl} from 'react-native';
import {Animated} from 'react-native';
// import {styles} from './index'

const DATA = [{}, {}, {}, {}, {}, {}];
const YEARDATA = [
  {VALUE: '2023-2024'},
  {VALUE: '2022-2023'},
  {VALUE: '2021-2022'},
  {VALUE: '2020-2021'},
  {VALUE: '2019-2020'},
];

const Spacer = () => <View style={{height: 20}} />;

const Dashboard = ({navigation}) => {
  const opacityRef = useRef(new Animated.Value(0)).current;
  const rotateZRef = useRef(new Animated.Value(-70)).current;
  const xAxis1 = useRef(new Animated.Value(0)).current;
  const xAxis2 = useRef(new Animated.Value(0)).current;
  const xAxis3 = useRef(new Animated.Value(0)).current;

  const [webViewModal, setWebViewModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState('');

  const [refreshing, setRefreshing] = useState(false);

  const [allDashboadData, setAllDashboadData] = useState({
    UNIT_COUNT: null,
    GROUP_COUNT: null,
    MEMBER_COUNT: null,
  });

  const [postOverview, setPostOverview] = useState([]);
  const [meetOverview, setMeetOverview] = useState([]);
  const [eventOverview, setEventOverview] = useState([]);
  const [topEvents, setTopEvents] = useState([]);
  const [circularOverview, setCircularview] = useState([]);
  const [projectOverview, setProjectview] = useState([]);
  const [collectedFeeOverview, setCollectedFeeview] = useState([]);
  // console.log('event data',eventOverview);
  const {CalendarModule} = NativeModules;

  useFocusEffect(
    React.useCallback(() => {
      {
        global.memberRole != 'Member' &&
          BackHandler.addEventListener(
            'hardwareBackPress',
            // onBackPress
            back_Button_Press,
          );
      }

      Animated.sequence([
        // Animated.timing(xAxis1, {
        //   toValue: 100,
        //   duration: 200,
        //   useNativeDriver: true,
        // }),
        // Animated.timing(xAxis2, {
        //   toValue: 100,
        //   duration: 150,
        //   useNativeDriver: true,
        // }),
        // Animated.timing(xAxis3, {
        //   toValue: 100,
        //   duration: 100,
        //   useNativeDriver: true,
        // }),
        Animated.timing(opacityRef, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(rotateZRef, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();

      // Animated.timing(xAxis1, {
      //   toValue: 100,
      //   duration: 400,
      //   useNativeDriver: true
      // }).start();

      // Animated.timing(opacityRef, {
      //   toValue: 1,
      //   duration: 600,
      //   useNativeDriver: true,
      // }).start(() => {
      //   Animated.timing(rotateZRef, {
      //     toValue: 0,
      //     duration: 700,
      //     useNativeDriver: true,
      //   }).start();
      // });
      getAllDashboardData();
      getPostOverview();
      getMeetingOverview();
      getEventsOverview();
      getCircularOverview();
      getProjectOverview();
      getCollectedFeeOverview();

      // const unsubscribe = API.subscribe(userId, user => setUser(user));

      // return () => unsubscribe();
      return () => {
        {
          global.memberRole != 'Member' &&
            BackHandler.removeEventListener(
              'hardwareBackPress',
              // onBackPress
              back_Button_Press,
            );
        }
      };
    }, []),
  );

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      // Do something when the screen blurs
      xAxis1.setValue(0);
      xAxis2.setValue(0);
      xAxis3.setValue(0);
      opacityRef.setValue(0);
      rotateZRef.setValue(-70);
      setSelectedYear('');
      setPostOverview([]);
      setMeetOverview([]);
      setEventOverview([]);
      setTopEvents([]);
      setCircularview([]);
      setProjectview([]);
      setCollectedFeeview([]);
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    getAllDashboardData();
    // getPostOverview();
    // getMeetingOverview();
    // getEventsOverview();
    // getCircularOverview();
    // getProjectOverview();
    // getCollectedFeeOverview();
  }, []);

  const back_Button_Press = () => {
    // Put your own code here, which you want to exexute on back button press.
    Alert.alert(
      ' Exit From App ',
      ' Do you want to exit From App ?',
      [
        {text: 'Yes', onPress: () => BackHandler.exitApp()},
        {text: 'No', onPress: () => console.log('NO Pressed')},
      ],
      {cancelable: false},
    );

    // Return true to enable back button over ride.
    return true;
  };

  const getData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem('GET_USER');
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      // error reading value
      console.error('getData method error in Dashboard', e);
    }
  };
  const getAllDashboardData = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }

    // console.log('memberData', memberData);
    // console.log('DDDDDDDDD', UNIT_ID);
    // console.log('DDDDDDDDD', FEDERATION_ID);

    // console.log('global.memberRole', global.memberRole);
    // console.log(
    //   'global.memberRole fede',
    //   global.memberRole.toLowerCase().includes('federation'),
    // );

    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost('api/federation/getAllDataDashboard', body);
    // console.log('res post overview', res);
    res.code === 200 ? setAllDashboadData(res.data[0]) : null;
  };

  const getPostOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }

    // console.log('memberData', memberData);
    // console.log('DDDDDDDDD', UNIT_ID);
    // console.log('DDDDDDDDD', FEDERATION_ID);

    // console.log('global.memberRole', global.memberRole);
    // console.log(
    //   'global.memberRole fede',
    //   global.memberRole.toLowerCase().includes('federation'),
    // );

    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost('api/postStatisticsDetails/postOverview', body);
    // console.log('res post overview', res);
    res.code === 200 ? setPostOverview(res.data[0]) : null;
  };

  const getMeetingOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost(
      'api/meetingStatisticsDetails/meetingOverview',
      body,
    );
    // console.log('res meet overview', res);
    res.code === 200 ? setMeetOverview(res.data[0]) : null;
  };

  const getEventsOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost(
      'api/eventStatisticsDetails/eventOverview',
      body,
    );
    // console.log('res circular overview', res);
    if (res.code === 200) {
      setEventOverview(res.data[0]);
      setTopEvents(res.TopEvents);
    }
  };

  const getCircularOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost(
      'api/circularStatisticsDetails/circularOverview',
      body,
    );
    // console.log('res meet overview', res);
    res.code === 200 ? setCircularview(res.data[0]) : null;
  };

  const getProjectOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost(
      'api/projectStatisticsDetails/projectOverview',
      body,
    );
    // console.log('res meet overview', res);
    res.code === 200 ? setProjectview(res.data[0]) : null;
  };

  const getCollectedFeeOverview = async year => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if (memberData != null) {
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation')
        ? FEDERATION_ID
        : 0,
      YEAR: year ? year : YEARDATA[1].VALUE,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0,
      GROUP_ID: global.memberRole.toLowerCase().includes('group')
        ? GROUP_ID
        : 0,
    };
    let res = await apiCallPost(
      'api/paymentStatisticsDetails/paymentOverview',
      body,
    );
    // console.log('res meet overview', res);
    res.code === 200 ? setCollectedFeeview(res.data[0]) : null;
  };

  function numDifferentiation(value) {
    if (value == undefined) return '';

    var val = Math.abs(value);
    if (val >= 10000000) {
      val = (val / 10000000).toFixed(2) + ' Cr';
    } else if (val >= 100000) {
      val = (val / 100000).toFixed(2) + ' Lac';
    }

    return val;
  }

  function comma(value) {
    var x = value;
    x = x.toString();
    var lastThree = x.substring(x.length - 3);
    var otherNumbers = x.substring(0, x.length - 3);
    if (otherNumbers != '') lastThree = ',' + lastThree;
    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
    // alert(res);
    return res;
  }

  const onRefresh = () => {
    setRefreshing(true);
    setSelectedYear('');
    getAllDashboardData();
    getPostOverview();
    getMeetingOverview();
    getEventsOverview();
    getCircularOverview();
    getProjectOverview();
    getCollectedFeeOverview();
    setTimeout(() => {
      setRefreshing(false);
    }, 350);
  };

  // <Feather
  //           name="user"
  //           size={44}
  //           color={'#fa82fa'}
  //           style={{marginRight: 24}}
  //         />
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <View style={styles.headerStyle}>
        <Text style={styles.headerTextStyle}>Dashboard</Text>

        <Dropdown
          style={[styles.dropdown]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          itemTextStyle={styles.itemTextStyle}
          data={YEARDATA}
          //   search
          maxHeight={300}
          labelField="VALUE"
          valueField="VALUE"
          placeholder={selectedYear == '' ? '2022-2023' : selectedYear}
          searchPlaceholder="Search..."
          value={selectedYear}
          onChange={item => {
            // setValue(item.value);
            // console.log('hello', item.VALUE);
            // setEventData({...eventData, selectedEventsValue: item.ID});
            setSelectedYear(item.VALUE);
            getPostOverview(item.VALUE);
            getMeetingOverview(item.VALUE);
            getEventsOverview(item.VALUE);
            getCircularOverview(item.VALUE);
            getProjectOverview(item.VALUE);
            getCollectedFeeOverview(item.VALUE);
          }}
        />
      </View>

      {webViewModal && (
        <WebViewForReports
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          onClose={() => setWebViewModal(false)}
        />
      )}

      <ScrollView
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {/* Top View Card */}
        <ScrollView
          contentContainerStyle={{padding: 20}}
          horizontal
          showsHorizontalScrollIndicator={false}>
          {/* Units */}
          {global.memberRole?.toLowerCase().includes('federation') && (
            <Animated.View
              style={[
                {
                  flexDirection: 'row',
                  backgroundColor: '#fff',
                  padding: 20,
                  elevation: 7,
                  borderRadius: BORDER_RADIUS,
                  marginRight: 20,
                  opacity: opacityRef,
                },
                // {
                //   transform: [
                //      {
                //        translateX: xAxis1.interpolate({
                //          inputRange: [0, 100],
                //          outputRange: [300, 0],
                //        }),
                //      },
                //   ],
                // },
              ]}>
              <Fontisto
                onPress={() => {
                  Animated.timing(opacityRef, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                  }).start();
                }}
                name="unity"
                size={48}
                color={SECONDARY_COLOR}
                style={{marginRight: 24}}
              />

              <View>
                <Text style={[styles.cardBottomCount, {fontSize: 16}]}>
                  {allDashboadData.UNIT_COUNT == null
                    ? 0
                    : allDashboadData.UNIT_COUNT}
                </Text>
                <Text style={[styles.cardBottomText, {fontSize: 14}]}>
                  Units
                </Text>
              </View>
            </Animated.View>
          )}

          {/* Groups */}
          {(global.memberRole?.toLowerCase().includes('federation') ||
            global.memberRole?.toLowerCase().includes('unit')) && (
            <Animated.View
              style={[
                styles.horizontalScrollItemContainer,
                {opacity: opacityRef},
                // {
                //   transform: [
                //     {
                //       translateX: xAxis2.interpolate({
                //         inputRange: [0, 100],
                //         outputRange: [300, 0],
                //       }),
                //     },
                //   ],
                // },
              ]}>
              <Feather
                onPress={() => {
                  Animated.timing(rotateZRef, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: false,
                  }).start();
                }}
                name="users"
                size={44}
                color="#82defa"
                style={{marginRight: 24}}
              />

              <View>
                <Text style={[styles.cardBottomCount, {fontSize: 16}]}>
                  {allDashboadData.GROUP_COUNT == null
                    ? 0
                    : allDashboadData.GROUP_COUNT}
                </Text>
                <Text style={[styles.cardBottomText, {fontSize: 14}]}>
                  Groups
                </Text>
              </View>
            </Animated.View>
          )}

          {/* Members */}
          {(global.memberRole?.toLowerCase().includes('federation') ||
            global.memberRole?.toLowerCase().includes('unit') ||
            global.memberRole?.toLowerCase().includes('group')) && (
            <Animated.View
              style={[
                styles.horizontalScrollItemContainer,
                {opacity: opacityRef},
                // {
                //   transform: [
                //     {
                //       translateX: xAxis3.interpolate({
                //         inputRange: [0, 100],
                //         outputRange: [300, 0],
                //       }),
                //     },
                //   ],
                // },
              ]}>
              <Feather
                name="user"
                size={44}
                color="#82defa"
                style={{marginRight: 24}}
              />

              <View>
                <Text style={[styles.cardBottomCount, {fontSize: 16}]}>
                  {allDashboadData.MEMBER_COUNT == null
                    ? 0
                    : allDashboadData.MEMBER_COUNT}
                </Text>
                <Text style={[styles.cardBottomText, {fontSize: 14}]}>
                  Members
                </Text>
              </View>
            </Animated.View>
          )}
        </ScrollView>

        {/* <Spacer /> */}

        {/* Post Card */}
        <View style={{flex: 1, paddingHorizontal: 20}}>
          <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
            <View style={{padding: 20, width: '100%'}}>
              <Animated.View
                style={[
                  styles.cardUpperPartContainer,
                  {
                    opacity: rotateZRef.interpolate({
                      inputRange: [-70, -40, 0],
                      outputRange: [0, 0.2, 1],
                    }),
                  },
                  // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                  {
                    transform: [
                      // {translateY: rotateZRef},
                      {
                        rotateX: rotateZRef.interpolate({
                          inputRange: [-70, -50, 0],
                          outputRange: ['-75deg', '-50deg', '0deg'],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
                  },
                ]}>
                {/* <AntDesign  /> */}
                <PostSVG fill="#707070" height={36} width={36} />

                <TouchableOpacity
                  onPress={() => {
                    // console.log("createCalendarEvent pressed");
                    CalendarModule.createCalendarEvent(
                      'testName',
                      'testLocation',
                    );
                  }}
                  style={{paddingLeft: 10}}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    {postOverview.TOTAL_POST == null
                      ? 0
                      : postOverview.TOTAL_POST}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    Posts
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            </View>

            {/* Bottom Part */}
            <View style={{padding: 10, height: 140}}>
              <View
                style={{
                  // flexDirection: 'row',
                  flex: 1,
                  // flexWrap: 'wrap',
                  // justifyContent: 'space-evenly',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.TOTAL_LIKE_TILL_DATE == null
                        ? 0
                        : postOverview.TOTAL_LIKE_TILL_DATE}
                    </Text>
                    <Text style={styles.cardBottomText}>Total Likes</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.AVG_POST_PER_MEMBER == null
                        ? 0
                        : postOverview.AVG_POST_PER_MEMBER}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Post/ \nMember'}
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.AVG_COMMENT_PER_MEMBER == null
                        ? 0
                        : postOverview.AVG_COMMENT_PER_MEMBER}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Comments/ \nMember'}
                    </Text>
                  </View>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.TOTAL_COMMENT_TILL_DATE == null
                        ? 0
                        : postOverview.TOTAL_COMMENT_TILL_DATE}
                    </Text>
                    <Text style={styles.cardBottomText}>Total Comments</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.AVG_LIKE_PER_MEMBER == null
                        ? 0
                        : postOverview.AVG_LIKE_PER_MEMBER}
                    </Text>
                    <Text style={styles.cardBottomText}>Avg. Like/ Member</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {postOverview.NO_OF_SHARES === null
                        ? 0
                        : postOverview.NO_OF_SHARES}
                    </Text>
                    <Text style={styles.cardBottomText}>No. of Shares</Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* <Spacer /> */}

        {/* Meeting Card */}
        <View style={{flex: 1, paddingHorizontal: 20, paddingTop: 20}}>
          <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
            <View style={{padding: 20, width: '100%'}}>
              <Animated.View
                style={[
                  styles.cardUpperPartContainer,
                  {
                    opacity: rotateZRef.interpolate({
                      inputRange: [-70, -40, 0],
                      outputRange: [0, 0.2, 1],
                    }),
                  },
                  // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                  {
                    transform: [
                      // {translateY: rotateZRef},
                      {
                        rotateX: rotateZRef.interpolate({
                          inputRange: [-70, -50, 0],
                          outputRange: ['-75deg', '-50deg', '0deg'],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
                  },
                ]}>
                {/* <AntDesign  /> */}
                <MeetingsSVG fill="#707070" height={36} width={36} />

                <View style={{paddingLeft: 10}}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    {meetOverview.TOTAL_MEETING == null
                      ? 0
                      : meetOverview.TOTAL_MEETING}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    Meetings
                  </Text>
                </View>
              </Animated.View>
            </View>

            {/* Bottom Part */}
            <View style={{padding: 10, height: 140}}>
              <View
                style={{
                  // flexDirection: 'row',
                  flex: 1,
                  // flexWrap: 'wrap',
                  // justifyContent: 'space-evenly',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.MEETING_PLANNED == null
                        ? 0
                        : meetOverview.MEETING_PLANNED}
                    </Text>
                    <Text style={styles.cardBottomText}>Meeting Planned</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.AVG_ATTENDENCE == null
                        ? 0
                        : meetOverview.AVG_ATTENDENCE}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Attendance'}
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.AVG_MEETING_PER_DAY == null
                        ? 0
                        : meetOverview.AVG_MEETING_PER_DAY}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Meetings/ day'}
                    </Text>
                  </View>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.MEETING_CONDUCTED == null
                        ? 0
                        : meetOverview.MEETING_CONDUCTED}
                    </Text>
                    <Text style={styles.cardBottomText}>Meeting Conducted</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.MEETING_TIME == null
                        ? 0
                        : meetOverview.MEETING_TIME}
                    </Text>
                    <Text style={styles.cardBottomText}>Meeting Time</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {meetOverview.AVG_MEETING_PER_GROUP === null
                        ? 0
                        : meetOverview.AVG_MEETING_PER_GROUP}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Avg. Meetings/ Group
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Events Card */}
        {
          <View style={{flex: 1, paddingHorizontal: 20, paddingTop: 20}}>
            <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
              <View style={{padding: 20, width: '100%'}}>
                <Animated.View
                  style={[
                    styles.cardUpperPartContainer,
                    {
                      opacity: rotateZRef.interpolate({
                        inputRange: [-70, -40, 0],
                        outputRange: [0, 0.2, 1],
                      }),
                    },
                    // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                    {
                      transform: [
                        // {translateY: rotateZRef},
                        {
                          rotateX: rotateZRef.interpolate({
                            inputRange: [-70, -50, 0],
                            outputRange: ['-75deg', '-50deg', '0deg'],
                            extrapolate: 'clamp',
                          }),
                        },
                      ],
                    },
                  ]}>
                  {/* <AntDesign  /> */}
                  <EventsSVG fill="#707070" height={36} width={36} />

                  <View style={{paddingLeft: 10}}>
                    <Text
                      style={{
                        fontFamily: 'Poppins-SemiBold',
                        color: PRIMARY_TEXT_COLOR,
                      }}>
                      {eventOverview.TOTAL_EVENT == null
                        ? 0
                        : eventOverview.TOTAL_EVENT}
                    </Text>
                    <Text
                      style={{
                        fontFamily: 'Poppins-SemiBold',
                        color: PRIMARY_TEXT_COLOR,
                      }}>
                      Events
                    </Text>
                  </View>
                </Animated.View>
              </View>

              {/* Bottom Part */}
              <View style={{padding: 10}}>
                <View
                  style={{
                    // flexDirection: 'row',
                    flex: 1,
                    // flexWrap: 'wrap',
                    // justifyContent: 'space-evenly',
                  }}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.microView}>
                      <Text style={styles.cardBottomCount}>
                        {eventOverview.EVENT_PLANNED == null
                          ? 0
                          : eventOverview.EVENT_PLANNED}
                      </Text>
                      <Text style={styles.cardBottomText}>
                        Total Events Planned
                      </Text>
                    </View>
                    <View style={styles.microView}>
                      <Text style={styles.cardBottomCount}>
                        {eventOverview.EVENT_CONDUCTED == null
                          ? 0
                          : eventOverview.EVENT_CONDUCTED}
                      </Text>
                      <Text style={styles.cardBottomText}>Event Conducted</Text>
                    </View>
                    <View style={styles.microView}>
                      <Text style={styles.cardBottomCount}>
                        {eventOverview.TOTAL_BENEFICIARIES == null
                          ? 0
                          : eventOverview.TOTAL_BENEFICIARIES}
                      </Text>
                      <Text style={styles.cardBottomText}>
                        Total Benificieries
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: 4,
                      backgroundColor: SHIMMERING_HIGHLITER,
                      borderRadius: BORDER_RADIUS * 2,
                      marginHorizontal: 10,
                    }}>
                    <Text style={styles.cardBottomCount}>Top Events</Text>
                  </View>
                  {topEvents.length != 0 && (
                    <View style={{flexDirection: 'row'}}>
                      <View style={styles.microView}>
                        <Text style={styles.cardBottomCount}>
                          {topEvents[0].EVENT_COUNT == null
                            ? 0
                            : topEvents[0].EVENT_COUNT}
                        </Text>
                        <Text style={styles.cardBottomText}>
                          {topEvents[0].PROJECT_NAME}
                        </Text>
                      </View>
                      <View style={styles.microView}>
                        <Text style={styles.cardBottomCount}>
                          {topEvents[1].EVENT_COUNT == null
                            ? 0
                            : topEvents[1].EVENT_COUNT}
                        </Text>
                        <Text style={styles.cardBottomText}>
                          {topEvents[1].PROJECT_NAME}
                        </Text>
                      </View>
                      <View style={styles.microView}>
                        <Text style={styles.cardBottomCount}>
                          {topEvents[2].EVENT_COUNT == null
                            ? 0
                            : topEvents[2].EVENT_COUNT}
                        </Text>
                        <Text style={styles.cardBottomText}>
                          {topEvents[2].PROJECT_NAME}
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </Animated.View>
          </View>
        }

        {/* Circulars Card */}
        <View style={{flex: 1, paddingHorizontal: 20, paddingTop: 20}}>
          <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
            <View style={{padding: 20, width: '100%'}}>
              <Animated.View
                style={[
                  styles.cardUpperPartContainer,
                  {
                    opacity: rotateZRef.interpolate({
                      inputRange: [-70, -40, 0],
                      outputRange: [0, 0.2, 1],
                    }),
                  },
                  // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                  {
                    transform: [
                      // {translateY: rotateZRef},
                      {
                        rotateX: rotateZRef.interpolate({
                          inputRange: [-70, -50, 0],
                          outputRange: ['-75deg', '-50deg', '0deg'],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
                  },
                ]}>
                {/* <AntDesign  /> */}
                <CircularsSVG fill="#707070" height={36} width={36} />

                <View style={{paddingLeft: 10}}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    {circularOverview.TOTAL_CIRCULAR_CREATED == null
                      ? 0
                      : circularOverview.TOTAL_CIRCULAR_CREATED}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    Circulars
                  </Text>
                </View>
              </Animated.View>
            </View>

            {/* Bottom Part */}
            <View style={{padding: 10, height: 140}}>
              <View
                style={{
                  // flexDirection: 'row',
                  flex: 1,
                  // flexWrap: 'wrap',
                  // justifyContent: 'space-evenly',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {circularOverview.TOTAL_CIRCULAR_CREATED == null
                        ? 0
                        : circularOverview.TOTAL_CIRCULAR_CREATED}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Total Circular Created
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {circularOverview.TOTAL_VIEW == null
                        ? 0
                        : circularOverview.TOTAL_VIEW}
                    </Text>
                    <Text style={styles.cardBottomText}>Total Views</Text>
                  </View>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {circularOverview.PUBLISHED_CIRCULAR == null
                        ? 0
                        : circularOverview.PUBLISHED_CIRCULAR}
                    </Text>
                    <Text style={styles.cardBottomText}>Published/ Signed</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {circularOverview.AVG_VIEW_PER_CIRCULAR == null
                        ? 0
                        : circularOverview.AVG_VIEW_PER_CIRCULAR}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Avg. view's/ Circular
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Projects Card */}
        <View style={{flex: 1, paddingHorizontal: 20, paddingTop: 20}}>
          <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
            <View style={{padding: 20, width: '100%'}}>
              <Animated.View
                style={[
                  styles.cardUpperPartContainer,
                  {
                    opacity: rotateZRef.interpolate({
                      inputRange: [-70, -40, 0],
                      outputRange: [0, 0.2, 1],
                    }),
                  },
                  // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                  {
                    transform: [
                      // {translateY: rotateZRef},
                      {
                        rotateX: rotateZRef.interpolate({
                          inputRange: [-70, -50, 0],
                          outputRange: ['-75deg', '-50deg', '0deg'],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
                  },
                ]}>
                {/* <AntDesign  /> */}
                <CommunitySVG fill="#707070" height={36} width={36} />

                <View style={{paddingLeft: 10}}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    {projectOverview.TOTAL_PROJECTS == null
                      ? 0
                      : projectOverview.TOTAL_PROJECTS}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    Projects
                  </Text>
                </View>
              </Animated.View>
            </View>

            {/* Bottom Part */}
            <View style={{padding: 10, height: 140}}>
              <View
                style={{
                  // flexDirection: 'row',
                  flex: 1,
                  // flexWrap: 'wrap',
                  // justifyContent: 'space-evenly',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.COMPLETED_PROJECTS == null
                        ? 0
                        : projectOverview.COMPLETED_PROJECTS}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Completed Projects
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.FUND_UTILISED == null
                        ? 0
                        : comma(projectOverview.FUND_UTILISED.toFixed(0))}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Total Fund\n Utilization'}
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.AVG_PROJECT_PER_GROUP == null
                        ? 0
                        : projectOverview.AVG_PROJECT_PER_GROUP.toFixed(1)}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Projects/\n Group'}
                    </Text>
                  </View>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.ONGOING_PROJECTS == null
                        ? 0
                        : projectOverview.ONGOING_PROJECTS}
                    </Text>
                    <Text style={styles.cardBottomText}>Ongoing Projects</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.AVG_FUND_PER_PROJECT == null
                        ? 0
                        : comma(
                            projectOverview.AVG_FUND_PER_PROJECT.toFixed(0),
                          )}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      {'Avg. Fund/\n Project'}
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {projectOverview.TOTAL_BENEFICIARIES == null
                        ? 0
                        : projectOverview.TOTAL_BENEFICIARIES}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Total Benificieries
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        {/* Collected Fees Card */}
        <View style={{flex: 1, paddingHorizontal: 20, paddingTop: 20}}>
          <Animated.View style={[styles.subContainer, {opacity: opacityRef}]}>
            <View style={{padding: 20, width: '100%'}}>
              <Animated.View
                style={[
                  styles.cardUpperPartContainer,
                  {
                    opacity: rotateZRef.interpolate({
                      inputRange: [-70, -40, 0],
                      outputRange: [0, 0.2, 1],
                    }),
                  },
                  // {transform: [{translateY: rotateZRef}, {rotateX: '45deg'}]},
                  {
                    transform: [
                      // {translateY: rotateZRef},
                      {
                        rotateX: rotateZRef.interpolate({
                          inputRange: [-70, -50, 0],
                          outputRange: ['-75deg', '-50deg', '0deg'],
                          extrapolate: 'clamp',
                        }),
                      },
                    ],
                  },
                ]}>
                {/* <AntDesign  /> */}
                <CollectedFeeSVG fill="#707070" height={36} width={36} />

                <View style={{paddingLeft: 10}}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    {collectedFeeOverview.TOTAL_FEES_COLLECTION == null
                      ? 0
                      : collectedFeeOverview.TOTAL_FEES_COLLECTION}
                  </Text>
                  <Text
                    style={{
                      fontFamily: 'Poppins-SemiBold',
                      color: PRIMARY_TEXT_COLOR,
                    }}>
                    Collected Fees
                  </Text>
                </View>
              </Animated.View>
            </View>

            {/* Bottom Part */}
            <View style={{padding: 10, height: 140}}>
              <View
                style={{
                  // flexDirection: 'row',
                  flex: 1,
                  // flexWrap: 'wrap',
                  // justifyContent: 'space-evenly',
                }}>
                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {collectedFeeOverview.EXPECTED_TOTAL_FEES == null
                        ? 0
                        : collectedFeeOverview.EXPECTED_TOTAL_FEES}
                    </Text>
                    <Text style={styles.cardBottomText}>Excepted Fee</Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {collectedFeeOverview.TOTAL_PENDING_FEES == null
                        ? 0
                        : collectedFeeOverview.TOTAL_PENDING_FEES}
                    </Text>
                    <Text style={styles.cardBottomText}>Pending Fee</Text>
                  </View>
                </View>

                <View style={{flexDirection: 'row'}}>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {collectedFeeOverview.DUE_MEMBERS == null
                        ? 0
                        : collectedFeeOverview.DUE_MEMBERS}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Due Fee Member(s) Count
                    </Text>
                  </View>
                  <View style={{height: 70, flex: 1}}>
                    <Text style={styles.cardBottomCount}>
                      {collectedFeeOverview.NO_DUE_MEMBERS == null
                        ? 0
                        : collectedFeeOverview.NO_DUE_MEMBERS}
                    </Text>
                    <Text style={styles.cardBottomText}>
                      Paid Fee Member(s) Count
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </View>

        <Spacer />
        <Spacer />
      </ScrollView>
    </View>
  );
};

export default Dashboard;
