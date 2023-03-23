import {
  Pressable,
  StyleSheet,
  Text,
  View,
  Animated,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useRef, useEffect, useState} from 'react';
import {Modal} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {Dropdown} from 'react-native-element-dropdown';
import {Easing} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
  apiUploadPdf,
} from '../../../../services/Services';
import {setDPM} from '../../../../redux/features/userDataSlice';
import moment from 'moment';
import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import {toast} from '../../../../global/GlobalFunctions';
import FullScreenLoader from '../../../../components/FullScreenLoader';
import {
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../../constants/Constants';
import {Spacer} from '../../../../components/Spacer';
import DocumentPicker from 'react-native-document-picker';
import RNUpiPayment from 'react-native-upi-payment';
import ImagePicker from 'react-native-image-crop-picker';
import {DrawerLayoutAndroidBase} from 'react-native';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import DateTimePicker from '@react-native-community/datetimepicker';

const dropdownData2 = [
  {NAME: 'NA', ID: 'N'},
  {NAME: 'Upcoming', ID: 'U'},
  {NAME: 'Active', ID: 'A'},
  {NAME: 'Expired', ID: 'E'},
  {NAME: 'Retired', ID: 'R'},
];

const AddMember = ({
  onClose,
  FED_ID,
  getFedBod,
  BOD_POSITION_ID,
  UNIT_ID,
  BOD_TYPE,
  getGroupBod,
  GROUP_ID,
}) => {
  const a = useRef(new Animated.Value(0)).current;
  const maxTry = useRef(0);

  const [loader, setLoader] = useState(false);
  const [screenLoader, setScreenLoader] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const [selectedMemberDocDetails, setSelectedMemberDocDetails] = useState({
    BIODATA_URL: '',
    PROFILE_IMAGE: '',
  });

  const [uploadedImagesName, setUploadedImagesName] = useState({
    PROFILE_IMAGE : "", BIODATA_URL: ""
  })

  const [selectedImageRawData, setSelectedImageRawData] = useState(null);
  const [selectedPdfRawData, setSelectedPdfRawData] = useState(null);

  const [dropdwonData, setDropdownData] = useState([]);

  const [bioPdfName, setBioPdfName] = useState('');

  const [dateVisible, setDateVisible] = useState({
    fromTime: false,
    toTime: false,
  });
  const dispatch = useDispatch();
  const state = useSelector(state => state.user.dpMembers);
  console.log('\n\n\n\n\n\nmy stateeeeeeeeeeeeeeeeeeeeeeeeee', state.length);
  console.log('selected member', selectedMember);
  // const state = useSelector(state => state.fedCouncil);

  const getDropdownMember = async () => {
    try {
      setLoader(true);
      let body = {
        filter: ` AND GROUP_ID=${GROUP_ID}`,
        pageIndex: 0,
        pageSize: 0,
        sortKey: 'NAME',
        sortValue: 'asc',
      };
      let res = await apiCallPost('api/member/get', body);
      console.log('\n\nhello redux apicall res', res);
      console.log('get member', res);
      console.log('get member', res);
      console.log('get member', res);
      if (res.code === 200) {
        // state.dropdownMemberData = res.data;
        // dispatch(setDPM(res.data));
        setDropdownData(res.data);
      }

      //  dispatch(setDropdownMemberData([7]));
    } catch (error) {
      console.error('get drop ', error);
    } finally {
      setLoader(false);
    }
  };

  const animateMe = toValue =>
    Animated.timing(a, {
      toValue,
      duration: 400,
      easing: Easing.ease,
      useNativeDriver: true,
    });

  const onBack = () => {
    animateMe(0).start();
    setTimeout(() => {
      onClose();
    }, 400);
  };

  useEffect(() => {
    getDropdownMember();
    animateMe(1).start();

    let startD = new Date().getFullYear();
    console.log('SSSSSSSSSSSSSSSSStartD', startD);

    setStartDate(new Date(startD + '-04-01'));
    let nextYear = startD + 1;
    console.log('nextYear', nextYear);
    setEndDate(new Date(nextYear + '-03-30'));
  }, []);

  const createHandler = async () => {
    try {
      setScreenLoader(true);

      if (selectedMember == null) {
        toast('Kindly Select Member');
        return;
      }

      setScreenLoader(true);

      createUnitBODMember();

      // BOD_TYPE == "UNIT_DIRECTOR" ? createUnitBODMember() : createFedBODMember();
    } catch (error) {
      console.error('add member error', error);
    } finally {
      setScreenLoader(false);
    }
  };

  const getSelectedMemberDetails = async ID => {
    try {
      let body = {
        filter: ` AND ID=${ID}`,
      };
      let res = await apiCallPost('api/member/get', body);
      if (res.code == 200) {
        setSelectedMemberDocDetails(res.data[0]);
      }
    } catch (error) {
      console.error('getSelectedMemberDetails', error);
    }
  };

  const createUnitBODMember = async () => {

    let body = {
      APPLIED_BY_ID: global.userID, //done
      BOD_POSITION_ID: BOD_POSITION_ID, //done
      CLIENT_ID: 1,
      END_DATE: moment(endDate).format('YYYY-MM-DD'), //done
      // FEDERATION_ID: FED_ID, //done
      GROUP_ID: GROUP_ID,
      KEY: 'FEDERATION', //done it is hard coded
      MEMBER_ID: selectedMember, //done
      START_DATE: moment(startDate).format('YYYY-MM-DD'), //done
      // UNIT_ID: UNIT_ID, //done
    };
    console.log(' add member handler unit', body);
    console.log(' add member handler unit', body);

    let res = await apiCallPost('api/groupBOD/assignBOD', body);
    console.log('res of add memebr unit', res);
    if (res.code === 200) {
      setScreenLoader(false);
      toast('Member Added Successfully');
      // getFedBod();
      console.log('before getGroupBod function ');
      getGroupBod();
      console.log('after getGroupBod function ');
      onBack();
    } else {
      toast('Something Went Wrong');
    }
  };

  const createFedBODMember = async () => {
    let body = {
      APPLIED_BY_ID: global.userID, //done
      BOD_POSITION_ID: BOD_POSITION_ID, //done
      CLIENT_ID: 1,
      END_DATE: moment(endDate).format('YYYY-MM-DD'), //done
      FEDERATION_ID: FED_ID, //done
      KEY: 'FEDERATION', //done
      MEMBER_ID: selectedMember, //done
      START_DATE: moment(startDate).format('YYYY-MM-DD'), //done
    };
    console.log(' add member handler', body);

    let res = await apiCallPost('api/federationBOD/assignBOD', body);
    console.log('res of add memebr', res);
    if (res.code === 200) {
      setScreenLoader(false);
      toast('Member Added Successfully');
      getFedBod();
      onBack();
    } else {
      toast('Something Went Wrong');
    }
  };

  console.log('start date', startDate);
  console.log('start date', endDate);

  console.log('fffff', moment(startDate).format('DD-MM-YYYY'));
  console.log('fffff', moment(endDate).format('DD-MM-YYYY'));

  // let SD = startDate.toISOString();
  // let ED = startDate.toDateString();

  // const onChange =

  const showMode = (currentMode, witchDate) => {
    DateTimePickerAndroid.open({
      // value: date,
      value: new Date(startDate),
      onChange: (event, selectedDate) => {
        const currentDate = selectedDate;

        if (event.type === 'dismissed') {
          setDateData({...dateData, fromTime: false});
          return;
        }

        witchDate == 'fromDate'
          ? setStartDate(currentDate)
          : setEndDate(currentDate);
      },
      mode: currentMode,
      is24Hour: true,
    });
  };

  const showDatepicker = witchDate => {
    showMode('date', witchDate);
  };


  const chooseBioDataPdf = async () => {
    try {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });

      setSelectedPdfRawData(res);
    }  catch (err) {
      // console.error("error while selecting pdf",error);
      if (DocumentPicker.isCancel(err)) {
        //If user canceled the document selection
        console.log('Canceled from single doc picker');
        // alert('Canceled from single doc picker');
      } else {
        toast('Not Successfully Selected Try Again');
        //For Unknown Error
        // chooseBioDataPdf();
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  }

  const bioDataHandler = async (res) => {
    console.log('bioDataHandler');

    try {
      // let permissionStatus = androidCameraPermission();

      // if (permissionStatus) {
      // let res = await DocumentPicker.pickSingle({
      //   type: [DocumentPicker.types.pdf],
      // });

      console.log('single pick', res);
      setScreenLoader(true);
      let pdfRes = await apiUploadPdf('upload/biodataUrl', res); //*****add the required static file path here*******
      if (pdfRes.code === 200) {
        toast('Bio Data Uploaded Successfully');
        console.log('pdfRes', pdfRes);
        setBioPdfName(pdfRes.name);
        setUploadedImagesName({
          ...uploadedImagesName, BIODATA_URL: pdfRes.name
        })

        let PROFILE_IMAGE = '';
        if(uploadedImagesName.PROFILE_IMAGE!= ""){
          PROFILE_IMAGE: uploadedImagesName.PROFILE_IMAGE
        }else if(selectedMemberDocDetails.PROFILE_IMAGE != null && (selectedMemberDocDetails.PROFILE_IMAGE != "" || selectedMemberDocDetails != " " ) ){
          PROFILE_IMAGE: selectedMemberDocDetails.PROFILE_IMAGE
        }

        let body={
          ACTIVE_STATUS : selectedMemberDocDetails.ACTIVE_STATUS,
          ADDRESS1: selectedMemberDocDetails.ADDRESS1,
          ADDRESS2: selectedMemberDocDetails.ADDRESS2,
          ANNIVERSARY_DATE: selectedMemberDocDetails.ANNIVERSARY_DATE,
          BIODATA_URL: pdfRes.name,
          BUSSINESS_EMAIL: selectedMemberDocDetails.BUSSINESS_EMAIL,
          CIRCULAR_COUNT: selectedMemberDocDetails.CIRCULAR_COUNT,
          CITY: selectedMemberDocDetails.CITY,
          CLIENT_ID: 1,
          CLOUD_ID: selectedMemberDocDetails.CLOUD_ID,
          COMMENT_COUNT: selectedMemberDocDetails.COMMENT_COUNT,
          COMMUNICATION_MOBILE_NUMBER: selectedMemberDocDetails.COMMUNICATION_MOBILE_NUMBER,
          DOB: selectedMemberDocDetails.DOB,
          DUE_AMOUNT: selectedMemberDocDetails.DUE_AMOUNT,
          EMAIL_ID: selectedMemberDocDetails.EMAIL_ID,
          FEDERATION_ID: selectedMemberDocDetails.FEDERATION_ID,
          FEDERATION_NAME: selectedMemberDocDetails.FEDERATION_NAME,
          FEDERATION_SHORT_NAME: selectedMemberDocDetails.FEDERATION_SHORT_NAME,
          FEE: selectedMemberDocDetails.FEE,
          GENDER: selectedMemberDocDetails.GENDER,
          GROUP_ID: selectedMemberDocDetails.GROUP_ID,
          GROUP_NAME: selectedMemberDocDetails.GROUP_NAME,
          GROUP_SHORT_NAME: selectedMemberDocDetails.GROUP_SHORT_NAME,
          ID: selectedMemberDocDetails.ID,
          INCHARGE_OF: selectedMemberDocDetails.INCHARGE_OF,
          IS_FEDERATION_OFFICER: selectedMemberDocDetails.IS_FEDERATION_OFFICER,
          IS_NCF: selectedMemberDocDetails.IS_NCF,
          IS_PASSWORD_SET: selectedMemberDocDetails.IS_PASSWORD_SET,
          LIKED_COUNT: selectedMemberDocDetails.LIKED_COUNT,
          MARITAL_STATUS: selectedMemberDocDetails.MARITAL_STATUS,
          MEETING_ATTEMPTED: selectedMemberDocDetails.MEETING_ATTEMPTED,
          MEETING_INVITED: selectedMemberDocDetails.MEETING_INVITED,
          MEMBERSHIP_DATE: selectedMemberDocDetails.MEMBERSHIP_DATE,
          MEMBERSHIP_PAID_UPTO: selectedMemberDocDetails.MEMBERSHIP_PAID_UPTO,
          MEMBER_ROLE: selectedMemberDocDetails.MEMBER_ROLE,
          MEMBER_STATUS: selectedMemberDocDetails.MEMBER_STATUS,
          MOBILE_NUMBER: selectedMemberDocDetails.MOBILE_NUMBER,
          MUID_NUMBER: selectedMemberDocDetails.MUID_NUMBER,
          NAME: selectedMemberDocDetails.NAME,
          PASSWORD: selectedMemberDocDetails.PASSWORD,
          PAYMENT_COLLETED: selectedMemberDocDetails.PAYMENT_COLLETED,
          PINCODE: selectedMemberDocDetails.PINCODE,
          POST_COUNT: selectedMemberDocDetails.POST_COUNT,
          PROFILE_IMAGE: PROFILE_IMAGE,
          ROLE_ID: selectedMemberDocDetails.ROLE_ID,
          SIGNATURE: selectedMemberDocDetails.SIGNATURE,
          STATUS: selectedMemberDocDetails.STATUS,
          UNIT_ID: selectedMemberDocDetails.UNIT_ID,
          UNIT_NAME: selectedMemberDocDetails.UNIT_NAME,
          UNIT_SHORT_NAME: selectedMemberDocDetails.UNIT_SHORT_NAME,
          W_CLOUD_ID: selectedMemberDocDetails.W_CLOUD_ID,
          YEAR: selectedMemberDocDetails.YEAR

        }
        let updataRes = await apiCallPut('api/member/update',body);

        if(updataRes.code == 200){
          toast('Successfully Bio Data PDF Uploaded ');
        }


 
        return;
      }
      // }
    } catch (err) {
      toast('Not Uploaded Successfully Try Again');
      console.error("error while Uploaded pdf",err);
      // if (DocumentPicker.isCancel(err)) {
        //If user canceled the document selection
        // console.log('Canceled from single doc picker');
        // alert('Canceled from single doc picker');
      // } else {
        //For Unknown Error
        // bioDataHandler();
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      // }
    } finally {
      setScreenLoader(false);
    }
  };

  const newPhotoSelector = async () => {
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
            width: 300,
            height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 720,
            // compressImageQuality: 0.9
            // cropping: true
          }).then(async image => {
            console.log('gallery', image);
            setSelectedImageRawData(image);
            // await profilePhotoHandler(image);
          });
        },
      },
      {
        text: 'Camera',
        onPress: () => {
          ImagePicker.openCamera({
            width: 300,
            height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 720,
            // compressImageQuality: 0.9
            // cropping: true,
          }).then(async image => {
            console.log('\n\n\n\nimage from camera', image);
            // await profilePhotoHandler(image);
          });
        },
      },
    ]);
  };

  const profilePhotoHandler = async image => {
    console.log('profilePhotoHandler');

    try {
      setScreenLoader(true);
      let photoRes = await apiUploadImagination('upload/profileImage', image); //*****add the required static file path here*******
      if (photoRes.code === 200) {
        toast('PhotoUpload Successfully');
        maxTry.current = 0;
        console.log('photoRes', photoRes);
        console.log('photoRes', photoRes);
        console.log('photoRes', photoRes);
        console.log('photoRes', photoRes);
        console.log('photoRes', photoRes);
        console.log('photoRes', photoRes);
        setUploadedImagesName({
          ...uploadedImagesName, PROFILE_IMAGE: photoRes.name
        })


        let BIODATA_URL = '';
        if(uploadedImagesName.BIODATA_URL!= ""){
          BIODATA_URL: uploadedImagesName.BIODATA_URL
        }else if(   selectedMemberDocDetails != null  &&  (selectedMemberDocDetails.BIODATA_URL != "" || selectedMemberDocDetails.BIODATA_URL != " "  )){
          BIODATA_URL: selectedMemberDocDetails.BIODATA_URL
        }

        let body={
          ACTIVE_STATUS : selectedMemberDocDetails.ACTIVE_STATUS,
          ADDRESS1: selectedMemberDocDetails.ADDRESS1,
          ADDRESS2: selectedMemberDocDetails.ADDRESS2,
          ANNIVERSARY_DATE: selectedMemberDocDetails.ANNIVERSARY_DATE,
          BIODATA_URL: BIODATA_URL,
          BUSSINESS_EMAIL: selectedMemberDocDetails.BUSSINESS_EMAIL,
          CIRCULAR_COUNT: selectedMemberDocDetails.CIRCULAR_COUNT,
          CITY: selectedMemberDocDetails.CITY,
          CLIENT_ID: 1,
          CLOUD_ID: selectedMemberDocDetails.CLOUD_ID,
          COMMENT_COUNT: selectedMemberDocDetails.COMMENT_COUNT,
          COMMUNICATION_MOBILE_NUMBER: selectedMemberDocDetails.COMMUNICATION_MOBILE_NUMBER,
          DOB: selectedMemberDocDetails.DOB,
          DUE_AMOUNT: selectedMemberDocDetails.DUE_AMOUNT,
          EMAIL_ID: selectedMemberDocDetails.EMAIL_ID,
          FEDERATION_ID: selectedMemberDocDetails.FEDERATION_ID,
          FEDERATION_NAME: selectedMemberDocDetails.FEDERATION_NAME,
          FEDERATION_SHORT_NAME: selectedMemberDocDetails.FEDERATION_SHORT_NAME,
          FEE: selectedMemberDocDetails.FEE,
          GENDER: selectedMemberDocDetails.GENDER,
          GROUP_ID: selectedMemberDocDetails.GROUP_ID,
          GROUP_NAME: selectedMemberDocDetails.GROUP_NAME,
          GROUP_SHORT_NAME: selectedMemberDocDetails.GROUP_SHORT_NAME,
          ID: selectedMemberDocDetails.ID,
          INCHARGE_OF: selectedMemberDocDetails.INCHARGE_OF,
          IS_FEDERATION_OFFICER: selectedMemberDocDetails.IS_FEDERATION_OFFICER,
          IS_NCF: selectedMemberDocDetails.IS_NCF,
          IS_PASSWORD_SET: selectedMemberDocDetails.IS_PASSWORD_SET,
          LIKED_COUNT: selectedMemberDocDetails.LIKED_COUNT,
          MARITAL_STATUS: selectedMemberDocDetails.MARITAL_STATUS,
          MEETING_ATTEMPTED: selectedMemberDocDetails.MEETING_ATTEMPTED,
          MEETING_INVITED: selectedMemberDocDetails.MEETING_INVITED,
          MEMBERSHIP_DATE: selectedMemberDocDetails.MEMBERSHIP_DATE,
          MEMBERSHIP_PAID_UPTO: selectedMemberDocDetails.MEMBERSHIP_PAID_UPTO,
          MEMBER_ROLE: selectedMemberDocDetails.MEMBER_ROLE,
          MEMBER_STATUS: selectedMemberDocDetails.MEMBER_STATUS,
          MOBILE_NUMBER: selectedMemberDocDetails.MOBILE_NUMBER,
          MUID_NUMBER: selectedMemberDocDetails.MUID_NUMBER,
          NAME: selectedMemberDocDetails.NAME,
          PASSWORD: selectedMemberDocDetails.PASSWORD,
          PAYMENT_COLLETED: selectedMemberDocDetails.PAYMENT_COLLETED,
          PINCODE: selectedMemberDocDetails.PINCODE,
          POST_COUNT: selectedMemberDocDetails.POST_COUNT,
          PROFILE_IMAGE: photoRes.name,
          ROLE_ID: selectedMemberDocDetails.ROLE_ID,
          SIGNATURE: selectedMemberDocDetails.SIGNATURE,
          STATUS: selectedMemberDocDetails.STATUS,
          UNIT_ID: selectedMemberDocDetails.UNIT_ID,
          UNIT_NAME: selectedMemberDocDetails.UNIT_NAME,
          UNIT_SHORT_NAME: selectedMemberDocDetails.UNIT_SHORT_NAME,
          W_CLOUD_ID: selectedMemberDocDetails.W_CLOUD_ID,
          YEAR: selectedMemberDocDetails.YEAR

        } 
        let uploadRes = await apiCallPut('api/member/update',body);
        toast('Successfully Profile Photo Uploaded');
        return;
      }
      // }
    } catch (err) {
      // console.error("error while selecting pdf",error);
      // if (DocumentPicker.isCancel(err)) {
      //   //If user canceled the document selection
      //   console.log('Canceled from single doc picker');
      //   // alert('Canceled from single doc picker');
      // } else {
      //For Unknown Error
      console.error('error in _photoSelector ', err);
      maxTry.current = maxTry.current + 1;

      if (maxTry.current <= 5) {
        profilePhotoHandler();
      }

      if (maxTry.current >= 6) {
        toast('Not Able to Select Image Successfully Try Again');
      }
      // alert('Not Successfully Selected Please Select It Again');//////++++++++
      // alert('Unknown Error: ' + JSON.stringify(err));
      // throw err;
      // }
    } finally {
      setScreenLoader(false);
    }
  };

  const successCallback = data => {
    console.log('successCallback called', data);
  };

  const failureCallback = data => {
    console.log('failureCallback called', data);
  };

  return (
    <Modal visible={true} onRequestClose={onBack} transparent>
      <Animated.View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333320',
          opacity: a,
          transform: [
            {
              translateX: a.interpolate({
                inputRange: [0, 1],
                outputRange: [170, 0],
              }),
            },
            {
              scale: a,
            },
          ],
        }}>
        <View
          style={{
            minHeight: deviceHeight * 0.6,
            width: deviceWidth * 0.9,
            backgroundColor: '#fff',
            elevation: 10,
            shadowColor: '#000',
            borderRadius: BORDER_RADIUS,
          }}>
          {screenLoader && <FullScreenLoader />}
          <View style={{borderBottomWidth: 0.7, borderBottomColor: '#D9D9D9'}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                height: 60,
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 10,
              }}>
              <Text>Select Member</Text>
              <Entypo name="cross" size={25} onPress={onBack} />
            </View>
          </View>

          {/* Middle Part */}
          <View style={{flex: 1, paddingHorizontal: 10, paddingVertical: 30}}>
            <Text>Member</Text>
            {loader ? (
              <ActivityIndicator color={SECONDARY_COLOR} size="small" />
            ) : (
              <Dropdown
                style={[styles.dropdown]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={dropdwonData}
                autoScroll={false}
                // containerStyle={{padding: 20}}
                renderItem={item => {
                  return (
                    <View style={{paddingHorizontal: 10, paddingBottom: 10}}>
                      <View
                        style={{
                          width: '100%',
                          backgroundColor: '#fff',
                          elevation: 7,
                          shadowColor: '#000',
                          borderRadius: BORDER_RADIUS,
                          padding: 10,
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-SemiBold',
                              fontSize: 12,
                            }}>
                            {item.NAME}
                          </Text>
                          <Text
                            style={{
                              fontFamily: 'Poppins-Regular',
                              fontSize: 9,
                            }}>
                            {item.MOBILE_NUMBER}
                          </Text>
                        </View>
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                          {item.FEDERATION_NAME}
                        </Text>
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                          {item.UNIT_NAME}
                        </Text>
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                          {item.GROUP_NAME}
                        </Text>
                      </View>
                    </View>
                  );
                }}
                search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Member"
                searchPlaceholder="Search..."
                //   value={item.ACTIVE_STATUS}
                onChange={async dropdownItem => {
                  console.log('hello', dropdownItem.ID);
                  setSelectedMember(dropdownItem.ID);
                  getSelectedMemberDetails(dropdownItem.ID);
                  // _getHashtags(item.ID);
                }}
              />
            )}

            <Spacer />

            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View style={{flex: 1, marginRight: 5}}>
                <Text>Start Date</Text>
                <Pressable
                  onPress={() => {
                    console.log('hellllllllllllo');
                    showDatepicker('fromDate');
                    // setDateVisible({startDate : true, endDate: false});
                    // console.log("date visible", dateVisible);
                  }}
                  style={{
                    borderWidth: 0.7,
                    borderColor: '#D9D9D9',
                    borderRadius: BORDER_RADIUS,
                    height: 48,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  {/* <Text>{startDate.toString()}</Text> */}
                  <Text>{moment(startDate).format('DD-MM-YYYY')}</Text>
                </Pressable>
              </View>

              <View style={{flex: 1, marginLeft: 5}}>
                <Text>End Date</Text>
                <Pressable
                  onPress={() => {
                    // console.log("Date true")
                    showDatepicker('toDate');
                    // setDateVisible({fromTime: false, endDate: true})
                  }}
                  style={{
                    borderWidth: 0.7,
                    borderColor: '#D9D9D9',
                    borderRadius: BORDER_RADIUS,
                    height: 48,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  {/* <Text>{endDate.toString()}</Text> */}
                  <Text>{moment(endDate).format('DD-MM-YYYY')}</Text>
                </Pressable>
              </View>
            </View>

            <Spacer />

            <View style={{flexDirection: 'row'}}>
              <Text>Bio Data</Text>
              {selectedMemberDocDetails.BIODATA_URL && (
                <AntDesign
                  name="checkcircleo"
                  color={'green'}
                  size={26}
                  style={{marginLeft: 8}}
                />
              )}
            </View>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={chooseBioDataPdf}
                style={{
                  borderWidth: 1,
                  borderColor: SECONDARY_COLOR,
                  padding: 10,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text
                  style={{
                    color: SECONDARY_COLOR,
                    fontFamily: 'Poppins-Regular',
                  }}>
                  Choose File
                </Text>
              </TouchableOpacity>

              {selectedPdfRawData &&selectedMember != null &&  <Feather name='upload' color={SECONDARY_COLOR} onPress={() => {bioDataHandler(selectedPdfRawData)}} size={26} style={{padding:10, borderWidth: 1, borderColor: SECONDARY_COLOR, marginLeft: 10, borderRadius: BORDER_RADIUS}} />}
            </View>

            <Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff'}}>{uploadedImagesName.BIODATA_URL != "" ? uploadedImagesName.BIODATA_URL : selectedMemberDocDetails.BIODATA_URL}</Text>

            <Spacer />

            <View style={{flexDirection: 'row'}}>
              <Text>Profile Photo</Text>
              {selectedMemberDocDetails.PROFILE_IMAGE && (
                <AntDesign
                  name="checkcircleo"
                  color={'green'}
                  size={26}
                  style={{marginLeft: 8}}
                />
              )}
            </View>
            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={newPhotoSelector}
                style={{
                  borderWidth: 1,
                  borderColor: SECONDARY_COLOR,
                  padding: 10,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text
                  style={{
                    color: SECONDARY_COLOR,
                    fontFamily: 'Poppins-Regular',
                  }}>
                  Choose File
                </Text>
              </TouchableOpacity>

              { selectedImageRawData && selectedMember != null &&  <Feather name='upload' color={SECONDARY_COLOR} onPress={() => {profilePhotoHandler(selectedImageRawData);}} size={26} style={{padding:10, borderWidth: 1, borderColor: SECONDARY_COLOR, marginLeft: 10, borderRadius: BORDER_RADIUS}} />}
            </View>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff'}}>{ uploadedImagesName.PROFILE_IMAGE != "" ?  uploadedImagesName.PROFILE_IMAGE : selectedMemberDocDetails.PROFILE_IMAGE}</Text>
          </View>

          {/* Bottom Part */}
          <View
            style={{
              height: 60,
              borderTopColor: '#D9D9D9',
              borderTopWidth: 0.7,
            }}>
            <View style={styles.btnContainer}>
              <Pressable onPress={onBack} style={styles.cancelBtnStyle}>
                <Text style={{color: PRIMARY_COLOR}}>Cancel</Text>
              </Pressable>

              {screenLoader ? (
                <View style={styles.saveBtnStyle}>
                  <ActivityIndicator size="small" color="#fff" />
                </View>
              ) : (
                <Pressable onPress={createHandler} style={styles.saveBtnStyle}>
                  <Text style={{color: '#fff'}}>Save</Text>
                </Pressable>
              )}
            </View>
          </View>

          {dateVisible.fromTime && (
            <DateTimePicker
              testID="dateTimePickerd2d3"
              value={startDate}
              mode={'time'}
              // is24Hour={true}
              onChange={(event, selectedDate) => {
                if (event.type === 'dismissed') {
                  setDateData({...dateData, fromTime: false});
                  return;
                }
                console.log(
                  '\n\n\n\nroot cause',
                  selectedDate.toLocaleString(),
                );
                // console.log(moment(selectedDate).format('h:mm A'))
                // console.log(moment(selectedDate).format('hh:mm:ss'))
                // setDateData({...dateData, fromTime: false});
                setDateVisible({fromTime: false, toTime: false});
                // setMeetData({...meetData, fromTime: selectedDate});
                setEndDate(selectedDate);
              }}
            />
          )}

          {dateVisible.toTime && (
            <DateTimePicker
              testID="dateTimePickerd2d3"
              value={endDate}
              mode={'time'}
              // is24Hour={true}
              onChange={(event, selectedDate) => {
                if (event.type === 'dismissed') {
                  setDateData({...dateData, toTime: false});
                  return;
                }
                // setDateData({...dateData, toTime: false});
                setDateVisible({fromTime: false, toTime: false});
                setStartDate(selectedDate);
              }}
            />
          )}
        </View>
      </Animated.View>
    </Modal>
  );
};

export default AddMember;

const styles = StyleSheet.create({
  saveBtnStyle: {
    flex: 1,
    backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    marginLeft: 5,
  },
  cancelBtnStyle: {
    flex: 1,
    borderWidth: 0.7,
    borderColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    marginRight: 5,
  },
  btnContainer: {
    height: 60,
    borderTopColor: '#707070',
    borderTopWidth: 1,
    paddingVertical: 7,
    flexDirection: 'row',
    paddingHorizontal: 22,
    flex: 1,
  },
  dropdown: {
    height: 48,
    borderRadius: BORDER_RADIUS,
    borderWidth: 0.7,
    borderColor: '#D9D9D9',
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
  },
  placeholderStyle: {
    fontSize: 14,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});
