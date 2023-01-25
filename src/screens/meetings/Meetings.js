import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  View,
  RefreshControl,
  Dimensions,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import SubHeader from '../../components/SubHeader';
import {
  APIKEY,
  APPLICATION_KEY,
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {apiCallPost} from '../../services/Services';
import moment from 'moment';
import PostShimmering from '../../components/PostShimmering';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {useFocusEffect} from '@react-navigation/native';
import Attendance from './Attendance';
import {useSelector} from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';
import ViewFile from './ViewFile';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import FullScreenLoader from '../../components/FullScreenLoader';
import ImageShower from '../../components/ImageShower';
import CreateMeet from './CreateMeet';
import ViewAttendance from './ViewAttendance';

const {width, height} = Dimensions.get('screen');
const PAGE_SIZE = 6;


const Meetings = ({navigation}) => {

  const flatRef = useRef();

  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);


  const [meetingsData, setMeetingsData] = useState([]);
  const [imageView, setImageView] = useState({visible: false, data: []});
  const [attendanceModal, setAttendanceModal] = useState({
    visible: false,
    meetID: null,
    groupID: null,
  });

  const [viewFile, setViewFile] = useState({
    visible: false,
    uri: null,
  });

  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false); 
  const [viewAttendance, setViewAttendance] = useState({
    visible: false,
    MEETING_ID: null,
    GROUP_ID: null,
  }); 

  const [createMeetingModal, setCreateMeetingModal] = useState(false);


  const [imageShow, setImageShow] = useState({visible: false, item: {}});

  const [loaderAct, setLoaderAct] = useState(false);

  const state = useSelector(state => state.user);
  useEffect(() => {
    console.log('in effect');
    const unsubscribe = navigation.addListener('blur', () => {
      _getMeetings([]);
      console.log('blur gets called');
    });

    return unsubscribe;
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
      _getMeetings();

    }, []),
  );

  const onRefresh = () => {
    // console.log("refreshing called");
    setRefreshing(true);
    setTimeout(() => {
      _getMeetings();
    setRefreshing(false);
    }, 700);
  };

  const _createMeetHandler = useCallback(() => {
    console.log('create meet callback');
    navigation.navigate('CreateMeet_Stack');
  }, []);

  const doIt = arrayJson => {
    let arr = [];
    arrayJson.forEach(item => {
      let p1 = item?.PHOTO1 != null &&  item?.PHOTO1.trim() == '' ? false : true;
      let p2 = item?.PHOTO2 != null &&  item?.PHOTO2.trim() == '' ? false : true;
      let p3 = item?.PHOTO3 != null &&  item?.PHOTO3.trim() == '' ? false : true;
      let p4 = item?.PHOTO4 != null &&  item?.PHOTO4.trim() == '' ? false : true;
      let p5 = item?.PHOTO5 != null &&  item?.PHOTO5.trim() == '' ? false : true;

      // p1 = item?.PHOTO1 == null ?
      if(item?.PHOTO1 == null){
        p1 = false
      }
      if(item?.PHOTO2 == null){
        p2 = false
      }
      if(item?.PHOTO3 == null){
        p3 = false
      }
      if(item?.PHOTO4 == null){
        p4 = false
      }
      if(item?.PHOTO5 == null){
        p5 = false
      }


      let images = [];

      p1
        ? images.push({
            uri: `${BASE_URL}static/groupMeeting/${item.PHOTO1}`,
          })
        : null;
      p2
        ? images.push({
            uri: `${BASE_URL}static/groupMeeting/${item.PHOTO2}`,
          })
        : null;
      p3
        ? images.push({
            uri: `${BASE_URL}static/groupMeeting/${item.PHOTO3}`,
          })
        : null;
      p4
        ? images.push({
            uri: `${BASE_URL}static/groupMeeting/${item.PHOTO4}`,
          })
        : null;
      p5
        ? images.push({
            uri: `${BASE_URL}static/groupMeeting/${item.PHOTO5}`,
          })
        : null;

      arr.push({...item, images});
    });

    return arr;
  };

  console.log('meetingsDate Length', meetingsData.length);

  const _getMeetings = useCallback(async () => {
    try {
      setLoader(true);

      isLoadingRef.current = true;
      pageIndexRef.current = 1;

      let res = await apiCallPost('api/groupMeeting/get', {
        // filter: " AND FEDERATION_ID=7",
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE',
        sortValue: 'desc',
      });

      console.log('\n\n\n\nmeet data', res.data);
      if (res.code === 200) {
        
          console.log('\n\nmeeting count', res.count);


          let arr = doIt(res.data);
          setMeetingsData(arr);
          isLoadingRef.current = false;
          let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
          lastPageIndexRef.current = lastPageNumber;
          return;
        

        // console.log('\n\nmeeting count', res.count);
        // let arr = doIt(res.data);
        // setMeetingsData([...meetingsData, ...arr]);
        // moreLoadRef.current = false
        // let lastIDX = Math.ceil(res.count / 10);
        // setLastIndex(lastIDX);
      }
      // console.log("meetings",res);
    } catch (error) {
      console.error('erroe while getting meeting', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  }, [meetingsData]);


  const loadMoreMeetings = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;

    let res = await apiCallPost('api/groupMeeting/get', {
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      sortKey: 'id',
      sortValue: 'desc',
    });

    let meetArray = doIt(res.data);
    let arr = [...meetingsData, ...meetArray];
    setMeetingsData(arr);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  function getUrlExtension(url) {
    return url.split(/[#?]/)[0].split('.').pop().trim();
  }

  const downloadViewFile = async fileName => {

    try {
      setLoaderAct(true);
      // first download file
      const url =
        'http://giantsdemo.uvtechsoft.com:8928/static/groupMeeting/' + fileName;

      const extension = getUrlExtension(url);
      // const {config, fs} = RNFetchBlob;
      // let RootDir = fs.dirs.DownloadDir;
      // let localFile2 = RootDir + 'temporaryfile.' + extension;
      // Feel free to change main path according to your requirements.
      const localFile = `${RNFS.DocumentDirectoryPath}/temporaryfile.${extension}`;
      const options = {
        fromUrl: url, 
        toFile: localFile,
        headers: {
          APIKEY: APIKEY,
          APPLICATION_KEY: APPLICATION_KEY,
          'deviceid': global.deviceId,
          'supportKey': global.support_key,
          'Token': global.token,
        }};
        console.log("\n\nurl of file:",url);
        console.log("options object:",options);
        console.log("options object:",options.headers);
        console.log("localfile",localFile);
        // console.log("localfile2",localFile2);
      RNFS.downloadFile(options)
        .promise.then(() => {
          // setLoaderAct(false);
          console.log("file downloaded successfully");
          FileViewer.open(localFile)
        })
        .then(() => {
          // () => FileViewer.open(localFile)
          setLoaderAct(false);
          console.log('file downloaded and showed successfully');
        })
        .catch(error => {
          setLoaderAct(false);
          console.error('file download error', error);
        });
    } catch (error) {
      setLoaderAct(false);
      console.log('directory error', error);
    }

    // show file
  };


  const imagePressHandler = useCallback((item) => {
    let temp = [];

    item.PHOTO1 && item?.PHOTO1.trim() != ''
      ? temp.push({
          uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO1,
          descrip: item.DESCRIPTION1
        })
      : null;

      item.PHOTO2 && item?.PHOTO2.trim() != ''
      ? temp.push({
          uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO2,
          descrip: item.DESCRIPTION2
        })
      : null;

    item.PHOTO3 && item?.PHOTO3.trim() != ''
      ? temp.push({
          uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO3,
          descrip: item.DESCRIPTION3
        })
      : null;

      item.PHOTO4 && item?.PHOTO4.trim() != ''
      ? temp.push({
          uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO4,
          descrip: item.DESCRIPTION4
        })
      : null;

      item.PHOTO5 && item?.PHOTO5.trim() != ''
      ? temp.push({
          uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO5,
          descrip: item.DESCRIPTION5
        })
      : null;

    setImageView({visible: true, data: temp});
  },[meetingsData,imageView]);



  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreMeetings(pageIndexRef.current);
    }
  }

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        <View
          style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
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
        </View>
      ),
    [footerLoader],
  )

  const _renderItem = useCallback(
    ({item, index}) => {
      return (
        <View style={{width: '100%'}}>
          <View
            style={styles.containerView}>
            {/* Subject Row */}
            <View
              style={styles.subjectRowView}>
              <Text
                style={styles.meetingSubText}>
                {item.MEETING_SUB}
              </Text>
              {item.MINUTES == ''  ? (
                <Feather
                  onPress={() => {
                    navigation.navigate('EditMeet_Stack', {item, from: 'editMeet'});
                  }}
                  style={{alignSelf: 'center'}}
                  name="edit"
                  size={24}
                  color="#707070"
                />
              ) : null}
            </View>

            {/* Time Row */}
            <View
              style={{
                paddingHorizontal: 10,
              }}>
              <View
                style={styles.timeRowView}>
                <View style={styles.timeViewLeftSide}>
                  <Feather name="calendar" size={21} color="#FF7A7A" />
                  <Text style={styles.timeTextStyle}>
                    {moment(item.DATE).format('DD MMM YYYY')}
                  </Text>
                </View>
                <View
                  style={styles.timeViewRightSide}>
                  <Feather name="clock" size={21} color="#FF7A7A" />
                  <Text style={styles.timeTextStyle}>
                    {moment('2000-11-01' + ' ' + item.FROM_TIME).format(
                      'h:mm A',
                    )}
                    To
                    {moment('2000-11-01' + ' ' + item.TO_TIME).format('h:mm A')}
                  </Text>
                </View>
              </View>
              <View
                style={styles.venueView}>
                <Ionicons name="location-outline" size={21} color="#FF7A7A" />
                <Text style={styles.venueText}>{item.VENUE}</Text>
              </View>
            </View>

            <View
              style={styles.grpView}>
              <Text
                style={styles.grpNameStyle}>
                {item.GROUP_NAME}
              </Text>

              <Text
                style={styles.meetingNumberText}>
                {item.MEETING_NUMBER}
              </Text>
            </View>

            {/* Post text */}
            <View>
              <Text
                style={styles.postText}>
                {item.AGENDA}
              </Text>
            </View>

            {/* Image Carousel */}

            <View style={{paddingHorizontal: 10}}>
              {item?.PHOTO1 && item.PHOTO1.trim() ? (
                <TouchableOpacity
                  onPress={() => imagePressHandler(item)}>
                  <Image
                    source={{
                      uri:
                        `${BASE_URL}static/groupMeeting/` +
                        item.PHOTO1,
                    }}
                    style={styles.imageSliderStyle}
                  />
                  {item.images.length - 1 != 0 && (
                    <View
                      style={styles.imageCountView}>
                      <Text style={{fontWeight: 'bold', color: '#FFF'}}>
                        {'+'} {item.images.length - 1}
                      </Text>
                    </View>
                  )}

                </TouchableOpacity>
              ) : null}
            </View>

            {/* After Meet Description */}
            <View style={{paddingVertical: 10}}>
              <Text
                style={styles.minuteTextStyle}>
                {/* {item.HASHTAGS} */}
                {item.MINUTES}
              </Text>
            </View>

            {/* Response Icons */}
            {  (item.MINUTES == null || item.MINUTES == '')  &&
              (global.roleName == 'Federation President' ||
                global.roleName == 'Group President' ||
                global.roleName == 'Unit Director') && (
                <View
                  style={styles.responseIconView}>
                  <TouchableOpacity
                    meetID={attendanceModal.meetID}
                    onPress={() => {
                      console.log('\n\n\n\nHHHHHHHHHHHHHHHHHH',item);
                      setAttendanceModal({visible: true, meetID: item.ID, groupID: item.GROUP_ID});
                    }}
                    style={{
                      flexDirection: 'row',
                    }}>
                    <AntDesign
                      name="checkcircleo"
                      size={16}
                      color="rgba(0,0,0,0.65)"
                      style={{paddingRight:5}}
                    />
                    <Text style={{color: 'rgba(0,0,0,0.65)',  fontFamily: 'Poppins-Regular', fontSize: 12}}>
                      Mark Attendance
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('EditMeet_Stack', {item, from: 'uploadMinutes'});
                    }}
                    style={{
                      flexDirection: 'row',
                    }}>
                    <AntDesign
                      name="upload"
                      size={16}
                      color="rgba(0,0,0,0.65)"
                      style={{paddingRight:5}}
                    />
                    <Text style={{color: 'rgba(0,0,0,0.65)', fontFamily: 'Poppins-Regular', fontSize: 12}}>
                      Upload Minutes
                    </Text>
                  </TouchableOpacity>
                </View>
              )}


              {/* {View Attendance} */}
              {item.MINUTES != '' && (global.roleName == 'Federation President' ||
                global.roleName == 'Group President' ||
                global.roleName == 'Unit Director')  && (<Text style={{color: '#1890ff',fontSize: 12, paddingHorizontal: 10}} onPress={() => setViewAttendance({visible: true, MEETING_ID: item.ID, GROUP_ID: item.GROUP_ID})}>View Attendace</Text>)}

            {/* PDF Attachments */}
            {item.MINUTES != '' && (
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-end',
                  marginBottom: 10,
                }}>
                {item?.PDF1?.trim() ? (
                  <>
                    <Entypo
                      name="attachment"
                      size={17}
                      color="#000000A6"
                      style={{paddingRight: 4}}
                      onPress={() => {
                        console.log('my pdf');
                        downloadViewFile(item.PDF1);
                      }}
                    />
                    <Text
                      onPress={() => {
                        console.log('my pdf');
                        downloadViewFile(item.PDF1);
                      }}
                      style={[styles.detailTextStyle, {marginRight: 5}]}>
                      View File 1
                    </Text>
                  </>
                ) : null}

                { item?.PDF2?.trim() ? (
                  <>
                    <Entypo
                      name="attachment"
                      size={17}
                      color="#000000A6"
                      style={{paddingRight: 4}}
                      onPress={() => {
                        console.log('my pdf');
                        downloadViewFile(item.PDF2);
                      }}
                    />
                    <Text
                    onPress={() => {
                      console.log('my pdf');
                      downloadViewFile(item.PDF2);
                    }}
                    style={styles.detailTextStyle}>View File 2</Text>
                  </>
                ) : null}
              </View>
            )}
          </View>
        </View>
      );
    },
    [meetingsData]
  );

  return (
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header getOut={() => {navigation.navigate('Login')}} />
      { loader == false && global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader title="Meetings" onPress={() => {setCreateMeetingModal(true)}} />
      ) : null}
      {attendanceModal.visible && meetingsData.length >0 &&(
        <Attendance
          meetID={attendanceModal.meetID}
          groupID={attendanceModal.groupID}
          onClose={() => setAttendanceModal({visible: false, meetID: null, groupID: null})}
        />
      )}



      {viewAttendance.visible && meetingsData.length >0 &&(
        <ViewAttendance
          MEETING_ID={viewAttendance.MEETING_ID}
          GROUP_ID={viewAttendance.GROUP_ID}
          onClose={() => setViewAttendance({visible: false, MEETING_ID: null, GROUP_ID: null })}
        />
      )}



      <View style={{flex:1, padding: 10}}>
        {loaderAct && <FullScreenLoader/>}

        { loader ? (<PostShimmering/>) :  <FlatList
          data={meetingsData}
          ref={flatRef}
          initialNumToRender={7}
          // estimatedItemSize={644}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: 180}}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.4}
          ListFooterComponent={ListFooterComponent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={_renderItem}
        />}
      </View>

      {viewFile.visible && (
        <ViewFile
          onClose={() => setViewFile({visible: false, uri: null})}
          fileUri={viewFile.uri}
        />
      )}

      {imageView.visible && (<ImageShower data={imageView.data} onClose={() => setImageView({visible: false, data:[]})} />)}

      {createMeetingModal && (<CreateMeet _getMeetings={_getMeetings} onClose={()=> setCreateMeetingModal(false)} />)}

    </View>
  );
};

