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
import { storagemmkv } from '../..';
import FullScreenLoader from './FullScreenLoader';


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
    name: 'Project',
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
      // opacity: interpolate(animX.value, [-400, 0], [0.0, 0.4],  Extrapolate.CLAMP)
      opacity: opacity,
      // transform: [{translateX: animX.value}]
      // transform: [{opacity: opacity}]
    }
  });


  const [loader, setLoader] = useState(false);
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();

  const state1 = useSelector(state => state.user.drawerDetails);
  const reduxProfilePhoto = useSelector(state => state.user.profilePhoto);
  let par = JSON.parse(state1);
  console.log('profilePhoto',reduxProfilePhoto);
  console.log('redux drawerdetails0000', par[0]);
  console.log('redux drawerdetails0000', typeof par);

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

  console.log('roleName',roleName);

  const storeData = async (value) => {
    try {
      await AsyncStorage.setItem('isLoggedIn', value)
    } catch (e) {
      console.error('error while setting isLoggedIn',e);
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

    try {
      setLoader(true);
      const body = {EMPLOYEE_ID: global.userID};
      const res = await apiCallPost('api/employee/clearToken', body);
      console.log('ek', res);
      if (!res) {
        alert('some thing went wrong');
      }
      if (res?.code == 200) {
        storagemmkv.delete('FEDERATION_ID');
        storagemmkv.delete('UNIT_ID');
        storagemmkv.delete('GROUP_ID');
        storagemmkv.delete('designation');
        storagemmkv.delete('userImgUrl');
        storagemmkv.delete('homeUnitID');
        storagemmkv.delete('homeGroupID');
        storagemmkv.delete('homeFederationID');
        await AsyncStorage.removeItem('COOKIE',(e) => { console.log('COOKIE removeItem Callback',e) })
        await AsyncStorage.removeItem('GET_USER',(e) => { console.log('GET_USER removeItem Callback',e) })
        await AsyncStorage.removeItem('MEMBER_ROLE',(e) => { console.log(' MEMBER_ROLE removeItem Callback',e) })
        await AsyncStorage.removeItem('drawerDetails',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        await AsyncStorage.removeItem('userID',(e) => { console.log(' userID removeItem Callback',e) })
        await AsyncStorage.removeItem('token',(e) => { console.log(' drawerDetails removeItem Callback',e) })
        await AsyncStorage.removeItem('userPassword',(e) => { console.log(' userPassword removeItem Callback',e) })
        storeData('NO');
        dispatch(cleanToken())
      } else {
        alert('some thing went wrong');
      }
    } catch (error) {
      console.error('error while logging you out', error);
    } finally {
      setLoader(false);
    }
  };
  const slideIn = () => {

    let s =storagemmkv.getString('designation')
      console.log('getString',s);
      const username = storagemmkv.getString('user.name'); // 'Marc'
      console.log('username',username);
    

    // let jsonObj = storage.getString('userDetails');
    // let userObj = JSON.parse(jsonObj);
    // console.log('userObje',userObj);
    // setUser(userObj);
    animX.value = withTiming(0, {duration: 300, easing: Easing.bezier(0.25, 0.1, 0.25, 1),});




    // Animated.timing(animValue, {
    //   toValue: 0,
    //   duration: 300,
    //   useNativeDriver: true,
    // }).start();
  };

  const slideOut = () => {

    animX.value = withTiming(-400, {duration: 200, easing: Easing.bezier(0.25, 0.1, 0.25, 1)}, (e) => {
      console.log('slideOut',e);
      runOnJS(onClose)();
    });



    // Animated.timing(animValue, {
    //   toValue: -400,
    //   duration: 200,
    //   useNativeDriver: true,
    // }).start(({finished}) => {
    //   /* completion callback */
    //   if (finished) {
    //     onClose();
    //   }
    // });
  };

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <Animated.View
        style={[
          {
            flex: 1,
            flexDirection: 'row',
          },
          sty,
        ]}>
        <View
          style={{
            flex: 1,
            alignSelf: 'flex-start',
            // height: deviceHeight,
            width: deviceWidth * 0.7,
            backgroundColor: '#fff',
          }}>
          <View
            style={{
              // height: deviceHeight * 0.25,
              backgroundColor: SECONDARY_COLOR,
              alignItems: 'center',
              paddingVertical: 25,
              paddingHorizontal: 6,
            }}>
            <Image
              source={
                par[0].PROFILE_IMAGE
                  ? {
                      uri: `${BASE_URL}static/profileImage/${storagemmkv.getString(
                        'userImgUrl',
                      )}`,
                    }
                  : require('../assets/user_avatar.jpg')
              }
              style={{height: 100, width: 100, borderRadius: 50, marginTop: 5}}
              // resizeMode="contain" designation
            />
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 16,
                color: '#fff',
                marginTop: 5,
              }}>
              Welcome
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-Bold',
                fontSize: 18,
                color: '#fff',
                textAlign: 'center',
              }}>
              {/* {par[0].NAME} */}
              {storagemmkv.getString('name')}
            </Text>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 12,
                color: '#fff',
                textAlign: 'center',
              }}>
              {storagemmkv.getString('designation')}
              {/* {user && user?.NAME} */}
              {/* {global.designation} */}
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
                      // else if(item.lable === 'Notification'){
                      //   toast('Available Soon...')
                      // }
                      else navigation.navigate(item.lable);
                    }, 210);
                  }}
                  key={`indexx_${index}`}
                  style={{
                    flexDirection: 'row',
                    height: 48,
                    width: '100%',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    marginTop: 20,
                    backgroundColor: '#fff',
                  }}>
                  {item.icon}
                  <Text
                    style={{
                      marginLeft: item.name === 'Project' ? 20 : 10,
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
        <Animated.View
          style={[
            {width: deviceWidth * 0.3, backgroundColor: '#333333'},
            sty2,
          ]}>
          <Pressable
            onPress={() => {
              slideOut();
              // onClose();
              // setTimeout(() => {onClose()},300);
            }}
            style={{width: '100%', height: '100%'}}
          />
        </Animated.View>

      </Animated.View>
    </Modal>
  );
};

export default Drawer;

const styles = StyleSheet.create({});
