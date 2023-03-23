import {
  StyleSheet,
  Text,
  View,
  Modal,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform 
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Header2 from '../../../../components/Header2';
import {
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../../../constants/Constants';
import {apiCallPost} from '../../../../services/Services';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Editor, Editor2 } from '../../../circulars';
import {Spacer} from '../../../../components/Spacer';
import {Switch} from 'react-native-elements';
import {MultiSelect} from 'react-native-element-dropdown';
import RNFS from "react-native-fs";
import FileViewer from "react-native-file-viewer";
import { toast } from '../../../../global/GlobalFunctions';
// import DescriptionComponent from './DescriptionComponent';

const data = [
  {label: 'Item 1', value: '1'},
  {label: 'Item 2', value: '2'},
  {label: 'Item 3', value: '3'},
  {label: 'Item 4', value: '4'},
  {label: 'Item 5', value: '5'},
  {label: 'Item 6', value: '6'},
  {label: 'Item 7', value: '7'},
  {label: 'Item 8', value: '8'},
];

const STATIC_TILE = ({item, index}) => {
  const getPosition = index => {
    let position = '';

    switch (index) {
      case 0:
        position = 'President';
        break;
      case 1:
        position = 'VPI';
        break;
      case 2:
        position = 'VPE';
        break;
      case 3:
        position = 'Secretary';
        break;
      case 4:
        position = 'Treasurer';
        break;

      default:
        break;
    }

    return position;
  };
  return (
    <View
      style={{
        backgroundColor: '#fff',
        borderRadius: BORDER_RADIUS,
        elevation: 7,
        padding: 10,
        marginBottom: 10,
      }}>
      <View style={{flexDirection: 'row'}}>
        <Text
          style={{fontFamily: 'Poppins-Regular', color: '#000', fontSize: 12}}>
          Name :{' '}
        </Text>
        <Text style={{color: SECONDARY_TEXT_COLOR, fontSize: 12}}>
          {item.NAME}
        </Text>
      </View>

      <View style={{flexDirection: 'row'}}>
        <Text
          style={{fontFamily: 'Poppins-Regular', color: '#000', fontSize: 12}}>
          Mobile No. :{' '}
        </Text>
        <Text style={{color: SECONDARY_TEXT_COLOR, fontSize: 12}}>
          {item.MOBILE_NUMBER}
        </Text>
      </View>

      <View style={{flexDirection: 'row'}}>
        <Text
          style={{fontFamily: 'Poppins-Regular', color: '#000', fontSize: 12}}>
          Position :{' '}
        </Text>
        <Text style={{color: SECONDARY_TEXT_COLOR, fontSize: 12}}>
          {getPosition(index)}
        </Text>
      </View>
    </View>
  );
};

const CheckModal = ({item, GROUP_NAME, GROUP_ID, UNIT_ID,  FEDERATION_ID, onClose}) => {

    let CURRENT_YEAR = "";
  const [newGroupBod, setNewGroupBod] = useState([]);
  const [editorModal, setEditorModal] = useState(false);
  const [description, setDescription] = useState('Respected Sir/ Madam, <br><span style="text-align: justify;">With reference to the above subject, <br>The nomination committee has elected the new BOD list of <b>' + item.GROUP_NAME + '</b> for the year ' + CURRENT_YEAR + ' and sent for your information and necessary action. <br>Please check the links below for the same.<span><br><br>Enclosed here-with : <br>');
  const [showPreview, setShowPreview] = useState(false);
  const [fedBODSwitch, setFedBODSwitch] = useState(false);
  const [cenCommAndSpecCommBODSwitch, setCenCommAndSpecCommBODSwitch] = useState(false);
  const [unitBODSwitch, setUnitBODSwitch] = useState(false);
  const [groupCurrentBODSwitch, setGroupCurrentBODSwitch] = useState(false);
  const [groupNewBODSwitch, setGroupNewBODSwitch] = useState(false);
  const [currentYear, setCurrentYear] = useState(item.CURRENT_YEAR);

//   console.log('item.GROUP_NAME',GROUP_NAME);
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);
//   console.log('item.GROUP_NAME',GROUP_NAME);
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);
//   console.log('Respected Sir/ Madam, <br><span style="text-align: justify;">With reference to the above subject, <br>The nomination committee has elected the new BOD list of <b>' + item.GROUP_NAME + '</b> for the year ' + CURRENT_YEAR + ' and sent for your information and necessary action. <br>Please check the links below for the same.<span><br><br>Enclosed here-with : <br>');
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);
//   console.log('item.GROUP_NAME',GROUP_NAME);
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);
//   console.log('item.GROUP_NAME',GROUP_NAME);
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);
//   console.log('item.GROUP_NAME',GROUP_NAME);
//   console.log('item.CURRENT_YEAR',CURRENT_YEAR);

