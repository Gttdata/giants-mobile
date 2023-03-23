import {StyleSheet, Text, View, Modal} from 'react-native';
import React from 'react';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
} from '../../constants/Constants';
import {TextInput} from 'react-native';
import {TouchableOpacity} from 'react-native';

const RejectByModal = ({
  textInputValue,
  setTextInputValueCallback,
  rejectCallBack,
  onClose,
}) => {
  return (
    <Modal
      visible={true}
      onRequestClose={onClose}
      animationType="slide"
      transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333370',
        }}>
        <View style={{backgroundColor: '#fff', width: '90%'}}>
          {/* Headder */}
          <View
            style={{
              height: 60,
              justifyContent: 'center',
              borderBottomWidth: 1,
              borderBottomColor: BOX_BORDER_COLOR,
              paddingHorizontal: 20,
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 14,
                color: PRIMARY_TEXT_COLOR,
              }}>
              Reject
            </Text>
          </View>

          {/* Middle Part */}
          <View style={{padding: 20}}>
            <TextInput
              placeholder="Enter Reason"
              placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
              multiline={true}
              numberOfLines={3}
              style={{
                backgroundColor: '#fff',
                borderRadius: BORDER_RADIUS,
                borderWidth: 1,
                borderColor: BOX_BORDER_COLOR,
                textAlignVertical: 'top',
                paddingHorizontal: 6
              }}
              value={textInputValue}
              onChangeText={e => {
                setTextInputValueCallback(e);
              }}
            />
          </View>

          {/* Button Part */}
          <View style={{flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 10, borderTopColor: BOX_BORDER_COLOR, borderTopWidth: 1}}>
            <TouchableOpacity
            onPress={onClose}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 24,
                justifyContent: 'center',
                alignItems: 'center',
                borderColor: PRIMARY_COLOR,
                borderWidth: 1,
                marginRight: 5,
              }}>
              <Text
                style={{fontFamily: 'Poppins-Regular', color: PRIMARY_COLOR}}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={rejectCallBack}
              style={{
                flex: 1,
                height: 48,
                borderRadius: 24,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: PRIMARY_COLOR,
                marginLeft: 5,
              }}>
              <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
                Reject
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text>RejectByModal</Text>
      </View>
    </Modal>
  );
};

export default RejectByModal;

const styles = StyleSheet.create({});
