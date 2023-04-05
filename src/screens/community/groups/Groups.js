import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
  Platform,
  TouchableOpacity,
  PermissionsAndroid
} from 'react-native';
import React, {useEffect, useRef, useState, useCallback} from 'react';
import Header2 from '../../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  BASE_URL, 
  BORDER_RADIUS,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import {apiCallPost} from '../../../services/Services';
import PlusBtn from '../../../components/PlusBtn';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import RenderList from './RenderList';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import EditGroup from './EditGroup';
import AddMemberInGroup from './AddMemberInGroup';
import {toast} from '../../../global/GlobalFunctions';
import FullScreenLoader from '../../../components/FullScreenLoader';
import {
  setGroupArray,
  setLoadMoreGroupArray,
} from '../../../redux/features/group/group_BOD_data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNFetchBlob from 'rn-fetch-blob';

const PAGE_SIZE = 10;

const REMOTE_IMAGE_PATH =
'https://raw.githubusercontent.com/AboutReact/sampleresource/master/gift.png'

const Groups = ({navigation, route}) => {
  const [edit, setEdit] = useState({visible: false, item: {}});
  const dispatch = useDispatch();

  console.log('\n\nrouteeeee', route.params);

  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [approval, setApproval] = useState(false);

  const flatRef = useRef(null);
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});

  const [createMemberModal, setCreateMemberModal] = useState({
    visible: false,
    item: {},
  });

  const [footerLoader, setFooterLoader] = useState(false);

  useEffect(() => {
    getUserDetails();
    getGroups();
  }, []);

  // const count = useSelector(state => state.community);
  // console.log('\n\ncount', count);

  const state = useSelector(state => state.should);
  const isFocused = useIsFocused();

  // useEffect(() => {
  //   // Put Your Code Here Which You Want To Refresh or Reload on Coming Back to This Screen.
  //   // console.log("redux state",state);
  //   // console.log("redux state reload",state.needToReload);
  //   if (state.needToReload == true) {
  //     getGroups();
  //     dispatch(keepQuit());
  //   }
  // }, [isFocused]);

  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
      getGroups();
    }, []),
  );

  const onSearch = async text => {
    setSearchText(text);
    getGroups(text);
    // let res = await apiCallPost('api/member/get',{
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // console.log('search result',res);
    // setMember(res.data);
  };

  const getGroups = async searchText => {
    try {
      if (!searchText) {
        setLoader(true);
      }

      let filter = '';
      // " AND STATUS=1 AND ACTIVE_STATUS='A'";

      if (
        route.params?.item?.ID &&
        route.params?.fromWhichScreen != 'community' &&
        route.params?.fromWhichScreen == 'unit'
      ) {
        filter = ` AND UNIT_ID=${route.params?.item.ID}`;
      }

      if (
        route.params?.item?.ID &&
        route.params?.fromWhichScreen != 'community' &&
        route.params?.fromWhichScreen == 'federation'
      ) {
        console.log('fed con satisfied');
        filter = ` AND FEDERATION_ID=${route.params?.item.ID}`;
      }

      if (searchText) {
        filter = ` AND (NAME like '%${searchText}%') `;
      }

      console.log('applied filters', filter);
      console.log('applied filters', route.params.fromWhichScreen);
      console.log('applied filters', route.params?.item?.ID);
      isLoadingRef.current = true;
      pageIndexRef.current = 1;
      let res = await apiCallPost('api/group/getTilesGroupData', {
        filter: filter,
        pageIndex: 1,
        pageSize: 10,
        sortKey: 'ID',
        sortValue: 'desc',
      });

      // console.log('group get data length', res);
      if (res.code === 200) {
        setData(res.data);
        dispatch(setGroupArray(res.data));
      }
      isLoadingRef.current = false;
      // let lastPageNumber = Math.ceil(count.totalMembersCount / PAGE_SIZE);
      let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
      lastPageIndexRef.current = lastPageNumber;
    } catch (error) {
      console.log('erroe while getting groups', error);
    } finally {
      setLoader(false);
    }
  };

  const loadMoreMembers = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;
    let filter = '';
    if (route.params?.item?.ID && route.params?.fromWhichScreen == 'unit') {
      filter = ` AND UNIT_ID=${route.params?.item.ID}`;
    }

    if (
      route.params?.item?.ID &&
      route.params?.fromWhichScreen == 'federation'
    ) {
      console.log('fed con satisfied');
      filter = ` AND FEDERATION_ID=${route.params?.item.ID}`;
    }

    if (searchText != '') {
      filter = ` AND (NAME like '%${searchText}%' `;
    }

    try {
      let res = await apiCallPost('api/group/getTilesGroupData', {
        filter: filter,
        pageIndex: pageIndex,
        pageSize: 10,
        sortKey: 'ID',
        sortValue: 'desc',
      });

      setData([...data, ...res.data]);
      dispatch(setLoadMoreGroupArray(res.data));
      // console.log("load mroe",res);
      isLoadingRef.current = false;
    } catch (error) {
      console.error('load more error', error);
    } finally {
      setFooterLoader(false);
    }
  };

  const onEndReached = () => {
    console.log('on end triggered');
    console.log('lastPageIndedRef', lastPageIndexRef.current);
    console.log('pageIndexRef.current', pageIndexRef.current);
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreMembers(pageIndexRef.current);
    }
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
                animated: true,
              })
            }
          />
        ) : null}
      </View>
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    getGroups();
    setRefreshing(false);
  };

  const sendForApprovalHandler = async ID => {
    setApproval(true);

    try {
      let res = await apiCallPost('api/group/sendApproval', {
        GROUP_ID: ID,
      });

      console.log('res of approval', res);
      if (res.code === 200) {
        toast(res.message);
      } else {
        toast(res.message);
      }
    } catch (error) {
      console.error('error while approving', error);
    } finally {
      setApproval(false);
    }
  };

  const sendForUnitApprovalHandler = async ID => {
    console.log('sendForUnitApprovalHandler called');
    console.log('sendForUnitApprovalHandler called');
    setApproval(true);

    let body = {
      GROUP_ID: loggedInUserDetails.GROUP_ID,
      NEW_GROUP_ID: ID, //ask for ashish sir
    };

    try {
      console.log('body of sendToUnitDirector', body);
      let res = await apiCallPost('api/group/sendToUnitDirector', body);

      console.log('res of approval', res);
      if (res.code === 200) {
        toast(res.message);
      } else {
        toast(res.message);
      }
    } catch (error) {
      console.error('error while approving sendToUnitDirector', error);
    } finally {
      setApproval(false);
    }
  };

  const downloadCSV = () => {};

  const checkPermission = async () => {
    
    // Function to check the platform
    // If iOS then start downloading
    // If Android then ask for permission

    if (Platform.OS === 'ios') {
      downloadImage();
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'Storage Permission Required',
            message:
              'App needs access to your storage to download Photos',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          // Once user grant the permission start downloading
          console.log('Storage Permission Granted.');
          downloadImage();
        } else {
          // If permission denied then show alert
          alert('Storage Permission Not Granted');
        }
      } catch (err) {
        // To handle permission related exception
        console.warn(err);
      }
    }
  };

  const downloadImage = () => {
    console.log('hi');
    // Main function to download the image
    
    // To add the time suffix in filename
    let date = new Date();
    // Image URL which we want to download
    let image_URL = REMOTE_IMAGE_PATH;    
    // Getting the extention of the file
    let ext = getExtention(image_URL);
    ext = '.' + ext[0];
    // Get config and fs from RNFetchBlob
    // config: To pass the downloading related options
    // fs: Directory path where we want our image to download
    const { config, fs } = RNFetchBlob;
    let PictureDir = fs.dirs.PictureDir;
    let options = {
      fileCache: true,
      addAndroidDownloads: {
        // Related to the Android only
        useDownloadManager: true,
        notification: true,
        path:
          PictureDir +
          '/image_' + 
          Math.floor(date.getTime() + date.getSeconds() / 2) +
          ext,
        description: 'Image',
      },
    };
    config(options)
      .fetch('GET', image_URL)
      .then(res => {
        // Showing alert after successful downloading
        console.log('res -> ', JSON.stringify(res));
        alert('Image Downloaded Successfully.');
      }).catch((e) => {
        // your error handling approach
        console.error('download failed',e);
      });
  };

  const getExtention = filename => {
    // To get the file extension
    return /[.]/.exec(filename) ?
             /[^.]+$/.exec(filename) : undefined;
  };

  const getGroupStatus = groupStatus => {
    // switch(groupStatus)
    switch (groupStatus) {
      case 'A':
        return 'Approved';
        break;
      case 'C':
        return 'Created';
        break;
      case 'R':
        return 'Rejected';
        break;
      case 'SFA':
        return 'Sent for approval';
        break;

      default:
        return '';
        break;
    }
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


  const Spacer = () => <View style={{height: 10}} />;
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title="Groups"
        onBack={() => {
          navigation.goBack();
        }}
      />

      <View style={{flex: 1}}>
        <View style={styles.searchViewStyle}>
          <TextInput
            placeholder="Seach Groups"
            value={searchText}
            onChangeText={e => {
              onSearch(e);
            }}
            style={{flex: 1, backgroundColor: '#fff'}}
          />
          {searchText.length >= 1 ? (
            <Entypo
              onPress={() => {
                setSearchText('');
                getGroups();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>

        {/* <Spacer /> */}
        {/* Group Template Sample */}

        {approval && <FullScreenLoader />}

        {loader ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fff',
            }}>
            <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
          </View>
        ) : (
          <FlatList
            data={data}
            ref={flatRef}
            ItemSeparatorComponent={() => <View style={{height: 10}} />}
            ListFooterComponent={myList}
            contentContainerStyle={{
              paddingBottom: 120,
              paddingHorizontal: 10,
              paddingTop: 10,
            }}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.0}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={({item, index}) => (
              <View style={styles.containerViewStyle}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}>
                  {/* <Text style={styles.groupNameStyle}>{item.GROUP_NAME}</Text> */}
                  <Text style={styles.groupNameStyle}>{item.NAME}</Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 10,
                    }}>
                    {item.GROUP_STATUS != 'SFA' &&
                      ((loggedInUserDetails.FEDERATION_ID > 0 &&
                        loggedInUserDetails.FEDERATION_ID ==
                          item.FEDERATION_ID) ||
                        loggedInUserDetails.UNIT_ID == item.UNIT_ID ||
                        loggedInUserDetails.GROUP_ID == item.GROUP_ID ||
                        (loggedInUserDetails.GROUP_ID == item.SPONSERED_GROUP &&
                          loggedInUserDetails.GROUP_ID > 0)) && (
                        <Feather
                          name="user"
                          onPress={() => {
                            setCreateMemberModal({visible: true, item: item});
                          }}
                          size={22}
                          // color={'#fa82fa'}
                          style={{marginRight: 7}}
                        />
                      )}
                    {(loggedInUserDetails.FEDERATION_ID > 0 &&
                      loggedInUserDetails.FEDERATION_ID ==
                        item.FEDERATION_ID) ||
                      loggedInUserDetails.UNIT_ID == item.UNIT_ID ||
                      loggedInUserDetails.GROUP_ID == item.GROUP_ID ||
                      (loggedInUserDetails.GROUP_ID == item.SPONSERED_GROUP &&
                        loggedInUserDetails.GROUP_ID > 0 && (
                          <Feather
                            onPress={() => {
                              // setEdit({visible:true,  item: item});
                              navigation.push('Community_Edit_Groups', {
                                item,
                                from: 'editMember',
                              });
                            }}
                            name="edit"
                            size={24}
                            color="#707070"
                          />
                        ))}
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    marginBottom: 10,
                  }}>
                  <View
                    style={{
                      borderWidth: 0.7,
                      borderColor: '#000',
                      flexDirection: 'row',
                      borderRadius: BORDER_RADIUS - 4,
                    }}>
                    <View
                      style={{borderRightWidth: 0.7, borderRightColor: '#000'}}>
                      <Text style={styles.shortNameStyle}>
                        {item.FEDERATION_SHORT_NAME}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.shortNameStyle}>
                        {item.UNIT_SHORT_NAME}
                      </Text>
                    </View>
                    <View
                      style={{borderLeftColor: '#000', borderLeftWidth: 0.7}}>
                      <Text style={styles.shortNameStyle}>
                        {item.SHORT_NAME}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Status */}
                <Text>-Status {getGroupStatus(item.GROUP_STATUS)}</Text>
                {item.SPONSERED_GROUP_NAME && (
                  <Text>-Sponsored By : {item.SPONSERED_GROUP_NAME} </Text>
                )}

                {/* Center Member Count */}
                {/* <View style={{justifyContent: 'center', flexDirection: 'row'}}>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('CommunityMember', {item, fromWhichScreen: 'group'});
                    }}
                    style={{
                      borderWidth: 0.7,
                      borderColor: '#000',
                      flexDirection: 'row', 
                      justifyContent: 'center',
                      paddingHorizontal: 10,
                      borderRadius: BORDER_RADIUS - 2,
                    }}>
                    <Feather
                      name="user"
                      size={22}
                      // color={'#fa82fa'}
                      style={{marginRight: 0, paddingVertical: 5}}
                    />
                    <Text
                      style={{
                        paddingVertical: 10,
                        marginRight: 10,
                        marginLeft: 5,
                        fontFamily: 'Poppins-SemiBold',
                        fontSize: 13,
                      }}>
                      Member
                    </Text>

                    <Text
                      style={{
                        borderLeftColor: '#000',
                        borderLeftWidth: 0.7,
                        textAlignVertical: 'center',
                        paddingVertical: 5,
                        paddingLeft: 10,
                        fontFamily: 'Poppins-SemiBold',
                        fontSize: 13,
                      }}>
                      {item.MEMBER_COUNT}
                    </Text>
                  </TouchableOpacity>
                </View> */}

                {/* Line */}
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#A9A9A9',
                    width: '100%',
                    marginTop: 10,
                    marginBottom: 20,
                  }}
                />

                {/* flex wrap view */}
                <View
                  style={{
                    overflow: 'hidden',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                  }}>
                  <View>
                    <Text style={styles.countsStyle}>{item.POST_COUNT}</Text>
                    <Text style={styles.countsDetailsTextStyle}>Posts</Text>
                  </View>
                  <View>
                    <Text style={styles.countsStyle}>{item.MEETING_COUNT}</Text>
                    <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
                  </View>
                  <View>
                    <Text style={styles.countsStyle}>{item.EVENT_COUNT}</Text>
                    <Text style={styles.countsDetailsTextStyle}>Events</Text>
                  </View>
                  <View>
                    <Text style={styles.countsStyle}>
                      {item.CIRCULAR_COUNT}
                    </Text>
                    <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
                  </View>
                  <View>
                    <Text style={styles.countsStyle}>{item.PROJECT_COUNT}</Text>
                    <Text style={styles.countsDetailsTextStyle}>Projects</Text>
                  </View>
                </View>

                {/* Lower Buttons View */}

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    // backgroundColor: 'yellow',
                    flexWrap: 'wrap',
                    overflow: 'hidden',
                  }}>
                  {/* BOD */}
                  <TouchableOpacity
                    onPress={() => {
                      console.log('pressed');
                      // navigation.navigate('Community_BOD_Groups', {
                      //   ID: item.ID,
                      // });

                      console.log('on Press item', item);
                      let param = {};
                      let tempAr = [];
                      if (item.DIRECTOR1) {
                        tempAr.push(item.DIRECTOR1);
                        param['DIRECTOR1'] = item.DIRECTOR1;
                      }

                      if (item.DIRECTOR2) {
                        tempAr.push(item.DIRECTOR2);
                        param['DIRECTOR2'] = item.DIRECTOR2;
                      }

                      if (item.DIRECTOR3) {
                        tempAr.push(item.DIRECTOR3);
                        param['DIRECTOR3'] = item.DIRECTOR3;
                      }

                      if (item.DIRECTOR4) {
                        tempAr.push(item.DIRECTOR4);
                        param['DIRECTOR4'] = item.DIRECTOR4;
                      }
                      if (item.DIRECTOR5) {
                        tempAr.push(item.DIRECTOR5);
                        param['DIRECTOR5'] = item.DIRECTOR5;
                      }
                      if (item.PRESIDENT) {
                        tempAr.push(item.PRESIDENT);
                        param['PRESIDENT'] = item.PRESIDENT;
                      }
                      if (item.TREASURER) {
                        tempAr.push(item.TREASURER);
                        param['TREASURER'] = item.TREASURER;
                      }
                      if (item.VPE) {
                        tempAr.push(item.VPE);
                        param['VPE'] = item.VPE;
                      }
                      if (item.VPI) {
                        tempAr.push(item.VPI);
                        param['VPI'] = item.VPI;
                      }
                      if (item.SECRETORY) {
                        tempAr.push(item.SECRETORY);
                        param['SECRETORY'] = item.SECRETORY;
                      }
                      if (item.DIRECTOR1) {
                        tempAr.push(item.DIRECTOR1);
                        param['DIRECTOR1'] = item.DIRECTOR1;
                      }
                      if (item.DIRECTOR2) {
                        tempAr.push(item.DIRECTOR2);
                        param['DIRECTOR2'] = item.DIRECTOR2;
                      }
                      if (item.DIRECTOR3) {
                        tempAr.push(item.DIRECTOR3);
                        param['DIRECTOR3'] = item.DIRECTOR3;
                      }
                      if (item.DIRECTOR4) {
                        tempAr.push(item.DIRECTOR4);
                        param['DIRECTOR4'] = item.DIRECTOR4;
                      }
                      if (item.DIRECTOR5) {
                        tempAr.push(item.DIRECTOR5);
                        param['DIRECTOR5'] = item.DIRECTOR5;
                      }
                      param['groupBODID'] = tempAr;
                      param['GROUP_ID'] = item.ID;
                      param['UNIT_ID'] = item.UNIT_ID;
                      // param['']  
                      navigation.navigate('GroupBOD', {
                        param,
                        ARRAY_OF_BOD_IDS: tempAr,
                        GROUP_ID: item.ID,
                        UNIT_ID: item.UNIT_ID,
                        GROUP_NAME: item.NAME,
                        FEDERATION_ID: item.FEDERATION_ID,
                      });
                    }}
                    style={styles.lowerBtnStyle}>
                    <Feather
                      name="user"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      style={{marginRight: 5}}
                    />
                    <Text style={styles.btnTextStyle}>BOD</Text>
                    <Feather
                      onPress={() => {
                        // navigation.push('CommunityEditMember', {item, from: 'editMember'});
                      }}
                      name="edit"
                      size={14}
                      color="#707070"
                      style={{marginLeft: 5}}
                    />
                  </TouchableOpacity>

                  {/* Members */}
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('CommunityMember', {
                        item,
                        fromWhichScreen: 'group',
                      });
                    }}
                    style={styles.lowerBtnStyle}>
                    <Feather
                      name="users"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      style={{marginRight: 5}}
                    />
                    <Text style={styles.btnTextStyle}>
                      Members : {item.MEMBER_COUNT}{' '}
                    </Text>
                  </TouchableOpacity>

                  {/* Send For Approval */}
                  {loggedInUserDetails.UNIT_ID == item.UNIT_ID &&
                    (item.GROUP_STATUS == 'C' || item.GROUP_STATUS == 'R') && (
                      <TouchableOpacity
                        onPress={() => {
                          console.log('Send for Approval');
                          sendForApprovalHandler(item.ID);
                          // navigation.navigate('CommunityMember', {item, fromWhichScreen: 'group'});
                        }}
                        style={styles.lowerBtnStyle}>
                        <Feather
                          name="users"
                          size={14}
                          color="rgba(0,0,0,0.65)"
                          style={{marginRight: 5}}
                        />
                        <Text style={styles.btnTextStyle}>
                          Send For Approval{' '}
                        </Text>
                      </TouchableOpacity>
                    )}

                  {/* Send For Unit Approval */}
                  {(loggedInUserDetails.GROUP_ID == item.GROUP_ID ||
                    (loggedInUserDetails.GROUP_ID == item.SPONSERED_GROUP &&
                      loggedInUserDetails.GROUP_ID > 0)) &&
                    (item.GROUP_STATUS == 'C' || item.GROUP_STATUS == 'R') && (
                      <TouchableOpacity
                        onPress={() => {
                          console.log('Send for Approval');
                          sendForUnitApprovalHandler(item.ID);
                          // navigation.navigate('CommunityMember', {item, fromWhichScreen: 'group'});
                        }}
                        style={styles.lowerBtnStyle}>
                        <Feather
                          name="users"
                          size={14}
                          color="rgba(0,0,0,0.65)"
                          style={{marginRight: 5}}
                        />
                        <Text style={styles.btnTextStyle}>
                          Send To Unit Director
                        </Text>
                      </TouchableOpacity>
                    )}
                  {/* Fees */}
                  {/* { 
                  (loggedInUserDetails.UNIT_ID == item.UNIT_ID) && ((item.GROUP_STATUS == "C") || (item.GROUP_STATUS == "R"))   &&  
                  <TouchableOpacity
                  onPress={() => {
                    console.log('Fees');
                  }}
                    style={styles.lowerBtnStyle}>
                    <Feather
                      name="users"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      style={{marginRight: 5}}
                    />
                    <Text style={styles.btnTextStyle}>Fees</Text>
                  </TouchableOpacity>} */}

                  {/* Payments */}
                  {/* { 
                  (loggedInUserDetails.UNIT_ID == item.UNIT_ID) && ((item.GROUP_STATUS == "C") || (item.GROUP_STATUS == "R"))   &&  
                  <TouchableOpacity
                  onPress={() => {
                    console.log('Send for Approval');
                  }}
                    style={styles.lowerBtnStyle}>
                    <Feather
                      name="users"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      style={{marginRight: 5}}
                    />
                    <Text style={styles.btnTextStyle}>Payments</Text>
                  </TouchableOpacity>} */}

                  {/* <TouchableOpacity
                    onPress={() => {
                      console.log('downloadCSV');
                      // downloadCSV();
                      // downloadImage();
                      checkPermission();
                    }}
                    style={styles.lowerBtnStyle}>
                    <AntDesign
                      name="download"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      // style={{marginRight: 5}}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      console.log('downloadCSV');
                    }}
                    style={styles.lowerBtnStyle}>
                    <AntDesign
                      name="upload"
                      size={14}
                      color="rgba(0,0,0,0.65)"
                      // style={{marginRight: 5}}
                    />
                  </TouchableOpacity> */}
                </View>
              </View>
            )}
          />
        )}

        <PlusBtn
          onPress={() => {
            navigation.navigate('Community_Create_Groups');
          }}
        />

        {edit.visible && <EditGroup item={edit.item} />}
        {createMemberModal.visible && (
          <AddMemberInGroup
            item={createMemberModal.item}
            onClose={() => {
              setCreateMemberModal({visible: false, item: {}});
            }}
            getGroups={getGroups}
          />
        )}
      </View>
    </View>
  );
};

export default Groups;

const styles = StyleSheet.create({
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginTop: 10,
  },
  btnTextStyle: {fontFamily: 'Poppins-Regular', fontSize: 10},
  containerViewStyle: {
    padding: 10,
    backgroundColor: '#fff',
    // borderColor: PRIMARY_COLOR,
    // borderColor: '#A9A9A9',
    // borderWidth: 0.7,
    borderRadius: BORDER_RADIUS,
    elevation: 7,
  },
  shortNameStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  groupNameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
  lowerBtnStyle: {
    flexDirection: 'row',
    borderWidth: 0.7,
    borderColor: SECONDARY_COLOR,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BORDER_RADIUS - 3,
    marginTop: 10,
  },
});
