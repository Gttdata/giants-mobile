import {
  Alert,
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
} from '../../constants/Constants';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import {apiCallPost, apiCallPut} from '../../services/Services';
import {useSelector} from 'react-redux';
import {toast} from '../../global/GlobalFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import FullScreenLoader from '../../components/FullScreenLoader';
import {Switch} from 'react-native-elements';
import {useRoute} from '@react-navigation/native';
import {useRef} from 'react';
import Editor2 from '../circulars/Editor2';

const Spacer = () => <View style={{height: 14}} />;

const EditEvent = ({navigation}) => {
  let route = useRoute();
  console.log('reoute', route);
  console.log('reoute params', route.params);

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
    // hashtagsData: [],
    // selectedHashtags: [],
    details: '',
  });

  const [newH, setNewH] = useState('');

  const [hashtagsData, setHashtagsData] = useState([]);
  const [selectedHashtags, setSelectedHashtags] = useState([]);

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    defaultFromTime: true,
    toTime: false,
    defaultToTime: true,
  });

  const [loader, setLoader] = useState(false);

  const [details, setDetails] = useState('');
  const [detailsModal, setDetailsModal] = useState(false);

  const [newEventModal, setNewEventModal] = useState(false);
  const [text, onChangeText] = React.useState('');
  const [status, setStatus] = useState(true);

  const [show, setShow] = useState(false);
  const [hashtagsTextInput, setHashtagsTextInput] = useState('');
  const [enteredHTI, setEnteredHTI] = useState([]);
  var ffFF = '';
  const state = useSelector(state => state.user);
  // console.log('group id::::',state.userData.GROUP_ID);

  useEffect(() => {
    // _getEvents();
    // _getHashtags();
    // let available =
    _retunGetEvents();
    _getHashtags(route.params.item.PROJECT_ID);

    // setEventData({...eventData, venue: route.params.item.VENUE})
    // if(available){
    //   setEventData({...eventData, eventTypeData: available,selectedEventsValue: route.params.item.PROJECT_ID});
    // }
  }, []);

  const _getHashtags = async ID => {
    let res = await apiCallPost('api/hashtag/get', {
      filter: ' AND STATUS=1 AND PROJECT_ID=' + ID,
      sortKey: 'NAME',
      sortValue: 'asc',
    });

    console.log('\n\nres of hashtags', res);
    if (res.code === 200) {
      setHashtagsData(res.data);
      // setEventData({
      //   ...eventData,
      //   hashtagsData: res.data,
      //   selectedEventsValue: ID,
      // });
    } else {
      // setEventData({...eventData, selectedEventsValue: ID});
    }
    // setHashtagsData(res.data);
    // console.log("get hashtag ",res)
  };

  console.log('route', route.params.item);
  const _retunGetEvents = async () => {
    console.log('KDFKDKJF');
    let result = await apiCallPost('api/project/get', {
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    console.log('event get::::', result);

    if (result.code === 200) {
      // return result.data;
      setEventData({
        ...eventData,
        eventTypeData: result.data,
        selectedEventsValue: route.params.item.PROJECT_ID,
        venue: route.params.item.VENUE,
        details: route.params.item.DETAILS,
        date: new Date(route.params.item.DATE),
        toTime: new Date(
          moment('11-01-2000' + ' ' + route.params.item.TO_TIME).format(
            'YYYY-MM-DD HH:mm:ss',
          ),
        ),
        fromTime: new Date(
          moment('11-01-2000' + ' ' + route.params.item.FROM_TIME).format(
            'YYYY-MM-DD HH:mm:ss',
          ),
        ),
      });

      let a = '';
      console.log('something found', route.params.item.HASHTAGS);
      let newStr = '';
      if (route.params.item.HASHTAGS) {
        newStr = route.params.item.HASHTAGS.replace(/,/g, ' #');
      }

      setHashText(newStr == '' ? newStr : '#' + newStr);
      setDetails(route.params.item.DETAILS);
    }
  };

  const _getEvents = async () => {
    console.log('KDFKDKJF');
    let result = await apiCallPost('api/project/get', {
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    console.log('event get::::', result);
    if (result.code === 200) {
      setEventData({...eventData, eventTypeData: result.data});
      // setHashtagsData(result.data);
    }
  };

  const _eventHandler = async (forWhich) => {
    try {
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
      } else if (eventData.selectedEventsValue == null) {
        toast('Please Select Event Type');
        return;
      } else if (details == '') {
        toast('Please Enter Details');
        return;
      }
      // setLoader(true);

      let hStr = '';

      for (let i = 0; i < selectedHashtags.length; i++) {
        for (let j = 0; j < hashtagsData.length; j++) {
          if (selectedHashtags[i] === hashtagsData[j].ID) {
            hStr = hStr + hashtagsData[j].NAME + ',';
            break;
          }
        }
      }

      hStr = hStr.slice(0, hStr.length - 1);

      console.log('enteredHTI', enteredHTI);
      for (let i = 0; i < enteredHTI.length; i++) {
        hStr = hStr + ',' + enteredHTI[i];
      }

      let a = newH.trim();
      a = a.replace(/#/g, '');
      let newHA = a.split(' ');

      // let newHA = newH.split(' ');
      let newHA2 = newHA.map(item => `#${item}`);

      let temp4 = '';

      for (let i = 0; i < newHA2.length; i++) {
        temp4 = temp4 + newHA2[i];
      }

      let result7 = temp4.replace(/#/g, ',');

      console.log('a;sdlkfj');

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

      let body = {
        ARCHIVE_FLAG: route.params.item.ARCHIVE_FLAG,
        CLIENT_ID: 1,
        COMMENT_COUNT: route.params.item.COMMENT_COUNT,
        COUNT: route.params.item.COUNT,
        // FROM_TIME: eventData.fromTime.toLocaleString('en-IN', {
        //   hour12: false,
        //   hour: '2-digit',
        //   minute: '2-digit',
        //   second: '2-digit',
        // }),
        FROM_TIME: moment(eventData.fromTime).format('HH:mm:ss'),
        TO_TIME: moment(eventData.toTime).format('HH:mm:ss'),
        // TO_TIME: eventData.toTime.toLocaleString('en-IN', {
        //   hour12: false,
        //   hour: '2-digit',
        //   minute: '2-digit',
        //   second: '2-digit',
        // }),

        CREATED_MODIFIED_DATE: route.params.item.CREATED_MODIFIED_DATE,
        CREATOR_ID: global.userID,
        DATE: moment(eventData.date).format('YYYY-MM-DD'),

        DESCRIPTION1: route.params.item.DESCRIPTION1,
        DESCRIPTION2: route.params.item.DESCRIPTION2,
        DESCRIPTION3: route.params.item.DESCRIPTION3,
        DESCRIPTION4: route.params.item.DESCRIPTION4,
        DESCRIPTION5: route.params.item.DESCRIPTION5,
        DETAILS: details,
        EVENT_NO: route.params.item.EVENT_NO,
        FEDERATION_ID: route.params.item.FEDERATION_ID,
        FEDERATION_NAME: route.params.item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: route.params.item.FEDERATION_SHORT_NAME,
        GROUP_ID: route.params.item.GROUP_ID,
        GROUP_NAME: route.params.item.GROUP_NAME,
        GROUP_SHORT_NAME: route.params.item.GROUP_SHORT_NAME,
        // HASHTAGS: result7 == ',' ? "" : result7 ,
        HASHTAGS: myStr,
        ID: route.params.item.ID,
        IS_DELETED: route.params.item.IS_DELETED,
        LIKE_COUNT: route.params.item.LIKE_COUNT,
        LIKE_STATUS: route.params.item.LIKE_STATUS,
        MEMBER_NAME: route.params.item.MEMBER_NAME,
        MEMBER_PROFILE_IMAGE: route.params.item.MEMBER_PROFILE_IMAGE,

        PDF1: '',
        PDF2: '',
        PHOTO1: '',
        PHOTO2: '',
        PHOTO3: '',
        PHOTO4: '',
        PHOTO5: '',
        PROJECT_ID: eventData.selectedEventsValue,

        PROJECT_NAME: route.params.item.PROJECT_NAME,
        READ_ONLY: route.params.item.READ_ONLY,

        // STATUS: route.params.item.STATUS,
        STATUS: forWhich == 'P' ? 'P' : 'D',

        UNIT_ID: route.params.item.UNIT_ID,
        UNIT_NAME: route.params.item.UNIT_NAME,
        UNIT_SHORT_NAME: route.params.item.UNIT_SHORT_NAME,
        VENUE: eventData.venue,
        WEB_STATUS: route.params.item.WEB_STATUS
      };

      console.log('\n\nbodyfffff edit event', body);
      // return;
      let result = await apiCallPut('api/groupProjectActivity/update', body);
      console.log('result of edit create', result);
      if (result.code === 200) {
        setLoader(false);
        toast('Event Edited Successfully');
        navigation.goBack();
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
      console.error('new event type create error', error);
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

  // console.log("\n\nfjkddjfkjdk  eventData.hashtagsData",eventData.hashtagsData);
  // console.log(eventData?.hashtagsData?.length);
  console.log('value', eventData.selectedEventsValue);
  return (
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header2 onBack={() => navigation.goBack()} title={'Edit Event'} />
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
                placeholder={moment(eventData.date).format('DD/MMM/YYYY')}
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
                  dateData.defaultFromTime === true
                    ? moment(
                        '2022-10-22' + ' ' + route.params.item.FROM_TIME,
                      ).format('h:mm A')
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
                  dateData.defaultToTime === true
                    ? moment(
                        '11-01-2000' + ' ' + route.params.item.TO_TIME,
                      ).format('h:mm A')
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

        <Spacer />

        <Text style={styles.textLableStyle}>Event Type</Text>
        <View style={[styles.container, {flexDirection: 'row'}]}>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            itemTextStyle={styles.itemTextStyle}
            data={eventData.eventTypeData}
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
              setEventData({...eventData, selectedEventsValue: item.ID});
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
              color: '#000'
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
              contentContainerStyle={{paddingVertical: 15}}
              style={{
                borderWidth: 1,
                borderColor: '#A9A9A9',
                borderRadius: BORDER_RADIUS,
                maxHeight: deviceHeight * 0.4,
                overflow: 'hidden',
                backgroundColor: '#fff',
              }}>
              {hashData.map((item, index) => {
                return (
                  <Text
                    style={{
                      paddingBottom: 14,
                      paddingHorizontal: 15,
                      color: '#000',
                      fontFamily: 'Poppins-Regular',
                    }}
                    onPress={() => {
                      let temp = item.NAME;
                      let hT = hashText;
                      let splittedArr = hashText.split('#');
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
          data={hashtagsData}
          activeColor="#FF7A7A"
          labelField="NAME"
          valueField="ID"
          placeholder="Select Hashtags"
          searchPlaceholder="Search..."
          // value={eventData.selectedHashtags}
          value={selectedHashtags}
          onChange={item => {
            // setSelectedHashtags(item);
            // setEventData({...eventData, selectedHashtags: item});
            setSelectedHashtags(item);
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
            key={`_key=${index}`}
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
            navigation.goBack();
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
              <Text style={{marginHorizontal: 10, marginTop: 10}}>Status</Text>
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
          // is24Hour={true} dateData.defaultFromTime
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDateData({...dateData, fromTime: false});
              return;
            }
            console.log(
              '\n\n\n\nroot cause',
              selectedDate.toLocaleString('en-IN', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              }),
            );
            console.log(moment(selectedDate).format('h:mm A'));
            console.log(moment(selectedDate).format('HH:mm:ss'));
            setDateData({...dateData, fromTime: false, defaultFromTime: false});
            setEventData({...eventData, fromTime: selectedDate});
          }}
        />
      )}

      {dateData.toTime && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={eventData.toTime === '' ? new Date() : eventData.toTime}
          // value={new Date()}
          mode={'time'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDateData({...dateData, toTime: false});
              return;
            }
            setDateData({...dateData, toTime: false, defaultToTime: false});
            setEventData({...eventData, toTime: selectedDate});
          }}
        />
      )}
    </View>
  );
};

export default EditEvent;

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
  textLableStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR,
  },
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
    fontFamily: 'Poppins-Regular',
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
    color: PRIMARY_TEXT_COLOR,
  },
});
