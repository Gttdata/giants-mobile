import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import {BASE_URL, BORDER_RADIUS} from '../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import {CheckBox} from 'react-native-elements';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment/moment';
import {
  apiCallPost,
  apiCallPut,
  apiUpload,
  apiUploadImage1,
} from '../services/Services';
import {toast} from '../global/GlobalFunctions';
import {androidCameraPermission} from '../permissions/permissions';
import ImagePicker from 'react-native-image-crop-picker';
// import { enterScope } from 'immer/dist/internal';

const data = [
  {label: 'Single', value: 'U'},
  {label: 'Married', value: 'M'},
  {label: 'Widowed', value: 'W'},
  {label: 'Divorced', value: 'D'},
  {label: 'Separated', value: 'S'},
];

const UserUpdate = ({navigation}) => {
  const [user, setUser] = useState({
    name: '',
    imageName: '',
    selectedImageObj: {},
    email: '',
    mobile: '',
    fedName: '',
    unitName: '',
    groupName: '',
  });

  const [dropdownValue, setDropdownValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [DOB, setDOB] = useState({visible: false, date: null});
  const [Anni, setAnni] = useState({visible: false, date: null});
  const [address, setAddress] = useState({
    address1: '',
    address2: '',
    city: '',
    pincode: '',
  });
  const [allData, setAllData] = useState({});
  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    let body = {filter: ' AND ID=' + global.userID};
    const res = await apiCallPost('api/member/get', body);
    console.log('member get res', res);
    // return
    setUser({
      name: res.data[0].NAME,
      imageName: res.data[0].PROFILE_IMAGE,
      email: res.data[0].EMAIL_ID,
      mobile: res.data[0].MOBILE_NUMBER,
      fedName: res.data[0].FEDERATION_NAME,
      unitName: res.data[0].UNIT_NAME,
      groupName: res.data[0].GROUP_NAME,
    });

    setAddress({
      address1: res.data[0]?.ADDRESS1,
      address2: res.data[0]?.ADDRESS2,
      city: res.data[0]?.CITY,
      pincode: res.data[0]?.PINCODE,
    });

    setSelectedIndex(res.data[0]?.GENDER);
    setDropdownValue(res.data[0]?.MARITAL_STATUS);

    if (res.data[0]?.DOB != null) {
      setDOB({...DOB, date: res.data[0]?.DOB});
    }

    if (res.data[0]?.ANNIVERSARY_DATE != null) {
      setAnni({...Anni, date: res.data[0]?.ANNIVERSARY_DATE});
    }

    setAllData(res.data[0]);
  };

  // console.log("all data", allData);
  const _updateHandler = async () => {
    // if (selectedIndex == null) {
    //   toast('Kindly Select Gender');
    //   return;
    // }

    // if (dropdownValue == null) {
    //   toast('Kindly Select Marital Status');
    //   return;
    // }

    // if (DOB.date == null) {
    //   toast('Kindly Select DOB');
    //   return;
    // }

    // if (Anni.date == null) {
    //   toast('Kindly Select Anniversary Date');
    //   return;
    // }

    // if (address.address1 == '') {
    //   toast('Kindly Select Address1');
    //   return;
    // }

    // if (address.address2 == '') {
    //   toast('Kindly Select Address2');
    //   return;
    // }

    // if (address.city == null || address.city == '') {
    //   toast('Kindly Select City');
    //   return;
    // }

    // if (address.pincode == null || address.pincode == '') {
    //   toast('Kindly Select Pincode');
    //   return;
    // }
    // setShowUpdateBtn(false);
    // setTimeout(() => {
    //   console.log("my friend")
    //   setShowUpdateBtn(true);
    // },1400);
    // let temp = 0;
    // while(temp<100000){
    //   temp++;
    // }
    // setShowUpdateBtn(true);
    // setShowUpdateBtn(false);

    let imageName = '';
    if (imageName == null) {
      imageName = null;
    } else if (imageName == '') {
      imageName = '';
    } else {
      imageName = allData.PROFILE_IMAGE;
    }

    let body = {
      NAME: user.name,
      MOBILE_NUMBER: user.mobile,
      GENDER: selectedIndex,
      DOB: DOB.date == null ? null : moment(DOB.date).format('YYYY-MM-DD'),
      MARITAL_STATUS: dropdownValue,
      ADDRESS1: address.address1,
      ADDRESS2: address.address2,
      BIODATA_URL: allData.BIODATA_URL,
      BUSSINESS_EMAIL: allData.BUSSINESS_EMAIL,
      CIRCULAR_COUNT: allData.CIRCULAR_COUNT,
      CITY: address.city,
      CLOUD_ID: allData.CLOUD_ID,
      COMMENT_COUNT: allData.COMMENT_COUNT,
      COMMUNICATION_MOBILE_NUMBER: allData.COMMUNICATION_MOBILE_NUMBER,
      DUE_AMOUNT: allData.DUE_AMOUNT,
      PINCODE: address.pincode,
      ANNIVERSARY_DATE:
        Anni.date == null ? null : moment(Anni.date).format('YYYY-MM-DD'),
      EMAIL_ID: user.email,
      FEDERATION_ID: allData.FEDERATION_ID,
      FEDERATION_NAME: allData.FEDERATION_NAME,
      FEE: allData.FEE,
      UNIT_ID: allData.UNIT_ID,
      GROUP_ID: allData.GROUP_ID,
      GROUP_NAME: allData.GROUP_NAME,
      MEMBERSHIP_DATE: allData.MEMBERSHIP_DATE,
      EXPIRY_DATE: allData.EXPIRY_DATE ? allData.EXPIRY_DATE : null,
      IS_FEDERATION_OFFICER: allData.IS_FEDERATION_OFFICER,
      INCHARGE_OF: allData.INCHARGE_OF,
      PASSWORD: allData.PASSWORD,
      LIKED_COUNT: allData.LIKED_COUNT,
      MEETING_ATTEMPTED: allData.MEETING_ATTEMPTED,
      MEETING_INVITED: allData.MEETING_INVITED,
      MEMBERSHIP_PAID_UPTO: allData.MEMBERSHIP_PAID_UPTO,
      MEMBER_ROLE: allData.MEMBER_ROLE,
      MEMBER_STATUS: allData.MEMBER_STATUS,
      MUID_NUMBER: allData.MUID_NUMBER,
      PAYMENT_COLLETED: allData.PAYMENT_COLLETED,
      POST_COUNT: allData.POST_COUNT,
      ROLE_ID: allData.ROLE_ID,
      SIGNATURE: allData.SIGNATURE,
      STATUS: allData.STATUS,
      UNIT_NAME: allData.UNIT_NAME,
      W_CLOUD_ID: allData.W_CLOUD_ID,
      YEAR: allData.YEAR,

      IS_PASSWORD_SET: allData.IS_PASSWORD_SET,
      PROFILE_IMAGE: user.imageName,
      ACTIVE_STATUS: allData.ACTIVE_STATUS,
      ID: allData.ID,
    };

    // let body = {filter: ' AND ID=' + global.userID};
    console.log('\nbody', body);
    // return;
    const res = await apiCallPut('api/member/update', body);
    console.log('member update res', res);

    if (res.code === 200) {
      toast('Profile Updated Successfully');
      navigation.goBack();
    } else {
      toast('Something went wrong');
    }

    // setShowUpdateBtn(true);
  };

  const _selectFileMethod = async () => {
    let permissionStatus = await androidCameraPermission();

    if (permissionStatus) {
      ImagePicker.openPicker({
        width: 300,
        height: 400,
        mediaType: 'photo',
        compressImageQuality: 0.7,
      }).then(image => {
        console.log(image);
        if (image) {
          setUser({...user, selectedImageObj: image});

          Alert.alert('Upload', 'Do you want to upload the selected image ?', [
            {
              text: 'Cancel',
              onPress: () => {
                setUser({...user, imageName: ''});
                console.log('Cancel Pressed');
              },
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: async () => {
                const res = await apiUpload('upload/profileImage', image);

                console.log('OK Pressed', res);
                if (res.code === 200) {
                  console.log('setting the image name', res.name);
                  setUser({...user, imageName: res.name});
                }
              },
            },
          ]);
        }
        // setImagesMaster(image);
        // let refinedImages = [];

        // for (let i = 0; i < image.length; i++) {
        //   if (i < 3) {
        //     refinedImages.push({uri: image[i].path});
        //   } else {
        //     break;
        //   }
        // }
        // setImagesHolder(refinedImages);

        // return image;
      });
    }
  };
  console.log('showUpdateBtn', showUpdateBtn);
  console.log(`${BASE_URL}static/profileImage/${user?.imageName}`);
  console.log('user',user);
  return (
    // <Modal visible={true} onRequestClose={onClose} animationType="slide">
      <View style={{flex: 1, alignItems: 'center'}}>
        <View style={styles.headerView}>
          <Text
            style={{
              fontSize: 18,
              letterSpacing: 0.5,
            }}>
            My Profile
          </Text>
          <AntDesign name="close" size={32} color="#000" onPress={() => navigation.goBack()} />
        </View>
        <ScrollView>
          {/* Image section */}
          <View
            style={{paddingHorizontal: 22, paddingVertical: 22, marginTop: 22}}>
            <View style={styles.containerView}>
              {/* Left side */}
              <View
                style={{flex: 2, alignItems: 'center', paddingVertical: 10}}>
                <Image
                  source={{
                    uri: user.selectedImageObj?.path
                      ? user.selectedImageObj.path
                      : `${BASE_URL}static/profileImage/${user.imageName}`,
                      // `${BASE_URL}static/profileImage/${user?.imageName}`,
                  }}
                  style={styles.imageStyle}
                  resizeMode="contain"
                />
                <AntDesign
                  name="delete"
                  size={22}
                  color="red"
                  style={{paddingVertical: 12}}
                  onPress={() => setUser({...user, imageName: ''})}
                />
                <TouchableOpacity
                  onPress={_selectFileMethod}
                  style={styles.selectFileButtonStyle}>
                  <Text style={{color: '#FFF'}}>Select File</Text>
                </TouchableOpacity>
              </View>

              {/* Right Side */}
              <View style={{flex: 3.4, paddingVertical: 10}}>
                <Text
                  style={{fontSize: 20, fontWeight: '600', letterSpacing: 0.5}}>
                  {/* Girish Chitale */}
                  {user?.name}
                </Text>
                <View style={{flexDirection: 'row'}}>
                  <SimpleLineIcons
                    name="envelope-letter"
                    size={16}
                    color="blue"
                    style={{paddingHorizontal: 7}}
                  />
                  <Text style={styles.userInfoTextStyle}>{user?.email}</Text>
                </View>
                <View style={{flexDirection: 'row'}}>
                  <AntDesign
                    name="mobile1"
                    size={16}
                    color="blue"
                    style={{paddingHorizontal: 7}}
                  />
                  <Text style={styles.userInfoTextStyle}>{user?.mobile}</Text>
                </View>

                <Text style={styles.userInfoTextStyle}>~{user?.fedName}</Text>

                <Text style={styles.userInfoTextStyle}>~{user?.unitName}</Text>

                <Text style={styles.userInfoTextStyle}>
                  ~ {user?.groupName}
                </Text>
              </View>
            </View>
          </View>

          {/* Gender secion */}

          <View style={{paddingHorizontal: 22, paddingVertical: 22}}>
            <View
              style={{
                //   flexDirection: 'row',
                // flex:1,
                // backgroundColor: '#FAFAFA',
                // backgroundColor: '#F2F2F2',
                // backgroundColor: '#33333311',
                borderWidth: 1,
                borderColor: '#e9e9e9',
                backgroundColor: '#FAFAFA',
                minWidth: '100%',
                borderRadius: BORDER_RADIUS,
                padding: 18,
              }}>
              <View>
                <Text style={{fontWeight: '500', letterSpacing: 0.5}}>
                  Gender
                </Text>
                {/* Radio Button */}
                <View style={{flexDirection: 'row'}}>
                  <CheckBox
                    center
                    title="Male"
                    checkedIcon="dot-circle-o"
                    uncheckedIcon="circle-o"
                    textStyle={{fontWeight: ''}}
                    containerStyle={{
                      // backgroundColor: '#d9d9d9',
                      backgroundColor: '#F2F2F2',
                      borderWidth: 0,
                    }}
                    checked={selectedIndex === 'M' ? true : false}
                    onPress={() => setSelectedIndex('M')}
                  />
                  <CheckBox
                    center
                    title="Female"
                    checkedIcon="dot-circle-o"
                    uncheckedIcon="circle-o"
                    textStyle={{fontWeight: ''}}
                    containerStyle={{
                      // backgroundColor: '#d9d9d9',
                      backgroundColor: '#F2F2F2',
                      borderWidth: 0,
                    }}
                    style={{backgroundColor: 'red'}}
                    checked={selectedIndex === 'F' ? true : false}
                    onPress={() => setSelectedIndex('F')}
                  />
                </View>
              </View>

              <View>
                <Text
                  style={{
                    fontWeight: '500',
                    letterSpacing: 0.5,
                    marginTop: 7,
                    marginBottom: 12,
                    fontSize: 14,
                  }}>
                  Marital Status
                </Text>
                <Dropdown
                  style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={data}
                  labelField="label"
                  valueField="value"
                  placeholder={'Select Status'}
                  value={dropdownValue}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setDropdownValue(item.value);
                    setIsFocus(false);
                  }}
                />
              </View>

              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <View style={{flex: 1, paddingVertical: 20}}>
                  <Text
                    style={{
                      fontWeight: '500',
                      letterSpacing: 0.5,
                      marginBottom: 10,
                      fontSize: 14,
                    }}>
                    DOB
                  </Text>
                  <TouchableOpacity
                    onPress={() => setDOB({...DOB, visible: true})}
                    style={[styles.dateTouchableStyle, {marginRight: 7}]}>
                    <Text>
                      {DOB.date == null
                        ? 'select Date'
                        : moment(DOB.date).format('DD/MMM/yyy')}
                    </Text>
                    <Feather name="calendar" size={20} color="#707070" />
                  </TouchableOpacity>
                </View>
                <View style={{flex: 1, paddingVertical: 20}}>
                  <Text
                    style={{
                      marginLeft: 7,
                      fontWeight: '500',
                      letterSpacing: 0.5,
                      marginBottom: 10,
                      fontSize: 14,
                    }}>
                    Anniversary Date
                  </Text>
                  <TouchableOpacity
                    onPress={() => setAnni({...Anni, visible: true})}
                    style={[styles.dateTouchableStyle, {marginLeft: 7}]}>
                    <Text>
                      {Anni.date == null
                        ? 'select Date'
                        : moment(Anni.date).format('DD/MMM/yyy')}
                    </Text>
                    <Feather name="calendar" size={20} color="#707070" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Address section */}

          <View
            style={{
              paddingHorizontal: 22,
              paddingVertical: 22,
              marginBottom: 22,
            }}>
            <View
              style={{
                // backgroundColor: '#d9d9d9',
                // backgroundColor: '#FAFAFA',
                // backgroundColor: '#F2F2F2',
                borderWidth: 1,
                borderColor: '#e9e9e9',
                backgroundColor: '#FAFAFA',
                minWidth: '100%',
                borderRadius: BORDER_RADIUS,
                padding: 18,
              }}>
              <View>
                <Text style={styles.address1Style}>Address Line 1</Text>
                <TextInput
                  value={address.address1}
                  placeholder="Enter Address 1"
                  style={styles.textinput}
                  onChangeText={e => setAddress({...address, address1: e})}
                />
                <Text style={styles.address2Style}>Address Line 2</Text>
                <TextInput
                  value={address.address2}
                  placeholder="Enter Address 2"
                  style={styles.textinput}
                  onChangeText={e => setAddress({...address, address2: e})}
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 18,
                }}>
                <View style={{flex: 1}}>
                  <Text style={styles.cityPincodeStyle}>City</Text>
                  <TextInput
                    value={address.city}
                    style={styles.textinput}
                    onChangeText={e => setAddress({...address, city: e})}
                    placeholder="Enter City"
                  />
                </View>

                <View style={{flex: 1, paddingLeft: 7}}>
                  <Text style={styles.cityPincodeStyle}>Pincode</Text>
                  <TextInput
                    onChangeText={e => setAddress({...address, pincode: e})}
                    value={address.pincode}
                    maxLength={6}
                    style={styles.textinput}
                    placeholder="Enter Pincode"
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>
          </View>

          {DOB.visible && (
            <DateTimePicker
              testID="dateTimePicker"
              // value={DOB.date == '' ? new Date() : DOB.date}
              value={new Date()}
              mode={'date'}
              is24Hour={true}
              onChange={(event, selectedDate) => {
                const currentDate = selectedDate;
                // setShow(false);
                // setDate(currentDate);
                console.log(event.type);
                if (event.type == 'dismissed') {
                  setDOB({visible: false, date: new Date()});
                }
                setDOB({visible: false, date: currentDate});
              }}
            />
          )}

          {Anni.visible && (
            <DateTimePicker
              testID="dateTimePicker"
              // value={DOB.date == '' ? new Date() : DOB.date}
              value={new Date()}
              mode={'date'}
              is24Hour={true}
              onChange={(event, selectedDate) => {
                const currentDate = selectedDate;
                // setShow(false);
                // setDate(currentDate);
                console.log(event.type);
                if (event.type == 'dismissed') {
                  setAnni({visible: false, date: new Date()});
                }
                setAnni({visible: false, date: currentDate});
              }}
            />
          )}
        </ScrollView>

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity onPress={() => navigation.goBack() } style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? _updateHandler : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Update & Close
              </Text>
            ) : (
              <View>
                {/* <Text>Hi dkfdk</Text> */}
                <ActivityIndicator size="small" color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    // </Modal>
  );
};

