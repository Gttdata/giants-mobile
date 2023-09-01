import {ActivityIndicator, Alert, Image, StyleSheet, Text, View} from 'react-native';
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
  deviceHeight,
  deviceWidth,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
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
import ReactNativeCalendarEvents from 'react-native-calendar-events';
import CalendarModal from './CalendarModal';

const Spacer = () => <View style={{height: 14}} />;

const UploadMinutes = ({navigation}) => {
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
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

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

  const [calendarModal, setCalendarModal] = useState({visible: false, forWhich: null});

  // console.log('fromTime :::::::', meetData.fromTime);
  useEffect(() => {
    setMeetData({
      ...meetData,
      venue: route.params.item.VENUE,
      subjet: route.params.item.MEETING_SUB,
      agenda: route.params.item.AGENDA,
      minutes: route.params.item.MINUTES ==  "-" ? "" : route.params.item.MINUTES,
      date: route.params.item.DATE,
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
  }, []);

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

  const _updateMeetHandler = async (forWhich) => {

    try {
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
        // FROM_TIME: moment(meetData.fromTime)
        //   .utcOffset('+05:30')
        //   .format('HH:mm:ss'),
        // TO_TIME: moment(meetData.toTime).utcOffset('+05:30').format('HH:mm:ss'),
        AGENDA: agenda,


        // GROUP_ID: route.params.item.GROUP_ID,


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
        STATUS: forWhich == 'D' ? 'D' : 'P',
        TO_TIME:moment(meetData.toTime).format('HH:mm:ss'),
        TYPE_ID: route.params.item.TYPE_ID,
        UNIT_ID: route.params.item.UNIT_ID,
        UNIT_NAME: route.params.item.UNIT_NAME,
        UNIT_SHORT_NAME: route.params.item.UNIT_SHORT_NAME,
        VENUE: meetData.venue,
        WEB_LATEST_NEWS_STATUS: route.params.item.WEB_LATEST_NEWS_STATUS,
        WEB_MEETING_STATUS: route.params.item.WEB_MEETING_STATUS
        // SUPPORT_KEY: global.support_key,
      };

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
      // console.warn("error while selecting pdf",error);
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
      // console.warn("error while selecting pdf",error);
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

  return (  
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header2 title="Upload Minutes" onBack={() => navigation.goBack()} />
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

        <View>
            <Text style={styles.textLableStyle}>Meeting Minutes</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  
                  setMinuteModal(true);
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
                    Minutes
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        <Spacer />

        <View>
          <Text style={styles.textLableStyle}>PDF 1</Text>
          <TouchableOpacity onPress={() => {_pdfSelector(1)}} style={{height:48, backgroundColor: SECONDARY_COLOR, borderRadius: BORDER_RADIUS, justifyContent: 'center', alignItems: 'center', marginBottom: 10}}>
                  <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>Select PDF1</Text>
              </TouchableOpacity>
          {meetData.pdf1 != '' &&   <TouchableOpacity
            onPress={() => _pdfSelector(1)}
            style={[
              {
                flexDirection: 'row',
                height: 48,
                alignItems: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <Text style={{color: SECONDARY_COLOR}}>
              PDF1 Selected
            </Text>
            <AntDesign name="delete" onPress={() => {setMeetData({...meetData, pdf1: ''})}} size={24} color="#FF7A7A"/>
          </TouchableOpacity>}
        </View>
 
        <Spacer />
 
        <View>
          <Text style={styles.textLableStyle}>PDF2</Text>


              <TouchableOpacity
              onPress={() => _pdfSelector(2)}
              style={{height:48, backgroundColor: SECONDARY_COLOR, borderRadius: BORDER_RADIUS, justifyContent: 'center', alignItems: 'center', marginBottom: 10}}>
                  <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>Select PDF2</Text>
              </TouchableOpacity>


          { meetData.pdf2 != '' &&   <TouchableOpacity
            onPress={() => _pdfSelector(2)}
            style={[
              // styles.mediumHeightTextinput,
              {
                flexDirection: 'row',
                height: 48,
                alignItems: 'center',
                justifyContent: 'space-between',
              },
            ]}>
            <Text style={{color: SECONDARY_COLOR}}>
               PDF2 Selected
            </Text>
            <AntDesign name="delete" onPress={() => {setMeetData({...meetData, pdf2: ''})}} size={24} color="#FF7A7A"/>
          </TouchableOpacity>}
        </View>

        {/* <Spacer /> */}

        <TouchableOpacity
          onPress={() => {
          newPhotoSelector(1);
            // _photoSelector(1)f
          
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 1</Text>
        </TouchableOpacity>

        {meetData.photo1Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setMeetData({...meetData, photo1Uri: '', photo1: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {meetData.photo1Uri != '' && (
          <Image
            source={{uri: meetData.photo1Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {meetData.photo1Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, description1: e});
              }}
              multiline={true}
              numberOfLines={2}
              placeholder="Enter Description for Photo1"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              maxLength={1000}
              value={meetData.description1}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(2);
            // _photoSelector(2)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 2</Text>
        </TouchableOpacity>

        {meetData.photo2Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setMeetData({...meetData, photo2Uri: '', photo2: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {meetData.photo2Uri != '' && (
          <Image
            source={{uri: meetData.photo2Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {meetData.photo2Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, description2: e});
              }}
              placeholder="Enter Description for Photo2"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={meetData.description2}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(3);
            // _photoSelector(3)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 3</Text>
        </TouchableOpacity>

        {meetData.photo3Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setMeetData({...meetData, photo3Uri: '', photo3: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {meetData.photo3Uri != '' && (
          <Image
            source={{uri: meetData.photo3Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {meetData.photo3Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, description3: e});
              }}
              placeholder="Enter Description for Photo3"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={meetData.description3}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(4);
            // _photoSelector(3)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 4</Text>
        </TouchableOpacity>

        {meetData.photo4Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setMeetData({...meetData, photo4Uri: '', photo4: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {meetData.photo4Uri != '' && (
          <Image
            source={{uri: meetData.photo4Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {meetData.photo4Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, description4: e});
              }}
              placeholder="Enter Description for Photo4"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={meetData.description4}
              style={[styles.mediumHeightTextinput, {marginTop: 4}]}
            />
          </View>
        )}

        <TouchableOpacity
          onPress={() => {
            newPhotoSelector(5);
            // _photoSelector(3)
          }}
          style={styles.chooseImageTouchableBtnStyle}>
          <MaterialIcons name="add" size={24} color="black" />
          <Text style={styles.chooseIMGTextStyle}>Choose Image 5</Text>
        </TouchableOpacity>

        {meetData.photo5Uri != '' && (
          <TouchableOpacity
            onPress={() =>
              setMeetData({...meetData, photo5Uri: '', photo5: ''})
            }
            style={[styles.crossTouchableBtnStyle, {alignSelf: 'flex-end'}]}>
            <Entypo name="cross" size={34} color="#FFF" style={{}} />
          </TouchableOpacity>
        )}
        {meetData.photo5Uri != '' && (
          <Image
            source={{uri: meetData.photo5Uri}}
            style={styles.selectedIMGStyle}
            // resizeMode="contain"
          />
        )}

        {meetData.photo5Uri && (
          <View>
            {/* <Text style={styles.textLableStyle}>Meeting Subject</Text> */}
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, description5: e});
              }}
              placeholder="Enter Description for Photo5"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={2}
              maxLength={1000}
              value={meetData.description5}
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
                  _updateMeetHandler('P');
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
          //         _updateMeetHandler();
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
              Save & Close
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

export default UploadMinutes;

const styles = StyleSheet.create({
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
    // position: 'absolute',
    // top: 55,
    // right: 25,
    // position: 'absolute',
    // marginTop: 80,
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
});
