import {
  StyleSheet,
  Text,
  View,
  FlatList,
  RefreshControl,
  PermissionsAndroid,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
  Animated as an,
  LayoutAnimation,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import SubHeader from '../../components/SubHeader';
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
  storagemmkv,
} from '../../constants/Constants';
import {styles} from './styles';
import {Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {apiCallPost, apiCallPut} from '../../services/Services';
import PostShimmering from '../../components/PostShimmering';
import FullScreenLoader from '../../components/FullScreenLoader';
import {useFocusEffect} from '@react-navigation/native';
import CreateCircular from './CreateCircular';
import ViewCircular from './ViewCircular';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS, {DocumentDirectoryPath, downloadFile} from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import AnimatedPlusBtn from '../../components/AnimatedPlusBtn';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CircularFilter from './CircularFilter';
import {ScrollView} from 'react-native';
import moment from 'moment';
import {toast} from '../../global/GlobalFunctions';
import RenderItem from './RenderItem';
import {FlashList} from '@shopify/flash-list';
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import ImageView from 'react-native-image-viewing';
import { withTheme , useTheme } from 'react-native-paper';
import SendMailModal from './SendMailModal';
import AsyncStorage from '@react-native-async-storage/async-storage';

// const PAGE_SIZE = 5;

const Circulars = ({theme, navigation}) => {
  const scaleX = useSharedValue(1);
      // const { colors } = useTheme();
const colors = theme.colors;
  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [viewImage, setViewImage] = useState({visible: false, data: null});

  //below states are for filter
  const [date, setDate] = useState({
    fromDate: null,
    toDate: null,
  });

  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedCirculars, setSelectedCirculars] = useState([]);
  const [selectedVenues, setSelectedVenues] = useState([]);

  const [searchState, setSearchState] = useState({
    searchInput: '',
    searchText: [],
  });

  const [filterModal, setFilterModal] = useState(false);
  //above states are for filter

  const [searchVisible, setSearchVisible] = useState(false);

  const [circularViewModal, setCircularViewModal] = useState({
    visible: false,
    data: '',
  });

  const [sendMailModal, setSendMailModal] = useState({
    visible: false,
    data: null,
  });

  const [circularData, setCircularData] = useState([]);

  const [createCircularModal, setCreateCircularModal] = useState(false);

  const [lastIndex, setLastIndex] = useState(null);
  const [pageIndex, setPageIndex] = useState(1);
  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [loaderAct, setLoaderAct] = useState(false);

  const [showRejectRemark2, setShowRejectRemark2] = useState(false);
  const [showRejectRemark3, setShowRejectRemark3] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setPageIndex(1);
      setCircularData([]);
      setSearchState({searchInput: '', searchText: []});
      setDate({fromDate: null, toDate: null});
      setSelectedFed([]);
      setSelectedUnits([]);
      setSelectedGroups([]);
      setSelectedCirculars([]);
    });

    return unsubscribe;
  }, []);

  // useEffect(() => {
  //   // console.log('in effect pageIndex');
  //   _getCirculars();
  // }, [pageIndex]);

  useFocusEffect(
    useCallback(() => {
      _getCirculars();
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
        runOnJS(_createCircularHandler)();
        // scaleX.value = 1;
      },
    );
  };

  const onRefresh = () => {
    setRefreshing(true);
    setSearchState({searchInput: '', searchText: []});
    setSelectedGroups([]);
    setSelectedUnits([]);
    setSelectedFed([]);
    setSelectedVenues([]);
    setSelectedCirculars([]);
    setDate({fromDate: null, toDate: null});
    _getCirculars();
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  };

  const _createCircularHandler = useCallback(() => {
    // navigation.navigate('CreateCircular_Stack');
    setCreateCircularModal(true);
  }, []);

  const _getCirculars = async (
    searchTextArray,
    selectedFd,
    selectedUnt,
    selectedGrp,
    selectedVns,
    selectedCrs,
    selectedDates,
  ) => {
    try {
      if (pageIndex === 1) {
        setLoader(true);
      } else {
        setFooterLoader(true);
      }
      console.log('_getCirculars called');

      isLoadingRef.current = true;
      pageIndexRef.current = 1;

      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }

      let searchFilter = '';
      let temp = '';

      if (searchTextArray?.length >= 1) {
        searchFilter = ' AND ';

        for (let i = 0; i < searchTextArray.length; i++) {
          if (i == searchTextArray.length - 1) {
            temp =
              temp +
              ` CREATOR_NAME like '%${searchTextArray[i]}%'  OR SUBJECT like '%${searchTextArray[i]}%'`;
            break;
          }
          temp =
            temp +
            ` CREATOR_NAME like '%${searchTextArray[i]}%' OR SUBJECT like '%${searchTextArray[i]}%' OR`;
        }
        searchFilter = searchFilter + '(' + temp + ')';
      }

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      if (selectedGrp?.length >= 1) {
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
        for (let i = 0; i < selectedFd.length; i++) {
          if (i == selectedFd.length - 1) {
            temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFd[i]}%'`;
            break;
          }

          temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFd[i]}%' OR`;
        }

        selectedFedFilter = selectedFedFilter + '(' + temp4 + ')';
      }

      let selectedCircularsFilter = ' AND ';
      let temp6 = '';
      if (selectedCrs?.length >= 1) {
        for (let i = 0; i < selectedCrs.length; i++) {
          if (i == selectedCrs.length - 1) {
            temp6 = temp6 + ` CIRCULAR_TYPE_NAME like '%${selectedCrs[i]}%'`;
            break;
          }

          temp6 = temp6 + ` CIRCULAR_TYPE_NAME like '%${selectedCrs[i]}%' OR`;
        }

        selectedCircularsFilter = selectedCircularsFilter + '(' + temp6 + ')';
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


      let mapInviteeFilter = "";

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
        filter:
` AND ((SIGNING_AUTHORITY3=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY3=1 AND SIGNING_AUTHORITY3_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (SIGNING_AUTHORITY2=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY2=1 AND SIGNING_AUTHORITY2_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (CREATER_ID=${global.userID} AND IS_DELETED=0) OR (STATUS='P' AND IS_DELETED=0) ) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${filterToShow}` +
// ` AND ((SIGNING_AUTHORITY3=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY3=1 AND SIGNING_AUTHORITY3_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (SIGNING_AUTHORITY2=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY2=1 AND SIGNING_AUTHORITY2_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (CREATER_ID=${global.userID} AND IS_DELETED=0) OR (STATUS='P' AND IS_DELETED=0) ) ${mapInviteeFilter} ${filterToShow}` +
          (searchTextArray?.length == 0 ? '' : searchFilter) +
          (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFd?.length >= 1 ? selectedFedFilter : '') +
          (selectedCrs?.length >= 1 ? selectedCircularsFilter : '') +
          (date.toDate != null ? dateFilter : ''),
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE',
        sortValue: 'desc',
      };

      let res = await apiCallPost('api/circular/get', body);

      console.log('get Circulars ROLE_ID',ROLE_ID);
      console.log('get Circulars body',body);
      console.log('get Circulars res',res.code);

      if (res.code === 200) {
        if (pageIndex === 1) {
          setCircularData(res.data);
          isLoadingRef.current = false;
          let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
          lastPageIndexRef.current = lastPageNumber;
          return;
        }

      }
    } catch (error) {
      console.warn('get Circulars :', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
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
          await deleteCircular(item);

          trValue.setValue(0);
          trValue1.setValue(0);
          trValue2.setValue(0);
        }
        )

      })
    });
  }, []);

  const deleteCircular = useCallback(async (item) => {
    try {
      let body = {
        APPROVAL_DATETIME: item.APPROVAL_DATETIME,
        APPROVER_ID: item.APPROVER_ID,
        ATTACHED_PDF1: item.ATTACHED_PDF1,
        ATTACHED_PDF2: item.ATTACHED_PDF2,
        ATTACHED_PDF3: item.ATTACHED_PDF3,
        ATTACHMENT: item.ATTACHMENT,
        CIRCULAR_NO: item.CIRCULAR_NO,
        CIRCULAR_TYPE_ID: item.CIRCULAR_TYPE_ID,
        CIRCULAR_TYPE_NAME: item.CIRCULAR_TYPE_NAME,
        CLIENT_ID: 1,
        CREATER_FEDERATION_ID: item.CREATER_FEDERATION_ID,
        CREATER_ID: item.CREATER_ID,
        CREATOR_NAME: item.CREATOR_NAME,
        CREATOR_PROFILE_IMAGE: item.CREATOR_PROFILE_IMAGE,
        DATE: item.DATE,
        DESCRIPTION: item.DESCRIPTION,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME,
        ID: item.ID,
        IS_DELETED: true,
        LETTER_HEAD: item.LETTER_HEAD,
        LETTER_HEAD_ID: item.LETTER_HEAD_ID,
        MEMBER_ROLE: item.MEMBER_ROLE,
        REMARK: item.REMARK,
        ROLE_ID: item.ROLE_ID,
        SIGNING_AUTHORITY1: item.SIGNING_AUTHORITY1,
        SIGNING_AUTHORITY2: item.SIGNING_AUTHORITY2,
        SIGNING_AUTHORITY2_REMARK: item.SIGNING_AUTHORITY2_REMARK,
        SIGNING_AUTHORITY2_STATUS: item.SIGNING_AUTHORITY2_STATUS,
        SIGNING_AUTHORITY3: item.SIGNING_AUTHORITY3,
        SIGNING_AUTHORITY3_REMARK: item.SIGNING_AUTHORITY3_REMARK,
        SIGNING_AUTHORITY3_STATUS: item.SIGNING_AUTHORITY3_STATUS,
        SIGN_AUTHORITY_NAME2: item.SIGN_AUTHORITY_NAME2,
        SIGN_AUTHORITY_NAME3: item.SIGN_AUTHORITY_NAME3,
        SIGN_AUTHORITY_SIGN1: item.SIGN_AUTHORITY_SIGN1,
        SIGN_AUTHORITY_SIGN2: item.SIGN_AUTHORITY_SIGN2,
        SIGN_AUTHORITY_SIGN3: item.SIGN_AUTHORITY_SIGN3,
        SIGN_AUTORITY_NAME1: item.SIGN_AUTORITY_NAME1,
        STATUS: item.STATUS,
        SUBJECT: item.SUBJECT,
        SUBMITTED_TO_SIGNING_AUTHORITY2: item.SUBMITTED_TO_SIGNING_AUTHORITY2,
        SUBMITTED_TO_SIGNING_AUTHORITY3: item.SUBMITTED_TO_SIGNING_AUTHORITY3,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME,
        UPLOAD_STATUS: item.UPLOAD_STATUS,
      };

      let res = await apiCallPut('api/circular/update', body);

      if (res.code == 200) {
        toast("Circular Deleted Successfully");
        LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
        setCircularData((prev) => {
          let updatedList = prev.filter((elem, index) => (elem.ID != item.ID));
          return updatedList;
        });
      }
    } catch (error) {
      console.warn('deleteCircular error', error);
    }
  }, []);

  const loadMoreCirculars = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;

    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }

    console.log('loadMore Circulars gets called');
    try {
      let searchFilter = ' AND';
      let temp = '';
      if (searchState.searchText.length >= 1) {
        for (let i = 0; i < searchState.searchText.length; i++) {
          if (i == searchState.searchText.length - 1) {
            temp = temp + ` CREATOR_NAME like '%${searchState.searchText[i]}%'`;
            break;
          }
          temp =
            temp + ` CREATOR_NAME like '%${searchState.searchText[i]}%' OR`;
        }
      }
      searchFilter = searchFilter + temp;

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      if (selectedGroups.length >= 1) {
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
        for (let i = 0; i < selectedFed.length; i++) {
          if (i == selectedFed.length - 1) {
            temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFed[i]}%'`;
            break;
          }

          temp4 = temp4 + ` FEDERATION_NAME like '%${selectedFed[i]}%' OR`;
        }

        selectedFedFilter = selectedFedFilter + '(' + temp4 + ')';
      }

      let selectedCircularsFilter = ' AND ';
      let temp6 = '';
      if (selectedCirculars?.length >= 1) {
        for (let i = 0; i < selectedCirculars.length; i++) {
          if (i == selectedCirculars.length - 1) {
            temp6 = temp6 + ` CIRCULAR_TYPE_NAME like '%${selectedCirculars[i]}%'`;
            break;
          }

          temp6 = temp6 + ` CIRCULAR_TYPE_NAME like '%${selectedCirculars[i]}%' OR`;
        }

        selectedCircularsFilter = selectedCircularsFilter + '(' + temp6 + ')';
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
      // filter: '',
      filter:
      ` AND ((SIGNING_AUTHORITY3=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY3=1 AND SIGNING_AUTHORITY3_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (SIGNING_AUTHORITY2=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY2=1 AND SIGNING_AUTHORITY2_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (CREATER_ID=${global.userID} AND IS_DELETED=0) OR (STATUS='P' AND IS_DELETED=0) ) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${filterToShow}` +
      // ` AND ((SIGNING_AUTHORITY3=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY3=1 AND SIGNING_AUTHORITY3_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (SIGNING_AUTHORITY2=${global.userID} AND SUBMITTED_TO_SIGNING_AUTHORITY2=1 AND SIGNING_AUTHORITY2_STATUS NOT IN ('A','R') AND IS_DELETED=0 ) OR (CREATER_ID=${global.userID} AND IS_DELETED=0) OR (STATUS='P' AND IS_DELETED=0) ) ${mapInviteeFilter} ${filterToShow}` +
        (searchState.searchText.length == 0 ? '' : searchFilter) +
        (selectedGroups.length >= 1 ? selectedGroupsFilter : '') +
        (selectedUnits.length >= 1 ? selectedUnitsFilter : '') +
        (selectedFed.length >= 1 ? selectedFedFilter : '') +
        (selectedCirculars.length >= 1 ? selectedCircularsFilter : '') +
        (date.toDate != null ? dateFilter : ''),
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      sortKey: 'DATE',
      sortValue: 'desc',
    };
      let res = await apiCallPost('api/circular/get', body );
      console.log('load more circulars body', body);
      console.log('load more circulars res',res.code);
      if(res.code == 200){
        setCircularData([...circularData, ...res.data]);
        isLoadingRef.current = false;

      }
      setFooterLoader(false);
    } catch (error) {
      console.warn('load more error', error);
    }
  };

  const ItemSeparatorComponent = () => (
    <View
      style={{height: 10, backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR, width: '100%'}}
    />
  );

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        circularData.length <= 7 ? null :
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

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreCirculars(pageIndexRef.current);
    }
  };

  const isPermitted = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'External Storage Write Permission',
            message: 'App needs access to Storage data',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        alert('Write permission err', err);
        return false;
      }
    } else {
      return true;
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
      //   'http://giantsdemo.uvtechsoft.com:8928/static/groupActivity/' +
      //   fileName;

      const url = `${BASE_URL}static/circularPdf/${fileName}`;
      let ind = fileName.lastIndexOf('.');
      let justName = fileName.slice(0, ind);

      const extension = getUrlExtension(url);
      // const {config, fs} = RNFetchBlob;
      // let RootDir = fs.dirs.DownloadDir;
      // let localFile2 = RootDir + 'temporaryfile.' + extension;
      // Feel free to change main path according to your requirements.
      // const localFile = `${RNFS.DocumentDirectoryPath}/temporaryfile.${extension}`;
      const localFile = `${RNFS.DocumentDirectoryPath}/${justName}.${extension}`;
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
          // setLoaderAct(false);
          // console.log('file downloaded successfully');
          FileViewer.open(localFile);
        })
        .then(() => {
          // () => FileViewer.open(localFile)
          setLoaderAct(false);
          // console.log('file downloaded and showed successfully');
        })
        .catch(error => {
          setLoaderAct(false);
          console.warn('file download error', error);
        });
    } catch (error) {
      setLoaderAct(false);
      // console.log('directory error', error);
    }
  };

  const downloadCircular = async () => {
    if (await isPermitted()) {
      // const localFile = `${RNFS.DocumentDirectoryPath}/temporaryfile.${extension}`;
      const localFile = `${RNFS.DownloadDirectoryPath}/giantsDoc.pdf`;
      let options = {
        //Content to print
        // html:
        //   '<h1 style="text-align: center;"><strong>Hello Guys</strong></h1><p style="text-align: center;">Here is an example of pdf Print in React Native</p><p style="text-align: center;"><strong>Team About React</strong></p>',
        html: myHTML,
        //File Name
        fileName: 'test',
        //File directory
        directory: 'docs',
        // directory: localFile,
        // directory: RNFS.DownloadDirectoryPath,
      };

      try {
        let file = await RNHTMLtoPDF.convert(options);

        FileViewer.open(file.filePath) // absolute-path-to-my-local-file.
          .then(() => {
            // success
          })
          .catch(error => {
            // error
          });

        // setFilePath(file.filePath);
      } catch (error) {
        console.warn('file error', error);
      }
    }
  };

  const viewFile2 = async link => {

    const path = `${DocumentDirectoryPath}/C964047.pdf`;

    const headers = {
      Accept: 'application/pdf',
      'Content-Type': 'application/pdf',
      // 'Authorization': `Bearer [token]`
    };

    const options = {
      fromUrl: `${BASE_URL}/static/circularPdf/C964047.pdf`,
      toFile: path,
      headers: headers,
    };

    const response = await downloadFile(options);

    response.promise.then(async res => {
      if (res && res.statusCode == 200 && res.bytesWritten > 0) {
        FileViewer.open(path)
          .then(() => {
            //Can do anything you want after opening the file successfully
            // console.log('Success');
          })
          .catch(_err => {
            //Handle failure here
            console.warn(_err);
          });
      }
    });
  };

  const viewFile1 = async link => {
  };

  const onPublishPress = async (item) => {
    try {

      let body = {
        APPROVAL_DATETIME: item.APPROVAL_DATETIME,
        APPROVER_ID: item.APPROVER_ID,
        // ARCHIVE_FLAG: route.params.item.ARCHIVE_FLAG,
        ATTACHMENT: item.ATTACHMENT,
        ATTACHED_PDF1: item.ATTACHED_PDF1,
        ATTACHED_PDF2: item.ATTACHED_PDF2,
        ATTACHED_PDF3: item.ATTACHED_PDF3,
        CIRCULAR_NO: item.CIRCULAR_NO, //
        CIRCULAR_TYPE_ID:item.CIRCULAR_TYPE_ID,
        CIRCULAR_TYPE_NAME: item.CIRCULAR_TYPE_NAME, //
        CLIENT_ID: 1,
        CREATER_FEDERATION_ID: item.CREATER_FEDERATION_ID, //new addedd
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE, // latest date when editing
        CREATER_ID: item.CREATER_ID,
        CREATOR_NAME: item.CREATOR_NAME, //
        CREATOR_PROFILE_IMAGE: item.CREATOR_PROFILE_IMAGE, //
        DATE: item.DATE,
        DESCRIPTION: item.DESCRIPTION,
        FEDERATION_ID: item.FEDERATION_ID, //
        FEDERATION_NAME: item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: item.FEDERATION_SHORT_NAME, //
        GROUP_ID: item.GROUP_ID, //
        GROUP_NAME: item.GROUP_NAME, //
        GROUP_SHORT_NAME: item.GROUP_SHORT_NAME, //
        ID: item.ID, //
        LETTER_HEAD: item.LETTER_HEAD,
        LETTER_HEAD_ID: item.LETTER_HEAD_ID,
        MEMBER_ROLE: item.MEMBER_ROLE, //
        // READ_ONLY: route.params.item.READ_ONLY,
        REMARK: item.REMARK,
        ROLE_ID: item.ROLE_ID,
        SIGNING_AUTHORITY1: item.SIGNING_AUTHORITY1,
        SIGNING_AUTHORITY2: item.SIGNING_AUTHORITY2,
        SIGNING_AUTHORITY2_REMARK: item.SIGNING_AUTHORITY2_REMARK,
        SIGNING_AUTHORITY2_STATUS: item.SIGNING_AUTHORITY2_STATUS,

        SIGNING_AUTHORITY3: item.SIGNING_AUTHORITY3,
        SIGNING_AUTHORITY3_REMARK: item.SIGNING_AUTHORITY3_REMARK,
        SIGNING_AUTHORITY3_STATUS: item.SIGNING_AUTHORITY3_STATUS,

        SIGN_AUTORITY_NAME1: item.SIGN_AUTORITY_NAME1, //
        SIGN_AUTHORITY_NAME2: item.SIGN_AUTHORITY_NAME2, //
        SIGN_AUTHORITY_NAME3: item.SIGN_AUTHORITY_NAME3, //

        SIGN_AUTHORITY_SIGN1: item.SIGN_AUTHORITY_SIGN1, //
        SIGN_AUTHORITY_SIGN2: item.SIGN_AUTHORITY_SIGN2, //
        SIGN_AUTHORITY_SIGN3: item.SIGN_AUTHORITY_SIGN3, //
        STATUS: 'P',

        // PDF1: '',

        SUBJECT: item.SUBJECT,
        SUBMITTED_TO_SIGNING_AUTHORITY2:item.SUBMITTED_TO_SIGNING_AUTHORITY2,
        SUBMITTED_TO_SIGNING_AUTHORITY3: item.SUBMITTED_TO_SIGNING_AUTHORITY3,
        UNIT_ID: item.UNIT_ID, //
        UNIT_NAME: item.UNIT_NAME, //
        UNIT_SHORT_NAME: item.UNIT_SHORT_NAME, //
        UPLOAD_STATUS: item.UPLOAD_STATUS,
        GROUP_ID_TO_SHOW: item.GROUP_ID,
        FEDERATION_ID_TO_SHOW: item.FEDERATION_ID,
        UNIT_ID_TO_SHOW: item.UNIT_ID,
      };

      // console.log('Approve by signing authority 3',body);

      let res = await apiCallPut('api/circular/update', body);
      if (res.code === 200) {
        toast('Circular Published');
        _getCirculars();
      } else {
        toast('Something Went Wrong');
      }
      
    } catch (error) {
      console.warn('onPublishPress in Circulars',error);
    }
  }

  const render = ({item, index}) => {
    return (
      <RenderItem
        item={item}
        index={index}
        navigation={navigation}
        downloadViewFile={downloadViewFile}
        viewFile1={viewFile1}
        viewFile2={viewFile2}
        setCircularViewModal={setCircularViewModal}
        setViewImage={setViewImage}
        setSendMailModal={setSendMailModal}
        deleteCircular={deleteCircular}
        deleteAnimation={deleteAnimation}
        onPublishPress={onPublishPress}
      />
    );
  };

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
                _getCirculars(
                  updatedList,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  selectedCirculars,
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
                _getCirculars(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  updatedList,
                  selectedVenues,
                  selectedCirculars,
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
                _getCirculars(
                  searchState.searchText,
                  selectedFed,
                  updatedList,
                  selectedGroups,
                  selectedVenues,
                  selectedCirculars,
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
                _getCirculars(
                  searchState.searchText,
                  updatedList,
                  selectedUnits,
                  selectedGroups,
                  selectedVenues,
                  selectedCirculars,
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
                _getCirculars(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  updatedList,
                  selectedCirculars,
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

  const filterCircularsTextViewRenderer = useCallback(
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
                let updatedList = selectedCirculars.filter(
                  elem => elem != item,
                );
                setSelectedCirculars(updatedList);
                _getCirculars(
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
    [selectedCirculars],
  );

  return (
    <View style={{flex: 1, 
    // backgroundColor: BACKGROUND_COLOR
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      <Header
        getOut={() => {
          // navigation.navigate('Login');
        }}
      />

      {/* {global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader
          title="Circulars"
          onPress={() => {
            setCreateCircularModal(true);
          }}
        />
      ) : null} */}

      <View style={{paddingHorizontal: 10, paddingTop: 10}}>
        <View style={styles.containerViewStyle}>
          {searchVisible ? (
            <>
              <TextInput
                placeholder="Seach Circulars"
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
                  _getCirculars(
                    newList,
                    selectedFed,
                    selectedUnits,
                    selectedGroups,
                    selectedVenues,
                    true,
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
                {'Circulars'}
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

      {/* Text Renderer   */}

      {(searchState.searchText.length >= 1 ||
        selectedGroups.length >= 1 ||
        selectedUnits.length >= 1 ||
        selectedFed.length >= 1 ||
        selectedVenues.length >= 1 ||
        selectedCirculars.length >= 1) && (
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
            {filterCircularsTextViewRenderer(selectedCirculars)}
          </ScrollView>
        </View>
      )}

      <View style={{padding: 10, height: deviceHeight, width: deviceWidth}}>
        {/* {loader && <FullScreenLoader />} */}
        {loaderAct && <FullScreenLoader />}
        {/* {loader && <PostShimmering />} */}

        {loader ? (
          <PostShimmering />
        ) : (
          // <FlatList
          <FlashList
            data={circularData}
            estimatedItemSize={189}
            scrollEventThrottle={8}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={ItemSeparatorComponent}
            ref={flatRef}
            keyExtractor={(item, index) => `keys_${item.ID}`}
            ListFooterComponent={ListFooterComponent}
            contentContainerStyle={{paddingBottom: 300}} 
            onEndReached={onEndReached}
            onEndReachedThreshold={0.05}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            // renderItem={renderItem}
            renderItem={render}
          />
        )}
      </View>

      {/* {global.roleName == 'Federation President' || 
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <PlusBtn onPress={_createCircularHandler} />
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

      {createCircularModal && (
        <CreateCircular
          scaleX={scaleX}
          _getCirculars={_getCirculars}
          onClose={() => setCreateCircularModal(false)}
        />
      )}

      {sendMailModal.visible && (<SendMailModal item={sendMailModal.data} onClose={() => {setSendMailModal({visible: false, data: null})}} />)}

      <ImageView
        images={viewImage.data}
        imageIndex={0}
        visible={viewImage.visible}
        presentationStyle="overFullScreen"
        backgroundColor="#000"
        onRequestClose={() => {
          setViewImage({visible: false, data: null});
          // setImageData([]);
          // setImageView(false);
        }}
      />

      {circularViewModal.visible && (
        <ViewCircular
          data={circularViewModal.data}
          onClose={() => setCircularViewModal({visible: false, data: ''})}
          leftID={
            circularViewModal.data.LETTER_HEAD_ID
              ? circularViewModal.data.LETTER_HEAD_ID
              : ''
          }
          DATE={circularViewModal.data.DATE}
          S1={
            circularViewModal.data.SIGNING_AUTHORITY1
              ? {S1: true, ID: circularViewModal.data.SIGNING_AUTHORITY1}
              : {S1: false, ID: ''}
          }
          S2={
            circularViewModal.data.SIGNING_AUTHORITY2
              ? {S2: true, ID: circularViewModal.data.SIGNING_AUTHORITY2}
              : {S2: false, ID: ''}
          }
          S3={
            circularViewModal.data.SIGNING_AUTHORITY3
              ? {S3: true, ID: circularViewModal.data.SIGNING_AUTHORITY3}
              : {S3: false, ID: ''}
          }
          SIGNING_AUTHORITY1={circularViewModal.data.SIGNING_AUTHORITY1}
          SIGNING_AUTHORITY2={circularViewModal.data.SIGNING_AUTHORITY2}
          SIGNING_AUTHORITY3={circularViewModal.data.SIGNING_AUTHORITY3}
        />
      )}

      {filterModal && (
        <CircularFilter
          selectedFed={selectedFed}
          setSelectedFed={setSelectedFed}
          selectedGroups={selectedGroups}
          setSelectedGroups={setSelectedGroups}
          selectedUnits={selectedUnits}
          setSelectedUnits={setSelectedUnits}
          selectedVenues={selectedVenues}
          setSelectedVenues={setSelectedVenues}
          selectedCirculars={selectedCirculars}
          setSelectedCirculars={setSelectedCirculars}
          firstParam={searchState.searchText}
          _getCirculars={_getCirculars}
          date={date}
          setDate={setDate}
          onClose={() => setFilterModal(false)}
        />
      )}
    </View>
  );
};

export default withTheme(Circulars);

// const styles = StyleSheet.create({});
