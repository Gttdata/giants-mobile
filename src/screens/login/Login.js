import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {login, logout} from '../../redux/features/loginStateSlice';
import {
  BASE_URL,
  APIKEY,
  APPLICATION_KEY,
  SECONDARY_COLOR,
  PRIMARY_COLOR,
  BOX_BORDER_COLOR,
  storage
} from '../../constants/Constants';
import {
  setDrawerDetails,
  setProfilePhoto,
  setToken,
  setUserData,
} from '../../redux/features/userDataSlice';
import {toast} from '../../global/GlobalFunctions';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import OtpScreen from './OtpScreen';
import {apiCallPost} from '../../services/Services';
import messaging from '@react-native-firebase/messaging';
import { MMKV } from 'react-native-mmkv';
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
// import { storagemmkv } from '../../..';
// import { storagemmkv } from '../../../index';
import { storagemmkv } from '../../constants/Constants';
// import hello from '../../assets/'

const Login = ({navigation}) => {

  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);
  const widthX = useSharedValue(0);
  const userNameFocus = useSharedValue(false);
  const userPassFocus = useSharedValue(false);


  const passRef = useRef(null);
  const mailRef = useRef(null);

  const [otpScreenModal, setOtpScreenModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(true);

  const dispatch = useDispatch();

  // const isFocused = useIsFocused();

  const _loginCall = async () => {
    if (username == '') {
      toast('Enter Username');
      return;
    }

    console.log('pass', password);
    console.log('length', password.length);

    if (password.length == 0) {
      toast('Enter Password');
      return;
    }

    setLoader(true);

    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      APIKEY: APIKEY,
      APPLICATION_KEY: APPLICATION_KEY,
    };

    let cloudid = "";
    let cld = await AsyncStorage.getItem('cloudid');
    if(!cld){
      cloudid = await messaging().getToken();
    }else if(cld){
      cloudid = cld;
    }
    // await messaging().getToken();
    let deviceId = await DeviceInfo.getUniqueId().then(uniqueId => {
      global.deviceId = uniqueId;
      console.log('deviceId setting',deviceId)
      console.log('deviceId setting ttpeof',typeof deviceId)
      storagemmkv.set('deviceId',uniqueId);
      return uniqueId;
    });

    const body = {
      // username: '9860191405',
      // password: '12345678'
      username: username,
      password: password.toString(),
      W_CLOUD_ID: cloudid,
      deviceId,
      TYPE: "M"
    };
    const url = BASE_URL + 'member/login';
    console.log('\n\n\n\nurl', url);
    console.log('headers', headers);
    console.log('body', body);
    fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    })
      .then(response => response.json())
      .then(async json => {
        console.log('\n\n login res', json);
        if (json.code == 200) {
          console.log('LOGIN_DATE_TIME 1',json);
          console.log('LOGIN_DATE_TIME 2',json.data[0]);
          console.log('LOGIN_DATE_TIME 3',json.data[0].DATE_TIME);
          console.log('LOGIN_DATE_TIME typeof',typeof json.data[0].DATE_TIME );
          storagemmkv.set('LOGIN_DATE_TIME',json.data[0].DATE_TIME ? json.data[0].DATE_TIME : "");
          widthX.value = withTiming(0.3, {duration: 100});
          await AsyncStorage.setItem('cloudid', cloudid);

          let submitTokenBody = {
            W_CLOUD_ID: cloudid,
            EMPLOYEE_ID: json.data[0].UserData[0].USER_ID,
          };
          console.log('\n\n\n\n\n\nsubmitToken call body', submitTokenBody);
          let submitTokenCall = await apiCallPost(
            'api/member/submitToken',
            submitTokenBody,
          );

          console.log('\n\nsubmitTokenBody res', submitTokenCall);

          storeData('YES');
          console.log('\n\nres.data', json.data);
          console.log('\n\nres.data[0].UserData', json.data[0].UserData);
          dispatch(setDrawerDetails(JSON.stringify(json.data[0].UserData)));
    
          await storeData1(
            'drawerDetails',
            JSON.stringify(json.data[0].UserData),
          );

          console.log(
            '\n\nres.data[0].UserData.ROLE_DETAILS',
            json.data[0].UserData[0].ROLE_DETAILS,
          );
          console.log(
            'json.data[0].UserData[0].USER_ID typeof',typeof json.data[0].UserData[0].USER_ID,
          );
          // findRole(json.data[0].UserData[0].ROLE_DETAILS);
          console.log('check 4');
          console.log('check 4 userID',json.data[0].UserData[0].USER_ID);
          console.log('check 4 userID',typeof json.data[0].UserData[0].USER_ID);
          storagemmkv.set('userID',json.data[0].UserData[0].USER_ID);
          global.userID = json.data[0].UserData[0].USER_ID;
          global.token = json.data[0].token;
          global.userPassword = password;

          let ROLE_ID = null;
          let roleId = '';
          let roleName = '';

          if (json.data[0].UserData[0].ROLE_DETAILS.length > 1) {
            const tempFederationAdminRole =
              json.data[0].UserData[0].ROLE_DETAILS.filter(item => {
                return item['ROLE_ID'] == 63;
              });

            if (tempFederationAdminRole.length > 0) {
              ROLE_ID = tempFederationAdminRole[0]['ROLE_ID'];
              roleId = tempFederationAdminRole[0]['ROLE_ID'];
              roleName = tempFederationAdminRole[0]['ROLE_NAME'];
            } else {
              ROLE_ID = json.data[0].UserData[0].ROLE_DETAILS[1]['ROLE_ID'];
              roleId = json.data[0].UserData[0].ROLE_DETAILS[1]['ROLE_ID'];
              roleName = json.data[0].UserData[0].ROLE_DETAILS[1]['ROLE_NAME'];

              if (roleId == 37) {
                ROLE_ID = json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_ID'];
                roleId = json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_ID'];
                roleName =
                  json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_NAME'];
              }
            }
          } else {
            ROLE_ID = json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_ID'];
            roleId = json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_ID'];
            roleName = json.data[0].UserData[0].ROLE_DETAILS[0]['ROLE_NAME'];
          }

          let res = await apiCallPost('api/employeeRoleMapping/get', {
            pageIndex: 0,
            pageSize: 0,
            sortKey: 'ROLE_ID',
            sortValue: 'DESC',
            filter: ` AND ROLE_ID=${ROLE_ID} AND EMPLOYEE_ID=${json.data[0].UserData[0].ROLE_DETAILS[0].EMPLOYEE_ID}`,
          });

          console.log('\n\n\n\nemployeeRoleMapping', res);
          console.log('employeeRoleMapping', res.data[0]);

          if (res.code === 200) {
            try {
              widthX.value = withTiming(0.6, {duration: 100});
              global.memberRole = res.data[0].ROLE_NAME;
              let obj = {
                UNIT_ID: res.data[0]['UNIT_ID'] ? res.data[0].UNIT_ID : 0,
                FEDERATION_ID: res.data[0]['FEDERATION_ID']
                  ? res.data[0].FEDERATION_ID
                  : 0,
                GROUP_ID: res.data[0]['GROUP_ID'] ? res.data[0].GROUP_ID : 0,
                ROLE_NAME: res.data[0]['ROLE_NAME']
                  ? res.data[0].ROLE_NAME
                  : '',
                ROLE_ID: ROLE_ID ? ROLE_ID : -11,
              };
              // console.log('\n\n\n\n ID BODY COOKIE', obj);

              if(obj.FEDERATION_ID != 0){
                let ur = await apiCallPost('api/unit/get',{filter: ` AND FEDERATION_ID=${obj.FEDERATION_ID} AND STATUS=1`});
                if(ur.code ==200){
                  let data = ur.data.map(item => item.ID).toString();
                  // console.log('unitIDsUnderMyFederation',data);
                  // console.log('unitIDsUnderMyFederation',typeof data);
                  // console.log('check 5')
                  storagemmkv.set('unitIDsUnderMyFederation',data);
                }

                let gr = await apiCallPost('api/group/get',{filter: ` AND FEDERATION_ID=${obj.FEDERATION_ID} AND STATUS=1`})
                if(gr.code == 200){
                  let data = gr.data.map(item => item.ID).toString();
                  // console.log('groupIDsUnderMyFederation',data);
                  // console.log('groupIDsUnderMyFederation',typeof data);
                  // console.log('check 6')
                  storagemmkv.set('groupIDsUnderMyFederation',data);
                }
              }else if(obj.UNIT_ID != 0){
                let gr = await apiCallPost('api/group/get',{filter: ` AND UNIT_ID=${obj.UNIT_ID} AND STATUS=1`});
                let data = gr.data.map(item => item.ID).toString();
                  // console.log('groupIDsUnderMyUnit',data);
                  // console.log('groupIDsUnderMyUnit',typeof data);
                  // console.log('check 7')
                  storagemmkv.set('groupIDsUnderMyUnit',data);
              }
              // console.log('check 8', typeof res.data[0].ROLE_ID)
              // console.log('check 8',res.data[0].ROLE_ID)
              // console.log('check 8')
              storagemmkv.set('ROLE_ID',res.data[0].ROLE_ID);
              // console.log('check 9')
              // console.log('check 9')
              storagemmkv.set('FEDERATION_ID',obj.FEDERATION_ID); 
              // console.log('check 10',obj.UNIT_ID)
              // console.log('check 10',typeof obj.UNIT_ID)
              // console.log('check 10')
              storagemmkv.set('UNIT_ID',obj.UNIT_ID);
              // console.log('check 11',obj.GROUP_ID)
              // console.log('check 11', typeof obj.GROUP_ID)
              storagemmkv.set('GROUP_ID',obj.GROUP_ID);


              await storeData1('COOKIE', JSON.stringify(obj));
              await storeData1('MEMBER_ROLE', res.data[0].ROLE_NAME);

              let resss = await apiCallPost('api/member/get', {
                filter: ` AND ID=${global.userID}`,
              });

              console.log('member data fetch', resss);
              if (resss.code == 200) {
                widthX.value = withTiming(0.8, {duration: 100});
                // storage.set('simpleUserMemberGet', JSON.stringify(resss[0]));

                storagemmkv.set('userID',resss.data[0].ID);
                storagemmkv.set('memberGet',JSON.stringify(resss.data[0]));
                storagemmkv.set('designation',resss.data[0].MEMBER_ROLE);
                storagemmkv.set('userImgUrl',resss.data[0].PROFILE_IMAGE ? resss.data[0].PROFILE_IMAGE : "");
                storagemmkv.set('name',resss.data[0].NAME);
                storagemmkv.set('homeUnitID',resss.data[0].UNIT_ID);
                storagemmkv.set('homeGroupID',resss.data[0].GROUP_ID);
                storagemmkv.set('homeFederationID',resss.data[0].FEDERATION_ID);
                // global.designation = resss.data[0].MEMBER_ROLE;
                // global.userImgUrl = resss.data[0].PROFILE_IMAGE;
                // console.log('resss[0].FEDERATION_ID',resss.data[0].FEDERATION_ID);
                // console.log('resss.data[0].UNIT_ID',resss.data[0].UNIT_ID);
                global.homeGroupID = resss.data[0].GROUP_ID;
                global.homeUnitID = resss.data[0].UNIT_ID;
                global.homeFederationID = resss.data[0].FEDERATION_ID;
                await storeData1('designation', resss.data[0].MEMBER_ROLE);
                await storeData1('userImgUrl', resss.data[0].PROFILE_IMAGE ? resss.data[0].PROFILE_IMAGE : "");
                await storeData1('homeGroupID', ""+ resss.data[0].GROUP_ID);
                await storeData1('homeUnitID',""+ resss.data[0].UNIT_ID);
                await storeData1('homeFederationID',""+ resss.data[0].FEDERATION_ID);
                await storeData1('GET_USER', JSON.stringify(resss.data[0]));
                dispatch(setProfilePhoto(resss.data[0].PROFILE_IMAGE));

                //below do the coding of the topicToSubscribe
                await messaging()
                .subscribeToTopic('all_mem' 
                // + global.userID
                )
                .then(value =>{
                  widthX.value = withTiming(0.9, {duration: 100});
                  console.log(
                    'Successfully subscribed ' +
                      'all_mem_' 
                      // +
                      // global.userID,
                  )},
                  reason => {
                    console.log(reason)
                  },
                );

                console.log('\n\ncheck 1');

                await messaging()
                .subscribeToTopic(
                  'all_federation_' 
                  + resss.data[0].FEDERATION_ID )
                .then(value => {
                  widthX.value = withTiming(0.93, {duration: 100});
                  console.log(value +
                    'Successfully subscribed ' +
                      resss.data[0].FEDERATION_ID + 
                      'all_federation_'  ,
                  )},
                  reason => console.log(reason),
                );

                console.log('\n\ncheck 2');

                await messaging()
                .subscribeToTopic(
                  'all_unit_' + resss.data[0].UNIT_ID )
                .then(value =>{
                  widthX.value = withTiming(0.96, {duration: 100});
                  console.log(value +
                    'Successfully subscribed ' + "\n" +
                      'all_unit_' + resss.data[0].UNIT_ID ,
                  )},
                  reason => console.log(reason),
                );
                console.log("HOME_UNIT_ID",resss.data[0].UNIT_ID);

                console.log('\n\ncheck 3');

                await messaging()
                .subscribeToTopic( 
                  // 'all_mem_' + global.userID + 
                  'all_group_' + resss.data[0].GROUP_ID )
                .then(value => {
                  widthX.value = withTiming(0.99, {duration: 100});
                  console.log( value +
                    'Successfully subscribed ' +
                      // 'all_mem_' +
                      // global.userID + 
                      'all_group_' + resss.data[0].GROUP_ID,
                  )},
                  reason => console.log(reason),
                );

                console.log('\n\ncheck 4');


              }
            } catch (error) {
              console.warn('get member error', error);
            }
          }

          widthX.value = 0
          let temp = json.data[0].UserData[0].USER_ID;
          let temp2 = temp.toString();

          await storeData1('userID', temp2);
          await storeData1('token', json.data[0].token);
          await storeData1('userPassword', password);
          // await storeData1('faker',global.userID)

          dispatch(setUserData(json.data[0].UserData[0]));
          dispatch(setToken(json.data[0].token));
          // navigation.navigate('MainTabs');
          // dispatch(login());
        } else if (json.code == 404) {
          toast(json.message);
        } else {
          toast(json.message + "");
        } 
      })
      .catch(error => {
        console.warn('login call error', error);
      })
      .finally(() => {
        setLoader(false);
      });
  };

  const storeData = async value => {
    try {
      await AsyncStorage.setItem('isLoggedIn', value);
    } catch (e) {
      // saving error
    }
  };

  const storeData1 = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      // saving error
    }
  };

  // const findRole = async arr => {
  //   global.roleName = '';
  //   for (let i = 0; i < arr.length; i++) {
  //     if (arr[i].ROLE_NAME === 'Federation President') {
  //       global.roleName = 'Federation President';
  //       await storeData1('roleName', 'Federation President');
  //       return;
  //     }
  //   }

  //   if (global.roleName == '') {
  //     for (let i = 0; i < arr.length; i++) {
  //       if (arr[i].ROLE_NAME === 'Unit Director') {
  //         global.roleName = 'Unit Director';
  //         await storeData1('roleName', 'Unit Director');
  //         return;
  //       }
  //     }
  //   }

  //   if (global.roleName == '') {
  //     for (let i = 0; i < arr.length; i++) {
  //       if (arr[i].ROLE_NAME === 'Group President') {
  //         global.roleName = 'Group President';
  //         await storeData1('roleName', 'Group President');
  //         return;
  //       }
  //     }
  //   }

  //   if (global.roleName == '') {
  //     for (let i = 0; i < arr.length; i++) {
  //       if (arr[i].ROLE_NAME === 'Member') {
  //         global.roleName = 'Member';
  //         await storeData1('roleName', 'Member');
  //         return;
  //       }
  //     }
  //   }

  // };

  const animatedStyle = useAnimatedStyle(() => {

    return {
      borderColor: userNameFocus.value == true ?  SECONDARY_COLOR : BOX_BORDER_COLOR,
      elevation:  userNameFocus.value == true ? 7 : 0,
      shadowColor: SECONDARY_COLOR,
      opacity: interpolate(scaleX.value, [1, 1.15], [0.7, 1] ),
      transform: [{scale: scaleX.value}]
    }
  })

  const animatedStyle2 = useAnimatedStyle(() => {

    return {
      borderColor: userPassFocus.value == true ?  SECONDARY_COLOR : BOX_BORDER_COLOR,
      elevation:  userPassFocus.value == true ? 7 : 0,
      shadowColor: SECONDARY_COLOR,
      opacity: interpolate(scaleY.value, [1, 1.15], [0.7, 1] ),
      transform: [{scale: scaleY.value}]
    }
  })

  const animatedLoginPercentage = useAnimatedStyle(() => {

    return {
      // width: `${widthX.value}%`, backgroundColor: 'yellow',
      width: `100%`, backgroundColor: PRIMARY_COLOR,
      transform: [{ scaleX: widthX.value}]
    }
  })
  

  return (
    <View style={styles.container}>
      <ScrollView keyboardShouldPersistTaps="always" showsVerticalScrollIndicator={false}>
        <View>
          <View
            style={styles.subContainer}>
            <View
              style={styles.imgWrapper}>
              <Image
                source={require('../../assets/LOGO.jpg')}
                style={{width: 220, height: 220, borderRadius: 40}}
              />
            </View>
            <View style={{alignItems: 'center'}}>
              <Text
                style={styles.mainTextSty}>
                GIANTS WELFARE FOUNDATION
              </Text>
              
              <Animated.View style={[styles.textinput_container, animatedStyle]}>
                <AntDesign name="user" color={'gray'} size={22} />
                <TextInput
                  ref={mailRef}
                  blurOnSubmit={true}
                  placeholderTextColor="#828282"
                  onFocus={() => {
                    userNameFocus.value = true;
                    scaleX.value = withTiming(1.15, {duration: 400});
                  }}
                  onBlur={() => {
                    userNameFocus.value = false;
                    scaleX.value = withTiming(1, {duration: 400});
                  }}
                  onSubmitEditing={e => {
                    // mailRef.current.blur();
                    // passRef.current.focus();
                    Keyboard.dismiss();
                    setTimeout(() => {
                      passRef.current.focus();
                    }, 250);
                    // passRef.current.Keyboard.openKeyboard();
                    // passRef.current.focus();
                    // console.log('e',e);
                  }}
                  style={styles.textinput}
                  placeholder="Email/Mobile No."
                  onChangeText={e => {
                    setUsername(e);
                  }}
                />
              </Animated.View>

              <Animated.View style={[styles.textinput_container,animatedStyle2]}>
                <SimpleLineIcons name="lock" color={'gray'} size={22} />
                <TextInput
                  ref={passRef}
                  // onFocus={() => {}}
                  style={styles.textinput}
                  onFocus={() => {
                    userPassFocus.value = true;
                    scaleY.value = withTiming(1.15, {duration: 400});
                  }}
                  onBlur={() => {
                    userPassFocus.value = false;
                    scaleY.value = withTiming(1, {duration: 400});
                  }}
                  placeholder="Password"
                  placeholderTextColor="#828282"
                  value={password}
                  onSubmitEditing={() => {
                    _loginCall();
                  }}
                  // onFocus
                  secureTextEntry={showPassword ? true : false}
                  onChangeText={e => {
                    setPassword(e);
                  }}
                />
                {password.length > 0 && showPassword && (
                  <Ionicons
                    onPress={() => setShowPassword(false)}
                    name="eye-outline"
                    color={'gray'}
                    size={22}
                  />
                )}
                {password.length > 0 && !showPassword && (
                  <Ionicons
                    onPress={() => setShowPassword(true)}
                    name="eye-off-outline"
                    color={'gray'}
                    size={22}
                  />
                )}
              </Animated.View>
            </View>

            <Animated.View style={{height: 40, width: '90%', justifyContent: 'center'}}>

            { loader ? <Animated.View style={[{height: 6, borderRadius: 8 },animatedLoginPercentage]}></Animated.View> : null}

            </Animated.View>

            <TouchableOpacity
              onPress={() => {
                loader == false ? _loginCall() : null;
              }}
              style={styles.loginTouchableSty}>
              {loader ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Text style={{color: '#FFF'}}>Login</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setOtpScreenModal(true)}
              style={{marginTop: 20, marginRight: 20, alignSelf: 'flex-end'}}>
              <Text
                style={{fontFamily: 'Poppins-Regular', color: SECONDARY_COLOR}}>
                Forgot Password ?
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {otpScreenModal && <OtpScreen onClose={() => setOtpScreenModal(false)} />}
    </View>
  );
};

export default Login;

// const styles = StyleSheet.create({})
