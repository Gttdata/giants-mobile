import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  ActivityIndicator
} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  BUTTON_BORDER,
  SECONDARY_COLOR,
  TIRNARY_TEXT_COLOR,
} from '../../constants/Constants';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import moment from 'moment';
import ReadText from '../../components/ReadText';
import ImageView1 from '../../components/ImageView1';
import ImageView2 from '../../components/ImageView2';
import ImageView3 from '../../components/ImageView3';
import ImageView4 from '../../components/ImageView4';
import ImageView5 from '../../components/ImageView5';
import { EventRegister } from 'react-native-event-listeners';
import ThreeDotView from '../../components/ThreeDotView';
import { renderText } from '../../global/GlobalFunctions';
import HtmlToNativeView from '../../components/HtmlToNativeView';
import { NEW_PRIMARY_COLOR, NEW_SECONDARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color';
import HeartRedIcon from '../../assets/new_svg/HeartRedIcon.svg';
import PostIcon from '../../assets/new_svg/PostIcon.svg';
import SmallPostIcon from '../../assets/new_svg/SmallPostIcon.svg';
import LinearGradient from 'react-native-linear-gradient';

const GetImageCount = ({count, item}) => {
  if(count == 1){
    return <ImageView1 from="Events"
    IMAGE_URL1={item.PHOTO1} />
  }
  else if(count == 2){
    return <ImageView2           
     from='Events'
     IMAGE_URL1={item.PHOTO1}
     IMAGE_URL2={item.PHOTO2} />
  }
  else if(count == 3){
    return <ImageView3           
     from='Events'
     IMAGE_URL1={item.PHOTO1}
     IMAGE_URL2={item.PHOTO2} 
     IMAGE_URL3={item.PHOTO3} 
     />
  }
  else if(count == 4){
    return <ImageView4           
     from='Events'
     IMAGE_URL1={item.PHOTO1}
     IMAGE_URL2={item.PHOTO2} 
     IMAGE_URL3={item.PHOTO3} 
     IMAGE_URL4={item.PHOTO4} 
     />
  }
  else if(count == 5){
    return <ImageView5           
     from='Events'
     IMAGE_URL1={item.PHOTO1}
     IMAGE_URL2={item.PHOTO2} 
     IMAGE_URL3={item.PHOTO3} 
     IMAGE_URL4={item.PHOTO4} 
     IMAGE_URL5={item.PHOTO5} 
     />
  }
}

const RenderItem = ({
  item,
  index,
  tA,
  setTA,
  navigation,
  setReadDetailsModal,
  // renderText,
  downloadViewFile,
  setLikeModal,
  _likeButtonPressed,
  setCommentModal,
  setImageView,
  deleteEvent,
  setInviteeModal,
  deleteAnimation,
  setSharePopUpModal,
  setMarkAttendanceModal,
  setViewAttendance,
  onPublishPress,
  setGeneratePostModal
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const trValue = useRef(new Animated.Value(0)).current;
  const trValue1 = useRef(new Animated.Value(0)).current;
  const trValue2 = useRef(new Animated.Value(0)).current;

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
    <Animated.View
      style={[
        {
          padding: 10,
          backgroundColor: '#FFF',
          borderRadius: BORDER_RADIUS,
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

          {item.IS_GIANTS_CELEBRATION_EVENT == 1 &&
                      <Text
                      style={{
                        fontFamily: 'Poppins-Regular',
                        fontSize: 10,
                        color: '#0000FF',
                        marginLeft: 14
                      }}>
                      Giants Week Celebration Event
                    </Text>
          }
        </View>
      ) : (item.STATUS != 'D' && item.IS_GIANTS_CELEBRATION_EVENT == 1) ?  <View style={{flexDirection: 'row'}}>
      <Text
        style={{
          fontFamily: 'Poppins-Regular',
          fontSize: 10,
          color: '#0000FF',
          
        }}>
        Giants Week Celebration Event
      </Text>
    </View> :   null}
      {/* Title Line    */}
      <View style={styles.titleViewSty}>
        <Text style={styles.eventTitleStyle}>{item.EVENT_NAME}</Text>
        {/* <Text style={styles.eventTitleStyle}>{item.PROJECT_NAME}</Text> */}

        {global.userID == item.CREATOR_ID ? (
          <Entypo
            onPress={() => {
              setT3Dot(!t3Dot);
            }}
            name="dots-three-vertical"
            color={'#000'}
            size={20}
          />
        ) : null}

                  {/* New Implementation */}
{t3Dot && (
                <ThreeDotView setT3Dot={setT3Dot} 
                onPublishPress={async() => {
                  await onPublishPress(item);
                  setT3Dot(false);
                }} 
                onEditPress={() => navigation.navigate('EditEvent_Stack', {
                  item,
                  from: 'editEvent',
                })} 
                deleteAnimation={ () => deleteAnimation(item, trValue, trValue1, trValue2)} 
                showDelete={global.userID == item.CREATOR_ID} showEdit={item.STATUS == 'D'} showPublish={item.STATUS == 'D'} />
              )}

      </View>
      {/* Time, Venue Details  */}
      <View style={{marginBottom: 2}}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>


<View style={{flex: 1, flexDirection: 'row'}}>
          <Feather name="calendar" size={18} color="#FF7A7A" />
          <Text style={[styles.timeTextStyle]}>
            {moment(item.DATE).format('DD MMM YYYY')}
          </Text>
          </View>


          <View style={{flex: 1.5, flexDirection: 'row'}}>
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

        <View style={{flexDirection: 'row', marginVertical: 8}}>

        <Ionicons name="location-outline" size={18} color="#FF7A7A" />
          <Text style={[styles.timeTextStyle]}>{item.VENUE}</Text>


        </View>

        <View style={{ flexDirection: 'row' }}>
          <View style={{ borderWidth: 1, borderColor: NEW_SECONDARY_COLOR, paddingHorizontal: 8, paddingVertical:4, borderRadius: 4,  marginBottom: 10 }}>
            <Text
              onPress={() => {
                console.log('on press called');
                setTA([12, 44, 55, 66]);
              }}
              style={[
                styles.timeTextStyle,
                { color: NEW_SECONDARY_COLOR, paddingHorizontal: 0 },
              ]}>
              {item.EVENT_NO}
            </Text>
          </View>
        </View>

        {/* OrganisedBy Group Name */}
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
            {paddingHorizontal: 0, color: NEW_TEXT_COLOR},
          ]}>
          OrganisedBy : {item.GROUP_NAME}
        </Text>

      </View>

      {/* Event Type */}
        <View style={{ }}>
            <Text style={[
            styles.timeTextStyle,
            {paddingHorizontal: 0, color: NEW_TEXT_COLOR},
          ]}>Event Type : {item.PROJECT_NAME}</Text>
        </View>
      </View>

      {/* DETAILS */}
      <HtmlToNativeView data={item.DETAILS} />
      {/* <Text>Above is the new component</Text> */}
          {/* start */}
      {item.PHOTO1.trim() != '' ? (
        <TouchableOpacity
          style={{width: '100%'}}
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

            <GetImageCount count={item.images.length} item={item} />
            {/* {getImageCount(item.images.length, item)} */}

        </TouchableOpacity>
      ) : (
        null
      )}

      {/* Like Count */}
      <View style={{flexDirection: 'row', marginTop: 10}}>
        {/* Left View */}
        <Text style={{flex: 1, fontFamily: "Poppins-Regular", fontSize: 10, color: NEW_TEXT_SECONDARY_COLOR}}>{item.LIKE_COUNT} Likes</Text>
        {/* Right View */}
        <Text style={{flex: 1, fontFamily: "Poppins-Regular", fontSize: 10, color: NEW_TEXT_SECONDARY_COLOR, textAlign: 'right'}}>{item.COMMENT_COUNT ? item.COMMENT_COUNT : 0} Comments | {item.SHARE_COUNT ? item.SHARE_COUNT : 0} Shares</Text>
      </View>


    {/* BENIFICIERY_DETAILS */}
      <HtmlToNativeView data={item.BENIFICIERY_DETAILS} />
      {/* end */}

      {/* HashTags */}
      { item.HASHTAGS && item.HASHTAGS.trim().length >=1  &&  <View
        style={{
          // marginBottom: 7,
          marginTop: 8,
          // marginVertical: 8,
          flexDirection: 'row',
          paddingRight: 10,
          overflow: 'hidden',
          flexWrap: 'wrap',
        }}>
        {renderText(item.HASHTAGS)}
      </View>}




<View style={{flexDirection: 'row', alignItems: 'center',}}>
      {(item?.PHOTO1 == ' ' &&
      item?.PHOTO2 == ' ' &&
      item?.PHOTO3 == ' ' &&
      item?.PHOTO4 == ' ' &&
      item?.PHOTO5 == ' ' &&
      item?.PDF1 == ' ' &&
      item?.PDF2 == ' ' &&
      item?.IS_ATTENDANCE_MARKED == 1 &&
      item?.IS_INVITION_SEND == 1 &&
      global.userID == item.CREATOR_ID) ? (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('UploadDetailsEvent_Stack', {
              item,
              from: 'uploadEvent',
            })
          }
          style={{flexDirection: 'row', justifyContent: 'flex-start', marginVertical: 6, alignItems: 'center', marginRight: 6}}>
          <AntDesign
            name="upload"
            size={16}
            color={NEW_TEXT_SECONDARY_COLOR}
            style={{paddingRight: 5}}
          />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: NEW_TEXT_SECONDARY_COLOR,
            }}>
            Upload Details
          </Text>
        </TouchableOpacity>
      ) : null}

                  {/* Generate Post Button  */}

        {(item.IS_POST_CREATED == 0) &&
          (item.CREATOR_ID == global.userID) && (item.IS_INVITION_SEND == 1 && item.IS_ATTENDANCE_MARKED == 1) && (item?.PHOTO1 != ' ' ||
            item?.PHOTO2 != ' ' ||
            item?.PHOTO3 != ' ' || item?.PDF1 != ' ' || item?.PDF2 != ' ') ?
          <Text onPress={() => setGeneratePostModal({visible:true, data: item})} style={styles.generateButtonText}>Generate Post</Text> : null
        }


