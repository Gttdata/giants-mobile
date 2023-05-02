import {
  StyleSheet,
  Text,
  View,
  FlatList,
  RefreshControl,
  PermissionsAndroid,
  ActivityIndicator,
  TouchableOpacity,
    Animated,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  BASE_URL,
  BORDER_RADIUS,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';

const RenderItem = ({
  item,
  index,
  navigation,
  downloadViewFile,
  viewFile1,
  viewFile2,
  setCircularViewModal,
  setViewImage,
  setSendMailModal,
  deleteCircular,
  deleteAnimation
}) => {

    const trValue = useRef(new Animated.Value(0)).current;
  const trValue1 = useRef(new Animated.Value(0)).current;
  const trValue2 = useRef(new Animated.Value(0)).current;
  const [showRejectRemark2, setShowRejectRemark2] = useState(false);
  const [showRejectRemark3, setShowRejectRemark3] = useState(false);

  const [t3Dot, setT3Dot] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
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
              marginBottom: 10,
            }}>
            In Draft Mode
          </Text>
        </View>
      ) : null}
      {/* Top View (image section) */}
      <View style={{flexDirection: 'row'}}>
        {/* Image View */}
        {item.CREATOR_PROFILE_IMAGE == null ||
        item.CREATOR_PROFILE_IMAGE.trim() == '' ? (
          <Image
            source={require('../../assets/user_avatar.jpg')}
            style={{height: 70, width: 70, borderRadius: 35}}
          />
        ) : (
          <Image
            // source={require('../../assets/Avataar.png')}
            source={{
              uri: `${BASE_URL}static/profileImage/${item.CREATOR_PROFILE_IMAGE}`,
            }}
            style={{height: 70, width: 70, borderRadius: 35}}
          />
        )}

        {/* Right side of image view */}
        <View style={{flex: 1, marginLeft: 7}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.nameStyle}>{item.CREATOR_NAME}</Text>

            {global.userID == item.CREATER_ID || (item.SIGNING_AUTHORITY1 == global.userID &&
                  item.STATUS == 'D') ||
                (item.SIGNING_AUTHORITY2 == global.userID &&
                  item.STATUS == 'D') ||
                (item.SIGNING_AUTHORITY3 == global.userID &&
                  item.STATUS == 'D')   ? (
              // <Text>HIIIIII</Text>
              <Entypo
                onPress={() => {
                  // console.log('DDDDDDDDD');
                  setT3Dot(!t3Dot);
                }}
                name="dots-three-vertical"
                color={'#000'}
                size={20}
              />
            ) : null}

            {t3Dot && (
              <View style={styles.t3Dotview}>
                {deleteLoader ? (
                  <ActivityIndicator size={'small'} color="#1890ff" />
                ) : (

                  global.userID == item.CREATER_ID &&
                  <AntDesign
                    onPress={() => {
                      try {
                        deleteAnimation(item, trValue, trValue1, trValue2);
                      } catch (e) {
                        console.error('dele err', e);
                      } finally {
                        // setDeleteLoader(false);
                        setT3Dot(false);
                      }
                    }}
                    name="delete"
                    size={28}
                    color={'red'}
                  />
                )}

                {(item.SIGNING_AUTHORITY1 == global.userID &&
                  item.STATUS == 'D') ||
                (item.SIGNING_AUTHORITY2 == global.userID &&
                  item.STATUS == 'D') ||
                (item.SIGNING_AUTHORITY3 == global.userID &&
                  item.STATUS == 'D') ? (
                  <Feather
                    onPress={() => {
                      navigation.navigate('EditCircular_Stack', {
                        item,
                        from: 'editCircular',
                      });
                    }}
                    style={{marginTop: 16}}
                    name="edit"
                    size={28}
                    color={'#1890ff'}
                  />
                ) : null}
              </View>
            )}

            {/* {(item.SIGNING_AUTHORITY1 == global.userID && item.STATUS == 'D') ||
            (item.SIGNING_AUTHORITY2 == global.userID && item.STATUS == 'D') ||
            (item.SIGNING_AUTHORITY3 == global.userID && item.STATUS == 'D') ? (
              <Feather
                onPress={() => {
                  navigation.navigate('EditCircular_Stack', {
                    item,
                    from: 'editCircular',
                  });
                }}
                // style={{alignSelf: 'center'}}
                name="edit"
                size={24}
                color="#707070"
              />
            ) : null} */}
          </View>

          <Text style={styles.roleStyle}>{item.MEMBER_ROLE}</Text>

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Feather
              name="calendar"
              size={13}
              color="#FF7A7A"
              style={{marginRight: 5}}
            />
            <Text style={styles.dateStyle}>
              {moment(item.DATE).format('DD MMM YYYY')}
            </Text>
          </View>
        </View>
      </View>

      {/* Unique Number */}
      <Text style={styles.uniqueStyle}>{item.CIRCULAR_NO}</Text>

      {/* Announcement */}
      <Text style={styles.annoucementStyle}>{item.CIRCULAR_TYPE_NAME}</Text>

      {/* Subject */}
      <Text style={styles.subject}>{item.SUBJECT}</Text>

      {item.SIGNING_AUTHORITY2 != null &&
        !(item.SIGNING_AUTHORITY2 == global.userID) &&
        item.SUBMITTED_TO_SIGNING_AUTHORITY2 == 1 &&
        item.SIGNING_AUTHORITY2_STATUS == 'NA' &&
        item.STATUS == 'D' && (
          <Text style={[styles.subject, {color: '#008000'}]}>
            Submited To Signing Authority 2
          </Text>
        )}

      {item.SIGNING_AUTHORITY2 != null &&
        item.SIGNING_AUTHORITY2 == global.userID &&
        item.SUBMITTED_TO_SIGNING_AUTHORITY2 == 1 &&
        item.SIGNING_AUTHORITY2_STATUS == 'NA' &&
        item.STATUS == 'D' && (
          <Text style={[styles.subject, {color: '#3443eb'}]}>
            Submitted To You
          </Text>
        )}

      {item.SIGNING_AUTHORITY3 != null &&
        item.SIGNING_AUTHORITY3 == global.userID &&
        item.SUBMITTED_TO_SIGNING_AUTHORITY3 == 1 &&
        item.SIGNING_AUTHORITY3_STATUS == 'NA' &&
        item.STATUS == 'D' && (
          <Text style={[styles.subject, {color: '#3443eb', fontSize: 11}]}>
            Submitted To You
          </Text>
        )}

      {item.SIGNING_AUTHORITY2 != null &&
        item.SUBMITTED_TO_SIGNING_AUTHORITY2 == 1 &&
        item.SIGNING_AUTHORITY2_STATUS == 'A' &&
        item.STATUS == 'D' && (
          <Text style={[styles.subject, {color: '#008000', fontSize: 11}]}>
            Approved By Signing Authority 2
          </Text>
        )}

      {item.SIGNING_AUTHORITY3 != null &&
        item.SUBMITTED_TO_SIGNING_AUTHORITY3 == 1 &&
        item.SIGNING_AUTHORITY3_STATUS == 'A' &&
        item.STATUS == 'D' && (
          <Text style={[styles.subject, {color: '#008000', fontSize: 11}]}>
            Approved By Signing Authority 3
          </Text>
        )}

      {item.SIGNING_AUTHORITY3_REMARK != '' && item.STATUS == 'D' && (
        <View style={{flexDirection: 'row'}}>
          {showRejectRemark3 == true ? (
            <AntDesign
              name="down"
              size={14}
              color="#000"
              onPress={() => {
                setShowRejectRemark3(false);
              }}
            />
          ) : (
            <AntDesign
              name="right"
              size={14}
              color="#000"
              onPress={() => {
                setShowRejectRemark3(true);
              }}
            />
          )}
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: 11,
              color: '#d43333',
              marginLeft: 4,
            }}>
            Rejected By Signing Authority 3
          </Text>
        </View>
      )}

      {showRejectRemark3 && (
        <View style={{flexDirection: 'row'}}>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: SECONDARY_TEXT_COLOR,
            }}>
            {item.SIGNING_AUTHORITY3_REMARK}
          </Text>
        </View>
      )}

      {item.SIGNING_AUTHORITY2_REMARK != '' && item.STATUS == 'D' && (
        <View style={{flexDirection: 'row'}}>
          {showRejectRemark2 == true ? (
            <AntDesign
              name="down"
              size={14}
              color="#000"
              onPress={() => {
                setShowRejectRemark2(false);
              }}
            />
          ) : (
            <AntDesign
              name="right"
              size={14}
              color="#000"
              onPress={() => {
                setShowRejectRemark2(true);
              }}
            />
          )}
          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: 11,
              color: '#d43333',
              marginLeft: 4,
            }}>
            Rejected By Signing Authority 2
          </Text>
        </View>
      )}

      {showRejectRemark2 && (
        <View style={{flexDirection: 'row'}}>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: SECONDARY_TEXT_COLOR,
            }}>
            {item.SIGNING_AUTHORITY2_REMARK}
          </Text>
        </View>
      )}

      <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
        <Entypo
          onPress={() => setCircularViewModal({visible: true, data: item})}
          name="attachment"
          size={14}
          color="#000000A6"
          style={{paddingRight: 4}}
        />
        <Text
          onPress={() => {
            setCircularViewModal({visible: true, data: item});
          }}
          style={styles.detailTextStyle}>
          Circular
        </Text>

        {item.ATTACHED_PDF1 &&
        item.ATTACHED_PDF1 != '' &&
        item.ATTACHED_PDF1 != ' ' &&
        item.ATTACHED_PDF1 != null ? (
          <>
            <AntDesign
              onPress={() => {
                viewFile1(item);
                // setCircularViewModal({visible: true, data: item})
              }}
              name="pdffile1"
              size={14}
              color="#000000A6"
              style={{paddingHorizontal: 4}}
            />
            <Text
              onPress={() => {
                downloadViewFile(item.ATTACHED_PDF1);
                // viewFile1(item);
                // setCircularViewModal({visible: true, data: item});
              }}
              style={styles.detailTextStyle}>
              PDF 1
            </Text>
          </>
        ) : null}

        {item.ATTACHED_PDF2 &&
        item.ATTACHED_PDF2 != '' &&
        item.ATTACHED_PDF2 != ' ' &&
        item.ATTACHED_PDF2 != null ? (
          <>
            <AntDesign
              onPress={() => {
                viewFile2(item);
                // setCircularViewModal({visible: true, data: item})
              }}
              name="pdffile1"
              size={14}
              color="#000000A6"
              style={{paddingHorizontal: 4}}
            />
            <Text
              onPress={() => {
                downloadViewFile(item.ATTACHED_PDF2);
                // viewFile2(item);
                // setCircularViewModal({visible: true, data: item});
              }}
              style={styles.detailTextStyle}>
              PDF 2
            </Text>
          </>
        ) : null}

        {item.ATTACHED_PDF3 &&
        item.ATTACHED_PDF3 != '' &&
        item.ATTACHED_PDF3 != ' ' &&
        item.ATTACHED_PDF3 != null ? (
          <>
            <EvilIcons
              onPress={() => {
                setViewImage({
                  visible: true,
                  data: [
                    {
                      uri: `${BASE_URL}static/circularPdf/${item.ATTACHED_PDF3}`,
                    },
                  ],
                });
                // viewFile2(item);
                // setCircularViewModal({visible: true, data: item})
              }}
              name="image"
              size={20}
              color="#000000A6"
              style={{paddingHorizontal: 4}}
            />
            <Text
              onPress={() => {
                setViewImage({
                  visible: true,
                  data: [
                    {
                      uri: `${BASE_URL}static/circularPdf/${item.ATTACHED_PDF3}`,
                    },
                  ],
                });
                // downloadViewFile(item.ATTACHED_PDF2);
                // viewFile2(item);
                // setCircularViewModal({visible: true, data: item});
              }}
              style={styles.detailTextStyle}>
              Image
            </Text>
          </>
        ) : null}

        {item.CREATER_ID == global.userID && item.STATUS == 'P' ? (
          <>
            <Fontisto
              onPress={() => {
                setSendMailModal({visible: true, data: item});
              }}
              name="email"
              size={16}
              color="#000000A6"
              style={{paddingHorizontal: 4}}
            />
            <Text
              onPress={() => {
                setSendMailModal({visible: true, data: item});
              }}
              style={styles.detailTextStyle}>
              Send Mail
            </Text>
          </>
        ) : null}
      </View>
    </Animated.View>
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
  nameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: '#000000A6',
  },
  roleStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 10,
    color: SECONDARY_COLOR,
    marginTop: 2,
  },
  dateStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: '#000000A6',
    marginTop: 4,
  },
  uniqueStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: SECONDARY_COLOR,
    marginTop: 4,
    textAlign: 'right',
  },
  annoucementStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#000000A6',
    marginTop: 4,
  },
  subject: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: '#000000A6',
    marginTop: 2,
  },
  detailTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: '#000000A6',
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
