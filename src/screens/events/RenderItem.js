import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Animated,
  ActivityIndicator
} from 'react-native';
import React, {useRef} from 'react';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  SECONDARY_COLOR,
  TIRNARY_TEXT_COLOR,
} from '../../constants/Constants';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';
import ReadText from '../../components/ReadText';
import { useState } from 'react';

const RenderItem = ({
  item,
  index,
  navigation,
  renderText,
  downloadViewFile,
  setLikeModal,
  _likeButtonPressed,
  setCommentModal,
  setImageView,
  deleteEvent
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

  const [t3Dot, setT3Dot] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);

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
    <View
      style={{
        padding: 10,
        backgroundColor: '#FFF',
        borderRadius: BORDER_RADIUS,
      }}>
        {item.STATUS == 'D' ? (
          <View style={{flexDirection: 'row', }}>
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
      {/* Title Line   */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 2,
        }}>
        <Text style={styles.eventTitleStyle}>{item.PROJECT_NAME}</Text>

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
                      await deleteEvent(item);
                      // await _deletePostHandler(item, item.ID);
                      // await deleteMeet(item);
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

              
  

                { item.STATUS == "D" ?  <Feather
                  onPress={() => {
                    navigation.navigate('EditEvent_Stack', {
                      item,
                      from: 'editEvent',
                    });
                  }}
                  // style={{alignSelf: 'center'}}
                  style={{marginTop: 16}}
                  name="edit"
                  size={28}
                  color={'#1890ff'}
                /> : null}
            
            </View>
          )}







        {/* {item.STATUS === 'P' && global.userID == item.CREATOR_ID ? (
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
        ) : null} */}
      </View>
      {/* Time, Venue Details  */}
      <View style={{marginBottom: 2}}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Ionicons name="location-outline" size={18} color="#FF7A7A" />
          <Text style={[styles.timeTextStyle]}>{item.VENUE}</Text>

          <Feather name="calendar" size={18} color="#FF7A7A" />
          <Text style={[styles.timeTextStyle]}>
            {moment(item.DATE).format('DD MMM YYYY')}
          </Text>
        </View>

        <View style={{flexDirection: 'row', marginVertical: 8}}>
          {item.FROM_TIME && item.TO_TIME && (
            <Feather name="clock" size={18} color="#FF7A7A" />
          )}
          {item.FROM_TIME && (
            <Text style={[styles.timeTextStyle]}>
              {moment('2022-11-10 ' + item.FROM_TIME).format('h:mm A')} {' To'}
            </Text>
          )}
          {item.TO_TIME && (
            <Text style={[styles.timeTextStyle, {paddingHorizontal: 0}]}>
              {moment('2022-11-10 ' + item.TO_TIME).format('h:mm A')}
            </Text>
          )}
        </View>
      </View>
      {/* Orginized by and unique no */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: 10,
          // marginVertical: 10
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
            // onPress={() => {
            //   _likeButtonPressed(item);
            // }}
          >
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

        {item.STATUS == 'D' && global.userID == item.CREATOR_ID ? (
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
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  t3Dotview: {
    position: 'absolute',
    right: 20,
    // top: 10,
    marginRight: 6,
    backgroundColor: '#fff',
    elevation: 7,
    borderRadius: BORDER_RADIUS,
    paddingVertical: 16,
    paddingHorizontal: 16,
    overflow: 'hidden',
    zIndex: 22,
  },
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
