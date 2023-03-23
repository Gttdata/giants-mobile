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
  Animated,
  BackHandler,
  TextInput,
  Alert,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  deviceWidth,
  PAGE_SIZE,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {apiCallPost} from '../../services/Services';
import ImageView from 'react-native-image-viewing';
import moment from 'moment';
import LikedMember from './LikedMember';
import PostsComments from './PostsComments';
import PostShimmering from '../../components/PostShimmering';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {renderHashTags, renderText, toast} from '../../global/GlobalFunctions';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CreatePosts from './CreatePosts';
import ReadText from '../../components/ReadText';
import PostFilter from './PostFilter';
import PlusBtn from '../../components/PlusBtn';
import Drawer from '../../components/Drawer';
import ChangePassword from '../change_password/ChangePassword';
import RNFetchBlob from 'rn-fetch-blob';
import Share from 'react-native-share';
import ShareLoader from '../../components/ShareLoader';
import RenderItem from './RenderItem';

const {width, height} = Dimensions.get('screen');
// const PAGE_SIZE = 5;
const fs = RNFetchBlob.fs;

const Posts = ({navigation}) => {
  const a = useRef(new Animated.Value(0)).current;
  // const isFocused = useIsFocused();

  const [drawer, setDrawer] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);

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

  // const state = useSelector(state => state.user);
  // console.log("\n\nuser data in redux", state.userData);
  // console.log("token",state.token);
  // console.log("\n\n\n\nuserID:",state.userData.USER_ID);

  useEffect(() => {
    console.log('in BLUR effect');
    const unsubscribe = navigation.addListener('blur', () => {
      setPrevent(false);
      setPageIndex(1);
      setPosts([]);

      setSearchState({searchInput: '', searchText: []});
      setSelectedGroups([]);
      setSelectedUnits([]);
      setSelectedFed([]);
      setSelectedPostCreatedBy([]);
      // console.log('blur gets called');
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      // console.log('\n\n\n\nin focus');
      setPrevent(true);
      // console.log('pageIndex', pageIndex);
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

  // console.log('post data', posts);

  const multiPostShare = async (
    i1 = '',
    i2 = '',
    i3 = '',
    DESCRIPTION = '',
    HASHTAGS = '',
  ) => {
    let imagePath1 = null;
    let imagePath2 = null;
    let imagePath3 = null;

    let imageUrl1 = null;
    let imageUrl2 = null;
    let imageUrl3 = null;

    console.log('\n\n\n\nDESCRIPTION',DESCRIPTION);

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
            // console.log('in then ',imageUrl1);
            if (i2 == '' && i3 == '') {
              setShareLoader(false);
            }
          })
          .catch(err => {
            console.error('imagePath1 error', err);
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
            console.error('imagePath1 error', err);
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
            console.error('imagePath1 error', err);
          });
      }

      // let imgs = [imageUrl1, imageUrl2, imageUrl3];

      if (imgs.length == 0) return;

      let shareImage = {
        title: 'Title of the Post', //string
        message:
          '' +
          // DESCRIPTION + 
          '\n' +
          'Know more at' +
          '\n' +
          'https://giantsdemo.uvtechsoft.com' +
          '\n' + //string
          hashtags,
        // url: imageUrl,
        // urls: [imagesPATH[0],imagesPATH[1], imagesPATH[2]]
        urls: imgs,
        // eg.'http://img.gemejo.com/product/8c/099/cf53b3a6008136ef0882197d5f5.jpg',
      };

      Share.open(shareImage)
        .then(res => {
          console.log(res);
        })
        .catch(err => {
          err && console.error('FFFFFFFFFF', err);
        });

      imagePath1 != null ? fs.unlink(imagePath1) : null;
      imagePath2 != null ? fs.unlink(imagePath2) : null;
      imagePath3 != null ? fs.unlink(imagePath3) : null;
    } catch (error) {
      console.error('multi error', error);
    }
  };

  const postShare = imagesPATH => {
    // let {productDetails} = this.state;
    let imagePath = null;
    RNFetchBlob.config({
      fileCache: true,
    })
      .fetch('GET', imagesPATH)
      // the image is now dowloaded to device's storage
      .then(resp => {
        // the image path you can use it directly with Image component
        imagePath = resp.path();
        return resp.readFile('base64');
      })
      .then(base64Data => {
        // here's base64 encoded image
        var imageUrl = 'data:image/png;base64,' + base64Data;
        let shareImage = {
          title: 'Title of the Post', //string
          message:
            'Description ' +
            'We can put here detailed description' +
            ' http://beparr.com/', //string
          url: imageUrl,
          // urls: [imageUrl, imageUrl], // eg.'http://img.gemejo.com/product/8c/099/cf53b3a6008136ef0882197d5f5.jpg',
        };

        Share.open(shareImage)
          .then(res => {
            console.log(res);
          })
          .catch(err => {
            err && console.log(err);
          });
        // remove the file from storage
        return fs.unlink(imagePath);
      });
  };

  const _createPostHandler = useCallback(() => {
    setCreatePostModal(true);
  }, []);

  const onRefresh = () => {
    // console.log("refreshing called");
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
        if ( images[i] && images[i].uri?.trim() == '') {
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

  // console.log('flatlist count of', posts.length);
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
        // console.log('in selected group condition', selectedGrp);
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

      let selectedPostCreatedByFilter = ' AND ';
      let temp5 = '';
      if (selectedPcb?.length >= 1) {
        console.log('in selected selectedPcb condition', selectedPcb);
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
        dateFilter = ` AND ( (POST_CREATED_DATETIME BETWEEN '${moment(
          date.fromDate,
        ).format('YYYY-MM-DD')} 00:00:00' AND '${moment(date.toDate).format(
          'YYYY-MM-DD',
        )} 23:59:59') )`;
      }

      let body = {
        // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-31 23:59:59') )",
        filter:
          '' +
          (searchTextArray?.length == 0 ? '' : searchFilter) +
          (selectedGrp?.length >= 1 ? selectedGroupsFilter : '') +
          (selectedUnt?.length >= 1 ? selectedUnitsFilter : '') +
          (selectedFd?.length >= 1 ? selectedFedFilter : '') +
          (selectedPcb?.length >= 1 ? selectedPostCreatedByFilter : '') +
          (selectedHts?.length >= 1 ? selectedHashtagsFilter : '') +
          (date.toDate != null ? dateFilter : ''),
        pageIndex: pageIndex,
        // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-26 23:59:59') )",
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        memberId: global.userID,
        sortKey: 'POST_CREATED_DATETIME',
        sortValue: 'desc',
      };

      let res = await apiCallPost('api/post/getUser', body);

      // console.log('res posttttttttttttttttttttt', res);
      if (res.code === 200) {
        let postArray = doIt(res.data);
        // console.log('after doIt res posttttttttttttttttttttt', postArray);
        setPosts(postArray);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        return;
      }
    } catch (error) {
      console.error('get posts call error', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const loadMorePosts = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;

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
      console.log('in selected group condition', selectedUnits);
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

    let selectedPostCreatedByFilter = ' AND ';
    let temp5 = '';
    if (selectedPostCreatedBy?.length >= 1) {
      console.log('in selected selectedPcb condition', selectedPostCreatedBy);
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
      console.log('in selected group condition', selectedHashtags);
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

    let res = await apiCallPost('api/post/getUser', {
      filter:
        '' +
        (searchState.searchText.length == 0 ? '' : searchFilter) +
        (selectedGroups?.length >= 1 ? selectedGroupsFilter : '') +
        (selectedUnits?.length >= 1 ? selectedUnitsFilter : '') +
        (selectedFed?.length >= 1 ? selectedFedFilter : '') +
        (selectedPostCreatedBy?.length >= 1
          ? selectedPostCreatedByFilter
          : '') +
        (selectedHashtags?.length >= 1 ? selectedHashtagsFilter : '') +
        (date.toDate != null ? dateFilter : ''),

      // filter: " AND ( (POST_CREATED_DATETIME BETWEEN '2023-01-01 00:00:00' AND '2023-01-26 23:59:59') )",
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      memberId: global.userID,
      sortKey: 'POST_CREATED_DATETIME',
      sortValue: 'desc',
    });

    let postArray = doIt(res.data);
    let arr = [...posts, ...postArray];
    setPosts(arr);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  const _likeButtonPressed = useCallback(
    async post => {
      try {
        setLikeLoader(true);
        console.log('post item', post);

        let res = await apiCallPost('api/likemapping/likePost', {
          MEMBER_ID: global.userID,
          POST_ID: post.ID,
          STATUS: 1,
          CLIENT_ID: 1,
        });

        // console.log('\n\n\n\nlike result', res);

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
        console.error('error while liking the post');
      } finally {
        // console.log('in finally');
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
      // console.log('Cmt%d CNT:::', posts[i].COMMENT_COUNT);
      // }
      setPosts(updatedList);
    }
  }, []);

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMorePosts(pageIndexRef.current);
    }
  };

  const _render = useCallback(
    ({item, index}) => {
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
        />
      );
    },
    [posts],
  );

  const _renderItem = useCallback(
    ({item, index}) => {
      return (
        <View style={{width: '100%'}}>
          <View
            style={{
              marginHorizontal: 10,
              marginTop: 10,
              backgroundColor: '#FFF',
              borderRadius: BORDER_RADIUS,
              padding: 10,
            }}>
            {/* User Info */}
            <View style={{flexDirection: 'row'}}>
              <Image
                source={
                  item.CREATER_MEMBER_PROFILE == null ||
                  item.CREATER_MEMBER_PROFILE.trim() == ''
                    ? require('../../assets/user_avatar.jpg')
                    : {
                        // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                        uri: `${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`,
                      }
                }
                style={styles.userImageStyle}
              />

              <View>
                <Text style={styles.userNameStyle}>
                  {item.CREATER_MEMBER_NAME}
                </Text>
                <Text style={styles.userRoleStyle}>{item.ROLE_NAME}</Text>
                <Text style={styles.userHomeGroupStyle}>
                  Home Group: {item.HOME_GROUP_NAME}
                </Text>
                <View style={{flexDirection: 'row'}}>
                  <Feather
                    name="calendar"
                    size={13}
                    color="#FF7A7A"
                    style={{marginRight: 5}}
                  />
                  <Text style={styles.userPostStyle}>
                    {/* 15 Nov 2022 04:11 pm */}
                    {moment(item.POST_CREATED_DATETIME).format(
                      'DD MMM YYYY  h:mm A',
                    )}
                  </Text>
                </View>
              </View>
            </View>

            {/* Post text */}
            <ReadText text={item.DESCRIPTION} />

            {/* Image Carousel   */}

            <View
              // horizontal
              showsHorizontalScrollIndicator={false}>
              {item?.IMAGE_URL1?.trim() !== '' ? (
                <TouchableOpacity
                  onPress={() => {
                    let temp = [];

                    item?.IMAGE_URL1?.trim() != ''
                      ? temp.push({
                          uri:
                            BASE_URL + 'static/postImages/' + item.IMAGE_URL1,
                          descrip: item.DESCRIPTION1,
                        })
                      : null;

                    item?.IMAGE_URL2?.trim() != ''
                      ? temp.push({
                          uri:
                            BASE_URL + 'static/postImages/' + item.IMAGE_URL2,
                          descrip: item.DESCRIPTION2,
                        })
                      : null;

                    item?.IMAGE_URL3?.trim() != ''
                      ? temp.push({
                          uri:
                            BASE_URL + 'static/postImages/' + item.IMAGE_URL3,
                          descrip: item.DESCRIPTION3,
                        })
                      : null;
                    // setImageData(item.images);
                    setImageData(temp);
                    setImageView(true);
                  }}>
                  <Image
                    source={{
                      // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                      uri: `${BASE_URL}static/postImages/` + item.IMAGE_URL1,
                    }}
                    // style={styles.imageSliderStyle}
                    style={{
                      width: width * 0.9,
                      height: height * 0.4,
                      borderRadius: BORDER_RADIUS,
                      borderWidth: 1,
                      borderColor: '#707070',
                      // marginRight: 10,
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
                        bottom: height * 0.18,
                        right: width * 0.4,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{fontWeight: 'bold', color: '#FFF'}}>
                        {'+'} {item.images.length - 1}
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Hash Tags */}
            <View
              style={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
                paddingTop: 7,
              }}>
              {renderText(item.HASHTAGS)}
            </View>

            {/* Response Icons */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-evenly',
                alignItems: 'center',
                // paddingBottom: 14,
                paddingTop: 7,
              }}>
              {likeLoader ? (
                <View style={{flex: 1, flexDirection: 'row'}}>
                  <ActivityIndicator color="#47A7FF" size="small" />
                </View>
              ) : (
                <TouchableOpacity
                  delayLongPress={160}
                  onLongPress={() => {
                    setLikeModal({visible: true, ID: item.ID});
                  }}
                  style={{
                    flexDirection: 'row',
                    // backgroundColor: 'yellow',
                    flex: 1,
                    justifyContent: 'center',
                    // alignItems: 'center'
                  }}>
                  {item.LIKE_STATUS === 1 ? (
                    <AntDesign
                      name="like1"
                      size={18}
                      color="#47A7FF"
                      onPress={() => {
                        _likeButtonPressed(item);
                      }}
                    />
                  ) : (
                    <AntDesign
                      name="like2"
                      size={18}
                      color="#a9a9a9"
                      onPress={() => {
                        _likeButtonPressed(item);
                      }}
                    />
                  )}
                  <Text
                    onPress={() => setLikeModal({visible: true, ID: item.ID})}
                    style={[styles.svgBtnTextStyle]}>
                    {item.LIKE_COUNT}
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => {
                  // navigation.navigate('Posts_Comments', {
                  //   postID: '',
                  // });
                  setCommentModal({visible: true, postID: item.ID});
                }}
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  // backgroundColor: 'red',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRightWidth: 0.7,
                  borderRightColor: '#a9a9a9',
                  borderLeftColor: '#a9a9a9',
                  borderLeftWidth: 0.7,
                }}>
                {/* <CommentSVG width={18} height={18} /> */}
                <MaterialCommunityIcons
                  name="comment-outline"
                  size={17}
                  color="#a9a9a9"
                />
                <Text style={styles.svgBtnTextStyle}>{item.COMMENT_COUNT}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  let img1 = '';
                  let img2 = '';
                  let img3 = '';
                  if (item.IMAGE_URL1 != ' ')
                    img1 = `${BASE_URL}static/postImages/` + item.IMAGE_URL1;
                  if (item.IMAGE_URL2 != ' ')
                    img2 = `${BASE_URL}static/postImages/` + item.IMAGE_URL2;
                  if (item.IMAGE_URL3 != ' ')
                    img3 = `${BASE_URL}static/postImages/` + item.IMAGE_URL3;
                  // navigation.navigate('Posts_Comments');
                  let arr = [
                    `${BASE_URL}static/postImages/` + item.IMAGE_URL1,
                    `${BASE_URL}static/postImages/` + item.IMAGE_URL2,
                    `${BASE_URL}static/postImages/` + item.IMAGE_URL3,
                  ];
                  multiPostShare(
                    img1,
                    img2,
                    img3,
                    item.DESCRIPTION,
                    item.HASHTAGS,
                  );

                  // postShare(`${BASE_URL}static/postImages/` + item.IMAGE_URL1);
                }}
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  // backgroundColor: 'green',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Ionicons
                  // onPress={() => postShare(`${BASE_URL}static/postImages/` +
                  // item.IMAGE_URL1)}
                  name="share-social-outline"
                  size={17}
                  color="#a9a9a9"
                />
                {/* <Text style={styles.svgBtnTextStyle}>0</Text> */}
              </TouchableOpacity>
            </View>
          </View>
        </View>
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
        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
            padding: 20,
          }}>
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

  const getData1 = async key => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        // value previously stored
        return value;
      }
    } catch (e) {
      // error reading value
      console.log('error while getting isLoggedIn', e);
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
    <View style={{flex: 1, backgroundColor: '#F2F2F2F2'}}>
      <Header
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

      {/* {loader == false ? (
        <SubHeader  
          title="Posts"
          onPress={() => {
            // navigation.navigate('CreatePosts_Stack');
            setCreatePostModal(true);
          }}
        />
      ) : null} */}

      {shareLoader && <ShareLoader />}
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
          <FlatList
            data={posts}
            ref={flatRef}
            // estimatedItemSize={563}
            // getItemLayout={(data, index) => ({
            //   length: 563, offset: (563*index)+10, index
            // })}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_, index) => `keys_${index}`}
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

        <PlusBtn onPress={_createPostHandler} />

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

export default Posts;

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
