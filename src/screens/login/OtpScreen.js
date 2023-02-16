import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {Modal} from 'react-native';
import {Image} from 'react-native';
import {
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {TextInput} from 'react-native';
import {TouchableOpacity} from 'react-native';
import {useState} from 'react';
import {toast} from '../../global/GlobalFunctions';
import NewPassword from './NewPassword';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {apiCallPost} from '../../services/Services';

const OtpScreen = ({onClose}) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [OTP, setOTP] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [newPasswordModal, setNewPasswordModal] = useState(false);

  const [countDown, setCountDown] = useState(180);

  useEffect(() => {
    const interval = setInterval(() => {
      otpSent ? setCountDown(countDown - 1) : null;
    }, 1000);

    if (countDown <= 0) {
      setOtpSent(false);
      setCountDown(180);
    }
    // countDown <= 0 ? () => {} : null;

    return () => clearInterval(interval);
  }, [otpSent, countDown]);

  const verifyOtpHandler = async () => {
    let body = {
      MOBILE_NUMBER: mobileNumber,
      OTP: OTP,
    };
    let res = await apiCallPost('member/verifyOtp', body);
    if (res.code === 200) {
      setNewPasswordModal(true);
    } else {
      toast('Something Went Wrong');
    }
  };

  const otpHandler = async () => {
    let body = {
      MOBILE_NUMBER: mobileNumber,
    };
    let res = await apiCallPost('member/sendOTP', body);

    if (res.code === 200) {
      toast(res.message);
      setOtpSent(true);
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
            color: '#3E3E3E',
          }}>
          GIANTS WELLFARE FOUNDATION
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: 'Poppins-Regular',
            color: '#828282',
          }}>
          {otpSent == false
            ? 'Enter Your Registered Mobile Number'
            : `Enter OTP code that received on ${mobileNumber}.`}
        </Text>

        {!otpSent ? (
          <TextInput
            value={mobileNumber}
            onChangeText={num => {
              if (num.match('^[0-9]*$')) {
                setMobileNumber(num);
              } else toast('Enter Valid Number');
            }}
            placeholder="Mobile Number"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={10}
            style={styles.textinputStyle}
            keyboardType="numeric"
          />
        ) : (
          <TextInput
            value={OTP}
            onChangeText={num => {
              if (num.match('^[0-9]*$')) {
                setOTP(num);
              } else toast('Enter Valid OTP');
            }}
            placeholder="Enter OTP"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            maxLength={6}
            style={styles.textinputStyle}
            keyboardType="numeric"
          />
        )}

        {otpSent ? <Text> Resend in {countDown}s</Text> : null}

        {otpSent ? (
          <TouchableOpacity
            onPress={verifyOtpHandler}
            style={styles.sendBtnStyle}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Verify OTP
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={otpHandler} style={styles.sendBtnStyle}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Send OTP
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={onClose} style={styles.cancelBtnStyle}>
          <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_COLOR}}>
            Cancel
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose} style={styles.backBtnStyle}>
          <Ionicons
            //   onPress={onBack ? () => onBack() : null}
            name="return-up-back"
            color={PRIMARY_COLOR}
            size={28}
            style={{marginRight: 10}}
          />
        </TouchableOpacity>
      </View>
      {newPasswordModal && (
        <NewPassword
          onClose={() => setNewPasswordModal(false)}
          closeOtpScreen={onClose}
          MOBILE_NUMBER={mobileNumber}
        />
      )}
    </Modal>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  sendBtnStyle: {
    height: 48,
    borderRadius: 24,
    backgroundColor: PRIMARY_COLOR,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  cancelBtnStyle: {
    height: 48,
    borderRadius: 24,
    borderWidth: 0.7,
    backgroundColor: '#fff',
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
    borderColor: PRIMARY_COLOR,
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
  },
  textinputStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000',
    backgroundColor: '#fff',
    height: 48,
    borderWidth: 0.7,
    borderColor: '#D9D9D9',
    width: '90%',
    borderRadius: 24,
    paddingHorizontal: 15,
    marginTop: 10,
    textAlignVertical: 'center',
  },
});