export default UserUpdate;

const styles = StyleSheet.create({
  cityPincodeStyle: {
    fontWeight: '500',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  headerView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderBottomColor: '#707070',
    borderBottomWidth: 1,
  },
  address1Style: {
    fontWeight: '500',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  address2Style: {
    fontWeight: '500',
    letterSpacing: 0.5,
    marginBottom: 10,
    marginTop: 18,
  },
  bottomViewStyle: {
    height: 60,
    width: '100%',
    borderTopColor: '#707070',
    borderTopWidth: 1,
    paddingVertical: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
  },
  cancelButtonStyle: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3.5,
  },
  updateButtonStyle: {
    flex: 1,
    height: 48,
    backgroundColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3.5,
  },
  textinput: {
    backgroundColor: '#FFF',
    height: 48,
    borderWidth: 1,
    borderColor: '#707070',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 9,
    letterSpacing: 0.5,
  },
  userInfoTextStyle: {
    fontSize: 11,
    fontWeight: '400',
    marginBottom: 7,
    color: '#555555',
    letterSpacing: 0.5,
  },
  selectFileButtonStyle: {
    width: '70%',
    justifyContent: 'center',
    alignItems: 'center',
    height: 36,
    borderRadius: BORDER_RADIUS,
    backgroundColor: 'red',
  },
  imageStyle: {
    height: 100,
    width: 100,
    borderRadius: 50,
    borderColor: '#000',
    borderWidth: 1,
  },
  containerView: {
    flexDirection: 'row',
    // backgroundColor: '#d9d9d9',
    // backgroundColor: '#a9a9a9',
    // backgroundColor: '#F2F2F2',
    // backgroundColor: '#33333308',
    borderWidth: 1,
    borderColor: '#e9e9e9',
    backgroundColor: '#FAFAFA',
    width: '100%',
    borderRadius: BORDER_RADIUS,
  },
  container: {
    backgroundColor: 'white',
    padding: 16,
  },
  dropdown: {
    height: 48,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#FFF',
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    // fontSize: 14,
  },
  placeholderStyle: {
    // fontSize: 16,
  },
  selectedTextStyle: {
    // fontSize: 16,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  dateTouchableStyle: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#707070',
    height: 48,
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    backgroundColor: '#fff',
    // marginLeft:7
  },
});
