import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import WebView from 'react-native-webview';
import {apiCallPost} from '../../services/Services';
import {BASE_URL, BORDER_RADIUS} from '../../constants/Constants';
const myName = 'SAHIL SHAIKH';
import {useWindowDimensions} from 'react-native';
import moment from 'moment';
import { Button } from 'react-native-elements';

const Preview = ({ is2ndSignee ,leftID, description, data, DATE, uploadStatusPre, SUBJECT, S1, S2, S3, onClose}) => {
  // const [descrip, setDescrip] = useState(''); do here changes
  console.log('datatata',data);
  const webRef = React.useRef(null);
  const [leftSideInfo, setLeftSideInfo] = useState({
    NAME: '',UNIT_NAME: '', CITY: '',  ADDRESS1: '',  ADDRESS2: '', CITY: '', PINCODE: '', MOBILE_NUMBER: '',  EMAIL_ID: '', PROFILE_IMAGE: ''
  });

  const [presidentData, setPresidentData] = useState(null);


  const [signeeInfo1, setSigneeInfo1] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
    MEMBER_ROLE: '',
  })


  const [signeeInfo2, setSigneeInfo2] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
    MEMBER_ROLE: '',
  })


  const [signeeInfo3, setSigneeInfo3] = useState({
    NAME: '',
    UNIT_NAME: '',
    SIGNATURE: '',
    MEMBER_ROLE: '',
  })



  console.log('leftID', leftID);
  console.log('\n\nS1',S1);
  console.log('\n\nS2',S2);
  console.log('\n\nS3',S3);
  useEffect(() => {
    getPresidentData();
    leftID ? getLeftSideInfo() : () => {};
    if(S3?.S3){
        getSignS1();
        getSignS2();
        getSignS3();
    }else if(S2?.S2){
        getSignS2();
        // getSignS3();
        getSignS1();
    }else if(S1?.S1){
        getSignS1();
    }
  }, []);
  const getPresidentData = async () => {

    let fedRes = await (apiCallPost('api/federation/get',{
      filter: ` AND ID=${data.FEDERATION_ID}`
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

  const getSignS1 = async () => {
    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS1 call");
    try {
        let res = await apiCallPost('api/member/get',{
            filter: ` AND ID=${S1.ID}`
        })

        console.log('getSign1 data', res);
        if(res.code === 200){
            setSigneeInfo1(res.data[0])
        }
    } catch (error) {
        console.warn('getSignS1 error',error);
    }
    
  }


  const getSignS2 = async () => {
    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS2 call");
    try {
        let res = await apiCallPost('api/member/get',{
            filter: ` AND ID=${S2.ID}`
        })

        console.log('getSign2 data', res);
        if(res.code === 200){
            setSigneeInfo2(res.data[0])
        }
    } catch (error) {
        console.warn('getSignS2 error',error);
    }
  }



  const getSignS3 = async () => {

    // console.log("\n\n\n\n\nFFFFFFFFFFFFFFFFFFFFFFFFFFFFFgetSignS3 call");
    try {
        let res = await apiCallPost('api/member/get',{
            filter: ` AND ID=${S3.ID}`
        })

        console.log('getSign1 data', res);
        if(res.code === 200){
            setSigneeInfo3(res.data[0])
        }
    } catch (error) {
        console.warn('getSign3 error',error);
    }

  }



  const getLeftSideInfo = async () => {
    let body = {
        filter: ' AND ID=' + leftID,
      }
    let res = await apiCallPost('api/member/get', body);

    console.log('\n\n\n\nleft side info res', res);
    console.log('body of left side',body);
    console.log('ffffffffffffffffffffffffffff');
    if (res.code === 200) {
      setLeftSideInfo(res.data[0]);
    }
  };

  console.log('DDDDDDDDDDD');

  const source = {
    html: `
    <div>
        <p style='text-align:center;'>
        Hello World!
        </p>
        <img src="static.png" style="width: 100%;">
    </div>
`,
  };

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
                          ${leftSideInfo?.NAME}
                      </b>
                  </div>

                  <b style="font-size: 12px;">
                      ${leftSideInfo?.MEMBER_ROLE}
                      <br>
                      HG :  ${leftSideInfo?.GROUP_NAME} 
                      <br>
                      ${leftSideInfo?.ADDRESS1} ${leftSideInfo?.ADDRESS2}
                      <br>
                      City :  ${leftSideInfo?.CITY} ${leftSideInfo?.PINCODE ? '-' +
                      leftSideInfo?.PINCODE : ''} 
                      <br>
                      <b style="font-weight: bolder;">Mob</b> : ${leftSideInfo?.MOBILE_NUMBER} 
                      <br>
                      <b style="font-weight: bolder;">
                          Email
                      </b> :  ${leftSideInfo?.EMAIL_ID ? leftSideInfo?.EMAIL_ID.split(',')[0] : ''} 
                  </b>
              </div>

              <div style="width: 40%; padding: 3px;">
                  <div>
                      <img src="${BASE_URL}static/orientationLetter/main.png" style="width: 100%; height: 140px;">
                  </div>

                  <div style="text-align: center;">
                      <b style="color: red; font-weight: bold; font-size: 20px;">
                          "Do Something Different"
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
          ${description}
          </div>

          <br>

          <div>
              <table style="width: 100%">
                  <td style="width: 32%;">
                      <div style="text-align: center;" *ngIf="displaySigningAuth3Sign">

                          <div *ngIf="(GENDER3 != '') && (GENDER3 != null) && (GENDER3 != 'M')">
                      <div *ngIf="(GENDER2 != null) && (GENDER2 != '') && (GENDER2 != 'M')">
                              ${( global.userID == data.SIGNING_AUTHORITY3 ||  data.SIGNING_AUTHORITY3_STATUS == 'A') && data.SIGNING_AUTHORITY3 != null && data.SIGNING_AUTHORITY3 != undefined ? `<div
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
                              ${data.SUBMITTED_TO_SIGNING_AUTHORITY2 != 0 && data.SIGNING_AUTHORITY2 != null && data.SIGNING_AUTHORITY2 != undefined ? `<div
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



  const {width} = useWindowDimensions();
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        {/* <Text>Preview</Text> */}
        {/* <Text
          onPress={() => { 
            webRef.current.goBack();
          }}>
          go back
        </Text> */}


        <WebView ref={webRef} 
    //   source={{html: myHTML}}
      source={{html: myHTML2}}
    //   source={{ uri: 'https://reactnative.dev/' }} 
      />
      <View style={{flexDirection: 'row', justifyContent: 'center'}}>
        <TouchableOpacity onPress={onClose} style={{width: '35%', backgroundColor: '#1890ff' , paddingHorizontal: 20 , paddingVertical: 14, justifyContent: 'center', alignItems: 'center', borderRadius: BORDER_RADIUS}}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>Back</Text>
        </TouchableOpacity>
      </View>
      </View>
    </Modal>
  );
};

export default Preview;

const styles = StyleSheet.create({});
