import {
  StyleSheet,
  Text,
  View,
  Image,
  RefreshControl,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Animated
} from 'react-native';
import React, {useState, useRef, useCallback} from 'react';
import {styles} from './Styles';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {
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
} from '../../../constants/Constants';
import ReadText2 from '../../../components/ReadText2';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../../components/Header';
import {useEffect} from 'react';
import {apiCallPost, apiCallPut} from '../../../services/Services';
import moment from 'moment';
import {ActivityIndicator} from 'react-native';
import PostShimmering from '../../../components/PostShimmering';
import {toast} from '../../../global/GlobalFunctions';
import ProjectFilter from '../project_filter/ProjectFilter';
import ImageView from 'react-native-image-viewing';
import ImageShower from '../../../components/ImageShower';
import PlusBtn from '../../../components/PlusBtn';
import CreateProject from '../create_project/CreateProject';
import EditProject from '../edit_project/EditProject';
import RenderItem from '../RenderItem';
import { useTheme } from 'react-native-paper';
import { LayoutAnimation } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Project = ({navigation}) => {
  const { colors } = useTheme();
  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [editModal, setEditModal] = useState({visible: false, item: {}});

  const [projectsData, setProjectsData] = useState([]);

  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [searchState, setSearchState] = useState({
    searchInput: '',
    searchText: [],
  });

  const [searchVisible, setSearchVisible] = useState(false);

  //below states are for filter
  const [filterModal, setFilterModal] = useState(false);
  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedProjectTypes, setSelectedProjectTypes] = useState([]);

  const [date, setDate] = useState({
    fromDate: null,
    toDate: null,
  });

  const [imageView, setImageView] = useState({visible: false, data: []});

  const [createProject, setCreateProject] = useState(false);

  useEffect(() => {
    _getProjects();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setSearchState({searchInput: '', searchText: []});
    setSelectedGroups([]);
    setSelectedUnits([]);
    setSelectedFed([]);
    setSelectedProjectTypes([]);
    setDate({fromDate: null, toDate: null});
    setTimeout(() => {
      _getProjects();
      setRefreshing(false);
    }, 700);
  };

  const _getProjects = async (
    searchTextArray,
    selectedFd,
    selectedUnt,
    selectedGrp,
    selectedPrt,
    selectedDates,
  ) => {
    try {
      setLoader(true);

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
              `PROJECT_NAME like '%${searchTextArray[i]}%' OR PROJECT_TYPE_NAME like '%${searchTextArray[i]}%' OR DESCRIPTION like '%${searchTextArray[i]}%' OR AWARDS_RECEIVED like '%${searchTextArray[i]}%'`;
            break;
          }
          temp =
            temp +
            ` PROJECT_NAME like '%${searchTextArray[i]}%' OR PROJECT_TYPE_NAME like '%${searchTextArray[i]}%' OR DESCRIPTION like '%${searchTextArray[i]}%' OR AWARDS_RECEIVED like '%${searchTextArray[i]}%' OR `;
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

      let selectedProjectTypesFilter = ' AND ';
      let temp5 = '';
      if (selectedPrt?.length >= 1) {
        for (let i = 0; i < selectedPrt.length; i++) {
          if (i == selectedPrt.length - 1) {
            temp5 = temp5 + ` PROJECT_TYPE_NAME like '%${selectedPrt[i]}%'`;
            break;
          }

          temp5 = temp5 + ` PROJECT_TYPE_NAME like '%${selectedPrt[i]}%' OR`;
        }

        selectedProjectTypesFilter =
          selectedProjectTypesFilter + '(' + temp5 + ')';
      }

      let dateFilter = '';
      if (selectedDates && date.fromDate != null && date.toDate != null) {
        dateFilter = ` AND ( (DATE_OF_PROJECT BETWEEN '${moment(
          date.fromDate,
        ).format('YYYY-MM-DD')} 00:00:00' AND '${moment(date.toDate).format(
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
      // filter: " AND FEDERATION_ID=7",
      filter:
        '' +
        (searchTextArray?.length == 0 ? '' : searchFilter) +
        (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
        (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
        (selectedFd?.length >= 1 ? selectedFedFilter : '') +
        (selectedPrt?.length >= 1 ? selectedProjectTypesFilter : '') +
        (date.toDate != null ? dateFilter : '') +
        ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${filterToShow}`,
        // ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${mapInviteeFilter} ${filterToShow}`,
      pageIndex: 1,
      pageSize: PAGE_SIZE,
      sortKey: 'DATE_OF_PROJECT',
      sortValue: 'desc',
    }
      let res = await apiCallPost('api/groupProjects/get', body);

      // console.log('get projects body',body);
      // console.log('get projects res',res.code);
      // console.log('get projects res',res.data.length);
      // console.log('get projects res',res.count);
      // console.log('get projects res',res);

      if (res.code === 200) {
        let arr = doIt(res.data);
        setProjectsData(arr);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        return;
      }
    } catch (error) {
      console.warn('erroe while getting projects fetching', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const loadMoreProjects = async pageIndex => {
    try {
      setFooterLoader(true);
      isLoadingRef.current = true;

      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }

      let searchFilter = ' AND';
      let temp = '';
      if (searchState.searchText.length >= 1) {
        for (let i = 0; i < searchState.searchText.length; i++) {
          if (i == searchState.searchText.length - 1) {
            temp =
              temp +
              ` PROJECT_NAME like '%${searchState.searchText[i]}%' OR PROJECT_TYPE_NAME like '%${searchState.searchText[i]}%' OR DESCRIPTION like '%${searchState.searchText[i]}%' OR AWARDS_RECEIVED like '%${searchState.searchText[i]}%'`;
            break;
          }
          temp =
            temp +
            ` PROJECT_NAME like '%${searchState.searchText[i]}%' OR PROJECT_TYPE_NAME like '%${searchState.searchText[i]}%' OR DESCRIPTION like '%${searchState.searchText[i]}%' OR AWARDS_RECEIVED like '%${searchState.searchText[i]}%' OR`;
        }
      }
      searchFilter = searchFilter + temp;

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      if (selectedGroups.length >= 1) {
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

      let selectedProjectTypesFilter = ' AND ';
      let temp5 = '';
      if (selectedProjectTypes?.length >= 1) {

        for (let i = 0; i < selectedProjectTypes.length; i++) {
          if (i == selectedProjectTypes.length - 1) {
            temp5 =
              temp5 + ` PROJECT_TYPE_NAME like '%${selectedProjectTypes[i]}%'`;
            break;
          }

          temp5 =
            temp5 + ` PROJECT_TYPE_NAME like '%${selectedProjectTypes[i]}%' OR`;
        }

        selectedProjectTypesFilter =
          selectedProjectTypesFilter + '(' + temp5 + ')';
      }

      let dateFilter = '';
      if (date.fromDate != null && date.toDate != null) {
        dateFilter = ` AND ( (DATE_OF_PROJECT BETWEEN '${moment(
          date.fromDate,
        ).format('YYYY-MM-DD')} 00:00:00' AND '${moment(date.toDate).format(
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
        '' +
        (searchState.searchText.length == 0 ? '' : searchFilter) +
        (selectedGroups.length >= 1 ? selectedGroupsFilter : '') +
        (selectedUnits.length >= 1 ? selectedUnitsFilter : '') +
        (selectedFed.length >= 1 ? selectedFedFilter : '') +
        (selectedProjectTypes.length >= 1 ? selectedProjectTypesFilter : '') +
        (date.toDate != null ? dateFilter : '') +
        ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${filterToShow}`,
        // ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P')) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} ${mapInviteeFilter} ${filterToShow}`,
      // filter: searchTextArray?.length == 0 ? '' : searchFilter + selectedGroups.length>=1 ? selectedGroupsFilter : '' ,
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      sortKey: 'DATE_OF_PROJECT',
      sortValue: 'desc',
    }

      let res = await apiCallPost('api/groupProjects/get',body );

      // console.log('bodyyyy',body);
      // console.log('bodyyyy',res.code);
      // console.log('bodyyyy',res.data.length);

      if (res.code == 200) {
        let projectArray = doIt(res.data);
        let arr = [...projectsData, ...projectArray];
        setProjectsData(arr);
        isLoadingRef.current = false;
        setFooterLoader(false);
      }
    } catch (error) {
      console.warn('load more ', error);
    } finally {
      setFooterLoader(false);
    }
  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreProjects(pageIndexRef.current);
    }
  };

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        projectsData.length <= 7 ? null :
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

  const _createProjectsHandler = useCallback(() => {
    setCreateProject(true);
  }, []);

  const onImageTouch = useCallback(
    item => {
      let temp = [];

      item.PHOTO1.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupProjectPhotos/' + item.PHOTO1,
            descrip: item.PROJECT_TYPE_NAME,
          })
        : null;

      item.PHOTO2.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupProjectPhotos/' + item.PHOTO2,
            descrip: item.PROJECT_TYPE_NAME,
          })
        : null;

      item.PHOTO3.trim() != ''
        ? temp.push({
            uri: BASE_URL + 'static/groupProjectPhotos/' + item.PHOTO3,
            descrip: item.PROJECT_TYPE_NAME,
          })
        : null;

      // setImageData(item.images);
      // setImageData(temp);
      setImageView({visible: true, data: temp});
    },
    [imageView.data, imageView.visible],
  );

  const getStatus = statusID => {
    switch (statusID) {
      case 'P':
        return 'Upcoming';
        break;
      case 'C':
        return 'Completed';
        break;
      case 'H':
        return 'On hold';
        break;
      case 'S':
        return 'In Process';
        break;

      default:
        break;
    }
  };

  const deleteAnimation = useCallback((item, trValue, trValue1, trValue2, ) => {
    // _deletePostHandler(item, item.ID)
    Animated.timing(trValue, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start( () => {

      Animated.timing(trValue1, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start( () => {

        Animated.timing(trValue2, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start(async () => {
          await deleteProject(item);

          trValue.setValue(0);
          trValue1.setValue(0);
          trValue2.setValue(0);
        }
        )

      })
    });
  },[]);

  const onPublishPress = async (item) => {
    try {

      let body = {
        // ARCHIVE_FLAG: item.ARCHIVE_FLAG,
        AWARDS_RECEIVED: item.AWARDS_RECEIVED,
        BENIFICIERY_DETAILS: item.BENIFICIERY_DETAILS,
        CLIENT_ID: 1,
        CREATOR_ID: item.CREATOR_ID,
        CURRENT_STATUS: item.CURRENT_STATUS,
  
        // CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
        DATE_OF_PROJECT: item.DATE_OF_PROJECT,
        DESCRIPTION: item.DESCRIPTION,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        GROUP_ID: item.GROUP_ID,
        GROUP_NAME: item.GROUP_NAME,
        ID: item.ID,
        IS_DELETED: item.IS_DELETED,
        NAME: item.NAME,
        PROJECT_TYPE_NAME: item.PROJECT_TYPE_NAME,
        READ_ONLY: item.READ_ONLY,
  
        PHOTO1: item.PHOTO1,
        PHOTO2: item.PHOTO2,
        PHOTO3: item.PHOTO3,
        PROJECT_NAME: item.PROJECT_NAME,
        PROJECT_TYPE_ID: item.PROJECT_TYPE_ID,
        PROJECT_TYPE_NAME: item.PROJECT_TYPE_NAME,
        STATUS: 'P',
        TOTAL_EXPENSES: item.TOTAL_EXPENSES,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        WEB_STATUS: item.WEB_STATUS,
        GROUP_ID_TO_SHOW: item.GROUP_ID,
        FEDERATION_ID_TO_SHOW: item.FEDERATION_ID,
        UNIT_ID_TO_SHOW: item.UNIT_ID,
      };
  
      console.log('\n\nedit body', body);
  
      let res = await apiCallPut('api/groupProjects/update', body);
  
      console.log('edit res', res);
      if (res.code == 200) {
        toast('Project Published Successfully');
        _getProjects();
      } else {
        toast('Something Went Wrong');
      }
      
    } catch (error) {
      console.warn('onPublishPress in Project',error);
    }
  }

  const _render = useCallback(({item, index}) => {
    return (
      <RenderItem
        item={item}
        getStatus={getStatus}
        setEditModal={setEditModal}
        onImageTouch={onImageTouch}
        deleteProject={deleteProject}
        deleteAnimation={deleteAnimation}
        onPublishPress={onPublishPress}
      />
    );
  }, []);

  const deleteProject = useCallback(async item => {
    let body = {
      AWARDS_RECEIVED: item.AWARDS_RECEIVED,
      BENIFICIERY_DETAILS: item.BENIFICIERY_DETAILS,
      CLIENT_ID: 1,
      CREATOR_ID: item.CREATOR_ID,
      CURRENT_STATUS: item.CURRENT_STATUS,
      DATE_OF_PROJECT: item.DATE_OF_PROJECT,
      DESCRIPTION: item.DESCRIPTION,
      FEDERATION_ID: item.FEDERATION_ID,
      FEDERATION_NAME: item.FEDERATION_NAME,
      GROUP_ID: item.GROUP_ID,
      GROUP_NAME: item.GROUP_NAME,
      ID: item.ID,
      IS_DELETED: true,
      NAME: item.NAME,
      PHOTO1: item.PHOTO1,
      PHOTO2: item.PHOTO2,
      PHOTO3: item.PHOTO3,
      PROJECT_NAME: item.PROJECT_NAME,
      PROJECT_TYPE_ID: 27,
      PROJECT_TYPE_NAME: item.PROJECT_TYPE_NAME,
      STATUS: item.STATUS,
      TOTAL_EXPENSES: item.TOTAL_EXPENSES,
      UNIT_ID: item.UNIT_ID,
      UNIT_NAME: item.UNIT_NAME,
      WEB_STATUS: item.WEB_STATUS,
    };

    let res = await apiCallPut('api/groupProjects/update', body);
    if (res.code == 200) {
      toast('Project Deleted Successfully');
      LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
      setProjectsData(prev => {
        let updatedList = prev.filter((elem, index) => {
          return elem.ID != item.ID;
        });

        return updatedList;
      });
    }
  }, []);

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
                _getProjects(
                  updatedList,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedProjectTypes,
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
                  selectedProjectTypes,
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
                  selectedProjectTypes,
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
                  selectedProjectTypes,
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

  const filterProjectTypeTextViewRenderer = useCallback(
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
                let updatedList = selectedProjectTypes.filter(
                  elem => elem != item,
                );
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
    [selectedProjectTypes],
  );

  return (
    <View style={{flex: 1, 
    // backgroundColor: BACKGROUND_COLOR
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      {/* <Header
        getOut={() => {
          navigation.navigate('Login');
        }}
      /> */}

      {/* Search  */}

      <View style={{paddingHorizontal: 10, paddingTop: 10}}>
        <View style={styles.containerViewStyle}>
          {searchVisible ? (
            <>
              <TextInput
                placeholder="Seach Projects"
                autoFocus
                value={searchState.searchInput}
                placeholderTextColor="#828282"
                onSubmitEditing={() => {
                  let text = searchState.searchInput;
                  if(text == undefined || text == null){
                    return;
                  }
                  if (!text.replace(/\s/g, '').length) {
                    // xxxx
                    // console.log(
                    //   'string only contains whitespace (ie. spaces, tabs or line breaks)',
                    // );
                    toast('Please Enter Valid Text ');
                    return;
                  }

                  let newList = [
                    ...searchState.searchText,
                    searchState.searchInput,
                  ];
                  setSearchState({searchInput: '', searchText: newList});
                  _getProjects(newList);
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
                {'Projects'}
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
                    // toast('Coming Soon');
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
        selectedProjectTypes.length >= 1) && (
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
            {filterProjectTypeTextViewRenderer(selectedProjectTypes)}
          </ScrollView>
        </View>
      )}

      <View style={styles.container}>
        {/* Tile Design */}

        {loader ? (
          <PostShimmering />
        ) : (
          <FlashList
          // <FlatList
            data={projectsData}
            ref={flatRef}
            // estimatedItemSize={450}
            estimatedItemSize={484}
            keyExtractor={(item, index) => `${item.ID}`}
            initialNumToRender={5}
            // estimatedItemSize={644}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 180,
              paddingHorizontal: 10,
              paddingTop: 10,
            }}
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

      {global.memberRole != 'Member' ? <PlusBtn onPress={_createProjectsHandler} /> : null}

      {editModal.visible && (
        <EditProject
          item={editModal.item}
          _getProjects={_getProjects}
          onClose={() => setEditModal({visible: false, item: {}})}
        />
      )}

      {createProject && (
        <CreateProject
          _getProjects={_getProjects}
          onClose={() => setCreateProject(false)}
        />
      )}

      {imageView.visible && (
        <ImageShower
          data={imageView.data}
          onClose={() => setImageView({visible: false, data: []})}
        />
      )}

      {filterModal && (
        <ProjectFilter
          selectedFed={selectedFed}
          setSelectedFed={setSelectedFed}
          selectedGroups={selectedGroups}
          setSelectedGroups={setSelectedGroups}
          selectedUnits={selectedUnits}
          setSelectedUnits={setSelectedUnits}
          selectedProjectTypes={selectedProjectTypes}
          setSelectedProjectTypes={setSelectedProjectTypes}
          firstParam={searchState.searchText}
          _getProjects={_getProjects}
          date={date}
          setDate={setDate}
          onClose={() => setFilterModal(false)}
        />
      )}
    </View>
  );
};

export default Project;
