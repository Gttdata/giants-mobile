import {
  Alert,
  Image,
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
  storagemmkv,
} from '../../constants/Constants';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
  apiUploadPdf,
} from '../../services/Services';
import {useSelector} from 'react-redux';
import {toast} from '../../global/GlobalFunctions';
import DateTimePicker from '@react-native-community/datetimepicker';
import FullScreenLoader from '../../components/FullScreenLoader';
import {Switch} from 'react-native-elements';
import {useRoute} from '@react-navigation/native';
import DocumentPicker from 'react-native-document-picker';
import ImagePicker from 'react-native-image-crop-picker';
import {useRef} from 'react';
import Editor2 from '../circulars/Editor2';

const Spacer = () => <View style={{height: 14}} />;

const UploadDetailsEvent = ({navigation, }) => {
  let route = useRoute();
  // console.log('reoute', route);
  // console.log('reoute params', route.params);

  const hashRef = useRef(null);
  const maxTry = useRef(0);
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
    details: '',
  });
  const [hashtagsData, setHashtagsData] = useState([]);
  const [selectedHashtags, setSelectedHashtags] = useState([]);

  const [uploadData, setUploadData] = useState({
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
  });

  const [newH, setNewH] = useState('');

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    toTime: false,
  });

  const [details, setDetails] = useState('');
  const [detailsModal, setDetailsModal] = useState(false);

  const [beneficiaryDetails, setBeneficiaryDetails] = useState('');
  const [beneficiaryModal, setBeneficiaryModal] = useState(false);

  const [loader, setLoader] = useState(false);

  const [newEventModal, setNewEventModal] = useState(false);
  const [text, onChangeText] = React.useState('');
  const [status, setStatus] = useState(true);

  const [show, setShow] = useState(false);
  const [hashtagsTextInput, setHashtagsTextInput] = useState('');
  const [enteredHTI, setEnteredHTI] = useState([]);
  var ffFF = '';
  const state = useSelector(state => state.user);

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
  };
  const _retunGetEvents = async () => {
    let result = await apiCallPost('api/project/get', {
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    //   console.log('event get::::', result);
    if (result.code === 200) {
      // return result.data;
      setEventData({
        ...eventData,
        eventTypeData: result.data,
        selectedEventsValue: route.params.item.PROJECT_ID,
        venue: route.params.item.VENUE,
        details: route.params.item.DETAILS,
        date: new Date(route.params.item.DATE),
      });
      // setHashtagsData(result.data);
    }
    let a = '';
    let newStr = route.params.item.HASHTAGS.replace(/,/g, ' #');

    if(newStr == null || newStr == '' || newStr == ' '){
      setHashText('');
    }else{
      setHashText('#' + newStr);
    }
    setDetails(route.params.item.DETAILS);
  };
  const _getEvents = async () => {
    let result = await apiCallPost('api/project/get', {
      sortKey: 'NAME',
      sortValue: 'asc',
    });
    //   console.log('event get::::', result);
    if (result.code === 200) {
      setEventData({...eventData, eventTypeData: result.data});
      // setHashtagsData(result.data);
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
  ///////////////////////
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
      setLoader(true);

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

      let result7 = temp4.replace(/#/g, ',');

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

      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

      let body = {
        ARCHIVE_FLAG: route.params.item.ARCHIVE_FLAG,
        BENIFICIERY_DETAILS: beneficiaryDetails,
        CLIENT_ID: 1,
        COMMENT_COUNT: route.params.item.COMMENT_COUNT,
        COUNT: route.params.item.COUNT,
        CREATED_MODIFIED_DATE: route.params.item.CREATED_MODIFIED_DATE,
        CREATOR_ID: global.userID,
        DATE: moment(eventData.date).format('YYYY-MM-DD'),

        DESCRIPTION1: uploadData.description1
          ? uploadData.description1
          : route.params.item.DESCRIPTION1,
        DESCRIPTION2: uploadData.description2
          ? uploadData.description2
          : route.params.item.DESCRIPTION2,
        DESCRIPTION3: uploadData.description3
          ? uploadData.description3
          : route.params.item.DESCRIPTION3,
        DESCRIPTION4: uploadData.description4
          ? uploadData.description4
          : route.params.item.DESCRIPTION4,
        DESCRIPTION5: uploadData.description5
          ? uploadData.description5
          : route.params.item.DESCRIPTION5,

        DETAILS: details,
        EVENT_ATTENDANCE: route.params.item.EVENT_ATTENDANCE,
        EVENT_NAME: route.params.item.EVENT_NAME,
        EVENT_NO: route.params.item.EVENT_NO,
        FEDERATION_ID: route.params.item.EVENT_NO,
        FEDERATION_NAME: route.params.item.FEDERATION_NAME,
        FEDERATION_SHORT_NAME: route.params.item.FEDERATION_SHORT_NAME,
        FROM_TIME: route.params.item.FROM_TIME,
        GROUP_ID: route.params.item.GROUP_ID,
        GROUP_NAME: route.params.item.GROUP_NAME,
        GROUP_SHORT_NAME: route.params.item.GROUP_SHORT_NAME,

        // HASHTAGS: result7 == ',' ? "" : result7 ,
        HASHTAGS: myStr,
        ID: route.params.item.ID,
        IS_DELETED: route.params.item.IS_DELETED,
        INVITEES: route.params.item.INVITEES,
        INVITEE_IDS: route.params.item.INVITEE_IDS,
        IS_ATTENDANCE_MARKED: route.params.item.IS_ATTENDANCE_MARKED,
        IS_GIANTS_CELEBRATION_EVENT: route.params.item.IS_GIANTS_CELEBRATION_EVENT,
        IS_INVITION_SEND: route.params.item.IS_INVITION_SEND,
        IS_POST_CREATED: route.params.item.IS_POST_CREATED,
        WEB_STATUS: route.params.item.WEB_STATUS,


        LIKE_COUNT: route.params.item.LIKE_COUNT,
        LIKE_STATUS: route.params.item.LIKE_STATUS,
        MEMBER_NAME: route.params.item.MEMBER_NAME,
        MEMBER_PROFILE_IMAGE: route.params.item.MEMBER_PROFILE_IMAGE,

        PDF1: uploadData.pdf1,
        PDF2: uploadData.pdf2,
        PHOTO1: uploadData.photo1,
        PHOTO2: uploadData.photo2,
        PHOTO3: uploadData.photo3,
        PHOTO4: uploadData.photo4,
        PHOTO5: uploadData.photo5,
        PROJECT_ID: eventData.selectedEventsValue,

        PROJECT_NAME: route.params.item.PROJECT_NAME,
        READ_ONLY: route.params.item.READ_ONLY,
        STATUS: forWhich == 'D' ? 'D' : 'P',
        TO_TIME: route.params.item.TO_TIME,
        UNIT_ID: route.params.item.UNIT_ID,
        UNIT_NAME: route.params.item.UNIT_NAME,
        UNIT_SHORT_NAME: route.params.item.UNIT_SHORT_NAME,
        VENUE: eventData.venue,

        GROUP_ID_TO_SHOW: GROUP_ID,
        FEDERATION_ID_TO_SHOW: FEDERATION_ID,
        UNIT_ID_TO_SHOW: UNIT_ID,
      };

      // return;
      console.log('\n\ngroup Project Activity',body);
      let result = await apiCallPut('api/groupProjectActivity/update', body); 
      console.log('\n\nbody', body);

      console.log('result of edit create', result);
      if (result.code === 200) {
        setLoader(false);
        toast('Event Updated Successfully');
        navigation.goBack();
        return;
      } else {
        setLoader(false);
        toast('Something Went Wrong');
        return;
      }
    } catch (error) {
      console.log('create event error', error);
    } finally{
      setLoader(false);
    }
  };

  const _photoSelector = async (photoNumber, image) => {
    try {
      // let permissionStatus = androidCameraPermission();

      // if (permissionStatus) {

      // let res = await DocumentPicker.pickSingle({
      //   type: [DocumentPicker.types.images],
      // });

      // console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadImagination('upload/groupActivity', image, "GA");
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
        if (photoNumber === 1) {
          setUploadData({
            ...uploadData,
            photo1: photoRes.name,
            photo1Uri: image.path,
          });
        } else if (photoNumber === 2) {
          setUploadData({
            ...uploadData,
            photo2: photoRes.name,
            photo2Uri: image.path,
          });
        } else if (photoNumber === 3) {
          setUploadData({
            ...uploadData,
            photo3: photoRes.name,
            photo3Uri: image.path,
          });
        } else if (photoNumber === 4) {
          setUploadData({
            ...uploadData,
            photo4: photoRes.name,
            photo4Uri: image.path,
          });
        } else if (photoNumber === 5) {
          setUploadData({
            ...uploadData,
            photo5: photoRes.name,
            photo5Uri: image.path,
          });
        }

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
        console.warn('error in _photoSelector ', err);
        maxTry.current = maxTry.current + 1;

        if (maxTry.current <= 5) {
          _photoSelector(photoNumber, image);
        }

        if (maxTry.current >= 6) {
          toast('Not Able to Select Image Successfully Try Again');
        }
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;
      }
    } finally {
      setLoader(false);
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
      let pdfRes = await apiUploadPdf('upload/groupActivity', res, "GA");
      if (pdfRes.code === 200) {
        console.log('pdfRes', pdfRes);
        pdfNumber === 1
          ? setUploadData({...uploadData, pdf1: pdfRes.name})
          : setUploadData({...uploadData, pdf2: pdfRes.name});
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
        alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const newEventTypeCreateHandler = async () => {
    try {
      let body = {STATUS: status, NAME: text, CLIENT_ID: 1};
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

  const newPhotoSelector = async number => {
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
            // compressImageMaxWidth: 960,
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
            // compressImageMaxWidth: 960,
            // compressImageQuality: 0.9
            // cropping: true,
          }).then(async image => {
            console.log('\n\n\n\nimage from camera', image);
            await _photoSelector(number, image);
          });
        },
      },
    ]);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header2 onBack={() => navigation.goBack()} title={'Upload Details'} />

      {detailsModal && (
        <Editor2
          description={details}
          setDescription={setDetails}
          onClose={() => setDetailsModal(false)}
        />
      )}

      {beneficiaryModal && (
          <Editor2
            description={beneficiaryDetails}
            setDescription={setBeneficiaryDetails}
            onClose={() => setBeneficiaryModal(false)}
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
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                placeholder="Enter Venue"
                value={eventData.venue}
                style={{flex: 1, backgroundColor: '#fff', color: '#000'}}
              />
            </View>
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
              color: '#000',
              fontFamily: 'Poppins-Regular',
            }}
          />
        </View> */}

        <View>
          <Text style={styles.textLableStyle}>Event Details</Text>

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

        <View>
            <Text style={styles.textLableStyle}>Beneficiary Details</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setBeneficiaryModal(true);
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
                    Beneficiary Details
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
            // console.log('lastWord', lastWord);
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
                borderColor: '#D9D9D9',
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
                      fontSize: 12,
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
              />

<Spacer /> */}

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

        <View>
          <Text style={styles.textLableStyle}>PDF 1</Text>

          <TouchableOpacity
            onPress={() => {
              _pdfSelector(1);
            }}
            style={{
              height: 48,
              backgroundColor: SECONDARY_COLOR,
              borderRadius: BORDER_RADIUS,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 10,
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Select PDF1
            </Text>
          </TouchableOpacity>

          {uploadData.pdf1 != '' && (
            <TouchableOpacity
              onPress={() => _pdfSelector(2)}
              style={[
                {
                  flexDirection: 'row',
                  height: 48,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                },
              ]}>
              <Text style={{color: SECONDARY_COLOR}}>PDF1 Selected</Text>
              <AntDesign
                name="delete"
                onPress={() => {
                  setUploadData({...uploadData, pdf1: ''});
                }}
                size={24}
                color="#FF7A7A"
              />
            </TouchableOpacity>
          )}
        </View>

        <Spacer />

        <View>
          <Text style={styles.textLableStyle}>PDF2</Text>

          <TouchableOpacity
            onPress={() => _pdfSelector(2)}
            style={{
              height: 48,
              backgroundColor: SECONDARY_COLOR,
              borderRadius: BORDER_RADIUS,
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 10,
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Select PDF2
            </Text>
          </TouchableOpacity>

          {uploadData.pdf2 != '' && (
            <TouchableOpacity
              onPress={() => _pdfSelector(2)}
              style={[
                {
                  flexDirection: 'row',
                  height: 48,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                },
              ]}>
              <Text style={{color: SECONDARY_COLOR}}>PDF2 Selected</Text>
              <AntDesign
                name="delete"
                onPress={() => {
                  setUploadData({...uploadData, pdf2: ''});
                }}
                size={24}
                color="#FF7A7A"
              />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(1);

            // _photoSelector(1)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 1</Text>
        </TouchableOpacity>

        {uploadData.photo1Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setUploadData({...uploadData, photo1Uri: '', photo1: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {uploadData.photo1Uri != '' && (
          <Image
            source={{uri: uploadData.photo1Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {uploadData.photo1Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setUploadData({...uploadData, description1: e});
              }}
              placeholder="Enter Description for Photo"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={uploadData.description1}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(2);
            // _photoSelector(1)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 2</Text>
        </TouchableOpacity>

        {uploadData.photo2Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setUploadData({...uploadData, photo2Uri: '', photo2: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {uploadData.photo2Uri != '' && (
          <Image
            source={{uri: uploadData.photo2Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {uploadData.photo2Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setUploadData({...uploadData, description2: e});
              }}
              placeholder="Enter Description for Photo"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={uploadData.description2}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(3);
            // _photoSelector(1)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 3</Text>
        </TouchableOpacity>

        {uploadData.photo3Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setUploadData({...uploadData, photo3Uri: '', photo3: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {uploadData.photo3Uri != '' && (
          <Image
            source={{uri: uploadData.photo3Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {uploadData.photo3Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setUploadData({...uploadData, description3: e});
              }}
              placeholder="Enter Description for Photo"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={uploadData.description3}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(4);
            // _photoSelector(1)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 4</Text>
        </TouchableOpacity>

        {uploadData.photo4Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setUploadData({...uploadData, photo4Uri: '', photo4: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {uploadData.photo4Uri != '' && (
          <Image
            source={{uri: uploadData.photo4Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {uploadData.photo4Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setUploadData({...uploadData, description4: e});
              }}
              placeholder="Enter Description for Photo"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={uploadData.description4}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(5);
            // _photoSelector(1)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 5</Text>
        </TouchableOpacity>

        {uploadData.photo5Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setUploadData({...uploadData, photo5Uri: '', photo5: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {uploadData.photo5Uri != '' && (
          <Image
            source={{uri: uploadData.photo5Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {uploadData.photo5Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setUploadData({...uploadData, description5: e});
              }}
              placeholder="Enter Description for Photo"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={uploadData.description5}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}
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
          style={[styles.updateButtonStyle,{marginRight: 3.5}]}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>Save as Draft</Text>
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
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>Publish</Text>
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
    </View>
  );
};

export default UploadDetailsEvent;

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
  chooseIMGTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: PRIMARY_TEXT_COLOR,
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
  selectedIMGStyle: {
    height: deviceHeight * 0.35,
    width: deviceWidth * 0.5,
    borderRadius: BORDER_RADIUS,
    marginTop: -47,
    alignSelf: 'center',
  },
  crossTouchableBtnStyle: {
    height: 48,
    width: 48,
    borderRadius: 48,
    backgroundColor: '#33333370',
    justifyContent: 'center',
    alignItems: 'center',
    // position: 'absolute',
    // top: 55,
    // right: 25,
    // position: 'absolute',
    // marginTop: 80,
    marginRight: 10,
    zIndex: 11,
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
    color: '#000',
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
    fontSize: 15,
    color: '#2e2e2e',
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
