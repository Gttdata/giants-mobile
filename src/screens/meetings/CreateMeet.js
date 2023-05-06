import {StyleSheet, Text, View, TextInput} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Header2 from '../../components/Header2';
import {ScrollView} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {
  BORDER_RADIUS,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {ActivityIndicator} from 'react-native';
import {TouchableOpacity} from 'react-native';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {toast} from '../../global/GlobalFunctions';
import {apiCallPost} from '../../services/Services';
import ImagePicker from 'react-native-image-crop-picker';
import {Modal} from 'react-native';
import Editor2 from '../circulars/Editor2';
import {CheckBox} from 'react-native-elements';
import { Dropdown, MultiSelect } from 'react-native-element-dropdown';
import {Switch} from 'react-native-elements';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNCalendarEvents from "react-native-calendar-events";
import CalendarModal from './CalendarModal';

const Spacer = () => <View style={{height: 14}} />;

const MEETING_TYPE_DROP_DATA = [{NAME: 'BOD', ID: 'B'}, {NAME: 'General', ID: 'G'}, {NAME: 'Other', ID: 'O'}];

const CreateMeet = ({onClose, _getMeetings, scaleX}) => {
  const [meetData, setMeetData] = useState({
    date: new Date(),
    venue: '',
    fromTime: '',
    toTime: '',
    subjet: '',
    agenda: '',
    selectedMeetingType: 'G'
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [subject, setSubject] = useState('');
  const [subjectModal, setSubjectModal] = useState(false);

  const [agenda, setAgenda] = useState('');
  const [agendaModal, setAgendaModal] = useState(false);

  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    toTime: false,
  });

  const [radioIndicator, setRadioIndicator] = useState('P');
  const [multiSelected, setMultiSelected] = useState([]);
  const [groupLoader, setGroupLoader] = useState(false);
  const [shareWithin, setShareWithin] = useState(false);
  const [unitsData, setUnitsData] = useState([]);
  const [groupsData, setGroupsData] = useState([]);
  const [federationsData, setFederationsData] = useState([]);

  const [calendarModal, setCalendarModal] = useState({visible: false, forWhich: null});


  useEffect(() => {
    RNCalendarEvents.requestPermissions((readOnly = false)).then(res => {
      console.log('status', res);
    }).catch((error) => {
      console.error('status error',error);
    });
    getUnits();
    getGroups();
    getFederations();
    setTimeout(() => {
      scaleX.value = 1;
    }, 320);
  }, []);

  const setCalendarEvent = () => {
    const date = new Date();
    const newDate = new Date(date);
      newDate.setHours(newDate.getHours() + 2); 

      console.log('member',meetData);

      try {

        // let fD1 = moment(meetData.date).format('YYYY-MM-DD');
        // let fD2 = moment(meetData.fromTime).format('HH:MM:SS');
        // let finalFD = new Date(fD1+ " " + fD2);
        // console.log('finalFD', finalFD);
        // console.log(finalFD.toISOString()); 

        // let eD1 = moment(meetData.date).format('YYYY-MM-DD');
        // let eD2 = moment(meetData.toTime).format('HH:MM:SS');
        // let finalED = new Date(eD1+ " " + eD2);

        // console.log('finalED',finalED);
        // console.log(finalED.toISOString());
        // let sD = new Date(meetData.fromTime);
        // let eD = new Date(meetData.toTime);


        let lastTry = new Date(meetData.date);
        console.log('lastTry',lastTry);

          RNCalendarEvents.saveEvent("Sahil Event", {
          calendarId: '3',
          // startDate: sD.toISOString(),
          // endDate: eD.toISOString(),
          // startDate: finalFD.toISOString(),
          // endDate: finalED.toISOString(),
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
        console.error('2nd attempt', error);
      }


     
  }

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

  const _addMeetHandler = async (forWhich) => {
    //     let sampleObj = {
    //       FROM_TIME: meetData.fromTime.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
    //       minute: '2-digit',
    //       second: '2-digit',}),
    //       TO_TIME: meetData.toTime.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
    //       minute: '2-digit',
    //       second: '2-digit',}),
    //     }

    //     console.log("fromtime local",meetData.fromTime.toLocaleString());
    //     console.log("fromtime local",meetData.toTime.toLocaleString());

    // console.log("sample log", sampleObj);
    //     return

    try {
      setShowUpdateBtn(false);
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
      

      // if (
      //   shareWithin == false &&
      //   radioIndicator != 'P' &&
      //   radioIndicator == 'G' &&
      //   multiSelected.length == 0
      // ) {
      //   toast('Please Select Groups');
      //   return;
      // }
      // if (
      //   shareWithin == false &&
      //   radioIndicator != 'P' &&
      //   radioIndicator == 'U' &&
      //   multiSelected.length == 0
      // ) {
      //   toast('Please Select Units');
      //   return;
      // }
      // if (
      //   shareWithin == false &&
      //   radioIndicator != 'P' &&
      //   radioIndicator == 'F' &&
      //   multiSelected.length == 0
      // ) {
      //   toast('Please Select Federations');
      //   return;
      // }

      // const date = new Date();

      // 👇️ 1/27/2022, 13:18:22
      console.log('below is the answer');
      // console.log(
      //   meetData.fromTime.toLocaleString('en-IN', {
      //     hour12: false,
      //     hour: '2-digit',
      //     minute: '2-digit',
      //     second: '2-digit',
      //   }),
      // );

      // return;

      // console.log('raw date', meetData.fromTime); //en-IN

      // const fromTime = convertTime12To24(meetData.fromTime);
      // console.log('fromTime', fromTime);

      // let allTypeId = null;
      // if (shareWithin && radioIndicator == 'G') {
      //   allTypeId = groupsData.map((item, index) => item.ID);
      //   console.log('allTypeId', allTypeId);
      // } else if (shareWithin && radioIndicator == 'U') {
      //   allTypeId = unitsData.map((item, index) => item.ID);
      //   console.log('unit allTypeId', allTypeId);
      // } else if (shareWithin && radioIndicator == 'F') {
      //   allTypeId = federationsData.map((item, index) => item.ID);
      //   console.log('federation allTypeId', allTypeId);
      // }

      console.log('cehck 1');

      let body = {
        AGENDA: agenda,
        CLIENT_ID: 1,
        CREATOR_ID: global.userID,
        DATE: moment(meetData.date).format('YYYY-MM-DD'),
        FROM_TIME: meetData.fromTime.toLocaleString('en-IN', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        IS_DELETED: false,
        MEETING_SUB: meetData.subjet,
        MEETING_TYPE: "P",
        // MEETING_TYPE: radioIndicator == 'P'
        // ? 'P'
        // : radioIndicator == 'G'
        // ? 'G'
        // : radioIndicator == 'U'
        // ? 'U'
        // : 'F',  //new field
        MINUTES: '',
        PDF1: ' ',
        PDF2: ' ',
        PHOTO1: ' ',
        PHOTO2: ' ',
        PHOTO3: ' ',
        PHOTO4: ' ',
        PHOTO5: ' ',
        STATUS: forWhich == 'P' ? 'P' : 'D' ,  // 'P' for publish 'D' for draft
        TO_TIME: meetData.toTime.toLocaleString('en-IN', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        // TYPE_ID: radioIndicator == 'P'
        // ? '0'
        // : shareWithin
        // ? allTypeId.join()
        // : multiSelected.join(), //new field


        TYPE_OF_MEET : meetData.selectedMeetingType,
        VENUE: meetData.venue,  
      };

      console.log('\n\n\n\nbody of create meet', body);
      console.log('cehck 2');
      // return;
      let res = await apiCallPost('api/groupMeeting/createMeeting', body);

      // console.log('', );
      console.log('res of create meet', res);
      if (res.code === 200) {
        toast('Meeting Created Successfully');
        _getMeetings();
        setCalendarModal({ visible: false, forWhich: null});
        onClose();
      } else {
        toast('Something went wrong');
      }
    } catch (error) {
      console.error('error while creating meet', error);
    } finally {
      setShowUpdateBtn(true);
      setCalendarModal({ visible: false, forWhich: null});
      
    }
  };

  // console.log(moment(meetData.fromTime).format('h:mm A'));
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2 title="Add Meeting" onBack={onClose} />

        {/* {subjectModal && (
          <Editor2
            description={subject}
            setDescription={setSubject}
            onClose={() => setSubjectModal(false)}
          />
        )} */}

        {agendaModal && (
          <Editor2
            description={agenda}
            setDescription={setAgenda}
            onClose={() => setAgendaModal(false)}
          />
        )}

        <ScrollView contentContainerStyle={{padding: 10}}>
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
                  placeholder="20/jan/2022"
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
                  style={{flex: 1, backgroundColor: '#fff', color: '#000'}}
                />
              </View>
            </View>
          </View>

          <Spacer />

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1, marginRight: 10}}>
              <Text style={styles.textLableStyle}>From Time</Text>
              <TouchableOpacity
                onPress={() => setDateData({...dateData, fromTime: true})}
                style={styles.fromToStyle}>
                <TextInput
                  editable={false}
                  placeholder="Select From Time"
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  value={
                    meetData.fromTime == ''
                      ? null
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
                    meetData.toTime == ''
                      ? null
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
            <Text style={styles.textLableStyle}>Subject</Text>
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, subjet: e});
              }}
              placeholder="Enter Subject"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={3}
              maxLength={1000}
              value={meetData.subjet}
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
              }}
            />
          </View>

          {/* <View>
            <Text style={styles.textLableStyle}>Meeting Subject</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setSubjectModal(true);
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
                    Subject
                </Text>
              </TouchableOpacity>
            </View>
          </View> */}

          <Spacer />

          {/* <View>
            <Text style={styles.textLableStyle}>Meeting Agenda</Text>
            <TextInput
              value={meetData.agenda}
              onChangeText={e => {
                setMeetData({...meetData, agenda: e});
              }}
              placeholder="Enter Meeting Agenda"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={3}
              maxLength={2000}
              style={{
                height: 96,
                backgroundColor: '#fff',
                width: '100%',
                borderWidth: 1,
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
                textAlignVertical: 'top',
                paddingHorizontal: 10,
                color: '#000',
              }}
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

            <Spacer />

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

          <Spacer />

          {/* put below */}
          <View>
            {!shareWithin && radioIndicator != 'P' && (
              <View style={[styles.container]}>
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
        </ScrollView>

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              // setCalendarEvent();
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            // onPress={showUpdateBtn ? () => _addMeetHandler() : null}
            onPress={
              showUpdateBtn
                ? () => setCalendarModal({visible: true, forWhich: 'D'})
                : null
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
            // onPress={showUpdateBtn ? () => _addMeetHandler() : null}
            onPress={
              showUpdateBtn
                ? () => setCalendarModal({visible: true, forWhich: 'P'})
                : null
            }
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>Publish</Text>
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
            _addMeetHandler={_addMeetHandler}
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
            value={meetData.date}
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
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateData({...dateData, fromTime: false});
                return;
              }
              console.log('\n\n\n\nroot cause', selectedDate.toLocaleString());
              console.log(moment(selectedDate).format('h:mm A'));
              console.log(moment(selectedDate).format('hh:mm:ss'));
              setDateData({...dateData, fromTime: false});
              setMeetData({...meetData, fromTime: selectedDate});
            }}
          />
        )}

        {dateData.toTime && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={meetData.fromTime === '' ? new Date() : meetData.fromTime}
            mode={'time'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateData({...dateData, toTime: false});
                return;
              }
              setDateData({...dateData, toTime: false});
              setMeetData({...meetData, toTime: selectedDate});
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default CreateMeet;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    padding: 8,
  },
  selectedStyle: {
    borderRadius: 12,
    color: '#2E2E2E',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#000',
  },
  dateViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '40%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
  },
  fromToStyle: {
    flexDirection: 'row',
    backgroundColor: 'yellow',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '100%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
  },
  textLableStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR,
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
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',  
    // borderBottomWidth: 0.5,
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
