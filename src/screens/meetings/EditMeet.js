import {ActivityIndicator, Alert, Image, StyleSheet, Text, View, FlatList} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Header2 from '../../components/Header2';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ScrollView} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {TextInput} from 'react-native';
import moment from 'moment';
import {
  apiCallPost,
  apiCallPut,
  apiUpload,
  apiUploadImagination,
  apiUploadPdf,
} from '../../services/Services';
import Feather from 'react-native-vector-icons/Feather';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../constants/Constants';
import {androidCameraPermission} from '../../permissions/permissions';
import DocumentPicker from 'react-native-document-picker';
import FullScreenLoader from '../../components/FullScreenLoader';
import {toast} from '../../global/GlobalFunctions';
import DeviceInfo from 'react-native-device-info';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import ImagePicker from 'react-native-image-crop-picker';
import  Editor2  from '../circulars/Editor2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CheckBox, Switch } from 'react-native-elements';
import { Dropdown, MultiSelect } from 'react-native-element-dropdown';
import ReactNativeCalendarEvents from 'react-native-calendar-events';
import CalendarModal from './CalendarModal';

const Spacer = () => <View style={{height: 14}} />;

const MEETING_TYPE_DROP_DATA = [{NAME: 'BOD', ID: 'B'}, {NAME: 'General', ID: 'G'}, {NAME: 'Other', ID: 'O'}];

const HOSTING_LEVEL = [
  {NAME: 'Unit Level', ID: 'U'},
  {NAME: 'Federation Level', ID: 'F'},
];

