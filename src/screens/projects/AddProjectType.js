import {StyleSheet, Text, View, Modal, ActivityIndicator, TouchableOpacity, TextInput} from 'react-native';
import React from 'react';
import Entypo from 'react-native-vector-icons/Entypo';
import {BORDER_RADIUS, BOX_BORDER_COLOR} from '../../constants/Constants';
import {Switch} from 'react-native-elements';
import {useState} from 'react';
import { apiCallPost } from '../../services/Services';
import { toast } from '../../global/GlobalFunctions';

const AddProjectType = ({getProjects, onClose}) => {
  const [type, setType] = useState('');
  const [typeStatus, setTypeStatus] = useState(true);
  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const createAddProjectType = async () => {
    try {


        if(type == ''){
            toast("Please Enter Type");
            return;
        }

        if (!type.replace(/\s/g, '').length) {
            toast('Please Enter Valid Text As A Event Type');
            return;
          }
          let s1 = '' + type;
          s1 = s1.trim();

setShowUpdateBtn(false);

        let body = {
            CLIENT_ID: 1,
            NAME: s1,
            STATUS: typeStatus,
        }
        let res = await apiCallPost('api/project/create',body);

        console.log('add project res',res);  
        if(res.code == 200){
            toast("Project Type Created Successfully");
            getProjects();
            onClose();
        }else{
            toast(res.message);
        }
        
        console.log("type",type)
        console.log("s1",s1)
        console.log("typeStatus",typeStatus)
    } catch (error) {
        console.log('add project type',error)
    } finally{
        setShowUpdateBtn(false);
    }
  };

  return (
    <Modal
      visible={true}
      onRequestClose={onClose}
      transparent
      animationType="fade">
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
          backgroundColor: '#33333370',
        }}>
        <View
          style={{
            width: '100%',
            borderColor: BOX_BORDER_COLOR,
            borderWidth: 0.7,
            borderRadius: BORDER_RADIUS,
            paddingHorizontal: 10,
            backgroundColor: '#fff',
          }}>
          <View
            style={{
              height: 60,
              borderBottomColor: '#D9D9D9',
              borderBottomWidth: 1,
              flexDirection: 'row',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 10,
            }}>
            <Text>Add Project Type</Text>
            <Entypo name="cross" size={22} />
          </View>

          <View style={{padding: 10}}>
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#000',
              }}>
              Type
            </Text>
            <TextInput
              placeholder="Enter Type"
              onChangeText={(e) => setType(e)}
              value={type}
              style={{
                borderWidth: 0.7,
                borderColor: BOX_BORDER_COLOR,
                height: 40,
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                borderRadius: BORDER_RADIUS,
                paddingHorizontal: 10,
                marginBottom: -2,
              }}
            />

            <Text
              style={{
                marginTop: 10,
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
                color: '#000',
              }}>
              Status
            </Text>

            <View style={{alignSelf: 'flex-start', marginBottom: 25}}>
              <Switch
                value={typeStatus}
                onValueChange={value => setTypeStatus(value)}
              />
            </View>
          </View>

          <View style={styles.bottomViewStyle}>
            {/* <ActivityIndicator size="small" color="#0000ff" /> */}
            <TouchableOpacity
              onPress={() => {
                // navigation.goBack();
                onClose();
              }}
              style={styles.cancelButtonStyle}>
              <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={showUpdateBtn ? () => createAddProjectType() : null}
              style={styles.updateButtonStyle}>
              {showUpdateBtn ? (
                <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                  Create & Close
                </Text>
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
  );
};

export default AddProjectType;

const styles = StyleSheet.create({
  bottomViewStyle: {
    height: 60,
    width: '100%',
    borderTopColor: BOX_BORDER_COLOR,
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