const [pdfList, setPdfList] = useState([]);



  const [selectedFedBOD, setSelectedFedBOD] = useState([]);
  const [selectedcenCommAndSpeComm, setSelectedcenCommAndSpeComm] = useState([]);
  const [subject, setSubject] = useState('');
  const [remark, setRemark] = useState('');
  const [fedDropdownListData, setFedDropdownListData] = useState([]);
  const [cenCommAndSpeCommDropdownListData, setCenCommAndSpeCommDropdownListData] = useState([])
  const [selectedCenCommAndSpecComm, setSelectedCenCommAndSpecComm] = useState([]);

  const [unitDropdownListData, setUnitDropdownListData] = useState([])
  const [selectedUnit, setSelectedUnit] = useState([]);

    const [groupCurrentDropdownListData, setGroupCurrentDropdownListData] = useState([])
    const [selectedGroupCurrent, setSelectedGroupCurrent] = useState([]);
    const [selectedGroupNew, setSelectedGroupNew] = useState([]);

  const defaultFedDropdownValue = useRef({none: [], all: []});
  const defaultCenCommAndSpecCommDropdownValue = useRef({none: [], all: []});
  const defaultUnitDropdownValue = useRef({none: [], all: []});
  const defaultGroupCurrentDropdownValue = useRef({none: [], all: []});
  const defaultGroupNewDropdownValue = useRef({none: [], all: []});


  useEffect(() => {
    let currentMonth = new Date().getMonth() + 1;
    let currentYear = new Date().getFullYear();
    if (currentMonth <= 3) {
      currentYear = currentYear - 1 + 1;
    //   CURRENT_YEAR = currentYear - 1 + 1;
    } else {
      currentYear = currentYear + 1;
    //   CURRENT_YEAR = currentYear + 1;
    }
    setDescription('Respected Sir/ Madam, <br><span style="text-align: justify;">With reference to the above subject, <br>The nomination committee has elected the new BOD list of <b>' + GROUP_NAME + '</b> for the year ' + currentYear + ' and sent for your information and necessary action. <br>Please check the links below for the same.<span><br><br>Enclosed here-with : <br>')

    setSubject("New BOD List For The Year " + currentYear + " of " + GROUP_NAME + '')
    newGroupBODGetCall();
    getFederationBODHandler();  
    getCentralCommAndSpeCommBODHandler();
    getUnitCommBODHandler();
    getGroupBODHandler();
    checkPDFList();
  }, []);

  const approveHandler = async () => {
    try {
      let currentMonth = new Date().getMonth() + 1;
      let currentYear = new Date().getFullYear();
      if (currentMonth <= 3) {
        currentYear = currentYear - 1 + 1;
      } else {
        currentYear = currentYear + 1;
      }
        
      let body = {
        APPROVER_ID: global.userID,  //done
        CLIENT_ID: 1, //done
        COMMITTEE_BOD: selectedCenCommAndSpecComm, //done
        FEDERATION_BOD: selectedFedBOD, //done
        GROUP_BOD: selectedGroupCurrent, //done
        GROUP_ID: GROUP_ID,  //done
        GROUP_NEW_BOD: selectedGroupNew, //done
        MAIL_BODY: description,
        NEW_MEMBER_LIST: newGroupBod, //done
        REMARK: remark,
        STATUS: 'A',  //ask
        SUBJECT: subject, //done
        UNIT_BOD: selectedUnit, //done
        YEAR: currentYear //done
      }

      console.log('body of approve',body);
      // return;

      let res = await apiCallPost('api/groupBODStatus/groupBODApproval',body);

      console.log('approve res',res);
      console.log('approve res',res);
      console.log('approve res',res);
      console.log('approve res',res);
      
      if(res.code == 200){
        toast(res.message);
        onClose();
      }else{
        toast(res.message);
      }
    } catch (error) {
        console.error('approveHandler',error);
    }
  }

  const rejectHandler = async () => {
    try {

      if(remark == ""){
        toast('Please Enter Remark');
        return;
      }

      if (!remark.replace(/\s/g, '').length) {
        console.log(
          'string only contains whitespace (ie. spaces, tabs or line breaks)',
        );
        toast('Please Enter Valid Remark');
        return;
      }

      
      let currentMonth = new Date().getMonth() + 1;
      let currentYear = new Date().getFullYear();
      if (currentMonth <= 3) {
        currentYear = currentYear - 1 + 1;
      } else {
        currentYear = currentYear + 1;
      }
        
      let body = {
        APPROVER_ID: global.userID,  //done
        CLIENT_ID: 1, //done
        COMMITTEE_BOD: selectedCenCommAndSpecComm, //done
        FEDERATION_BOD: selectedFedBOD, //done
        GROUP_BOD: selectedGroupCurrent, //done
        GROUP_ID: GROUP_ID,  //done
        GROUP_NEW_BOD: selectedGroupNew, //done  
        MAIL_BODY: description,
        NEW_MEMBER_LIST: newGroupBod, //done
        REMARK: remark,
        STATUS: 'R',  //ask
        SUBJECT: subject, //done
        UNIT_BOD: selectedUnit, //done
        YEAR: currentYear //done
      }

      console.log('body of approve',body);
      // return;

      let res = await apiCallPost('api/groupBODStatus/groupBODApproval',body);
      if(res.code == 200){
        toast(res.message);
      }else{
        toast(res.message);
      }
    } catch (error) {
        console.error('rejectHandler',error);
    }
  }




  const newBODListDownload = async (pdfList) => {
    console.log('new bod list callback',pdfList); //BOD_LIST_URL

    if(pdfList.BOD_LIST_URL == null || pdfList.BOD_LIST_URL == ""){
      console.log('cond satis');
      return;
    } 


    const url = `${BASE_URL}static/groupBODList/${pdfList.BOD_LIST_URL}`;
    console.log('url',url);

    const extension = getUrlExtension(url);
    let lastIndexofSlash = url.lastIndexOf('/');
    let lastIndexofDot = url.lastIndexOf('.');

    let fileName = url.substring(lastIndexofSlash,lastIndexofDot);

    // Feel free to change main path according to your requirements.
    const localFile = `${RNFS.DocumentDirectoryPath}/${fileName}.${extension}`;
    console.log('localfile',localFile);

    const options = {
      fromUrl: url,
      toFile: localFile,
    };

    RNFS.downloadFile(options)
    .promise.then((e) => {
      console.log('e arg',e);
      FileViewer.open(localFile)
    })
    .then(() => {
      // success
      console.log('success');
    })
    .catch((error) => {
      // error
      console.error('download error',error);
    });


  }
  const oldBODListDownload = async (pdfList) => {
    console.log('new bod list callback',pdfList); //BOD_LIST_URL

    if(pdfList.OLD_BOD_LIST_URL == null || pdfList.OLD_BOD_LIST_URL == ""){
      console.log('cond satis');
      return;
    } 


    const url = `${BASE_URL}static/groupBODList/${pdfList.OLD_BOD_LIST_URL}`;
    console.log('url',url);

    const extension = getUrlExtension(url);
    let lastIndexofSlash = url.lastIndexOf('/');
    let lastIndexofDot = url.lastIndexOf('.');

    let fileName = url.substring(lastIndexofSlash,lastIndexofDot);

    // Feel free to change main path according to your requirements.
    const localFile = `${RNFS.DocumentDirectoryPath}/${fileName}.${extension}`;
    console.log('localfile',localFile);

    const options = {
      fromUrl: url,
      toFile: localFile,
    };

    RNFS.downloadFile(options)
    .promise.then((e) => {
      console.log('e arg',e);
      FileViewer.open(localFile)
    })
    .then(() => {
      // success
      console.log('success');
    })
    .catch((error) => {
      // error
      console.error('download error',error);
    });


  }
  const mailingListDownload = async (pdfList) => {
    console.log('new bod list callback',pdfList); //BOD_LIST_URL

    if(pdfList.MAILING_LIST_URL == null || pdfList.MAILING_LIST_URL == ""){
      console.log('cond satis');
      return;
    } 


    const url = `${BASE_URL}static/groupBODMailingList/${pdfList.MAILING_LIST_URL}`;
    console.log('url',url);

    const extension = getUrlExtension(url);
    let lastIndexofSlash = url.lastIndexOf('/');
    let lastIndexofDot = url.lastIndexOf('.');

    let fileName = url.substring(lastIndexofSlash,lastIndexofDot);

    // Feel free to change main path according to your requirements.
    const localFile = `${RNFS.DocumentDirectoryPath}/${fileName}.${extension}`;
    console.log('localfile',localFile);

    const options = {
      fromUrl: url,
      toFile: localFile,
    };

    RNFS.downloadFile(options)
    .promise.then((e) => {
      console.log('e arg',e);
      FileViewer.open(localFile)
    })
    .then(() => {
      // success
      console.log('success');
    })
    .catch((error) => {
      // error
      console.error('download error',error);
    });


  }

  const checkPDFList = async () => {
    try {

      let currentMonth = new Date().getMonth() + 1;
      let currentYear = new Date().getFullYear();
      if (currentMonth <= 3) {
        currentYear = currentYear - 1 + 1;
      } else {
        currentYear = currentYear + 1;
      }

      let body = {
        GROUP_ID: GROUP_ID, 
        GROUP_NAME: GROUP_NAME, 
        YEAR: currentYear
      }

      let res = await apiCallPost('api/groupBODStatus/checkPDFList',body)

      if(res.code == 200){
        setPdfList(res.data[0]);
      }
    } catch (error) {
      console.error('checkPDFList error');
    }
  }

  const getFederationBODHandler = async () => {
    try {
        
        let body = {
            filter: ` AND ID=${FEDERATION_ID}`
        }

        // console.log('body',body)
        // console.log('body',body)
        let res = await apiCallPost('api/federation/get',body);

        // console.log('federeation get res',res);
        // console.log('federeation get res',res);
        if(res.code == 200){
            // setFedDropdownListData(res.data);
            // this.BOD += federationData.PRESIDENT ? federationData.PRESIDENT + "," : "";
            // this.BOD += federationData.IPP ? federationData.IPP + "," : "";
            // this.BOD += federationData.VP1 ? federationData.VP1 + "," : "";
            // this.BOD += federationData.VP2 ? federationData.VP2 + "," : "";
            // this.BOD += federationData.VP3 ? federationData.VP3 + "," : "";

            let data = res.data[0];

            let tempAr = [];
            let defaultSelectedAr = [];
            data.PRESIDENT ? defaultSelectedAr.push(data.PRESIDENT) : null;
            data.SECRETORY ? defaultSelectedAr.push(data.SECRETORY) : null;
            

            data.PRESIDENT ? tempAr.push(data.PRESIDENT) : null;
            data.IPP ? tempAr.push(data.IPP) : null;
            data.VP1 ? tempAr.push(data.VP1) : null;
            data.VP2 ? tempAr.push(data.VP2) : null;
            data.VP3 ? tempAr.push(data.VP3) : null;
            data.SECRETORY ? tempAr.push(data.SECRETORY) : null;
            data.CO_SECRETORY ? tempAr.push(data.CO_SECRETORY) : null;
            data.TREASURER ? tempAr.push(data.TREASURER) : null;
            data.PRO1 ? tempAr.push(data.PRO1) : null;
            data.PRO2 ? tempAr.push(data.PRO2) : null;
            data.CO_ORDINATOR ? tempAr.push(data.CO_ORDINATOR) : null;
            data.SPECIAL_OFFICER1 ? tempAr.push(data.SPECIAL_OFFICER1) : null;
            data.SPECIAL_OFFICER2 ? tempAr.push(data.SPECIAL_OFFICER2) : null;
            data.SPECIAL_OFFICER3 ? tempAr.push(data.SPECIAL_OFFICER3) : null;
            data.SPECIAL_OFFICER4 ? tempAr.push(data.SPECIAL_OFFICER4) : null;
            data.FEDERATION_OFFICER1 ? tempAr.push(data.FEDERATION_OFFICER1) : null;
            data.FEDERATION_OFFICER2 ? tempAr.push(data.FEDERATION_OFFICER2) : null;
            data.FEDERATION_OFFICER3 ? tempAr.push(data.FEDERATION_OFFICER3) : null;
            data.FEDERATION_OFFICER4 ? tempAr.push(data.FEDERATION_OFFICER4) : null;
            data.FEDERATION_OFFICER5 ? tempAr.push(data.FEDERATION_OFFICER5) : null;
            data.FEDERATION_OFFICER6 ? tempAr.push(data.FEDERATION_OFFICER6) : null;
            data.FEDERATION_OFFICER7 ? tempAr.push(data.FEDERATION_OFFICER7) : null;
            data.FEDERATION_OFFICER8 ? tempAr.push(data.FEDERATION_OFFICER8) : null;
            data.FEDERATION_OFFICER9 ? tempAr.push(data.FEDERATION_OFFICER9) : null;
            data.FEDERATION_OFFICER10 ? tempAr.push(data.FEDERATION_OFFICER10) : null;
            data.FEDERATION_OFFICER11 ? tempAr.push(data.FEDERATION_OFFICER11) : null;
            data.FEDERATION_OFFICER12 ? tempAr.push(data.FEDERATION_OFFICER12) : null;
            data.FEDERATION_OFFICER13 ? tempAr.push(data.FEDERATION_OFFICER13) : null;
            data.FEDERATION_OFFICER14 ? tempAr.push(data.FEDERATION_OFFICER14) : null;
            data.FEDERATION_OFFICER15 ? tempAr.push(data.FEDERATION_OFFICER15) : null;


            let commaSeparatedString = tempAr.join();
            let body ={
                filter: ` AND ID IN (${commaSeparatedString})`,
            }
            // console.log('comma',body);
            // console.log('comma',body);
            let memberRes = await apiCallPost('api/member/get',body);

            console.log("memberRes res",memberRes);

            if(memberRes.code === 200){
                setFedDropdownListData(memberRes.data);
                defaultFedDropdownValue.current = {none: defaultSelectedAr, all: tempAr}
                setSelectedFedBOD(defaultSelectedAr);
            }
        }
    } catch (error) {
        console.error('getFederationBODHandler',error);
        
    }
  }


  const getCentralCommAndSpeCommBODHandler = async () => {
    try {
        
        let body = {
            filter: ` AND ID=${FEDERATION_ID}`
        }

        // console.log('body',body)
        // console.log('body',body)
        let res = await apiCallPost('api/federation/get',body);

        // console.log('federeation get res',res);
        // console.log('federeation get res',res);
        if(res.code == 200){
            // setFedDropdownListData(res.data);
            // this.BOD += federationData.PRESIDENT ? federationData.PRESIDENT + "," : "";
            // this.BOD += federationData.IPP ? federationData.IPP + "," : "";
            // this.BOD += federationData.VP1 ? federationData.VP1 + "," : "";
            // this.BOD += federationData.VP2 ? federationData.VP2 + "," : "";
            // this.BOD += federationData.VP3 ? federationData.VP3 + "," : "";

            let data = res.data[0];

            let tempAr = [];
            let defaultSelectedAr = [];
            data.CENTRAL_COMMITTEE1  ? defaultSelectedAr.push(data.CENTRAL_COMMITTEE1 ) : null;
            data.CENTRAL_COMMITTEE2  ? defaultSelectedAr.push(data.CENTRAL_COMMITTEE2 ) : null;
            data.CENTRAL_COMMITTEE3  ? defaultSelectedAr.push(data.CENTRAL_COMMITTEE3 ) : null;
            data.SPECIAL_COMMITTEE1  ? defaultSelectedAr.push(data.SPECIAL_COMMITTEE1  ) : null;
            data.CENTRAL_COMMITTEE2  ? defaultSelectedAr.push(data.CENTRAL_COMMITTEE2 ) : null;
            data.CENTRAL_COMMITTEE3  ? defaultSelectedAr.push(data.CENTRAL_COMMITTEE3 ) : null;
        


            data.CENTRAL_COMMITTEE1  ? tempAr.push(data.CENTRAL_COMMITTEE1 ) : null;
            data.CENTRAL_COMMITTEE2  ? tempAr.push(data.CENTRAL_COMMITTEE2 ) : null;
            data.CENTRAL_COMMITTEE3  ? tempAr.push(data.CENTRAL_COMMITTEE3 ) : null;
            data.SPECIAL_COMMITTEE1  ? tempAr.push(data.SPECIAL_COMMITTEE1  ) : null;
            data.CENTRAL_COMMITTEE2  ? tempAr.push(data.CENTRAL_COMMITTEE2 ) : null;
            data.CENTRAL_COMMITTEE3  ? tempAr.push(data.CENTRAL_COMMITTEE3 ) : null;
   

        


            let commaSeparatedString = tempAr.join();
            let body ={
                filter: ` AND ID IN (${commaSeparatedString})`,
            }
            let memberRes = await apiCallPost('api/member/get',body);

            console.log("memberRes res",memberRes);

            if(memberRes.code === 200){
                setCenCommAndSpeCommDropdownListData(memberRes.data);
                defaultCenCommAndSpecCommDropdownValue.current = {none: defaultSelectedAr, all: tempAr}
                setSelectedCenCommAndSpecComm(defaultSelectedAr);
            }
        }
    } catch (error) {
        console.error('getFederationBODHandler',error);
        
    }
  }

