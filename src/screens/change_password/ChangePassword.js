import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'
import React, {useState} from 'react'
import { useDispatch } from 'react-redux';
import { BORDER_RADIUS } from '../../constants/Constants';
import { apiCallPost } from '../../services/Services';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { Modal } from 'react-native';
import { toast } from '../../global/GlobalFunctions';
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../color/Color';

const ChangePassword = ({setModalVisible}) => {

    const [currentPassword, setCurrentPassword] = useState('');
    const [currentPageModal, setCurrentPageModal] = useState(1);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [userModalVisible, setUserModalVisible] = useState(false);
    const [loader, setLoader] = useState(false);
    const dispatch = useDispatch();
  return (
    <Modal
    // style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff'}}
    visible={true}
    onRequestClose={() => {
      setModalVisible(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }}
    animationType="slide"
    transparent
    >
    <TouchableOpacity
      onPress={() => {
        setModalVisible(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }}
      style={styles.modalViewContainer}>
      <View style={styles.innerModalContainer}>
        <View style={styles.headerBar}>
          <Text
            style={{fontSize: 16, fontFamily: 'Poppins-SemiBold', color: NEW_TEXT_DARK_COLOR, letterSpacing: 0.2}}>
            Change Password
          </Text>
          <AntDesign
            onPress={() => {
              setCurrentPageModal(1);
              setModalVisible(false);
              setCurrentPassword('');
              setNewPassword('');
              setConfirmPassword('');
            }}
            name="close"
            color={'#000'}
            size={30}
            style={{marginRight: 0}}
          />
        </View>

        {/* Current Password Input */}
        {currentPageModal === 1 ? (
          <View
            style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.startTextStyle}>*</Text>
              <Text style={styles.textLableStyle}>Current Password</Text>
            </View>
            <View style={{paddingHorizontal: 14}}>
              <TextInput
                placeholder="Enter Your Current Password"
                value={currentPassword}
                onChangeText={e => setCurrentPassword(e)}
                style={styles.textInputStyle}
              />
            </View>
          </View>
        ) : (
          <View>
            <View
            // style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}
            >
              <View style={{flexDirection: 'row'}}>
                <Text style={styles.startTextStyle}>*</Text>
                <Text style={styles.textLableStyle}>New Password</Text>
              </View>
              <View style={{paddingHorizontal: 14}}>
                <TextInput
                  placeholder="Enter Your New Password"
                  value={newPassword}
                  maxLength={16}
                  onChangeText={e => setNewPassword(e)}
                  style={styles.newTextinputStyle}
                />
              </View>
            </View>

            <View
              style={{
                borderBottomColor: '#D9D9D9',
                borderBottomWidth: 1,
              }}>
              {/* style={{borderBottomColor: '#D9D9D9', borderBottomWidth: 1}}> */}
              <View style={{flexDirection: 'row'}}>
                <Text style={styles.startTextStyle}>*</Text>
                <Text style={styles.textLableStyle}>
                  Confirm Password
                </Text>
              </View>
              <View style={{paddingHorizontal: 14}}>
                <TextInput
                  placeholder="Enter Your Confirm Password"
                  value={confirmPassword}
                  maxLength={16}
                  onChangeText={e => setConfirmPassword(e)}
                  style={styles.confirmTextinputStyle}
                />
              </View>
            </View>
          </View>
        )}

        {/* Check Button */}
        {currentPageModal === 1 ? (
          <TouchableOpacity
            onPress={() => {


              try {
                console.log('globale pass', global.userPassword);
                console.log('cuure pass', currentPassword);
                if (
                  global.userPassword == currentPassword &&
                  currentPassword != ''
                ) {
                  setCurrentPageModal(2);
                } else {
                  alert('wrong password');
                }
              } catch (error) {
                console.error("Check error");
              }
             
            }}
            style={styles.touchableStyle}>
            <Text style={styles.checkButtonStyle}>Check</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={async () => {

              //do here min 8 num validation
              if(confirmPassword.length <8 || newPassword.length <8){
                toast("Enter Minimum 8 Character");
                return
              }
              if (newPassword == '') {
                toast('Please Enter New Password');
                return;
              } else if (confirmPassword == '') {
                toast('Please Enter Confirm Password');
                return;
              }

              try {
                if (newPassword === confirmPassword) {
                  let body = {
                    MEMBER_ID: global.userID + '',
                    NEW_PASSWORD: newPassword,
                    OLD_PASSWORD: global.userPassword,
                  };
                  const res = await apiCallPost(
                    'api/member/changepassword',
                    body,
                  );
                  console.log('\n\n\n\nres of change pass', res);
                  console.log('body',body);
                  console.log("new pass",newPassword);
                  if (res.code == 200) {
                     setCurrentPassword('');
                     setNewPassword('');
                    setConfirmPassword('');
                    setCurrentPageModal(1);
                    setModalVisible(false);
                    
                    toast('Password updated successfully');
   
                  } else toast('Something went wrong');
                } else {
                  alert('wrong password');
                }
              } catch (error) {
                console.error("stupid error", error);
              }
             
            }}
            style={styles.touchableStyle}>
            <Text style={styles.checkButtonStyle}>Update Password</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  </Modal>
  )
}

export default ChangePassword

const styles = StyleSheet.create({
    innerModalContainer: {
        width: '84%',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#D9D9D9',
        borderRadius: BORDER_RADIUS,
      },
      modalViewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
        backgroundColor: '#00000070',
        // borderRadius: BORDER_RADIUS
      },
      textInputStyle: {
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#D9D9D9',
        width: '100%',
        height: 40,
        textAlignVertical: 'center',
        justifyContent: 'center',
        marginBottom: 78,
        borderRadius: BORDER_RADIUS,
      },
      headerBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderBottomColor: '#D9D9D9',
        borderBottomWidth: 1,
      },
      startTextStyle: {
        marginLeft: 14,
        marginTop: 48,
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 0.5,
        marginBottom: 20,
        color: NEW_PRIMARY_COLOR,
      },
      textLableStyle: {
        fontFamily: "Poppins-Regular",
        color: NEW_TEXT_COLOR,
        marginLeft: 14,
        marginTop: 48,
        fontSize: 14,
        // fontWeight: '500',
        // letterSpacing: 0.5,
        marginBottom: 20,
      },
      touchableStyle: {
        height: 40,
        marginVertical: 10,
        borderRadius: 24,
        marginHorizontal: 10,
        borderWidth: 1,
        overflow: 'hidden',
        backgroundColor: NEW_PRIMARY_COLOR,
        // backgroundColor: '#FF4B4B',
        // flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      checkButtonStyle: {
        color: '#FFF',
        letterSpacing: 0.5,
        fontFamily: 'Poppins-Regular',
      },
      confirmTextinputStyle: {
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#D9D9D9',
        width: '100%',
        height: 40,
        textAlignVertical: 'center',
        justifyContent: 'center',
        marginBottom: 54,
        borderRadius: BORDER_RADIUS,
      },
      newTextinputStyle: {
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: '#D9D9D9',
        width: '100%',
        height: 40,
        textAlignVertical: 'center',
        justifyContent: 'center',
        marginBottom: 0,
        borderRadius: BORDER_RADIUS,
      },
})