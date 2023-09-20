import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Animated
} from 'react-native';
import React, {useState, useRef} from 'react';

import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../constants/Constants';
import ReadText2 from '../../components/ReadText2';
import moment from 'moment';
import ProjectNameRead from './ProjectNameRead';
import ThreeDotView from '../../components/ThreeDotView';
import HtmlToNativeView from '../../components/HtmlToNativeView';

const RenderItem = ({
  item,
  getStatus,
  setEditModal,
  onImageTouch,
  deleteProject,
  deleteAnimation,
  onPublishPress
}) => {

  const trValue = useRef(new Animated.Value(0)).current;
  const trValue1 = useRef(new Animated.Value(0)).current;
  const trValue2 = useRef(new Animated.Value(0)).current;
  const [t3Dot, setT3Dot] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);

  // const deleteAnimation = (item) => {
  //   // _deletePostHandler(item, item.ID)
  //   Animated.timing(trValue, {
  //     toValue: 1,
  //     duration: 300, 
  //     useNativeDriver: true,
  //   }).start( () => {

  //     Animated.timing(trValue1, {
  //       toValue: 1,
  //       duration: 400,
  //       useNativeDriver: true,
  //     }).start( () => {

  //       Animated.timing(trValue2, {
  //         toValue: 1,
  //         duration: 400,
  //         useNativeDriver: true,
  //       }).start(async () => {
  //         await deleteProject(item);

  //         trValue.setValue(0);
  //         trValue1.setValue(0);
  //         trValue2.setValue(0);
  //       }
  //       )

  //     })
  //   });
  // };
  return (
    <Animated.View
      style={[
        styles.tileDesin,
        {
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
        </View>
      ) : null}
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <ProjectNameRead text={item.PROJECT_NAME} />
        {/* <Text style={styles.projectName}>{item.PROJECT_NAME}</Text> */}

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
                <ThreeDotView setT3Dot={setT3Dot} onPublishPress={async() => {
                  await onPublishPress(item);
                  setT3Dot(false);
                }} 
                onEditPress={() =>setEditModal({visible: true, item: item})} 
                deleteAnimation={ () => deleteAnimation(item, trValue, trValue1, trValue2)} 
                showDelete={global.userID == item.CREATOR_ID} 
                showEdit={global.userID == item.CREATOR_ID} 
                showPublish={global.userID == item.CREATOR_ID && item.STATUS == 'D'} />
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
                    // await deleteProject(item);

                    // deleteAnimation(item);
                    deleteAnimation(item, trValue, trValue1, trValue2);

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
            {global.userID == item.CREATOR_ID ? (
              <Feather
                onPress={() => {
                  setEditModal({visible: true, item: item});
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
      </View>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <View style={{flexDirection: 'row'}}>
          <Feather
            name="calendar"
            size={13}
            color="#FF7A7A"
            style={{marginRight: 5}}
          />
          <Text style={styles.dateStyle}>
            {moment(item.DATE_OF_PROJECT).format('DD MMM YYYY')}
          </Text>
        </View>

        {item.TOTAL_EXPENSES ? (
          <View style={{flexDirection: 'row'}}>
            <FontAwesome
              name="rupee"
              size={13}
              color="#FF7A7A"
              style={{marginRight: 5}}
            />
            <Text style={styles.dateStyle}>{item.TOTAL_EXPENSES}</Text>
          </View>
        ) : null}

        <View style={{flexDirection: 'row'}}>
          <Text style={[styles.dateStyle, {color: SECONDARY_COLOR}]}>
            Status:{' '}
          </Text>
          <Text style={[styles.dateStyle, {marginLeft: 4}]}>
            {getStatus(item.CURRENT_STATUS)}
          </Text>
        </View>


      </View>
      <View >
        <View style={{flexDirection:'row'}}>
          <Text style={styles.dateStyle }>Organised By: </Text>
          <Text style={styles.dateStyle }> {item.GROUP_NAME}</Text>
          </View>
          <View style={{flexDirection:'row'}}>
          <Text style={styles.dateStyle }>Created By: </Text>
          <Text style={styles.dateStyle }>{item.NAME}</Text>
          </View>
        </View>

      <Text style={styles.projectType}>{item.PROJECT_TYPE_NAME}</Text>
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.organisedBy}>Organised By: </Text>
        <Text style={styles.organisedBy}>{item.GROUP_NAME}</Text>
      </View>

      {/* Beneficiery details      */}

      {/* <ReadText2 paddingHorizontal={0} text={item.DESCRIPTION} /> */}

      <HtmlToNativeView data={item.DESCRIPTION} />

      {/* Image */}
      {item.PHOTO1 != ' ' && (
        <TouchableOpacity
          style={{height: deviceHeight * 0.3, width: '100%'}}
          onPress={() => onImageTouch(item)}>
          <Image
            source={{
              uri: `${BASE_URL}static/groupProjectPhotos/` + item.PHOTO1,
            }}
            style={{
              height: '100%',
              width: '100%',
              borderRadius: BORDER_RADIUS,
            }}
          />
          {item.images.length - 1 != 0 && (
            <View style={styles.imgTextView}>
              <Text style={{fontWeight: 'bold', color: '#FFF'}}>
                {'+'} {item.images.length - 1}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      )}

      {/* BENIFICIERY_DETAILS */}

      <HtmlToNativeView data={item.BENIFICIERY_DETAILS} />

      {/* Award Text */}
      <Text style={[styles.awardText, {fontSize: 10}]}>
        {item &&
          item.AWARDS_RECEIVED != null &&
          item.AWARDS_RECEIVED != undefined &&
          item.AWARDS_RECEIVED != '' &&
          item.AWARDS_RECEIVED != ' ' &&
          item.AWARDS_RECEIVED.split(',').map(item => '#' + item + ' ')}
      </Text>
    </Animated.View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  imgTextView: {
    height: 60,
    width: 60,
    backgroundColor: '#33333370',
    borderRadius: 30,
    position: 'absolute',
    bottom: deviceHeight * 0.15 - 30,
    right: deviceWidth * 0.42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  t3Dotview: {
    position: 'absolute',
    right: 26,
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
  tileDesin: {
    padding: 10,
    borderRadius: BORDER_RADIUS,
    elevation: 7,
    shadowColor: '#000',
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  container: {
    flex: 1,
    // paddingVertical: 10,
  },
  projectName: {
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    color: '#000',
  },
  dateStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: '#000',
  },
  projectType: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#828282',
  },
  organisedBy: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: '#828282',
  },
  awardText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#1890ff',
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
