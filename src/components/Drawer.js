import {
  Modal,
  StyleSheet,
  Text,
  View,
  // Animated,
  TouchableOpacity,
  Pressable,
  ScrollView,
  Image
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {
  BASE_URL,
  deviceHeight,
  deviceWidth,
  SECONDARY_COLOR,
  storage,
} from '../constants/Constants';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiCallPost } from '../services/Services';
import { cleanToken } from '../redux/features/userDataSlice';
import { toast } from '../global/GlobalFunctions';
// import CommunitySVG from '../assets/svg/Community.svg';
import CommunitySVG from '../assets/svg/Community.svg';
import Animated, { Easing, Extrapolate, Extrapolation, interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming, } from 'react-native-reanimated';
import { storagemmkv } from '../constants/Constants';
import FastImage from 'react-native-fast-image'
import FullScreenLoader from './FullScreenLoader';
import moment from 'moment';
import { DRAWER_TEXT_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../color/Color';
import Globe from "../assets/new_svg/Globe.svg";
import UnitIcon from '../assets/new_svg/UnitIcon.svg';
import GroupIcon from '../assets/new_svg/GroupIcon.svg';
import LinearGradient from 'react-native-linear-gradient';
import messaging from '@react-native-firebase/messaging';
import LogoutModal from './new_components/LogoutModal';


const AntDesignDATA = [

  {
    name: 'User Profile',
    lable: 'UserUpdate',
    icon: <AntDesign
    name="user"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />
  },
  {
    name: 'Monumental Project',
    lable: 'Project',
    // icon: <FontAwesome5 name={'project-diagram'} size={22} color={'#000'}  />,
    icon: <CommunitySVG fill='#000' width={20} height={20} />,
  },
  {
    name: 'Video Manual',
    lable: 'UserManuals',
    icon: <Ionicons
    name="videocam-outline"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />
  },
  {
    name: 'Notification',
    lable: 'Notifications', 
    icon:   <AntDesign
    name="bells"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />
  },
  {
    name: 'Theme',
    lable: 'Theme', 
    icon:   <Entypo
    name="light-up"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />
  },
  {
    name: 'Change Password',
    lable: 'ChangePassword',
    icon:         <Ionicons
    name="settings-outline"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />
  },
  {
    name: 'Logout',
    lable: 'Logout',
    icon: <AntDesign
    name="logout"
    color={'#000'}
    size={22}
    style={{marginRight: 10}}
  />,
  },

];

const Drawer = ({navigation, onClose, drawerInfo, setChangePassModal}) => {
  const animX = useSharedValue(-400);

  const sty = useAnimatedStyle(() => {
    return {
      transform: [{translateX: animX.value}]
    }
  });

  const sty2 = useAnimatedStyle(() => {
    const opacity = interpolate(animX.value, [-100, 0], [0.0, 0.5], { extrapolateRight: Extrapolation.CLAMP })
    return {
      opacity: opacity,
    }
  });

  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch();

  const state1 = useSelector(state => state.user.drawerDetails);
  let par = JSON.parse(state1);
  // console.log("par",par);
  console.log("drawerInfo",drawerInfo);


  const [roleName, setRoleName] = useState('');

  useEffect(() => {
    slideIn();
  }, []);

  const storeData = async (value) => {
    try {
      await AsyncStorage.setItem('isLoggedIn', value)
    } catch (e) {
      console.warn('error while setting isLoggedIn',e);
      // saving error
    }
  }

  const _logoutCall = async () => {

    console.log('szzzzzz');

    try {
      setLoader(true);

      let memberGet = await storagemmkv.getString('memberGet');
      let parsed = await JSON.parse(memberGet);

      console.log('parseddddd',parsed);
      console.log('FEDERATION_ID',parsed.FEDERATION_ID);
      console.log('UNIT_ID',parsed.UNIT_ID);
      console.log('GROUP_ID',parsed.GROUP_ID);

      // return;
      
      
      await messaging().unsubscribeFromTopic('all_mem')
      .then(value => {console.log("unsubscribed from all_mem",value)})
      .catch(value => {console.warn("err in unsubscribe of all_mem",value)})

      await messaging().unsubscribeFromTopic('all_federation_' 
      + parsed.FEDERATION_ID)
      .then(value => {console.log("unsubscribed from federation",value)})
      .catch(value => {console.warn("err in unsubscribe of federation",value)})

      await messaging().unsubscribeFromTopic('all_unit_' + parsed.UNIT_ID)
      .then(value => {console.log("unsubscribed from all_unit_",value)})
      .catch(value => {console.warn("err in unsubscribe of all_unit_",value)})

      await messaging().unsubscribeFromTopic('all_group_' + parsed.GROUP_ID)
      .then(value => {console.log("unsubscribed from all_group_",value)})
      .catch(value => {console.warn("err in unsubscribe of all_group_",value)})







      let LOGIN_DATE_TIME = storagemmkv.getString('LOGIN_DATE_TIME');
      const body = {EMPLOYEE_ID: global.userID, 
        // DATE_TIME: moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
        DATE_TIME: LOGIN_DATE_TIME
      
      };
      const res = await apiCallPost('api/employee/clearToken', body);
      // console.log('aaaaaaaaaaa',res);
      // if (!res) {
      //   alert('some thing went wrong');
      // }
      if (res?.code == 200) {
        storagemmkv.clearAll();
        // storagemmkv.delete('FEDERATION_ID');
        await AsyncStorage.multiRemove(['COOKIE','GET_USER','MEMBER_ROLE','MEMBER_ROLE','drawerDetails','userID','token','userPassword','homeFederationID','homeUnitID','homeGroupID','userImgUrl','designation'], tt => {
          // console.log('async callback',tt);
        });
        // await AsyncStorage.removeItem('COOKIE',(e) => { console.log('COOKIE removeItem Callback',e) })
        setLoader(false);
        slideOut();
        storeData('NO');
        dispatch(cleanToken())
      } else {
        // alert('some thing went wrong');
        storagemmkv.clearAll();
        // storagemmkv.delete('name');

        await AsyncStorage.multiRemove(['COOKIE','GET_USER','MEMBER_ROLE','MEMBER_ROLE','drawerDetails','userID','token','userPassword','homeFederationID','homeUnitID','homeGroupID','userImgUrl','designation'], tt => {
          // console.log('async callback',tt);
        });
        setLoader(false);
        slideOut();
        storeData('NO');
        dispatch(cleanToken());
      }
    } catch (error) {
      console.warn('error while logging you out', error);
    } finally {
      setLoader(false);
    }
  };
  const slideIn = () => {
    animX.value = withTiming(0, {duration: 300, easing: Easing.bezier(0.25, 0.1, 0.25, 1),});
  };

  const slideOut = () => {
    animX.value = withTiming(-400, {duration: 200, easing: Easing.bezier(0.25, 0.1, 0.25, 1)}, (e) => {
      runOnJS(onClose)();
    });
  };

  const DATA1 = [
    {label: "Feedback", icon: <MaterialCommunityIcons name='message-text' color={"#FFF"} size={20} />, onPress: ()=> {slideOut(); navigation.navigate('AppFeedback')}},
    {label: "Video Manual", icon: <Feather name='video' color={"#FFF"} size={20} />, onPress: ()=> {slideOut();navigation.navigate('UserManuals')}},
    {label: "User Manual", icon: <Feather name='book-open' color={"#FFF"} size={20} />, onPress: ()=> {slideOut();navigation.navigate('UserManuals')}},
    {label: "FAQ", icon: <FontAwesome5  name='question' color={"#FFF"} size={20}  />, onPress: ()=> {slideOut(); navigation.navigate('FAQ')} },
  ]

  const DATA2 = [
    {label: "App Info", icon: <AntDesign name='exclamationcircleo'  color={"#FFF"} size={20}  /> , onPress: ()=> {slideOut(); navigation.navigate('AboutUs')}},
    {label: "Privacy Policy", icon: <Ionicons name='shield-checkmark-outline' color={"#FFF"} size={20}  />, onPress: () => {slideOut();navigation.navigate("PrivacyPolicy")}},
    {label: "Terms & Conditions",  icon: <MaterialCommunityIcons name='notebook-edit-outline' color={"#FFF"} size={20} />, onPress: ()=> {slideOut(); navigation.navigate('TermsAndConditions')}},
  ]

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <Animated.View style={[styles.container, sty]}>
        <View style={styles.leftView}>

        <LogoutModal isVisible={loader} />

          {/* User Info View */}
          <LinearGradient
          colors={["#FFE8E8","#D5EBFF"]}
          >
                <View style={styles.drawerTopViewContainer}>
                  {/* Back Button */}
                  <View style={{ flex: 1}}>
                  <Ionicons name='chevron-back' onPress={slideOut}  size={26} color={NEW_TEXT_COLOR} />
                  </View>
                  {/* <Image */}
                  <View style={{flex: 1}}>
                  <FastImage
                    source={
                      par[0].PROFILE_IMAGE
                        ? {
                            uri: `${BASE_URL}static/profileImage/${storagemmkv.getString(
                              'userImgUrl',)}`
                              ,priority: FastImage.priority.high,
                          }
                        : require('../assets/user_avatar.jpg')
                    }
                    style={styles.imgSty}
                    // resizeMode="contain" designation
                  />
                  </View>

                  {/* right button */}
                  <View style={styles.rightSideBtnViewContainer}>
                  <TouchableOpacity onPress={() => {slideOut();setChangePassModal(prevState => !prevState)}} style={styles.keyTouchableStyle}>
                  <Feather name='key' size={18} color={NEW_PRIMARY_COLOR} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => {slideOut(); navigation.navigate("UserUpdateScreen")}} style={styles.editTouchableStyle}>
                  <Feather name='edit' size={18} color={NEW_PRIMARY_COLOR} />
                  </TouchableOpacity>
                  </View>
                </View>

                <Text style={{fontFamily: "Poppins-Bold", fontSize: 16, color: DRAWER_TEXT_COLOR, textAlign: 'center'}}>{drawerInfo.NAME}</Text>
                <Text style={styles.memberRoleStyle}>{drawerInfo.MEMBER_ROLE}</Text>

                {/* Community Related Info */}
                <View style={{ paddingHorizontal: 20, paddingBottom: 20 , paddingTop: 8}}>
                  <View style={{ flexDirection: 'row', }}>
                    <View style={{ flexDirection: 'row', flex: 2.6 }}>
                      <Globe height={16} width={16} />
                      <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 10, color: DRAWER_TEXT_COLOR, marginLeft: 4 }}>{drawerInfo.FEDERATION_NAME}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'flex-end', }}>
                      <UnitIcon height={16} width={16} />
                      <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 10, color: DRAWER_TEXT_COLOR, marginLeft: 4 }}>{drawerInfo.UNIT_NAME}</Text>
                    </View>
                  </View>

                  {/* Bottom Row */}
                  <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: 8 }}>
                    <GroupIcon height={16} width={16} />
                    <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 10, color: DRAWER_TEXT_COLOR, marginLeft: 4 }}>{drawerInfo.GROUP_NAME}</Text>
                  </View>
                </View>

          </LinearGradient>

          <View style={{justifyContent: 'space-between', flex: 1, padding: 20 }}>
            <ScrollView showsVerticalScrollIndicator={false}>

              {DATA1.map((item,index) => {
                return (
                  <TouchableOpacity
                  onPress={item.onPress}
                  key={`key_is_${index}`}
                  style={{flexDirection: 'row', alignItems: 'center', marginBottom: 20}}
                  >
                    <View style={styles.iconViewContainerStyle}>
                    {item.icon}
                    </View>
                    <Text style={styles.labelTextStyle}>{item.label}</Text>
                  </TouchableOpacity>
                )
              })}

              <View style={{height: 1.5, backgroundColor: NEW_PRIMARY_COLOR, marginBottom: 20}}/>

              {DATA2.map((item,index) => {
                return (
                  <TouchableOpacity
                  onPress={item.onPress} 
                  key={`key_is_${index}`}
                  style={{flexDirection: 'row', alignItems: 'center', marginBottom: 20}}
                  >
                    <View style={styles.iconViewContainerStyle}>
                    {item.icon}
                    </View>
                    <Text style={styles.labelTextStyle}>{item.label}</Text>
                  </TouchableOpacity>
                )
              })}

              <View style={{height: 1.5, backgroundColor: NEW_PRIMARY_COLOR, marginBottom: 20}}/>

              <TouchableOpacity
              onPress={_logoutCall} 
                  key={`key_is_logout_button`}
                  style={{flexDirection: 'row', alignItems: 'center', marginBottom: 20}}
                  >
                    <View style={{height: 30, width: 30 , borderRadius: 15, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center'}}>
                    <MaterialIcons name='logout'  color={"#FFF"} size={20}  />
                    </View>
                    <Text style={{fontFamily: "Poppins-Medium", fontSize: 12, color: DRAWER_TEXT_COLOR, textAlign: 'center', marginLeft: 12}}>Logout</Text>
                  </TouchableOpacity>

            </ScrollView>

            <View>
              <Text style={styles.appVersionTextStyle}>{drawerInfo.APP_VERSION ? "App Version " + drawerInfo.APP_VERSION : ""}</Text>
            </View>
          </View>
        </View>
        <Animated.View style={[styles.rightView, sty2]}>
          <Pressable
            onPress={() => {
              slideOut();
            }}
            style={styles.pressableStyle}
          />
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default Drawer;

const styles = StyleSheet.create({
  container:           {
    flex: 1,
    flexDirection: 'row',
  },
  memberRoleStyle: {fontFamily: "Poppins-Regular", fontSize: 14, color: DRAWER_TEXT_COLOR, textAlign: 'center'},
  nameStyle: {fontFamily: "Poppins-Bold", fontSize: 16, color: DRAWER_TEXT_COLOR, textAlign: 'center'},
  drawerTopViewContainer: {flexDirection: 'row', paddingTop: 20, paddingBottom: 10, paddingHorizontal: 20},
  rightSideBtnViewContainer: {flexDirection: 'row', flex: 1, justifyContent: 'flex-end'},
  keyTouchableStyle: {height: 30, width: 30 , borderRadius: 15, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginRight: 10},
  editTouchableStyle: {height: 30, width: 30 , borderRadius: 15, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center'},
  labelTextStyle: {fontFamily: "Poppins-Medium", fontSize: 12, color: DRAWER_TEXT_COLOR, textAlign: 'center', marginLeft: 12},
  iconViewContainerStyle: {height: 30, width: 30 , borderRadius: 15, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center'},
  appVersionTextStyle: {fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, textAlign: 'center'},
  pressableStyle: {width: '100%', height: '100%'},
  leftView: {
    flex: 1,
    alignSelf: 'flex-start',
    width: deviceWidth * 0.7,
    backgroundColor: '#fff',
  },
  rightView: {width: deviceWidth * 0.11, backgroundColor: '#333333'},
  imageViewContainer: {
    backgroundColor: SECONDARY_COLOR,
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 6,
  },
  imgSty:{height: 80, width: 80, borderRadius: 40, },
  welcomeStyle:{
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#fff',
    marginTop: 5,
  },
  nameStyle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
  },
  desigStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
  },
  appVersionSty: {fontFamily: 'Poppins-Regular', fontSize: 10, color: '#fff' },
  touchableStyle: {
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    backgroundColor: '#fff',
  }
});
