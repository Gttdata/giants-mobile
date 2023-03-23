import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  BackHandler,
  View,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState} from 'react';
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
  colors,
} from '../../constants/Constants';
import {
  setDrawerDetails,
  setProfilePhoto,
  setToken,
  setUserData,
} from '../../redux/features/userDataSlice';
import {toast} from '../../global/GlobalFunctions';
import {useRef} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Alert} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import OtpScreen from './OtpScreen';
import {apiCallPost} from '../../services/Services';
import messaging from '@react-native-firebase/messaging';
// import hello from '../../assets/'

const Login = ({navigation}) => {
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

    let cloudid = await messaging().getToken();
    let deviceId = global.deviceId;

    const body = {
      // username: '9860191405',
      // password: '12345678'
      username: username,
      password: password.toString(),
      W_CLOUD_ID: cloudid,
      deviceId,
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
        // console.log('\n\nres.data[0].UserData.ROLE_DETAILS', json.data[0].UserData.ROLE_DETAILS);
        if (json.code == 200) {
          let submitTokenBody = {
            W_CLOUD_ID: cloudid,
            EMPLOYEE_ID: json.data[0].UserData[0].USER_ID,
          };
          console.log('\n\n\n\n\n\nsubmitToken call body', submitTokenBody);
          let submitTokenCall = await apiCallPost(
            'api/member/submitToken',
            submitTokenBody,
          );

          console.log('\n\nsubmitTokenBody', submitTokenCall);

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
          // findRole(json.data[0].UserData[0].ROLE_DETAILS);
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
          console.log('employeeRoleMapping', res);

          if (res.code === 200) {
            try {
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
              console.log('\n\n\n\n ID BODY COOKIE', obj);





              await storeData1('COOKIE', JSON.stringify(obj));
              await storeData1('MEMBER_ROLE', res.data[0].ROLE_NAME);

              let resss = await apiCallPost('api/member/get', {
                filter: ` AND ID=${global.userID}`,
              });

              console.log('member data fetch', resss);
              if (resss.code == 200) {
                await storeData1('GET_USER', JSON.stringify(resss.data[0]));
                dispatch(setProfilePhoto(resss.data[0].PROFILE_IMAGE));

                //below do the coding of the topicToSubscribe
                messaging()
                .subscribeToTopic('all_mem' 
                // + global.userID
                )
                .then(value =>
                  console.log(
                    'Successfully subscribed ' +
                      'all_mem_' 
                      // +
                      // global.userID,
                  ),
                  reason => console.log(reason),
                );

                console.log('\n\ncheck 1');

              messaging()
                .subscribeToTopic(
                  'all_federation_' 
                  + resss.data[0].FEDERATION_ID )
                .then(value =>
                  console.log(
                    'Successfully subscribed ' +
                      resss.data[0].FEDERATION_ID + 
                      'all_federation_'  ,
                  ),
                  reason => console.log(reason),
                );

                console.log('\n\ncheck 2');

                messaging()
                .subscribeToTopic(
                  'all_unit_' + resss.data[0].UNIT_ID )
                .then(value =>
                  console.log(
                    'Successfully subscribed ' +
                      'all_unit_' + resss.data[0].UNIT_ID ,
                  ),
                  reason => console.log(reason),
                );
                console.log("HOME_UNIT_ID",resss.data[0].UNIT_ID);

                console.log('\n\ncheck 3');

                messaging()
                .subscribeToTopic( 
                  // 'all_mem_' + global.userID + 
                  'all_group_' + resss.data[0].GROUP_ID )
                .then(value =>
                  console.log(
                    'Successfully subscribed ' +
                      // 'all_mem_' +
                      // global.userID + 
                      'all_group_' + resss.data[0].GROUP_ID,
                  ),
                  reason => console.log(reason),
                );

                console.log('\n\ncheck 4');


              }
            } catch (error) {
              console.error('get member error', error);
            }
          }

          // console.log('userID', json.data[0].UserData[0].USER_ID);
          // console.log('userID global', global.userID);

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
          toast('something went wrong');
        }
      })
      .catch(error => {
        console.error('login call error', error);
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

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <View
            style={{
              backgroundColor: '#fff',
              height: '65%',
              width: '87%',
              // borderRadius: 14,
              // borderWidth: 1,
              // borderColor: '#D9D9D9',
              justifyContent: 'space-between',
              alignItems: 'center',
              alignSelf: 'center',
              marginTop: 150,
            }}>
            <View
              style={{
                padding: 60,
                backgroundColor: '#fff',
                marginTop: -70,
                borderRadius: 170,
                borderWidth: 1,
                borderColor: PRIMARY_COLOR,
                elevation: 10,
                shadowColor: SECONDARY_COLOR,
              }}>
              <Image
                source={require('../../assets/LOGO.jpg')}
                style={{width: 220, height: 220, borderRadius: 40}}
              />
            </View>
            <View style={{alignItems: 'center'}}>
              <Text
                style={{
                  fontFamily: 'Poppins-Bold',
                  // fontWeight: '700',
                  fontSize: 16,
                  // letterSpacing: 0.5,
                  marginTop: 30,
                  color: '#2E2E2E',
                }}>
                GIANTS WELFARE FOUNDATION
              </Text>
              <View style={styles.textinput_container}>
                <AntDesign name="user" color={'gray'} size={22} />
                <TextInput
                  ref={mailRef}
                  blurOnSubmit={true}
                  placeholderTextColor="#828282"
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
              </View>

              <View style={styles.textinput_container}>
                <SimpleLineIcons name="lock" color={'gray'} size={22} />
                <TextInput
                  ref={passRef}
                  // onFocus={() => {}}
                  style={styles.textinput}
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
              </View>
            </View>

            <TouchableOpacity
              onPress={() => {
                loader == false ? _loginCall() : null;
              }}
              style={{
                height: 48,
                width: '100%',
                // backgroundColor: '#1890ff',
                backgroundColor: '#FF4B4B',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 24,
                // position: 'relative',
                // bottom: 20,
                marginTop: 40,
                // backgroundColor: 'blue',
              }}>
              {loader ? (
                <ActivityIndicator size="small" color="#FFF" />
              ) : (
                <Text style={{color: '#FFF'}}>Login</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setOtpScreenModal(true)}
              style={{marginTop: 20, alignSelf: 'flex-end'}}>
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
