import {
  ScrollView,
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
import {toast} from '../../global/GlobalFunctions';
import {apiCallPost} from '../../services/Services';

const NewPassword = ({onClose, closeOtpScreen, MOBILE_NUMBER}) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showNewPassword, setShowNewPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const updatePasswordHandler = async () => {
    if (newPassword !== confirmPassword) {
      return;
    }

    let body = {
      MOBILE_NUMBER: MOBILE_NUMBER,
      PASSWORD: confirmPassword,
    };
    let res = await apiCallPost('member/forgotpassword', body);
    if (res.code === 200) {
      toast('Password Changed Successfully');
      onClose();
      closeOtpScreen();
    } else {
      toast('Something Went Wrong');
    }
  };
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
            color: '#3E3E3E'
          }}>
          GIANTS WELLFARE FOUNDATION
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: 'Poppins-Regular',
            color: '#828282'
          }}>
          Set Your New Password
        </Text>

        <View style={styles.setNewPasswordContainer}>
          <TextInput
            value={newPassword}
            onChangeText={text => {
              setNewPassword(text);
            }}
            placeholder="New Password"
            secureTextEntry={showNewPassword}
            maxLength={16}
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: '#000',
              flex: 1,
              backgroundColor: '#fff',
            }}
            // keyboardType="numeric"
          />

          {showNewPassword ? (
            <Ionicons
              onPress={() => setShowNewPassword(!showNewPassword)}
              name="eye-off-outline"
              color={'gray'}
              size={22}
            />
          ) : (
            <Ionicons
              onPress={() => setShowNewPassword(!showNewPassword)}
              name="eye-outline"
              color={'gray'}
              size={22}
            />
          )}
        </View>

        <View style={styles.setNewPasswordContainer}>
          <TextInput
            value={confirmPassword}
            onChangeText={text => {
              setConfirmPassword(text);
            }}
            placeholder="Confirm Password"
            secureTextEntry={showConfirmPassword}
            maxLength={16}
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: '#000',
              flex: 1,
              backgroundColor: '#fff',
            }}
            // keyboardType="numeric"
          />
          {showConfirmPassword ? (
            <Ionicons
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              name="eye-off-outline"
              color={'gray'}
              size={22}
            />
          ) : (
            <Ionicons
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              name="eye-outline"
              color={'gray'}
              size={22}
            />
          )}
        </View>

        <TouchableOpacity
          onPress={() => {
            if (newPassword.length <= 8 || confirmPassword.length <= 8) {
              toast('Enter Minimum 8 character');
              return;
            }
            updatePasswordHandler();
          }}
          style={styles.updateBtnStyle}>
          <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
            Update Password
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onClose}
          style={styles.backBtnStyle}>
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

const styles = StyleSheet.create({
  updateBtnStyle: {
    height: 48,
    borderRadius: 24,
    backgroundColor: PRIMARY_COLOR,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  setNewPasswordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    height: 48,
    borderWidth: 0.7,
    borderColor: '#D9D9D9',
    width: '90%',
    borderRadius: 24,
    paddingHorizontal: 15,
    marginTop: 10,
    textAlignVertical: 'center',
    overflow: 'hidden',
  },
  backBtnStyle: {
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
  }
});
