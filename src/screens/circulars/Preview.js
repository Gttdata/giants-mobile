import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import WebView from 'react-native-webview';
import {apiCallPost} from '../../services/Services';
import {BASE_URL, BORDER_RADIUS} from '../../constants/Constants';
const myName = 'SAHIL SHAIKH';
import {useWindowDimensions} from 'react-native';
import moment from 'moment';
import { Button } from 'react-native-elements';

const Preview = ({leftID, description, DATE, uploadStatusPre, SUBJECT, S1, S2, S3, onClose}) => {
  // const [descrip, setDescrip] = useState('');
  const webRef = React.useRef(null);
  const [leftSideInfo, setLeftSideInfo] = useState({
    NAME: '',UNIT_NAME: '', CITY: '',  ADDRESS1: '',  ADDRESS2: '', CITY: '', PINCODE: '', MOBILE_NUMBER: '',  EMAIL_ID: '', PROFILE_IMAGE: ''
  });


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
        console.error('getSignS1 error',error);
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
        console.error('getSignS2 error',error);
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
        console.error('getSign3 error',error);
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

  const myHTML = `<div style="overflow: scroll;">
<div id="modal" style="width:900px">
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
                            ${leftSideInfo?.NAME}
                        </b>
                    </div>
                    <b style="text-transform:uppercase; font-size: 12px; ">
                         ${leftSideInfo?.MEMBER_ROLE} 
                        <br>
                        HG: ${leftSideInfo?.CITY}
                        <br>
                        ADD:${leftSideInfo?.ADDRESS1}<br>  
                        ${leftSideInfo?.ADDRESS2}${leftSideInfo?.CITY},${leftSideInfo?.PINCODE}.
                        <br>
                        <b style="font-weight:bolder;">Mob</b>:${leftSideInfo?.MOBILE_NUMBER}<br>
                        <b style="font-weight:bolder;">Email</b>:${leftSideInfo?.EMAIL_ID}
                    </b>
                </div>
                <div style="width:28%">
                    <img style="width: 95%;" src="${BASE_URL}static/profileImage/${leftSideInfo?.PROFILE_IMAGE}"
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
                <b style="font-weight:bolder;">Email</b>:president.gwf2c22.23@gmail.com,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;girishchitale@gmail.com
            </b>
        </div>
    </div>
    <div class="row" style="border-top: 1px solid grey ; margin-top: 1px;padding-top: 2px; ">
        <div style="text-align:end;">${moment(DATE).format('DD-MMM-yyyy')}</div>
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
        ${description}

    </div>
    <br>
    <div nz-row nzSpan="24">
        <table style="width:100%">
            <td style="width: 32%;">
                <div style="text-align: center;">
                    ${signeeInfo3.NAME != "" ?  `<div *ngIf="SIGNATURE3 != null || SIGNATURE3 != undefined || SIGNATURE3==' '">
                        आपला स्नेहांकित,
                        <br>
                        <img src="${BASE_URL}static/memberSignature/${signeeInfo3.SIGNATURE}" alt="img"
                            style="width: 100px;height: 45px;">
                        <br>
                        ${signeeInfo3.NAME}
                        <br>
                        <!-- {{MEMBER_ROLE3}}, -->
                        (${signeeInfo3.MEMBER_ROLE})
                    </div>` : ``}
                </div>
            </td>
            <td style="width: 32%;">
                <div style="text-align: center;">
                    ${signeeInfo2.NAME != "" ? `<div *ngIf="SIGNATURE2 != null || SIGNATURE2 != undefined || SIGNATURE2==' '">
                        आपला स्नेहांकित,
                        <br>
                        <img src="${BASE_URL}static/memberSignature/${signeeInfo2.SIGNATURE}" alt="img"
                            style="width: 100px;height: 45px;">
                        <br>
                        ${signeeInfo2.NAME}
                        <br>
                        <!-- {{MEMBER_ROLE2}}, -->
                        (${signeeInfo2.MEMBER_ROLE})
                    </div>` : ``}
                </div>
            </td>
            <td style="width: 32%;">
                <div style="text-align: center;">
                    <div *ngIf="SIGNATURE1 != null || SIGNATURE1 != undefined || SIGNATURE1==' '">
                        आपला स्नेहांकित,
                        <br>
                        <img src="${BASE_URL}static/memberSignature/${signeeInfo1.SIGNATURE}" alt="img"
                            style="width: 100px;height: 45px;">
                        <br>
                        ${signeeInfo1.NAME}
                        <br>
                        <!-- {{${signeeInfo1.UNIT_NAME}}},  -->
                        (${signeeInfo1.MEMBER_ROLE})
                    </div>
                </div>
            </td>
        </table>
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
      source={{html: myHTML}}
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