const EditMeet = ({navigation}) => {
  let route = useRoute();
  // console.log('reoute', route);
  // console.log('reoute params', route.params);
  const maxTry = useRef(0);

  const [meetData, setMeetData] = useState({
    date: new Date(),
    venue: '',
    fromTime: '',
    toTime: '',
    subjet: '',
    agenda: '',
    minutes: '',
    pdf1: '',
    pdf2: '',
    photo1: '',
    photo1Uri: '',
    photo2: '',
    photo2Uri: '',
    photo3: '',
    photo3Uri: '',
    photo4: '',
    photo4Uri: '',
    photo5: '',
    photo5Uri: '',
    description1: '',
    description2: '',
    description3: '',
    description4: '',
    description5: '',
    selectedMeetingType: 'G'
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [host, setHost] = useState(false);
  const [search, setSearch] = useState({loading: false, text: '', data: []});
  const [selected, setSelected] = useState([]);
  const [programmeData, setProgrammeData] = useState({ data:[], loading: false});
  const [selectedProgramme, setSelectedProgramme] = useState('');
  const [selectedHostingLevel, setSelectedHostingLevel] = useState(''); 

  const [agenda,setAgenda] = useState('');
  const [agendaModal, setAgendaModal] = useState(false);

  const [minute,setMinute] = useState('');
  const [minuteModal, setMinuteModal] = useState(false);

  const [loader, setLoader] = useState(false);

  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    defaultFromTime: true,
    toTime: false,
    defaultToTime: true,
  });

  const [radioIndicator, setRadioIndicator] = useState('P');
  const [multiSelected, setMultiSelected] = useState([]);
  const [groupLoader, setGroupLoader] = useState(false);
  const [shareWithin, setShareWithin] = useState(false);
  const [unitsData, setUnitsData] = useState([]);
  const [groupsData, setGroupsData] = useState([]);
  const [federationsData, setFederationsData] = useState([]);

  const [calendarModal, setCalendarModal] = useState({visible: false, forWhich: null});

  console.log('fromTime :::::::', route.params.item);
  useEffect(() => {
    getUnits();
    getGroups();
    getFederations();
    setMeetData({
      ...meetData,
      venue: route.params.item.VENUE,
      subjet: route.params.item.MEETING_SUB,
      agenda: route.params.item.AGENDA,
      minutes: route.params.item.MINUTES ==  "-" ? "" : route.params.item.MINUTES,
      date: route.params.item.DATE,
      selectedMeetingType:  (route.params.item.TYPE_OF_MEET != null && route.params.item.TYPE_OF_MEET != undefined ) ? route.params.item.TYPE_OF_MEET : "G",
      // fromTime: new Date(moment('2000-11-07 ' + route.params.item.FROM_TIME).format('YYYY-MM-DD hh:mm:ss')),
      // toTime:  new Date(moment('2000-11-07 ' + route.params.item.TO_TIME).format('YYYY-MM-DD hh:mm:ss')),

      fromTime:
        // route.params.item.FROM_TIME,
        new Date(
          moment('11-01-2000' + ' ' + route.params.item.FROM_TIME).format(
            'YYYY-MM-DD HH:mm:ss',
          ),
        ),
      toTime:
        //  route.params.item.TO_TIME
        new Date(
          moment('11-01-2000' + ' ' + route.params.item.TO_TIME).format(
            'YYYY-MM-DD HH:mm:ss',
          ),
        ),
    });

    setAgenda(route.params.item.AGENDA);
    setMinute(route.params.item.MINUTES ==  "-" ? "" : route.params.item.MINUTES);

    if(route.params.item.IS_HOSTED == 1){
      getHostGroups('',route.params.item.HOSTED_BY_GROUP_IDS);

      getProgramm();
      setHost(true);
    setHost(route.params.item.IS_HOSTED == 1 ? true : false );
      setSelectedHostingLevel(route.params.item.HOSTING_LEVEL);
      setSelectedProgramme(route.params.item.HOSTED_PROGRAMME_ID);
      // setSelected(route.params.item.HOSTED_BY_GROUP_IDS.split(',').map(item => parseInt(item)));
    }


  }, []);

  const getFederations = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    var federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND ID=' + user.FEDERATION_ID;
    }

    var unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter =
        ' AND ID=(SELECT FEDERATION_ID FROM unit_master WHERE ID=' +
        user.UNIT_ID +
        ')';
    }

    var groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter =
        ' AND ID=(SELECT FEDERATION_ID FROM unit_master WHERE ID=(SELECT UNIT_ID FROM group_master WHERE ID=' +
        user.GROUP_ID +
        '))';
    }

    var homeFederationFilter = '';

    if (this.federationID == 0 && this.unitID == 0 && this.groupID == 0) {
      homeFederationFilter = ' AND ID=' + memberGetUser.FEDERATION_ID;
    }

    let res = await apiCallPost('api/federation/get', {
      filter:
        ' AND STATUS=1' +
        federationFilter +
        unitFilter +
        groupFilter +
        homeFederationFilter,
    });
    setFederationsData(res.data);
  };

  const getUnits = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    let federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND FEDERATION_ID=' + user.FEDERATION_ID;
    }

    let unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter = ' AND ID=' + user.UNIT_ID;
    }

    let groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter =
        ' AND ID=(SELECT UNIT_ID FROM group_master WHERE ID=' +
        user.GROUP_ID +
        ')';
    }

    let homeUnitFilter = '';

    if (user.FEDERATION_ID == 0 && user.UNIT_ID == 0 && user.GROUP_ID == 0) {
      homeUnitFilter = ' AND ID=' + memberGetUser.UNIT_ID;
    }

    let res = await apiCallPost('api/unit/get', {
      filter:
        ' AND STATUS=1' +
        federationFilter +
        unitFilter +
        groupFilter +
        homeUnitFilter,
    });
    setUnitsData(res.data);
    // console.log("get unit ",res)
  };

  const getGroups = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    var federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND FEDERATION_ID=' + user.FEDERATION_ID;
    }

    var unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter = ' AND UNIT_ID=' + user.UNIT_ID;
    }

    var groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter = ' AND ID=' + user.GROUP_ID;
    }

    var homeGroupFilter = '';

    if (user.FEDERATION_ID == 0 && user.UNIT_ID == 0 && user.GROUP_ID == 0) {
      homeGroupFilter = ' AND ID=' + memberGetUser.GROUP_ID;
    }

    let fil =
      ' AND STATUS=1' +
      federationFilter +
      unitFilter +
      groupFilter +
      homeGroupFilter;
    setGroupLoader(true);
    let res = await apiCallPost('api/group/get', {
      // filter: ' AND ID=' + str,
      filter: fil,
    });
    console.log('get group ', res.code);
    console.log('get group ', res.count);

    setGroupsData(res.data);
    setGroupLoader(false);
  };

  const _updateMeetHandler = async (forWhich) => {

    try {

      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      console.log('resMemAsy', memberGetUser);

      if (meetData.venue === '') {
        toast('Please Enter Venue');
        return;
      } else if (meetData.fromTime === '') {
        toast('Please Enter From Time');
        return;
      } else if (meetData.toTime === '') {
        toast('Please Enter To Time');
        return;
      } else if (meetData.subjet === '') {
        toast('Please Enter Subject');
        return;
      } else if (agenda === '') {
        toast('Please Enter Agenda');
        return;
      } 

      if(host){
        if(selectedProgramme == ''){
          toast("Please select Programme Type");
          return;
        }else if(selected.length == 0){
          toast("Please select Hosted By Group");
          return;
        }else if(selectedHostingLevel == ''){
          toast("Please select Hosting Level");
          return;
        }
      }

      // else if (meetData.minutes === '') {
      //   toast('Please Enter Minutes');  
      //   return;
      // }

      if (route.params.from === 'uploadMinutes') {
        if (minute === '') {
          toast('Please Enter Minutes');
          return;
        }
      }


      setShowUpdateBtn(false);
      let body = {
        AGENDA: agenda,
        ARCHIVE_FLAG: route.params.item.ARCHIVE_FLAG,
        CLIENT_ID: 1,
        CREATED_MODIFIED_DATE: route.params.item.CREATED_MODIFIED_DATE,
        CREATOR_ID: route.params.item.CREATOR_ID,
        CREATOR_NAME: route.params.item.CREATOR_NAME,
        DATE: moment(meetData.date).format('YYYY-MM-DD'),
        DESCRIPTION1: meetData.description1,
        DESCRIPTION2: meetData.description2,
        DESCRIPTION3: meetData.description3,
        DESCRIPTION4: meetData.description4,
        DESCRIPTION5: meetData.description5,
        FEDERATION_ID: route.params.item.FEDERATION_ID,
        FEDERATION_NAME: route.params.item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: route.params.item.FEDERATION_SHORT_NAME,
        // FROM_TIME: moment(meetData.fromTime)
        //   .utcOffset('+05:30')
        //   .format('HH:mm:ss'),
        // TO_TIME: moment(meetData.toTime).utcOffset('+05:30').format('HH:mm:ss'),
        FROM_TIME: moment(meetData.fromTime).format('HH:mm:ss'),
        GROUP_ID: route.params.item.GROUP_ID,
        GROUP_NAME: route.params.item.GROUP_NAME,
        GROUP_SHORT_NAME: route.params.item.GROUP_SHORT_NAME,
        ID: route.params.item.ID,
        INVITEES: route.params.item.INVITEES,
        IS_ATTENDANCE_MARKED: route.params.item.IS_ATTENDANCE_MARKED,
        IS_DELETED: route.params.item.IS_DELETED,
        IS_INVITION_SEND: route.params.item.IS_INVITION_SEND,
        MEETING_ATTENDANCE: route.params.item.MEETING_ATTENDANCE,
        MEETING_NUMBER: route.params.item.MEETING_NUMBER,
        MEETING_SUB: meetData.subjet,
        MINUTES: minute,
        PDF1: meetData.pdf1,
        PDF2: meetData.pdf2,
        PHOTO1: meetData.photo1,
        PHOTO2: meetData.photo2,
        PHOTO3: meetData.photo3,
        PHOTO4: meetData.photo4,
        PHOTO5: meetData.photo5,
        READ_ONLY: route.params.item.READ_ONLY,
        STATUS: forWhich == 'D' ? 'D' : 'P' ,
        TO_TIME:moment(meetData.toTime).format('HH:mm:ss'),
        TYPE_ID: "0",
        TYPE_OF_MEET: meetData.selectedMeetingType,
        UNIT_ID: route.params.item.UNIT_ID,
        UNIT_NAME: route.params.item.UNIT_NAME,
        UNIT_SHORT_NAME: route.params.item.UNIT_SHORT_NAME,
        VENUE: meetData.venue,
        WEB_LATEST_NEWS_STATUS: route.params.item.WEB_LATEST_NEWS_STATUS,
        WEB_MEETING_STATUS: route.params.item.WEB_MEETING_STATUS,


        // SUPPORT_KEY: global.support_key,
        IS_HOSTED: host,
        GROUP_ID_TO_SHOW: route.params.item.GROUP_ID,
        FEDERATION_ID_TO_SHOW: route.params.item.FEDERATION_ID,
        UNIT_ID_TO_SHOW: route.params.item.UNIT_ID,
      };

      if(host){
        body.HOSTED_PROGRAMME_ID = selectedProgramme
        body.HOSTED_BY_GROUP_IDS = selected.map(item => item.ID).toString()
        body.HOSTING_LEVEL = selectedHostingLevel
      }

      console.log('\n\n\n\n\neeeeeeeeeeeeeeeeeeeeeebody', body);

      // return;
      let res = await apiCallPut('api/groupMeeting/update', body);

      console.log('\n\n\n\n\napi namemmmmmmmmmmmmmm');
      console.log('\n\n\n\n\nres', res);
      if (res.code === 200) {
        toast('Meeting Updated Successfully');
        setCalendarModal({ visible: false, forWhich: null});
        navigation.goBack();
      } else {
        toast('Something went wrong');
      }
    } catch (error) {
      console.warn('error while updating meet', error);
    } finally {
      setCalendarModal({ visible: false, forWhich: null});
      setShowUpdateBtn(true);
    }
  };

  // console.log('meetData', meetData); 
  
  // let a = await DeviceInfo.getUniqueId();
  // let a = getDeviceId();
  // console.log("\n\ndevices iddddsfdfsdfsdfsdfddddddd",a);
  // console.log(global.deviceid);
  const _pdfSelector = async pdfNumber => {
    try {
      // let permissionStatus = androidCameraPermission();

      // if (permissionStatus) {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });

      console.log('single pick', res);
      setLoader(true);
      let pdfRes = await apiUploadPdf('upload/groupMeeting', res, "GM");
      if (pdfRes.code === 200) {
        console.log('pdfRes', pdfRes);
        pdfNumber === 1
          ? setMeetData({...meetData, pdf1: pdfRes.name})
          : setMeetData({...meetData, pdf2: pdfRes.name});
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
        _pdfSelector(pdfNumber)
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const _photoSelector = async (photoNumber, image) => {
    try {
      setLoader(true);
      let photoRes = await apiUploadImagination('upload/groupMeeting', image, "GM");
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
        if (photoNumber === 1) {
          setMeetData({
            ...meetData,
            photo1: photoRes.name,
            photo1Uri: image.path,
          });
        } else if (photoNumber === 2) {
          setMeetData({
            ...meetData,
            photo2: photoRes.name,
            photo2Uri: image.path,
          });
        } else if (photoNumber === 3) {
          setMeetData({
            ...meetData,
            photo3: photoRes.name,
            photo3Uri: image.path,
          });
        } else if (photoNumber === 4) {
          setMeetData({
            ...meetData,
            photo4: photoRes.name,
            photo4Uri: image.path,
          });
        }else if (photoNumber === 5) {
          setMeetData({
            ...meetData,
            photo5: photoRes.name,
            photo5Uri: image.path,
          });
        }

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
        console.warn('error in _photoSelector ',err);
        maxTry.current = maxTry.current + 1;


        if(maxTry.current <= 5){
        _photoSelector(photoNumber, image);
        }

      if(maxTry.current >= 6){
        toast('Not Able to Select Image Successfully Try Again');
      }
        // alert('Not Successfully Selected Please Select It Again');//////++++++++
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;
      // }
    } finally {
      setLoader(false);
    }
  };


  const newPhotoSelector = async (number) => {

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
              width: 300,
              height: 400,
              mediaType: 'photo',
              // compressImageMaxHeight: 1280,
              // compressImageMaxWidth: 720,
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
              width: 300,
              height: 400,
              mediaType: 'photo',
              // compressImageMaxHeight: 1280,
              // compressImageMaxWidth: 720,
              // compressImageQuality: 0.9
              // cropping: true,  
            }).then(async image => {
              console.log('\n\n\n\nimage from camera', image);
              await _photoSelector(number, image);
            });
          },
        },
      ],
    );

  }

  const setCalendarEvent = () => {
    const date = new Date();
    const newDate = new Date(date);
      newDate.setHours(newDate.getHours() + 2); 

      console.log('member',meetData);

      try {

        let lastTry = new Date(meetData.date);
        console.log('lastTry',lastTry);

          ReactNativeCalendarEvents.saveEvent("Sahil Event", {
          calendarId: '3',
          startDate: lastTry.toISOString(),
          endDate: lastTry.toISOString(),
          location: meetData.venue,
          description: meetData.subjet
        }).then((value) => {
          console.log('Event Id--->', value);
        }).catch((error) => {
          console.log(' Did Not work Threw an error --->',error)
        })
      } catch (error) {
        console.warn('2nd attempt', error);
      }


     
  }

  const getProgramm = async () => {
    try {
      setProgrammeData((prevState) => ({...prevState, loading: true}));
      let res = await apiCallPost('api/programmeType/get',{filter: ` AND STATUS=1`});
      if(res.code == 200){
        setProgrammeData({data:res.data, loading: false});
      }
    } catch (error) {
      console.warn('getProgam method',error);
    }
  }

  const getHostGroups = async (text, groupIdString) => {
    try {
      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      // console.log('resMemAsy', memberGetUser);
      // return;

      // let fil = ' AND STATUS=1' + ` AND NAME LIKE '%${text}%'`
      // +
      // federationFilter +
      // unitFilter +
      // groupFilter +
      // homeGroupFilter
      let fil = ''

      if(groupIdString){
        fil = ` AND ID IN (${groupIdString})`;
      }

      let normalfil = ` AND STATUS=1 AND NAME LIKE '%${text}%' AND FEDERATION_ID=${memberGetUser.FEDERATION_ID} AND UNIT_ID=${memberGetUser.UNIT_ID}`

      let body = {
        filter: groupIdString ? fil : normalfil
        // filter: fil,
      };
      console.log('body of group get :', body);
      let res = await apiCallPost('api/group/get', body);
      console.log('getHostroups res', res.data.length);
      if (res.code == 200) {
        if(groupIdString){
          setSelected(res.data);
        }else{
          setSearch(prevState => {
            return {
              ...prevState,
              data: res.data,
            };
          });
        }

      }
    } catch (error) {
      console.warn('getHostGroups method', error);
    }
  };

  return (  
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header2 title="Edit Meeting" onBack={() => navigation.goBack()} />
      {agendaModal && (
          <Editor2
            description={agenda}
            setDescription={setAgenda}
            onClose={() => setAgendaModal(false)}
          />
        )}
      {minuteModal && (
          <Editor2
            description={minute}
            setDescription={setMinute}
            onClose={() => setMinuteModal(false)}
          />
        )}
      {loader && <FullScreenLoader />}
      <ScrollView keyboardShouldPersistTaps="always" contentContainerStyle={{padding: 10}}>

          {/* Host Container */}
          <View>
            <View style={{alignSelf: 'flex-start', flexDirection: 'row'}}>
              <Text style={styles.hostTextStyle}>Host</Text>
              {/* {groupLoader && (
                    <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />
                  )} */}

              <Switch value={host} 
              onValueChange={value => {
                setHost(value);
                if(value == true){
                  getProgramm();
                }
                }} />
              <Text style={styles.textLableStyle}>{host ? 'Yes' : 'No'}</Text>
            </View>
          </View>

          <Spacer />

          { host ?  <View>
          <View>
            <Text style={styles.textLableStyle}>Hosting Level</Text>
            <View
              style={{
                borderWidth: 1,
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
              }}>
              <Dropdown
                style={[styles.dropdown, {flex: 1}]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                itemTextStyle={styles.itemTextStyle}
                data={HOSTING_LEVEL}
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Hosting Level"
                searchPlaceholder="Search..."
                value={selectedHostingLevel}
                onChange={item => {
                  console.log('hosting level type dropdown', item);
                  setSelectedHostingLevel(item.ID);
                }}
              />
            </View>
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>
              Hosted By(Type Here to Search Groups)
            </Text>

            <TextInput
              placeholder="Type Here to Search Groups"
              value={search.text}
              style={{borderWidth: 1, borderColor: BOX_BORDER_COLOR , borderRadius: BORDER_RADIUS, paddingHorizontal: 7, marginBottom: 7, color: '#000'}}
              onChangeText={e => {
                if(e.length <= 2){
                  setSearch({...search, text: e, data: []})
                }else setSearch({...search, text: e});

                if (e.length >= 3) {
                  getHostGroups(e);
                }
              }}
            />

            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
            {selected.map((item) => 
                <TouchableOpacity
                onPress={() => {
                  let filteredList = selected.filter((listItem) => listItem.ID != item.ID);
                  setSelected(filteredList);
                }}
                style={{
                  flexDirection: 'row',
                  borderWidth: 1,
                  borderColor: SECONDARY_TEXT_COLOR,
                  padding: 7,
                  alignItems: 'center',
                  marginRight: 7,
                  marginBottom: 7,
                  borderRadius: 7
                }}
                >
                  <Text style={{fontFamily: 'Poppins-Regular', color: SECONDARY_TEXT_COLOR, fontSize: 12, marginRight: 7}}>{item.NAME}</Text>
                  <AntDesign name="closecircleo" color={SECONDARY_TEXT_COLOR}  />
                </TouchableOpacity>)}
            </View>

            {search.data.length >= 1 ? (
              <View
                style={{
                  flex: 1,
                  borderWidth: 1, 
                  borderColor: SECONDARY_TEXT_COLOR,
                  padding: 7,
                  borderRadius: 7,
                  maxHeight: '40%'
                }}>

<ScrollView horizontal style={{flex: 1, }} >
                <FlatList
                data={search.data}
                nestedScrollEnabled
                showsVerticalScrollIndicator={false}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                    onPress={() => {
                      let isAlreadyAdded = selected.find((elem) => elem.ID == item.ID);
                      if(isAlreadyAdded){
                        toast("Already Selected");
                        return
                      }
                      setSelected((prevState) => [...prevState, item]);
                    }}
                     style={{
                      flexDirection: 'row',
                      // borderWidth: 1,
                      // borderColor: SECONDARY_TEXT_COLOR,
                      padding: 7,
                      alignItems: 'center'
                    }}>
                      <Text style={{fontFamily: 'Poppins-Regular', color: SECONDARY_TEXT_COLOR, fontSize: 12, marginRight: 7}}>{item.NAME}</Text>
                      </TouchableOpacity>
                  )
                }}
                />
</ScrollView>
              </View>
            ) : null}

          </View>

          {/* <Spacer /> */}

          {/* Programme Type */}
          <View>
            <Text style={styles.textLableStyle}>Programme Type</Text>
            <View
              style={{
                borderWidth: 1,
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
                flexDirection: 'row'
              }}>
              <Dropdown
                style={[styles.dropdown, {flex: 1}]}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                itemTextStyle={styles.itemTextStyle}
                data={programmeData.data}
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Programme Type"
                searchPlaceholder="Search..."
                value={selectedProgramme}
                onChange={item => {
                  console.log('programme type dropdown', item.ID);
                  setSelectedProgramme(item.ID);
                }}
              />
              { programmeData.loading &&  <ActivityIndicator size='small' />}
            </View>
          </View>

          <Spacer />

          </View> : null }


        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1, marginRight: 10}}>
            <Text style={styles.textLableStyle}>Date</Text>
            <TouchableOpacity
              onPress={() => {
                setDateData({...dateData, date: true});
              }}
              style={[styles.dateViewStyle, {width: '100%'}]}>
              <TextInput
                editable={false}
                placeholder={moment(meetData.date).format('DD/MMM/YYYY')}
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                value={moment(meetData.date).format('DD/MMM/YYYY')}
                style={{
                  flex: 1,
                  backgroundColor: '#fff',
                  color: meetData.date == '' ? null : 'black',
                }}
              />
              <Feather name="calendar" size={24} color="#FF7A7A" />
            </TouchableOpacity>
          </View>

          <View style={{flex: 1}}>
            <Text style={styles.textLableStyle}>Venue</Text>
            <View style={[styles.dateViewStyle, {width: '100%'}]}>
              <TextInput
                onChangeText={e => {
                  setMeetData({...meetData, venue: e});
                }}
                placeholder="Enter Venue"
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                value={meetData.venue}
                style={{flex: 1, backgroundColor: '#fff', color: PRIMARY_TEXT_COLOR}}
              />
            </View>
          </View>
        </View>

        <Spacer />

        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1, marginRight: 10}}>
            <Text style={styles.textLableStyle}>From Time</Text>
            {/* <Text>{moment(meetData.fromTime,).format('h:mm A')} meetData</Text> */}

            {/* <Text>{moment( '2022-10-22' + ' ' + route.params.item.FROM_TIME,).format('h:mm A')} route</Text> */}
            {/* <Text>{route.params.item.FROM_TIME.toLocaleString('en-IN', {hour12: false,hour: '2-digit',minute:'2-digit',second: '2-digit',})} route</Text> */}
            <TouchableOpacity
              onPress={() => setDateData({...dateData, fromTime: true})}
              style={styles.fromToStyle}>

              <TextInput
                editable={false}
                placeholder="Select From Time"
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                value={
                  dateData.defaultFromTime === true
                    ? moment( '2022-10-22' + ' ' + route.params.item.FROM_TIME,
                      ).format('h:mm A')
                    : moment(meetData.fromTime).format('h:mm A')
                }
                style={{
                  flex: 1,
                  backgroundColor: '#fff',
                  color: meetData.fromTime == '' ? null : 'black',
                }}
              />
              <Feather name="clock" size={24} color="#FF7A7A" />
            </TouchableOpacity>
          </View>

          <View style={{flex: 1}}>
            <Text style={styles.textLableStyle}>To Time</Text>
            <TouchableOpacity
              onPress={() => setDateData({...dateData, toTime: true})}
              style={styles.fromToStyle}>
              <TextInput
                editable={false}
                placeholder="Select To Time"
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                value={
                  dateData.defaultToTime === true
                    ? moment(
                        '11-01-2000' + ' ' + route.params.item.TO_TIME,
                      ).format('h:mm A')
                    : moment(meetData.toTime).format('h:mm A')
                }
                style={{
                  flex: 1,
                  backgroundColor: '#fff',
                  color: meetData.toTime == '' ? null : 'black',
                }}
              />
              <Feather name="clock" size={24} color="#FF7A7A" />
            </TouchableOpacity>
          </View>
        </View>

        <Spacer />

        <Text style={styles.textLableStyle}>Meeting Type</Text>
          <View style={[{borderWidth: 1,borderColor: '#D9D9D9',borderRadius: BORDER_RADIUS,}]}> 
          <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              itemTextStyle={styles.itemTextStyle}
              data={MEETING_TYPE_DROP_DATA}
              maxHeight={300}
              labelField="NAME"
              valueField="ID"
              placeholder="Select Event Type"
              searchPlaceholder="Search..."
              value={meetData.selectedMeetingType}
              onChange={item => {
                console.log('meeting type dropdown', item.ID);
                setMeetData({...meetData, selectedMeetingType: item.ID});
              }}
            />
            </View>
          <Spacer />

        <View>
          <Text style={styles.textLableStyle}> Subject</Text>
          <TextInput
            onChangeText={e => {
              setMeetData({...meetData, subjet: e});
            }}
            placeholder="Enter Subject"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={1000}
            multiline={true}
            numberOfLines={3}
            value={meetData.subjet}
            style={[styles.mediumHeightTextinput,{height:96}]}
          />
        </View>

        <Spacer />

        {/* <View>
          <Text style={styles.textLableStyle}>Meeting Agenda</Text>
          <TextInput
            value={meetData.agenda}
            multiline={true}
            numberOfLines={3}
            onChangeText={e => {
              setMeetData({...meetData, agenda: e});
            }}
            placeholder="Enter Meeting Agenda"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={2000}
            style={[styles.mediumHeightTextinput, {height: 96}]}
          />
        </View> */}

        <View>
            <Text style={styles.textLableStyle}>Meeting Agenda</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setAgendaModal(true);
                }}
                style={{
                  backgroundColor: '#1890ff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                    Agenda
                </Text>
              </TouchableOpacity>
            </View>
          </View>



        <Spacer />


        {/* <View>
            <Text style={styles.textLableStyle}>Sharing Type</Text>

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                overflow: 'hidden',
              }}>
              <CheckBox
                center
                title="Public"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                }}
                checked={radioIndicator === 'P' ? true : false}
                onPress={() => {
                  setRadioIndicator('P');
                  setMultiSelected([]);
                }}
              />
              <CheckBox
                center
                title="Federation"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                }}
                style={{backgroundColor: 'red'}}
                checked={radioIndicator === 'F' ? true : false}
                onPress={() => {
                  setRadioIndicator('F');
                  setMultiSelected([]);
                }}
              />
              <CheckBox
                center
                title="Unit"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                }}
                checked={radioIndicator === 'U' ? true : false}
                onPress={() => {
                  setRadioIndicator('U');
                  setMultiSelected([]);
                }}
              />
              <CheckBox
                center
                title="Group"
                checkedIcon="dot-circle-o"
                uncheckedIcon="circle-o"
                textStyle={{fontWeight: ''}}
                containerStyle={{
                  // backgroundColor: '#d9d9d9',
                  backgroundColor: '#F2F2F2',
                  borderWidth: 0,
                }}
                style={{backgroundColor: 'red'}}
                checked={radioIndicator === 'G' ? true : false}
                onPress={() => {
                  setRadioIndicator('G');
                  setMultiSelected([]);
                }}
              />
            </View>

            <Spacer/>

            {radioIndicator != 'P' && (
                <View style={{alignSelf: 'flex-start', flexDirection: 'row'}}>
                  <Text style={styles.textLableStyle}>Share Within</Text>
                  {groupLoader && (
                    <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />
                  )}

                  <Switch
                    value={shareWithin}
                    onValueChange={value => setShareWithin(value)}
                  />
                  <Text style={styles.textLableStyle}>
                    {shareWithin ? 'All' : ''}
                  </Text>
                </View>
              )}

          </View> */}

          <Spacer/>

{/* put below */}
          <View>
          {!shareWithin && radioIndicator != 'P' && (
              <View style={[styles.container, ]}>
                <MultiSelect
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  itemTextStyle={styles.itemTextStyle}
                  iconStyle={styles.iconStyle}
                  search
                  data={
                    radioIndicator == 'U'
                      ? unitsData
                      : radioIndicator == 'G'
                      ? groupsData
                      : radioIndicator == 'F'
                      ? federationsData
                      : []
                  }
                  // activeColor="#c4efff"
                  activeColor="#FF7A7A"
                  labelField="NAME"
                  valueField="ID"
                  placeholder={
                    radioIndicator == 'U'
                      ? 'Select Units'
                      : radioIndicator == 'G'
                      ? 'Select Groups'
                      : radioIndicator == 'F'
                      ? 'Select Federations'
                      : ''
                  }
                  searchPlaceholder="Search..."
                  value={multiSelected}
                  onChange={item => {
                    // console.log('selected units', item);
                    setMultiSelected(item);
                    // getGroups(item);
                  }}
                  selectedStyle={styles.selectedStyle}
                />
              </View>
            )}
          </View>
          <Spacer />
        {/* <View>
          <Text style={styles.textLableStyle}>Minutes</Text>
          <TextInput
            onChangeText={e => {
              setMeetData({...meetData, minutes: e});
            }}
            placeholder="Enter Minutes"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            multiline={true}
            numberOfLines={3}
            maxLength={1000}
            value={meetData.minutes}
            style={[styles.mediumHeightTextinput,{height:96}]}
          />
        </View> */}


      </ScrollView>

      <View style={styles.bottomViewStyle}>
        {/* <ActivityIndicator size="small" color="#0000ff" /> */}
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
          style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={
          //   showUpdateBtn
          //     ? () => {
          //         _updateMeetHandler('D');
          //       }
          //     : () => {}
          // }
          onPress={
            showUpdateBtn
              ? () => {
                setCalendarModal({visible: true, forWhich: 'D'});
                }
              : () => {}
          }
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Save as Draft
            </Text>
          ) : (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          // onPress={
          //   showUpdateBtn
          //     ? () => {
          //         _updateMeetHandler('P');
          //       }
          //     : () => {}
          // }
          onPress={
            showUpdateBtn
              ? () => {
                  setCalendarModal({visible: true, forWhich: 'P'});
                }
              : () => {}
          }
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Publish
            </Text>
          ) : (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {calendarModal.visible && (
          <CalendarModal
            setCalendarEvent={setCalendarEvent}
            _addMeetHandler={_updateMeetHandler}
            meetData={meetData}
            createModal={() => {
              onClose();
            }}
            onClose={() => {
              setCalendarModal({visible: false, forWhich: null});
            }}
            forWhich={calendarModal.forWhich}
          />
        )}

      {dateData.date && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={new Date()}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDateData({...dateData, date: false});
              return;
            }
            setDateData({...dateData, date: false});
            setMeetData({...meetData, date: selectedDate});
          }}
        />
      )}

