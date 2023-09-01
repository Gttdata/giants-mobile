import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Header2 from '../../components/Header2';
import {actions, RichEditor, RichToolbar} from 'react-native-pell-rich-editor';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  storagemmkv,
} from '../../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import {Spacer} from '../../components/Spacer';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
  apiUploadPdf,
  apiUploadPdfAndImage,
} from '../../services/Services';
import Editor from './Editor';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import WebView from 'react-native-webview';
import Preview from './Preview';
import {CheckBox} from 'react-native-elements';
import {Image} from 'react-native';
import {Modal} from 'react-native';
import {toast} from '../../global/GlobalFunctions';
import ImagePicker from 'react-native-image-crop-picker';
import AddCircularType from './AddCircularType';
import DocumentPicker from 'react-native-document-picker';
import FullScreenLoader from '../../components/FullScreenLoader';
import PreviewForCreateCircularPage from './PreviewForCreateCircularPage';
// import { KeyboardAvoidingView } from 'react-native';
// import HTMLView from "react-native-htmlview";

const CreateCircular = ({scaleX, navigation, _getCirculars, onClose}) => {
  const maxTry = useRef(0);
  const [formData, setFormData] = useState({
    dateVisible: false,
    date: new Date(),
    circularTypeData: [],
    selectedCircularValue: '',
    subject: '',
    pdf1: ' ',
    pdf2: ' ',
  });
  const [image, setImage] = useState(null);
  const [date, setDate] = useState(new Date());

  const leftIDRef = useRef(null);

  const [circularListLoader, setCircularListLoader] = useState(false);
  const [signListLoader, setSignListLoader] = useState(false);

  const [topLeftLetterHeadID, setTopLeftLetterHeadID] = useState(null);

  const [loader, setLoader] = useState(false);
  const [addCircularTypeModal, setAddCircularTypeModal] = useState(false);
  const [signDropData, setSignDropData] = useState([]);
  const [signingAuthority, setSigningAuthority] = useState({
    auth1: true,
    auth2: false,
    auth3: false,
  });

  const [selectedDropdownValue, setSelectedDropdownValue] = useState({
    signAuth1: null,
    signAuth2: null,
    signAuth3: null,
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [description, setDescription] = useState('');
  const [editorModal, setEditorModal] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const [uploadStatusPre, setUploadStatusPre] = useState('');

  const [user, setUser] = useState({
    SIGNATURE: '',
    NAME: '',
    MOBILE_NUMBER: '',
  });
  useEffect(() => {
    setTimeout(() => {
      scaleX.value = 1;
    }, 320);
    getUser();
    _getCircularType();
    _getSignDropData();
    setSelectedDropdownValue({
      ...selectedDropdownValue,
      signAuth1: global.userID,
    });
  }, []);

  const getUser = async () => {
    let res = await apiCallPost('api/member/get', {
      filter: ' AND ID=' + global.userID,
    });

    if (res.code === 200) {
      leftIDRef.current = res.data[0].ID;
      setUser(res.data[0]);
    }
  };
  const onBack = () => {
    navigation.goBack();
  };

  const _getSignDropData = async () => {
    setCircularListLoader(true);
    try {
      let res = await apiCallPost('api/member/get', {
        filter: ' AND STATUS=1',
        sortKey: 'NAME',
        sortValue: 'asc',
      });

      if (res.code === 200) {
        setSignDropData(res.data);
      }
    } catch (error) {
      console.warn('_getSignDropData method error', error);
    } finally {
      setCircularListLoader(false);
    }
  };

  const _getCircularType = async () => {
    setCircularListLoader(true);
    try {
      let body = {
        filter: ' AND STATUS=1',
        sortKey: 'NAME',
        sortValue: 'asc',
      };

      let res = await apiCallPost('api/circularType/get', body);
      if (res.code === 200) {
        setFormData({...formData, circularTypeData: res.data});
      }
    } catch (error) {
      console.warn(('get circular error', error));
    } finally {
      setCircularListLoader(false);
    }
  };

  const saveAsDraft = async () => {
    if (formData.selectedCircularValue == '') {
      toast('Please Select Circular Type');
      return;
    } else if (formData.subject == '') {
      toast('Please Enter Subject');
      return;
    } else if (description == '') {
      toast('Please Enter Discription');
      return;
    } else if (selectedDropdownValue.signAuth1 == null) {
      toast('Please Signing Authority 1');
      return;
    }
    // else if (selectedDropdownValue.signAuth2 == null) {
    //   toast('Please Signing Authority 2');
    //   return;
    // } else if (selectedDropdownValue.signAuth3 == null) {
    //   toast('Please Signing Authority 3');
    //   return;
    // }

    let a = moment(formData.date).format('YYYY-MM-DD');
    let uploadStatus = '';
    if (global.userID == selectedDropdownValue.signAuth1) {
      uploadStatus = 'S1';
    } else if (global.userID == selectedDropdownValue.signAuth2) {
      uploadStatus = 'S2';
    } else if (global.userID == selectedDropdownValue.signAuth3) {
      uploadStatus = 'S3';
    }

    let letterHead = '';
    let letterHeadID = 1;
    if (signingAuthority.auth1 == true) {
      letterHead = 'SIGNING_AUTHORITY1';
      letterHeadID = selectedDropdownValue.signAuth1;
    } else if (signingAuthority.auth2 == true) {
      letterHead = 'SIGNING_AUTHORITY2';
      letterHeadID = selectedDropdownValue.signAuth2;
    } else if (signingAuthority.auth3 == true) {
      letterHead = 'SIGNING_AUTHORITY3';
      letterHeadID = selectedDropdownValue.signAuth3;
    }

    let imageName = '';

    try {
      if (image != '' && image != null ) {
        let imgRes = await imageUpload(image);
        if(imgRes){
          imageName = imgRes;
        }else{
          return
        }
      }
    } catch (error) {
      console.warn('image upload error in publish handler',error);
    }

    let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
    let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
    let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

    // if(signingAuthority.auth1 == true && )
    setShowUpdateBtn(false);


    try {
      let body = {
        APPROVAL_DATETIME: moment(formData.date).format('YYYY-MM-DD'),
        APPROVER_ID: global.userID,
        ATTACHED_PDF1: formData.pdf1,
        ATTACHED_PDF2: formData.pdf2,
        ATTACHED_PDF3: imageName != "" ? imageName : ' ',
        ATTACHMENT: '',
        CIRCULAR_TYPE_ID: formData.selectedCircularValue,
        CLIENT_ID: 1,
        CREATER_ID: global.userID,
        DATE: moment(formData.date).format('YYYY-MM-DD'),
        DESCRIPTION: description,
        LETTER_HEAD: letterHead,
        LETTER_HEAD_ID: letterHeadID,
        PDF1: '',
        REMARK: '',
        SIGNING_AUTHORITY1: selectedDropdownValue.signAuth1,
        SIGNING_AUTHORITY2: selectedDropdownValue.signAuth2,
        SIGNING_AUTHORITY2_REMARK: '', //new
        SIGNING_AUTHORITY2_STATUS: 'NA', //new
        SIGNING_AUTHORITY3: selectedDropdownValue.signAuth3,
        SIGNING_AUTHORITY3_REMARK: '', //new
        SIGNING_AUTHORITY3_STATUS: 'NA', //new
        STATUS: 'D', //'D' for Draft
        SUBJECT: formData.subject,
        SUBMITTED_TO_SIGNING_AUTHORITY2: false, //new   make is true when submitted to sigining authority2 clicked
        SUBMITTED_TO_SIGNING_AUTHORITY3: false, //new
        UPLOAD_STATUS: uploadStatus,

        GROUP_ID_TO_SHOW: GROUP_ID,
        FEDERATION_ID_TO_SHOW: FEDERATION_ID,
        UNIT_ID_TO_SHOW: UNIT_ID,
      };

      // return;

      let res = await apiCallPost('api/circular/createCircular', body);
      if (res.code === 200) {
        _getCirculars();
        toast('Circulars Saved As Draft Successfully');
        onClose();
      } else {
        toast('Something Went Wrong');
      }
    } catch (error) {
      console.warn('saveAsDraft method error', error);
    } finally {
      setShowUpdateBtn(true);
    }
  };

  const _photoSelector = async image => {
    try {
      setLoader(true);
      let photoRes = await apiUploadImagination('upload/signature', image, "C");
      if (photoRes.code === 200) {

        let res = await apiCallPut('api/member/update', {
          ID: global.userID,
          // SIGNATURE: "SI214029.png",
          SIGNATURE: photoRes.name,
          NAME: user.NAME,
          MOBILE_NUMBER: user.MOBILE_NUMBER,
          GENDER: user.GENDER,
          FEDERATION_ID: user.FEDERATION_ID,
          UNIT_ID: user.UNIT_ID,
          GROUP_ID: user.GROUP_ID,
          MEMBERSHIP_DATE: user.MEMBERSHIP_DATE ? user.MEMBERSHIP_DATE : null,
        });

        if (res.code == 200) {
          getUser();
        }
        return;
      }
    } catch (err) {
      console.warn('errorrrrr', err);
      alert('Not Successfully Selected Please Select It Again');
      throw err;
    } finally {
      setLoader(false);
    }
  };

  const newPhotoSelector = async type => {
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
            // cropping: true
          }).then(async image => {
            if (type == 'image') {
              setImage(image);
            } else {
              await _photoSelector(image);
            }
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
            // cropping: true,
          }).then(async image => {
            if (type == 'image') {
              setImage(image);
            } else {
              await _photoSelector(image);
            }
          });
        },
      },
    ]);
  };

  const uploadSignature = async () => {
    newPhotoSelector();
  };

  const submitToSigningAuthority2 = async () => {
    // console.log('submitToSigningAuthority2');

    if (formData.selectedCircularValue == '') {
      toast('Please Select Circular Type');
      return;
    } else if (formData.subject == '') {
      toast('Please Enter Subject');
      return;
    } else if (description == '') {
      toast('Please Enter Discription');
      return;
    } else if (selectedDropdownValue.signAuth1 == null) {
      toast('Please Signing Authority 1');
      return;
    } else if (selectedDropdownValue.signAuth2 == null) {
      toast('Please Signing Authority 2');
      return;
    }
    // else if (selectedDropdownValue.signAuth3 == null) {
    //   toast('Please Signing Authority 3');
    //   return;
    // }

    let a = moment(formData.date).format('YYYY-MM-DD');
    console.log('daatate', a);
    let uploadStatus = '';
    if (global.userID == selectedDropdownValue.signAuth1) {
      uploadStatus = 'S1';
    } else if (global.userID == selectedDropdownValue.signAuth2) {
      uploadStatus = 'S2';
    } else if (global.userID == selectedDropdownValue.signAuth3) {
      uploadStatus = 'S3';
    }

    let letterHead = '';
    let letterHeadID = 1;
    if (signingAuthority.auth1 == true) {
      letterHead = 'SIGNING_AUTHORITY1';
      letterHeadID = selectedDropdownValue.signAuth1;
    } else if (signingAuthority.auth2 == true) {
      letterHead = 'SIGNING_AUTHORITY2';
      letterHeadID = selectedDropdownValue.signAuth2;
    } else if (signingAuthority.auth3 == true) {
      letterHead = 'SIGNING_AUTHORITY3';
      letterHeadID = selectedDropdownValue.signAuth3;
    }

    let imageName = '';

    try {
      if (image != null) {
        let imgRes = await imageUpload(image);
        if(imgRes){
          imageName = imgRes;
        }else{
          return
        }
      }
    } catch (error) {
      console.warn('image upload error in publish handler',error);
    }
    let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
    let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
    let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

    // if(signingAuthority.auth1 == true && )
    setShowUpdateBtn(false);
    try {
      let body = {
        APPROVAL_DATETIME: moment(formData.date).format('YYYY-MM-DD'),
        APPROVER_ID: global.userID,
        ATTACHMENT: '',
        ATTACHED_PDF1: formData.pdf1,
        ATTACHED_PDF2: formData.pdf2,
        ATTACHED_PDF3: imageName != "" ? imageName : ' ' ,
        CIRCULAR_TYPE_ID: formData.selectedCircularValue,
        CLIENT_ID: 1,
        CREATER_ID: global.userID,
        DATE: moment(formData.date).format('YYYY-MM-DD'),
        DESCRIPTION: description,
        LETTER_HEAD: letterHead,
        LETTER_HEAD_ID: letterHeadID,
        PDF1: '',
        REMARK: '',
        SIGNING_AUTHORITY1: selectedDropdownValue.signAuth1,
        SIGNING_AUTHORITY2: selectedDropdownValue.signAuth2,
        SIGNING_AUTHORITY2_REMARK: '', //new
        SIGNING_AUTHORITY2_STATUS: 'NA', //new
        // SIGNING_AUTHORITY3: selectedDropdownValue.signAuth3,
        SIGNING_AUTHORITY3_REMARK: '', //new
        SIGNING_AUTHORITY3_STATUS: 'NA', //new
        STATUS: 'D', //'D' for Draft
        SUBJECT: formData.subject,
        SUBMITTED_TO_SIGNING_AUTHORITY2: true, //new   make is true when submitted to sigining authority2 clicked
        SUBMITTED_TO_SIGNING_AUTHORITY3: false, //new
        UPLOAD_STATUS: uploadStatus,

        GROUP_ID_TO_SHOW: GROUP_ID,
        FEDERATION_ID_TO_SHOW: FEDERATION_ID,
        UNIT_ID_TO_SHOW: UNIT_ID,
      };

      if (selectedDropdownValue.signAuth3) {
        body['SIGNING_AUTHORITY3'] = selectedDropdownValue.signAuth3;
      }

      console.log(
        ' \n\n\n\n\n\n\n     submitToSigningAuthority2 form data',
        body,
      );
      console.log('subbbbbb');
      // return;

      let res = await apiCallPost('api/circular/createCircular', body);
      console.log('submitToSigningAuthority2 circular res', res);
      if (res.code === 200) {
        _getCirculars();
        toast(' Submitted To SigningAuthority 2 Successfully');
        onClose();
      } else {
        toast('Something Went Wrong');
      }
    } catch (error) {
      console.warn('submitToSigningAuthority2 method error', error);
    } finally {
      setShowUpdateBtn(true);
    }
  };

  const imageUpload = async image => {
    try {
      setLoader(true);

      console.log('imageUpload result called');
      console.log('data',image);
      let photoRes = await apiUploadPdfAndImage('upload/circularPdf', image, "C");
      console.log('photoRes', photoRes);
      console.log('execution comming here ?');
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
        return photoRes.name;
      } else {
        // return null;
        throw 'Custom error throw';
      }
    } catch (err) {
      console.warn('error in imageUpload ', err);
      maxTry.current = maxTry.current + 1;

      if (maxTry.current <= 3) {
        imageUpload(image);
      }

      if (maxTry.current >= 4) {
        toast('Not Able to Select Image Successfully Try Again');
      }
    } finally {
      setLoader(false);
    }
  };

  const publishHandler = async () => {
    console.log('Publish Handler');

    if (formData.selectedCircularValue == '') {
      toast('Please Select Circular Type');
      return;
    } else if (formData.subject == '') {
      toast('Please Enter Subject');
      return;
    } else if (description == '') {
      toast('Please Enter Discription');
      return;
    } else if (selectedDropdownValue.signAuth1 == null) {
      toast('Please Signing Authority 1');
      return;
    }
    // else if (selectedDropdownValue.signAuth2 == null) {
    //   toast('Please Signing Authority 2');
    //   return;
    // } else if (selectedDropdownValue.signAuth3 == null) {
    //   toast('Please Signing Authority 3');
    //   return;
    // }
    let imageName = '';

    try {
      if (image != null && image != null) {
        let imgRes = await imageUpload(image);
        if(imgRes){
          imageName = imgRes;
        }else{
          return
        }
      }
    } catch (error) {
      console.warn('image upload error in publish handler',error);
    }


    let a = moment(formData.date).format('YYYY-MM-DD');
    console.log('daatate', a);
    let uploadStatus = '';
    if (global.userID == selectedDropdownValue.signAuth1) {
      uploadStatus = 'S1';
    } else if (global.userID == selectedDropdownValue.signAuth2) {
      uploadStatus = 'S2';
    } else if (global.userID == selectedDropdownValue.signAuth3) {
      uploadStatus = 'S3';
    }

    let letterHead = '';
    let letterHeadID = 1;
    if (signingAuthority.auth1 == true) {
      letterHead = 'SIGNING_AUTHORITY1';
      letterHeadID = selectedDropdownValue.signAuth1;
    } else if (signingAuthority.auth2 == true) {
      letterHead = 'SIGNING_AUTHORITY2';
      letterHeadID = selectedDropdownValue.signAuth2;
    } else if (signingAuthority.auth3 == true) {
      letterHead = 'SIGNING_AUTHORITY3';
      letterHeadID = selectedDropdownValue.signAuth3;
    }

    let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
    let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
    let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

    // if(signingAuthority.auth1 == true && )
    setShowUpdateBtn(false);
    try {
      let body = {
        APPROVAL_DATETIME: moment(formData.date).format('YYYY-MM-DD'),
        APPROVER_ID: global.userID,
        ATTACHED_PDF1: formData.pdf1,
        ATTACHED_PDF2: formData.pdf2,
        ATTACHED_PDF3: imageName != "" ? imageName : ' ' ,
        ATTACHMENT: '',
        CIRCULAR_TYPE_ID: formData.selectedCircularValue,
        CLIENT_ID: 1,
        CREATER_ID: global.userID,
        DATE: moment(formData.date).format('YYYY-MM-DD'),
        DESCRIPTION: description,
        LETTER_HEAD: letterHead,
        LETTER_HEAD_ID: letterHeadID,
        PDF1: '',
        REMARK: '',
        SIGNING_AUTHORITY1: selectedDropdownValue.signAuth1,
        SIGNING_AUTHORITY2: selectedDropdownValue.signAuth2,
        SIGNING_AUTHORITY2_REMARK: '', //new
        SIGNING_AUTHORITY2_STATUS: 'NA', //new
        SIGNING_AUTHORITY3: selectedDropdownValue.signAuth3,
        SIGNING_AUTHORITY3_REMARK: '', //new
        SIGNING_AUTHORITY3_STATUS: 'NA', //new
        STATUS: 'P', //'D' for Draft  'P' for Publish
        SUBJECT: formData.subject,
        SUBMITTED_TO_SIGNING_AUTHORITY2: false, //new   make is true when submitted to sigining authority2 clicked
        SUBMITTED_TO_SIGNING_AUTHORITY3: false, //new
        UPLOAD_STATUS: uploadStatus,

        GROUP_ID_TO_SHOW: GROUP_ID,
        FEDERATION_ID_TO_SHOW: FEDERATION_ID,
        UNIT_ID_TO_SHOW: UNIT_ID,
      };

      console.log('form data', body);
      // return;

      let res = await apiCallPost('api/circular/createCircular', body);
      console.log('create circular res', res);
      if (res.code === 200) {
        _getCirculars();
        toast('Circulars Published Successfully');
        onClose();
      } else {
        toast('Something Went Wrong');
      }
    } catch (error) {
      console.warn('publish method error', error);
    } finally {
      setShowUpdateBtn(true);
    }
  };

  const _pdfSelector = async pdfNumber => {
    try {
      // let permissionStatus = androidCameraPermission();

      // if (permissionStatus) {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });

      console.log('single pick', res);
      setLoader(true);
      let pdfRes = await apiUploadPdf('upload/circularPdf', res, "C");
      if (pdfRes.code === 200) {
        console.log('pdfRes', pdfRes);
        pdfNumber === 1
          ? setFormData({...formData, pdf1: pdfRes.name})
          : setFormData({...formData, pdf2: pdfRes.name});
        return;
      }
      // }
    } catch (err) {
      // console.error("error while selecting pdf",error);
      if (DocumentPicker.isCancel(err)) {
        //If user canceled the document selection
        console.log('Canceled from single doc picker');
        // alert('Canceled from single doc picker');
      } else {
        //For Unknown Error
        // _pdfSelector(pdfNumber)
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;

        console.warn('error in _photoSelector ', err);
        maxTry.current = maxTry.current + 1;

        if (maxTry.current <= 5) {
          _pdfSelector(pdfNumber);
        }

        if (maxTry.current >= 6) {
          toast('Not Able to Select Image Successfully Try Again');
        }
      }
    } finally {
      setLoader(false);
    }
  };

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2 onBack={onClose} title={'Add Circular'} />

        {loader && <FullScreenLoader />}

        {addCircularTypeModal && (
          <AddCircularType
            circularCount={formData.circularTypeData.length}
            _getCircularType={_getCircularType}
            onClose={() => {
              setAddCircularTypeModal(false);
            }}
          />
        )}
        {showPreview && (
          // <Preview
          <PreviewForCreateCircularPage
            SUBJECT={formData.subject}
            leftID={leftIDRef.current}
            description={description}
            uploadStatusPre={uploadStatusPre}
            DATE={formData.date}
            S1={
              selectedDropdownValue.signAuth1 == null
                ? {S1: false, ID: ''}
                : {S1: true, ID: selectedDropdownValue.signAuth1}
            }
            S2={
              selectedDropdownValue.signAuth2 == null
                ? {S2: false, ID: ''}
                : {S2: true, ID: selectedDropdownValue.signAuth2}
            }
            S3={
              selectedDropdownValue.signAuth3 == null
                ? {S3: false, ID: ''}
                : {S3: true, ID: selectedDropdownValue.signAuth3}
            }
            onClose={() => setShowPreview(false)}
          />
        )}
        <ScrollView contentContainerStyle={{padding: 10}}>
          <View>
            <Text style={styles.textLableStyle}>Date</Text>
            <TouchableOpacity
              onPress={() => setFormData({...formData, dateVisible: true})}
              style={styles.dateViewStyle}>
              <Text
                style={{
                  height: 48,
                  textAlignVertical: 'center',
                  flex: 1,
                  paddingHorizontal: 10,
                  color: '#000',
                }}>
                {moment(formData.date).format('DD/MMM/YYYY')}
              </Text>
              <Feather
                name="calendar"
                size={24}
                color="#FF7A7A"
                style={{marginRight: 10}}
              />
            </TouchableOpacity>
          </View>

          <Spacer />

          <View>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Circular Type</Text>
              <MaterialIcons
                onPress={() => {
                  setAddCircularTypeModal(true);
                }}
                name="add"
                size={16}
                color="#1890ff"
                style={{
                  borderWidth: 0.7,
                  borderRadius: 18,
                  borderColor: '#1890ff',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 5,
                  marginLeft: 8,
                  marginBottom: 2,
                }}
              />
            </View>
            <View
              style={[
                styles.dropdown,
                {
                  flex: 1,
                  borderWidth: 1,
                  borderColor: '#D9D9D9',
                  flexDirection: 'row',
                },
              ]}>
              <Dropdown
                style={{flex: 1}}
                autoScroll={false}
                disable={circularListLoader}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
                data={formData.circularTypeData}
                search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Circular Type"
                searchPlaceholder="Search..."
                value={formData.selectedCircularValue}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello', item.ID);
                  setFormData({...formData, selectedCircularValue: item.ID});
                }}
              />
              {circularListLoader && (
                <ActivityIndicator size="small" color={SECONDARY_COLOR} />
              )}
            </View>
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Subject</Text>
            <TextInput
              value={formData.subject}
              onChangeText={e => {
                setFormData({...formData, subject: e});
              }}
              placeholder="Enter Subject"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              maxLength={2000}
              style={styles.subjectTextInputStyle}
            />
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Description</Text>

            <TouchableOpacity
              onPress={() => setEditorModal(true)}
              style={{
                height: 48,
                width: '100%',
                borderWidth: 1,
                borderStyle: 'dashed',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
              }}>
              <MaterialIcons name="add" size={24} color="black" />
              <Text style={styles.textLableStyle}>Add Description</Text>
            </TouchableOpacity>
          </View>

          {/* <Editor /> */}

          <Text
            onPress={() => {
              setShowPreview(true);
              // console.log("showPreview",showPreview.current);
            }}
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 14,
              marginTop: 10,
              padding: 10,
              textAlign: 'right',
              color: SECONDARY_TEXT_COLOR,
            }}>
            See Preview
          </Text>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Letter Head</Text>
            <View style={{}}>
              <CheckBox
                title="Signing Authority 1"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  // backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                  paddingLeft: 0,
                  marginLeft: 0,
                }}
                checked={signingAuthority.auth1}
                onPress={() =>
                  setSigningAuthority({auth1: true, auth2: false, auth3: false})
                }
              />
              <CheckBox
                title="Signing Authority 2"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  // backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                  paddingLeft: 0,
                  marginLeft: 0,
                }}
                style={{backgroundColor: 'red', alignSelf: 'flex-start'}}
                checked={signingAuthority.auth2}
                onPress={() =>
                  setSigningAuthority({auth1: false, auth2: true, auth3: false})
                }
              />

              <CheckBox
                title="Signing Authority 3"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  // backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                  paddingLeft: 0,
                  marginLeft: 0,
                }}
                style={{backgroundColor: 'red'}}
                checked={signingAuthority.auth3}
                onPress={() =>
                  setSigningAuthority({auth1: false, auth2: false, auth3: true})
                }
              />
            </View>
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Signing Authority 1</Text>
            <View
              style={[
                styles.dropdown,
                {
                  flex: 1,
                  borderWidth: 1,
                  borderColor: '#D9D9D9',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}>
              <Dropdown
                style={{
                  flex: 1,
                }}
                autoScroll={false}
                disable={signListLoader}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                itemTextStyle={styles.itemTextStyle}
                data={signDropData}
                search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Signing Authority 1"
                searchPlaceholder="Search..."
                value={selectedDropdownValue.signAuth1}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello', item.ID);
                  setSelectedDropdownValue({
                    ...selectedDropdownValue,
                    signAuth1: item.ID,
                  });

                  signingAuthority.auth1 == true
                    ? setTopLeftLetterHeadID(item.ID)
                    : null;

                  global.userID == selectedDropdownValue.signAuth1
                    ? setUploadStatusPre('S1')
                    : null;

                  if (signingAuthority.auth1 == true) {
                    leftIDRef.current = item.ID;
                  }
                }}
              />

              {selectedDropdownValue.signAuth1 !== null && (
                <Entypo
                  name="cross"
                  size={14}
                  onPress={() => {
                    console.log('cross button touched');
                    setSelectedDropdownValue({
                      ...selectedDropdownValue,
                      signAuth1: null,
                    });
                  }}
                />
              )}

              {circularListLoader && (
                <ActivityIndicator size="small" color={SECONDARY_COLOR} />
              )}
            </View>

            {selectedDropdownValue.signAuth1 === global.userID && (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  marginBottom: 20,
                  marginTop: 20,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => {
                    uploadSignature();
                  }}
                  style={{
                    backgroundColor: PRIMARY_COLOR,
                    padding: 10,
                    borderRadius: BORDER_RADIUS,
                  }}>
                  <Text style={{color: '#fff', fontFamily: 'Poppins-Regular'}}>
                    Choose File
                  </Text>
                </TouchableOpacity>

                {user.SIGNATURE && (
                  <AntDesign
                    onPress={() => {
                      setUser({...user, SIGNATURE: ''});
                    }}
                    name="delete"
                    size={18}
                    color={PRIMARY_COLOR}
                    style={{paddingHorizontal: 10, textAlignVertical: 'bottom'}}
                  />
                )}
              </TouchableOpacity>
            )}

            {user.SIGNATURE &&
            selectedDropdownValue.signAuth1 === global.userID &&
            selectedDropdownValue.signAuth1 !=
              selectedDropdownValue.signAuth2 &&
            selectedDropdownValue.signAuth1 !=
              selectedDropdownValue.signAuth3 ? (
              <Image
                source={{
                  uri: `${BASE_URL}static/memberSignature/${user.SIGNATURE}`,
                }}
                style={{
                  height: deviceHeight * 0.3,
                  width: deviceWidth * 0.94,
                  // backgroundColor: 'green',
                }}
                resizeMode="contain"
              />
            ) : null}
          </View>

          <Spacer />

          {selectedDropdownValue.signAuth1 != null && (
            <View>
              <Text style={styles.textLableStyle}>Signing Authority 2</Text>
              <View
                style={[
                  styles.dropdown,
                  {
                    flex: 1,
                    borderWidth: 1,
                    borderColor: '#D9D9D9',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                ]}>
                <Dropdown
                  style={{flex: 1}}
                  autoScroll={false}
                  disable={signListLoader}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  itemTextStyle={styles.itemTextStyle}
                  iconStyle={styles.iconStyle}
                  data={signDropData}
                  search
                  maxHeight={300}
                  labelField="NAME"
                  valueField="ID"
                  placeholder="Select Signing Authority 2"
                  searchPlaceholder="Search..."
                  value={selectedDropdownValue.signAuth2}
                  onChange={item => {
                    // setValue(item.value);
                    console.log('hello', item.ID);
                    setSelectedDropdownValue({
                      ...selectedDropdownValue,
                      signAuth2: item.ID,
                    });

                    signingAuthority.auth2 == true
                      ? setTopLeftLetterHeadID(item.ID)
                      : null;

                    if (signingAuthority.auth2 == true) {
                      leftIDRef.current = item.ID;
                    }
                  }}
                />

                {selectedDropdownValue.signAuth2 !== null && (
                  <Entypo
                    name="cross"
                    size={14}
                    onPress={() => {
                      console.log('cross button touched');
                      setSelectedDropdownValue({
                        ...selectedDropdownValue,
                        signAuth2: null,
                      });
                    }}
                  />
                )}

                {circularListLoader && (
                  <ActivityIndicator size="small" color={SECONDARY_COLOR} />
                )}
              </View>

              {selectedDropdownValue.signAuth2 === global.userID && (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    marginBottom: 20,
                    marginTop: 20,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      uploadSignature();
                    }}
                    style={{
                      backgroundColor: PRIMARY_COLOR,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: BORDER_RADIUS,
                    }}>
                    <Text
                      style={{color: '#fff', fontFamily: 'Poppins-Regular'}}>
                      Choose File
                    </Text>
                  </TouchableOpacity>

                  {user.SIGNATURE && (
                    <AntDesign
                      onPress={() => {
                        setUser({...user, SIGNATURE: ''});
                      }}
                      name="delete"
                      size={18}
                      color={PRIMARY_COLOR}
                      style={{
                        paddingHorizontal: 10,
                        textAlignVertical: 'bottom',
                      }}
                    />
                  )}
                </TouchableOpacity>
              )}

              {user.SIGNATURE &&
              selectedDropdownValue.signAuth2 === global.userID &&
              selectedDropdownValue.signAuth1 !=
                selectedDropdownValue.signAuth2 &&
              selectedDropdownValue.signAuth2 !=
                selectedDropdownValue.signAuth3 ? (
                <Image
                  source={{
                    uri: `${BASE_URL}static/memberSignature/${user.SIGNATURE}`,
                  }}
                  style={{
                    height: deviceHeight * 0.3,
                    width: deviceWidth * 0.94,
                    // backgroundColor: 'green',
                  }}
                  resizeMode="contain"
                />
              ) : null}
            </View>
          )}

          <Spacer />

          {selectedDropdownValue.signAuth2 != null && (
            <View>
              <Text style={styles.textLableStyle}>Signing Authority 3</Text>
              <View
                style={[
                  styles.dropdown,
                  {
                    flex: 1,
                    borderWidth: 1,
                    borderColor: '#D9D9D9',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                ]}>
                <Dropdown
                  style={{flex: 1}}
                  autoScroll={false}
                  disable={signListLoader}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  // itemContainerStyle={styles.itemContainerStyle}
                  itemTextStyle={styles.itemTextStyle}
                  data={signDropData}
                  search
                  maxHeight={300}
                  labelField="NAME"
                  valueField="ID"
                  placeholder="Select Signing Authority 3"
                  searchPlaceholder="Search..."
                  value={selectedDropdownValue.signAuth3}
                  onChange={item => {
                    // setValue(item.value);
                    console.log('hello', item.ID);
                    setSelectedDropdownValue({
                      ...selectedDropdownValue,
                      signAuth3: item.ID,
                    });

                    signingAuthority.auth3 == true
                      ? setTopLeftLetterHeadID(item.ID)
                      : null;

                    if (signingAuthority.auth3 == true) {
                      leftIDRef.current = item.ID;
                    }
                  }}
                />

                {selectedDropdownValue.signAuth3 !== null && (
                  <Entypo
                    name="cross"
                    size={14}
                    onPress={() => {
                      console.log('cross button touched');
                      setSelectedDropdownValue({
                        ...selectedDropdownValue,
                        signAuth3: null,
                      });
                    }}
                  />
                )}
                {circularListLoader && (
                  <ActivityIndicator size="small" color={SECONDARY_COLOR} />
                )}
              </View>

              {selectedDropdownValue.signAuth3 === global.userID && (
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    marginBottom: 20,
                    marginTop: 20,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() => {
                      uploadSignature();
                    }}
                    style={{
                      backgroundColor: PRIMARY_COLOR,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: BORDER_RADIUS,
                    }}>
                    <Text
                      style={{color: '#fff', fontFamily: 'Poppins-Regular'}}>
                      Choose File
                    </Text>
                  </TouchableOpacity>

                  {user.SIGNATURE && (
                    <AntDesign
                      onPress={() => {
                        setUser({...user, SIGNATURE: ''});
                      }}
                      name="delete"
                      size={18}
                      color={PRIMARY_COLOR}
                      style={{
                        paddingHorizontal: 10,
                        textAlignVertical: 'bottom',
                      }}
                    />
                  )}
                </TouchableOpacity>
              )}

              {user.SIGNATURE &&
              selectedDropdownValue.signAuth3 === global.userID &&
              selectedDropdownValue.signAuth3 !=
                selectedDropdownValue.signAuth2 &&
              selectedDropdownValue.signAuth3 !=
                selectedDropdownValue.signAuth1 ? (
                <Image
                  source={{
                    uri: `${BASE_URL}static/memberSignature/${user.SIGNATURE}`,
                  }}
                  style={{
                    height: deviceHeight * 0.3,
                    width: deviceWidth * 0.94,
                    // backgroundColor: 'green',
                  }}
                  resizeMode="contain"
                />
              ) : null}
            </View>
          )}

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>PDF 1</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  _pdfSelector(1);
                }}
                style={{
                  padding: 10,
                  backgroundColor: PRIMARY_COLOR,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text style={{fontFamily: 'Poppins-Regular', color: '#FFF'}}>
                  Choose File
                </Text>
              </TouchableOpacity>
            </View>

            {formData.pdf1 != '' && (
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>
                  PDF 1 Selected
                </Text>
                <AntDesign
                  onPress={() => {
                    setFormData({...formData, pdf1: ''});
                  }}
                  name="delete"
                  color={'red'}
                  size={20}
                />
              </View>
            )}
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>PDF 2</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  _pdfSelector(2);
                }}
                style={{
                  padding: 10,
                  backgroundColor: PRIMARY_COLOR,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text style={{fontFamily: 'Poppins-Regular', color: '#FFF'}}>
                  Choose File
                </Text>
              </TouchableOpacity>
            </View>

            {formData.pdf2 != '' && (
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>
                  PDF 2 Selected
                </Text>
                <AntDesign
                  onPress={() => {
                    setFormData({...formData, pdf2: ''});
                  }}
                  name="delete"
                  color={'red'}
                  size={20}
                />
              </View>
            )}
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Image 1</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  newPhotoSelector('image');
                  // _pdfSelector(1);
                }}
                style={{
                  padding: 10,
                  backgroundColor: PRIMARY_COLOR,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text style={{fontFamily: 'Poppins-Regular', color: '#FFF'}}>
                  Choose File
                </Text>
              </TouchableOpacity>
            </View>

            {image && image.path != '' && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  position: 'relative',
                  zIndex: 1,
                }}>
                <Image
                  source={{uri: image.path}}
                  style={{width: '100%', height: deviceHeight * 0.3, zIndex: 1}}
                  resizeMode="contain"
                />
                <AntDesign
                onPress={() => {setImage(null)}}
                  name="closecircleo"
                  color={'#000'}
                  size={36}
                  style={{position: 'absolute', top: 20, right: 20, backgroundColor: '#aba4a4', zIndex: 4, borderRadius: 8, padding: 6}}
                />
              </View>
            )}
          </View>

          <View style={{height: 200, width: '100%'}} />
        </ScrollView>

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              // navigation.goBack();
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => saveAsDraft() : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Save As Draft
              </Text>
            ) : (
              <View>
                {/* <Text>Hi dkfdk</Text> */}
                <ActivityIndicator size="small" color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            if (selectedDropdownValue.signAuth2 != null) {
              submitToSigningAuthority2();
            } else if (selectedDropdownValue.signAuth2 == null) {
              publishHandler();
            }
          }}
          style={styles.submitToSigningAuthority2}>
          {selectedDropdownValue.signAuth2 == null && (
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 14,
                color: PRIMARY_COLOR,
              }}>
              Publish
            </Text>
          )}
          {selectedDropdownValue.signAuth2 != null && (
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 14,
                color: PRIMARY_COLOR,
              }}>
              Submit to Signing Authority 2"
            </Text>
          )}
        </TouchableOpacity>

        {editorModal && (
          <Editor
            description={description}
            setDescription={setDescription}
            topLeftLetterHeadID={topLeftLetterHeadID}
            onClose={() => setEditorModal(false)}
          />
        )}
        {formData.dateVisible && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={date}
            mode={'date'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setFormData({...formData, dateVisible: false});
                return;
              }
              setFormData({
                ...formData,
                dateVisible: false,
                date: selectedDate,
              });
              // setDate(selectedDate);
              // setFormData({...formData, date: selectedDate})
              // setMeetData({...meetData, date: selectedDate});
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default CreateCircular;

const styles = StyleSheet.create({
  textLableStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    color: PRIMARY_TEXT_COLOR,
  },
  submitToSigningAuthority2: {
    height: 48,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    borderRadius: 24,
    marginBottom: 7,
  },
  dateViewStyle: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
  },
  bottomViewStyle: {
    height: 60,
    width: '100%',
    borderTopColor: '#707070',
    borderTopWidth: 1,
    paddingVertical: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  cancelButtonStyle: {
    flex: 1,
    // height: 48,
    borderWidth: 1,
    borderColor: '#FF4B4B',
    // borderColor: 'blue',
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
  dateTextInputStyle: {
    height: 48,
    flex: 1,
    textAlignVertical: 'top',
    paddingHorizontal: 10,
  },
  subjectTextInputStyle: {
    height: 96,
    backgroundColor: '#fff',
    width: '100%',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    textAlignVertical: 'top',
    paddingHorizontal: 10,
    color: '#000',
  },
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#a9a9a9',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#000',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
    color: '#000',
  },
  itemTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000',
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
    color: '#000',
  },
});
