import { StyleSheet, Text, View, Modal } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import { BORDER_RADIUS, SECONDARY_COLOR } from '../../constants/Constants'

const CalendarModal = ({ setCalendarEvent, _addMeetHandler,  forWhich, onClose}) => {

    const cancelHandler = () => {
      onClose();
    };

    const okHandler = async () => {

        try {
         await  setCalendarEvent();
         await  _addMeetHandler(forWhich);
        } catch (error) {
            console.error('meet handler error',error);
        }

    }

    const noHandler = () => {
        try {
            _addMeetHandler(forWhich);
        } catch (error) {
            console.error('noHandler error',error);
        }
    }

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333370',
        }}>
        <View style={{width: '90%', padding: 10, backgroundColor: '#fff', borderRadius: BORDER_RADIUS}}>
          {/* Header */}
          <View style={{paddingBottom: 25}}>
            <Text>Would you like to add this meeting to Calendar ?</Text>
          </View>

          <View style={{flexDirection: 'row', }}>
            <TouchableOpacity
              onPress={cancelHandler}
              style={[
                styles.touchbleBtnBaseSty,
                {
                  borderColor: SECONDARY_COLOR,
                  color: SECONDARY_COLOR,
                  marginRight: 4,
                },
              ]}>
              <Text style={[styles.btnBaseSty]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={noHandler}
              style={[
                styles.touchbleBtnBaseSty,
                {backgroundColor: SECONDARY_COLOR, color: '#fff',marginRight: 4,},
              ]}>
              <Text style={[styles.btnBaseSty, {color: '#fff'}]}>No, Thanks</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={okHandler}
              style={[
                styles.touchbleBtnBaseSty,
                {backgroundColor: SECONDARY_COLOR, color: '#fff'},
              ]}>
              <Text style={[styles.btnBaseSty, {color: '#fff'}]}>Ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default CalendarModal

const styles = StyleSheet.create({
  touchbleBtnBaseSty: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 6, borderRadius: BORDER_RADIUS,borderWidth: 0.7, borderColor: SECONDARY_COLOR},
  btnBaseSty: {fontFamily: 'Poppins-Regular', fontSize:12}
});