{dateData.fromTime && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={meetData.fromTime === '' ? new Date() : meetData.fromTime}
            mode={'time'}
            // is24Hour={true} dateData.defaultFromTime
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateData({...dateData, fromTime: false});
                return;
              }
              console.log("\n\n\n\nroot cause",selectedDate.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',}));
              console.log(moment(selectedDate).format('h:mm A'))
              console.log(moment(selectedDate).format('HH:mm:ss'))
              setDateData({...dateData, fromTime: false, defaultFromTime: false});
              setMeetData({...meetData, fromTime: selectedDate});
            }}
          />
        )}

      {dateData.toTime && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={meetData.toTime === '' ? new Date() : meetData.toTime}
          // value={new Date()}
          mode={'time'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDateData({...dateData, toTime: false});
              return;
            }
            setDateData({...dateData, toTime: false, defaultToTime: false});
            setMeetData({...meetData, toTime: selectedDate});
          }}
        />
      )}
    </View>
  );
};

export default EditMeet;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    padding: 8,
  },
  dateViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '40%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
    borderWidth: 1,
    borderColor: '#D9D9D9',
  },
  selectedImageView: {
    flex: 1,
    height: 140,
    marginTop: 7,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
  },
  selectedStyle: {
    borderRadius: 12,
    color: '#2E2E2E',
  },
  chooseIMGTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR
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
  selectedIMGStyle: {
    height: deviceHeight * 0.35,
    width: deviceWidth * 0.5,
    borderRadius: BORDER_RADIUS,
    marginTop: -47,
    alignSelf: 'center',
  },
  chooseImageTouchableBtnStyle: {
    width: '100%',
    height: 48,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 14,
  },
  mediumHeightTextinput: {
    height: 62,
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    color: PRIMARY_TEXT_COLOR
  },
  fromToStyle: {
    flexDirection: 'row',
    backgroundColor: 'yellow',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '100%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
    borderWidth: 1,
    borderColor: '#D9D9D9',
  },
  photoViewStyle: {
    flexDirection: 'row',
    backgroundColor: 'yellow',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '100%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
    borderWidth: 1,
    borderColor: '#D9D9D9',
    justifyContent: 'space-between',
  },
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 15, color : PRIMARY_TEXT_COLOR},
  bottomViewStyle: {
    height: 60,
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
    marginHorizontal: 3.5,
  },
  dropdown: {
    height: 48,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    color: '#000',
  },
  placeholderStyle: {
    fontSize: 14,
    color: PLACEHOLDER_TEXT_COLOR,
    fontFamily: 'Poppins-Regular'
  },
  selectedTextStyle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#000',
  },
  itemTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000',
  },
  iconStyle: {
    width: 20,
    height: 20,
    color: '#000',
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
    fontFamily: 'Poppins-Regular',
    color: PRIMARY_TEXT_COLOR
  },
});
