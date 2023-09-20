import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  BackHandler,
  TextInput,
  Alert,
  LayoutAnimation,
  Animated as an
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import { withTheme , useTheme } from 'react-native-paper';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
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
  STATIC_URL,
  storagemmkv,
} from '../../constants/Constants';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {apiCallPost} from '../../services/Services';
import ImageView from 'react-native-image-viewing';
import moment from 'moment';
import LikedMember from './LikedMember';
import PostsComments from './PostsComments';
import PostShimmering from '../../components/PostShimmering';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import {renderHashTags, renderText, toast} from '../../global/GlobalFunctions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CreatePosts from './CreatePosts';
import PostFilter from './PostFilter';
import AnimatedPlusBtn from '../../components/AnimatedPlusBtn';
import Drawer from '../../components/Drawer';
import ChangePassword from '../change_password/ChangePassword';
import RNFetchBlob from 'rn-fetch-blob';
import Share from 'react-native-share';
import ShareLoader from '../../components/ShareLoader';
import RenderItem from './RenderItem';
import {FlashList} from '@shopify/flash-list';
import GroupDetailsModal from './GroupDetailsModal';
import AboutModal from './AboutModal';
import NestedRenderItem from './NestedRenderItem';
import EditPost from './EditPost';
import HeaderPost from './HeaderPost';
import PostSharePopup from './PostSharePopup';
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import PostDetails from './PostDetails';

const {width, height} = Dimensions.get('screen');
// const PAGE_SIZE = 5;
const fs = RNFetchBlob.fs;

