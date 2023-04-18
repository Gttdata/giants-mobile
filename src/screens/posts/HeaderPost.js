import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
  } from 'react-native';
  import React, {useEffect, useState} from 'react';
  import { withTheme, useTheme } from 'react-native-paper';
  import Ionicons from 'react-native-vector-icons/Ionicons';
  import AntDesign from 'react-native-vector-icons/AntDesign';
  import {useDispatch} from 'react-redux';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  import {useNavigation} from '@react-navigation/native';
  import {EventRegister} from 'react-native-event-listeners';
import { apiCallPost, apiCallPut } from '../../services/Services';
import { toast } from '../../global/GlobalFunctions';
import { cleanToken } from '../../redux/features/userDataSlice';
import { BORDER_RADIUS, PRIMARY_TEXT_COLOR } from '../../constants/Constants';
import FullScreenLoader from '../../components/FullScreenLoader';
import UserUpdate from '../../components/UserUpdate';

  // GiantsLogo.png
  
  const HeaderPost = ({ setPrevent, mainPage, getOut}) => {
    // const { colors } = useTheme();
    // console.log('\n\n\n\npaper colors',colors);
    const [modalVisible, setModalVisible] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [currentPageModal, setCurrentPageModal] = useState(1);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [userModalVisible, setUserModalVisible] = useState(false);
    const [loader, setLoader] = useState(false);
  
    const [badgeCount, setBadgeCount] = useState(0);
  
    const dispatch = useDispatch();
  
    const navigation = useNavigation();
  
    const _logoutCall = async () => {
      if (mainPage) {
        const res = new Promise((resolve, reject) => {
          setPrevent();
          resolve('hello');
        });
  
        res.then(param => {
          console.log('param', param);
        });
      }
  
      try {
        setLoader(true);
        const body = {EMPLOYEE_ID: global.userID};
        const res = await apiCallPost('api/employee/clearToken', body);
        console.log('ek', res);
        if (!res) {
          alert('some thing went wrong');
        }
        if (res?.code == 200) {
          await AsyncStorage.removeItem('COOKIE', e => {
            console.log('COOKIE removeItem Callback', e);
          });
          await AsyncStorage.removeItem('GET_USER', e => {
            console.log('GET_USER removeItem Callback', e);
          });
          await AsyncStorage.removeItem('MEMBER_ROLE', e => {
            console.log(' MEMBER_ROLE removeItem Callback', e);
          });
          await AsyncStorage.removeItem('drawerDetails', e => {
            console.log(' drawerDetails removeItem Callback', e);
          });
          await AsyncStorage.removeItem('userID', e => {
            console.log(' userID removeItem Callback', e);
          });
          await AsyncStorage.removeItem('token', e => {
            console.log(' drawerDetails removeItem Callback', e);
          });
          await AsyncStorage.removeItem('userPassword', e => {
            console.log(' userPassword removeItem Callback', e);
          });
          storeData('NO');
          dispatch(cleanToken());
        } else {
          alert('some thing went wrong');
        }
      } catch (error) {
        console.error('error while logging you out', error);
      } finally {
        setLoader(false);
      }
    };
  
    const storeData1 = async (key, value) => {
      try {
        await AsyncStorage.setItem(key, value);
      } catch (e) {
        // saving error
      }
    };
  
    const storeData = async value => {
      try {
        await AsyncStorage.setItem('isLoggedIn', value);
      } catch (e) {
        console.error('error while setting isLoggedIn', e);
        // saving error
      }
    };
  
    useEffect(() => {
      // setCount();
  
      // const listener = EventRegister.addEventListener('myCustomEventM5', data => {
      //   console.log('listered in Header myCustomEventM5 ', data);
      //   setBadgeCount(data);
      //   navigation.navigate('Notifications');
      //   // this.setState({ this is for badge count
      //   //     data,
      //   // })
      // });
      // const listenermyCustomEvent = EventRegister.addEventListener('myCustomEvent', data => {
      //   console.log('listered in Header myCustomEventM5 ', data);
      //   // setBadgeCount(data); this is for navigation redirect
      //   navigation.navigate('Notifications');
      //   // this.setState({
      //   //     data,
      //   // })
      // });
  
      return () => {
        // EventRegister.removeEventListener(listener);
        // EventRegister.removeEventListener(listenermyCustomEvent);
      };
    }, []);
  
    // const setCount = async () => {
    //   let cnt = await AsyncStorage.getItem('unreadNotiCount', e => {
    //     console.log('in header getItem callback', e);
    //   });
    //   if (cnt) {
    //     let num = parseInt(cnt);
    //     setBadgeCount(num);
    //   } else {
    //     console.log('in header cnt cnt', cnt);
    //   }
    // };
  
    return (
      <View style={styles.headerStyle}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image
            source={require('../../assets/GiantsLogo.jpg')}
            style={{height: 40, width: 40}}
            resizeMode="contain"
          />
          <Text
            style={{
              fontSize: 16,
              marginHorizontal: 10,
              fontFamily: 'Poppins-SemiBold',
              color: PRIMARY_TEXT_COLOR,
              // color: colors.myOwnColor,
              marginTop: 3,
            }}>
            Giants
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
          }}>
          {/* <AntDesign
            onPress={() => {
              // toast("moved to drawer touch on more");
            }}
            name="user"
            color={'#000'}
            size={22}
            style={{marginRight: 10}}
          /> */}
          {/* <Ionicons
            onPress={() => {
              setModalVisible(true);
            }}
            name="settings-outline"
            color={'#000'}
            size={22}
            style={{marginRight: 10}}
          /> */}
  
          <AntDesign
            onPress={() => {
              navigation.navigate('Notifications');
            }}
            name="bells"
            color={'#000'}
            size={22}
            style={{marginRight: 10}}
          />
          {/* {badgeCount != 0 ?  <View
            style={{
              backgroundColor: '#1890ff',
              padding: 2,
              borderRadius: 4,
              marginLeft: -20,
              marginTop: -20,
              marginRight: 5
            }}>
            <Text style={{color: '#fff', fontSize: 11}}>{badgeCount}</Text>
          </View> : null} */}
          {/* <AntDesign
            onPress={_logoutCall}
            name="logout"
            color={'#000'}
            size={22}
            style={{marginRight: 10}}
          /> */}
        </View>
  
        {loader ? <FullScreenLoader /> : null}
  
        {userModalVisible && (
          <UserUpdate onClose={() => setUserModalVisible(false)} />
        )}
  
        {/* Change password modal is below */}
        {modalVisible && (
          <Modal
            visible={true}
            onRequestClose={() => {
              setModalVisible(false);
              setCurrentPassword('');
              setNewPassword('');
              setConfirmPassword('');
            }}
            animationType="slide"
            transparent>
            <TouchableOpacity
              onPress={() => {
                // setModalVisible(false);
                // setCurrentPassword('');
                // setNewPassword('');
                // setConfirmPassword('');
              }}
              style={styles.modalViewContainer}>
              <View style={styles.innerModalContainer}>
                <View style={styles.headerBar}>
                  <Text
                    style={{fontSize: 18, fontWeight: '700', letterSpacing: 0.5}}>
                    Change Password
                  </Text>
                  <AntDesign
                    onPress={() => {
                      setCurrentPageModal(1);
                      setModalVisible(false);
                      setCurrentPassword('');
                      setNewPassword('');
                      setConfirmPassword('');
                    }}
                    name="close"
                    color={'#000'}
                    size={30}
                    style={{marginRight: 0}}
                  />
                </View>
  
                {/* Current Password Input */}
                {currentPageModal === 1 ? (
                  <View
                    style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}>
                    <View style={{flexDirection: 'row'}}>
                      <Text style={styles.startTextStyle}>*</Text>
                      <Text style={styles.textLableStyle}>Current Password</Text>
                    </View>
                    <View style={{paddingHorizontal: 14}}>
                      <TextInput
                        placeholder="Enter Your Current Password"
                        value={currentPassword}
                        onChangeText={e => setCurrentPassword(e)}
                        style={styles.textInputStyle}
                      />
                    </View>
                  </View>
                ) : (
                  <View>
                    <View
                    // style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}
                    >
                      <View style={{flexDirection: 'row'}}>
                        <Text style={styles.startTextStyle}>*</Text>
                        <Text style={styles.textLableStyle}>New Password</Text>
                      </View>
                      <View style={{paddingHorizontal: 14}}>
                        <TextInput
                          placeholder="Enter Your New Password"
                          value={newPassword}
                          maxLength={16}
                          onChangeText={e => setNewPassword(e)}
                          style={styles.newTextinputStyle}
                        />
                      </View>
                    </View>
  
                    <View
                      style={{
                        borderBottomColor: '#D9D9D9',
                        borderBottomWidth: 1,
                      }}>
                      {/* style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}> */}
                      <View style={{flexDirection: 'row'}}>
                        <Text style={styles.startTextStyle}>*</Text>
                        <Text style={styles.textLableStyle}>
                          Confirm Password
                        </Text>
                      </View>
                      <View style={{paddingHorizontal: 14}}>
                        <TextInput
                          placeholder="Enter Your Confirm Password"
                          value={confirmPassword}
                          maxLength={16}
                          onChangeText={e => setConfirmPassword(e)}
                          style={styles.confirmTextinputStyle}
                        />
                      </View>
                    </View>
                  </View>
                )}
  
                {/* Check Button */}
                {currentPageModal === 1 ? (
                  <TouchableOpacity
                    onPress={() => {
                      try {
                        console.log('globale pass', global.userPassword);
                        console.log('cuure pass', currentPassword);
                        if (
                          global.userPassword == currentPassword &&
                          currentPassword != ''
                        ) {
                          setCurrentPageModal(2);
                        } else {
                          alert('wrong password');
                        }
                      } catch (error) {
                        console.error('Check error');
                      }
                    }}
                    style={styles.touchableStyle}>
                    <Text style={styles.checkButtonStyle}>Check</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={async () => {
                      //do here min 8 num validation
                      if (
                        confirmPassword.length <= 8 ||
                        newPassword.length <= 8
                      ) {
                        toast('Enter Minimum 8 Character');
                        return;
                      }
                      if (newPassword == '') {
                        toast('Please Enter New Password');
                        return;
                      } else if (confirmPassword == '') {
                        toast('Please Enter Confirm Password');
                        return;
                      }
  
                      try {
                        if (newPassword === confirmPassword) {
                          let body = {
                            MEMBER_ID: global.userID + '',
                            NEW_PASSWORD: newPassword,
                            OLD_PASSWORD: global.userPassword,
                          };
                          const res = await apiCallPost(
                            'api/member/changepassword',
                            body,
                          );
                          console.log('\n\n\n\nres of change pass', res);
                          console.log('body', body);
                          console.log('new pass', newPassword);
                          if (res.code == 200) {
                            setCurrentPassword('');
                            setNewPassword('');
                            setConfirmPassword('');
                            setCurrentPageModal(1);
                            setModalVisible(false);
  
                            toast('Password updated successfully');
                          } else toast('Something went wrong');
                        } else {
                          alert('wrong password');
                        }
                      } catch (error) {
                        console.error('stupid error', error);
                      }
                    }}
                    style={styles.touchableStyle}>
                    <Text style={styles.checkButtonStyle}>Update Password</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          </Modal>
        )}
      </View>
    );
  };
  
  export default withTheme(HeaderPost);
  
  const styles = StyleSheet.create({
    headerStyle: {
      height: 52,
      width: '100%',
      backgroundColor: '#FFF',
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
    },
    modalViewContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',
      backgroundColor: '#00000070',
      // borderRadius: BORDER_RADIUS
    },
    innerModalContainer: {
      width: '84%',
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: BORDER_RADIUS,
    },
    headerBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 20,
      borderBottomColor: '#D9D9D9',
      borderBottomWidth: 1,
    },
    startTextStyle: {
      marginLeft: 14,
      marginTop: 48,
      fontSize: 14,
      fontWeight: '500',
      letterSpacing: 0.5,
      marginBottom: 20,
      color: 'red',
    },
    textLableStyle: {
      marginLeft: 14,
      marginTop: 48,
      fontSize: 14,
      fontWeight: '500',
      letterSpacing: 0.5,
      marginBottom: 20,
    },
    textInputStyle: {
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: '#D9D9D9',
      width: '100%',
      height: 40,
      textAlignVertical: 'center',
      justifyContent: 'center',
      marginBottom: 78,
      borderRadius: BORDER_RADIUS,
    },
    touchableStyle: {
      height: 48,
      marginVertical: 20,
      borderRadius: 24,
      marginHorizontal: 10,
      borderWidth: 1,
      overflow: 'hidden',
      backgroundColor: '#FF4B4B',
      // flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkButtonStyle: {
      // color: '#000',
      color: '#FFF',
      fontSize: 16,
      fontWeight: '500',
      letterSpacing: 0.5,
    },
    confirmTextinputStyle: {
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: '#D9D9D9',
      width: '100%',
      height: 40,
      textAlignVertical: 'center',
      justifyContent: 'center',
      marginBottom: 54,
      borderRadius: BORDER_RADIUS,
    },
    newTextinputStyle: {
      paddingHorizontal: 10,
      borderWidth: 1,
      borderColor: '#D9D9D9',
      width: '100%',
      height: 40,
      textAlignVertical: 'center',
      justifyContent: 'center',
      marginBottom: 0,
      borderRadius: BORDER_RADIUS,
    },
  });
  