export default Meetings;

const styles = StyleSheet.create({
  containerView: {
    marginHorizontal: 10,
    marginTop: 10,
    backgroundColor: '#FFF',
    borderRadius: BORDER_RADIUS,
  },
  meetingNumberText: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: '#FF7A7A',
    paddingRight: 10,
  },
  venueText:{marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
  responseIconView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 14,
  },
  timeRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subjectRowView: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 9,
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: "#F3f"
  },
  venueView: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
  },
  meetingSubText:{
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#2E2E2E',
  },
  timeViewRightSide: {
    flexDirection: 'row',
    marginLeft: 28,
    alignItems: 'center',
  },
  minuteTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#828282',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  timeViewLeftSide: {flexDirection: 'row', alignItems: 'center'},
  timeTextStyle: {marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
  grpView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 10,
  },
  grpNameStyle: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
  },
  postText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#828282',
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 14,
  },
  imageCountView: {
    height: 60,
    width: 60,
    backgroundColor: '#33333370',
    borderRadius: 30,
    position: 'absolute',
    bottom: height * 0.17,
    right: width * 0.38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userImageStyle: {
    height: 88,
    width: 88,
    borderRadius: 44,
    marginVertical: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#000',
  },
  userNameStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 20,
    color: 'blue',
    color: '#2E2E2E',
  },
  userRoleStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 18,
    color: '#2E2E2E',
  },
  userPostStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#707070',
  },
  imageSliderStyle: {
    width: width * 0.85,
    height: height * 0.4,
    borderRadius: BORDER_RADIUS,
    borderWidth: 1,
    borderColor: '#707070',
  },
  detailTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000000A6',
  },
});
