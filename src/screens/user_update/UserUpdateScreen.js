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
  import React, { useEffect, useRef, useState } from 'react';
  import AntDesign from 'react-native-vector-icons/AntDesign';
  import FontAwesome from 'react-native-vector-icons/FontAwesome';
  import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
  import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
  import Feather from 'react-native-vector-icons/Feather';
  import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
  import Entypo from 'react-native-vector-icons/Entypo';
  import {
    BACKGROUND_COLOR,
    BASE_URL,
    BORDER_RADIUS,
    deviceHeight,
    PLACEHOLDER_TEXT_COLOR,
    PRIMARY_COLOR,
    PRIMARY_TEXT_COLOR,
    SECONDARY_COLOR,
    SECONDARY_TEXT_COLOR,
  } from '../../constants/Constants';
//   import {
//     BACKGROUND_COLOR,
//     BASE_URL,
//     BORDER_RADIUS,
//     deviceHeight,
//     PLACEHOLDER_TEXT_COLOR,
//     PRIMARY_COLOR,
//     PRIMARY_TEXT_COLOR,
//     SECONDARY_COLOR,
//     SECONDARY_TEXT_COLOR,
//   } from '../constants/Constants';
  import { Dropdown } from 'react-native-element-dropdown';
  import { CheckBox } from 'react-native-elements';
  import DateTimePicker from '@react-native-community/datetimepicker';
  import moment from 'moment/moment';
  import {
    apiCallPost,
    apiCallPut,
    apiUpload,
    apiUploadImage1,
    apiUploadImagination,
  } from '../../services/Services';
  import { toast } from '../../global/GlobalFunctions';
  import { androidCameraPermission } from '../../permissions/permissions';
  import ImagePicker from 'react-native-image-crop-picker';
  import { Switch } from 'react-native-elements';
  import FullScreenLoader from '../../components/FullScreenLoader';
  import { setProfilePhoto } from '../../redux/features/userDataSlice';
  import { useDispatch } from 'react-redux';
  import { useTheme } from 'react-native-paper';
  import SimpleHeader from '../../components/new_components/SimpleHeader';
  import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR, SHADOW_COLOR } from '../../color/Color';
  // import { enterScope } from 'immer/dist/internal';
  
  const data = [
    { label: 'Single', value: 'U' },
    { label: 'Married', value: 'M' },
    { label: 'Widowed', value: 'W' },
    { label: 'Divorced', value: 'D' },
    { label: 'Separated', value: 'S' },
  ];
  
  const UserUpdateScreen = ({ navigation }) => {
  
    const { colors } = useTheme();
    const dispatch = useDispatch();
  
  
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
  
    const [part1, setPart1] = useState({
      photo: '',
      photoUri: '',
      sign: '',
      signUri: '',
    });
  
    const [dropdownValue, setDropdownValue] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [DOB, setDOB] = useState({ visible: false, date: null });
    const [Anni, setAnni] = useState({ visible: false, date: null });
    const [address, setAddress] = useState({
      address1: '',
      address2: '',
      city: '',
      pincode: '',
    });
    const [allData, setAllData] = useState({});
    const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  
    const [commuMobNo, setCommuMobNo] = useState('');
    const [commuMobNoArray, setCommuMobNoArray] = useState([]);
  
    const [commuEmail, setCommuEmail] = useState('');
    const [commuEmailArray, setCommuEmailArray] = useState([]);
  
    const [bussEmail, setBussEmail] = useState('');
    const [bussEmailArray, setBussEmailArray] = useState([]);
  
    const [mobile, setMobile] = useState('');
  
    const [loader, setLoader] = useState(false);
    const [showBirthYear, setShowBirthYear] = useState(false);
    const maxTry = useRef(0);
  
    useEffect(() => {
        const getUserData = async () => {
  
            try {
              let body = { filter: ' AND ID=' + global.userID };
              const res = await apiCallPost('api/member/get', body);
              console.log('body',body);
              console.log('res',res);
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
        
              setPart1({
                photo: '',
                photoUri:
                  res.data[0].PROFILE_IMAGE && res.data[0].PROFILE_IMAGE == ' '
                    ? ''
                    : res.data[0].PROFILE_IMAGE == null
                      ? ''
                      : res.data[0].PROFILE_IMAGE,
                sign: '',
                signUri:
                  res.data[0].SIGNATURE && res.data[0].SIGNATURE == ' '
                    ? ''
                    : res.data[0].SIGNATURE == null
                      ? ''
                      : res.data[0].SIGNATURE,
              });
        
              if (
                res.data[0].COMMUNICATION_MOBILE_NUMBER &&
                res.data[0].COMMUNICATION_MOBILE_NUMBER.length >= 1 &&
                res.data[0].COMMUNICATION_MOBILE_NUMBER.includes(',')
              ) {
                let list = res.data[0].COMMUNICATION_MOBILE_NUMBER.split(',');
                setCommuMobNoArray(list);
              } else if (
                res.data[0].COMMUNICATION_MOBILE_NUMBER &&
                res.data[0].COMMUNICATION_MOBILE_NUMBER != undefined &&
                res.data[0].COMMUNICATION_MOBILE_NUMBER != null
                // res.data[0].COMMUNICATION_MOBILE_NUMBER.length == 1
              ) {
                // setCommuMobNoArray([res.data[0].COMMUNICATION_MOBILE_NUMBER]);
                // setCommuMobNoArray([res.data[0].COMMUNICATION_MOBILE_NUMBER]);

                setCommuMobNoArray(res.data[0].COMMUNICATION_MOBILE_NUMBER && res.data[0].COMMUNICATION_MOBILE_NUMBER.trim() > 1 ? [res.data[0].COMMUNICATION_MOBILE_NUMBERL] : [] );
              }
        
              if (
                res.data[0].EMAIL_ID &&
                res.data[0].EMAIL_ID.length >= 1 &&
                res.data[0].EMAIL_ID.includes(',')
              ) {
                let list = res.data[0].EMAIL_ID.split(',');
                setCommuEmailArray(list);
              } else if (res.data[0].EMAIL_ID && res.data[0].EMAIL_ID != undefined) {
                setCommuEmailArray([res.data[0].EMAIL_ID]);
              }
        
              if (
                res.data[0].BUSSINESS_EMAIL &&
                res.data[0].BUSSINESS_EMAIL.length >= 1 &&
                res.data[0].BUSSINESS_EMAIL.includes(',')
              ) {
                let list = res.data[0].BUSSINESS_EMAIL.split(',');
                setBussEmailArray(list);
              } else if (
                res.data[0].BUSSINESS_EMAIL &&
                res.data[0].BUSSINESS_EMAIL != undefined
                // &&
                // res.data[0].BUSSINESS_EMAIL.length == 1
              ) {
        
                setBussEmailArray(res.data[0].BUSSINESS_EMAIL && res.data[0].BUSSINESS_EMAIL.trim() > 1 ? [res.data[0].BUSSINESS_EMAIL] : [] );
              }
        
              setAddress({
                address1: res.data[0]?.ADDRESS1,
                address2: res.data[0]?.ADDRESS2,
                city: res.data[0]?.CITY,
                pincode: res.data[0]?.PINCODE,
              });
        
              setSelectedIndex(res.data[0]?.GENDER);
              setDropdownValue(res.data[0]?.MARITAL_STATUS);
        
              if (res.data[0]?.DOB != null) {
                setDOB({ ...DOB, date: res.data[0]?.DOB });
              }
        
              if (res.data[0]?.ANNIVERSARY_DATE != null) {
                setAnni({ ...Anni, date: res.data[0]?.ANNIVERSARY_DATE });
              }

              setShowBirthYear(res.data[0].IS_SHOW_YEAR ? true : false);
        
              setAllData(res.data[0]);
            } catch (error) {
              console.error('getUserData', error);
            }
        
          };
      getUserData();
    }, []);
  
    const getUserData = async () => {
  
      try {
        let body = { filter: ' AND ID=' + global.userID };
        const res = await apiCallPost('api/member/get', body);
  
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
  
        setPart1({
          photo: '',
          photoUri:
            res.data[0].PROFILE_IMAGE && res.data[0].PROFILE_IMAGE == ' '
              ? ''
              : res.data[0].PROFILE_IMAGE == null
                ? ''
                : res.data[0].PROFILE_IMAGE,
          sign: '',
          signUri:
            res.data[0].SIGNATURE && res.data[0].SIGNATURE == ' '
              ? ''
              : res.data[0].SIGNATURE == null
                ? ''
                : res.data[0].SIGNATURE,
        });
  
        if (
          res.data[0].COMMUNICATION_MOBILE_NUMBER &&
          res.data[0].COMMUNICATION_MOBILE_NUMBER.length >= 1 &&
          res.data[0].COMMUNICATION_MOBILE_NUMBER.includes(',')
        ) {
          let list = res.data[0].COMMUNICATION_MOBILE_NUMBER.split(',');
          setCommuMobNoArray(list);
        } else if (
          res.data[0].COMMUNICATION_MOBILE_NUMBER &&
          res.data[0].COMMUNICATION_MOBILE_NUMBER != undefined &&
          res.data[0].COMMUNICATION_MOBILE_NUMBER != null
          // res.data[0].COMMUNICATION_MOBILE_NUMBER.length == 1
        ) {
          setCommuMobNoArray([res.data[0].COMMUNICATION_MOBILE_NUMBER]);
        }
  
        if (
          res.data[0].EMAIL_ID &&
          res.data[0].EMAIL_ID.length >= 1 &&
          res.data[0].EMAIL_ID.includes(',')
        ) {
          let list = res.data[0].EMAIL_ID.split(',');
          setCommuEmailArray(list);
        } else if (res.data[0].EMAIL_ID && res.data[0].EMAIL_ID != undefined) {
          setCommuEmailArray([res.data[0].EMAIL_ID]);
        }
  
        if (
          res.data[0].BUSSINESS_EMAIL &&
          res.data[0].BUSSINESS_EMAIL.length >= 1 &&
          res.data[0].BUSSINESS_EMAIL.includes(',')
        ) {
          let list = res.data[0].BUSSINESS_EMAIL.split(',');
          setBussEmailArray(list);
        } else if (
          res.data[0].BUSSINESS_EMAIL &&
          res.data[0].BUSSINESS_EMAIL != undefined
          // &&
          // res.data[0].BUSSINESS_EMAIL.length == 1
        ) {
  
          setBussEmailArray([res.data[0].BUSSINESS_EMAIL]);
        }
  
        setAddress({
          address1: res.data[0]?.ADDRESS1,
          address2: res.data[0]?.ADDRESS2,
          city: res.data[0]?.CITY,
          pincode: res.data[0]?.PINCODE,
        });
  
        setSelectedIndex(res.data[0]?.GENDER);
        setDropdownValue(res.data[0]?.MARITAL_STATUS);
  
        if (res.data[0]?.DOB != null) {
          setDOB({ ...DOB, date: res.data[0]?.DOB });
        }
  
        if (res.data[0]?.ANNIVERSARY_DATE != null) {
          setAnni({ ...Anni, date: res.data[0]?.ANNIVERSARY_DATE });
        }
  
        setAllData(res.data[0]);
      } catch (error) {
        console.error('getUserData', error);
      }
  
    };
  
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
  
      let commuMTry = commuMobNoArray.join();
      let body = {
        PROFILE_IMAGE: part1.photo == '' ? part1.photoUri : part1.photo,
        SIGNATURE: part1.sign == '' ? part1.signUri : part1.sign,
        BUSSINESS_EMAIL: bussEmailArray.join(),
        COMMUNICATION_MOBILE_NUMBER: commuMTry,
        EMAIL_ID: commuEmailArray.join(),
        NAME: user.name,
        MOBILE_NUMBER: user.mobile,
        GENDER: selectedIndex,
        DOB: DOB.date == null ? null : moment(DOB.date).format('YYYY-MM-DD'),
        MARITAL_STATUS: dropdownValue,
        ADDRESS1: address.address1,
        ADDRESS2: address.address2,
        BIODATA_URL: allData.BIODATA_URL,
        // BUSSINESS_EMAIL: allData.BUSSINESS_EMAIL,
        CIRCULAR_COUNT: allData.CIRCULAR_COUNT,
        CITY: address.city,
        CLOUD_ID: allData.CLOUD_ID,
        COMMENT_COUNT: allData.COMMENT_COUNT,
        // COMMUNICATION_MOBILE_NUMBER: allData.COMMUNICATION_MOBILE_NUMBER,
        DUE_AMOUNT: allData.DUE_AMOUNT,
        PINCODE: address.pincode,
        ANNIVERSARY_DATE:
          Anni.date == null ? null : moment(Anni.date).format('YYYY-MM-DD'),
          APPLICATION_DATE: allData.APPLICATION_DATE,  //added
          AVG_ATTENDENCE: allData.AVG_ATTENDENCE, //added
          DROPPED_DATE: allData.DROPPED_DATE, //added
          DROPPED_STATUS: allData.DROPPED_STATUS,//added
          EVENT_PLANNED: allData.EVENT_PLANNED, //added
          EXTRA_AMOUNT: allData.EXTRA_AMOUNT, //added
          GROUP_SHORT_NAME: allData.GROUP_SHORT_NAME, //added
          IS_HONORABLE: allData.IS_HONORABLE, //added
          IS_NCF: allData.IS_NCF, //added
          MEETING_PLANNED: allData.MEETING_PLANNED, //added
          NAME_SPOUSE: allData.NAME_SPOUSE, //added
          NICK_NAME: allData.NICK_NAME, //added
          OCCUPATIONAL_PARTICULARS: allData.OCCUPATIONAL_PARTICULARS, //added
          REVIVED_DATE: allData.REVIVED_DATE, //added
          REVIVED_STATUS: allData.REVIVED_STATUS, //added
          SPONSORS_ADDRESS: allData.SPONSORS_ADDRESS, //added
          SPONSORS_NAME: allData.SPONSORS_NAME, //added
          UNIT_SHORT_NAME: allData.UNIT_SHORT_NAME, //added
          WEB_FEDERATION_STATUS: allData.WEB_FEDERATION_STATUS, //added
          WEB_GROUP_STATUS: allData.WEB_GROUP_STATUS, //added
          WEB_MEMBER_STATUS: allData.WEB_MEMBER_STATUS, //added
          WEB_UNIT_STATUS: allData.WEB_UNIT_STATUS, //added
          CLIENT_ID: 1, //added

        // EMAIL_ID: user.email,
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
        // SIGNATURE: allData.SIGNATURE,
        STATUS: allData.STATUS,
        UNIT_NAME: allData.UNIT_NAME,
        W_CLOUD_ID: allData.W_CLOUD_ID,
        YEAR: allData.YEAR,
  
        IS_PASSWORD_SET: allData.IS_PASSWORD_SET,
        IS_SHOW_YEAR: showBirthYear,
        // PROFILE_IMAGE: user.imageName,
        ACTIVE_STATUS: allData.ACTIVE_STATUS,
        ID: allData.ID,
      };
  
      // let body = {filter: ' AND ID=' + global.userID};
      // return;
      const res = await apiCallPut('api/member/update', body);
      console.log('body',body);
      console.log('res',res);
      if (res.code === 200) {
        let body = {
          filter: ` AND ID = ${allData.ID}`
        }
        let memberRes = await apiCallPost('api/member/get', body);
        if (memberRes.code == 200) {
          dispatch(setProfilePhoto(memberRes.data[0].PROFILE_IMAGE));
        }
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
          if (image) {
            setUser({ ...user, selectedImageObj: image });
  
            Alert.alert('Upload', 'Do you want to upload the selected image ?', [
              {
                text: 'Cancel',
                onPress: () => {
                  setUser({ ...user, imageName: '' });
                },
                style: 'cancel',
              },
              {
                text: 'OK',
                onPress: async () => {
                  const res = await apiUpload('upload/profileImage', image);
  
                  if (res.code === 200) {
                    setUser({ ...user, imageName: res.name });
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
  
  
    const _photoSelectorSignature = async (photoNumber, image) => {
      try {
        setLoader(true);
        let photoRes = await apiUploadImagination(
          'upload/memberSignature',
          image,
        );
        if (photoRes.code === 200) {
          maxTry.current = 0;
          if (photoNumber === 1) {
            setPart1({
              ...part1,
              sign: photoRes.name,
              signUri: image.path,
            });
          }
  
          return;
        } else {
          maxTry.current = 0;
        }
        // }
      } catch (err) {
        console.error('error in _photoSelector ', err);
        maxTry.current = maxTry.current + 1;
  
        if (maxTry.current <= 5) {
          _photoSelector(photoNumber, image);
        }
  
        if (maxTry.current >= 6) {
          toast('Not Able to Select Image Successfully Try Again');
        }
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;
      } finally {
        setLoader(false);
      }
    };
  
    const _photoSelector = async (photoNumber, image) => {
      try {
        setLoader(true);
        let photoRes = await apiUploadImagination('upload/profileImage', image);
        if (photoRes.code === 200) {
          maxTry.current = 0;
          if (photoNumber === 1) {
            setPart1({
              ...part1,
              photo: photoRes.name,
              photoUri: image.path,
            });
          }
          return;
        } else {
          maxTry.current = 0;
        }
        // }
      } catch (err) {
        console.error('error in _photoSelector ', err);
        maxTry.current = maxTry.current + 1;
  
        if (maxTry.current <= 5) {
          _photoSelector(photoNumber, image);
        }
  
        if (maxTry.current >= 6) {
          toast('Not Able to Select Image Successfully Try Again');
        }
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;
      } finally {
        setLoader(false);
      }
    };
  
    const backHandler = () => {
      navigation.goBack();
    }

    // console.log('bussEmailArray',bussEmailArray);
    // console.log('bussEmailArray',bussEmailArray.length);

    return (
      // <Modal visible={true} onRequestClose={onClose} animationType="slide">
      <View style={{
        flex: 1, alignItems: 'center',
        backgroundColor: "#fff"
        // backgroundColor: NEW_BACKGROUND_COLOR
        // backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
      }}>
  
        <SimpleHeader label={"Profile"} backHandler={backHandler} />
  
        {loader && <FullScreenLoader />}
  
        <View>
  
        </View>
  
        <ScrollView>
  
          {/* New Upper part container */}
          <View style={{ padding: 20 }}>
            {/* New Imave Row */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 10 }}>
  
              <View>
              <Image
                source={
                  // require('../assets/Avataar.jpg')
                    {
                    uri:
                      part1.photo.trim() == ''
                        ? `${BASE_URL}static/profileImage/${part1?.photoUri}`
                        : part1.photoUri,
                  }
                }
                // source={{
                //   uri: user.selectedImageObj?.path
                //     ? user.selectedImageObj.path
                //     : `${BASE_URL}static/profileImage/${user.imageName}`,
                //   // `${BASE_URL}static/profileImage/${user?.imageName}`,
                // }}
                style={styles.imageStyle}
              // resizeMode="contain"
              />
                            <Feather
                  onPress={() => {
                    Alert.alert(
                      'Image',
                      'Do you want take photo or pick from gallery',
                      [
                        {
                          text: 'Cancel',
                          onPress: () => {},
                          style: 'cancel',
                        },
                        {
                          text: 'Gallery',
                          onPress: () => {
                            ImagePicker.openPicker({
                              mediaType: 'photo',
                            }).then(async image => {
                              await _photoSelector(1, image);
                            });
                          },
                        },
                        {
                          text: 'Camera',
                          onPress: () => {
                            ImagePicker.openCamera({
                              mediaType: 'photo',
                            }).then(async image => {
                              await _photoSelector(1, image);
                            });
                          },
                        },
                      ],
                    );
                  }}
                  name="edit" size={20} color={NEW_PRIMARY_COLOR}
                  style={{ position: 'absolute', top: 5, right: 0, zIndex: 4, overflow: 'hidden', backgroundColor: '#fff' }} />
              </View>
              <View style={{ width: '35%', marginLeft: 50, position: 'relative', justifyContent: 'center' }}>
                <Text style={{ position: 'absolute', top: 5, left: 10, zIndex: 4, overflow: 'hidden', backgroundColor: '#fff' }} >Signature</Text>
  
  
                <Feather
                  onPress={() => {
                    Alert.alert(
                      'Image',
                      'Do you want take photo or pick from gallery',
                      [
                        {
                          text: 'Cancel',
                          onPress: () => { },
                          style: 'cancel',
                        },
                        {
                          text: 'Gallery',
                          onPress: () => {
                            ImagePicker.openPicker({
                              mediaType: 'photo',
                            }).then(async image => {
                              await _photoSelectorSignature(1, image);
                            });
                          },
                        },
                        {
                          text: 'Camera',
                          onPress: () => {
                            ImagePicker.openCamera({
                              mediaType: 'photo',
                            }).then(async image => {
                              await _photoSelectorSignature(1, image);
                            });
                          },
                        },
                      ],
                    );
                    // uploadSign();
                  }}
                  name="edit" size={20} color={NEW_PRIMARY_COLOR}
                  style={{ position: 'absolute', top: 5, right: 10, zIndex: 4, overflow: 'hidden', backgroundColor: '#fff' }} />
                <View style={{ borderWidth: 1, borderColor: NEW_TEXT_SECONDARY_COLOR, borderRadius: 8, width: '100%', height: 54, }}>
                  {part1.signUri == '' ? null : (
                    <Image
                      source={{
                        uri:
                          part1.sign.trim() == ''
                            ? `${BASE_URL}static/memberSignature/${part1.signUri}`
                            : part1.signUri,
                      }}
                      // style={styles.selectedIMGStyle}
                      style={{ width: '100%', height: '100%', }}
                      resizeMode="contain"
                    />
                  )}
                </View>
              </View>
  
            </View>
  
            {/* Name */}
            <View style={{ flexDirection: 'row' }}>
              <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 14, color: NEW_TEXT_DARK_COLOR }}>{user.name}</Text>
              <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 14, color: NEW_PRIMARY_COLOR, marginLeft: 10 }}>{allData?.MUID_NUMBER}</Text>
            </View>
  
            {/* Email and mobile */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <View style={{ flexDirection: 'row', flex: 2 }}>
                <Feather name='mail' color={NEW_PRIMARY_COLOR} size={14} style={{ marginTop: 4 }} />
                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 11, color: NEW_TEXT_COLOR, flex: 1, paddingRight: 6, paddingLeft: 10 }}>{allData?.EMAIL_ID}</Text>
              </View>
              <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'flex-end' }}>
                <MaterialIcons name='call' color={NEW_PRIMARY_COLOR} size={14} style={{ marginTop: 4 }} />
                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 11, color: NEW_TEXT_COLOR, flex: 1, paddingRight: 6, paddingLeft: 10 }}>{allData?.MOBILE_NUMBER}</Text>
              </View>
            </View>
  
            {/* Federations and Unit */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <View style={{ flexDirection: 'row', flex: 3.3 }}>
                <SimpleLineIcons name='globe' color={NEW_PRIMARY_COLOR} size={12} style={{ marginTop: 4 }} />
                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 11, color: NEW_TEXT_COLOR, flex: 1, paddingRight: 6, paddingLeft: 10 }}>{allData?.FEDERATION_NAME}</Text>
              </View>
              <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'flex-end' }}>
                <MaterialCommunityIcons name='unity' color={NEW_PRIMARY_COLOR} size={14} style={{ marginTop: 2, transform: [{ rotate: '-26deg' }] }} />
                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 11, color: NEW_TEXT_COLOR, flex: 1, paddingRight: 6, paddingLeft: 10 }}>{allData?.UNIT_NAME}</Text>
              </View>
            </View>
  
            {/* Group name */}
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <View style={{ flexDirection: 'row', flex: 3.3 }}>
                <FontAwesome name='group' color={NEW_PRIMARY_COLOR} size={12} style={{ marginTop: 3 }} />
                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 11, color: NEW_TEXT_COLOR, flex: 1, paddingRight: 6, paddingLeft: 10 }}>{allData?.GROUP_NAME}</Text>
              </View>
  
            </View>
  
          </View>
  
          {/* Divider */}
          <View style={{height:1.5, backgroundColor: NEW_PRIMARY_COLOR}}/>
  
          {/* Gender secion */}
  
          <View style={{ paddingHorizontal: 22, paddingVertical: 22 }}>
            <View
              style={{
                backgroundColor: '#FFF',
                minWidth: '100%',
                borderRadius: BORDER_RADIUS,
                padding: 18,
                elevation: 6,
                shadowColor: '#AAAAAA'
                // shadowColor: SHADOW_COLOR
              }}>
              <View>
                <Text style={{fontFamily: "Poppins-Medium",
                fontSize:12,
                color: NEW_TEXT_COLOR, }}>
                  Gender
                </Text>
                {/* Radio Button */}
                <View style={{ flexDirection: 'row' }}>
                  <CheckBox
                    center
                    title="Male"
                    checkedIcon="dot-circle-o"
                    uncheckedIcon="circle-o"
                    textStyle={{ fontWeight: '' }}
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
                    textStyle={{ fontWeight: '' }}
                    containerStyle={{
                      // backgroundColor: '#d9d9d9',
                      backgroundColor: '#F2F2F2',
                      borderWidth: 0,
                    }}
                    style={{ backgroundColor: 'red' }}
                    checked={selectedIndex === 'F' ? true : false}
                    onPress={() => setSelectedIndex('F')}
                  />
                </View>
              </View>
  
              <View style={{ flexDirection: 'row' }}>
  
              <View style={{ flex: 1}}>
                  <Text
                    style={{
                      marginBottom: 8,
                      fontFamily: "Poppins-Medium",
                      fontSize:12,
                      color: NEW_TEXT_COLOR,
                    }}>
                    DOB
                  </Text>
                  <TouchableOpacity
                    onPress={() => setDOB({ ...DOB, visible: true })}
                    style={[styles.dateTouchableStyle, { marginRight: 7 }]}>
                    <Text style={{ color: PRIMARY_TEXT_COLOR }}>
                      {DOB.date == null
                        ? 'select Date'
                        : moment(DOB.date).format('DD/MMM/yyy')}
                    </Text>
                    <Feather name="calendar" size={20} color="#707070" />
                  </TouchableOpacity>
                </View>
  
  
                <View style={{ flex: 1, paddingLeft: 8 }}>
                  {/* Switch */}
                  <Text
                    style={{
                      marginTop: 7,
                      marginBottom: 12,
                      fontFamily: "Poppins-Medium",
                      fontSize:12,
                      color: NEW_TEXT_COLOR,
                    }}>
                    Show Birth year
                  </Text>
                  <View style={{ alignItems: 'flex-start', justifyContent: 'center', flex: 1 }}>
                    <Switch
                      value={showBirthYear}
                      onValueChange={value => setShowBirthYear(value)}
                    />
                  </View>
                </View>
              </View>
  
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ flex: 1 , paddingVertical: 20 }}>
                  <Text
                    style={{
                      marginLeft: 7,
                      marginBottom: 8,
                      fontFamily: "Poppins-Medium",
                      fontSize:12,
                      color: NEW_TEXT_COLOR,
                    }}>
                    Marital Status
                  </Text>
                  <Dropdown
                    style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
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
                {(dropdownValue == "M") ? <View style={{ flex: 1, paddingVertical: 20 }}>
                <Text
                  style={{
                    marginLeft: 7,
                    marginBottom: 8,
                    fontFamily: "Poppins-Medium",
                    fontSize:12,
                    color: NEW_TEXT_COLOR,
                  }}>
                  Anniversary Date
                </Text>
                <TouchableOpacity
                  onPress={() => setAnni({ ...Anni, visible: true })}
                  style={[styles.dateTouchableStyle, { marginLeft: 7 }]}>
                  <Text style={{ color: PRIMARY_TEXT_COLOR }}>
                    {Anni.date == null
                      ? 'select Date'
                      : moment(Anni.date).format('DD/MMM/yyy')}
                  </Text>
                  <Feather name="calendar" size={20} color="#707070" />
                </TouchableOpacity>
              </View> : null}
              </View>
  
  
            </View>
          </View>
  
          {/* New Section */}
  
          <View style={{ paddingHorizontal: 22, paddingVertical: 22 }}>
            <View
              style={{
                backgroundColor: '#FFF',
                minWidth: '100%',
                borderRadius: BORDER_RADIUS,
                padding: 18,
                elevation: 6,
                shadowColor: '#AAAAAA'
                // shadowColor: SHADOW_COLOR
              }}>
              <Text
                style={{
                  marginTop: 7,
                  marginBottom: 12,
                  fontFamily: "Poppins-Medium",
                  fontSize:12,
                  color: NEW_TEXT_COLOR,
                }}>
                Mobile Number
              </Text>
              <TextInput
                placeholder="Enter Mobile Number"
                keyboardType="numeric"
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                value={user.mobile}
                maxLength={10}
                style={styles.textInputStyle}
                onChangeText={e => {
                  setUser({ ...user, mobile: e });
                }}
              />
  
              <View>
                <Text
                  style={{
                    marginTop: 7,
                    marginBottom: 12,
                    fontFamily: "Poppins-Medium",
                    fontSize:12,
                    color: NEW_TEXT_COLOR,
                  }}>
                  Communication Mobile Numbers
                </Text>
                <TextInput
                  placeholder="Enter Communication Mobile Number"
                  keyboardType="numeric"
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  value={commuMobNo}
                  style={styles.textInputStyle}
                  maxLength={10}
                  onBlur={() => {
                    if (commuMobNo.length == 10) {
                      let isAlreadyAvailable = false;
                      commuMobNoArray.forEach((item, index) => {
                        if (commuMobNo == item) {
                          isAlreadyAvailable = true;
                        }
                      });
  
                      if (isAlreadyAvailable == false) {
                        let updatedList = [...commuMobNoArray, commuMobNo];
                        setCommuMobNoArray(updatedList);
                        setCommuMobNo('');
                      }
                    }
                  }}
                  onChangeText={e => {
                    setCommuMobNo(e);
                  }}
                />
  
                {commuMobNoArray.length >= 1 && (
                  <View style={styles.mapViewContainer}>
                    {commuMobNoArray.map((item, index) => (
                      <View style={styles.mapView}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Medium',
                            fontSize: 12,
                            color: SECONDARY_TEXT_COLOR,
                          }}>
                          {item}
                        </Text>
                        <AntDesign
                          name="close"
                          size={18}
                          color="#000"
                          style={{ marginLeft: 8 }}
                          onPress={() => {
                            let updatedList = commuMobNoArray.filter(
                              (element, index) => {
                                return element != item;
                              },
                            );
                            setCommuMobNoArray(updatedList);
                          }}
                        />
                      </View>
                    ))}
                  </View>
                )}
              </View>
  
              <View>
                <Text
                  style={{
                    marginTop: 7,
                    marginBottom: 12,
                    fontFamily: "Poppins-Medium",
                    fontSize:12,
                    color: NEW_TEXT_COLOR,
                  }}>
                  Communication Email(s)
                </Text>
                <TextInput
                  placeholder="Enter Communication Email"
                  value={commuEmail}
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  style={styles.textInputStyle}
                  onBlur={() => {
                    if (commuEmail.length >= 5) {
                      let isAlreadyAvailable = false;
                      commuEmailArray.forEach((item, index) => {
                        if (commuEmail == item) {
                          isAlreadyAvailable = true;
                        }
                      });
  
                      if (isAlreadyAvailable == false) {
                        let updatedList = [...commuEmailArray, commuEmail];
                        setCommuEmailArray(updatedList);
                        setCommuEmail('');
                      }
                    }
                  }}
                  onChangeText={e => {
                    setCommuEmail(e);
                  }}
                />
  
                {commuEmailArray.length >= 1 && (
                  <View style={styles.mapViewContainer}>
                    {commuEmailArray.map((item, index) => (
                      <View style={styles.mapView}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Medium',
                            fontSize: 12,
                            color: SECONDARY_TEXT_COLOR,
                          }}>
                          {item}
                        </Text>
                        <AntDesign
                          name="close"
                          size={18}
                          color="#000"
                          style={{ marginLeft: 8 }}
                          onPress={() => {
                            let updatedList = commuEmailArray.filter(
                              (element, index) => {
                                return element != item;
                              },
                            );
                            setCommuEmailArray(updatedList);
                          }}
                        />
                      </View>
                    ))}
                  </View>
                )}
              </View>
  
              <View>
                <Text
                  style={{
                    marginTop: 7,
                    marginBottom: 12,
                    fontFamily: "Poppins-Medium",
                    fontSize:12,
                    color: NEW_TEXT_COLOR,
                  }}>
                  Business Email(s)
                </Text>
                <TextInput
                  placeholder="Enter Business Email"
                  value={bussEmail}
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  style={styles.textInputStyle}
                  onBlur={() => {
                    if (bussEmail.length >= 5) {
                      let isAlreadyAvailable = false;
                      bussEmailArray.forEach((item, index) => {
                        if (bussEmail == item) {
                          isAlreadyAvailable = true;
                        }
                      });
  
                      if (isAlreadyAvailable == false) {
                        let updatedList = [...bussEmailArray, bussEmail];
                        setBussEmailArray(updatedList);
                        setBussEmail('');
                      }
                    }
                  }}
                  onChangeText={e => {
                    setBussEmail(e);
                  }}
                />
  
                {bussEmailArray.length >= 1 && (
                  <View style={styles.mapViewContainer}>
                    {bussEmailArray.map((item, index) => (
                      <View style={styles.mapView}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Medium',
                            fontSize: 12,
                            color: SECONDARY_TEXT_COLOR,
                          }}>
                          {item}
                        </Text>
                        <AntDesign
                          name="close"
                          size={18}
                          color="#000"
                          style={{ marginLeft: 8 }}
                          onPress={() => {
                            let updatedList = bussEmailArray.filter(
                              (element, index) => {
                                return element != item;
                              },
                            );
                            setBussEmailArray(updatedList);
                          }}
                        />
                      </View>
                    ))}
                  </View>
                )}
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
                backgroundColor: '#FFF',
                minWidth: '100%',
                borderRadius: BORDER_RADIUS,
                padding: 18,
                elevation: 6,
                shadowColor: '#AAAAAA'
                // shadowColor: SHADOW_COLOR
              }}>
              <View>
                <Text style={styles.address1Style}>Address Line 1</Text>
                <TextInput
                  value={address.address1}
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  placeholder="Enter Address 1"
                  style={styles.textinput}
                  onChangeText={e => setAddress({ ...address, address1: e })}
                />
                <Text style={styles.address2Style}>Address Line 2</Text>
                <TextInput
                  value={address.address2}
                  placeholder="Enter Address 2"
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  style={styles.textinput}
                  onChangeText={e => setAddress({ ...address, address2: e })}
                />
              </View>
  
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 18,
                }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cityPincodeStyle}>City</Text>
                  <TextInput
                    value={address.city}
                    style={styles.textinput}
                    placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                    onChangeText={e => setAddress({ ...address, city: e })}
                    placeholder="Enter City"
                  />
                </View>
  
                <View style={{ flex: 1, paddingLeft: 7 }}>
                  <Text style={styles.cityPincodeStyle}>Pincode</Text>
                  <TextInput
                    onChangeText={e => setAddress({ ...address, pincode: e })}
                    value={address.pincode}
                    maxLength={6}
                    placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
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
                if (event.type == 'dismissed') {
                  setDOB({ visible: false, date: new Date() });
                }
                setDOB({ visible: false, date: currentDate });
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
                if (event.type == 'dismissed') {
                  setAnni({ visible: false, date: new Date() });
                }
                setAnni({ visible: false, date: currentDate });
              }}
            />
          )}
        </ScrollView>
  
        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.cancelButtonStyle}>
            <Text style={{ color: NEW_PRIMARY_COLOR, letterSpacing: 0.5, }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? _updateHandler : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{ color: '#FFF', letterSpacing: 0.5, }}>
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
  
  export default UserUpdateScreen;
  
  const styles = StyleSheet.create({
    nameStyle: {
      fontFamily: 'Poppins-Medium',
      fontSize: 14,
      color: PRIMARY_TEXT_COLOR
    },
    chooseFileView: {
      // height: 48,
      // width: '100%',
      // borderStyle: 'dashed',
      // borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: PRIMARY_COLOR,
      padding: 8,
      borderRadius: BORDER_RADIUS,
      // height: ,
    },
    crossTouchableBtnStyle: {
      height: 48,
      width: 48,
      borderRadius: 48,
      backgroundColor: '#33333370',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
      zIndex: 11,
    },
    cityPincodeStyle: {
      fontFamily: "Poppins-Medium",
      fontSize:12,
      color: NEW_TEXT_COLOR,
      marginBottom: 8,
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
      backgroundColor: '#fff'
    },
    address1Style: {
      fontFamily: "Poppins-Medium",
      fontSize:12,
      color: NEW_TEXT_COLOR,
      marginBottom: 8,
    },
    mapView: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 8,
      borderWidth: 0.7,
      borderColor: '#000',
      borderRadius: 4,
      marginRight: 8,
      marginBottom: 8,
    },
    mapViewContainer: {
      flexDirection: 'row',
      width: '100%',
      flexWrap: 'wrap',
      overflow: 'hidden',
      marginTop: 8,
    },
    partViewStyle: {
      backgroundColor: '#FAFAFA',
      padding: 20,
      borderWidth: 1,
      borderColor: '#E9E9E9',
      borderRadius: BORDER_RADIUS,
    },
    address2Style: {
      fontFamily: "Poppins-Medium",
      fontSize:12,
      color: NEW_TEXT_COLOR,
      marginBottom: 8,
      marginTop: 18,
    },
    bottomViewStyle: {
      height: 54,
      width: '100%',
      borderTopColor: '#707070',
      borderTopWidth: 1,
      paddingVertical: 7,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 22,
      backgroundColor: '#fff'
    },
    cancelButtonStyle: {
      flex: 1,
      height: 38,
      borderWidth: 1,
      borderColor: NEW_PRIMARY_COLOR,
      // borderColor: '#FF4B4B',
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 3.5,
    },
    updateButtonStyle: {
      flex: 1,
      height: 38,
      backgroundColor: NEW_PRIMARY_COLOR,
      // backgroundColor: '#FF4B4B',
      borderRadius: 8,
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
      color: PRIMARY_TEXT_COLOR
    },
    userInfoTextStyle: {
      fontSize: 11,
      fontWeight: '400',
      marginBottom: 7,
      color: '#555555',
      letterSpacing: 0.5,
    },
    textInputStyle: {
      flex: 1,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: BORDER_RADIUS,
      paddingHorizontal: 10,
      color: PRIMARY_TEXT_COLOR
    },
    selectFileButtonStyle: {
      // width: '70%',
      padding: 8,
      justifyContent: 'center',
      alignItems: 'center',
      // height: 36,
      borderRadius: BORDER_RADIUS,
      backgroundColor: PRIMARY_COLOR,
    },
    imageStyle: {
      height: 88,
      width: 88,
      borderRadius: 44,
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
  