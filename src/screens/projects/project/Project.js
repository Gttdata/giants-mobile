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
    // console.log("refreshing called");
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
    // console.log('date params in get meeting', selectedDates);
    // if (selectedDates) {
    // console.log('date states', date);
    // console.log('toDateeeeeddddddddddddddee', date.toDate);
    // }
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

      let selectedProjectTypesFilter = ' AND ';
      let temp5 = '';
      if (selectedPrt?.length >= 1) {
        console.log('in selected PROJECT_TYPE_NAME condition', selectedPrt);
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

      let res = await apiCallPost('api/groupProjects/get', {
        // filter: " AND FEDERATION_ID=7",
        filter:
          '' +
          (searchTextArray?.length == 0 ? '' : searchFilter) +
          (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFd?.length >= 1 ? selectedFedFilter : '') +
          (selectedPrt?.length >= 1 ? selectedProjectTypesFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P'))`,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE_OF_PROJECT',
        sortValue: 'desc',
      });
      // console.log('search filter', searchFilter);
      console.log('\n\n\nproject res', res);
      if (res.code === 200) {
        console.log('\n\n project count', res.count);

        let arr = doIt(res.data);
        setProjectsData(arr);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        return;
      }
      // console.log("meetings",res);
    } catch (error) {
      console.error('erroe while getting projects fetching', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const loadMoreProjects = async pageIndex => {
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

      let selectedProjectTypesFilter = ' AND ';
      let temp5 = '';
      if (selectedProjectTypes?.length >= 1) {
        console.log(
          'in selected PROJECT_TYPE_NAME condition',
          selectedProjectTypes,
        );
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

      let res = await apiCallPost('api/groupProjects/get', {
        filter:
          '' +
          (searchState.searchText.length == 0 ? '' : searchFilter) +
          (selectedGroups.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnits.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFed.length >= 1 ? selectedFedFilter : '') +
          (selectedProjectTypes.length >= 1 ? selectedProjectTypesFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          ` AND ((IS_DELETED=0 AND CREATOR_ID=${global.userID}) OR (IS_DELETED=0 AND STATUS='P'))`,
        // filter: searchTextArray?.length == 0 ? '' : searchFilter + selectedGroups.length>=1 ? selectedGroupsFilter : '' ,
        pageIndex: pageIndex,
        pageSize: PAGE_SIZE,
        sortKey: 'DATE_OF_PROJECT',
        sortValue: 'desc',
      });

      if (res.code == 200) {
        let projectArray = doIt(res.data);
        let arr = [...projectsData, ...projectArray];
        setProjectsData(arr);
        isLoadingRef.current = false;
        setFooterLoader(false);
      }
    } catch (error) {
      console.error('load more ', error);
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

  const _renderItem = useCallback(({item, index}) => {
    return (
      <View style={styles.tileDesin}>
        {item.STATUS == 'D' ? (
          <View style={{flexDirection: 'row'}}>
            <MaterialCommunityIcons
              name="note-outline"
              size={16}
              color="#34eb34"
            />
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: '#34eb34',
                marginLeft: 10,
              }}>
              In Draft Mode
            </Text>
          </View>
        ) : null}
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.projectName}>{item.PROJECT_NAME}</Text>

          {global.userID == item.CREATOR_ID && (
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
                      await deleteMeet(item);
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
                  // style={{alignSelf: 'center'}}
                  style={{marginTop: 16}}
                  name="edit"
                  size={28}
                  color={'#1890ff'}
                />
              ) : null}
            </View>
          )}

          {global.userID == item.CREATOR_ID && (
            <Feather
              onPress={() => {
                console.log('kddddddddddd');
                setEditModal({visible: true, item: item});
                // navigation.navigate('EditMeet_Stack', {
                //   item,
                //   from: 'editMeet',
                // });
              }}
              style={{alignSelf: 'center'}}
              name="edit"
              size={22}
              color="#707070"
            />
          )}
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View style={{flexDirection: 'row'}}>
            <Feather
              name="calendar"
              size={13}
              color="#FF7A7A"
              style={{marginRight: 5}}
            />
            <Text style={styles.dateStyle}>
              {moment(item.DATE_OF_PROJECT).format('DD MMM YYYY')}
            </Text>
          </View>

          {item.TOTAL_EXPENSES ? (
            <View style={{flexDirection: 'row'}}>
              <FontAwesome
                name="rupee"
                size={13}
                color="#FF7A7A"
                style={{marginRight: 5}}
              />
              <Text style={styles.dateStyle}>{item.TOTAL_EXPENSES}</Text>
            </View>
          ) : null}

          <View style={{flexDirection: 'row'}}>
            <Text style={[styles.dateStyle, {color: SECONDARY_COLOR}]}>
              Status:{' '}
            </Text>
            <Text style={[styles.dateStyle, {marginLeft: 4}]}>
              {getStatus(item.CURRENT_STATUS)}
            </Text>
          </View>
        </View>

        <Text style={styles.projectType}>{item.PROJECT_TYPE_NAME}</Text>
        <View style={{flexDirection: 'row'}}>
          <Text style={styles.organisedBy}>Organised By: </Text>
          <Text style={styles.organisedBy}>{item.GROUP_NAME}</Text>
        </View>

        {/* Beneficiery details   */}

        <ReadText2 paddingHorizontal={0} text={item.DESCRIPTION} />

        {/* Image */}
        {item.PHOTO1 != ' ' && (
          <TouchableOpacity
            style={{height: deviceHeight * 0.3, width: '100%'}}
            onPress={() => onImageTouch(item)}>
            <Image
              source={{
                uri: `${BASE_URL}static/groupProjectPhotos/` + item.PHOTO1,
              }}
              style={{
                height: '100%',
                width: '100%',
                borderRadius: BORDER_RADIUS,
              }}
            />
            {item.images.length - 1 != 0 && (
              <View
                style={{
                  height: 60,
                  width: 60,
                  backgroundColor: '#33333370',
                  borderRadius: 30,
                  position: 'absolute',
                  bottom: deviceHeight * 0.15 - 30,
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
        )}

        {/* Award Text */}
        <Text style={[styles.awardText, {fontSize: 10}]}>
          {item.PROJECT_TYPE_NAME}
        </Text>
      </View>
    );
  }, []);

  const _render = useCallback(({item, index}) => {
    return (
      <RenderItem
        item={item}
        getStatus={getStatus}
        setEditModal={setEditModal}
        onImageTouch={onImageTouch}
        deleteProject={deleteProject}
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
    console.log('\n\ndelete project body', body);

    let res = await apiCallPut('api/groupProjects/update', body);
    console.log('res of delete project');
    if (res.code == 200) {
      toast('Project Deleted Successfully');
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

  // console.log('editModaleditModal',editModal);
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
          <FlatList
            data={projectsData}
            ref={flatRef}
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

      <PlusBtn onPress={_createProjectsHandler} />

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
