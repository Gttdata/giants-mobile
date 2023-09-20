import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ScrollView,
  Animated as an
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header2 from '../../components/Header2';
import Header from '../../components/Header';
import SubHeader from '../../components/SubHeader';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import {
  APIKEY,
  APPLICATION_KEY,
  BACKGROUND_COLOR,
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  deviceWidth,
  PAGE_SIZE,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
  STATIC_URL,
  storagemmkv,
  TIRNARY_TEXT_COLOR,
} from '../../constants/Constants';
import {Image} from 'react-native';
import {apiCallPost, apiCallPut} from '../../services/Services';
import moment from 'moment';
import {renderText, toast} from '../../global/GlobalFunctions';
import EventComment from './EventComment';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PostShimmering from '../../components/PostShimmering';
import {useFocusEffect} from '@react-navigation/native';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import FullScreenLoader from '../../components/FullScreenLoader';
import ImageShower from '../../components/ImageShower';
import CreateEvent from './CreateEvent';
import EventFilter from './EventFilter';
import AnimatedPlusBtn from '../../components/AnimatedPlusBtn';
import DeviceInfo from 'react-native-device-info';
import LikedMember from './LikedMember';
import ReadText2 from '../../components/ReadText2';
import ReadText from '../../components/ReadText';
import ReadMoreComp from './ReadMoreComp';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';
import RenderItem from './RenderItem';
import {FlashList} from '@shopify/flash-list';
import Share from 'react-native-share';
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import RNFetchBlob from 'rn-fetch-blob';
import PostSharePopup from '../posts/PostSharePopup';
import ShareLoader from '../../components/ShareLoader';
import { withTheme , useTheme } from 'react-native-paper';
import { LayoutAnimation } from 'react-native';
import EventInvitee from './EventInvitee';
import MarkAttendance from './MarkAttendance';
import ViewAttendance from './ViewAttendance';
import CreatePostsForEvent from './CreatePostsForEvent';
import ReadDetailsModal from './ReadDetailsModal';


const fs = RNFetchBlob.fs;
// const PAGE_SIZE = 5;

