import { StyleSheet, Text, View, Modal } from 'react-native'
import React, { useCallback, useState } from 'react'
import Header2 from '../../components/Header2';
import CB from '../../components/CB';
import { TextInput } from 'react-native';
import {Switch} from 'react-native-elements';
import { BORDER_RADIUS, BOX_BORDER_COLOR, PLACEHOLDER_TEXT_COLOR } from '../../constants/Constants';
import { apiCallPost } from '../../services/Services';
import { toast } from '../../global/GlobalFunctions';

const TextField = ({title, isMandatory}) => {

    return (
        <View style={{flexDirection: 'row', marginBottom: 6}}>
            {isMandatory && <Text style={{color:'red', marginRight: 6}}>*</Text>}
            <Text>{title}</Text>
        </View>
    )
}
 
const CTP = ({value,onChangeText, placeholder = ""}) => {

    return (
<View>
<TextInput 
        value={value} 
        onChangeText={onChangeText} 
        placeholder={placeholder}
        placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
        style={{borderWidth: 1, borderColor: BOX_BORDER_COLOR, borderRadius: BORDER_RADIUS, padding: 6}}
        />
</View>
    )
}

const Spacer = () => <View style={{height: 14}}/>


const CreateProgrammeType = ({setProgrammeModal, closeProgrammeModal}) => {


    const [programmeText, setProgrammeText] = useState('');
    const [status, setStatus] = useState(true);


    const close = useCallback( () => {
        setProgrammeModal(false);
    },[]);



    const saveHandler = async () => {
        try{

            if(programmeText == ""){
                toast('Please Enter Programme Type');
                return;
            }

            let body = {
                CLIENT_ID: 1,
                NAME: programmeText,
                STATUS: status
            }

            let res = await apiCallPost('api/programmeType/create', body);

            if(res.code == 200){
                toast("Programme Type Created Successfully");
                closeProgrammeModal();
            }else {
                toast("Something went worng");
            }

        }catch(error){
            console.warn('saveHandler error',error);
        }
    }

  return (
    <Modal visible={true} onRequestClose={close} >
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2 title="Add Programme Type " onBack={close} />
        {/* Main body */}
        <View style={{flex: 1, backgroundColor: '#FAFAFA', padding: 14}}>

        <TextField title="Programme Type" isMandatory={true} />

        <CTP value={programmeText} onChangeText={setProgrammeText} placeholder='Enter Programme Type' />

        <Spacer/>
        <TextField title="Status" isMandatory={true} />
        
        <Switch value={status} onValueChange={setStatus} style={{alignSelf: 'flex-start'}}/>

        </View>

        {/* Bottom Button */}
        <View style={styles.bottomViewStyle}>
            <CB onPress={saveHandler} title="Save & Close" />
            <CB onPress={close} title="Cancel" border={true} />
        </View>
    </View>
    </Modal>
  )
}

export default CreateProgrammeType

const styles = StyleSheet.create({
    bottomViewStyle: {
        height: 60,
        width: '100%',
        borderTopColor: '#707070',
        borderTopWidth: 1,
        paddingVertical: 7,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        paddingHorizontal: 22,
      },
})