{ ( item.IS_INVITION_SEND == 1 && item.IS_ATTENDANCE_MARKED == 1) ? 
        <TouchableOpacity onPress={() => {
          setViewAttendance({
            visible: true,
            EVENT_ID: item.ID,
            // GROUP_ID: item.GROUP_ID,
          })
        }} style={{flexDirection: 'row', alignItems: 'center', marginRight: 6}}>
        <AntDesign name='checkcircleo' color={NEW_TEXT_SECONDARY_COLOR}   />
      <Text style={{fontFamily: 'Poppins-Regular', color: NEW_TEXT_SECONDARY_COLOR, fontSize: 12, marginLeft: 4}}>View Attendance</Text></TouchableOpacity> : null}




</View>




      { (item.CREATOR_ID == global.userID &&  item.IS_INVITION_SEND == 0) ? <TouchableOpacity onPress={() => {
        setInviteeModal({visible: true, data: item});
      }} style={{flexDirection: 'row', alignItems: 'center', marginBottom: 8}}>
        <AntDesign name='checkcircleo' color='#1890ff'   />
        <Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff', fontSize: 12, marginLeft: 4}}>Map Invitees</Text></TouchableOpacity> : null}

      { (item.CREATOR_ID == global.userID && item.IS_INVITION_SEND == 1 && item.IS_ATTENDANCE_MARKED == 0) ? 
        <TouchableOpacity onPress={() => {
          setMarkAttendanceModal({
            visible: true,
            eventID: item.ID,
            groupID: item.GROUP_ID,
          })
        }} style={{flexDirection: 'row', alignItems: 'center', marginBottom: 8}}>
        <AntDesign name='checkcircleo' color='#1890ff'   />
      <Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff', fontSize: 12, marginLeft: 4}}>Mark Attendance</Text></TouchableOpacity> : null}



        {/* Response Icons */}

        <View style={{ flexDirection: 'row' }}>

          {/* <Feather name="heart" size={20} color={"#707070"} style={{marginRight: 18}} /> */}


              <TouchableOpacity
                onPress={() => {
                  if (item.LIKE_STATUS === 1) {
                    _likeButtonPressed(item);
                  } else {
                    _likeButtonPressed(item);
                    likeAnimation();
                  }
                }}
                hitSlop={{ top: 8, bottom: 10, left: 10, right: 4 }}
                delayLongPress={160}
                onLongPress={() => {
                  setLikeModal({ visible: true, ID: item.ID });
                }}
                // style={styles.likeTouchableSty}
                style={{
                  marginRight: 18 
                }}
                
                >
                <Animated.View
                  style={{
                    transform: [
                      { scale: animValue },
                      {
                        rotate: animValue.interpolate({
                          inputRange: [1, 2],
                          outputRange: ['0deg', '-20deg'],
                        }),
                      },
                    ],
                  }}>
                  {item.LIKE_STATUS === 1 ? (
                    <HeartRedIcon />
                  ) : (
                    <Feather name="heart" size={20} color={"#707070"} style={{ }} />
                  )}
                </Animated.View>
              </TouchableOpacity>

          <EvilIcons name='comment' color={"#707070"} size={26} style={{ marginRight: 18 }} onPress={() => {
              // navigation.navigate('Posts_Comments', {
              //   postID: '',
              // });
              setCommentModal({visible: true, eventID: item.ID});
            }} />

          <Ionicons name="share-social-outline" size={20} color={"#707070"} onPress={() => {
              setSharePopUpModal({visible: true, data: item});
            }} />

        </View>


      {/* PDF */}
      {item.STATUS === 'P' && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginVertical: 8,
          }}>
          {item.PDF1.trim() != '' ? (
            <TouchableOpacity
              onPress={() => {
                downloadViewFile(item.PDF1);
                // setViewFile({visible: true, uri: item.PDF1})
              }}
              style={{flexDirection: 'row'}}>
              <Entypo
                name="attachment"
                size={17}
                color="#000000A6"
                style={{paddingRight: 4}}
              />
              <Text style={[styles.detailTextStyle, {marginRight: 5}]}>
                View File 1
              </Text>
            </TouchableOpacity>
          ) : null}

          {item.PDF2.trim() != '' ? (
            <TouchableOpacity
              onPress={() => {
                downloadViewFile(item.PDF2);
                // setViewFile({visible: true, uri: item.PDF1})
              }}
              style={{flexDirection: 'row'}}>
              <Entypo
                name="attachment"
                size={17}
                color="#000000A6"
                style={{paddingRight: 4}}
              />
              <Text style={styles.detailTextStyle}>View File 2</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      )}
    </Animated.View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  titleViewSty: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  generateButton: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    // width: '30%',
    paddingHorizontal: 24,
    paddingVertical: 7,
    borderRadius: BORDER_RADIUS,
    borderColor: BUTTON_BORDER,
    borderWidth: 1,
  },
  generateButtonText: {fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, marginRight:6},
  shareTouchableContainer: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  commentTouchableContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftWidth: 0.7,
    borderRightWidth: 0.7,
    borderLeftColor: BOX_BORDER_COLOR,
    borderRightColor: BOX_BORDER_COLOR,
  },
  responsesViewContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8
  },
  likeTouchbaleContainer: {
    flexDirection: 'row',flex: 1, justifyContent: 'center', alignItems: 'center'
  },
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
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    color: NEW_TEXT_DARK_COLOR,
  },
  timeTextStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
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
