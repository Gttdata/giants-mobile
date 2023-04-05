import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import React, {useRef, useState} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ReadText from '../../components/ReadText';
import {renderPostHashText, renderText} from '../../global/GlobalFunctions';
import {
  BACKGROUND_COLOR,
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
import ImageView3 from './ImageView3';
import ImageView2 from './ImageView2';
import ImageView1 from './ImageView1';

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
  setSharePopUpModal
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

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

  return (
    <View style={{width: '100%', paddingHorizontal: 10}}>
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
                <View
                  style={{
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
                  }}>
                  <AntDesign
                    onPress={() => {
                      _deletePostHandler(item, item.ID);
                    }}
                    name="delete"
                    size={28}
                    color={'red'}
                  />
                  { item.POST_STATUS == 'D' &&   <Feather
                    onPress={() => {
                      setEditModal({visible: true, data: item});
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
          <ReadText text={item.DESCRIPTION} />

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

        {/* Response Icons */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            paddingBottom: 7,
            paddingTop: 14,
          }}>
          {likeLoader ? (
            <View style={{flex: 1, flexDirection: 'row'}}>
              <ActivityIndicator color="#47A7FF" size="small" />
            </View>
          ) : (
            // <Animated.View style={{  flexDirection: 'row',
            // // backgroundColor: 'yellow',
            // flex: 1,
            // justifyContent: 'center',
            // transform: [
            //   {scale: animValue},
            //   // {rotate: '-25deg'}
            //   {rotate: animValue.interpolate({
            //     inputRange: [1,2],
            //     outputRange: ['0deg', '-20deg']
            //   })}
            //   ],}}>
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
              <Animated.View
                style={{
                  transform: [
                    {scale: animValue},
                    // {rotate: '-25deg'}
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
                    onPress={() => {
                      _likeButtonPressed(item);
                      // likeAnimation();
                    }}
                  />
                ) : (
                  <AntDesign
                    name="like2"
                    size={18}
                    color="#a9a9a9"
                    onPress={() => {
                      _likeButtonPressed(item);
                      likeAnimation();
                    }}
                  />
                )}
              </Animated.View>
              <Text
                onPress={() => setLikeModal({visible: true, ID: item.ID})}
                style={[styles.svgBtnTextStyle]}>
                {item.LIKE_COUNT}
              </Text>
            </TouchableOpacity>
            // </Animated.View>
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
              setSharePopUpModal({visible: true, data: item});
              return;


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
                item.ID,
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
};

export default NestedRenderItem;

const styles = StyleSheet.create({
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