//   console.log('unitDropdownListData',unitDropdownListData);
//   console.log('unitDropdownListData',unitDropdownListData);
//   console.log('unitDropdownListData',unitDropdownListData);
//   console.log('unitDropdownListData',unitDropdownListData);

  const getUnitCommBODHandler = async () => {
    try {
        
        let body = {
            filter: ` AND ID=${UNIT_ID}`
        }

        console.log('body',body)
        console.log('body',body)
        let res = await apiCallPost('api/unit/get',body);

        console.log('unit get res',res);
        if(res.code == 200){
            // setFedDropdownListData(res.data);
            // this.BOD += federationData.PRESIDENT ? federationData.PRESIDENT + "," : "";
            // this.BOD += federationData.IPP ? federationData.IPP + "," : "";
            // this.BOD += federationData.VP1 ? federationData.VP1 + "," : "";
            // this.BOD += federationData.VP2 ? federationData.VP2 + "," : "";
            // this.BOD += federationData.VP3 ? federationData.VP3 + "," : "";

            let data = res.data[0];

            let tempAr = [];
            let defaultSelectedAr = [];
            data.DIRECTOR  ? defaultSelectedAr.push(data.DIRECTOR ) : null;



            data.DIRECTOR   ? tempAr.push(data.DIRECTOR ) : null;
            data.OFFICER1   ? tempAr.push(data.OFFICER1 ) : null;
            data.OFFICER2   ? tempAr.push(data.OFFICER2 ) : null;
            data.VP   ? tempAr.push(data.VP   ) : null;

   
            let commaSeparatedString = tempAr.join();
            let body ={
                filter: ` AND ID IN (${commaSeparatedString})`,
            }
            console.log('comma',body);
            console.log('comma',body);
            let memberRes = await apiCallPost('api/member/get',body);

            console.log("memberRes res",memberRes);

            if(memberRes.code === 200){
                setUnitDropdownListData(memberRes.data);
                defaultUnitDropdownValue.current = {none: defaultSelectedAr, all: tempAr}
                setSelectedUnit(defaultSelectedAr);
            }
        }
    } catch (error) {
        console.error('getFederationBODHandler',error);
        
    }
  }


  const getGroupBODHandler = async () => {
    try {
        
        let body = {
            filter: ` AND ID=${GROUP_ID}`
        }

        console.log('body',body)
        console.log('body',body)
        let res = await apiCallPost('api/group/get',body);

        console.log('group get res',res);
        console.log('group get res',res);
        console.log('group get res',res);
        if(res.code == 200){
            // setFedDropdownListData(res.data);
            // this.BOD += federationData.PRESIDENT ? federationData.PRESIDENT + "," : "";
            // this.BOD += federationData.IPP ? federationData.IPP + "," : "";
            // this.BOD += federationData.VP1 ? federationData.VP1 + "," : "";
            // this.BOD += federationData.VP2 ? federationData.VP2 + "," : "";
            // this.BOD += federationData.VP3 ? federationData.VP3 + "," : "";

            let data = res.data[0];

            let tempAr = [];
            let defaultSelectedAr = [];
            data.PRESIDENT  ? defaultSelectedAr.push(data.PRESIDENT  ) : null;



            data.PRESIDENT    ? tempAr.push(data.PRESIDENT  ) : null;
            data.VPI    ? tempAr.push(data.VPI  ) : null;
            data.VPE    ? tempAr.push(data.VPE  ) : null;
            data.SECRETORY    ? tempAr.push(data.SECRETORY  ) : null;
            data.TREASURER     ? tempAr.push(data.TREASURER   ) : null;
            data.DIRECTOR1     ? tempAr.push(data.DIRECTOR1   ) : null;
            data.DIRECTOR2    ? tempAr.push(data.DIRECTOR2  ) : null;
            data.DIRECTOR3    ? tempAr.push(data.DIRECTOR3  ) : null;
            data.DIRECTOR4    ? tempAr.push(data.DIRECTOR4  ) : null;
            data.DIRECTOR5    ? tempAr.push(data.DIRECTOR5  ) : null;
            
            data.VP   ? tempAr.push(data.VP   ) : null;

   
            let commaSeparatedString = tempAr.join();
            let body ={
                filter: ` AND ID IN (${commaSeparatedString})`,
            }
            console.log('comma',body);
            console.log('comma',body);
            let memberRes = await apiCallPost('api/member/get',body);

            console.log("memberRes res",memberRes);

            if(memberRes.code === 200){
                setGroupCurrentDropdownListData(memberRes.data);
                defaultGroupCurrentDropdownValue.current = {none: defaultSelectedAr, all: tempAr}
                setSelectedGroupCurrent(defaultSelectedAr);
            }
        }
    } catch (error) {
        console.error('getFederationBODHandler',error);
        
    }
  }

  const newGroupBODGetCall = async () => {
    try {
      let currentMonth = new Date().getMonth() + 1;
      let currentYear = new Date().getFullYear();
      if (currentMonth <= 3) {
        currentYear = currentYear - 1 + 1;
        CURRENT_YEAR = currentYear - 1 + 1;
      } else {
        currentYear = currentYear + 1;
        CURRENT_YEAR = currentYear + 1;
      }

      let body = {
        GROUP_ID: item.GROUP_ID,
        YEAR: currentYear,
      };
      let res = await apiCallPost('api/groupBODStatus/newGroupBOD', body);
      console.log('newGroupBODGetCall res', res);
      if (res.code == 200) {
        // setNewGroupBod(res.data[0]);
        setNewGroupBod(res.data);
        // setSelectedGroupNew(defaultGroupCurrentDropdownValue.current.all({none: "", all: }))
      }
    } catch (error) {
      console.log('newGroupBOD error', error);
    }
  };

  function getUrlExtension(url) {
    return url.split(/[#?]/)[0].split(".").pop().trim();
  }

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <Header2 title="Send For Approval" onBack={onClose} />

        {editorModal && (
          <Editor2
            description={description}
            setDescription={setDescription}
            GROUP_NAME={GROUP_NAME}
            CURRENT_YEAR={CURRENT_YEAR}
            // topLeftLetterHeadID={topLeftLetterHeadID}
            onClose={() => setEditorModal(false)}
          />
        )}

        <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 10}}>
          {/* Tile Design */}
          {
          //  newGroupBod.length > 0 && 
          newGroupBod.map((item, index) => {
            return (
              <STATIC_TILE key={`index${index}`} item={item} index={index} />
            );
          })}

          <Text style={styles.textLableStyle}>Subject</Text>
          <TextInput
              onChangeText={e => {
                setSubject(e);
              }}
            placeholder="Enter Subject"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={500}
            multiline={true}
            numberOfLines={3}
              value={subject}
            style={{
              height: 76,
              backgroundColor: '#fff',
              width: '100%',
              borderWidth: 1,
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              paddingHorizontal: 10,
              textAlignVertical: 'top',
              color: '#000',
            }}
          />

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

          <Spacer />

          {/* Attachments */}
          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              borderRadius: BORDER_RADIUS,
              padding: 10,
            }}>
            <Text style={styles.textLableStyle}>Attachments</Text>

            <View style={{flexDirection: 'row'}}>
              <Text style={{color: '#000'}}>•</Text>
              <Text  onPress={() => {newBODListDownload(pdfList)}} 
              style={{color: '#1890ff', marginLeft: 10, marginBottom: 8}}>
                New BOD List
              </Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Text style={{color: '#000'}}>•</Text>
              <Text
              onPress={() => {oldBODListDownload(pdfList)}} 
              style={{color: '#1890ff', marginLeft: 10, marginBottom: 8}}>
                Old BOD List
              </Text>
            </View>
            <View style={{flexDirection: 'row'}}>
              <Text style={{color: '#000'}}>•</Text>
              <Text
              onPress={() => {mailingListDownload(pdfList)}}
              style={{color: '#1890ff', marginLeft: 10, marginBottom: 8}}>
                Mailing List
              </Text>
            </View>
          </View>

          <Spacer />

          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Federation BOD Members</Text>
              {/* Switch */}
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                  marginLeft: 10,
                }}>
                <Switch
                  value={fedBODSwitch}
                  onValueChange={value => {
                    // set
                    setFedBODSwitch(value)
                    if(value == true)
                    setSelectedFedBOD(defaultFedDropdownValue.current.all);
                    else 
                    setSelectedFedBOD(defaultFedDropdownValue.current.none);
                }
                }
                />
                <Text style={styles.textLableStyle}>
                  {fedBODSwitch ? 'All' : 'None'}
                </Text>
              </View>
            </View>
            <View style={styles.container}>
              <MultiSelect
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                search
                data={fedDropdownListData}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Federation"
                searchPlaceholder="Search..."
                value={selectedFedBOD}
                onChange={item => {
                  setSelectedFedBOD(item);
                }}
                //   renderLeftIcon={() => (
                //     <AntDesign
                //       style={styles.icon}
                //       color="black"
                //       name="Safety"
                //       size={20}
                //     />
                //   )}
                selectedStyle={styles.selectedStyle}
              />
            </View>
          </View>

          <Spacer />

          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Unit BOD Members</Text>
              {/* Switch */}
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                  marginLeft: 10,
                }}>
                <Switch
                  value={unitBODSwitch} //setUnitBODSwitch
                  onValueChange={value => {
                    // set
                    setUnitBODSwitch(value)
                    if(value == true){
                        console.log('aallll log',defaultUnitDropdownValue.current.all);
                        setSelectedUnit(defaultUnitDropdownValue.current.all);

                    }
                    else {
                        console.log('none log',defaultUnitDropdownValue.current.none);
                        setSelectedUnit(defaultUnitDropdownValue.current.none);

                    }
                }
                }
                />
                <Text style={styles.textLableStyle}>
                  {unitBODSwitch ? 'All' : 'None'}
                </Text>
              </View>
            </View>
            <View style={styles.container}>
              <MultiSelect
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                search
                data={unitDropdownListData}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Unit"
                searchPlaceholder="Search..."
                value={selectedUnit}
                onChange={item => {
                    setSelectedUnit(item);
                }}
                //   renderLeftIcon={() => (
                //     <AntDesign
                //       style={styles.icon}
                //       color="black"
                //       name="Safety"
                //       size={20}
                //     />
                //   )}
                selectedStyle={styles.selectedStyle}
              />
            </View>
          </View>

          <Spacer />

          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Group's Current BOD</Text>
              {/* Switch */}
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                  marginLeft: 10,
                }}>
                <Switch
                  value={groupCurrentBODSwitch}
                  onValueChange={value => {
                    // set
                    setGroupCurrentBODSwitch(value)
                    if(value == true){
                        console.log('aallll log',defaultGroupNewDropdownValue.current.all);
                        setSelectedGroupCurrent(defaultGroupNewDropdownValue.current.all);

                    }
                    else {
                        console.log('none log',defaultGroupNewDropdownValue.current.none);
                        setSelectedGroupCurrent(defaultGroupNewDropdownValue.current.none);

                    }
                }
                }
                />
                <Text style={styles.textLableStyle}>
                  {groupCurrentBODSwitch ? 'All' : 'None'}
                </Text>
              </View>
            </View>
            <View style={styles.container}>
              <MultiSelect
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                search
                data={groupCurrentDropdownListData}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Group"
                searchPlaceholder="Search..."
                value={selectedGroupCurrent}
                onChange={item => {
                    setSelectedGroupCurrent(item);
                }}
                //   renderLeftIcon={() => (
                //     <AntDesign
                //       style={styles.icon}
                //       color="black"
                //       name="Safety"
                //       size={20}
                //     />
                //   )}
                selectedStyle={styles.selectedStyle}
              />
            </View>
          </View>

          <Spacer />

          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Group's New BOD</Text>
              {/* Switch */}
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                  marginLeft: 10,
                }}>
                <Switch
                  value={groupNewBODSwitch}
                  onValueChange={value => {
                    // set
                    setGroupNewBODSwitch(value)
                    if(value == true){
                        console.log('aallll log',defaultGroupCurrentDropdownValue.current.all);

                        let allID = newGroupBod.map((item, index) => {
                            return (item.ID)
                        })
                        setSelectedGroupNew(allID);

                        // setSelectedGroupNew(defaultGroupCurrentDropdownValue.current.all);

                    }
                    else {
                        console.log('none log',defaultGroupCurrentDropdownValue.current.none);
                        setSelectedGroupNew([]);
                        // setSelectedGroupNew(defaultGroupCurrentDropdownValue.current.none);

                    }
                }
                }
                />
                <Text style={styles.textLableStyle}>
                  {groupNewBODSwitch ? 'All' : 'None'}
                </Text>
              </View>
            </View>
            <View style={styles.container}>
              <MultiSelect
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                search
                data={newGroupBod}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Group"
                searchPlaceholder="Search..."
                value={selectedGroupNew}
                onChange={item => {
                  setSelectedGroupNew(item);
                }}
                //   renderLeftIcon={() => (
                //     <AntDesign
                //       style={styles.icon}
                //       color="black"
                //       name="Safety"
                //       size={20}
                //     />
                //   )}
                selectedStyle={styles.selectedStyle}
              />
            </View>
          </View>

          <Spacer />

          <View
            style={{
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              padding: 10,
              borderRadius: BORDER_RADIUS,
            }}>
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              <Text style={styles.textLableStyle}>
                Central Committee, Special Committee Members
              </Text>
              {/* Switch */}
              <View
                style={{
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                  marginLeft: 10,
                }}>
                <Switch
                  value={cenCommAndSpecCommBODSwitch}
                  onValueChange={value => {
                    // set
                    setCenCommAndSpecCommBODSwitch(value)
                    if(value == true)
                    setSelectedCenCommAndSpecComm(defaultCenCommAndSpecCommDropdownValue.current.all);
                    else 
                    setSelectedCenCommAndSpecComm(defaultCenCommAndSpecCommDropdownValue.current.none);
                }
                }
                />
                <Text style={styles.textLableStyle}>
                  {cenCommAndSpecCommBODSwitch ? 'All' : 'None'}
                </Text>
              </View>
            </View>
            <View style={styles.container}>
              <MultiSelect
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                search
                data={cenCommAndSpeCommDropdownListData}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Committee Members"
                searchPlaceholder="Search..."
                value={selectedCenCommAndSpecComm}
                onChange={item => {
                //   setSelectedFedBOD(item);
                setSelectedCenCommAndSpecComm(item);
                }}
                //   renderLeftIcon={() => (
                //     <AntDesign
                //       style={styles.icon}
                //       color="black"
                //       name="Safety"
                //       size={20}
                //     />
                //   )}
                selectedStyle={styles.selectedStyle}
              />
            </View>
          </View>

          <Spacer />

          <Text style={styles.textLableStyle}>Remark</Text>
          <TextInput
              onChangeText={e => {
                setRemark(e)
              }}
            placeholder="Enter Remark"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={1000}
            multiline={true}
            numberOfLines={3}
            value={remark}
            style={{
              height: 96,
              backgroundColor: '#fff',
              width: '100%',
              borderWidth: 1,
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              paddingHorizontal: 10,
              textAlignVertical: 'top',
              color: '#000',
              fontFamily: 'Poppins-Regular',
            }}
          />
        </ScrollView>


    {/* Bottom Buttons */}
        <View style={{flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 10, borderTopColor: BOX_BORDER_COLOR, borderTopWidth: 1}}>
          <TouchableOpacity
          onPress={onClose}
            style={{
              padding: 10,
              borderWidth: 1,
              borderColor: BOX_BORDER_COLOR,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: BORDER_RADIUS,
              flex:1,
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={approveHandler}
            style={{
              padding: 10,
              backgroundColor: '#1890ff',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: BORDER_RADIUS,
              flex:1,
              marginHorizontal: 10
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Approve
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={rejectHandler}
            style={{
              padding: 10,
              backgroundColor: '#1890ff',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: BORDER_RADIUS,
              flex:1,
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Reject
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default CheckModal;

const styles = StyleSheet.create({
  textLableStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR,
  },
  container: {padding: 0, backgroundColor: '#fff'},
  dropdown: {
    height: 50,
    padding: 10,
    borderWidth: 1,
    borderColor: BOX_BORDER_COLOR,
    borderRadius: BORDER_RADIUS,
    backgroundColor: '#fff'
  },
  placeholderStyle: {
    fontSize: 16,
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
