import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Post from '../../assets/svg/Post.svg';
import Header from '../../components/Header';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {
  APIKEY,
  APPLICATION_KEY,
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import SubHeader from '../../components/SubHeader';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import {apiCallPost} from '../../services/Services';
import CommentSVG from '../../assets/svg/commentSvg.svg';
import ShareSVG from '../../assets/svg/ShareSVG.svg';
import ImageView from 'react-native-image-viewing';
import moment from 'moment';
import {useSelector} from 'react-redux';
import PostsComments from './PostsComments';
import PostShimmering from '../../components/PostShimmering';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {renderText} from '../../global/GlobalFunctions';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CreatePosts from './CreatePosts';
import ReadText from '../../components/ReadText';
import { BackHandler } from 'react-native';
import { Alert } from 'react-native';
// import { useIsFocused } from '@react-navigation/native';

const {width, height} = Dimensions.get('screen');
const PAGE_SIZE = 6;

const Posts = ({navigation}) => {
  const a = useRef(new Animated.Value(0)).current;
  const isFocused = useIsFocused();




  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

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
  const [footerLoader, setFooterLoader] = useState(false);

  const [prevent, setPrevent] = useState(true);

  const state = useSelector(state => state.user);
  // console.log("\n\nuser data in redux", state.userData);
  // console.log("token",state.token);
  // console.log("\n\n\n\nuserID:",state.userData.USER_ID);



  useEffect(() => {
    console.log('in BLUR effect');
    const unsubscribe = navigation.addListener('blur', () => {
      setPrevent(false);
      setPageIndex(1);
      setPosts([]);
      console.log('blur gets called');
    });


    return () => {
      unsubscribe()
    }  
  }, []);




  // console.error('\n\n\n\nisFocused',isFocused);

  useEffect(() => {
    const lister = navigation.addListener('beforeRemove', (e) => {
      // e.preventDefault();

      if(prevent){
        e.preventDefault();
        Alert.alert("Exit", "Are you sure you want to exit App?", [
          {
            text: "Cancel",
            onPress: () => e.preventDefault(),
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ]);
      }else {
        return
      }

    })

return lister

  },[navigation, prevent]);



  const onRefresh = () => {
    // console.log("refreshing called");
    setRefreshing(true);
    setTimeout(() => {
      getPosts();
      // pageIndex === 1 ? getPosts() : setPageIndex(1);
    }, 700);
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
      setPrevent(true);
      console.log('pageIndex', pageIndex);
      getPosts();
    }, []),
  );
  // console.log('pageIndex', pageIndex);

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
        if (images[i].uri?.trim() == '') {
        } else {
          if (images[i].uri?.trim().includes('http')) {
            refinedImages.push({uri: images[i]});
          } else {
            refinedImages.push({
              uri: BASE_URL + 'static/postImages/' + images[i].uri,
            });
          }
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
  const getPosts = async () => {
    try {
      if (pageIndex === 1) {
        setLoader(true);
      } else {
        setFooterLoader(true);
      }

      isLoadingRef.current = true;
      pageIndexRef.current = 1;

      let body = {
        // pageIndex: pageIndex,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        memberId: global.userID,
      };

      let res = await apiCallPost('api/post/getUser', body);

      // console.log('res post', res);
      if (res.code === 200) {
   
          // console.log('\n\npost count', res.count);
          let postArray = doIt(res.data);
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

    let res = await apiCallPost('api/post/getUser', {
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      memberId: global.userID,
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

  const _checkPost = post => {
    // console.log('checking post', post);
  };

  const _increaseCommentCount = useCallback(increseCount => {
    if (increseCount) {
      let updatedList = posts.map(item =>
        commentModal.postID === item.ID
          ? {...item, COMMENT_COUNT: item.COMMENT_COUNT + 1}
          : {...item},
      );

      for (let i = 0; i < posts.length; i++) {
        // console.log('Cmt%d CNT:::', posts[i].COMMENT_COUNT);
      }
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
  
  console.log("image data:::::::",imageData);
  const _renderItem = useCallback(
    ({item, index}) => {
      // console.log('image url::::',`${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`)
      return (
      <View style={{width: '100%',}}>
        <View
          style={{
            marginHorizontal: 10,
            marginTop: 10,
            backgroundColor: '#FFF',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
          {/* User Info */}
          <View style={{flexDirection: 'row', }}>
            <Image
              source={ item.CREATER_MEMBER_PROFILE ? {
                // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                uri: `${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`,
              } : require('../../assets/user_avatar.jpg') }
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
                  {moment(item.CREATED_MODIFIED_DATE).format(
                    'DD MMM YYYY  h:mm A',
                  )}
                </Text>
              </View>
            </View>
          </View>

          {/* Post text */}
          <ReadText text={item.DESCRIPTION} />

          {/* Image Carousel */}

          <View
            // horizontal
            showsHorizontalScrollIndicator={false}
            >
            {item?.IMAGE_URL1?.trim() !== '' ? (
              <TouchableOpacity
                onPress={() => {
                  let temp = [];

                  item?.IMAGE_URL1?.trim() != ''
                    ? temp.push({
                        uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL1,
                        descrip: item.DESCRIPTION1
                      })
                    : null;

                  item?.IMAGE_URL2?.trim() != ''
                    ? temp.push({
                        uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL2,
                        descrip: item.DESCRIPTION2
                      })
                    : null;

                  item?.IMAGE_URL3?.trim() != ''
                    ? temp.push({
                        uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL3,
                        descrip: item.DESCRIPTION3
                      })
                    : null;
                  // setImageData(item.images);
                  setImageData(temp);
                  setImageView(true);
                }}>
                <Image
                  source={{
                    // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                    uri:
                      `${BASE_URL}static/postImages/` +
                      item.IMAGE_URL1,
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
          <View style={{
            flexDirection: 'row', 
            }}>
          {renderText(item.HASHTAGS)}
          
          </View>

          {/* Response Icons */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: 14,
            }}>
            {likeLoader ? (
              <View style={{flex: 1, flexDirection: 'row'}}>
                <ActivityIndicator color="#47A7FF" size="small" />
              </View>
            ) : (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                }}
                onPress={() => {
                  _likeButtonPressed(item);
                }}>
                {/* <ThumbsUP
                  width={18}
                  height={18}
                  fill={item.LIKE_STATUS === 1 ? '#47A7FF' : '#fff'}
                /> */}

                {item.LIKE_STATUS === 1 ? (
                  <AntDesign name="like1" size={18} color="#47A7FF" />
                ) : (
                  <AntDesign name="like2" size={18} color="#a9a9a9" />
                )}
                <Text style={[styles.svgBtnTextStyle, {}]}>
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
                navigation.navigate('Posts_Comments');
                // _checkPost(item);
              }}
              style={{
                flexDirection: 'row',
              }}>
              {/* <ShareSVG width={18} height={18} /> */}
              <Ionicons
                name="ios-arrow-redo-outline"
                size={17}
                color="#a9a9a9"
              />
              <Text style={styles.svgBtnTextStyle}>0</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )},
    [posts]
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
          {/* <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current.scrollToOffset({
                x: 0,
                y: 0,
                animated: false,
              })
            }
          /> */}
        </View>
      ),
    [footerLoader],
  );

  const printInfo = async () => {
    global.token = await getData1('token');
    global.userPassword = await getData1('userPassword');
    global.support_key = await getData1('support_key');

  };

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
  return (
    <View style={{flex: 1, backgroundColor: '#F2F2F2F2'}}>
      <Header
        mainPage={true}
        setPrevent={() => setPrevent(false)}
        getOut={() => {
          // navigation.navigate('Login');
        }}
      />
      {/* Sub Header */}
      {loader == false ? (
        <SubHeader
          title="Posts"
          onPress={() => {
            // navigation.navigate('CreatePosts_Stack');
            setCreatePostModal(true);
          }}
        />
      ) : null}



      <View style={{height: deviceHeight, width: deviceWidth}}>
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
            contentContainerStyle={{paddingBottom: 246}}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.2}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={_renderItem}
          />
        )}
        {/* </View> */}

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

                for (let i = 0; i < posts.length; i++) {
                }
                setPosts(updatedList);
              }

              setCommentModal({visible: false, postID: null});
            }}
            _increaseCommentCount={_increaseCommentCount}
            ID={commentModal.postID}
          />
        )}

        {createPostModal && <CreatePosts onClose={() => setCreatePostModal(false)} getPosts={getPosts} />}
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
    marginVertical: 10,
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
    paddingTop: 4,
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
    fontSize: 12,
    color: '#707070',
    // paddingHorizontal: 10,
    paddingRight: 12,
    paddingLeft: 6,
  },
});
