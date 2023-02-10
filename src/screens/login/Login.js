import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  BackHandler,
  View,
  Keyboard
} from 'react-native';
import React, {useEffect, useState} from 'react';
import styles from './styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDispatch, useSelector} from 'react-redux';
import {login, logout} from '../../redux/features/loginStateSlice';
import {BASE_URL, APIKEY, APPLICATION_KEY, SECONDARY_COLOR, PRIMARY_COLOR} from '../../constants/Constants';
import {setDrawerDetails, setToken, setUserData} from '../../redux/features/userDataSlice';
import {toast} from '../../global/GlobalFunctions';
import {useRef} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import OtpScreen from './OtpScreen';
import { apiCallPost } from '../../services/Services';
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

  const isFocused = useIsFocused(); 

  useEffect(() => {
    navigation.addListener('beforeRemove', (e) => {
      // e.preventDefault();
      
      if(isFocused){
        e.preventDefault();
        Alert.alert("Exit", "Are you sure you want to exit App?", [
          {
            text: "Cancel",
            onPress: () => e.preventDefault(),
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ]);
      }else {
        return
      }

    })
  },[navigation]);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      // setKeyboardStatus("Keyboard Shown");
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      // setKeyboardStatus("Keyboard Hidden");
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);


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

    const body = {
      // username: '9860191405',
      // password: '12345678'
      username: username,
      password: password.toString(),
    };
    const url = BASE_URL + 'member/login';
    console.log('url', url);
    console.log('headers', headers);
    console.log('body', body);
    fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    })
      .then(response => response.json())
      .then(async json => {
        console.log('\n\nres', json);
        // console.log('\n\nres.data[0].UserData.ROLE_DETAILS', json.data[0].UserData.ROLE_DETAILS);
        if (json.code == 200) {
          storeData('YES');
          console.log('\n\nres.data', json.data);
          console.log('\n\nres.data[0].UserData', json.data[0].UserData);
          dispatch(setDrawerDetails(JSON.stringify(json.data[0].UserData)))
          await storeData1('drawerDetails', JSON.stringify(json.data[0].UserData));


          console.log(
            '\n\nres.data[0].UserData.ROLE_DETAILS',  
            json.data[0].UserData[0].ROLE_DETAILS,
          );
          // findRole(json.data[0].UserData[0].ROLE_DETAILS);
          global.userID = json.data[0].UserData[0].USER_ID;
          global.token = json.data[0].token;
          global.userPassword = password;

          let res = await apiCallPost('api/member/get',{ 
            filter: ` AND ID=${global.userID}`
          })

          if(res.code == 200){
            global.memberRole = res.data[0].MEMBER_ROLE;
            await storeData1('MEMBER_ROLE', res.data[0].MEMBER_ROLE);
          }

          console.log('userID',json.data[0].UserData[0].USER_ID);
          console.log('userID',json.data[0].UserData[0].USER_ID);
          console.log('userID',json.data[0].UserData[0].USER_ID);
          console.log('userID',json.data[0].UserData[0].USER_ID);
          console.log('userID',json.data[0].UserData[0].USER_ID);
          console.log('userID global',global.userID);

let temp = json.data[0].UserData[0].USER_ID;
let temp2 = temp.toString();

          await storeData1('userID', temp2);
          await storeData1('token', json.data[0].token)
          await storeData1('userPassword', password)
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

  const findRole = async arr => {
    global.roleName = '';
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].ROLE_NAME === 'Federation President') {
        global.roleName = 'Federation President';
        await storeData1('roleName', 'Federation President');
        return;
      }
    }

    if (global.roleName == '') {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].ROLE_NAME === 'Unit Director') {
          global.roleName = 'Unit Director';
          await storeData1('roleName', 'Unit Director');
          return;
        }
      }
    }

    if (global.roleName == '') {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].ROLE_NAME === 'Group President') {
          global.roleName = 'Group President';
          await storeData1('roleName', 'Group President');
          return;
        }
      }
    }


    if (global.roleName == '') {
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].ROLE_NAME === 'Member') {
          global.roleName = 'Member';
          await storeData1('roleName', 'Member');
          return;
        }
      }
    }


  };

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
              <View style={{padding: 60, backgroundColor: '#fff', marginTop: -70, borderRadius:170, borderWidth: 1, borderColor: PRIMARY_COLOR, elevation: 10, shadowColor: SECONDARY_COLOR}}>
            <Image
              source={require('../../assets/LOGO.jpg')}
              style={{width: 220, height: 220,borderRadius: 40 }}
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
                GIANTS WELLFARE FOUNDATION
              </Text>
              <View style={styles.textinput_container}>
                <AntDesign name="user" color={'gray'} size={22} />
                <TextInput
                ref={mailRef}
                blurOnSubmit={true}
                placeholderTextColor='#828282'
                  onSubmitEditing={e => {
                    // mailRef.current.blur();
                    // passRef.current.focus();
                    Keyboard.dismiss();
                    setTimeout(() => {passRef.current.focus()},250);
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
                  placeholderTextColor='#828282'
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
              onPress={_loginCall}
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

            <TouchableOpacity onPress={() => setOtpScreenModal(true)} style={{marginTop: 20, alignSelf: 'flex-end'}}>
              <Text style={{fontFamily: 'Poppins-Regular', color: SECONDARY_COLOR}}>Forgot Password ?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {otpScreenModal  && <OtpScreen onClose={() => setOtpScreenModal(false)} />}
    </View>
  );
};

export default Login;

// const styles = StyleSheet.create({})
