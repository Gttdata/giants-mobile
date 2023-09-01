import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import moment from 'moment';
import {
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  storagemmkv,
} from '../../constants/Constants';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import {apiCallPost} from '../../services/Services';
import {useSelector} from 'react-redux';
import {toast} from '../../global/GlobalFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import FullScreenLoader from '../../components/FullScreenLoader';
import {Switch} from 'react-native-elements';
import {useRef} from 'react';
import  Editor2  from '../circulars/Editor2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CheckBox from '@react-native-community/checkbox';

const Spacer = () => <View style={{height: 14}} />;

const CreateEvent = ({scaleX, onClose, getEV}) => {
  const hashRef = useRef(null);
  const [hashText, setHashText] = useState('');

  const [hashData, setHashData] = useState([]);

  

  const [eventData, setEventData] = useState({
    date: new Date(),
    venue: '',
    fromTime: '',
    toTime: '',
    subjet: '',
    agenda: '',
    selectedEventsValue: null,
    eventTypeData: [],
    hashtagsData: [],
    selectedHashtags: [],
    details: '',
  });

  const [isGiantsCelebrationEvent, setIsGiantsCelebrationEvent] = useState(true);

  const [dropdownData, setDropdownData] = useState([]);
  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    toTime: false,
  });

  const [eventName, setEventName] = useState('');

  const [details,setDetails] = useState('');
  const [detailsModal, setDetailsModal] = useState(false);



  const [newH, setNewH] = useState('');

  const [loader, setLoader] = useState(false);

  const [newEventModal, setNewEventModal] = useState(false);
  const [text, onChangeText] = React.useState('');
  const [status, setStatus] = useState(true);

  const [show, setShow] = useState(false);
  const [hashtagsTextInput, setHashtagsTextInput] = useState('');
  const [enteredHTI, setEnteredHTI] = useState([]);
  const state = useSelector(state => state.user);
  // console.log('group id::::',state.userData.GROUP_ID);

  useEffect(() => {
    setTimeout(() => {
      scaleX.value = 1;
    },320)
    _getEvents();
    // _getHashtags();
  }, []);
  const _getHashtags = async ID => {
    let res = await apiCallPost('api/hashtag/get', {
      filter: ' AND STATUS=1 AND PROJECT_ID=' + ID,
      sortKey: 'NAME',
      sortValue: 'asc',
    });

    console.log('\n\nres of hashtags', res);
    if (res.code === 200) {
      setEventData({
        ...eventData,
        hashtagsData: res.data,
        selectedEventsValue: ID,
      });
    } else {
      setEventData({...eventData, selectedEventsValue: ID});
    }
    // setHashtagsData(res.data);
    // console.log("get hashtag ",res)
  };
  const _getEvents = async () => {
    console.log('\n\n\n\nKDFKDKJF');
    let result = await apiCallPost('api/project/get', {
      filter: ' AND STATUS=1',
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    console.log('event get::::', result);
    if (result.code === 200) {
      setDropdownData(result.data);
      // setEventData({...eventData, eventTypeData: result.data});
      // setHashtagsData(result.data);
    }
  };
  const _eventHandler = async (forWhich) => {
    try {
      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      // console.log('resMemAsy', memberGetUser);

      if (!eventData.venue.replace(/\s/g, '').length) {
        console.log(
          'string only contains whitespace (ie. spaces, tabs or line breaks)',
        );
        toast('Please Enter Valid Venue ');
        return;
      }

      if (eventData.venue == '') {
        toast('Please Enter Venue');
        return;
      } else if(eventData.fromTime == ''){
        toast('Please Select From Time');
        return;
      }else if(eventData.toTime == ''){
        toast("Please Select To Time");
        return;
      }
      else if (eventData.selectedEventsValue == null) {
        toast('Please Select Event Type');
        return;
      } else if (details == '') {
        toast('Please Enter Details');
        return;
      }
      // setLoader(true);  

      let hStr = '';

      for (let i = 0; i < eventData.selectedHashtags.length; i++) {
        for (let j = 0; j < eventData.hashtagsData.length; j++) {
          if (eventData.selectedHashtags[i] === eventData.hashtagsData[j].ID) {
            hStr = hStr + eventData.hashtagsData[j].NAME + ',';
            break;
          }
        }
      }

      hStr = hStr.slice(0, hStr.length - 1);

      // console.log('enteredHTI', enteredHTI);
      for (let i = 0; i < enteredHTI.length; i++) {
        hStr = hStr + ',' + enteredHTI[i];
      }

      let a = newH.trim();
      a = a.replace(/#/g, '');
      let newHA = a.split(' ');
      let newHA2 = newHA.map(item => `#${item}`);

      let temp4 = '';

      for (let i = 0; i < newHA2.length; i++) {
        temp4 = temp4 + newHA2[i];
      }

      // let result7 = temp4.replace(/#/g, ',');

      let myArr = hashText.split('#');
      let myStr = '';

      let updatedArr = myArr.map(item => item.trim());

      for (let i = 0; i < updatedArr.length; i++) {
        if (updatedArr[i] == '') {
          continue;
        }

        myStr = myStr + ',' + updatedArr[i];
      }

      if (myStr[0] == ',') {
        myStr = myStr.slice(1);
      }

      let isCeleWeak = false;
      let timeStamp = moment(eventData.date).valueOf();

      // console.log('time',timeStamp);
      
      let lowerLimit =  moment("2023-09-17 00:00:00").valueOf();
      let upperLimit =  moment("2023-09-23 23:59:59").valueOf();

      // let lowerLimit = new Date("2023-09-17 00:00:00").now();
      // let upperLimit = new Date("2023-09-23 23:59:59").now();

      // console.log('timeStamp',timeStamp);
      // console.log('lowerLimit',lowerLimit);
      // console.log('upperLimit',upperLimit);

      if(timeStamp >= lowerLimit && timeStamp <= upperLimit){
        // console.log('you win');
        isCeleWeak = true;
      }else{
        // console.log("you lose");
        isCeleWeak = false;
      }

      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

      let body = {
        CLIENT_ID: 1,
        CREATOR_ID: global.userID,
        DATE: moment(eventData.date).format('YYYY-MM-DD'),
        DETAILS: details,
        // FROM_TIME: moment(eventData.fromTime).format('HH:MM:00') ,
        FROM_TIME: eventData.fromTime.toLocaleString('en-IN', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        GROUP_ID: global.homeGroupID,
        HASHTAGS: myStr,
        IS_DELETED: false,
        PDF1: ' ',
        PDF2: ' ',
        PHOTO1: ' ',
        PHOTO2: ' ',
        PHOTO3: ' ',
        PHOTO4: ' ',
        PHOTO5: ' ',
        PROJECT_ID: eventData.selectedEventsValue,
        STATUS: forWhich == 'P' ? 'P' : 'D',  // D for draft and P for publish

        // TO_TIME: moment(eventData.toTime).format('HH:MM:00'),
        TO_TIME: eventData.toTime.toLocaleString('en-IN', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        // HASHTAGS: result7 == ',' ? "" : result7 ,

        VENUE: eventData.venue,

        EVENT_NAME: eventName,
        IS_POST_CREATED: false,
        IS_GIANTS_CELEBRATION_EVENT: isCeleWeak ? isGiantsCelebrationEvent : false ,
        // GROUP_ID_TO_SHOW: memberGetUser.GROUP_ID,
        // FEDERATION_ID_TO_SHOW: memberGetUser.FEDERATION_ID,
        // UNIT_ID_TO_SHOW: memberGetUser.UNIT_ID,
        GROUP_ID_TO_SHOW: GROUP_ID,
        FEDERATION_ID_TO_SHOW: FEDERATION_ID,
        UNIT_ID_TO_SHOW: UNIT_ID,
      };

      console.log('\n\nbody', body);
      // return;

      let result = await apiCallPost(
        'api/groupProjectActivity/createActivity',
        body,
      );
      console.log('result of event create', result);
      if (result.code === 200) {
        setLoader(false);
        toast('Event Created Successfully');
        getEV();
        onClose();
        return;
      } else {
        setLoader(false);
        toast('Something Went Wrong');
        return;
      }
    } catch (error) {
      console.log('create event error', error);
    }
  };

  const isCeleWeak = () => {

    let isCeleWeak = false;
    let timeStamp = moment(eventData.date).valueOf();

    // console.log('time',timeStamp);
    
    let lowerLimit =  moment("2023-09-17 00:00:00").valueOf();
    let upperLimit =  moment("2023-09-23 23:59:59").valueOf();

    // let lowerLimit = new Date("2023-09-17 00:00:00").now();
    // let upperLimit = new Date("2023-09-23 23:59:59").now();

    // console.log('timeStamp',timeStamp);
    // console.log('lowerLimit',lowerLimit);
    // console.log('upperLimit',upperLimit);

    if(timeStamp >= lowerLimit && timeStamp <= upperLimit){
      // console.log('you win');
      isCeleWeak = true;
    }else{
      // console.log("you lose");
      isCeleWeak = false;
    }

    return isCeleWeak;
  }

  const newEventTypeCreateHandler = async () => {
    try {
      if (text === '') {
        console.log('you entered nothing');
        toast('Please Enter Event Type');
        return;
      }

      var str = '    ';
      if (!text.replace(/\s/g, '').length) {
        console.log(
          'string only contains whitespace (ie. spaces, tabs or line breaks)',
        );
        toast('Please Enter Valid Text As A Event Type');
        return;
      }
      let s1 = '' + text;
      s1 = s1.trim();

      console.log('s1', s1);
      let body = {STATUS: status, NAME: s1, CLIENT_ID: 1};
      console.log('bfdklfsd', body);

      let res = await apiCallPost('api/project/create', body);
      console.log('ress', res);
      if (res.code === 200) {
        toast('New Event Added Successfully');
        onChangeText('');
        _getEvents();
        setNewEventModal(false);
      } else {
        toast('Something Went Wrong');
        setNewEventModal(false);
      }
    } catch (error) {
      console.warn('new event type create error', error);
    }
  };

  async function getRelatedHashTags(text) {
    console.log('search Text', text);
    console.log('search Text length', text.length);
    let newText = text.replace(/#/g, '');
    // alert(text);
    // if(newText.length <= 1){
    //     setHashData([]);
    //     return;
    // }
    let res = await apiCallPost('api/hashtag/get', {
      filter: ` AND ( NAME like '%${newText}%' )`,
    });
    setHashData(res.data);
    // console.log("get hashtag ",res)
  }
  function replaceLast(find, replace, string) {
    var lastIndex = string.lastIndexOf(find);

    if (lastIndex === -1) {
      return string;
    }

    var beginString = string.substring(0, lastIndex);
    var endString = string.substring(lastIndex + find.length);

    return beginString + replace + endString;
  }

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2
          onBack={() => {
            onClose();
          }}
          title={'Add Event'}
        />

        <View style={{paddingHorizontal: 7, paddingTop: 7, justifyContent: 'center', alignItems: 'center'}}>
          <Text style={{borderWidth: 1, borderColor: 'red', padding: 4, borderRadius: BORDER_RADIUS ,backgroundColor: '#FFADD2', borderColor: '#EB2F96',}}>Giants Celebration Week Start From 17-Sep-23 To 23-Sep-23</Text>

          { isCeleWeak() &&  <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
          <CheckBox
           value={isGiantsCelebrationEvent}
           tintColors={{true: '#1890ff', false: '#000'}} 
          //  style={{color: '#1890FF', }}
          //  color="#1890ff"
           onValueChange={(e) => {
            console.log('isGiantsCelebrationEvent',e);
              setIsGiantsCelebrationEvent(e);
           }}
          />
          <Text style={{ color: SECONDARY_TEXT_COLOR, fontFamily: 'Poppins-Regular', fontSize: 12}}>Giants Week Celebration Event</Text>
          </View>}
        </View>

{detailsModal && (
          <Editor2
            description={details}
            setDescription={setDetails}
            onClose={() => setDetailsModal(false)}
          />
        )}

        {loader ? <FullScreenLoader /> : null}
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
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  value={moment(eventData.date).format('DD/MMM/YYYY')}
                  style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    color: eventData.date == '' ? null : 'black',
                  }}
                />
                <Feather name="calendar" size={24} color="#FF7A7A" />
              </TouchableOpacity>
            </View>

            <View style={{flex: 1}}>
              <Text onPress={_getEvents} style={styles.textLableStyle}>
                Venue
              </Text>
              <View style={[styles.dateViewStyle, {width: '100%'}]}>
                <TextInput
                  onChangeText={e => {
                    setEventData({...eventData, venue: e});
                  }}
                  placeholder="Enter Venue"
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  value={eventData.venue}
                  style={{flex: 1, backgroundColor: '#fff',        color: '#000',}}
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
                    eventData.fromTime == ''
                      ? null
                      : moment(eventData.fromTime).format('h:mm A')
                  }
                  style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    color: eventData.fromTime == '' ? null : 'black',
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
                    eventData.toTime == ''
                      ? null
                      : moment(eventData.toTime).format('h:mm A')
                  }
                  style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    color: eventData.toTime == '' ? null : 'black',
                  }}
                />
                <Feather name="clock" size={24} color="#FF7A7A" />
              </TouchableOpacity>
            </View>
          </View>

          <Spacer/>

            <Text style={styles.textLableStyle}>Event Name</Text>
            <TextInput
            placeholder='Enter Event Name'
            value={eventName}
            onChangeText={setEventName}
                        style={{
                          borderRadius: BORDER_RADIUS,
                          borderWidth: 1,
                          borderColor: '#D9D9D9',
                          paddingHorizontal: 10,
                          textAlignVertical: 'top',
                          backgroundColor: '#fff',
                          color: '#000',
                        }}
            />


          <Spacer/>

          <Text style={styles.textLableStyle}>Event Type</Text>
          <View style={[styles.container, {flexDirection: 'row'}]}> 
            <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              itemTextStyle={styles.itemTextStyle}
              data={dropdownData}
              search
              maxHeight={300}
              labelField="NAME"
              valueField="ID"
              placeholder="Select Event Type"
              searchPlaceholder="Search..."
              value={eventData.selectedEventsValue}
              onChange={item => {
                // setValue(item.value);
                console.log('hello', item.ID);
                // setEventData({...eventData, selectedEventsValue: item.ID});
                _getHashtags(item.ID);
              }}
            />
            <Pressable
              onPress={() => setNewEventModal(true)}
              style={{
                borderWidth: 1,
                borderColor: SECONDARY_COLOR,
                alignSelf: 'center',
                justifyContent: 'center',
                alignItems: 'center',
                height: 48,
                width: 48,
                borderRadius: 24,
              }}>
              <MaterialIcons
                name="add"
                size={28}
                style={{}}
                color={SECONDARY_COLOR}
              />
            </Pressable>
          </View>

          <Spacer />

          {/* <Text style={styles.textLableStyle}>Details</Text>
          <View style={styles.container}>
            <TextInput
              value={eventData.details}
              placeholder="Enter Details"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={3}
              onChangeText={e => {
                setEventData({...eventData, details: e});
              }}
              style={{
                flex: 1,
                backgroundColor: '#fff',
                borderRadius: BORDER_RADIUS,
                padding: 10,
                textAlignVertical: 'top',
                color: '#000',
              }}
            />
          </View> */}

          <View>
            <Text style={styles.textLableStyle}>Meeting Details</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setDetailsModal(true);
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
                    Details
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Spacer />

          <Text style={styles.textLableStyle}>HashTags</Text>
          <TextInput
            ref={hashRef}
            // onBlur={() => setHashSuggestion(false)}
            // onFocus={() => setHashSuggestion(true)}
            placeholder="Type HashTags"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            multiline={true}
            numberOfLines={3}
            value={hashText}
            onChangeText={e => {
              setHashText(e);
              let arr = e.split(' ');
              let lastWord = arr[arr.length - 1];
              lastWord = lastWord.trim();
              console.log('lastWord', lastWord);
              global.SEARCH_TEXT = lastWord;
              getRelatedHashTags(lastWord);
            }}
            style={{
              borderRadius: BORDER_RADIUS,
              borderWidth: 1,
              borderColor: '#D9D9D9',
              paddingHorizontal: 10,
              textAlignVertical: 'top',
              backgroundColor: '#fff',
              color: '#000',
            }}
          />

          <View style={{padding: 10}}>
            {hashRef.current?.isFocused() && hashData.length >= 1 && (
              <ScrollView
                nestedScrollEnabled={true}
                contentContainerStyle={{paddingVertical:15}}
                style={{
                  borderWidth: 1,
                  borderColor: '#D9D9D9',
                  borderRadius: BORDER_RADIUS,
                  maxHeight: deviceHeight * 0.4,
                  overflow: 'hidden',
                  backgroundColor: '#fff'
                }}>
                {hashData.map((item, index) => {
                  return (
                    <Text
                      style={{paddingBottom: 14, paddingHorizontal: 15,  fontFamily: 'Poppins-Regular', color:'#000',}}
                      onPress={() => {
                        let temp = item.NAME;
                        let hT = hashText;
                        let splittedArr = hashText.split('#');
                        // console.log('\n\n');
                        // console.log('split',splittedArr);
                        // splittedArr.pop();
                        // console.log('pop',splittedArr);
                        // let lastIndexOfHash = hT.lastIndexOf('#');
                        // let hT2 = hT.slice(0, lastIndexOfHash + 1);
                        // console.log('hT',hT);
                        // console.log('lastIndexOf',lastIndexOfHash);
                        // console.log('hT2',hT2);
                        let m1 = replaceLast(global.SEARCH_TEXT, '', hT);

                        let res = m1 + ' ' + '#' + temp + ' ';
                        setHashText(res);

                        global.SEARCH_TEXT = '';
                      }}
                      key={`index_${index}`}>
                      {item.NAME}
                    </Text>
                  );
                })}
              </ScrollView>
            )}
          </View>

          <Spacer />
          {/* <Spacer />
        <Spacer />

        <Text style={styles.textLableStyle}>Hashtags</Text>

        <TextInput
                value={newH}
                placeholder='Enter Hashtags'
                numberOfLines={1}
                multiline={true}
                onChangeText={e => setNewH(e)}
                style={{
                  minHeight: 48,
                  width: '100%',
                  backgroundColor: '#fff',
                  // borderColor: '#a9a9a9',
                  borderColor: '#D9D9D9',
                  borderRadius: BORDER_RADIUS,
                  borderWidth: 0.7,
                  paddingHorizontal:10,
                }}
              /> */}

          {/* <MultiSelect
          style={[styles.dropdown, {borderWidth: 1, borderColor: '#D9D9D9'}]}
          testID={`TID_${Math.floor(Math.random() * 401)}`}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          search
          data={eventData.hashtagsData}
          activeColor="#FF7A7A"
          labelField="NAME"
          valueField="ID"
          placeholder="Select Hashtags"
          searchPlaceholder="Search..."
          value={eventData.selectedHashtags}
          onChange={item => {
            // setSelectedHashtags(item);
            setEventData({...eventData, selectedHashtags: item});
          }}
          renderLeftIcon={
            () => null
            // <AntDesign
            //   style={styles.icon}
            //   color="black"
            //   name="Safety"
            //   size={20}
            // />
          }
          selectedStyle={styles.selectedStyle}
        /> */}

          {/* <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            overflow: 'hidden',
            marginTop: 8,
          }}>
          {enteredHTI.map((item, index) => (
            <TouchableOpacity
              onPress={() => {
                let filteredList = enteredHTI.filter(elem => {
                  // return elem != item ? elem
                  if (elem != item) {
                    return true;
                  } else return false;
                });

                setEnteredHTI(filteredList);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 0.5,
                borderRadius: BORDER_RADIUS + 2,
                marginRight: 6,
                marginBottom: 12,
                paddingHorizontal: 7,
              }}>
              <Text
                key={`_key=${index}`}
                style={{
                  fontFamily: 'Poppins-Regular',
                  paddingVertical: 4,
                  paddingHorizontal: 7,
                }}>
                {item}
              </Text>
              <TouchableOpacity
                style={{
                  borderWidth: 1,
                  // padding: 2,
                  borderRadius: 9,
                  borderColor: '#000',
                }}>
                <Entypo name="cross" size={10} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View> */}

          {/* <TouchableOpacity
          onPress={() => setShow(!show)}
          style={{
            flexDirection: 'row',
            alignSelf: 'flex-end',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text>Add Hashtags</Text>
          <AntDesign
            name={show ? 'up' : 'down'}
            size={14}
            style={{marginLeft: 7}}
          />
        </TouchableOpacity> */}
          {/* {show ? (
          <View style={{}}>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
                height: 48,
              }}
              placeholder="Enter Hashtags"
              value={hashtagsTextInput}
              onChangeText={e => setHashtagsTextInput(e)}
            />
            <Text
              onPress={() => {
                // let temp = enteredHTI.map();
                let temp = [...enteredHTI];
                temp.push(hashtagsTextInput);

                setEnteredHTI(temp);
                setHashtagsTextInput('');
              }}
              style={styles.addBtnStyle}>
              Add
            </Text>
          </View>
        ) : null} */}
        </ScrollView>

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => _eventHandler('D') : null}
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
            onPress={showUpdateBtn ? () => _eventHandler('P') : null}
            style={[styles.updateButtonStyle, {marginLeft: 3.5}]}>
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

        <Modal
          transparent={true}
          visible={newEventModal}
          onRequestClose={() => setNewEventModal(false)}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 16,
              backgroundColor: '#33333370',
            }}>
            <View
              style={{
                width: '100%',
                borderWidth: 1,
                borderColor: '#000',
                borderRadius: BORDER_RADIUS,
                backgroundColor: '#FAFAFA',
              }}>
              <View
                style={{
                  height: 56,
                  borderBottomWidth: 1,
                  borderBottomColor: '#D9D9D9',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    fontFamily: 'Poppins-Bold',
                    fontSize: 14,
                    marginLeft: 10,
                  }}>
                  Add Event Type
                </Text>
              </View>
              <Text style={{marginHorizontal: 10, marginTop: 10}}>Type</Text>
              <View style={{width: '100%', height: 48}}>
                <TextInput
                  value={text}
                  onChangeText={onChangeText}
                  placeholder="Enter Event Type"
                  placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                  style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    borderWidth: 1,
                    borderColor: '#A9A9A9',
                    marginHorizontal: 10,
                    borderRadius: BORDER_RADIUS,
                  }}
                />
              </View>
              <View style={{alignSelf: 'flex-start'}}>
                <Text style={{marginHorizontal: 10, marginTop: 10}}>
                  Status
                </Text>
                <Switch
                  value={status}
                  onValueChange={value => setStatus(value)}
                />
              </View>

              <View
                style={[
                  styles.bottomViewStyle,
                  {marginTop: 75, borderTopColor: '#D9D9D9'},
                ]}>
                {/* <ActivityIndicator size="small" color="#0000ff" /> */}
                <TouchableOpacity
                  onPress={() => {
                    // navigation.goBack();
                    setNewEventModal(false);
                  }}
                  style={styles.cancelButtonStyle}>
                  <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>
                    Close
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => newEventTypeCreateHandler()}
                  style={styles.updateButtonStyle}>
                  {showUpdateBtn ? (
                    <Text style={{color: '#FFF', letterSpacing: 0.5}}>Add</Text>
                  ) : (
                    <View>
                      {/* <Text>Hi dkfdk</Text> */}
                      <ActivityIndicator size="small" color="#FFF" />
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        {dateData.date && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={eventData.date}
            mode={'date'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateData({...dateData, date: false});
                return;
              }
              setDateData({...dateData, date: false});
              setEventData({...eventData, date: selectedDate});
            }}
          />
        )}

{dateData.fromTime && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={eventData.fromTime === '' ? new Date() : eventData.fromTime}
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
              setEventData({...eventData, fromTime: selectedDate});
            }}
          />
        )}

        {dateData.toTime && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={eventData.fromTime === '' ? new Date() : eventData.fromTime}
            mode={'time'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateData({...dateData, toTime: false});
                return;
              }
              setDateData({...dateData, toTime: false});
              setEventData({...eventData, toTime: selectedDate});
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default CreateEvent;

const styles = StyleSheet.create({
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
  addBtnStyle: {
    fontFamily: 'Poppins-Regular',
    width: '30%',
    backgroundColor: SECONDARY_COLOR,
    color: '#fff',
    alignSelf: 'center',
    textAlign: 'center',
    padding: 7,
    borderRadius: BORDER_RADIUS,
    marginVertical: 4,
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
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 14, color: PRIMARY_TEXT_COLOR},
  container: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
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