const Posts = ({ theme, navigation}) => {
  const scaleX = useSharedValue(1);
  // const isFocused = useIsFocused();

  // const { colors } = useTheme();
  const colors = theme.colors;

  const [drawer, setDrawer] = useState(false);

  const [showDetails, setShowDetails] = useState({visible: false, data: null});

  const [modalVisible, setModalVisible] = useState(false);
  const [groupDetailsModal, setGroupDetailsModal] = useState({
    visible: false,
    ID: null,
  });

  const [editModal, setEditModal] = useState({visible: false, data: null});

  const GET_USER_REF = useRef(null);

  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  //below states are for filter
  const [date, setDate] = useState({
    fromDate: null,
    toDate: null,
  });

  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedHashtags, setSelectedHashtags] = useState([]);
  const [selectedPostCreatedBy, setSelectedPostCreatedBy] = useState([]);

  const [searchState, setSearchState] = useState({
    searchInput: '',
    searchText: [],
  });

  const [filterModal, setFilterModal] = useState(false);
  //above states are for filter

  const [searchVisible, setSearchVisible] = useState(false);
  const [aboutModal, setAboutModal] = useState({visible: false, ID: null});
  const [createPostModal, setCreatePostModal] = useState(false);

  const [posts, setPosts] = useState([]);
  const [imageView, setImageView] = useState(false);
  const [imageData, setImageData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [likeLoader, setLikeLoader] = useState(false);

  const [commentModal, setCommentModal] = useState({
    visible: false,
    postID: null,
  });

  const [pageIndex, setPageIndex] = useState(1);
  const [loader, setLoader] = useState(false);
  const [shareLoader, setShareLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);

  const [prevent, setPrevent] = useState(true);

  const [likeModal, setLikeModal] = useState({visible: false, ID: -1});

  const [sharePopUpModal, setSharePopUpModal] = useState({
    visible: false,
    data: null,
  });


  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setPrevent(false);
      setPageIndex(1);
      setPosts([]);

      setSearchState({searchInput: '', searchText: []});
      setSelectedGroups([]);
      setSelectedUnits([]);
      setSelectedFed([]);
      setSelectedPostCreatedBy([]);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      redirect();
      setPrevent(true);
      getPosts(); 

      // Add Event Listener for hardwareBackPress
      {
        global.memberRole == 'Member' &&
          BackHandler.addEventListener(
            'hardwareBackPress',
            // onBackPress
            back_Button_Press,
          );
      }

      return () => {
        // Once the Screen gets blur Remove Event Listener
        {
          global.memberRole == 'Member' &&
            BackHandler.removeEventListener(
              'hardwareBackPress',
              // onBackPress
              back_Button_Press,
            );
        }
      };
    }, []),
  );

  const sty = useAnimatedStyle(() => {
    let rotateX = interpolate(scaleX.value, [1, 1.4], [0, -205], {
      Extrapolate: Extrapolate.CLAMP,
    });
    let translateX = interpolate(scaleX.value, [1, 1.4], [0, 40], {
      Extrapolate: Extrapolate.CLAMP,
    });
    let translateY = interpolate(scaleX.value, [1, 1.4], [0, -90], {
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
        runOnJS(_createPostHandler)();
        // scaleX.value = 1;
      },
    );
  };

  const redirect = async () => {
    let af = await AsyncStorage.getItem('fromNoti');
    let cnt = await AsyncStorage.getItem('unreadNotiCount');
    if (af == 'yes' && cnt) {
      navigation.navigate('Notifications');
    }
  };

  const multiPostShare = async (
    i1 = '',
    i2 = '',
    i3 = '',
    DESCRIPTION = '',
    HASHTAGS = '',
    ID,
  ) => {
    let imagePath1 = null;
    let imagePath2 = null;
    let imagePath3 = null;

    let imageUrl1 = null;
    let imageUrl2 = null;
    let imageUrl3 = null;


    let hashtags = '';
    hashtags = HASHTAGS != '' ? renderHashTags(HASHTAGS) : '';

    if (hashtags == undefined) {
      hashtags = '';
    }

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

      // let arg2 = imagesPATH[1];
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

      // let imgs = [imageUrl1, imageUrl2, imageUrl3];

      if (imgs.length == 0) return;

      let shareImage = {
        title: 'Title of the Post', //string
        message: `\nKnow more at \n ${STATIC_URL}post-details;title=${ID}\n ${hashtags}`,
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
    } catch (error) {
      console.warn('multi error', error);
    }
  };

  const onPublishPress = async (data) => {
    try {

      let body = {
        CLIENT_ID: 1,
        COMMENT_COUNT: 0,
        CREATED_MODIFIED_DATE: data.CREATED_MODIFIED_DATE,
        CREATER_MEMBER_NAME: data.CREATER_MEMBER_NAME,
        CREATER_MEMBER_PROFILE: data.CREATER_MEMBER_PROFILE,

        DESCRIPTION: data.DESCRIPTION,
        FEDERATION_ID: data.FEDERATION_ID,
        FEDERATION_NAME: data.FEDERATION_NAME,
        GROUP_ID: data.GROUP_ID,

        HASHTAGS: data.HASHTAGS,
        HOME_GROUP_NAME: data.HOME_GROUP_NAME,
        ID: data.ID,
        IMAGE_URL1: data.IMAGE_URL1 ? data.IMAGE_URL1 : ' ',
        IMAGE_URL2: data.IMAGE_URL2 ? data.IMAGE_URL2 : ' ',
        IMAGE_URL3: data.IMAGE_URL3 ? data.IMAGE_URL3 : ' ',
        IS_DELETED: false,
        IS_EVENT_POST: data.IS_EVENT_POST,
        LIKE_COUNT: 0,
        LIKE_STATUS: data.LIKE_STATUS,
        MEMBER_ID: data.MEMBER_ID,
        MEMBER_ROLE: data.MEMBER_ROLE,

        POST_CREATED_DATETIME: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
        POST_CREATED_FEDERATION_ID: data.POST_CREATED_FEDERATION_ID,
        POST_CREATED_FEDERATION_NAME: data.POST_CREATED_FEDERATION_NAME,
        POST_CREATED_GROUP_ID: data.POST_CREATED_GROUP_ID,
        POST_CREATED_HOME_GROUP: data.POST_CREATED_HOME_GROUP,

        POST_CREATED_MEMBER_ID: data.POST_CREATED_MEMBER_NAME,
        POST_CREATED_MEMBER_NAME: data.POST_CREATED_MEMBER_NAME,
        POST_CREATED_MEMBER_ROLE: data.POST_CREATED_MEMBER_ROLE,
        POST_CREATED_PROFILE_IMAGE: data.POST_CREATED_PROFILE_IMAGE,
        POST_CREATED_UNIT_ID: data.POST_CREATED_UNIT_ID,
        POST_CREATED_UNIT_NAME: data.POST_CREATED_UNIT_NAME,

        POST_STATUS: 'P',
        POST_TYPE: data.POST_TYPE,
        ROLE_NAME: data.ROLE_NAME,
        STATUS: 1,
        TYPE_ID: data.TYPE_ID,
            UNIT_ID: data.UNIT_ID,
            UNIT_NAME: data.UNIT_NAME,
            WEB_POST_STATUS: data.WEB_POST_STATUS
      };


      let res = await apiCallPost('api/post/updatePost', body);

      if (res.code === 200) {
        toast('Post Published Successfully');
        getPosts();
      } else {
        toast(res.message);
        return;
      }
       
      
    } catch (error) {
      console.warn('onPublishPress error',error);
    } finally {

    }
  }

  // const postShare = imagesPATH => {
  //   let imagePath = null;
  //   RNFetchBlob.config({
  //     fileCache: true,
  //   })
  //     .fetch('GET', imagesPATH)
  //     // the image is now dowloaded to device's storage
  //     .then(resp => {
  //       // the image path you can use it directly with Image component
  //       imagePath = resp.path();
  //       return resp.readFile('base64');
  //     })
  //     .then(base64Data => {
  //       // here's base64 encoded image
  //       var imageUrl = 'data:image/png;base64,' + base64Data;
  //       let shareImage = {
  //         title: 'Title of the Post', //string
  //         message:
  //           'Description ' +
  //           'We can put here detailed description' +
  //           ' http://beparr.com/', //string
  //         url: imageUrl,
  //         // urls: [imageUrl, imageUrl], // eg.'http://img.gemejo.com/product/8c/099/cf53b3a6008136ef0882197d5f5.jpg',
  //       };

  //       Share.open(shareImage)
  //         .then(res => {
  //           // console.log(res);
  //         })
  //         .catch(err => {
  //           err && console.log(err);
  //         });
  //       // remove the file from storage
  //       return fs.unlink(imagePath);
  //     });
  // };

  const _createPostHandler = useCallback(() => {
    setCreatePostModal(true);
    //  setTimeout(() => {
    // scaleX.value = 1;
    // return true;
    // onPress();
    // }, 800);
  }, []);

  const _deletePostHandler = useCallback(
    async (item, ID) => {
      // let body = {...item, IS_DELETED: true};
      let body = {
        CLIENT_ID: 1,
        COMMENT_COUNT: item.COMMENT_COUNT,
        CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE  ,
        CREATER_MEMBER_NAME: item.CREATER_MEMBER_NAME,
        CREATER_MEMBER_PROFILE: item.CREATER_MEMBER_PROFILE,
        DESCRIPTION: item.DESCRIPTION,
        FEDERATION_ID: item.FEDERATION_ID,
        FEDERATION_NAME: item.FEDERATION_NAME,
        GROUP_ID: item.GROUP_ID,
        HASHTAGS: item.HASHTAGS,
        HOME_GROUP_NAME: item.HOME_GROUP_NAME,
        ID: item.ID,
        IMAGE_URL1: item.IMAGE_URL1,
        IMAGE_URL2: item.IMAGE_URL2,
        IMAGE_URL3: item.IMAGE_URL3,
        IS_DELETED: true,
        LIKE_COUNT: item.LIKE_COUNT,
        LIKE_STATUS: item.LIKE_STATUS,
        MEMBER_ID: item.MEMBER_ID,
        MEMBER_ROLE: item.MEMBER_ROLE,
        POST_CREATED_DATETIME: item.POST_CREATED_DATETIME,
        POST_CREATED_FEDERATION_ID: item.POST_CREATED_FEDERATION_ID,
        POST_CREATED_FEDERATION_NAME: item.POST_CREATED_FEDERATION_NAME,
        POST_CREATED_GROUP_ID: item.POST_CREATED_GROUP_ID,
        POST_CREATED_HOME_GROUP: item.POST_CREATED_HOME_GROUP,
        POST_CREATED_MEMBER_ID: item.POST_CREATED_MEMBER_ID,
        POST_CREATED_MEMBER_NAME: item.POST_CREATED_MEMBER_NAME,
        POST_CREATED_MEMBER_ROLE: item.POST_CREATED_MEMBER_ROLE,
        POST_CREATED_PROFILE_IMAGE: item.POST_CREATED_PROFILE_IMAGE,
        POST_CREATED_UNIT_ID: item.POST_CREATED_UNIT_ID,
        POST_CREATED_UNIT_NAME: item.POST_CREATED_UNIT_NAME,
        POST_STATUS: item.POST_STATUS,
        POST_TYPE: item.POST_TYPE,
        ROLE_NAME: item.ROLE_NAME,
        STATUS: item.STATUS,
        TYPE_ID: item.TYPE_ID,
        UNIT_ID: item.UNIT_ID,
        UNIT_NAME: item.UNIT_NAME,
        WEB_POST_STATUS: item.WEB_POST_STATUS,
      };

      let res = await apiCallPost('api/post/updatePost', body);

      if (res.code == 200) {

        // let updatedList = posts.filter((postItem, index) => {
        //   return postItem.ID != ID;
        // });
        // setPosts(updatedList);

        LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
        setPosts((prev) => {
          let updatedList = prev.filter((postItem) => {
            return postItem.ID != ID;
          });

          return updatedList;
        })
      toast('Post Deleted Successfully');

      }
    },
    [],
  );

  const onRefresh = () => {
    setRefreshing(true);
    setSearchState({searchInput: '', searchText: []});
    setSelectedPostCreatedBy([]);
    setSelectedFed([]);
    setSelectedUnits([]);
    setSelectedGroups([]);
    setSelectedHashtags([]);
    setDate({fromDate: null, toDate: null});
    setTimeout(() => {
      getPosts();
    }, 700);
    setRefreshing(false);
  };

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

  const doIt = arr => {
    let postArray = [];
    arr.forEach(item => {
      let refinedImages = [];
      let images = [
        {uri: item.IMAGE_URL1},
        {uri: item.IMAGE_URL2},
        {uri: item.IMAGE_URL3},
      ];
      for (let i = 0; i < images.length; i++) {
        if (images[i] && images[i].uri?.trim() == '') {
        } else {
          refinedImages.push({
            uri: BASE_URL + 'static/postImages/' + images[i].uri,
          });
        }
      }

      postArray.push({
        ...item,
        images: refinedImages,
      });
    });

    return postArray;
  };

  const getPosts = async (
    searchTextArray,
    selectedFd,
    selectedUnt,
    selectedGrp,
    selectedPcb,
    selectedHts,
    selectedDates,
  ) => {
    try {

      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      // console.log('resMemAsy', memberGetUser);


      if (pageIndex === 1) {
        setLoader(true);
      } else {
        setFooterLoader(true);
      }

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
              ` CREATER_MEMBER_NAME like '%${searchTextArray[i]}%' OR DESCRIPTION like '%${searchTextArray[i]}%' OR HASHTAGS like '%${searchTextArray[i]}%'`;
            break;
          }
          temp =
            temp +
            ` CREATER_MEMBER_NAME like '%${searchTextArray[i]}%' OR DESCRIPTION like '%${searchTextArray[i]}%' OR HASHTAGS like '%${searchTextArray[i]}%' OR`;
        }
        searchFilter = searchFilter + '(' + temp + ')';
      }

      let selectedGroupsFilter = ' AND ';
      let temp2 = '';
      if (selectedGrp?.length >= 1) {
        for (let i = 0; i < selectedGrp.length; i++) {
          if (i == selectedGrp.length - 1) {
            temp2 = temp2 + ` HOME_GROUP_NAME like '%${selectedGrp[i]}%'`;
            break;
          }

          temp2 = temp2 + ` HOME_GROUP_NAME like '%${selectedGrp[i]}%' OR`;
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

      let selectedPostCreatedByFilter = ' AND ';
      let temp5 = '';
      if (selectedPcb?.length >= 1) {
        for (let i = 0; i < selectedPcb.length; i++) {
          if (i == selectedPcb.length - 1) {
            temp5 = temp5 + ` CREATER_MEMBER_NAME like '%${selectedPcb[i]}%'`;
            break;
          }

          temp5 = temp5 + ` CREATER_MEMBER_NAME like '%${selectedPcb[i]}%' OR`;
        }

        selectedPostCreatedByFilter =
          selectedPostCreatedByFilter + '(' + temp5 + ')';
      }

      let selectedHashtagsFilter = ' AND ';
      let temp6 = '';
      if (selectedHts?.length >= 1) {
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
        dateFilter = ` AND ( (POST_CREATED_DATETIME BETWEEN '${moment(
          date.fromDate,
        ).format('YYYY-MM-DD')} 00:00:00' AND '${moment(date.toDate).format(
          'YYYY-MM-DD',
        )} 23:59:59') )`;
      }


    //   let ROLE_ID = storagemmkv.getNumber('ROLE_ID');
    //   let userID = storagemmkv.getNumber('userID');
    //   let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
    //   let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
    //   let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
    //   let unitIDsUnderMyFederation = storagemmkv.getString('unitIDsUnderMyFederation');
    //   let groupIDsUnderMyFederation = storagemmkv.getString('groupIDsUnderMyFederation');
    //   let groupIDsUnderMyUnit = storagemmkv.getString('groupIDsUnderMyUnit');
    //   let homeFederationID = storagemmkv.getNumber('homeFederationID');
    //   let homeUnitID = storagemmkv.getNumber('homeUnitID');
    //   let homeGroupID = storagemmkv.getNumber('homeGroupID');


    //   let mapInviteeFilter = "";

    //   if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61) && (FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID == 0)) {
    //     mapInviteeFilter = " AND (find_in_set('" + userID + "',INVITEE_IDS) OR (CREATOR_ID=" + userID + "))";
  
    //   }

    //             // Filter to show meeting

    // let filterToShow = "";




    // if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61)) {

    //   if (FEDERATION_ID > 0) {

    //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW IN (" + unitIDsUnderMyFederation + ") OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyFederation + "))";

    //   }


    //   if (UNIT_ID > 0) {

    //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyUnit + "))";

    //   }




    //   if ((GROUP_ID > 0) || ((FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID== 0))) {

    //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW=" + homeGroupID+ ")";

    //   }
    // }

      if (GET_USER_REF?.current == null) {
        let memberGetUser = null;
        const resMemAsy = await AsyncStorage.getItem('GET_USER');
        if (resMemAsy) {
          let parsed = await JSON.parse(resMemAsy);
          memberGetUser = parsed;
          GET_USER_REF.current = parsed;
        }
      }



      let body = {
        // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-31 23:59:59') )",
        filter:
          (searchTextArray?.length == 0 ? '' : searchFilter) +
          (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFd?.length >= 1 ? selectedFedFilter : '') +
          (selectedPcb?.length >= 1 ? selectedPostCreatedByFilter : '') +
          (selectedHts?.length >= 1 ? selectedHashtagsFilter : '') +
          (date.toDate != null ? dateFilter : '') +
          ` AND ((IS_DELETED=0 AND MEMBER_ID=${
            global.userID
          }) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='P') OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='G' AND find_in_set('${
            GET_USER_REF?.current && GET_USER_REF?.current.GROUP_ID
          }',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='U' AND find_in_set('${
            GET_USER_REF?.current && GET_USER_REF?.current.UNIT_ID
          }',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='F' AND find_in_set('${
            GET_USER_REF?.current && GET_USER_REF?.current.FEDERATION_ID
          }',TYPE_ID))) AND FEDERATION_ID=${memberGetUser.FEDERATION_ID}`,
        pageIndex: pageIndex,
        // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-26 23:59:59') )", //${mapInviteeFilter} ${filterToShow}
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        memberId: global.userID,
        sortKey: 'POST_CREATED_DATETIME',
        sortValue: 'desc',
      };

      let res = await apiCallPost('api/post/getUser', body);

      // console.log('body of get posts',body);
      console.log('code of call',res.code);
      if (res.code === 200) {
        let postArray = doIt(res.data);
        setPosts(postArray);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        // return;
      }
    } catch (error) {
      console.warn('get posts call error', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const loadMorePosts = async pageIndex => {

    try {
    setFooterLoader(true);
    isLoadingRef.current = true;

    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    // console.log('resMemAsy', memberGetUser);

    let searchFilter = '';
    let temp = '';

    if (searchState.searchText.length >= 1) {
      searchFilter = ' AND ';

      for (let i = 0; i < searchState.searchText.length; i++) {
        if (i == searchState.searchText.length - 1) {
          temp =
            temp +
            ` CREATER_MEMBER_NAME like '%${searchState.searchText[i]}%' OR DESCRIPTION like '%${searchState.searchText[i]}%' OR HASHTAGS like '%${searchState.searchText[i]}%'`;
          break;
        }
        temp =
          temp +
          ` CREATER_MEMBER_NAME like '%${searchState.searchText[i]}%' OR DESCRIPTION like '%${searchState.searchText[i]}%' OR HASHTAGS like '%${searchState.searchText[i]}%' OR`;
      }
      searchFilter = searchFilter + '(' + temp + ')';
    }

    let selectedGroupsFilter = ' AND ';
    let temp2 = '';

    if (selectedGroups?.length >= 1) {
      for (let i = 0; i < selectedGroups.length; i++) {
        if (i == selectedGroups.length - 1) {
          temp2 = temp2 + ` HOME_GROUP_NAME like '%${selectedGroups[i]}%'`;
          break;
        }

        temp2 = temp2 + ` HOME_GROUP_NAME like '%${selectedGroups[i]}%' OR`;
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

    let selectedPostCreatedByFilter = ' AND ';
    let temp5 = '';
    if (selectedPostCreatedBy?.length >= 1) {
      for (let i = 0; i < selectedPostCreatedBy.length; i++) {
        if (i == selectedPostCreatedBy.length - 1) {
          temp5 =
            temp5 + ` CREATER_MEMBER_NAME like '%${selectedPostCreatedBy[i]}%'`;
          break;
        }

        temp5 =
          temp5 +
          ` CREATER_MEMBER_NAME like '%${selectedPostCreatedBy[i]}%' OR`;
      }

      selectedPostCreatedByFilter =
        selectedPostCreatedByFilter + '(' + temp5 + ')';
    }

    let selectedHashtagsFilter = ' AND ';
    let temp6 = '';
    if (selectedHashtags?.length >= 1) {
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
      dateFilter = ` AND ( (POST_CREATED_DATETIME BETWEEN '${moment(
        date.fromDate,
      ).format('YYYY-MM-DD')} 00:00:00' AND '${moment(date.toDate).format(
        'YYYY-MM-DD',
      )} 23:59:59') )`;
    }

  //   let ROLE_ID = storagemmkv.getNumber('ROLE_ID');
  //   let userID = storagemmkv.getNumber('userID');
  //   let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
  //   let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
  //   let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
  //   let unitIDsUnderMyFederation = storagemmkv.getString('unitIDsUnderMyFederation');
  //   let groupIDsUnderMyFederation = storagemmkv.getString('groupIDsUnderMyFederation');
  //   let groupIDsUnderMyUnit = storagemmkv.getString('groupIDsUnderMyUnit');
  //   let homeFederationID = storagemmkv.getNumber('homeFederationID');
  //   let homeUnitID = storagemmkv.getNumber('homeUnitID');
  //   let homeGroupID = storagemmkv.getNumber('homeGroupID');


  //   let mapInviteeFilter = "";

  //   if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61) && (FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID == 0)) {
  //     mapInviteeFilter = " AND (find_in_set('" + userID + "',INVITEE_IDS) OR (CREATOR_ID=" + userID + "))";

  //   }

  //             // Filter to show meeting

  // let filterToShow = "";




  // if ((ROLE_ID != 59) && (ROLE_ID != 60) && (ROLE_ID != 61)) {

  //   if (FEDERATION_ID > 0) {

  //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW IN (" + unitIDsUnderMyFederation + ") OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyFederation + "))";

  //   }


  //   if (UNIT_ID > 0) {

  //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW IN (" + groupIDsUnderMyUnit + "))";

  //   }




  //   if ((GROUP_ID > 0) || ((FEDERATION_ID == 0) && (UNIT_ID == 0) && (GROUP_ID== 0))) {

  //     filterToShow = " AND (FEDERATION_ID_TO_SHOW=" + homeFederationID + " OR UNIT_ID_TO_SHOW=" + homeUnitID + " OR GROUP_ID_TO_SHOW=" + homeGroupID+ ")";

  //   }
  // }

    if (GET_USER_REF?.current == null) {
      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
        GET_USER_REF.current = parsed;
      }
    }

    let body = {
      filter:
      (searchState.searchText.length == 0 ? '' : searchFilter) +
      (selectedGroups?.length >= 1 ? selectedGroupsFilter : '') +
      (selectedUnits?.length >= 1 ? selectedUnitsFilter : '') +
      (selectedFed?.length >= 1 ? selectedFedFilter : '') +
      (selectedPostCreatedBy?.length >= 1
        ? selectedPostCreatedByFilter
        : '') +
      (selectedHashtags?.length >= 1 ? selectedHashtagsFilter : '') +
      (date.toDate != null ? dateFilter : '') +
        ` AND ((IS_DELETED=0 AND MEMBER_ID=${
          global.userID
        }) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='P') OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='G' AND find_in_set('${
          GET_USER_REF?.current && GET_USER_REF?.current.GROUP_ID
        }',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='U' AND find_in_set('${
          GET_USER_REF?.current && GET_USER_REF?.current.UNIT_ID
        }',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='F' AND find_in_set('${
          GET_USER_REF?.current && GET_USER_REF?.current.FEDERATION_ID
        }',TYPE_ID)))  AND FEDERATION_ID=${memberGetUser.FEDERATION_ID}` 
,

      // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-26 23:59:59') )", //${mapInviteeFilter} ${filterToShow}
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      memberId: global.userID,
      sortKey: 'POST_CREATED_DATETIME',
      sortValue: 'desc',
    }
console.log('body of load more',body);
    let res = await apiCallPost('api/post/getUser',body );


    if(res.code == 200){
      let postArray = doIt(res.data);
      let arr = [...posts, ...postArray];
      setPosts(arr);
      isLoadingRef.current = false;
      setFooterLoader(false);
    }else {
      console.log('some thing went wrong in loadMorePosts');
    }



  } catch (error) {
    console.warn('load more posts method error',error);
  }

  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMorePosts(pageIndexRef.current);
    }
  };

  const _likeButtonPressed = useCallback(
    async post => {
      try {
        setLikeLoader(true);

        let res = await apiCallPost('api/likemapping/likePost', {
          MEMBER_ID: global.userID,
          POST_ID: post.ID,
          STATUS: 1,
          CLIENT_ID: 1,
        });


        if (res.code === 200) {
          setLikeLoader(false);
          let updatedList = posts.map(item => {
            if (post.ID === item.ID) {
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
          setPosts(updatedList);
        }
      } catch (error) {
        console.warn('error while liking the post');
      } finally {
        setLikeLoader(false);
      }
    },
    [posts],
  );

  const _increaseCommentCount = useCallback(increseCount => {
    if (increseCount) {
      let updatedList = posts.map(item =>
        commentModal.postID === item.ID
          ? {...item, COMMENT_COUNT: item.COMMENT_COUNT + 1}
          : {...item},
      );

      // for (let i = 0; i < posts.length; i++) {
      // }
      setPosts(updatedList);
    }
  }, []);

  const deleteAnimation = useCallback ((item, ID, trValue, trValue1, trValue2) => {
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
          await _deletePostHandler(item, ID);

          trValue.setValue(0);
          trValue1.setValue(0);
          trValue2.setValue(0);
        }
        )
      })
    });
  },[]);

  const _render = useCallback(
    ({item, index}) => {
      if (
        item.POST_CREATED_MEMBER_ID != null &&
        item.POST_CREATED_MEMBER_ID != 0
      ) {
        return (
          <NestedRenderItem
            item={item}
            index={index}
            likeLoader={likeLoader}
            setImageData={setImageData}
            setImageView={setImageView}
            setLikeModal={setLikeModal}
            _likeButtonPressed={_likeButtonPressed}
            setCommentModal={setCommentModal}
            multiPostShare={multiPostShare}
            setGroupDetailsModal={setGroupDetailsModal}
            setAboutModal={setAboutModal}
            _deletePostHandler={_deletePostHandler}
            deleteAnimation={deleteAnimation}
            setEditModal={setEditModal}
            GET_USER_REF={GET_USER_REF}
            getPosts={getPosts}
            selectedHashtags={selectedHashtags}
            setSelectedHashtags={setSelectedHashtags}
            searchState={searchState.searchText}
            selectedGroups={selectedGroups}
            selectedUnits={selectedUnits}
            selectedFed={selectedFed}
            selectedPostCreatedBy={selectedPostCreatedBy}
            setSharePopUpModal={setSharePopUpModal}
            setShowDetails={setShowDetails}
          />
        );
      }
      return (
        <RenderItem
          item={item}
          index={index}
          likeLoader={likeLoader}
          setImageData={setImageData}
          setImageView={setImageView}
          setLikeModal={setLikeModal}
          _likeButtonPressed={_likeButtonPressed}
          setCommentModal={setCommentModal}
          multiPostShare={multiPostShare}
          setGroupDetailsModal={setGroupDetailsModal}
          setAboutModal={setAboutModal}
          _deletePostHandler={_deletePostHandler}
          deleteAnimation={deleteAnimation}
          setEditModal={setEditModal}
          GET_USER_REF={GET_USER_REF}
          getPosts={getPosts}
          selectedHashtags={selectedHashtags}
          setSelectedHashtags={setSelectedHashtags}
          searchState={searchState.searchText}
          selectedGroups={selectedGroups}
          selectedUnits={selectedUnits}
          selectedFed={selectedFed}
          selectedPostCreatedBy={selectedPostCreatedBy}
          setSharePopUpModal={setSharePopUpModal}
          setShowDetails={setShowDetails}
          backgroundColor={colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR}
          onPublishPress={onPublishPress}
        />
      );
    },
    [posts],
  );


  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        posts.length <= 7 ? null :
        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
            padding: 20,
            // backgroundColor: 'red'
          }}>
            <View style={{borderRadius: 30, borderWidth: 1, borderColor: PRIMARY_COLOR, padding: 10}}>
          <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            // style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current.scrollToOffset({
                x: 0,
                y: 0,
                animated: true,
              })
            }
          />
          </View>
        </View>
      ),
    [footerLoader],
  );

  const getData1 = async key => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        // value previously stored
        return value;
      }
    } catch (e) {
      // error reading value
      console.warn('error while getting isLoggedIn', e);
    }
  };

  // if ( loader ){
  //   return (
  //     <SkeletonPlaceholder>
  //       <View style={{ marginLeft: 20, marginTop: 20, height: 290, width: width }}>
  //           <View style={{flexDirection: 'row', height: 100, }}>
  //           <View style={{ width: 90, height: 90, marginRight:20 , borderRadius: 45 }} />
  //           <View>
  //               <View style={{height: 26, width: width * 0.65, }}/>
  //               <View style={{ width: width * 0.31, height: 26,marginVertical: 4, borderRadius: 5 }} />
  //               <View style={{ width: width * 0.45, height: 26, borderRadius: 5 }} />
  //           </View>
  //           </View>
  //           <View style={{width: width * 8, height: 95, borderRadius: 5 }} />
  //           <View style={{width: width * 8, height: 48, borderRadius: 5, marginTop: 14 }} />

  //       </View>
  //         </SkeletonPlaceholder>
  //   )
  // }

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
                getPosts(
                  updatedList,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedPostCreatedBy,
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
                getPosts(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  updatedList,
                  selectedPostCreatedBy,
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
                getPosts(
                  searchState.searchText,
                  selectedFed,
                  updatedList,
                  selectedGroups,
                  selectedPostCreatedBy,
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
                getPosts(
                  searchState.searchText,
                  updatedList,
                  selectedUnits,
                  selectedGroups,
                  selectedPostCreatedBy,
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

  const filterPostCreatedByTextViewRenderer = useCallback(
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
                let updatedList = selectedPostCreatedBy.filter(
                  elem => elem != item,
                );
                setSelectedPostCreatedBy(updatedList);
                getPosts(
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
    [selectedPostCreatedBy],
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
                getPosts(
                  searchState.searchText,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedPostCreatedBy,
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
    [selectedHashtags],
  );

  return (
    <View style={{flex: 1, 
    // backgroundColor: BACKGROUND_COLOR
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    
    }}>
      <HeaderPost
        getOut={() => {
          navigation.navigate('Login');
        }}
      />

      {drawer && (
        <Drawer
          navigation={navigation}
          onClose={() => setDrawer(false)}
          setModalVisible={setModalVisible}
        />
      )}

      {modalVisible && <ChangePassword setModalVisible={setModalVisible} />}

      {shareLoader && (
        <ShareLoader
          onClose={() => {
            setShareLoader(false);
          }}
        />
      )}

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
                placeholder="Search Posts"
                autoFocus
                value={searchState.searchInput}
                placeholderTextColor="#828282"
                onSubmitEditing={() => {
                  let text = searchState.searchInput;
                  if (!text.replace(/\s/g, '').length) {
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
                  getPosts(
                    newList,
                    selectedFed,
                    selectedUnits,
                    selectedGroups,
                    selectedPostCreatedBy,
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
              <View style={{flexDirection: 'row'}}>
                <Entypo
                  name="menu"
                  color={'#2E2E2E'}
                  size={28}
                  onPress={() => setDrawer(true)}
                />
                <Text
                  style={{
                    fontFamily: 'Poppins-Medium',
                    fontSize: 16,
                    color: '#2E2E2E',
                    justifyContent: 'flex-start',
                    marginLeft: 10,
                  }}>
                  {'Posts'}
                </Text>
              </View>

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
        selectedPostCreatedBy.length >= 1 ||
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
            {filterPostCreatedByTextViewRenderer(selectedPostCreatedBy)}
            {filterHashtagsTextViewRenderer(selectedHashtags)}
          </ScrollView>
        </View>
      )}

      <View style={{flex: 1}}>
        {loader ? (
          <PostShimmering />
        ) : (
          // <FlatList
          <FlashList
            data={posts}
            ref={flatRef}
            // estimatedItemSize={492}
            estimatedItemSize={391}
            // getItemLayout={(data, index) => ({
            //   length: 563, offset: (563*index)+10, index
            // })}
            showsVerticalScrollIndicator={false}
            // keyExtractor={(_, index) => `keys_${index}`}
            keyExtractor={(_, index) => `keys_${_.ID}`}
            initialNumToRender={7}
            ListFooterComponent={ListFooterComponent}
            contentContainerStyle={{paddingBottom: 60}}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.1}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            // renderItem={_renderItem}
            renderItem={_render}
          />
        )}
        {/* </View> */}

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

        {sharePopUpModal.visible && (
          <PostSharePopup
            hi="Hello"
            setSharePopUpModal={setSharePopUpModal}
            data={sharePopUpModal.data}
            multiPostShare={multiPostShare}
            getPosts={getPosts}
            onClose={() => {
              setSharePopUpModal({visible: false, data: null});
            }}
          />
        )}

        {editModal.visible && (
          <EditPost
            getPosts={getPosts}
            data={editModal.data}
            onClose={() => {
              setEditModal({visible: false, data: null});
            }}
          />
        )}

        {aboutModal.visible && (
          <AboutModal
            ID={aboutModal.ID}
            onClose={() => {
              setAboutModal({visible: false, ID: null});
            }}
            setImageView={setImageView}
            imageView={imageView}
            imageData={imageData}
            setImageData={setImageData}
          />
        )}

        {groupDetailsModal.visible && (
          <GroupDetailsModal
            ID={groupDetailsModal.ID}
            onClose={() => {
              setGroupDetailsModal({visible: false, ID: null});
            }}
          />
        )}

        {showDetails.visible && (
          <PostDetails
            onClose={() => {
              setShowDetails({visible: false, data: null});
            }}
            item={showDetails.data}
            // index={index}
            likeLoader={likeLoader}
            setImageData={setImageData}
            setImageView={setImageView}
            setLikeModal={setLikeModal}
            _likeButtonPressed={_likeButtonPressed}
            setCommentModal={setCommentModal}
            multiPostShare={multiPostShare}
            setGroupDetailsModal={setGroupDetailsModal}
            setAboutModal={setAboutModal}
            _deletePostHandler={_deletePostHandler}
            setEditModal={setEditModal}
            GET_USER_REF={GET_USER_REF}
            getPosts={getPosts}
            selectedHashtags={selectedHashtags}
            setSelectedHashtags={setSelectedHashtags}
            searchState={searchState.searchText}
            selectedGroups={selectedGroups}
            selectedUnits={selectedUnits}
            selectedFed={selectedFed}
            selectedPostCreatedBy={selectedPostCreatedBy}
            setSharePopUpModal={setSharePopUpModal}
            setShowDetails={setShowDetails}
          />
        )}

        {imageView && (
          <View style={{flex: 1, width: '100%', height: '100%'}}>
            <ImageView
              images={imageData}
              imageIndex={0}
              visible={true}
              presentationStyle="overFullScreen"
              backgroundColor="#000"
              onRequestClose={() => {
                setImageData([]);
                setImageView(false);
              }}
            />
          </View>
        )}

        {commentModal.visible && (
          <PostsComments
            onClose={count => {
              if (count != 0) {
                let updatedList = posts.map(item =>
                  commentModal.postID === item.ID
                    ? {...item, COMMENT_COUNT: item.COMMENT_COUNT + 1}
                    : {...item},
                );

                for (let i = 0; i < posts.length; i++) {}
                setPosts(updatedList);
              }

              setCommentModal({visible: false, postID: null});
            }}
            _increaseCommentCount={_increaseCommentCount}
            ID={commentModal.postID}
          />
        )}

        {createPostModal && (
          <CreatePosts
            onClose={() => setCreatePostModal(false)}
            getPosts={getPosts}
            scaleX={scaleX}
          />
        )}

        {filterModal && (
          <PostFilter
            selectedFed={selectedFed}
            setSelectedFed={setSelectedFed}
            selectedGroups={selectedGroups}
            setSelectedGroups={setSelectedGroups}
            selectedUnits={selectedUnits}
            setSelectedUnits={setSelectedUnits}
            selectedPostCreatedBy={selectedPostCreatedBy}
            setSelectedPostCreatedBy={setSelectedPostCreatedBy}
            selectedHashtags={selectedHashtags}
            setSelectedHashtags={setSelectedHashtags}
            firstParam={searchState.searchText}
            getPosts={getPosts}
            date={date}
            setDate={setDate}
            onClose={() => setFilterModal(false)}
          />
        )}
      </View>
    </View>
  );
};

export default   withTheme(Posts);

const styles = StyleSheet.create({
  postTextStyle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
  },
  footerStyle: {
    width: '100%',
    marginVertical: 10,
    height: 50,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  userImageStyle: {
    height: 70,
    width: 70,
    borderRadius: 35,
    // marginVertical: 10,
    marginBottom: 10,
    marginRight: 10,
  },
  imageSliderStyle: {
    width: width * 0.9,
    height: height * 0.4,
    borderRadius: BORDER_RADIUS,
    borderWidth: 1,
    borderColor: '#707070',
    marginRight: 10,
  },
  userNameStyle: {
    fontFamily: 'Poppins-Medium',
    // paddingTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#2E2E2E',
  },
  userRoleStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
    color: SECONDARY_COLOR,
  },
  userHomeGroupStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
    color: 'black',
  },
  userPostStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
    color: '#707070',
  },
  goToUpBtnStyle: {
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  svgBtnTextStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    color: '#707070',
    // paddingHorizontal: 10,
    // paddingRight: 12,
    marginLeft: 9,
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
