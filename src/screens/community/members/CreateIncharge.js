import { StyleSheet, Text, View, Modal } from 'react-native'
import React, { useState } from 'react'
import Header2 from '../../../components/Header2'
import TextField from '../../../components/TextField';
import CTP from '../../../components/CTP';
import CB from '../../../components/CB';
import { apiCallPost } from '../../../services/Services';
import { toast } from '../../../global/GlobalFunctions';
import { Switch } from 'react-native-elements';

const Spacer = () => <View style={{height: 14}}/>

const CreateIncharge = ({ getIncharge, onClose }) => {

    const [text, setText] = useState('');
    const [status, setStatus] = useState(true);

    const saveHandler = async () => {
        try {
            if(text == ""){
                toast('Please Enter Incharge Area');
                return;
            }

            let body = {
                CLIENT_ID: 1,
                NAME: text,
                STATUS: status,
            }

            let res = await apiCallPost('api/inchargeArea/create',body);

            if(res.code == 200){
                toast('Incharge Area Created Successfully');
                getIncharge();
                onClose();
            }else {
                toast(res.message+"");
            }
            
        } catch (error) {
            console.error('saveHandler of CreateIncharge method',error);
        }
    }

    return (
        <Modal visible={true} onRequestClose={onClose} >
            <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
                <Header2 title="Add Incharge Area" onBack={onClose} />

                <View style={{ flex: 1, backgroundColor: '#FAFAFA', padding: 14 }}>

                    <TextField title="Incharge Area Name" isMandatory={true} />

                    <CTP value={text} onChangeText={setText} placeholder='Enter Incharge Area Name' />

                    <Spacer />
                    <TextField title="Status" isMandatory={true} />
                    <Switch value={status} onValueChange={setStatus} style={{ alignSelf: 'flex-start' }} />

                </View>

                {/* Bottom Button */}
                <View style={styles.bottomViewStyle}>
                    <CB onPress={saveHandler} title="Save & Close" />
                    <CB onPress={onClose} title="Cancel" border={true} />
                </View>

            </View>
        </Modal>
    )
}

export default CreateIncharge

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