import {ActivityIndicator, StyleSheet, Text, Animated, View} from 'react-native';
import React, {useState, useRef} from 'react';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ReadText from '../../components/ReadText';
import {TouchableOpacity} from 'react-native';
import {
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  deviceHeight,
  deviceWidth,
  SECONDARY_TEXT_COLOR,
  SECONDARY_COLOR
} from '../../constants/Constants';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import moment from 'moment';
import {Image} from 'react-native';
import ImageView3 from '../../components/ImageView3';
import ImageView2 from '../../components/ImageView2';
import ImageView1 from '../../components/ImageView1';
import ImageView4 from '../../components/ImageView4';
import ImageView5 from '../../components/ImageView5';
import MeetReadSubject from './MeetReadSubject';
import ThreeDotView from '../../components/ThreeDotView';
import HtmlToNativeView from '../../components/HtmlToNativeView';

const RenderItem = ({
  item,
  navigation,
  imagePressHandler,
  setAttendanceModal,
  downloadViewFile,
  setViewAttendance,
  attendanceModal,
  deleteMeet,
  deleteAnimation,
  setInviteeModal,
  setMeetingDetails,
  onPublishPress
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const trValue = useRef(new Animated.Value(0)).current;
  const trValue1 = useRef(new Animated.Value(0)).current;
  const trValue2 = useRef(new Animated.Value(0)).current;
  const [t3Dot, setT3Dot] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  return (
    <Animated.View
      style={[
        {
          width: '100%',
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
      <View style={styles.containerView}>
        {/* Subject Row */}
        {item.STATUS == 'D' ? (
          <View style={styles.inDraftModeContainer}>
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

            { item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'F' && <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: '#0000FF',
                marginLeft: 10,
              }}>
              {item.FEDERATION_SHORT_NAME} Federation Level's Host Meeting
            </Text>}

            { item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'U' && <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: '#0000FF',
                marginLeft: 10,
              }}>
              {item.UNIT_SHORT_NAME} Unit Level's Host Meeting
            </Text>}
          </View>
        ) : null}
        {/* Subject Row */}
        {item.STATUS != 'D' ? (
          <View style={styles.inDraftModeContainer}>

            { (item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'F') ? <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: '#0000FF',

              }}>
              {item.FEDERATION_SHORT_NAME} Federation Level's Host Meeting
            </Text> : null}

            { (item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'U') ? <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: '#0000FF',

              }}>
              {item.UNIT_SHORT_NAME} Unit Level's Host Meeting
            </Text> : null}
          </View>
        ) : null}

        <View style={styles.subjectRowView}>

              <MeetReadSubject text={item.MEETING_SUB}/>
          {/* <Text style={styles.meetingSubText}>{item.MEETING_SUB}</Text> */}


          {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
            {`<div>${item.MEETING_SUB}</div>`}
          </MathJaxSvg> */}
          {/* 3 Dot code started */}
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

          {/* New Implementation */}
{t3Dot && (
                <ThreeDotView setT3Dot={setT3Dot} 
                onPublishPress={async() => {
                  await onPublishPress(item);
                  setT3Dot(false);
                }} 
                onEditPress={() => navigation.navigate('EditMeet_Stack', {
                  item,
                  from: 'editMeet',
                })} 
                deleteAnimation={ () => deleteAnimation(item, trValue, trValue1, trValue2)} 
                showDelete={global.userID == item.CREATOR_ID} showEdit={item.STATUS == 'D' || item.MINUTES == ''} showPublish={item.STATUS == 'D'} />
              )}

       {/* Original Implementation */}
          {/* {t3Dot && (
            <View style={styles.t3Dotview}>
              {deleteLoader ? (
                <ActivityIndicator size={'small'} color="#1890ff" />
              ) : (
                <AntDesign
                  onPress={async () => {
                    try {
                      setDeleteLoader(true);
                      // await _deletePostHandler(item, item.ID);

                      // await deleteMeet(item);
                      deleteAnimation(item, trValue, trValue1, trValue2);
                    } catch (e) {
                      console.warn('dele err', e);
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
              {(item.STATUS == 'D' || item.MINUTES == '') &&
              item.CREATOR_ID === global.userID ? (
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
          )} */}

          {/* 3 Dot code finished */}
        </View>
                  {/* new addition */}
        <View style={styles.meetTypeView}>
          <Text style={styles.grpNameStyle}>Meeting Type : {item.TYPE_OF_MEET == "G" ? "General" : item.TYPE_OF_MEET == "B" ? "BOD"  : item.TYPE_OF_MEET == "O" ? "Other" : ""}</Text>

          <Text style={styles.meetingNumberText}>{item.MEETING_NUMBER}</Text>
        </View>

        {/* Time Row */}
        <View
          style={styles.timeRowContainer}>
          <View style={styles.timeRowView}>
            <View style={styles.timeViewLeftSide}>
              <Feather name="calendar" size={13} color="#FF7A7A" />
              <Text style={styles.timeTextStyle}>
                {moment(item.DATE).format('DD MMM YYYY')}
              </Text>
            </View>
            <View style={styles.timeViewRightSide}>
              <Feather name="clock" size={13} color="#FF7A7A" />
              <Text style={styles.timeTextStyle}>
                {moment('2000-11-01' + ' ' + item.FROM_TIME).format('h:mm A')}{' '}
                To {moment('2000-11-01' + ' ' + item.TO_TIME).format('h:mm A')}
              </Text>
            </View>
          </View>
          <View style={styles.venueView}>
            <Ionicons name="location-outline" size={13} color="#FF7A7A" />
            <Text style={styles.venueText}>{item.VENUE}</Text>
          </View>
        </View>

        <View style={styles.grpView}>
          <Text style={styles.grpNameStyle}>Hosted By : {item.GROUP_NAME}</Text>
 
          <Text style={styles.meetingCreatedByText}>Created By : {item.CREATOR_NAME}</Text>
        </View>

        <View style={{padding: 10, }}>
      <HtmlToNativeView data={item.AGENDA} />
      </View>

        {/* Image Carousel */}
          {item?.PHOTO1 && item.PHOTO1.trim() ? (
            <TouchableOpacity
              style={styles.imgTouchableStyle}
              onPress={() => imagePressHandler(item)}
              // onPress={imagePressHandler}
              
              >
          {
          item?.images?.length == 5 ? (
            <ImageView5
              from='Meetings'
              IMAGE_URL1={item.PHOTO1}
              IMAGE_URL2={item.PHOTO2}
              IMAGE_URL3={item.PHOTO3}
              IMAGE_URL4={item.PHOTO4}
              IMAGE_URL5={item.PHOTO5}
            />
          ) :
          
          item?.images?.length == 4 ? (
            <ImageView4
              from='Meetings'
              IMAGE_URL1={item.PHOTO1}
              IMAGE_URL2={item.PHOTO2}
              IMAGE_URL3={item.PHOTO3}
              IMAGE_URL4={item.PHOTO4}
            />
          ) :
          item?.images?.length == 3 ? (
            <ImageView3
              from='Meetings'
              IMAGE_URL1={item.PHOTO1}
              IMAGE_URL2={item.PHOTO2}
              IMAGE_URL3={item.PHOTO3}
            />
          ) : item?.images?.length == 2 ? (
            <ImageView2
            from='Meetings'
              IMAGE_URL1={
                item.PHOTO1 == '' || item.PHOTO1 == ' '
                  ? item.PHOTO3
                  : item.PHOTO1
              }
              IMAGE_URL2={item.PHOTO2}
            />
          ) : item?.images?.length == 1 ? (
            <ImageView1
            from='Meetings'
              IMAGE_URL1={
                item.PHOTO1 != '' && item.PHOTO1 != ' '
                  ? item.PHOTO1
                  : item.PHOTO2 != '' && item.PHOTO2 != ' '
                  ? item.PHOTO2
                  : item.PHOTO3 != '' && item.PHOTO3 != ' '
                  ? item.PHOTO3
                  : ''
              }
            />
          ) : null}
            </TouchableOpacity>
          ) : null}
    <View style={{padding: 10, }}>
      <HtmlToNativeView data={item.MINUTES} />
      </View>

        {/* Meeting text */}

          {/* <Text
            style={styles.viewDetailsStyle}
            onPress={() => {
              setMeetingDetails({visible: true, item: item});
            }}>
            View Details
          </Text> */}

        {/* After Meet Description */}
        {/* {item.MINUTES != '' && item.MINUTES == null && item.MINUTES == ' ' ? (
          <View
            style={{
              paddingVertical: 10,
              paddingHorizontal: 10,
              paddingBottom: 10,
            }}>
            <ReadText text={item.MINUTES} />
          </View>
        ) : null} */}

        {/* Response Icons */}

        <View style={styles.responseIconView}>
          {global.userID == item.CREATOR_ID &&
          item.IS_INVITION_SEND == 1 &&
          item.IS_ATTENDANCE_MARKED == 0 ? (
            <TouchableOpacity
              meetID={attendanceModal.meetID}
              onPress={() => {
                setAttendanceModal({
                  visible: true,
                  meetID: item.ID,
                  groupID: item.GROUP_ID,
                });
              }}
              style={styles.markAttendaceTouchSty}>
              <AntDesign
                name="checkcircleo"
                size={16}
                color="rgba(0,0,0,0.65)"
                style={{paddingRight: 5}}
              />
              <Text
                style={styles.markAttendaceSty}>
                Mark Attendance
              </Text>
            </TouchableOpacity>
          ) : null}

          {global.userID == item.CREATOR_ID &&
          (item.STATUS == 'D' || item.MINUTES == '') &&
          item.IS_INVITION_SEND == 1 &&
          item.IS_ATTENDANCE_MARKED == 1 ? (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('UploadMinutes', {
                  item,
                  from: 'uploadMinutes',
                });
              }}
              style={{
                flexDirection: 'row',
              }}>
              <AntDesign
                name="upload"
                size={16}
                color="rgba(0,0,0,0.65)"
                style={{paddingRight: 5}}
              />
              <Text
                style={{
                  color: 'rgba(0,0,0,0.65)',
                  fontFamily: 'Poppins-Regular',
                  fontSize: 12,
                }}>
                Upload Minutes
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* {View Attendance} */}
        {item.IS_INVITION_SEND == 1 && item.IS_ATTENDANCE_MARKED == 1 && (
          <Text
            style={styles.viewAttendanceTextSty}
            onPress={() =>
              setViewAttendance({
                visible: true,
                MEETING_ID: item.ID,
                GROUP_ID: item.GROUP_ID,
              })
            }>
            View Attendance
          </Text>
        )}

        {global.userID == item.CREATOR_ID && item.IS_INVITION_SEND == 0 ? (
          <View style={styles.mapInviteesContainer}>
            <AntDesign
              onPress={() => {
                setInviteeModal({visible: true, data: null});
              }}
              name="checkcircleo"
              size={16}
              color="rgba(0,0,0,0.65)"
              style={{paddingLeft: 10, paddingRight: 5, marginVertical: 6}}
            />
            <Text
              onPress={() => {
                setInviteeModal({visible: true, data: item});
              }}
              style={styles.mapInviteesTextStyle}>
              Map Invities
            </Text>
          </View>
        ) : null}

        {/* PDF Attachments */}
        {item.MINUTES != '' && (
          <View
            style={styles.viewFile1Container}>
            {item?.PDF1?.trim() ? (
              <>
                <Entypo
                  name="attachment"
                  size={17}
                  color="#000000A6"
                  style={{paddingRight: 4}}
                  onPress={() => {
                    console.log('my pdf');
                    downloadViewFile(item.PDF1);
                  }}
                />
                <Text
                  onPress={() => {
                    console.log('my pdf');
                    downloadViewFile(item.PDF1);
                  }}
                  style={styles.viewFile1Text}>
                  View File 1
                </Text>
              </>
            ) : null}

            {item?.PDF2?.trim() ? (
              <>
                <Entypo
                  name="attachment"
                  size={17}
                  color="#000000A6"
                  style={{paddingRight: 4}}
                  onPress={() => {
                    console.log('my pdf');
                    downloadViewFile(item.PDF2);
                  }}
                />
                <Text
                  onPress={() => {
                    console.log('my pdf');
                    downloadViewFile(item.PDF2);
                  }}
                  style={styles.detailTextStyle}>
                  View File 2
                </Text>
              </>
            ) : null}
          </View>
        )}
      </View>
    </Animated.View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  mapInviteesContainer: {flexDirection: 'row'},
  inDraftModeContainer:{flexDirection: 'row', padding: 10},
  mapInviteesTextStyle: {
    color: 'rgba(0,0,0,0.65)',
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    marginVertical: 6
  },
  timeRowContainer: {
    paddingHorizontal: 10,
  },
  viewAttendanceTextSty: {
    color: '#1890ff',
    fontSize: 12,
    paddingHorizontal: 10,
    marginVertical: 8
  },
  markAttendaceTouchSty: {
    flexDirection: 'row',
    paddingBottom: 14,

  },
  markAttendaceSty:{
    color: 'rgba(0,0,0,0.65)',
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
  viewFile1Text: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000000A6',
    marginRight: 5
  },
  viewFile1Container: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  imgTouchableStyle: {paddingHorizontal: 10,},
  viewDetailsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    // color: PRIMARY_TEXT_COLOR,
    color: SECONDARY_COLOR,
    textAlign: 'right',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  t3Dotview: {
    position: 'absolute',
    right: 35,
    top: 10,
    marginRight: 6,
    backgroundColor: '#fff',
    elevation: 7,
    borderRadius: BORDER_RADIUS,
    paddingVertical: 16,
    paddingHorizontal: 16,
    overflow: 'hidden',
    zIndex: 22,
  },
  lowerTxtSty: {
    color: 'rgba(0,0,0,0.65)',
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
  containerView: {
    marginTop: 10,
    backgroundColor: '#FFF',
    borderRadius: BORDER_RADIUS,
  },
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    height: 40,
  },
  meetingNumberText: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: '#FF7A7A',
    paddingRight: 10,
    flex: 1,
    textAlign: 'right'
  },
  meetingCreatedByText: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: SECONDARY_TEXT_COLOR,
    paddingRight: 10,
    flex: 1,
    textAlign: 'right'
  },
  venueText: {marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
  responseIconView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  timeRowView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  subjectRowView: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 9,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  venueView: {
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'center',
  },
  meetingSubText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#2E2E2E',
  },
  timeViewRightSide: {
    flexDirection: 'row',
    marginLeft: 28,
    alignItems: 'center',
  },
  minuteTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#828282',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  timeViewLeftSide: {flexDirection: 'row', alignItems: 'center'},
  timeTextStyle: {marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
  grpView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 10,
    flexWrap: 'wrap',
  },
  meetTypeView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 10,
    flexWrap: 'wrap',
    marginBottom: 6
  },
  grpNameStyle: {
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    flex: 1
  },
  postText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: '#828282',
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 14,
  },
  imageCountView: {
    height: 60,
    width: 60,
    backgroundColor: '#33333370',
    borderRadius: 30,
    position: 'absolute',
    bottom: deviceHeight * 0.17,
    right: deviceWidth * 0.38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userImageStyle: {
    height: 88,
    width: 88,
    borderRadius: 44,
    marginVertical: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#000',
  },
  userNameStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 20,
    color: 'blue',
    color: '#2E2E2E',
  },
  userRoleStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 18,
    color: '#2E2E2E',
  },
  userPostStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#707070',
  },
  imageSliderStyle: {
    width: deviceWidth * 0.85,
    height: deviceHeight * 0.4,
    borderRadius: BORDER_RADIUS,
    borderWidth: 1,
    borderColor: '#707070',
  },
  detailTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000000A6',
  },
  createButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
