import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {PRIMARY_COLOR, SECONDARY_COLOR} from '../../constants/Constants';
import {Image} from 'react-native';
import {Modal} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { toast } from '../../global/GlobalFunctions';
import { apiCallPost } from '../../services/Services';

const NewPassword = ({onClose, closeOtpScreen, MOBILE_NUMBER}) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');


  const updatePasswordHandler = async () => {

    if(newPassword !== confirmPassword){
    return;
    }

    let body = {
        MOBILE_NUMBER : MOBILE_NUMBER,
        PASSWORD : confirmPassword
    }
    let res = await apiCallPost('member/forgotpassword',body);
    if(res.code === 200){
        toast("Password Changed Successfully");
        onClose();
        closeOtpScreen();
    }else {
        toast("Something Went Wrong");
    }

  }
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <View
          style={{
            padding: 60,
            backgroundColor: '#fff',
            marginTop: -70,
            borderRadius: 170,
            borderWidth: 1,
            borderColor: PRIMARY_COLOR,
            elevation: 10,
            shadowColor: SECONDARY_COLOR,
          }}>
          <Image
            source={require('../../assets/LOGO.jpg')}
            style={{width: 220, height: 220, borderRadius: 40}}
          />
        </View>
        <Text
          style={{
            fontSize: 16,
            marginTop: 30,
            fontFamily: 'Poppins-Bold',
          }}>
          GIANTS WELLFARE FOUNDATION
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: 'Poppins-Regular',
          }}>
          Set Your New Password
        </Text>

        <TextInput
          value={newPassword}
          onChangeText={text => {
              setNewPassword(text);
          }}
          placeholder="New Password"
          maxLength={10}
          style={{
            fontFamily: 'Poppins-Regular',
            backgroundColor: '#fff',
            height: 48,
            borderWidth: 0.7,
            borderColor: '#D9D9D9',
            width: '90%',
            borderRadius: 24,
            paddingHorizontal: 15,
            marginTop: 10,
            textAlignVertical: 'center',
          }}
          keyboardType="numeric"
        />

        <TextInput
          value={confirmPassword}
          onChangeText={text => {
              setConfirmPassword(text);
          }}
          placeholder="Confirm Password"
          maxLength={10}
          style={{
            fontFamily: 'Poppins-Regular',
            backgroundColor: '#fff',
            height: 48,
            borderWidth: 0.7,
            borderColor: '#D9D9D9',
            width: '90%',
            borderRadius: 24,
            paddingHorizontal: 15,
            marginTop: 10,
            textAlignVertical: 'center',
          }}
          keyboardType="numeric"
        />

        <TouchableOpacity
        onPress={() => {
            updatePasswordHandler();

        }}
          style={{
            height: 48,
            borderRadius: 24,
            backgroundColor: PRIMARY_COLOR,
            width: '90%',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 15,
          }}>
          <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
            Update Password
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onClose}
          style={{
            height: 48,
            width: 48,
            borderRadius: 24,
            borderWidth: 0.7,
            backgroundColor: '#fff',
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: PRIMARY_COLOR,
            position: 'absolute',
            top: 20,
            left: 20,
          }}>
               <Ionicons
        //   onPress={onBack ? () => onBack() : null}
            name="return-up-back"
            color={PRIMARY_COLOR}
            size={28}
            style={{marginRight: 10}}
          />

        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default NewPassword;

const styles = StyleSheet.create({});
