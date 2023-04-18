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
  TextInput,
  
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import {
  APIKEY,
  APPLICATION_KEY,
  BACKGROUND_COLOR,
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  PAGE_SIZE,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {apiCallPost, apiCallPut} from '../../services/Services';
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
import AnimatedPlusBtn from '../../components/AnimatedPlusBtn';
import {toast} from '../../global/GlobalFunctions';
import MeetFilter from './MeetFilter';
import {ScrollView} from 'react-native';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import {FlashList} from '@shopify/flash-list';
import ReadText from '../../components/ReadText';
import RenderItem from './RenderItem';
import Animated, { Easing, Extrapolate, interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Invitee from './Invitee';
import { useTheme } from 'react-native-paper';

const {width, height} = Dimensions.get('screen');
// const PAGE_SIZE = 5;

const Meetings = ({navigation}) => {
  const flatRef = useRef();
  const scaleX = useSharedValue(1);

  const { colors } = useTheme();

  console.log('colorssssss' , colors && colors?.myOwnColor);

  const [date, setDate] = useState({
    fromDate: null,
    toDate: null,
  });

  const [fedList, setFedList] = useState([]);

  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedVenues, setSelectedVenues] = useState([]);

  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [filterModal, setFilterModal] = useState(false);

  const [searchState, setSearchState] = useState({
    searchInput: '',
    searchText: [],
  });

  const [searchVisible, setSearchVisible] = useState(false);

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

  const [inviteeModal, setInviteeModal] = useState({visible: false, data: null});

  const [createMeetingModal, setCreateMeetingModal] = useState(false);

  const [loaderAct, setLoaderAct] = useState(false);

  const state = useSelector(state => state.user);
  useEffect(() => {
    console.log('in effect');
    getFedList();
    const unsubscribe = navigation.addListener('blur', () => {
      _getMeetings([]);
      setSearchState({searchInput: '', searchText: []});
      setSelectedGroups([]);
      setSelectedUnits([]);
      setSelectedFed([]);
      setSelectedVenues([]);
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

  const sty = useAnimatedStyle(() => {
    let rotateX = interpolate(scaleX.value, [1, 1.4], [0, -205], {
      Extrapolate: Extrapolate.CLAMP,
    });
    let right = interpolate(scaleX.value, [1, 1.4], [20, 40], {
      Extrapolate: Extrapolate.CLAMP,
    });

    let bottom = interpolate(scaleX.value, [1, 1.4], [20, 40], {
      Extrapolate: Extrapolate.CLAMP,
    });
    return {
      right,
      bottom,
      transform: [
        {scale: scaleX.value},
        {rotate: `${rotateX}deg`},
        // {translateX},
        // {translateY},
      ],
    };
  });

  const animate = async () => {
    scaleX.value = withTiming(
      1.7,
      {
        duration: 700,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      e => {
        runOnJS(_createMeetHandler)();
        console.log('animation complete', e);
        // scaleX.value = 1;
      },
    );
  };

  const onRefresh = () => {
    // console.log("refreshing called");
    setRefreshing(true);
    setSearchState({searchInput: '', searchText: []});
    setSelectedGroups([]);
    setSelectedUnits([]);
    setSelectedFed([]);
    setSelectedVenues([]);
    setDate({fromDate: null, toDate: null});
    setTimeout(() => {
      _getMeetings();
      setRefreshing(false);
    }, 700);
  };

  const getFedList = async () => {
    let res = await apiCallPost('api/federation/get', {
      filter: ' AND STATUS=1',
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    if (res.code === 200) {
      setFedList(res.data);
    }
  };

  const _createMeetHandler = useCallback(() => {
    console.log('create meet callback');
    setCreateMeetingModal(true);
    // navigation.navigate('CreateMeet_Stack');
  }, []);

  const doIt = arrayJson => {
    let arr = [];
    arrayJson.forEach(item => {
      let p1 = item?.PHOTO1 != null && item?.PHOTO1.trim() == '' ? false : true;
      let p2 = item?.PHOTO2 != null && item?.PHOTO2.trim() == '' ? false : true;
      let p3 = item?.PHOTO3 != null && item?.PHOTO3.trim() == '' ? false : true;
      let p4 = item?.PHOTO4 != null && item?.PHOTO4.trim() == '' ? false : true;
      let p5 = item?.PHOTO5 != null && item?.PHOTO5.trim() == '' ? false : true;

      // p1 = item?.PHOTO1 == null ?
      if (item?.PHOTO1 == null) {
        p1 = false;
      }
      if (item?.PHOTO2 == null) {
        p2 = false;
      }
      if (item?.PHOTO3 == null) {
        p3 = false;
      }
      if (item?.PHOTO4 == null) {
        p4 = false;
      }
      if (item?.PHOTO5 == null) {
        p5 = false;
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

  const deleteMeet = useCallback(async item => {
    try {
      let body = {
        AGENDA: item.AGENDA,
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        CREATOR_ID: item.CREATOR_ID,
        CREATOR_NAME: item.CREATOR_NAME,
        DATE: item.DATE,
        DESCRIPTION1: item.DESCRIPTION1,
        DESCRIPTION2: item.DESCRIPTION2,
        DESCRIPTION3: item.DESCRIPTION3,
        DESCRIPTION4: item.DESCRIPTION4,
        DESCRIPTION5: item.DESCRIPTION5,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        FROM_TIME: item.FROM_TIME,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        ID: item.ID,
        INVITEES: item.INVITEES,
        IS_DELETED: true,
        MEETING_ATTENDANCE: item.MEETING_ATTENDANCE,
        MEETING_NUMBER: item.MEETING_NUMBER,
        MEETING_SUB: item.MEETING_SUB,
        MINUTES: item.MINUTES,
        PDF1: item.PDF1,
        PDF2: item.PDF2,
        PHOTO1: item.PHOTO1,
        PHOTO2: item.PHOTO2,
        PHOTO3: item.PHOTO3,
        PHOTO4: item.PHOTO4,
        PHOTO5: item.PHOTO5,
        READ_ONLY: item.READ_ONLY,
        STATUS: item.STATUS,
        TO_TIME: item.TO_TIME,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        VENUE: item.VENUE,
        WEB_LATEST_NEWS_STATUS: item.WEB_MEETING_STATUS,
        WEB_MEETING_STATUS: item.WEB_MEETING_STATUS,
      };
      let res = await apiCallPut('api/groupMeeting/update', body);
      console.log('api/groupMeeting/update', res);
      if (res.code == 200) {
        toast('Meeting Deleted Successfully');

        setMeetingsData(prev => {
          let updatedList = prev.filter((elem, index) => {
            return elem.ID != item.ID;
          });

          return updatedList;
        });
      }
    } catch (error) {
      console.error('Meeting Delete method', error);
    }
  }, []);

  const _getMeetings = useCallback(
    async (
      searchTextArray,
      selectedFd,
      selectedUnt,
      selectedGrp,
      selectedVns,
      selectedDates,
    ) => {
      console.log('date params in get meeting', selectedDates);
      if (selectedDates) {
        console.log('date states', date);
        console.log('toDateeeeeddddddddddddddee', date.toDate);
      }
      try {
        setLoader(true);

        isLoadingRef.current = true;
        pageIndexRef.current = 1;

        let searchFilter = '';
        let temp = '';

        if (searchTextArray?.length >= 1) {
          searchFilter = ' AND ';

          for (let i = 0; i < searchTextArray.length; i++) {
            if (i == searchTextArray.length - 1) {
              temp =
                temp +
                ` MEETING_SUB like '%${searchTextArray[i]}%' OR VENUE like '%${searchTextArray[i]}%' OR AGENDA like '%${searchTextArray[i]}%' OR MINUTES like '%${searchTextArray[i]}%'`;
              break;
            }
            temp =
              temp +
              ` MEETING_SUB like '%${searchTextArray[i]}%' OR VENUE like '%${searchTextArray[i]}%' OR AGENDA like '%${searchTextArray[i]}%' OR MINUTES like '%${searchTextArray[i]}%' OR`;
          }
          searchFilter = searchFilter + '(' + temp + ')';
        }

        let selectedGroupsFilter = ' AND ';
        let temp2 = '';
        if (selectedGrp?.length >= 1) {
          console.log('in selected group condition', selectedGrp);
          for (let i = 0; i < selectedGrp.length; i++) {
            if (i == selectedGrp.length - 1) {
              temp2 = temp2 + ` GROUP_NAME like '%${selectedGrp[i]}%'`;
              break;
            }

            temp2 = temp2 + ` GROUP_NAME like '%${selectedGrp[i]}%' OR`;
          }

          selectedGroupsFilter = selectedGroupsFilter + '(' + temp2 + ')';
        }

        let selectedUnitsFilter = ' AND ';
        let temp3 = '';
        if (selectedUnt?.length >= 1) {
          console.log('in selected group condition', selectedUnt);
          for (let i = 0; i < selectedUnt.length; i++) {
            if (i == selectedUnt.length - 1) {
              temp3 = temp3 + ` UNIT_NAME like '%${selectedUnt[i]}%'`;
              break;
            }

            temp3 = temp3 + ` UNIT_NAME like '%${selectedUnt[i]}%' OR`;
          }

          selectedUnitsFilter = selectedUnitsFilter + '(' + temp3 + ')';
        }

        let selectedFedFilter = ' AND ';
        let temp4 = '';
        if (selectedFd?.length >= 1) {
          console.log('in selected federation condition', selectedFd);
          for (let i = 0; i < selectedFd.length; i++) {
            if (i == selectedFd.length - 1) {
              temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFd[i]}%'`;
              break;
            }

            temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFd[i]}%' OR`;
          }

          selectedFedFilter = selectedFedFilter + '(' + temp4 + ')';
        }

        let selectedVenuesFilter = ' AND ';
        let temp5 = '';
        if (selectedVns?.length >= 1) {
          console.log('in selected VENUE condition', selectedVns);
          for (let i = 0; i < selectedVns.length; i++) {
            if (i == selectedVns.length - 1) {
              temp5 = temp5 + ` VENUE like '%${selectedVns[i]}%'`;
              break;
            }

            temp5 = temp5 + ` VENUE like '%${selectedVns[i]}%' OR`;
          }

          selectedVenuesFilter = selectedVenuesFilter + '(' + temp5 + ')';
        }

        let dateFilter = '';
        if (selectedDates && date.fromDate != null && date.toDate != null) {
          dateFilter = ` AND ( (DATE BETWEEN '${moment(date.fromDate).format(
            'YYYY-MM-DD',
          )} 00:00:00' AND '${moment(date.toDate).format(
            'YYYY-MM-DD',
          )} 23:59:59') )`;
        }

        let res = await apiCallPost('api/groupMeeting/get', {
          // filter: " AND FEDERATION_ID=7",
          filter:
            '' +
            (searchTextArray?.length == 0 ? '' : searchFilter) +
            (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
            (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
            (selectedFd?.length >= 1 ? selectedFedFilter : '') +
            (selectedVns?.length >= 1 ? selectedVenuesFilter : '') +
            (date.toDate != null ? dateFilter : '') +
            ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P'))`,
          pageIndex: 1,
          pageSize: PAGE_SIZE,
          sortKey: 'DATE',
          sortValue: 'desc',
        });
        console.log('search filter', searchFilter);
        // console.log('\n\n\n\nmeet res', res);
        if (res.code === 200) {
          console.log('\n\nmeeting count', res.count);

          let arr = doIt(res.data);
          setMeetingsData(arr);
          isLoadingRef.current = false;
          let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
          lastPageIndexRef.current = lastPageNumber;
          return;
        }
        // console.log("meetings",res);
      } catch (error) {
        console.error('erroe while getting meeting', error);
      } finally {
        setLoader(false);
        setFooterLoader(false);
      }
    },
    [meetingsData, selectedGroups, date.toDate],
  );

  const loadMoreMeetings = async pageIndex => {
    try {
      setFooterLoader(true);
      isLoadingRef.current = true;

      let searchFilter = ' AND';
      let temp = '';
      // console.log('arrrrr', searchState.searchText);
      if (searchState.searchText.length >= 1) {
        for (let i = 0; i < searchState.searchText.length; i++) {
          if (i == searchState.searchText.length - 1) {
            temp =
              temp +
              ` MEETING_SUB like '%${searchState.searchText[i]}%' OR VENUE like '%${searchState.searchText[i]}%'`;
            break;
          }
          temp =
            temp +
            ` MEETING_SUB like '%${searchState.searchText[i]}%' OR VENUE like '%${searchState.searchText[i]}%' OR`;
        }
      }
      searchFilter = searchFilter + temp;

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      console.log('selected groups length', selectedGroups.length);
      console.log('selected groups data', selectedGroups);
      if (selectedGroups.length >= 1) {
        console.log('in selected group condition', selectedGroups);
        for (let i = 0; i < selectedGroups.length; i++) {
          if (i == selectedGroups.length - 1) {
            temp =
              temp +
              ` MEETING_SUB like '%${selectedGroups[i]}%' OR VENUE like '%${selectedGroups[i]}%' OR AGENDA like '%${selectedGroups[i]}%' OR MINUTES like '%${selectedGroups[i]}%'`;
            break;
          }
          temp =
            temp +
            ` MEETING_SUB like '%${selectedGroups[i]}%' OR VENUE like '%${selectedGroups[i]}%' OR AGENDA like '%${selectedGroups[i]}%' OR MINUTES like '%${selectedGroups[i]}%' OR`;
        }

        selectedGroupsFilter = selectedGroupsFilter + '(' + temp2 + ')';
      }

      let selectedUnitsFilter = ' AND ';
      let temp3 = '';
      if (selectedUnits?.length >= 1) {
        console.log('in selected units condition', selectedUnits);
        for (let i = 0; i < selectedUnits.length; i++) {
          if (i == selectedUnits.length - 1) {
            temp3 = temp3 + ` UNIT_NAME like '%${selectedUnits[i]}%'`;
            break;
          }

          temp3 = temp3 + ` UNIT_NAME like '%${selectedUnits[i]}%' OR`;
        }

        selectedUnitsFilter = selectedUnitsFilter + '(' + temp3 + ')';
      }

      let selectedFedFilter = ' AND ';
      let temp4 = '';
      if (selectedFed?.length >= 1) {
        console.log('in selected federation condition', selectedFed);
        for (let i = 0; i < selectedFed.length; i++) {
          if (i == selectedFed.length - 1) {
            temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFed[i]}%'`;
            break;
          }

          temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFed[i]}%' OR`;
        }

        selectedFedFilter = selectedFedFilter + '(' + temp4 + ')';
      }

      let selectedVenuesFilter = ' AND ';
      let temp5 = '';
      if (selectedVenues?.length >= 1) {
        console.log('in selected VENUE condition', selectedVenues);
        for (let i = 0; i < selectedVenues.length; i++) {
          if (i == selectedVenues.length - 1) {
            temp5 = temp5 + ` VENUE like '%${selectedVenues[i]}%'`;
            break;
          }

          temp5 = temp5 + ` VENUE like '%${selectedVenues[i]}%' OR`;
        }

        selectedVenuesFilter = selectedVenuesFilter + '(' + temp5 + ')';
      }

      let dateFilter = '';
      if (date.fromDate != null && date.toDate != null) {
        dateFilter = ` AND ( (DATE BETWEEN '${moment(date.fromDate).format(
          'YYYY-MM-DD',
        )} 00:00:00' AND '${moment(date.toDate).format(
          'YYYY-MM-DD',
        )} 23:59:59') )`;
      }

      let res = await apiCallPost('api/groupMeeting/get', {
        filter:
          '' +
          (searchState.searchText.length == 0 ? '' : searchFilter) +
          (selectedGroups.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnits.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFed.length >= 1 ? selectedFedFilter : '') +
          (selectedVenues.length >= 1 ? selectedVenuesFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          +(date.toDate != null ? dateFilter : '') +
          ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P'))`,
        // filter: searchTextArray?.length == 0 ? '' : searchFilter + selectedGroups.length>=1 ? selectedGroupsFilter : '' ,
        pageIndex: pageIndex,
        pageSize: PAGE_SIZE,
        sortKey: 'id',
        sortValue: 'desc',
      });

      if (res.code == 200) {
        let meetArray = doIt(res.data);
        let arr = [...meetingsData, ...meetArray];
        setMeetingsData(arr);
        isLoadingRef.current = false;
        setFooterLoader(false);
      }
    } catch (error) {
      console.error('load more ', error);
    } finally {
      setFooterLoader(false);
    }
  };

  function getUrlExtension(url) {
    return url.split(/[#?]/)[0].split('.').pop().trim();
  }

  const downloadViewFile = async fileName => {
    try {
      setLoaderAct(true);
      // first download file
      // const url =
      // 'http://giantsdemo.uvtechsoft.com:8928/static/groupMeeting/' + fileName;

      const url = `${BASE_URL}static/groupMeeting/${fileName}`;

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
          deviceid: global.deviceId,
          supportKey: global.support_key,
          Token: global.token,
        },
      };
      console.log('\n\nurl of file:', url);
      console.log('options object:', options);
      console.log('options object:', options.headers);
      console.log('localfile', localFile);
      // console.log("localfile2",localFile2);
      RNFS.downloadFile(options)
        .promise.then(() => {
          // setLoaderAct(false);
          console.log('file downloaded successfully');
          FileViewer.open(localFile);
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

  const imagePressHandler = useCallback(
    item => {
      let temp = [];

      item.PHOTO1 && item?.PHOTO1.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO1,
            descrip: item.DESCRIPTION1,
          })
        : null;

      item.PHOTO2 && item?.PHOTO2.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO2,
            descrip: item.DESCRIPTION2,
          })
        : null;

      item.PHOTO3 && item?.PHOTO3.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO3,
            descrip: item.DESCRIPTION3,
          })
        : null;

      item.PHOTO4 && item?.PHOTO4.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO4,
            descrip: item.DESCRIPTION4,
          })
        : null;

      item.PHOTO5 && item?.PHOTO5.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupMeeting/' + item.PHOTO5,
            descrip: item.DESCRIPTION5,
          })
        : null;

      setImageView({visible: true, data: temp});
    },
    [meetingsData, imageView],
  );

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreMeetings(pageIndexRef.current);
    }
  };

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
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
  );

  // console.log('hi',meetingsData);
  console.log('userid', global.userID);
  const _renderItem = useCallback(
    ({item, index}) => {
      return (
        <View style={{width: '100%'}}>
          <View style={styles.containerView}>
            {/* Subject Row */}
            <View style={styles.subjectRowView}>
              {/* <Text style={styles.meetingSubText}>{item.MEETING_SUB}</Text> */}
              <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
                {`<div>${item.MEETING_SUB}</div>`}
              </MathJaxSvg>
              {/* 3 Dot code started */}
              {GET_USER_REF?.current.ID == item.MEMBER_ID && (
                <Entypo
                  onPress={() => {
                    setT3Dot(!t3Dot);
                  }}
                  name="dots-three-vertical"
                  color={'#000'}
                  size={20}
                />
              )}

              {t3Dot && (
                <View style={styles.t3Dotview}>
                  {deleteLoader ? (
                    <ActivityIndicator size={'small'} color="#1890ff" />
                  ) : (
                    <AntDesign
                      onPress={async () => {
                        try {
                          setDeleteLoader(true);
                          // await _deletePostHandler(item, item.ID);
                        } catch (e) {
                          console.error('dele err', e);
                        } finally {
                          setDeleteLoader(false);
                          setT3Dot(false);
                        }
                      }}
                      name="delete"
                      size={28}
                      color={'red'}
                    />
                  )}
                  {item.MINUTES == '' && item.CREATOR_ID === global.userID ? (
                    <Feather
                      onPress={() => {
                        navigation.navigate('EditMeet_Stack', {
                          item,
                          from: 'editMeet',
                        });
                      }}
                      style={{alignSelf: 'center'}}
                      name="edit"
                      size={22}
                      color="#707070"
                    />
                  ) : null}
                </View>
              )}

              {/* 3 Dot code finished */}

              {item.MINUTES == '' && item.CREATOR_ID === global.userID ? (
                <Feather
                  onPress={() => {
                    navigation.navigate('EditMeet_Stack', {
                      item,
                      from: 'editMeet',
                    });
                  }}
                  style={{alignSelf: 'center'}}
                  name="edit"
                  size={22}
                  color="#707070"
                />
              ) : null}
            </View>

            {/* Time Row */}
            <View
              style={{
                paddingHorizontal: 10,
              }}>
              <View style={styles.timeRowView}>
                <View style={styles.timeViewLeftSide}>
                  <Feather name="calendar" size={13} color="#FF7A7A" />
                  <Text style={styles.timeTextStyle}>
                    {moment(item.DATE).format('DD MMM YYYY')}
                  </Text>
                </View>
                <View style={styles.timeViewRightSide}>
                  <Feather name="clock" size={13} color="#FF7A7A" />
                  <Text style={styles.timeTextStyle}>
                    {moment('2000-11-01' + ' ' + item.FROM_TIME).format(
                      'h:mm A',
                    )}{' '}
                    To{' '}
                    {moment('2000-11-01' + ' ' + item.TO_TIME).format('h:mm A')}
                  </Text>
                </View>
              </View>
              <View style={styles.venueView}>
                <Ionicons name="location-outline" size={13} color="#FF7A7A" />
                <Text style={styles.venueText}>{item.VENUE}</Text>
              </View>
            </View>

            <View style={styles.grpView}>
              <Text style={styles.grpNameStyle}>{item.GROUP_NAME}</Text>

              <Text style={styles.meetingNumberText}>
                {item.MEETING_NUMBER}
              </Text>
            </View>

            {/* Post text */}
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 10,
              }}>
              {/* <Text style={styles.postText}>{item.AGENDA}</Text> */}

              <ReadText text={item.AGENDA} />

              {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
                {`<div>${item.AGENDA}</div>`}
              </MathJaxSvg> */}
            </View>

            {/* Image Carousel */}

            <View style={{paddingHorizontal: 10}}>
              {item?.PHOTO1 && item.PHOTO1.trim() ? (
                <TouchableOpacity
                  style={{width: '100%', height: deviceHeight * 0.4}}
                  onPress={() => imagePressHandler(item)}>
                  <Image
                    source={{
                      uri: `${BASE_URL}static/groupMeeting/` + item.PHOTO1,
                    }}
                    style={[
                      styles.imageSliderStyle,
                      {height: '100%', width: '100%'},
                    ]}
                  />
                  {item.images.length - 1 != 0 && (
                    <View style={styles.imageCountView}>
                      <Text style={{fontWeight: 'bold', color: '#FFF'}}>
                        {'+'} {item.images.length - 1}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ) : null}
            </View>

            {/* After Meet Description */}
            <View
              style={{
                paddingVertical: 10,
                paddingHorizontal: 10,
                paddingBottom: 10,
              }}>
              {/* <Text style={styles.minuteTextStyle}>
                {item.MINUTES}
              </Text> */}

              <ReadText text={item.MINUTES} />

              {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
                {`<div>${item.MINUTES}</div>`}
              </MathJaxSvg> */}
            </View>

            {/* Response Icons */}
            {(item.MINUTES == null || item.MINUTES == '') &&
              global.userID == item.CREATOR_ID && (
                <View style={styles.responseIconView}>
                  <TouchableOpacity
                    meetID={attendanceModal.meetID}
                    onPress={() => {
                      console.log('\n\n\n\nHHHHHHHHHHHHHHHHHH', item);
                      setAttendanceModal({
                        visible: true,
                        meetID: item.ID,
                        groupID: item.GROUP_ID,
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                    }}>
                    <AntDesign
                      name="checkcircleo"
                      size={16}
                      color="rgba(0,0,0,0.65)"
                      style={{paddingRight: 5}}
                    />
                    <Text
                      style={{
                        color: 'rgba(0,0,0,0.65)',
                        fontFamily: 'Poppins-Regular',
                        fontSize: 12,
                      }}>
                      Mark Attendance
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('EditMeet_Stack', {
                        item,
                        from: 'uploadMinutes',
                      });
                    }}
                    style={{
                      flexDirection: 'row',
                    }}>
                    <AntDesign
                      name="upload"
                      size={16}
                      color="rgba(0,0,0,0.65)"
                      style={{paddingRight: 5}}
                    />
                    <Text
                      style={{
                        color: 'rgba(0,0,0,0.65)',
                        fontFamily: 'Poppins-Regular',
                        fontSize: 12,
                      }}>
                      Upload Minutes
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

            {/* {View Attendance} */}
            {item.MINUTES != '' && global.memberRole != 'Member' && (
              <Text
                style={{
                  color: '#1890ff',
                  fontSize: 12,
                  paddingHorizontal: 10,
                }}
                onPress={() =>
                  setViewAttendance({
                    visible: true,
                    MEETING_ID: item.ID,
                    GROUP_ID: item.GROUP_ID,
                  })
                }>
                View Attendace
              </Text>
            )}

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

                {item?.PDF2?.trim() ? (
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
                      style={styles.detailTextStyle}>
                      View File 2
                    </Text>
                  </>
                ) : null}
              </View>
            )}
          </View>
        </View>
      );
    },
    [meetingsData],
  );
  // console.log('searchState', searchState.searchInput);

  const searchTextViewRenderer = useCallback(
    arr => {
      return arr.map((item, index) => {
        return (
          <View
            key={`key_${index}`}
            style={{
              flexDirection: 'row',
              backgroundColor: '#FFADD2',
              borderWidth: 1,
              borderColor: '#EB2F96',
              marginHorizontal: 4,
              paddingVertical: 4,
              paddingHorizontal: 7,
              borderRadius: BORDER_RADIUS - 3,
              marginBottom: 4,
            }}>
            <Text
              key={`_${index}`}
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#EB2F96',
              }}>
              {item}
            </Text>

            <Entypo
              onPress={() => {
                let updatedList = searchState.searchText.filter(
                  elem => elem != item,
                );
                setSearchState({...searchState, searchText: updatedList});
                _getMeetings(
                  updatedList,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  true,
                );
                // setSearchState({...searchState, searchInput: ''});
              }}
              name="cross"
              size={18}
              style={{paddingLeft: 7}}
              color="#828282"
            />
          </View>
        );
      });
    },
    [searchState.searchText],
  );

  const filterGroupTextViewRenderer = useCallback(
    arr => {
      return arr.map((item, index) => {
        return (
          <View
            key={`key_${index}`}
            style={{
              flexDirection: 'row',
              backgroundColor: '#FFADD2',
              borderWidth: 1,
              borderColor: '#EB2F96',
              marginHorizontal: 4,
              paddingVertical: 4,
              paddingHorizontal: 7,
              borderRadius: BORDER_RADIUS - 3,
              marginBottom: 4,
            }}>
            <Text
              key={`_${index}`}
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#EB2F96',
              }}>
              {item}
            </Text>

            <Entypo
              onPress={() => {
                let updatedList = selectedGroups.filter(elem => elem != item);
                setSelectedGroups(updatedList);
                _getMeetings(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  updatedList,
                  selectedVenues,
                  true,
                );
                // setSearchState({...searchState, searchInput: ''});
              }}
              name="cross"
              size={18}
              style={{paddingLeft: 7}}
              color="#828282"
            />
          </View>
        );
      });
    },
    [selectedGroups],
  );

  const filterUnitTextViewRenderer = useCallback(
    arr => {
      return arr.map((item, index) => {
        return (
          <View
            key={`key_${index}`}
            style={{
              flexDirection: 'row',
              backgroundColor: '#FFADD2',
              borderWidth: 1,
              borderColor: '#EB2F96',
              marginHorizontal: 4,
              paddingVertical: 4,
              paddingHorizontal: 7,
              borderRadius: BORDER_RADIUS - 3,
              marginBottom: 4,
            }}>
            <Text
              key={`_${index}`}
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#EB2F96',
              }}>
              {item}
            </Text>

            <Entypo
              onPress={() => {
                let updatedList = selectedUnits.filter(elem => elem != item);
                setSelectedUnits(updatedList);
                _getMeetings(
                  searchState.searchText,
                  selectedFed,
                  updatedList,
                  selectedGroups,
                  selectedVenues,
                  true,
                );
                // setSearchState({...searchState, searchInput: ''});
              }}
              name="cross"
              size={18}
              style={{paddingLeft: 7}}
              color="#828282"
            />
          </View>
        );
      });
    },
    [selectedUnits],
  );

  const filterFedTextViewRenderer = useCallback(
    arr => {
      return arr.map((item, index) => {
        return (
          <View
            key={`key_${index}`}
            style={{
              flexDirection: 'row',
              backgroundColor: '#FFADD2',
              borderWidth: 1,
              borderColor: '#EB2F96',
              marginHorizontal: 4,
              paddingVertical: 4,
              paddingHorizontal: 7,
              borderRadius: BORDER_RADIUS - 3,
              marginBottom: 4,
            }}>
            <Text
              key={`_${index}`}
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#EB2F96',
              }}>
              {item}
            </Text>

            <Entypo
              onPress={() => {
                let updatedList = selectedFed.filter(elem => elem != item);
                setSelectedFed(updatedList);
                _getMeetings(
                  searchState.searchText,
                  updatedList,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  true,
                );
                // setSearchState({...searchState, searchInput: ''});
              }}
              name="cross"
              size={18}
              style={{paddingLeft: 7}}
              color="#828282"
            />
          </View>
        );
      });
    },
    [selectedFed],
  );

  const filterVenueTextViewRenderer = useCallback(
    arr => {
      return arr.map((item, index) => {
        return (
          <View
            key={`key_${index}`}
            style={{
              flexDirection: 'row',
              backgroundColor: '#FFADD2',
              borderWidth: 1,
              borderColor: '#EB2F96',
              marginHorizontal: 4,
              paddingVertical: 4,
              paddingHorizontal: 7,
              borderRadius: BORDER_RADIUS - 3,
              marginBottom: 4,
            }}>
            <Text
              key={`_${index}`}
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#EB2F96',
              }}>
              {item}
            </Text>

            <Entypo
              onPress={() => {
                let updatedList = selectedVenues.filter(elem => elem != item);
                setSelectedVenues(updatedList);
                _getMeetings(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  updatedList,
                  true,
                );
                // setSearchState({...searchState, searchInput: ''});
              }}
              name="cross"
              size={18}
              style={{paddingLeft: 7}}
              color="#828282"
            />
          </View>
        );
      });
    },
    [selectedVenues],
  );

  const _render = useCallback(
    ({item, index}) => {
      return (
        <RenderItem
          item={item}
          navigation={navigation}
          imagePressHandler={imagePressHandler}
          setAttendanceModal={setAttendanceModal}
          setViewAttendance={setViewAttendance}
          downloadViewFile={downloadViewFile}
          attendanceModal={attendanceModal}
          deleteMeet={deleteMeet}
          setInviteeModal={setInviteeModal}
        />
      );
    },
    [meetingsData],
  );

  console.log('federeation selected', selectedFed);
  return (
    <View style={{flex: 1, backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR}}>
      <Header
        getOut={() => {
          navigation.navigate('Login');
        }}
      />
      {/* { loader == false && global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader title="Meetings" onPress={_createMeetHandler} />
      ) : null} */}

      <View style={{paddingHorizontal: 10, paddingTop: 10}}>
        <View style={styles.containerViewStyle}>
          {searchVisible ? (
            <>
              <TextInput
                placeholder="Seach Meetings"
                autoFocus
                value={searchState.searchInput}
                placeholderTextColor="#828282"
                onSubmitEditing={() => {
                  let text = searchState.searchInput;
                  if (!text.replace(/\s/g, '').length) {
                    console.log(
                      'string only contains whitespace (ie. spaces, tabs or line breaks)',
                    );
                    toast('Please Enter Valid Text ');
                    return;
                  }

                  let newList = [
                    ...searchState.searchText,
                    searchState.searchInput,
                  ];
                  setSearchState({searchInput: '', searchText: newList});
                  _getMeetings(newList);
                }}
                onChangeText={e => {
                  setSearchState({...searchState, searchInput: e});
                  // onSearch(e);
                }}
                style={{
                  flex: 1,
                  backgroundColor: '#fff',
                  fontFamily: 'Poppins-Regular',
                  color: '#000',
                  fontSize: 12,
                }}
              />
              <AntDesign
                onPress={() => {
                  setSearchVisible(false);
                }}
                name="search1"
                size={20}
                style={{paddingLef: 7}}
                color="#828282"
              />
            </>
          ) : (
            <>
              <Text
              onPress={() => { setInviteeModal({visible: true, data: null})}}
                style={{
                  fontFamily: 'Poppins-Medium',
                  fontSize: 16,
                  color: '#2E2E2E',
                }}>
                {'Meetings'}
              </Text>
              <TouchableOpacity style={styles.createButtonStyle}>
                <AntDesign
                  onPress={() => {
                    setSearchVisible(true);
                  }}
                  name="search1"
                  size={20}
                  style={{paddingLef: 7}}
                  color="#47A7FF"
                />
                <AntDesign
                  onPress={() => {
                    setFilterModal(true);
                    // toast("Coming Soon");
                  }}
                  name="filter"
                  size={20}
                  style={{paddingLeft: 10}}
                  color="#47A7FF"
                />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* Text Renderer    */}

      {(searchState.searchText.length >= 1 ||
        selectedGroups.length >= 1 ||
        selectedUnits.length >= 1 ||
        selectedFed.length >= 1 ||
        selectedVenues.length >= 1) && (
        <View
          style={{
            borderWidth: 0.7,
            borderColor: BOX_BORDER_COLOR,
            marginHorizontal: 20,
            borderRadius: BORDER_RADIUS,
            paddingTop: 4,
            marginTop: 7,
            overflow: 'hidden',
            backgroundColor: '#fff',
          }}>
          <ScrollView
            style={{maxHeight: deviceHeight * 0.15}}
            contentContainerStyle={{
              flexDirection: 'row',
              overflow: 'hidden',
              flexWrap: 'wrap',
              backgroundColor: '#fff',
              borderRadius: BORDER_RADIUS,
            }}>
            {/* {searchTextViewRenderer(searchState.searchText)} */}
            {searchTextViewRenderer(searchState.searchText)}
            {filterGroupTextViewRenderer(selectedGroups)}
            {filterUnitTextViewRenderer(selectedUnits)}
            {filterFedTextViewRenderer(selectedFed)}
            {filterVenueTextViewRenderer(selectedVenues)}
          </ScrollView>
        </View>
      )}

      {attendanceModal.visible && meetingsData.length > 0 && (
        <Attendance
          meetID={attendanceModal.meetID}
          groupID={attendanceModal.groupID}
          onClose={() =>
            setAttendanceModal({visible: false, meetID: null, groupID: null})
          }
        />
      )}

      {viewAttendance.visible && meetingsData.length > 0 && (
        <ViewAttendance
          MEETING_ID={viewAttendance.MEETING_ID}
          GROUP_ID={viewAttendance.GROUP_ID}
          onClose={() =>
            setViewAttendance({
              visible: false,
              MEETING_ID: null,
              GROUP_ID: null,
            })
          }
        />
      )}

      <View style={{flex: 1, paddingHorizontal: 10}}>
        {loaderAct && <FullScreenLoader />}

        {loader ? (
          <PostShimmering />
        ) : (
          // <FlatList
          <FlashList
            data={meetingsData}
            ref={flatRef}
            initialNumToRender={5}
            estimatedItemSize={770}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 180}}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.4}
            ListFooterComponent={ListFooterComponent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            // renderItem={_renderItem}
            renderItem={_render}
          />
        )}
      </View>

      {inviteeModal.visible && (<Invitee _getMeetings={_getMeetings} data={inviteeModal.data} onClose={() => {setInviteeModal({visible: false, data: null})}} />)}

      {viewFile.visible && (
        <ViewFile
          onClose={() => setViewFile({visible: false, uri: null})}
          fileUri={viewFile.uri}
        />
      )}

      {/* {global.roleName == 'Federation President' ||
      global.roleName == 'Group President' || 
      global.roleName == 'Unit Director' ? (
        <Animated.View style={{}}>
          <PlusBtn onPress={_createMeetHandler} />
        </Animated.View>
      ) : null} */}

      {global.memberRole != 'Member' ? (
        <Animated.View
          style={[
            {
              zIndex: 270,
              position: 'absolute',
              bottom: 20,
              right: 20,
              justifyContent: 'center',
              alignItems: 'center',
              height: 60,
              width: 60,
              borderRadius: 30,
              backgroundColor: SECONDARY_COLOR,
              elevation: 10,
              // shadowColor: '#52006A',
              // shadowColor: '#03fc49'
              // shadowColor: '#000',
              shadowColor: '#FF7A7A',
            },
            sty,
          ]}>
          <AnimatedPlusBtn onPress={animate}  />
        </Animated.View>
      ) : null}

      {imageView.visible && (
        <ImageShower
          data={imageView.data}
          onClose={() => setImageView({visible: false, data: []})}
        />
      )}

      {createMeetingModal && (
        <CreateMeet
          _getMeetings={_getMeetings}
          onClose={() => setCreateMeetingModal(false)}
          scaleX={scaleX}
        />
      )}

      {filterModal && (
        <MeetFilter
          selectedFed={selectedFed}
          setSelectedFed={setSelectedFed}
          selectedGroups={selectedGroups}
          setSelectedGroups={setSelectedGroups}
          selectedUnits={selectedUnits}
          setSelectedUnits={setSelectedUnits}
          selectedVenues={selectedVenues}
          setSelectedVenues={setSelectedVenues}
          firstParam={searchState.searchText}
          _getMeetings={_getMeetings}
          date={date}
          setDate={setDate}
          onClose={() => setFilterModal(false)}
        />
      )}
    </View>
  );
};

export default Meetings;

const styles = StyleSheet.create({
  containerView: {
    // marginHorizontal: 10,
    marginTop: 10,
    backgroundColor: '#FFF',
    borderRadius: BORDER_RADIUS,
  },
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    height: 40,
  },
  meetingNumberText: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: '#FF7A7A',
    paddingRight: 10,
  },
  venueText: {marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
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
  meetingSubText: {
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
  createButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // borderWidth: 1,
    // borderColor: "#47A7FF",
    borderRadius: BORDER_RADIUS,
    height: 38,
    paddingHorizontal: 14,
  },
  containerViewStyle: {
    height: 58,
    width: '100%',
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: BORDER_RADIUS,
  },
});
