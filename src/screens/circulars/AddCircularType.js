import { StyleSheet, Text, View, Modal, TextInput } from 'react-native'
import React, {useState} from 'react'
import Header2 from '../../components/Header2'
import { BORDER_RADIUS, BOX_BORDER_COLOR, PLACEHOLDER_TEXT_COLOR } from '../../constants/Constants'
import { Spacer } from '../../components/Spacer'
import { Switch } from 'react-native-elements'
import { TouchableOpacity } from 'react-native'
import { ActivityIndicator } from 'react-native'
import { apiCallPost } from '../../services/Services'
import { toast } from '../../global/GlobalFunctions'



const AddCircularType = ({circularCount, _getCircularType, onClose}) => {

    const [showUpdateBtn, setShowUpdateBtn] = useState(true);
    const [formData, setFormData] = useState({
        circularType: '', status: true
    })


    const addCircularTypeHandler = async () => {

        
        try {
            setShowUpdateBtn(false);
        console.log("formData",formData); 
        let body = {
            CLIENT_ID: 1,
            // ID: 0,
            NAME: formData.circularType,
            SEQ_NO: circularCount+1,
            STATUS: formData.status,
        }
        console.log('body',body);
        let res = await apiCallPost('api/circularType/create',body);
        console.log('circular type res',res);
        if(res.code == 200)   {
            toast('Circular Type Created Successfully');
            _getCircularType();
            onClose();
        }
        } catch (error) {
        console.error('addCircularTypeHandler',error);
        } finally{
            setShowUpdateBtn(true);
        }
    }

  return (
    <Modal visible={true} onRequestClose={onClose} >
    <View style={{flex: 1,}}>
    <Header2 onBack={onClose} title={'Add Circular Type'} />
    <View style={{flex: 1,padding: 10}}>
      <Text>Circular Type</Text>
      <TextInput 
      placeholder='Enter Type' 
      onChangeText={(e) => {setFormData({...formData,  circularType: e})}}
      value={formData.circularType}
      placeholderTextColor={PLACEHOLDER_TEXT_COLOR} 
      style={{borderColor: BOX_BORDER_COLOR, borderWidth: 1, borderRadius: BORDER_RADIUS, padding: 8, color: '#000'}}
      />

      <Spacer/>

      <View style={{alignSelf: 'flex-start'}}>
                <Text style={{marginHorizontal: 10, }}>
                  Status
                </Text>
                <Switch
                  value={formData.status}
                  onValueChange={value => {setFormData({...formData, status: value})}}
                />
              </View>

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
                    // setNewEventModal(false);
                    onClose();
                  }}
                  style={styles.cancelButtonStyle}>
                  <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>
                    Close
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {addCircularTypeHandler()}}
                  style={styles.updateButtonStyle}>
                  {showUpdateBtn ? (
                    <Text style={{color: '#FFF', letterSpacing: 0.5}}>Save & Close</Text>
                  ) : (
                    <View>
                      {/* <Text>Hi dkfdk</Text> */}
                      <ActivityIndicator size="small" color="#FFF" />
                    </View>
                  )}
                </TouchableOpacity>
              </View>
    </View>
    </Modal>
  )
}

export default AddCircularType

const styles = StyleSheet.create({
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
})