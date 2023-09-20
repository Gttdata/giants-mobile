import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import React, {useCallback, useRef, useState} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {renderPostHashText, } from '../../global/GlobalFunctions';
import {
  BACKGROUND_COLOR,
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
// import {  ImageView1, ImageView2, ImageView3 } from '../../components';
import ImageView3 from '../../components/ImageView3';
import ImageView2 from '../../components/ImageView2';
import ImageView1 from '../../components/ImageView1';
import HtmlToNativeView from '../../components/HtmlToNativeView';

const NestedRenderItem = ({
  item,
  index, 
  likeLoader,
  setImageData,
  setImageView,
  setLikeModal,
  _likeButtonPressed,
  setCommentModal,
  multiPostShare,
  setGroupDetailsModal,
  setAboutModal,
  _deletePostHandler,
  deleteAnimation,
  setEditModal,
  GET_USER_REF,
  getPosts,
  selectedHashtags,
  setSelectedHashtags,
  searchState,
  selectedGroups,
  selectedUnits,
  selectedFed,
  selectedPostCreatedBy,
  setSharePopUpModal,
  setShowDetails
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const trValue = useRef(new Animated.Value(0)).current;
  const trValue1 = useRef(new Animated.Value(0)).current;
  const trValue2 = useRef(new Animated.Value(0)).current;

  const [t3Dot, setT3Dot] = useState(false);

  const likeAnimation = () => {
    Animated.sequence([
      Animated.spring(animValue, {
        toValue: 2,
        friction: 2.4,
        tension: 30,
        useNativeDriver: true,
      }),
      Animated.spring(animValue, {
        toValue: 1,
        friction: 2.4,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const threeDotHandler = useCallback(() => {
    setT3Dot(prev => !prev);
  },[]);


  return (
    <Animated.View
    style={[
      {
        width: '100%',
        paddingHorizontal: 10,
        opacity: trValue2.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.2],
        }),
      },
      {
        transform: [
          {
            scale: trValue.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0.7],
            }),
          },
          {
            translateX: trValue1.interpolate({
              inputRange: [0, 0.6, 0.8, 0.9, 1],
              outputRange: [0, 440, 540, 620, 690],
            }),
          },
        ],
      },
    ]}>
      <View
        style={{
          marginTop: 10,
          backgroundColor: '#FFF',
          borderRadius: BORDER_RADIUS,
          padding: 10,
          width: '100%',
        }}>
        {/* Outer */}
        <View style={{flexDirection: 'row'}}>
          <Image
            source={
              item.CREATER_MEMBER_PROFILE == null ||
              item.CREATER_MEMBER_PROFILE.trim() == ''
                ? require('../../assets/user_avatar.jpg')
                : {
                    uri: `${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`,
                  }
            }
            style={styles.userImageStyle}
          />

          <View style={{flex: 1}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                flex: 1,
              }}>
              <Text
                onPress={() => {
                  setAboutModal({visible: true, ID: item.MEMBER_ID});
                }}
                style={styles.userNameStyle}>
                {item.CREATER_MEMBER_NAME}
              </Text>

              {/* {GET_USER_REF?.current.ID == item.MEMBER_ID  ? ( */}
              {global.userID == item.MEMBER_ID ? (
                  <Entypo
                  onPress={threeDotHandler}
                  name="dots-three-vertical"
                  color={'#000'}
                  size={20}
                />
              ) : null}

              {t3Dot && (
                <View
                style={styles.t3Dotview}>
                  <AntDesign
                    onPress={() => {
                      // deleteAnimation(item, item.ID);
                      // _deletePostHandler(item, item.ID);
                      deleteAnimation(item, item.ID, trValue, trValue1, trValue2);
                    }}
                    name="delete"
                    size={28}
                    color={'red'}
                  />
                  { item.POST_STATUS == 'D' &&   <Feather
                    onPress={() => {
                      try {
                        setDeleteLoader(true);
                        setEditModal({visible: true, data: item});
                      } catch (error) {
                        console.warn('NestedRenderItem Delete method error',error);
                      } finally{
                        setDeleteLoader(false);
                      }
          
                    }}
                    name="edit"
                    size={28}
                    color={'#1890ff'}
                    style={{marginTop: 16}}
                  />}
                </View>
              )}
            </View>
            <Text style={styles.userRoleStyle}>{item.ROLE_NAME}</Text>
            <Text
              onPress={() => {
                setGroupDetailsModal({visible: true, ID: item.GROUP_ID});
              }}
              style={styles.userHomeGroupStyle}>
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

        <View
          style={{
            padding: 20,
            borderWidth: 1,
            borderColor: BACKGROUND_COLOR,
            borderRadius: BORDER_RADIUS,
          }}>
          {/* User Info Innter*/}
          <View style={{flexDirection: 'row'}}>
            <Image
              source={
                item.POST_CREATED_PROFILE_IMAGE == null ||
                item.POST_CREATED_PROFILE_IMAGE.trim() == ''
                  ? require('../../assets/user_avatar.jpg')
                  : {
                      uri: `${BASE_URL}static/profileImage/${item.POST_CREATED_PROFILE_IMAGE}`,
                    }
              }
              style={styles.userImageStyle}
            />

            <View>
              <Text
                onPress={() => {
                  setAboutModal({visible: true, ID: item.MEMBER_ID});
                }}
                style={styles.userNameStyle}>
                {item.POST_CREATED_MEMBER_NAME}
              </Text>
              <Text style={styles.userRoleStyle}>
                {item.POST_CREATED_MEMBER_ROLE}
              </Text>
              <Text
                onPress={() => {
                  setGroupDetailsModal({visible: true, ID: item.GROUP_ID});
                }}
                style={styles.userHomeGroupStyle}>
                Home Group: {item.POST_CREATED_HOME_GROUP}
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
          {/* <ReadText text={item.DESCRIPTION} /> */}

          <HtmlToNativeView data={item.DESCRIPTION} />

          {/* Image Carousel   */}
          {/* <View style={{height: deviceHeight * 0.4, width: '100%'}}> */}
          <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              let temp = [];

              item.IMAGE_URL1 &&
              item.IMAGE_URL1 != ' ' &&
              item?.IMAGE_URL1?.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL1,
                    descrip: item.DESCRIPTION1,
                  })
                : null;

              item.IMAGE_URL2 &&
              item.IMAGE_URL2 != ' ' &&
              item?.IMAGE_URL2?.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL2,
                    descrip: item.DESCRIPTION2,
                  })
                : null;

              item.IMAGE_URL3 &&
              item.IMAGE_URL3 != ' ' &&
              item?.IMAGE_URL3?.trim() != ''
                ? temp.push({
                    uri: BASE_URL + 'static/postImages/' + item.IMAGE_URL3,
                    descrip: item.DESCRIPTION3,
                  })
                : null;
              // setImageData(item.images);
              setImageData(temp);
              setImageView(true);
            }}>
            {item?.images?.length == 3 ? (
              <ImageView3
                IMAGE_URL1={item.IMAGE_URL1}
                IMAGE_URL2={item.IMAGE_URL2}
                IMAGE_URL3={item.IMAGE_URL3}
              />
            ) : item?.images?.length == 2 ? (
              <ImageView2
                IMAGE_URL1={item.IMAGE_URL1}
                IMAGE_URL2={item.IMAGE_URL2}
              />
            ) : item?.images?.length == 1 ? (
              <ImageView1 IMAGE_URL1={item.IMAGE_URL1} />
            ) : null}
          </TouchableOpacity>
          {/* </View> */}

          {/* Hash Tags */}
          <View
            style={{
              flexDirection: 'row',
              overflow: 'hidden',
              flexWrap: 'wrap',
              paddingTop: 7,
            }}>
            {renderPostHashText(
              item.HASHTAGS,
              getPosts,
              selectedHashtags,
              setSelectedHashtags,
              searchState,
              selectedGroups,
              selectedUnits,
              selectedFed,
              selectedPostCreatedBy,
            )}
          </View>
        </View>

        {/* <Text onPress={() => {setShowDetails({visible: true, data: item})}} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_COLOR, textAlign: 'right', marginVertical: 10 }} >View Details</Text> */}

        {/* Response Icons */}
        <View
          style={styles.responseBtnContainerSty}>
          {likeLoader ? (
            <View style={{flex: 1, flexDirection: 'row'}}>
              <ActivityIndicator color="#47A7FF" size="small" />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => {
                if (item.LIKE_STATUS === 1) {
                  _likeButtonPressed(item);
                } else {
                  console.log('in else part');
                  _likeButtonPressed(item);
                  likeAnimation();
                }
              }}
              delayLongPress={160}
              onLongPress={() => {
                setLikeModal({visible: true, ID: item.ID});
              }}
              style={styles.likeTouchableSty}>
              <Animated.View
                style={{
                  transform: [
                    {scale: animValue},
                    {
                      rotate: animValue.interpolate({
                        inputRange: [1, 2],
                        outputRange: ['0deg', '-20deg'],
                      }),
                    },
                  ],
                }}>
                {item.LIKE_STATUS === 1 ? (
                  <AntDesign
                    name="like1"
                    size={18}
                    color="#47A7FF"
                    // onPress={() => {
                    //   _likeButtonPressed(item);
                    // }}
                  />
                ) : (
                  <AntDesign
                    name="like2"
                    size={18}
                    color="#a9a9a9"
                    // onPress={() => {
                    //   _likeButtonPressed(item);
                    //   likeAnimation();
                    // }}
                  />
                )}
              </Animated.View>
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
            style={styles.commentTouchableSty}>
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
              setSharePopUpModal({visible: true, data: item});
              return;
            }}
            style={styles.shareTouchableSty}>
            <Ionicons
              name="share-social-outline"
              size={17}
              color="#a9a9a9"
            />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

export default NestedRenderItem;

const styles = StyleSheet.create({
  responseBtnContainerSty: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    // paddingBottom: 14,
    paddingTop: 7,
  },
  shareTouchableSty: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  commentTouchableSty: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 0.7,
    borderRightColor: '#a9a9a9',
    borderLeftColor: '#a9a9a9',
    borderLeftWidth: 0.7,
  },
  likeTouchableSty: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: 'red',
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
    width: deviceWidth * 0.9,
    height: deviceHeight * 0.4,
    borderRadius: BORDER_RADIUS,
    borderWidth: 1,
    borderColor: '#707070',
    marginRight: 10,
  },
  t3Dotview: {
    position: 'absolute',
    right: 20,
    marginRight: 6,
    backgroundColor: '#fff',
    elevation: 7,
    borderRadius: BORDER_RADIUS,
    paddingVertical: 16,
    paddingHorizontal: 16,
    overflow: 'hidden',
    zIndex: 22,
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
  svgBtnTextStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    color: '#707070',
    // paddingHorizontal: 10,
    // paddingRight: 12,
    marginLeft: 9,
  },
  userPostStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
    color: '#707070',
  },
});
