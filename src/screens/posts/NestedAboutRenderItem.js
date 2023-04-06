import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import React, {useRef} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ReadText from '../../components/ReadText';
import {renderText} from '../../global/GlobalFunctions';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
import ImageView3 from './ImageView3';
import ImageView2 from './ImageView2';
import ImageView1 from './ImageView1';
//   import ImageView3 from './ImageView3';
//   import ImageView2 from './ImageView2';
//   import ImageView1 from './ImageView1';

const NestedAboutRenderItem = ({
  item,
  index,
  likeLoader,
  setImageData,
  setImageView,
  setGroupDetailsModal,
  setAboutModal,
  setReadDescModal,
}) => {
  const animValue = useRef(new Animated.Value(1)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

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
          elevation: 7,
        }}>
        {/* Outer Reposter */}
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
            <Text style={styles.userNameStyle}>{item.CREATER_MEMBER_NAME}</Text>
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
                    <View style={{padding: 20}}>
        <View
          style={{
            marginTop: 10,
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
            width: '100%',
            elevation: 7,
            shadowColor: PRIMARY_COLOR,
            
            // borderWidth: 1, 
            // borderColor: '#000',
          }}>
          {/* User Info */}

          {/* Inner Original post creater */}
          <View style={{flexDirection: 'row'}}>
            <Image
              source={
                item.POST_CREATED_PROFILE_IMAGE == null ||
                item.POST_CREATED_PROFILE_IMAGE.trim() == ''
                  ? require('../../assets/user_avatar.jpg')
                  : {
                      // uri: "http://giantsdemo.uvtechsoft.com:8928/static/postImages/P748140.jpg",
                      uri: `${BASE_URL}static/profileImage/${item.POST_CREATED_PROFILE_IMAGE}`,
                    }
              }
              style={styles.userImageStyle}
            />

            <View>
              <Text style={styles.userNameStyle}>
                {item.POST_CREATED_MEMBER_NAME}
              </Text>
              <Text style={styles.userRoleStyle}>
                {item.POST_CREATED_MEMBER_ROLE}
              </Text>
              <Text style={styles.userHomeGroupStyle}>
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



          {/* Image Carousel   */}
          {/* <View style={{height: deviceHeight * 0.4, width: '100%'}}> */}
          <TouchableOpacity
            style={{width: '100%'}}
            onPress={() => {
              try {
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
                console.log('temp', temp);
                console.log(typeof setImageData);
                setImageData(temp);
                setImageView(true);
              } catch (error) {
                console.error('image on press error', error);
              }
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

                    {/* Post text */}
                    {/* <ReadText text={item.DESCRIPTION} /> */}
                    <Text onPress={() => {setReadDescModal({visible: true, text: item.DESCRIPTION})}} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: PRIMARY_TEXT_COLOR, textAlign: 'right', marginVertical: 10 }}>Read Description</Text>

        </View>
        </View>
      </View>
    </View>
  );
};

export default NestedAboutRenderItem;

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
