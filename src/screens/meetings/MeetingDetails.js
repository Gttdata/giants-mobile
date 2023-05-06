import {
  ActivityIndicator,
  StyleSheet,
  Text,
  Animated,
  View,
  Modal,
  ScrollView,
} from 'react-native';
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
  deviceHeight,
  deviceWidth,
} from '../../constants/Constants';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import moment from 'moment';
import {Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import OldReadText from '../../components/OldReadText';
import ImageView3 from '../../components/ImageView3';
import ImageView2 from '../../components/ImageView2';
import ImageView1 from '../../components/ImageView1';

const MeetingDetails = ({item, onClose, imagePressHandler}) => {
  console.log('meet dets', item); 

  const navigation = useNavigation();
  return (
    <Modal animationType='slide' visible={true} onRequestClose={onClose} transparent>
      <View
        style={{
          flex: 1,
          backgroundColor: '#33333370',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 10,
        }}>
        <View style={{backgroundColor: '#fff', width: '100%', padding: 10, borderRadius: BORDER_RADIUS}}>
          <View style={styles.containerView}>

            <ScrollView>
            {/* Subject Row */}
            {item.STATUS == 'D' ? (
              <View style={{flexDirection: 'row', padding: 10}}>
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

            <View style={styles.subjectRowView}>
              <Text style={styles.meetingSubText}>{item.MEETING_SUB}</Text>
              {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
            {`<div>${item.MEETING_SUB}</div>`}
          </MathJaxSvg> */}
            </View>

            {/* Time Row */}
            <View
              style={{
                paddingHorizontal: 10,
              }}>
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
                    {moment('2000-11-01' + ' ' + item.FROM_TIME).format(
                      'h:mm A',
                    )}{' '}
                    To{' '}
                    {moment('2000-11-01' + ' ' + item.TO_TIME).format('h:mm A')}
                  </Text>
                </View>
              </View>
              <View style={styles.venueView}>
                <Ionicons name="location-outline" size={13} color="#FF7A7A" />
                <Text style={styles.venueText}>{item.VENUE}</Text>
              </View>
            </View>

            <View style={styles.grpView}>
              <Text style={styles.grpNameStyle}>{item.GROUP_NAME}</Text>

              <Text style={styles.meetingNumberText}>
                {item.MEETING_NUMBER}
              </Text>
            </View>

            {/* Post text */}
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 10,
              }}>

              {/* <ReadText text={item.AGENDA} />   */}
              <OldReadText text={item.AGENDA} />

              {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
          {`<div>${item.AGENDA}</div>`}
        </MathJaxSvg> */}
            </View>

        {/* Image Carousel */}
        {item?.PHOTO1 && item.PHOTO1.trim() ? (
            <TouchableOpacity
              style={styles.imgTouchableStyle}
              onPress={() => imagePressHandler(item)}
              // onPress={imagePressHandler}
              
              >
          {item?.images?.length == 3 ? (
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

            {/* After Meet Description */}
            {item.MINUTES != '' &&
            item.MINUTES != null &&
            item.MINUTES != ' ' ? (
              <View
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                  paddingBottom: 10,
                }}>
                {/* <Text style={styles.minuteTextStyle}>
          {item.MINUTES}
          <ReadText text={item.DESCRIPTION} />
        </Text> */}

                <OldReadText text={item.MINUTES} />

                {/* <ReadText text={item.MINUTES} /> */}

                {/* <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
          {`<div>${item.MINUTES}</div>`}
        </MathJaxSvg> */}
              </View>
            ) : null}

            {/* Response Icons */}

            </ScrollView>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default MeetingDetails;

const styles = StyleSheet.create({
  imgTouchableStyle: {paddingHorizontal: 10,},
    lowerTxtSty: {
      color: 'rgba(0,0,0,0.65)',
      fontFamily: 'Poppins-Regular',
      fontSize: 12,
    },
    containerView: {
      // marginHorizontal: 10,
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
    },
    venueText: {marginLeft: 10, fontSize: 11, color: '#2E2E2E'},
    responseIconView: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingBottom: 14,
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
      // backgroundColor: "#F3f"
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
    grpNameStyle: {
      textAlignVertical: 'center',
      fontFamily: 'Poppins-Medium',
      fontSize: 11,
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
