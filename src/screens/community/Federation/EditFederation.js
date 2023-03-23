import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
} from '../../../constants/Constants';
import {Switch} from 'react-native-elements';
import {Spacer} from '../../../components/Spacer';
import { apiCallPut } from '../../../services/Services';
import { toast } from '../../../global/GlobalFunctions';

const EditFederation = ({getFed, item, onClose}) => {
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    status: true,
  });
  const [isFetching, setIsFetching] = useState(false);


  useEffect(() => {

    setFormData({
        name: item.NAME, shortName: item.SHORT_NAME, status: item.STATUS == 1 ? true : false
    })

  },[]);



  const editHandler = async () => {
    console.log('editHandler called');


    try {

        let body ={
            CENTRAL_COMMITTEE1: item.CENTRAL_COMMITTEE1,
            CENTRAL_COMMITTEE2: item.CENTRAL_COMMITTEE2,
            CENTRAL_COMMITTEE3: item.CENTRAL_COMMITTEE3,
            CIRCULAR_COUNT: item.CIRCULAR_COUNT,
            CLIENT_ID: 1,
            CO_ORDINATOR: item.CO_ORDINATOR,
            CO_SECRETORY: item.CO_SECRETORY,
            EVENT_COUNT: item.EVENT_COUNT,
            FEDERATION_OFFICER1: item.FEDERATION_OFFICER1,
            FEDERATION_OFFICER2: item.FEDERATION_OFFICER2,
            FEDERATION_OFFICER3: item.FEDERATION_OFFICER3,
            FEDERATION_OFFICER4: item.FEDERATION_OFFICER4,
            FEDERATION_OFFICER5: item.FEDERATION_OFFICER5,
            FEDERATION_OFFICER6: item.FEDERATION_OFFICER6,
            FEDERATION_OFFICER7: item.FEDERATION_OFFICER7,
            FEDERATION_OFFICER8: item.FEDERATION_OFFICER8,
            FEDERATION_OFFICER9: item.FEDERATION_OFFICER9,
            FEDERATION_OFFICER10: item.FEDERATION_OFFICER10,
            FEDERATION_OFFICER11: item.FEDERATION_OFFICER11,
            FEDERATION_OFFICER12: item.FEDERATION_OFFICER12,
            FEDERATION_OFFICER13: item.FEDERATION_OFFICER13,
            FEDERATION_OFFICER14: item.FEDERATION_OFFICER14,
            FEDERATION_OFFICER15: item.FEDERATION_OFFICER15,
            GROUP_COUNT: item.GROUP_COUNT,
            ID: item.ID,
            IPP: item.IPP,
            MEETING_COUNT: item.MEETING_COUNT,
            MEMBER_COUNT: item.MEMBER_COUNT,
            NAME: formData.name,
            POST_COUNT: item.POST_COUNT,
            PRESIDENT: item.PRESIDENT,
            PRO1: item.PRO1,
            PRO2: item.PRO2,
            PROJECT_COUNT: item.PROJECT_COUNT,
            SECRETORY: item.SECRETORY,
            SHORT_NAME: formData.shortName,
            SPECIAL_COMMITTEE1: item.SPECIAL_COMMITTEE1,
            SPECIAL_COMMITTEE2: item.SPECIAL_COMMITTEE2,
            SPECIAL_COMMITTEE3: item.SPECIAL_COMMITTEE3,
            SPECIAL_OFFICER1: item.SPECIAL_OFFICER1,
            SPECIAL_OFFICER2: item.SPECIAL_OFFICER2,
            SPECIAL_OFFICER3: item.SPECIAL_OFFICER3,
            SPECIAL_OFFICER4: item.SPECIAL_OFFICER4,
            STATUS: formData.status == true ? 1 : 0,
            TREASURER: item.TREASURER,
            UNIT_COUNT: item.UNIT_COUNT,
            VP1: item.VP1,
            VP2: item.VP2,
            VP3: item.VP3,
        }
        let res = await apiCallPut('api/federation/update',body);

        if(res.code == 200){

            toast('Successfully Updated Federation');
            getFed();
            onClose();
        }
        
    } catch (error) {
        console.error('editHandler error', error);
    } finally{
        setIsFetching(false);
    }
  }

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#fff'}}>
        <Header2 title="Edit Federation" onBack={onClose} />

        <View style={{flex: 1, padding: 10}}>
          <Text>Federation Name</Text>
          <TextInput
            placeholder="Enter Federation Name"
            maxLength={250}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={{
              borderColor: BOX_BORDER_COLOR,
              borderWidth: 1,
              borderRadius: BORDER_RADIUS,
              padding: 8,
              color: '#000',
            }}
            value={formData.name}
            onChangeText={e => {
              setFormData({...formData, name: e});
            }}
          />

          <Spacer />

          <Text>Short Name</Text>
          <TextInput
            placeholder="Enter Short Name"
            maxLength={20}
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            style={{
              borderColor: BOX_BORDER_COLOR,
              borderWidth: 1,
              borderRadius: BORDER_RADIUS,
              padding: 8,
              color: '#000',
            }}
            value={formData.shortName}
            onChangeText={e => {
              setFormData({...formData, shortName: e});
            }}
          />

          <Spacer />

          {/* Switch */}
          <View style={{alignSelf: 'flex-start'}}>
            <Text style={styles.textLableStyle}>
              {formData.status ? 'All' : 'None'}
            </Text>
            <Switch
              value={formData.status}
              onValueChange={value => setFormData({...formData, status: value})}
            />
          </View>
        </View>

        <View style={{flexDirection: 'row', paddingHorizontal: 10, borderTopColor: BOX_BORDER_COLOR, borderTopWidth: 1, paddingVertical: 4}}>
          <TouchableOpacity
          onPress={onClose}
            style={{
              flex: 1,
              height: 48,
              borderWidth: 1,
              borderColor: PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center', borderRadius: 24,
              marginRight: 5,
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_COLOR}}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
          onPress={() => { isFetching ? ()=> {} : editHandler()}}
            style={{flex: 1, height: 48, backgroundColor: PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center', borderRadius: 24, marginLeft: 5}}>
            { isFetching ? 
            <ActivityIndicator color={'#fff'} size='small' /> : 
            <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
              Update & Close
            </Text>}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default EditFederation;

const styles = StyleSheet.create({});
