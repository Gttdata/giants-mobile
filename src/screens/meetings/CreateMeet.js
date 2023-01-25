import {StyleSheet, Text, View, TextInput} from 'react-native';
import React, {useCallback, useState} from 'react';
import Header2 from '../../components/Header2';
import {ScrollView} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import {BORDER_RADIUS} from '../../constants/Constants';
import {ActivityIndicator} from 'react-native';
import {TouchableOpacity} from 'react-native';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {toast} from '../../global/GlobalFunctions';
import {apiCallPost} from '../../services/Services';
import ImagePicker from 'react-native-image-crop-picker';
import {Modal} from 'react-native';

const Spacer = () => <View style={{height: 14}} />;

const CreateMeet = ({navigation, onClose, _getMeetings}) => {
  const [meetData, setMeetData] = useState({
    date: new Date(),
    venue: '',
    fromTime: '',
    toTime: '',
    subjet: '',
    agenda: '',
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [dateData, setDateData] = useState({
    date: false,
    fromTime: false,
    toTime: false,
  });

  function convertTime12To24(time) {
    var hours = Number(time.match(/^(\d+)/)[1]);
    var minutes = Number(time.match(/:(\d+)/)[1]);
    var AMPM = time.match(/\s(.*)$/)[1];
    if (AMPM === 'PM' && hours < 12) hours = hours + 12;
    if (AMPM === 'AM' && hours === 12) hours = hours - 12;
    var sHours = hours.toString();
    var sMinutes = minutes.toString();
    if (hours < 10) sHours = '0' + sHours;
    if (minutes < 10) sMinutes = '0' + sMinutes;
    return sHours + ':' + sMinutes;
  }

  const _addMeetHandler = async () => {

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
      } else if (meetData.agenda === '') {
        toast('Please Enter Agenda');
        return;
      }

      // const date = new Date();

      // 👇️ 1/27/2022, 13:18:22
      console.log('below is the answer');
      console.log(meetData.fromTime.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',}),
      );

      // return;

      console.log('raw date', meetData.fromTime); //en-IN

      // const fromTime = convertTime12To24(meetData.fromTime);
      // console.log('fromTime', fromTime);

      let body = {
        DATE: moment(meetData.date).format('YYYY-MM-DD'),
        FROM_TIME: meetData.fromTime.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',}),
        TO_TIME: meetData.toTime.toLocaleString('en-IN', {hour12: false,    hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',}),
        MEETING_NUMBER: '',
        MEETING_SUB: meetData.subjet,
        AGENDA: meetData.agenda,
        CLIENT_ID: 1,
        CREATOR_ID: global.userID,
        PDF1: ' ',
        PDF2: ' ',
        MINUTES: '',
        PHOTO1: ' ',
        PHOTO2: ' ',
        PHOTO3: ' ',
        PHOTO4: ' ',
        PHOTO5: ' ',
        // DESCRIPTION1: '',
        // DESCRIPTION1: '',
        VENUE: meetData.venue,
      };

      console.log('\n\n\n\nbody of create meet', body);

      // return;
      let res = await apiCallPost('api/groupMeeting/createMeeting', body);

      // console.log('', );
      console.log('res of create meet', res);
      if (res.code === 200) {
        toast('Meeting Created Successfully');
        _getMeetings();
        onClose();
      } else {
        toast('Something went wrong');
      }
    } catch (error) {
      console.error('error while creating meet', error);
    } finally {
      setShowUpdateBtn(true);
    }
  };

  console.log(moment(meetData.fromTime).format('h:mm A'));
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2 title="Add Meeting" onBack={onClose} />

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
                  value={meetData.venue}
                  style={{flex: 1, backgroundColor: '#fff'}}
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

          <View>
            <Text style={styles.textLableStyle}>Subject</Text>
            <TextInput
              onChangeText={e => {
                setMeetData({...meetData, subjet: e});
              }}
              placeholder="Enter Subject"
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
              }}
            />
          </View>

          <Spacer />

          <View>
            <Text style={styles.textLableStyle}>Meeting Agenda</Text>
            <TextInput
              value={meetData.agenda}
              onChangeText={e => {
                setMeetData({...meetData, agenda: e});
              }}
              placeholder="Enter Meeting Agenda"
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
              }}
            />
          </View>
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
            onPress={showUpdateBtn ? () => _addMeetHandler() : null}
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
              console.log("\n\n\n\nroot cause",selectedDate.toLocaleString());
              console.log(moment(selectedDate).format('h:mm A'))
              console.log(moment(selectedDate).format('hh:mm:ss'))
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
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 15},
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