const Events = ({theme, navigation}) => {
  const scaleX = useSharedValue(1);
  const flatRef = useRef();

  // const { colors } = useTheme();
  const colors = theme.colors;

  //below states are for filter
  const [date, setDate] = useState({
    fromDate: null,
    toDate: null,
  });

  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedHashtags, setSelectedHashtags] = useState([]);
  const [selectedVenues, setSelectedVenues] = useState([]);

  const [likeModal, setLikeModal] = useState({visible: false, ID: -1});

  const [inviteeModal, setInviteeModal] = useState({visible: false, data: null});

  const [markAttendanceModal, setMarkAttendanceModal] = useState({
    visible: false,
    eventID: null,
    groupID: null,
  });

  const [viewAttendance, setViewAttendance] = useState({
    visible: false,
    EVENT_ID: null,
    // GROUP_ID: null,
  });

  const [searchState, setSearchState] = useState({
    searchInput: '',
    searchText: [],
  });

  const [filterModal, setFilterModal] = useState(false);
  //above states are for filter

  const [searchVisible, setSearchVisible] = useState(false);

  const pageIndexRef = useRef(1);
  const xyz = useRef(10000);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [createEventModal, setCreateMeetingModal] = useState(false);
  const [generatePostModal, setGeneratePostModal] = useState({visible:false, data: null});

  const [likeLoader, setLikeLoader] = useState(false);
  const [eventData, setEventData] = useState([]);

  const [commentModal, setCommentModal] = useState({
    visible: false,
    eventID: null,
  });
  const [pageIndex, setPageIndex] = useState(1);
  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [imageView, setImageView] = useState({visible: false, data: []});

  const [loaderAct, setLoaderAct] = useState(false);

  const [shareLoader, setShareLoader] = useState(false);
  const [sharePopUpModal, setSharePopUpModal] = useState({
    visible: false,
    data: null,
  });

  const [readDetailsModal, setReadDetailsModal] = useState({
    visible: false,
    data: null,
  });

  useEffect(() => {
    // console.log('in effect event');
    const unsubscribe = navigation.addListener('blur', () => {
      setEventData([]);

      setDate({fromDate: null, toDate: null});
      setSelectedFed([]);
      setSelectedUnits([]);
      setSelectedGroups([]);
      setSelectedVenues([]);
      setSelectedHashtags([]);
      // console.log('blur gets called in event');
    });

    return unsubscribe;
  }, []);

  useFocusEffect(
    useCallback(() => {
      _getEvents();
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
        runOnJS(_createEventHandler)();
        // scaleX.value = 1;
      },
    );
  };


  const _createEventHandler = () => {
    // navigation.navigate('CreateEvent_Stack');
    setCreateMeetingModal(true);
  };

  const onRefresh = () => {
    setRefreshing(true);

    setSearchState({searchInput: '', searchText: []});
    setSelectedGroups([]);
    setSelectedUnits([]);
    setSelectedFed([]);
    setSelectedVenues([]);
    setSelectedHashtags([]);
    setDate({fromDate: null, toDate: null});
    setTimeout(() => {
      _getEvents();
      setRefreshing(false);
    }, 700);
  };

  const doIt = arrayJson => {
    let arr = [];
    arrayJson.forEach(item => {
      let p1 = item.PHOTO1.trim() == '' ? false : true;
      let p2 = item.PHOTO2.trim() == '' ? false : true;
      let p3 = item.PHOTO3.trim() == '' ? false : true;
      let p4 = item.PHOTO4.trim() == '' ? false : true;
      let p5 = item.PHOTO5.trim() == '' ? false : true;
      let images = [];

      p1
        ? images.push({
            uri: `${BASE_URL}static/groupActivity/${item.PHOTO1}`,
          })
        : null;
      p2
        ? images.push({
            uri: `${BASE_URL}static/groupActivity/${item.PHOTO2}`,
          })
        : null;
      p3
        ? images.push({
            uri: `${BASE_URL}static/groupActivity/${item.PHOTO3}`,
          })
        : null;
      p4
        ? images.push({
            uri: `${BASE_URL}static/groupActivity/${item.PHOTO4}`,
          })
        : null;
      p5
        ? images.push({
            uri: `${BASE_URL}static/groupActivity/${item.PHOTO5}`,
          })
        : null;

      arr.push({...item, images});
    });

    return arr;
  };

  const deleteEvent = useCallback(async (item) => {
    try {
      let body = {
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        CLIENT_ID: 1,
        COMMENT_COUNT: item.COMMENT_COUNT,
        COUNT: item.COUNT,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        CREATOR_ID: item.CREATOR_ID,
        DATE: item.DATE,
        DESCRIPTION1: item.DESCRIPTION1,
        DESCRIPTION2: item.DESCRIPTION2,
        DESCRIPTION3: item.DESCRIPTION3,
        DESCRIPTION4: item.DESCRIPTION4,
        DESCRIPTION5: item.DESCRIPTION5,
        DETAILS: item.DETAILS,
        EVENT_NO: item.EVENT_NO,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        FROM_TIME: item.FROM_TIME,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        HASHTAGS: item.HASHTAGS,
        ID: item.ID,
        IS_DELETED: true, //keep as it is
        LIKE_COUNT: item.LIKE_COUNT,
        LIKE_STATUS: item.LIKE_STATUS,
        MEMBER_NAME: item.MEMBER_NAME,
        MEMBER_PROFILE_IMAGE: item.MEMBER_PROFILE_IMAGE,
        PDF1: item.PDF1,
        PDF2: item.PDF2,
        PHOTO1: item.PHOTO1,
        PHOTO2: item.PHOTO2,
        PHOTO3: item.PHOTO3,
        PHOTO4: item.PHOTO4,
        PHOTO5: item.PHOTO5,
        PROJECT_ID: item.PROJECT_ID,
        PROJECT_NAME: item.PROJECT_NAME,
        READ_ONLY: item.READ_ONLY,
        STATUS: item.STATUS,
        TO_TIME: item.TO_TIME,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        VENUE: item.VENUE,
        WEB_STATUS: item.WEB_STATUS,
      };

      let res = await apiCallPut('api/groupProjectActivity/update', body);

      if (res.code == 200) {
        toast("Event Deleted Successfully");
        LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
        setEventData((prev) => {
          let updatedList = prev.filter((elem, index) => (elem.ID != item.ID));
          return updatedList;
        });
      }
    } catch (error) {
      console.warn('deleteEvent error', error);
    }
  }, []);
  const _getEvents = async (
    searchTextArray,
    selectedFd,
    selectedUnt,
    selectedGrp,
    selectedVns,
    selectedHts,
    selectedDates,
  ) => {
    try {
      setLoader(true);

      console.log('_getEvents called');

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
              ` PROJECT_NAME like '%${searchTextArray[i]}%' OR VENUE like '%${searchTextArray[i]}%'`;
            break;
          }
          temp =
            temp +
            ` PROJECT_NAME like '%${searchTextArray[i]}%' OR VENUE like '%${searchTextArray[i]}%' OR`;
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

      let selectedHashtagsFilter = ' AND ';
      let temp6 = '';
      if (selectedHts?.length >= 1) {
        console.log('in selected group condition', selectedHts);
        for (let i = 0; i < selectedHts.length; i++) {
          if (i == selectedHts.length - 1) {
            temp6 = temp6 + ` HASHTAGS like '%${selectedHts[i]}%'`;
            break;
          }

          temp6 = temp6 + ` HASHTAGS like '%${selectedHts[i]}%' OR`;
        }

        selectedHashtagsFilter = selectedHashtagsFilter + '(' + temp6 + ')';
      }

      let dateFilter = '';
      if (selectedDates && date.fromDate != null && date.toDate != null) {
        dateFilter = ` AND ( (DATE BETWEEN '${moment(date.fromDate).format(
          'YYYY-MM-DD',
        )} 00:00:00' AND '${moment(date.toDate).format(
          'YYYY-MM-DD',
        )} 23:59:59') )`;
      }

              
      let ROLE_ID = storagemmkv.getNumber('ROLE_ID');
      let userID = storagemmkv.getNumber('userID');
      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
      let unitIDsUnderMyFederation = storagemmkv.getString('unitIDsUnderMyFederation');
      let groupIDsUnderMyFederation = storagemmkv.getString('groupIDsUnderMyFederation');
      let groupIDsUnderMyUnit = storagemmkv.getString('groupIDsUnderMyUnit');
      let homeFederationID = storagemmkv.getNumber('homeFederationID');
      let homeUnitID = storagemmkv.getNumber('homeUnitID');
      let homeGroupID = storagemmkv.getNumber('homeGroupID');

      console.log('FEDERATION_ID',FEDERATION_ID);
      console.log('UNIT_ID',UNIT_ID);
      console.log('GROUP_ID',GROUP_ID);

      let mapInviteeFilter = "";
      console.log('userID',userID);
      if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61) && (FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID == 0)) {
        mapInviteeFilter = " AND (find_in_set('" + userID + "',INVITEE_IDS) OR (CREATOR_ID=" + userID + "))";
  
      }

                // Filter to show meeting

    let filterToShow = "";




    if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61)) {

      if (FEDERATION_ID > 0) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW IN (" + unitIDsUnderMyFederation + ") OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyFederation + "))";

      }


      if (UNIT_ID > 0) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyUnit + "))";

      }




      if ((GROUP_ID > 0) || ((FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID== 0))) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW=" + homeGroupID+ ")";

      }



    }

      let body = {
        // filter: " AND STATUS=1",
        filter:
          '' +
          (searchTextArray?.length == 0 ? '' : searchFilter) +
          (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFd?.length >= 1 ? selectedFedFilter : '') +
          (selectedVns?.length >= 1 ? selectedVenuesFilter : '') +
          (selectedHts?.length >= 1 ? selectedHashtagsFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          // ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) ${filterToShow}`,
          ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) ${mapInviteeFilter} ${filterToShow}`,
        memberId: global.userID,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE',
        sortValue: 'desc',
      };
      let result = await apiCallPost('api/groupProjectActivity/getUser', body);
      if (result.code === 200) {
        // console.log('event data   =>', result.data.length);
        // console.log('event data code   =>', result.code);
        // console.log('event body', body);
        let eventArray = doIt(result.data);
        setEventData(eventArray);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(result.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        // return;
      }
    } catch (error) {
      console.warn('get Events :', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const loadMoreEvents = async pageIndex => {
    try {
      setFooterLoader(true);
      isLoadingRef.current = true;

      console.log('loadMoreEvents called');


      let searchFilter = ' AND';
      let temp = '';
      if (searchState.searchText.length >= 1) {
        for (let i = 0; i < searchState.searchText.length; i++) {
          if (i == searchState.searchText.length - 1) {
            temp =
              temp +
              ` PROJECT_NAME like '%${searchState.searchText[i]}%' OR VENUE like '%${searchTextArray[i]}%'`;
            break;
          }
          temp =
            temp +
            ` PROJECT_NAME like '%${searchState.searchText[i]}%' OR VENUE like '%${searchTextArray[i]}%' OR`;
        }
      }
      searchFilter = searchFilter + temp;

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      if (selectedGroups.length >= 1) {
        console.log('in selected group condition', selectedGroups);
        for (let i = 0; i < selectedGroups.length; i++) {
          if (i == selectedGroups.length - 1) {
            temp2 = temp2 + ` GROUP_NAME like '%${selectedGroups[i]}%'`;
            break;
          }

          temp2 = temp2 + ` GROUP_NAME like '%${selectedGroups[i]}%' OR`;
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

      let selectedHashtagsFilter = ' AND ';
      let temp6 = '';
      if (selectedHashtags?.length >= 1) {
        console.log(
          'in selected selectedHashtagsFilter condition',
          selectedHashtagsFilter,
        );
        for (let i = 0; i < selectedHashtags.length; i++) {
          if (i == selectedHashtags.length - 1) {
            temp6 = temp6 + ` HASHTAGS like '%${selectedHashtags[i]}%'`;
            break;
          }

          temp6 = temp6 + ` HASHTAGS like '%${selectedHashtags[i]}%' OR`;
        }

        selectedHashtagsFilter = selectedHashtagsFilter + '(' + temp6 + ')';
      }

      let dateFilter = '';
      if (date.fromDate != null && date.toDate != null) {
        dateFilter = ` AND ( (DATE BETWEEN '${moment(date.fromDate).format(
          'YYYY-MM-DD',
        )} 00:00:00' AND '${moment(date.toDate).format(
          'YYYY-MM-DD',
        )} 23:59:59') )`;
      }

              
      let ROLE_ID = storagemmkv.getNumber('ROLE_ID');
      let userID = storagemmkv.getNumber('userID');
      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
      let unitIDsUnderMyFederation = storagemmkv.getString('unitIDsUnderMyFederation');
      let groupIDsUnderMyFederation = storagemmkv.getString('groupIDsUnderMyFederation');
      let groupIDsUnderMyUnit = storagemmkv.getString('groupIDsUnderMyUnit');
      let homeFederationID = storagemmkv.getNumber('homeFederationID');
      let homeUnitID = storagemmkv.getNumber('homeUnitID');
      let homeGroupID = storagemmkv.getNumber('homeGroupID');


      let mapInviteeFilter = "";

      // console.log('userID',userID);

      if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61) && (FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID == 0)) {
        mapInviteeFilter = " AND (find_in_set('" + userID + "',INVITEE_IDS) OR (CREATOR_ID=" + userID + "))";
  
      }

                // Filter to show meeting

    let filterToShow = "";




    if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61)) {

      if (FEDERATION_ID > 0) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW IN (" + unitIDsUnderMyFederation + ") OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyFederation + "))";

      }


      if (UNIT_ID > 0) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyUnit + "))";

      }




      if ((GROUP_ID > 0) || ((FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID== 0))) {

        filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW=" + homeGroupID+ ")";

      }



    }

      let res = await apiCallPost('api/groupProjectActivity/getUser', {
        filter:
          '' +
          (searchState.searchText.length == 0 ? '' : searchFilter) +
          (selectedGroups.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnits.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFed.length >= 1 ? selectedFedFilter : '') +
          (selectedVenues.length >= 1 ? selectedVenuesFilter : '') +
          (selectedHashtags.length >= 1 ? selectedHashtagsFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          // ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) ${filterToShow}`,
          ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) ${mapInviteeFilter} ${filterToShow}`,
        memberId: global.userID,
        pageIndex: pageIndex,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE',
        sortValue: 'desc',
      });

      if (res.code === 200) {
        let eventArray = doIt(res.data);
        let arr = [...eventData, ...eventArray];
        setEventData(arr);
        isLoadingRef.current = false;
        setFooterLoader(false);
      }
    } catch (error) {
      console.warn('load more', error);
    }
  };

  const _likeButtonPressed = useCallback(
    async event => {
      try {
        setLikeLoader(true);
        let res = await apiCallPost('api/groupProjectActivity/likeEvent', {
          MEMBER_ID: global.userID,
          EVENT_ID: event.ID,
          STATUS: 1,
          CLIENT_ID: 1,
        });

        console.log('\n\n\n\nlike result', res);

        if (res.code === 200) {
          setLikeLoader(false);
          let updatedList = eventData.map(item => {
            if (event.ID === item.ID) {
              let likeStatus = item.LIKE_STATUS == 1 ? null : 1;
              return {
                ...item,
                LIKE_STATUS: likeStatus,
                LIKE_COUNT:
                  likeStatus == null
                    ? item.LIKE_COUNT - 1
                    : item.LIKE_COUNT + 1,
              };
            } else {
              return {...item};
            }
          });
          setEventData(updatedList);
        }
      } catch (error) {
        console.warn('error while liking the post', error);
      } finally {
        setLikeLoader(false);
      }
    },
    [eventData],
  );

  function getUrlExtension(url) {
    return url.split(/[#?]/)[0].split('.').pop().trim();
  }
  const downloadViewFile = async fileName => {
    try {
      setLoaderAct(true);
      // first download file
      // const url =
      //   'http://giantsdemo.uvtechsoft.com:8928/static/groupActivity/' +
      //   fileName;

      const url = `${BASE_URL}static/groupActivity/${fileName}`;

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
      RNFS.downloadFile(options)
        .promise.then(() => {
          setLoaderAct(false);
          FileViewer.open(localFile);
        })
        .then(() => {
          // () => FileViewer.open(localFile)
          console.log('file downloaded and showed successfully');
        })
        // .then(() => {
        //   console.log("file downloaded and showed successfully");
        // })
        .catch(error => {
          setLoaderAct(false);
          console.warn('file download error', error);
        });
    } catch (error) {
      setLoaderAct(false);
      console.warn('directory error', error);
    }
  };

  const deleteAnimation = useCallback( (item, trValue, trValue1, trValue2) => {
    // _deletePostHandler(item, item.ID)
    an.timing(trValue, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start( () => {

      an.timing(trValue1, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start( () => {

        an.timing(trValue2, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start(async () => {
          await deleteEvent(item);

          trValue.setValue(0);
          trValue1.setValue(0);
          trValue2.setValue(0);
        }
        )

      })
    });
  }, []);

  const onPublishPress = async (item) => {
    try {

      let body = {
        ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        CLIENT_ID: 1,
        COMMENT_COUNT: item.COMMENT_COUNT,
        COUNT: item.COUNT,

        FROM_TIME: item.FROM_TIME,
        TO_TIME: item.TO_TIME,


        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        CREATOR_ID: item.CREATOR_ID,
        DATE: item.DATE,

        DESCRIPTION1: item.DESCRIPTION1,
        DESCRIPTION2: item.DESCRIPTION2,
        DESCRIPTION3: item.DESCRIPTION3,
        DESCRIPTION4: item.DESCRIPTION4,
        DESCRIPTION5: item.DESCRIPTION5,
        DETAILS: item.DETAILS,
        EVENT_NO: item.EVENT_NO,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        HASHTAGS: item.HASHTAGS,
        ID: item.ID,
        IS_DELETED: item.IS_DELETED,
        LIKE_COUNT: item.LIKE_COUNT,
        LIKE_STATUS: item.LIKE_STATUS,
        MEMBER_NAME: item.MEMBER_NAME,
        MEMBER_PROFILE_IMAGE: item.MEMBER_PROFILE_IMAGE,

        PDF1: item.PDF1,
        PDF2: item.PDF2,
        PHOTO1: item.PHOTO1,
        PHOTO2: item.PHOTO2,
        PHOTO3: item.PHOTO3,
        PHOTO4: item.PHOTO4,
        PHOTO5: item.PHOTO5,
        PROJECT_ID: item.PROJECT_ID,

        PROJECT_NAME: item.PROJECT_NAME,
        READ_ONLY: item.READ_ONLY,

        STATUS: 'P',

        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        VENUE: item.VENUE,
        WEB_STATUS: item.WEB_STATUS,

        GROUP_ID_TO_SHOW: item.GROUP_ID,
        FEDERATION_ID_TO_SHOW: item.FEDERATION_ID,
        UNIT_ID_TO_SHOW: item.UNIT_ID,
      };

      console.log('\n\nbodyfffff edit event', body);
      // return;
      let result = await apiCallPut('api/groupProjectActivity/update', body);
      console.log('result of edit create', result);
      if (result.code === 200) {
        toast('Event Edited Successfully');
        _getEvents();
      } else {
        toast('Something Went Wrong');
      }
      
    } catch (error) {
      console.warn('onPublishPress in Events',error);
    }
  }

  const render = useCallback(
    ({item, index}) => (
      // <Text>Hello</Text>
      <RenderItem
        item={item}
        index={index}
        navigation={navigation}
        setReadDetailsModal={setReadDetailsModal}
        renderText={renderText}
        downloadViewFile={downloadViewFile}
        setLikeModal={setLikeModal}
        _likeButtonPressed={_likeButtonPressed}
        setCommentModal={setCommentModal}
        setImageView={setImageView}
        deleteEvent={deleteEvent}
        setInviteeModal={setInviteeModal}
        deleteAnimation={deleteAnimation}
        setSharePopUpModal={setSharePopUpModal}
        setMarkAttendanceModal={setMarkAttendanceModal}
        setViewAttendance={setViewAttendance}
        onPublishPress={onPublishPress}
        setGeneratePostModal={setGeneratePostModal}
      />
    ),
    [eventData],
  );

  const _renderItem = useCallback(
    ({item, index}) => (
      <View
        style={{
          padding: 10,
          backgroundColor: '#FFF',
          borderRadius: BORDER_RADIUS,
        }}>
        {/* Title Line   */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 2,
          }}>
          <Text style={styles.eventTitleStyle}>{item.PROJECT_NAME}</Text>
          {item.STATUS === 'P' && global.userID == item.CREATOR_ID ? (
            <Feather
              onPress={() => {
                navigation.navigate('EditEvent_Stack', {
                  item,
                  from: 'editEvent',
                });
              }}
              style={{alignSelf: 'center'}}
              name="edit"
              size={24}
              color="#707070"
            />
          ) : null}
        </View>
        {/* Time, Venue Details */}
        <View style={{marginBottom: 2}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons name="location-outline" size={18} color="#FF7A7A" />
            <Text style={[styles.timeTextStyle]}>{item.VENUE}</Text>
            <Feather name="calendar" size={18} color="#FF7A7A" />
            <Text style={[styles.timeTextStyle]}>
              {moment(item.DATE).format('DD MMM YYYY')}
            </Text>
          </View>
        </View>
        {/* Orginized by and unique no */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text
            style={[
              styles.timeTextStyle,
              {paddingHorizontal: 0, color: '#000000A6'},
            ]}>
            {item.GROUP_NAME}
          </Text>
          <Text
            style={[
              styles.timeTextStyle,
              {color: SECONDARY_COLOR, paddingHorizontal: 0},
            ]}>
            {item.EVENT_NO}
          </Text>
        </View>

        {/* <ReadText2 text={item.DETAILS}  /> */}
        <ReadText text={item.DETAILS} />
        {/* <ReadMoreComp data={item.DETAILS}  /> */}

        {item.PHOTO1.trim() != '' ? (
          <TouchableOpacity
            onPress={() => {
              let temp = [];

              item.PHOTO1.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/groupActivity/' + item.PHOTO1,
                    descrip: item.DESCRIPTION1,
                  })
                : null;

              item.PHOTO2.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/groupActivity/' + item.PHOTO2,
                    descrip: item.DESCRIPTION2,
                  })
                : null;

              item.PHOTO3.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/groupActivity/' + item.PHOTO3,
                    descrip: item.DESCRIPTION3,
                  })
                : null;

              item.PHOTO4.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/groupActivity/' + item.PHOTO4,
                    descrip: item.DESCRIPTION4,
                  })
                : null;

              item.PHOTO5.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/groupActivity/' + item.PHOTO5,
                    descrip: item.DESCRIPTION5,
                  })
                : null;

              // setImageData(item.images);
              // setImageData(temp);
              setImageView({visible: true, data: temp});
            }}>
            <Image
              source={{
                // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                uri: `${BASE_URL}static/groupActivity/` + item.PHOTO1,
                // uri:
                //   'http://giantsdemo.uvtechsoft.com:8928/static/postImages/' +
                //   item.IMAGE_URL1,
              }}
              style={{
                width: deviceWidth * 0.9,
                height: deviceHeight * 0.4,
                borderRadius: BORDER_RADIUS,
                marginRight: 10,
                marginBottom: 10,
              }}
              resizeMode="cover"
            />
            {item.images.length - 1 != 0 && (
              <View
                style={{
                  height: 60,
                  width: 60,
                  backgroundColor: '#33333370',
                  borderRadius: 30,
                  position: 'absolute',
                  bottom: deviceHeight * 0.19,
                  right: deviceWidth * 0.42,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={{fontWeight: 'bold', color: '#FFF'}}>
                  {'+'} {item.images.length - 1}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          ''
        )}
        {/* HashTags */}
        <View
          style={{
            marginBottom: 7,
            flexDirection: 'row',
            paddingRight: 10,
            overflow: 'hidden',
            flexWrap: 'wrap',
          }}>
          {renderText(item.HASHTAGS)}
        </View>
        {/* Responses */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
              }}
              delayLongPress={160}
              onLongPress={() => {
                setLikeModal({visible: true, ID: item.ID});
              }}
              onPress={() => {
                _likeButtonPressed(item);
              }}>
              {item.LIKE_STATUS === 1 ? (
                <AntDesign name="like1" size={18} color="#47A7FF" />
              ) : (
                <AntDesign name="like2" size={18} color="#a9a9a9" />
              )}

              <Text style={[styles.svgBtnTextStyle, {paddingLeft: 4}]}>
                {item.LIKE_COUNT}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Posts_Comments', {
                  postID: '',
                });
                setCommentModal({visible: true, eventID: item.ID});
              }}
              style={{
                flexDirection: 'row',
              }}>
              {/* <CommentSVG width={18} height={18} /> */}
              <MaterialCommunityIcons
                name="comment-outline"
                size={17}
                color="#a9a9a9"
              />
              <Text style={styles.svgBtnTextStyle}>{item.COMMENT_COUNT}</Text>
            </TouchableOpacity>
          </View>

          {item.STATUS == 'P' && global.userID == item.CREATOR_ID ? (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('UploadDetailsEvent_Stack', {
                  item,
                  from: 'uploadEvent',
                })
              }
              style={{flexDirection: 'row'}}>
              <AntDesign
                name="upload"
                size={16}
                color="rgba(0,0,0,0.65)"
                style={{paddingRight: 5}}
              />
              <Text
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: 12,
                  color: TIRNARY_TEXT_COLOR,
                }}>
                Upload Details
              </Text>
            </TouchableOpacity>
          ) : null}

          {item.STATUS === 'C' && (
            <View style={{flexDirection: 'row'}}>
              {item.PDF1.trim() != '' ? (
                <>
                  <Entypo
                    name="attachment"
                    size={17}
                    color="#000000A6"
                    style={{paddingRight: 4}}
                    onPress={() => {
                      downloadViewFile(item.PDF1);
                      // setViewFile({visible: true, uri: item.PDF1})
                    }}
                  />
                  <Text
                    onPress={() => {
                      downloadViewFile(item.PDF1);
                      // setViewFile({visible: true, uri: item.PDF1})
                    }}
                    style={[styles.detailTextStyle, {marginRight: 5}]}>
                    View File 1
                  </Text>
                </>
              ) : null}

              {item.PDF2.trim() != '' ? (
                <>
                  <Entypo
                    onPress={() => {
                      downloadViewFile(item.PDF2);
                      // setViewFile({visible: true, uri: item.PDF1})
                    }}
                    name="attachment"
                    size={17}
                    color="#000000A6"
                    style={{paddingRight: 4}}
                  />
                  <Text
                    onPress={() => {
                      downloadViewFile(item.PDF2);
                      // setViewFile({visible: true, uri: item.PDF1})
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
    ),
    [eventData],
  );

  const multiPostShare = async (
    i1 = '',
    i2 = '',
    i3 = '',
    i4 = '',
    i5 = '',
    ID,
  ) => {
    let imagePath1 = null;
    let imagePath2 = null;
    let imagePath3 = null;
    let imagePath4 = null;
    let imagePath5 = null;

    let imageUrl1 = null;
    let imageUrl2 = null;
    let imageUrl3 = null;
    let imageUrl4 = null;
    let imageUrl5 = null;


    try {
      let imgs = [];

      setShareLoader(true);

      if (i1 != '') {
        await RNFetchBlob.config({
          fileCache: true,
        })
          .fetch('GET', i1)
          // the image is now dowloaded to device's storage 
          .then(resp => {
            // the image path you can use it directly with Image component
            imagePath1 = resp.path();
            return resp.readFile('base64');
          })
          .then(base64Data => {
            imageUrl1 = 'data:image/png;base64,' + base64Data;
            imgs.push(imageUrl1);
            if (i2 == '' && i3 == '') {
              setShareLoader(false);
            }
          })
          .catch(err => {
            console.warn('imagePath1 error', err);
          });
      }

      if (i2 != '') {
        await RNFetchBlob.config({
          fileCache: true,
        })
          .fetch('GET', i2)
          // the image is now dowloaded to device's storage
          .then(resp => {
            // the image path you can use it directly with Image component
            imagePath2 = resp.path();
            return resp.readFile('base64');
          })
          .then(base64Data => {
            imageUrl2 = 'data:image/png;base64,' + base64Data;
            imgs.push(imageUrl2);
            if (i3 == '') {
              setShareLoader(false);
            }
          })
          .catch(err => {
            console.warn('imagePath1 error', err);
          });
      }

      // let arg3 = imagesPATH[2];
      if (i3 != '') {
        await RNFetchBlob.config({
          fileCache: true,
        })
          .fetch('GET', i3)
          // the image is now dowloaded to device's storage
          .then(resp => {
            // the image path you can use it directly with Image component
            imagePath3 = resp.path();
            return resp.readFile('base64');
          })
          .then(base64Data => {
            imageUrl3 = 'data:image/png;base64,' + base64Data;
            imgs.push(imageUrl3);
            setShareLoader(false);
          })
          .catch(err => {
            console.warn('imagePath1 error', err);
          });
      }
      if (i4 != '') {
        await RNFetchBlob.config({
          fileCache: true,
        })
          .fetch('GET', i4)
          // the image is now dowloaded to device's storage
          .then(resp => {
            // the image path you can use it directly with Image component
            imagePath4 = resp.path();
            return resp.readFile('base64');
          })
          .then(base64Data => {
            imageUrl4 = 'data:image/png;base64,' + base64Data;
            imgs.push(imageUrl4);
            setShareLoader(false);
          })
          .catch(err => {
            console.warn('imagePath1 error', err);
          });
      }


      if (i5 != '') {
        await RNFetchBlob.config({
          fileCache: true,
        })
          .fetch('GET', i5)
          // the image is now dowloaded to device's storage
          .then(resp => {
            // the image path you can use it directly with Image component
            imagePath5 = resp.path();
            return resp.readFile('base64');
          })
          .then(base64Data => {
            imageUrl5 = 'data:image/png;base64,' + base64Data;
            imgs.push(imageUrl5);
            setShareLoader(false);
          })
          .catch(err => {
            console.warn('imagePath1 error', err);
          });
      }

      // let imgs = [imageUrl1, imageUrl2, imageUrl3];

      if (imgs.length == 0) return;

      let shareImage = {
        title: 'Title of the Post', //string
        // message: `\nKnow more at \n ${STATIC_URL}post-details;title=${ID}\n ${hashtags}`,
        message: `\nKnow more at \n ${STATIC_URL}event-details;title=${ID}`,
        urls: imgs,
        // eg.'http://img.gemejo.com/product/8c/099/cf53b3a6008136ef0882197d5f5.jpg',
      };

      Share.open(shareImage)
        .then(res => {
          if (res && res.success == true) {
            toast('Shared Successfully');
            setSharePopUpModal({visible: false, data: null});
          }
        })
        .catch(err => {
          err && console.warn('FFFFFFFFFF', err);
        });

      imagePath1 != null ? fs.unlink(imagePath1) : null;
      imagePath2 != null ? fs.unlink(imagePath2) : null;
      imagePath3 != null ? fs.unlink(imagePath3) : null;
      imagePath4 != null ? fs.unlink(imagePath4) : null;
      imagePath5 != null ? fs.unlink(imagePath5) : null;
    } catch (error) {
      console.warn('multi error', error);
    }
  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreEvents(pageIndexRef.current);
    }
  };

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        eventData.length <= 7 ? null :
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
                _getEvents(
                  updatedList,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  selectedHashtags,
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
                _getEvents(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  updatedList,
                  selectedVenues,
                  selectedHashtags,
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
                _getEvents(
                  searchState.searchText,
                  selectedFed,
                  updatedList,
                  selectedGroups,
                  selectedVenues,
                  selectedHashtags,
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
                _getEvents(
                  searchState.searchText,
                  updatedList,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  selectedHashtags,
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
                _getEvents(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  updatedList,
                  selectedHashtags,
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

  const filterHashtagsTextViewRenderer = useCallback(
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
                let updatedList = selectedHashtags.filter(elem => elem != item);
                setSelectedHashtags(updatedList);
                _getEvents(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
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

  const ItemSeparatorComponent = () => (
    <View
      style={{
        height: 10,
        backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR,
        // backgroundColor: '#fff0f5',

        width: '100%',
      }}
    />
  )

  return (
    <View style={{flex: 1, 
    // backgroundColor: '#fff0f5'
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      <View style={{height: 120, }}>
        <Header
          getOut={() => {
            // navigation.navigate('Login')
          }}
        />
        {/* {(loader == false && global.roleName == 'Federation President') ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader title="Events" onPress={() => setCreateMeetingModal(true)} /> 
      ) : null} */}

        {likeModal.visible && (
          <LikedMember
            ID={likeModal.ID}
            onClose={() => setLikeModal({visible: false, ID: -1})}
          />
        )}

        <View style={{paddingHorizontal: 10, paddingTop: 10}}>
          <View style={styles.containerViewStyle}>
            {searchVisible ? (
              <>
                <TextInput
                  placeholder="Seach Events"
                  autoFocus
                  value={searchState.searchInput}
                  placeholderTextColor="#828282"
                  onSubmitEditing={() => {
                    //do here checking for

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
                    _getEvents(
                      newList,
                      selectedFed,
                      selectedUnits,
                      selectedGroups,
                      selectedVenues,
                    );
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
                  style={{
                    fontFamily: 'Poppins-Medium',
                    fontSize: 16,
                    color: '#2E2E2E',
                  }}>
                  {'Events'}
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
      </View>

      {/* Text Renderer   */}
      {(searchState.searchText.length >= 1 ||
        selectedGroups.length >= 1 ||
        selectedUnits.length >= 1 ||
        selectedFed.length >= 1 ||
        selectedVenues.length >= 1 ||
        selectedHashtags.length >= 1) && (
        <View
          style={{
            borderWidth: 0.7,
            borderColor: BOX_BORDER_COLOR,
            marginHorizontal: 10,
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
            {filterHashtagsTextViewRenderer(selectedHashtags)}
          </ScrollView>
        </View>
      )}

      {commentModal.visible && (
        <EventComment
          onClose={count => {
            if (count != 0) {
              let updatedList = eventData.map(item => {
                if (item.ID === commentModal.eventID) {
                  // do the logic of comment increase count
                  return {...item, COMMENT_COUNT: count};
                } else {
                  return {...item};
                }
              });
              setEventData(updatedList);
            }

            setCommentModal({visible: false, eventID: null});
          }}
          ID={commentModal.eventID}
        />
      )}

      <View style={{flex: 1, padding: 10}}>
        {loaderAct && <FullScreenLoader />}
        {/* {loader && <FullScreenLoader />} */}
        {/* {loader && <PostShimmering />}  */}
        {loader ? (
          <PostShimmering />
        ) : (
          // null
          // <FlatList
          <FlashList
            data={eventData}
            estimatedItemSize={620}
            initialNumToRender={4}
            bounces={false}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={ItemSeparatorComponent}
            ref={flatRef}
            // keyExtractor={(_, index) => `keys_${_.ID}`}
            ListFooterComponent={ListFooterComponent}
            contentContainerStyle={{paddingBottom: 146}}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.4}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            // renderItem={_renderItem}
            renderItem={render}
          />
        )}
      </View>

      {/* {imageView.visible && (
        <View style={{flex: 1, width: '100%', height: '100%'}}>
          <ImageView
            images={imageView.data}
            imageIndex={0}
            visible={true}
            presentationStyle="overFullScreen"
            backgroundColor="#fff"
            onRequestClose={() => {
              // setImageData([]);
              setImageView({visible: false, data: []});
            }}
          />
        </View>
      )} */}

      {/* {global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <Animated.View
          style={{
            backgroundColor: '#FAFAFA',
            transform: [
              {
                rotate: animValue.interpolate({
                  inputRange: [0, 25],
                  outputRange: ['0deg', '90deg'],
                }),
              },
            ],
          }}>
          <PlusBtn onPress={_createEventHandler} />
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
          <AnimatedPlusBtn onPress={animate} />
        </Animated.View>
      ) : null}

      {readDetailsModal.visible && (<ReadDetailsModal data={readDetailsModal.data} onClose={() => setReadDetailsModal({visible: false, data: null})} />)}

{sharePopUpModal.visible && (
          <PostSharePopup
            hi="Hello"
            from="Events"
            setSharePopUpModal={setSharePopUpModal}
            data={sharePopUpModal.data}
            multiPostShare={multiPostShare}
            getPosts={_getEvents}
            onClose={() => {
              setSharePopUpModal({visible: false, data: null});
            }}
          />
        )}

      {createEventModal && (
        <CreateEvent
          scaleX={scaleX}
          getEV={_getEvents}
          onClose={() => setCreateMeetingModal(false)}
        />
      )}

      {generatePostModal.visible && (
        <CreatePostsForEvent
          eventData={generatePostModal.data}
          _getEvents={_getEvents}
          onClose={() => setGeneratePostModal({visible:false, data: null})}
        />
      )}

      {shareLoader && (
        <ShareLoader
          onClose={() => {
            setShareLoader(false);
          }}
        />
      )}

      {imageView.visible && (
        <ImageShower
          data={imageView.data}
          onClose={() => setImageView({visible: false, data: []})}
        />
      )}

{inviteeModal.visible && (<EventInvitee _getEvents={_getEvents} item={inviteeModal.data} onClose={() => {setInviteeModal({visible: false, data: null})}} />)}

{markAttendanceModal.visible && (
        <MarkAttendance
        eventID={markAttendanceModal.eventID}
          groupID={markAttendanceModal.groupID}
          _getEvents={_getEvents}
          onClose={() =>
            setMarkAttendanceModal({visible: false, meetID: null, groupID: null})
          }
        />
      )}

{viewAttendance.visible && (
        <ViewAttendance
        EVENT_ID={viewAttendance.EVENT_ID}
          onClose={() =>
            setViewAttendance({
              visible: false,
              EVENT_ID: null,
              // GROUP_ID: null,
            })
          }
        />
      )}

      {filterModal && (
        <EventFilter
          selectedFed={selectedFed}
          setSelectedFed={setSelectedFed}
          selectedGroups={selectedGroups}
          setSelectedGroups={setSelectedGroups}
          selectedUnits={selectedUnits}
          setSelectedUnits={setSelectedUnits}
          selectedVenues={selectedVenues}
          setSelectedVenues={setSelectedVenues}
          selectedHashtags={selectedHashtags}
          setSelectedHashtags={setSelectedHashtags}
          firstParam={searchState.searchText}
          _getEvents={_getEvents}
          date={date}
          setDate={setDate}
          onClose={() => setFilterModal(false)}
        />
      )}
    </View>
  );
};

export default withTheme(Events);

const styles = StyleSheet.create({
  eventTitleStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#000',
  },
  timeTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: '#000',
    paddingHorizontal: 10,
  },
  detailTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12.7,
    color: '#000000A6',
  },
  svgBtnTextStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 12,
    color: '#707070',
    // paddingHorizontal: 10,
    paddingRight: 12,
    paddingLeft: 6,
  },
  attachBtnStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12.7,
    color: '#A9A9A9',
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
