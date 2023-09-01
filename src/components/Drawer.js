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
    // onPress={() => {
    //   setModalVisible(true);
    // }}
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

const Drawer = ({navigation, onClose, setModalVisible}) => {
  // const animValue = useRef(new Animated.Value(-400)).current;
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

  const [roleName, setRoleName] = useState('');

  useEffect(() => {
    // getRoleName();
    slideIn();
  }, []);



  const getRoleName = async () => {
    let res = await AsyncStorage.getItem('COOKIE');
    if(res){
      let a = JSON.parse(res);
      setRoleName(a.ROLE_NAME);
    }
  }


  const storeData = async (value) => {
    try {
      await AsyncStorage.setItem('isLoggedIn', value)
    } catch (e) {
      console.warn('error while setting isLoggedIn',e);
      // saving error
    }
  }

  const _logoutCall = async () => {

    // if(mainPage){
    //   const res = new Promise((resolve, reject) => {
    //     setPrevent();
    //     resolve ("hello");
    //   })

    //   res.then(param => {
    //     console.log('param',param);
    //   })
    // }

    console.log('szzzzzz');

    try {
      setLoader(true);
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
        // storagemmkv.delete('UNIT_ID');
        // storagemmkv.delete('GROUP_ID');
        // storagemmkv.delete('designation');
        // storagemmkv.delete('userImgUrl');
        // storagemmkv.delete('homeUnitID');
        // storagemmkv.delete('homeGroupID');
        // storagemmkv.delete('homeFederationID');
        // storagemmkv.delete('LOGIN_DATE_TIME');
        await AsyncStorage.multiRemove(['COOKIE','GET_USER','MEMBER_ROLE','MEMBER_ROLE','drawerDetails','userID','token','userPassword','homeFederationID','homeUnitID','homeGroupID','userImgUrl','designation'], tt => {
          // console.log('async callback',tt);
          // console.log('async callback',tt);
          // console.log('async callback',tt);
          // console.log('async callback',tt);
        });
        // await AsyncStorage.removeItem('COOKIE',(e) => { console.log('COOKIE removeItem Callback',e) })
        // await AsyncStorage.removeItem('GET_USER',(e) => { console.log('GET_USER removeItem Callback',e) })
        // await AsyncStorage.removeItem('MEMBER_ROLE',(e) => { console.log(' MEMBER_ROLE removeItem Callback',e) })
        // await AsyncStorage.removeItem('drawerDetails',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        // await AsyncStorage.removeItem('userID',(e) => { console.log(' userID removeItem Callback',e) })
        // await AsyncStorage.removeItem('token',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        // await AsyncStorage.removeItem('userPassword',(e) => { console.log(' userPassword removeItem Callback',e) })
        storeData('NO');
        dispatch(cleanToken())
      } else {
        // alert('some thing went wrong');
        storagemmkv.clearAll();
        // storagemmkv.delete('name');
        // storagemmkv.delete('ROLE_ID');
        // storagemmkv.delete('groupIDsUnderMyUnit');

        // storagemmkv.delete('FEDERATION_ID');
        // storagemmkv.delete('UNIT_ID');
        // storagemmkv.delete('GROUP_ID');
        // storagemmkv.delete('designation');
        // storagemmkv.delete('userImgUrl');
        // storagemmkv.delete('homeUnitID');
        // storagemmkv.delete('homeGroupID');
        // storagemmkv.delete('homeFederationID');
        // storagemmkv.delete('LOGIN_DATE_TIME');

        await AsyncStorage.multiRemove(['COOKIE','GET_USER','MEMBER_ROLE','MEMBER_ROLE','drawerDetails','userID','token','userPassword','homeFederationID','homeUnitID','homeGroupID','userImgUrl','designation'], tt => {
          // console.log('async callback',tt);
          // console.log('async callback',tt);
          // console.log('async callback',tt);
          // console.log('async callback',tt);
        });

        // await AsyncStorage.removeItem('COOKIE',(e) => { console.log('COOKIE removeItem Callback',e) })
        // await AsyncStorage.removeItem('GET_USER',(e) => { console.log('GET_USER removeItem Callback',e) })
        // await AsyncStorage.removeItem('MEMBER_ROLE',(e) => { console.log(' MEMBER_ROLE removeItem Callback',e) })
        // await AsyncStorage.removeItem('drawerDetails',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        // await AsyncStorage.removeItem('userID',(e) => { console.log(' userID removeItem Callback',e) })
        // await AsyncStorage.removeItem('token',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        // await AsyncStorage.removeItem('userPassword',(e) => { console.log(' userPassword removeItem Callback',e) })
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

  // console.log('profile',`${BASE_URL}static/profileImage/${storagemmkv.getString(
  //   'userImgUrl',
  // )}`);

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <Animated.View style={[styles.container, sty]}>
        <View style={styles.leftView}>
          <View style={styles.imageViewContainer}>
            {/* <Image */}
            <FastImage
              // source={
              //   par[0].PROFILE_IMAGE
              //     ? {
              //         uri: `${BASE_URL}static/profileImage/${storagemmkv.getString(
              //           'userImgUrl',
              //         )}`,
              //       }
              //     : require('../assets/user_avatar.jpg')
              // }
              source={
                par[0].PROFILE_IMAGE
                  ? {
                      uri: `${BASE_URL}static/profileImage/${storagemmkv.getString(
                        'userImgUrl',
                      
                      )}`,priority: FastImage.priority.high,
                    }
                  : require('../assets/user_avatar.jpg')
              }
              style={styles.imgSty}
              // resizeMode="contain" designation
            />
            <Text style={styles.welcomeStyle}>Welcome</Text>
            <Text style={styles.nameStyle}>
              {storagemmkv.getString('name')}
            </Text>
            <Text style={styles.desigStyle}>
              {storagemmkv.getString('designation')}
            </Text>
            <Text style={styles.appVersionSty}>
              App Version : {storagemmkv.getString('appVersion')}
            </Text>
          </View>

          <View style={{justifyContent: 'space-between', flex: 1}}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {AntDesignDATA.map((item, index) => (
                <TouchableOpacity
                  onPress={() => {
                    slideOut();

                    setTimeout(() => {
                      if (item.lable === 'Logout') {
                        _logoutCall();
                      } else if (item.lable === 'ChangePassword') {
                        setModalVisible(true);
                      }
                      else navigation.navigate(item.lable);
                    }, 210);
                  }}
                  key={`indexx_${index}`}
                  style={styles.touchableStyle}>
                  {item.icon}
                  <Text
                    style={{
                      marginLeft: item.name === 'Monumental Project' ? 20 : 10,
                      fontFamily: 'Poppins-SemiBold',
                      fontSize: 12,
                      color: '#000',
                    }}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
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
  pressableStyle: {width: '100%', height: '100%'},
  leftView: {
    flex: 1,
    alignSelf: 'flex-start',
    width: deviceWidth * 0.7,
    backgroundColor: '#fff',
  },
  rightView: {width: deviceWidth * 0.3, backgroundColor: '#333333'},
  imageViewContainer: {
    backgroundColor: SECONDARY_COLOR,
    alignItems: 'center',
    paddingVertical: 25,
    paddingHorizontal: 6,
  },
  imgSty:{height: 100, width: 100, borderRadius: 50, marginTop: 5},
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
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    backgroundColor: '#fff',
  }
});
