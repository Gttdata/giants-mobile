import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  PermissionsAndroid,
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
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import {Spacer} from '../../components/Spacer';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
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
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import FileViewer from 'react-native-file-viewer';
import FullScreenLoader from '../../components/FullScreenLoader';
// import { KeyboardAvoidingView } from 'react-native';
// import HTMLView from "react-native-htmlview";

const ViewCircular = ({data, leftID, DATE, S1, S2, S3, SIGNING_AUTHORITY1, SIGNING_AUTHORITY2, SIGNING_AUTHORITY3,  onClose}) => {
  const {DESCRIPTION, SUBJECT, FEDERATION_ID} = data;
  console.log('data prop', data);
  // console.log('DEScription', DESCRIPTION);
  // console.log('SUBJECT', SUBJECT);
  const leftIDRef = useRef(null);

  // const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  // const [description, setDescription] = useState('');
  const webRef = useRef(null);
  const [leftSideInfo, setLeftSideInfo] = useState({});
  const [filePath, setFilePath] = useState('');
  const [presidentData, setPresidentData] = useState(null);

  const [activityLoader, setActivityLoader] = useState(false);

  const [user, setUser] = useState({
    SIGNATURE: '',
    NAME: '',
    MOBILE_NUMBER: '',
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [signeeInfo1, setSigneeInfo1] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
  });

  const [signeeInfo2, setSigneeInfo2] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
  });

  const [signeeInfo3, setSigneeInfo3] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
  });

  useEffect(() => {
 try {

  getPresidentData();
  // return

  getLeftSideInfo();

    if (S3?.S3) {
      getSignS1();
      getSignS2();
      getSignS3();
    } else if (S2?.S2) {
      getSignS2();
      // getSignS3();
      getSignS1();
    } else if (S1?.S1) {
      getSignS1();
    }
 } catch (error) {
  
 } finally{
  // setActivityLoader(false);
 }
    
    

  }, []);

  const isPermitted = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'External Storage Write Permission',
            message: 'App needs access to Storage data',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        alert('Write permission err', err);
        return false;
      }
    } else {
      return true;
    }
  };

  const getPresidentData = async () => {

    let fedRes = await (apiCallPost('api/federation/get',{
      filter: ` AND ID=${FEDERATION_ID}`
    }))

    // console.log('federation res',fedRes);

    if(fedRes.code == 200){

      let memRes = await apiCallPost('api/member/get',{
        filter: ` AND ID=${fedRes.data[0].PRESIDENT}`
      })

      // console.log('memRes',memRes);
      if(memRes.code == 200){
        setPresidentData(memRes.data[0]);
      }
    }
  }

  const createPDF = async () => {};

  const downloadCircular = async () => {
    setActivityLoader(true);
    if (await isPermitted()) {
      // const localFile = `${RNFS.DocumentDirectoryPath}/temporaryfile.${extension}`;
      const localFile = `${RNFS.DownloadDirectoryPath}/giantsDoc.pdf`;
      let options = {
        //Content to print
        // html:
        //   '<h1 style="text-align: center;"><strong>Hello Guys</strong></h1><p style="text-align: center;">Here is an example of pdf Print in React Native</p><p style="text-align: center;"><strong>Team About React</strong></p>',
        html: myHTML,
        //File Name
        fileName: 'test',
        //File directory
        directory: 'docs',
        // directory: localFile,
        // directory: RNFS.DownloadDirectoryPath,
      };

      try {
        let file = await RNHTMLtoPDF.convert(options);
        console.log('filePath', file.filePath);
        console.log('localFile', localFile);


        FileViewer.open(file.filePath) // absolute-path-to-my-local-file.
          .then(() => {
            // success
            setActivityLoader(false);
          })
          .catch(error => {
            // error
          });

        setFilePath(file.filePath);
      } catch (error) {
        console.error('file error', error);
      }
    }
  };

  const getLeftSideInfo = async () => {


setActivityLoader(true);
    let body = {
      filter: ' AND ID=' + leftID,
    };
    let res = await apiCallPost('api/member/get', body);

    console.log('\n\n\n\nleft side info res', res);
    console.log('\n\n\n\nleft side info res', res);
    console.log('body of left side', body);
    console.log('leftID::::::', leftID);
    console.log('type of :::::', typeof leftID);
    console.log('ffffffffffffffffffffffffffff');
    if (res.code === 200) {
      setLeftSideInfo(res.data);
    }
  };

  const getSignS1 = async () => {
    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS1 call");
    try {
      let res = await apiCallPost('api/member/get', {
        filter: ` AND ID=${S1.ID}`,
      });

      // console.log('getSign1 data', res);
      if (res.code === 200) {
        setSigneeInfo1(res.data[0]);
      }
    } catch (error) {
      console.error('getSignS1 error', error);
    } finally{
      setActivityLoader(false);
    }
  };

  const getSignS2 = async () => {
    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS2 call");
    try {
      let res = await apiCallPost('api/member/get', {
        filter: ` AND ID=${S2.ID}`,
      });

      // console.log('getSign2 data', res);
      if (res.code === 200) {
        setSigneeInfo2(res.data[0]);
      }
    } catch (error) {
      console.error('getSignS2 error', error);
    } finally{
      setActivityLoader(false);
    }
  };

  const getSignS3 = async () => {
    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS3 call");
    try {
      let res = await apiCallPost('api/member/get', {
        filter: ` AND ID=${S3.ID}`,
      });

      // console.log('getSign1 data', res);
      if (res.code === 200) {
        setSigneeInfo3(res.data[0]);
      }
    } catch (error) {
      console.error('getSign3 error', error);
    } finally{
      setActivityLoader(false);
    }
  };

  console.log('\n\n\n\nstatus', activityLoader);

  const myHTML2 = `<div style="height: 450px; overflow: auto;">
  <div id="modal">
      <div style="width: 900px; padding: 3px; margin-left: 30px;">
          <div
              style="color:red; text-align: center; font-weight: bolder; font-size: 22px; padding-bottom: 5px;">
              GIANTS WELFARE FOUNDATION,FEDRATION 2C
          </div>

          <div style="display: flex; border-bottom: 2px solid rgb(117, 117, 117); padding-bottom: 5px;">
              <div style="width: 30%; padding: 3px;">
                  <div>
                      <b
                          style="color: #009cb8; font-weight: bold; text-transform: uppercase; margin-bottom: 1px; font-size: 14px;">
                          ${leftSideInfo[0]?.NAME}
                      </b>
                  </div>

                  <b style="font-size: 12px;">
                      ${leftSideInfo[0]?.MEMBER_ROLE}
                      <br>
                      HG :  ${leftSideInfo[0]?.GROUP_NAME} 
                      <br>
                      ${leftSideInfo[0]?.ADDRESS1} ${leftSideInfo[0]?.ADDRESS2}
                      <br>
                      City :  ${leftSideInfo[0]?.CITY} ${leftSideInfo[0]?.PINCODE ? '-' +
                      leftSideInfo[0]?.PINCODE : ''} 
                      <br>
                      <b style="font-weight: bolder;">Mob</b> : ${leftSideInfo[0]?.MOBILE_NUMBER} 
                      <br>
                      <b style="font-weight: bolder;">
                          Email
                      </b> :  ${leftSideInfo[0]?.EMAIL_ID ? leftSideInfo[0]?.EMAIL_ID.split(',')[0] : ''} 
                  </b>
              </div>

              <div style="width: 40%; padding: 3px;">
                  <div>
                      <img src="${BASE_URL}static/orientationLetter/main.png" style="width: 100%; height: 140px;">
                  </div>

                  <div style="text-align: center;">
                      <b style="color: red; font-weight: bold; font-size: 20px;">
                          "Do Something Beyond"
                      </b>
                  </div>
              </div>

              <div style="width: 30%; padding: 3px;">
                  <div>
                      <b
                          style="color: #009cb8; font-weight: bold; text-transform: uppercase; margin-bottom: 1px; font-size: 14px;">
                          ${presidentData &&  presidentData.NAME}
                      </b>
                  </div>

                  <b style="font-weight: bold; font-size: 12px;">PRESIDENT,
                  ${presidentData && presidentData.FEDERATION_NAME}
                      <br>
                      ${presidentData &&  presidentData.ADDRESS1} ${presidentData &&  presidentData.ADDRESS2}
                      <br>
                      City : ${presidentData && presidentData.CITY} ${presidentData && presidentData.PINCODE ? ('- ' +
                      presidentData.PINCODE) : ''}
                      <br>
                      <b style="font-weight: bolder;">Mob</b> : ${presidentData &&  presidentData.MOBILE_NUMBER} 
                      <br>
                      <b style="font-weight: bolder;">
                          Email
                      </b> : ${presidentData && presidentData.EMAIL_ID  ? presidentData.EMAIL_ID.split(',')[0] : ''}
                  </b>
              </div>
          </div>

          <div class="row" style="border-top: 1px solid grey; margin-top: 1px; padding-top: 2px;">
              <div style="text-align: end;">${moment(DATE).format(
                'DD-MMM-yyyy',
              )}</div>
          </div>

          <div style="text-align: center; font-size: 20px;">
              <b>${SUBJECT}</b>
          </div>

          <div style="text-align: justify;" [innerHTML]="dataList[currentIndex].DESCRIPTION">
          ${DESCRIPTION}
          </div>

          <br>

          <div>
              <table style="width: 100%">
                  <td style="width: 32%;">
                      <div style="text-align: center;" *ngIf="displaySigningAuth3Sign">

                          <div *ngIf="(GENDER3 != '') && (GENDER3 != null) && (GENDER3 != 'M')">
                          <div *ngIf="(GENDER2 != null) && (GENDER2 != '') && (GENDER2 != 'M')">
                              ${ SIGNING_AUTHORITY3 != null && SIGNING_AUTHORITY3 != undefined ? `<div
                                  *ngIf="(SIGNATURE2 != null) && (SIGNATURE2 != undefined) && (SIGNATURE2 != ' ')">
                                  ${signeeInfo3.GENDER == 'F' ?  `आपली स्नेहांकित` : `आपला स्नेहांकित` },
                                  <br>
                                  <img src="${BASE_URL}static/memberSignature/${
                                    signeeInfo3.SIGNATURE
                                    }" alt="img"
                                      style="width: 100px; height: 45px;">
                                  <br>
                                  ${signeeInfo3.NAME}
                                  <br>

                                  <span *ngIf="ROLE2_FEDERATION_UNIT_GROUP != ''">
                                      ${signeeInfo3.GROUP_NAME}
                                      <br>
                                  </span>

                                  ${signeeInfo3.MEMBER_ROLE}
                              </div>` : ''}
                          </div>
                      </div>
                  </td>

                  <td style="width: 32%;">
                      <div style="text-align: center;" *ngIf="displaySigningAuth2Sign">

                          <div *ngIf="(GENDER2 != null) && (GENDER2 != '') && (GENDER2 != 'M')">
                              ${ SIGNING_AUTHORITY2 != null && SIGNING_AUTHORITY2 != undefined ? `<div
                                  *ngIf="(SIGNATURE2 != null) && (SIGNATURE2 != undefined) && (SIGNATURE2 != ' ')">
                                  ${signeeInfo2.GENDER == 'F' ?  `आपली स्नेहांकित` : `आपला स्नेहांकित` },
                                  <br>
                                  <img src="${BASE_URL}static/memberSignature/${
                                    signeeInfo2.SIGNATURE
                                    }" alt="img"
                                      style="width: 100px; height: 45px;">
                                  <br>
                                  ${signeeInfo2.NAME}
                                  <br>

                                  <span *ngIf="ROLE2_FEDERATION_UNIT_GROUP != ''">
                                      ${signeeInfo2.GROUP_NAME}
                                      <br>
                                  </span>

                                  ${signeeInfo2.MEMBER_ROLE}
                              </div>` : ''}
                          </div>
                      </div>
                  </td>

                  <td style="width: 32%;">


                          <div *ngIf="(GENDER1 != null) && (GENDER1 != '') && (GENDER1 != 'M')">
                              <div
                                  *ngIf="(SIGNATURE1 != null) && (SIGNATURE1 != undefined) && (SIGNATURE1 != ' ')">
                                  ${signeeInfo1.GENDER == 'F' ?  `आपली स्नेहांकित` : `आपला स्नेहांकित` },
                                  <br>
                                  <img src="${BASE_URL}static/memberSignature/${
                                      signeeInfo1.SIGNATURE
                                    }" alt="img"
                                      style="width: 100px; height: 45px;">
                                  <br>
                                  ${signeeInfo1.NAME}
                                  <br>

                                  <span *ngIf="ROLE1_FEDERATION_UNIT_GROUP != ''">
                                      ${signeeInfo1.GROUP_NAME}
                                      <br>
                                  </span>

                                  ${signeeInfo1.MEMBER_ROLE}
                              </div>
                          </div>
                      </div>
                  </td>
              </table>
          </div>
      </div>
  </div>
</div>`;
  const myHTML = `<div style="overflow: scroll;">
  <div id="modal" style="width:290mm height:350mm">
      <div style="color:red;text-align: center;font-weight: bolder;font-size: 22px;padding-bottom: 5px;">
          GIANTS WELFARE FOUNDATION,FEDRATION 2C
      </div>
      <div style="display: flex;border-bottom: 2px solid rgb(117, 117, 117) ;padding-bottom: 5px;">
          <div style="width:37%">
              <div style="display: flex;">
                  <div style="width:72%">
                      <div>
                          <b
                              style="color:#009cb8;font-weight: bold;text-transform:uppercase; margin-bottom: 1px;font-size: 14px;">
                              ${leftSideInfo[0]?.NAME}
                          </b>
                      </div>
                      <b style="text-transform:uppercase; font-size: 12px; ">
                           ${leftSideInfo[0]?.UNIT_NAME} 
                          <br>
                          HG: ${leftSideInfo[0]?.CITY}
                          <br>
                          ADD:${leftSideInfo[0]?.ADDRESS1}<br>  
                          ${leftSideInfo[0]?.ADDRESS2}${
    leftSideInfo[0]?.CITY
  },${leftSideInfo[0]?.PINCODE}.
                          <br>
                          <b style="font-weight:bolder;">Mob</b>:${
                            leftSideInfo[0]?.MOBILE_NUMBER
                          }<br>
                          <b style="font-weight:bolder;">Email</b>:${
                            leftSideInfo[0]?.EMAIL_ID
                          }
                      </b>
                  </div>
                  <div style="width:28%">
                      <img style="width: 95%;" src="${BASE_URL}static/profileImage/${
    leftSideInfo[0]?.PROFILE_IMAGE
  }"
                          alt="user">
                  </div>
              </div>
          </div>
          <div style="width:30%">
              <div>
              <img src="${BASE_URL}static/orientationLetter/main.png" style="width: 100%;">
              </div>
              <div style="text-align: left;">
                  <b style="color: red;font-weight: bold;font-size: 18px;">"Do Something Beyond"</b>
              </div>
          </div>
          <div style="width:33%">
              <div>
                  <b
                      style="color:#009cb8;font-weight: bold;text-transform:uppercase; margin-bottom: 1px;font-size: 14px;">
                      MR. GIRISH CHITALE
                  </b>
              </div>
              <b style="text-transform:uppercase;font-weight: bold;font-size: 12px; ">PRESIDENT, GWF ,
                  Fedration 2C 22-23
                  <br>
                  'Bhaskar',Chitalewada,Bhilwadi
                  <br>
                  Tal: Palus,Dist:Sangli.
                  <br>
                  <b style="font-weight:bolder;">Mob</b>:9860191405<br>
                  <b style="font-weight:bolder">Email</b>:president.gwf2c22.23@gmail.com,<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;girishchitale@gmail.com
              </b>
          </div>
      </div>
      <div class="row" style="border-top: 1px solid grey ; margin-top: 1px;padding-top: 2px; ">
          <div style="text-align:end;">${moment(DATE).format(
            'DD-MMM-yyyy',
          )}</div>
      </div>
      <div style="text-align:center;font-size: 20px;">
          <b>${SUBJECT}</b>
      </div>
      <div style="text-align:center;font-size: 12px;">
          <b>जायंट्स वेलफेअर फौंडेशन,
              फेडरेशन २ क</b>
      </div>
  
      <div [innerHTML]="data.DESCRIPTION">
          <!-- {{data.DESCRIPTION}} -->
          ${DESCRIPTION == null || DESCRIPTION == undefined ? "" : DESCRIPTION  }
  
      </div>
      <br>
      <div nz-row nzSpan="24">
          <table style="width:100%">
              <td style="width: 32%;">
                  <div style="text-align: center;">
                      ${SIGNING_AUTHORITY3 != null && SIGNING_AUTHORITY3 != undefined ?   `<div *ngIf="SIGNATURE3 != null || SIGNATURE3 != undefined || SIGNATURE3==' '">
                          आपला स्नेहांकित,
                          <br>
                          <img src="${BASE_URL}static/memberSignature/${
    signeeInfo3.SIGNATURE
  }" alt="img"
                              style="width: 100px;height: 45px;">
                          <br>
                          ${signeeInfo3.NAME}
                          <br>
                          <!-- {{MEMBER_ROLE3}}, -->
                          (${signeeInfo3.UNIT_NAME})
                      </div>` : ''}
                  </div>
              </td>
              <td style="width: 32%;">
                  <div style="text-align: center;">
                      ${ SIGNING_AUTHORITY2 != null && SIGNING_AUTHORITY2 != undefined ?    `<div *ngIf="SIGNATURE2 != null || SIGNATURE2 != undefined || SIGNATURE2==' '">
                          आपला स्नेहांकित,
                          <br>
                          <img src="${BASE_URL}static/memberSignature/${
    signeeInfo2.SIGNATURE
  }" alt="img"
                              style="width: 100px;height: 45px;">
                          <br>
                          ${signeeInfo2.NAME}
                          <br>
                          <!-- {{MEMBER_ROLE2}}, -->
                          (${signeeInfo2.UNIT_NAME})
                      </div>` : ''  }
                  </div>
              </td>
              <td style="width: 32%;">
                  <div style="text-align: center;">
                      <div *ngIf="SIGNATURE1 != null || SIGNATURE1 != undefined || SIGNATURE1==' '">
                          आपला स्नेहांकित,
                          <br>
                          <img src="${BASE_URL}static/memberSignature/${
    signeeInfo1.SIGNATURE
  }" alt="img"
                              style="width: 100px;height: 45px;">
                          <br>
                          ${signeeInfo1.NAME}
                          <br>
                          <!-- {{${signeeInfo1.UNIT_NAME}}},  -->
                          (Unit 1)
                      </div>
                  </div>
              </td>
          </table>
      </div>
  </div>
  </div>`;
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        {activityLoader ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size="small" color={SECONDARY_COLOR} />
          </View>
        ) : (
          <View style={{flex: 1, backgroundColor: 'blue'}}>
            <WebView
              ref={webRef}
              // source={{html: myHTML}}
              source={{html: myHTML2}}
              // source={{ uri: 'https://reactnative.dev/' }}
            />
          </View>
        )}

        <View style={styles.bottomViewStyle}>
          <TouchableOpacity
            onPress={() => {
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => downloadCircular() : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>Download</Text>
            ) : (
              <View>
                <ActivityIndicator size="small" color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ViewCircular;

const styles = StyleSheet.create({
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 15},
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
    // fontSize: 16,
    color: '#a9a9a9',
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
