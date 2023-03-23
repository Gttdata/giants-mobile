import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState, useCallback, useRef} from 'react';
import Header2 from '../../../components/Header2';
import {TouchableOpacity} from 'react-native';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../../constants/Constants';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import moment from 'moment';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
  apiUploadPdf,
} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import FullScreenLoader from '../../../components/FullScreenLoader';
import DocumentPicker from 'react-native-document-picker';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';

// import { EditMember } from '.';
import toast from '../../../global/GlobalFunctions.js';
import ImagePicker from 'react-native-image-crop-picker';
import {Switch} from 'react-native-elements';
import {ToastAndroid} from 'react-native';
const MaritalData = [
  {NAME: 'Single', ID: 'S'},
  {NAME: 'Married', ID: 'M'},
  {NAME: 'Widowed', ID: 'W'},
  {NAME: 'Divorced', ID: 'D'},
  {NAME: 'Separated', ID: 'E'},
];

const GenderData = [
  {NAME: 'Male', ID: 'M'},
  {NAME: 'Female', ID: 'F'},
  {NAME: 'Other', ID: 'O'},
];
const Spacer = () => <View style={{height: 20, backgroundColor: '#FAFAFA'}} />;
const SpacerWhite = () => <View style={{height: 10}} />;

const EditMember = ({navigation, route}) => {
  console.log('reoute', route);

  const maxTry = useRef(0);

  const [loader, setLoader] = useState(false);

  const [part1, setPart1] = useState({
    photo: '',
    photoUri:
      (route.params.item.PROFILE_IMAGE && route.params.item.PROFILE_IMAGE) ==
      ' '
        ? ''
        : route.params.item.PROFILE_IMAGE == null
        ? ''
        : route.params.item.PROFILE_IMAGE,
    sign: '',
    signUri:
      route.params.item.SIGNATURE && route.params.item.SIGNATURE == ' '
        ? ''
        : route.params.item.SIGNATURE == null
        ? ''
        : route.params.item.SIGNATURE,
    bio: '',
    bioUri:
      route.params.item.BIODATA_URL && route.params.item.BIODATA_URL == ' '
        ? ''
        : route.params.item.BIODATA_URL == null
        ? ''
        : route.params.item.BIODATA_URL,
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [part2, setPart2] = useState({
    name: route.params.item.NAME,
    mobile: route.params.item.MOBILE_NUMBER,
    password: route.params.item.PASSWORD,
    dob:
      route.params.item.DOB == null || route.params.item.DOB.trim() == ''
        ? null
        : new Date(route.params.item.MEMBERSHIP_DATE),
    anniDate: new Date(route.params.item.ANNIVERSARY_DATE),
    mdf: new Date(route.params.item.MEMBERSHIP_DATE),
    gender: route.params.item.GENDER,
    marStatus: route.params.item.MARITAL_STATUS,
    commMail: route.params.item.EMAIL_ID,
    busMail: route.params.item.BUSINESS_EMAIL,
    isNCF: false,
  });

  const [part3, setPart3] = useState({
    addline1: route.params.item.ADDRESS1,
    addline2: route.params.item.ADDRESS2,
    city: route.params.item.CITY,
    pincode: route.params.item.PINCODE,
  });

  const [part4, setPart4] = useState({
    selectedFedValue: route.params.item.FEDERATION_ID,
    selectedUnitValue: route.params.item.UNIT_ID,
    selectedGroupValue: route.params.item.GROUP_ID,
  });

  console.log('selected');

  const [date, setDate] = useState(false);
  const [anniDate, setAnniDate] = useState(false);
  const [mdf, setMfd] = useState(false);

  const [fed, setFed] = useState([]);

  const [group, setGroup] = useState([]);

  const [unit, setUnit] = useState([]);

  const [commuMobNo, setCommuMobNo] = useState('');
  const [commuMobNoArray, setCommuMobNoArray] = useState([]);

  const [commuEmail, setCommuEmail] = useState('');
  const [commuEmailArray, setCommuEmailArray] = useState([]);

  const [bussEmail, setBussEmail] = useState('');
  const [bussEmailArray, setBussEmailArray] = useState([]);

  const [editLoader, setEditLoader] = useState(false);

  useEffect(() => {
    // let ar = route.params.item.COMMUNICATION_MOBILE_NUMBER.split(',')
    // if(ar){
    //   console.log('\n\n\n\nar',ar);;
    //   setCommuMobNoArray(ar);
    // }
    
    getFed();
    getUnit(route.params.item.FEDERATION_ID);
    getGroup(route.params.item.UNIT_ID);
    return () => {};
  }, []);

  const [selectedDrpValues, setSelectedDrpValues] = useState({
    fed: route.params.item.FEDERATION_ID,
    fedName: route.params.item.FEDERATION_NAME,
    fedShortName: route.params.item.FEDERATION_SHORT_NAME,
    unit: route.params.item.UNIT_ID,
    unitName: route.params.item.UNIT_NAME,
    unitShortName: route.params.item.UNIT_SHORT_NAME,
    group: route.params.item.GROUP_ID,
    groupName: route.params.item.GROUP_NAME,
    groupShortName: route.params.item.GROUP_SHORT_NAME,
  });

  useEffect(() => {
    console.log("\n\n\n\nemail",route.params.item.EMAIL_ID);
    // let list = route.params.item.EMAIL_ID.split(',');
    // setCommuEmailArray(list);


    if (
      route.params.item.COMMUNICATION_MOBILE_NUMBER &&
      route.params.item.COMMUNICATION_MOBILE_NUMBER.length >= 1 &&
      route.params.item.COMMUNICATION_MOBILE_NUMBER.includes(',')
    ) {
      let list = route.params.item.COMMUNICATION_MOBILE_NUMBER.split(',');
      setCommuMobNoArray(list);
    } else if (
      route.params.item.COMMUNICATION_MOBILE_NUMBER &&
      route.params.item.COMMUNICATION_MOBILE_NUMBER.length == 1
    ) {
      setCommuMobNoArray([route.params.item.COMMUNICATION_MOBILE_NUMBER]);
    }










    if (
      route.params.item.EMAIL_ID &&
      route.params.item.EMAIL_ID.length >= 1 &&
      route.params.item.EMAIL_ID.includes(',')
    ) {
      let list = route.params.item.EMAIL_ID.split(',');
      setCommuEmailArray(list);
    } else if (
      route.params.item.EMAIL_ID &&
      route.params.item.EMAIL_ID.length == 1
    ) {
      setCommuEmailArray([route.params.item.EMAIL_ID]);
    }




 

    if (
      route.params.item.BUSSINESS_EMAIL &&
      route.params.item.BUSSINESS_EMAIL.length >= 1 &&
      route.params.item.BUSSINESS_EMAIL.includes(',')
    ) {
      let list = route.params.item.BUSSINESS_EMAIL.split(',');
      setBussEmailArray(list);
    } else if (
      route.params.item.BUSSINESS_EMAIL &&
      route.params.item.BUSSINESS_EMAIL != undefined &&
      route.params.item.BUSSINESS_EMAIL.length == 1
    ) {
      setBussEmailArray([route.params.item.BUSSINESS_EMAIL]);
    }
  }, []);

  const getFed = async () => {
    let res = await apiCallPost('api/federation/get', {});

    console.log('fed res', res);
    setFed(res.data);
  };

  const getUnit = async ID => {
    let res = await apiCallPost('api/unit/get', {
      filter: ` AND FEDERATION_ID IN (${ID})`,
    });

    console.log('UNIT res', res);

    setUnit(res.data);
  };

  const getGroup = async ID => {
    let res = await apiCallPost('api/group/get', {
      filter: ` AND UNIT_ID IN (${ID})`,
    });

    console.log('GROUP res', res);
    setGroup(res.data);
  };

  const _photoSelector = async (photoNumber, image) => {
    try {
      setLoader(true);
      // const result = await IMG.compress(image.path, {
      //   compressionMethod: 'auto',
      // });

      // console.log('\n\n\n\nHIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      let photoRes = await apiUploadImagination('upload/profileImage', image);
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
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

  const _photoSelectorSignature = async (photoNumber, image) => {
    try {
      setLoader(true);
      // const result = await IMG.compress(image.path, {
      //   compressionMethod: 'auto',
      // });

      // console.log('\n\n\n\nHIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      // console.log('HIIIIIIIIIIII result', result);
      let photoRes = await apiUploadImagination(
        'upload/memberSignature',
        image,
      );
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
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

  const bioDataHandler = async () => {
    console.log('bioDataHandler');

    try {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });
      console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadPdf('upload/biodataUrl', res);
      if (photoRes.code === 200) {
        console.log('photoRes', photoRes);
        setPart1({
          ...part1,
          bio: photoRes.name,
          bioUri: res.uri,
        });
        return;
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Canceled from single doc picker');
      } else {
        alert('Not Successfully Selected Please Select It Again');
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const newPhotoSelector = async number => {
    Alert.alert('Image', 'Do you want take photo or pick from gallery', [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Gallery',
        onPress: () => {
          ImagePicker.openPicker({
            // width: 300,
            // height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 960,
            // compressImageQuality: 0.9
            // cropping: true
          }).then(async image => {
            console.log('gallery', image);
            await _photoSelector(number, image);
          });
        },
      },
      {
        text: 'Camera',
        onPress: () => {
          ImagePicker.openCamera({
            // width: 300,
            // height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 960,
            // compressImageQuality: 0.9
            // cropping: true,
          }).then(async image => {
            console.log('\n\n\n\nimage from camera', image);
            await _photoSelector(number, image);
          });
        },
      },
    ]);
  };

  const editMemberHandler = async () => {
    try {
      if (part2.name == '') {
        toast('Please Enter Name');
        return;
      } else if (part2.mobile == '') {
        toast('Please Enter Mobile Number');
        return;
      } else if (part2.gender == '') {
        toast('Please Enter Gender');
        return;
      } else if (selectedDrpValues.fed == '') {
        toast('Please Select Federation');
        return;
      } else if (selectedDrpValues.unit == '') {
        toast('Please Select Unit');
        return;
      } else if (selectedDrpValues.group == '') {
        toast('Please Select Group');
        return;
      }

      setEditLoader(true);
      let body = {
        ACTIVE_STATUS: route.params.item.ACTIVE_STATUS,
        ID: route.params.item.ID,
        ADDRESS1: part3.addline1,
        ADDRESS2: part3.addline2,
        ANNIVERSARY_DATE: moment(part2.anniDate).format('YYYY-MM-DD'),
        // BUSINESS_EMAIL: part2.busMail,
        BIODATA_URL: part1.sign != '' ? part1.sign : part1.bioUri,

        BUSSINESS_EMAIL: bussEmailArray.join(),
        CIRCULAR_COUNT: route.params.item.CIRCULAR_COUNT,
        CITY: part3.city,

        CLIENT_ID: 1,
        CLOUD_ID: route.params.item.CLOUD_ID,
        COMMENT_COUNT: route.params.item.COMMENT_COUNT,
        COMMUNICATION_MOBILE_NUMBER: commuMobNoArray.join(),
        DOB: moment(part2.dob).format('YYYY-MM-DD'),
        DUE_AMOUNT: route.params.item.DUE_AMOUNT,

        // EMAIL_ID: part2.commMail,
        EMAIL_ID: commuEmailArray.join(),
        // EXPIRY_DATE: route.params.item.EXPIRY_DATE,
        FEDERATION_ID: selectedDrpValues.fed,
        FEDERATION_NAME: selectedDrpValues.fedName,
        FEDERATION_SHORT_NAME: selectedDrpValues.fedShortName,
        FEE: route.params.item.FEE,
        GENDER: part2.gender,
        GROUP_ID: selectedDrpValues.group,
        GROUP_NAME: route.params.item.GROUP_NAME,
        GROUP_SHORT_NAME: route.params.item.GROUP_SHORT_NAME,
        ID: route.params.item.ID,
        INCHARGE_OF: route.params.item.INCHARGE_OF,
        IS_NCF: part2.isNCF,
        IS_PASSWORD_SET: route.params.item.IS_PASSWORD_SET,
        LIKED_COUNT: route.params.item.LIKED_COUNT,
        MARITAL_STATUS: part2.marStatus,
        MEETING_ATTEMPTED: route.params.item.MEETING_ATTEMPTED,
        MEETING_INVITED: route.params.item.MEETING_INVITED,
        MEMBERSHIP_DATE: moment(part2.mdf).format('YYYY-MM-DD'), //
        MEMBERSHIP_PAID_UPTO: route.params.item.MEMBERSHIP_PAID_UPTO,
        MEMBER_ROLE: route.params.item.MEMBER_ROLE,
        MEMBER_STATUS: route.params.item.MEMBER_STATUS,
        MOBILE_NUMBER: part2.mobile,
        MUID_NUMBER: route.params.item.MUID_NUMBER,
        NAME: part2.name,
        PASSWORD: part2.password,
        PAYMENT_COLLETED: route.params.item.PAYMENT_COLLETED,
        PINCODE: part3.pincode,
        POST_COUNT: route.params.item.POST_COUNT,
        PROFILE_IMAGE:
          part1.photo == '' ? route.params.item.PROFILE_IMAGE : part1.photo,
        IS_FEDERATION_OFFICER: false,
        ROLE_ID: route.params.item.ROLE_ID,
        SIGNATURE: part1.sign == '' ? route.params.item.SIGNATURE : part1.sign,
        STATUS: route.params.item.STATUS,
        UNIT_ID: selectedDrpValues.unit,
        UNIT_NAME: selectedDrpValues.unitName,
        UNIT_SHORT_NAME: selectedDrpValues.unitShortName,
        WEB_MEMBER_STATUS: route.params.item.WEB_MEMBER_STATUS,
        W_CLOUD_ID: route.params.item.W_CLOUD_ID,
        YEAR: route.params.item.YEAR,
      };
      console.log('edit member body', body);
      // return;
      let res = await apiCallPut('api/member/update', body);

      console.log('\n\nedit member', res);

      if (res.code === 200) {
        console.log('a');
        // toast('HEEEEEEEEEEE');
        console.log('d');
        ToastAndroid.showWithGravityAndOffset(
          res.message,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
        navigation.goBack();
        // toast(res.message);
        console.log('b');
      } else {
        // toast(res.message);
        ToastAndroid.showWithGravityAndOffset(
          res.message,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error) {
    } finally {
      setEditLoader(false);
    }
  };

  const goBack = useCallback(async () => {
    // await navigation.navigate('CommunityMember');
    await navigation.goBack();
  }, []);

  console.log('part1 ', part1);
  return (
    <View style={{flex: 1, backgroundColor: '#FFF'}}>
      <Header2 title={'Edit Member'} onBack={goBack} />
      {loader && <FullScreenLoader />}
      <ScrollView
        style={{
          // backgroundColor: '#FFF',
          flex: 1,
        }}
        contentContainerStyle={{padding: 10}}>
        {/* Part 1 */}
        <View style={styles.partViewStyle}>
          <View
            style={{
              backgroundColor: '#FAFAFA',
              width: '100%',
              height: part1.photoUri == '' ? null : deviceHeight * 0.45,
            }}>
            <Text style={styles.nameStyle}>Photo</Text>
            <TouchableOpacity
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
                          // width: 300,
                          // height: 400,
                          mediaType: 'photo',
                          // compressImageMaxHeight: 1280,
                          // compressImageMaxWidth: 960,
                          // compressImageQuality: 0.9
                          // cropping: true
                        }).then(async image => {
                          console.log('gallery', image);
                          // uploadImage(1,image);
                          await _photoSelector(1, image);
                        });
                      },
                    },
                    {
                      text: 'Camera',
                      onPress: () => {
                        ImagePicker.openCamera({
                          // width: 300,
                          // height: 400,
                          mediaType: 'photo',
                          // compressImageMaxHeight: 1280,
                          // compressImageMaxWidth: 960,
                          // compressImageQuality: 0.9
                          // cropping: true,
                        }).then(async image => {
                          console.log('\n\n\n\nimage from camera', image);
                          // uploadImage(1);
                          await _photoSelector(1, image);
                        });
                      },
                    },
                  ],
                );
              }}
              style={styles.chooseFileView}>
              <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_TEXT_COLOR}}>Choose File</Text>
            </TouchableOpacity>

            {part1.photoUri != '' && (
              <TouchableOpacity
                onPress={() => setPart1({...part1, photoUri: '', photo: ''})}
                style={[
                  styles.crossTouchableBtnStyle,
                  {alignSelf: 'flex-end'},
                ]}>
                <Entypo name="cross" size={34} color="#FFF" style={{}} />
              </TouchableOpacity>
            )}

            {part1.photoUri == '' ? null : (
              <Image
                source={{
                  uri:
                    part1.photo.trim() == ''
                      ? `${BASE_URL}static/profileImage/${part1.photoUri}`
                      : part1.photoUri,
                }}
                // style={styles.selectedIMGStyle}
                style={{width: '100%', height: '100%', marginTop: -42}}
                resizeMode="contain"
              />
            )}
          </View>

          <Spacer />

          <View
            style={{
              backgroundColor: '#FAFAFA',
              width: '100%',
              height: part1.signUri == '' ? null : deviceHeight * 0.4,
              overflow: 'hidden',
            }}>
            <Text style={styles.nameStyle}>Signature</Text>
            <TouchableOpacity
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
                          // width: 300,
                          // height: 400,
                          mediaType: 'photo',
                          // compressImageMaxHeight: 1280,
                          // compressImageMaxWidth: 960,
                          // compressImageQuality: 0.9
                          // cropping: true
                        }).then(async image => {
                          console.log('gallery', image);
                          // uploadImage(1,image);
                          await _photoSelectorSignature(1, image);
                        });
                      },
                    },
                    {
                      text: 'Camera',
                      onPress: () => {
                        ImagePicker.openCamera({
                          // width: 300,
                          // height: 400,
                          mediaType: 'photo',
                          // compressImageMaxHeight: 1280,
                          // compressImageMaxWidth: 960,
                          // compressImageQuality: 0.9
                          // cropping: true,
                        }).then(async image => {
                          console.log('\n\n\n\nimage from camera', image);
                          // uploadImage(1);
                          await _photoSelectorSignature(1, image);
                        });
                      },
                    },
                  ],
                );
                // uploadSign();
              }}
              style={styles.chooseFileView}>
              <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_TEXT_COLOR}}>Choose File</Text>
            </TouchableOpacity>

            {part1.signUri != '' && (
              <TouchableOpacity
                onPress={() => setPart1({...part1, signUri: '', sign: ''})}
                style={[
                  styles.crossTouchableBtnStyle,
                  {alignSelf: 'flex-end'},
                ]}>
                <Entypo name="cross" size={34} color="#FFF" style={{}} />
              </TouchableOpacity>
            )}

            {part1.signUri == '' ? null : (
              <Image
                source={{
                  uri:
                    part1.sign.trim() == ''
                      ? `${BASE_URL}static/memberSignature/${part1.signUri}`
                      : part1.signUri,
                }}
                // style={styles.selectedIMGStyle}
                style={{width: '100%', height: '100%', marginTop: -42}}
                resizeMode="contain"
              />
            )}
          </View>

          <Spacer />

          <View style={{flexDirection: 'row'}}>
            <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_TEXT_COLOR}}>Bio Data (pdf)</Text>
            {part1.bio != '' ||
              (part1.bioUri != '' && (
                <AntDesign
                  name="delete"
                  color="red"
                  size={20}
                  style={{marginLeft: 26}}
                  onPress={() => {
                    setPart1({...part1, bio: '', bioUri: ''});
                  }}
                />
              ))}
          </View>
          <View style={{flexDirection: 'row'}}>
            <TouchableOpacity
              onPress={bioDataHandler}
              style={{
                padding: 10,
                backgroundColor: SECONDARY_COLOR,
                borderRadius: BORDER_RADIUS,
              }}>
              <Text style={{fontFamily: 'Poppins-Regular', color: '#fff',}}>
                Choose File
              </Text>
            </TouchableOpacity>
          </View>
          {part1.bioUri != '' && (
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                color: SECONDARY_TEXT_COLOR,
                marginTop: 8,
              }}>
              {part1.bio != '' ? part1.bio : part1.bioUri}
            </Text>
          )}
        </View>

        <SpacerWhite />

        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Name</Text>
          <TextInput
            placeholder="Enter Name"
            value={part2.name}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={styles.textInputStyle}
            onChangeText={e => {
              setPart2({...part2, name: e});
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Mobile Number</Text>
          <TextInput
            placeholder="Enter Mobile Number"
            keyboardType="numeric"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            value={part2.mobile}
            maxLength={10}
            style={styles.textInputStyle}
            onChangeText={e => {
              setPart2({...part2, mobile: e});
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Communication Mobile Numbers</Text>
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
                    style={{marginLeft: 8}}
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

          <Spacer />

          <Text style={styles.nameStyle}>Password</Text>
          <TextInput
            placeholder="Enter Password"
            value={part2.password}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={styles.textInputStyle}
            onChangeText={e => {
              setPart2({...part2, password: e});
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Date Of Birth</Text>
          <TouchableOpacity
            onPress={() => {
              setDate(true);
            }}
            style={{
              height: 48,
              backgroundColor: '#fff',
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingHorizontal: 10,
            }}>
            <Text style={{color: '#BFBFBF'}}>
              {moment(part2.dob).format('YYYY/MMM/DD')}
            </Text>
          </TouchableOpacity>

          <Spacer />

          <Text style={styles.nameStyle}>Gender</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={GenderData}
            // search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Event Type"
            searchPlaceholder="Search..."
            value={part2.gender}
            onChange={item => {
              console.log('item', item);
              console.log('hello', item.ID);
              // setEventData({...eventData, selectedEventsValue: item.ID});
              setPart2({...part2, gender: item.ID});
            }}
          />

          <Spacer />

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>Marital Status</Text>
              <Dropdown
                style={[styles.dropdown, {flex: 1}]}
                placeholderStyle={[styles.placeholderStyle, {fontSize: 12}]}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={MaritalData}
                // search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Event Type"
                searchPlaceholder="Search..."
                value={MaritalData}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello', item.ID);
                  // setEventData({...eventData, selectedEventsValue: item.ID});
                  setPart2({...part2, marStatus: item.ID});
                }}
              />
            </View>

            {part2.marStatus == 'M' && (
              <View style={{flex: 1, marginLeft: 5}}>
                <Text style={styles.nameStyle}>Anniversary Date</Text>
                <TouchableOpacity
                  onPress={() => {
                    setDate(true);
                  }}
                  style={{
                    height: 48,
                    backgroundColor: '#fff',
                    borderColor: '#D9D9D9',
                    borderRadius: BORDER_RADIUS,
                    borderWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    paddingHorizontal: 10,
                  }}>
                  <Text style={{color: '#BFBFBF', fontSize: 12}}>
                    {part2.anniDate == null
                      ? 'Select Anniversary Date'
                      : moment(part2.anniDate).format('YYYY/MMM/DD')}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <Spacer />

          <Text style={styles.nameStyle}>Communication Email</Text>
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
                    style={{marginLeft: 8}}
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

          <Spacer />

          <Text style={styles.nameStyle}>Business Email</Text>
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
                    style={{marginLeft: 8}}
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

          <Spacer />

          <Text style={styles.nameStyle}>Membership date from</Text>
          <TouchableOpacity
            onPress={() => {
              setMfd(true);
            }}
            style={{
              height: 48,
              backgroundColor: '#fff',
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingHorizontal: 10,
            }}>
            <Text style={{color: '#BFBFBF'}}>
              {moment(part2.mdf).format('YYYY/MMM/DD')}
            </Text>
          </TouchableOpacity>

          <Spacer />

          {/* Switch */}
          <View style={{alignSelf: 'flex-start'}}>
            <Text style={styles.textLableStyle}>Is NCF</Text>
            <Switch
              value={part2.isNCF}
              onValueChange={value => setPart2({...part2, isNCF: value})}
            />
          </View>
        </View>

        {/* <SpacerWhite /> */}

        <SpacerWhite />

        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Address Line 1</Text>
          <TextInput
            placeholder="Enter Address Line 1"
            value={part3.addline1}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={styles.textInputStyle}
            onChangeText={e => {
              setPart3({...part3, addline1: e});
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Address Line 2</Text>
          <TextInput
            placeholder="Enter Address Line 2"
            value={part3.addline2}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={styles.textInputStyle}
            onChangeText={e => {
              setPart3({...part3, addline2: e});
            }}
          />

          <Spacer />

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>City</Text>
              <TextInput
                placeholder="Enter City"
                value={part3.city}
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                style={styles.textInputStyle}
                onChangeText={e => {
                  setPart3({...part3, city: e});
                }}
              />
            </View>

            <View style={{flex: 1, marginLeft: 5}}>
              <Text style={styles.nameStyle}>Pincode</Text>
              <TextInput
                placeholder="Enter Pincode"
                value={part3.pincode}
                keyboardType='numeric'
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                style={[styles.textInputStyle]}
                onChangeText={e => {
                  setPart3({...part3, pincode: e});
                }}
              />
            </View>
          </View>
        </View>

        <SpacerWhite />

        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Federation</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={fed}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Federation"
            searchPlaceholder="Search..."
            value={selectedDrpValues.fed}
            onChange={item => {
              // setValue(item.value);
              console.log('hello', item);
              console.log('hello', item.ID);
              console.log('hello', item.NAME);
              console.log('hello', item.SHORT_NAME);
              setSelectedDrpValues({
                ...selectedDrpValues,
                fed: item.ID,
                fedName: item.NAME,
                fedShortName: item.FEDERATION_SHORT_NAME,
              });
              getUnit(item.ID);
              // setEventData({...eventData, selectedEventsValue: item.ID});
              // _getHashtags(item.ID);
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Unit</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={unit}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Unit"
            searchPlaceholder="Search..."
            value={selectedDrpValues.unit}
            onChange={item => {
              // setValue(item.value);
              console.log('\n\n\n\nhello unit', item);
              console.log('hello unit', item.ID);
              console.log('hello unit', item.NAME);
              console.log('hello unit', item.SHORT_NAME);
              console.log('\n\n\n\n');
              setSelectedDrpValues({
                ...selectedDrpValues,
                unit: item.ID,
                unitName: item.NAME,
                unitShortName: item.UNIT_SHORT_NAME,
              });
              getGroup(item.ID);
            }}
          />
          <Spacer />
          <Text style={styles.nameStyle}>Group</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={group}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Group"
            searchPlaceholder="Search..."
            value={selectedDrpValues.group}
            onChange={item => {
              console.log('\n\n\n\nhello unit', item);
              console.log('hello unit', item.ID);
              console.log('hello unit', item.NAME);
              console.log('hello unit', item.SHORT_NAME);
              console.log('\n\n\n\n');
              setSelectedDrpValues({
                ...selectedDrpValues,
                group: item.ID,
                groupName: item.NAME,
                groupShortName: item.SHORT_NAME,
              });
            }}
          />
        </View>
      </ScrollView>

      <View style={styles.bottomViewStyle}>
        {/* <ActivityIndicator size="small" color="#0000ff" /> */}
        <TouchableOpacity onPress={goBack} style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={editLoader ? () => {} : () => editMemberHandler()}
          style={styles.updateButtonStyle}>
          {editLoader ? (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          ) : (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Edit & Close
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {date && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.dob}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setDate(false);
            setPart2({...part2, dob: selectedDate});
          }}
        />
      )}

      {anniDate && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.dob}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setAnniDate(false);
            setPart2({...part2, anniDate: selectedDate});
          }}
        />
      )}

      {mdf && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.dob}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setMfd(false);
              return;
            }
            setMfd(false);
            setPart2({...part2, mdf: selectedDate});
          }}
        />
      )}
    </View>
  );
};

export default EditMember;

const styles = StyleSheet.create({
  nameStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR
  },
  chooseFileView: {
    height: 48,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIMGStyle: {
    height: deviceHeight * 0.25,
    width: deviceWidth * 0.9,
    borderRadius: BORDER_RADIUS,
    marginTop: -47,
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
  textInputStyle: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    color: PRIMARY_TEXT_COLOR
  },
  dropdown: {
    height: 48,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: BORDER_RADIUS,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#BFBFBF',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    color: PRIMARY_TEXT_COLOR
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
    color: PRIMARY_TEXT_COLOR
  },
});
