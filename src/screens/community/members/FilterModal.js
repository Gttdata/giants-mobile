import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { Modal } from 'react-native'
import { useState } from 'react';
import { CheckBox } from 'react-native-elements';
import CB from '../../../components/CB';
import { BORDER_RADIUS, PRIMARY_TEXT_COLOR, SECONDARY_TEXT_COLOR } from '../../../constants/Constants';

const FilterModal = ({ onClose, dropStatus, activeStatus, getMembers }) => {

    const [dropStatusModal, setDropStatusModal] = useState(false);
    const [activeStatusModal, setActiveStatusModal] = useState(false);

    useEffect(() => {
        setDropStatusModal(dropStatus);
        setActiveStatusModal(activeStatus);
    }, []);


    return (
        <Modal visible={true} onRequestClose={onClose} transparent  >
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000070' }}>
                <View style={{ width: '75%', backgroundColor: '#fff', borderRadius: BORDER_RADIUS, padding: 7 }}>
                    {/* header */}
                    <View style={{ padding: 14, borderBottomColor: '#00000090', borderBottomWidth: 1 }}>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 16, color: PRIMARY_TEXT_COLOR }}>Filter</Text>
                    </View>

                    {/* Body */}
                    <View style={{ padding: 14, paddingBottom: 30 }}>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 14, color: SECONDARY_TEXT_COLOR }}>Status</Text>
                        <TouchableOpacity onPress={() => setActiveStatusModal(prevState => !prevState)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <CheckBox onPress={() => setActiveStatusModal(prevState => !prevState)} checked={activeStatusModal == true ? true : false} size={20} />
                            <Text>Active</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setDropStatusModal(prevState => !prevState)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <CheckBox onPress={() => setDropStatusModal(prevState => !prevState)} checked={dropStatusModal == true ? true : false} size={20} />
                            <Text>Dropped</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Buttons */}
                    <View style={{ height: 48, flexDirection: 'row' }}>
                        <CB title='Apply' onPress={() => {
                            getMembers({ dropStatus: dropStatusModal, activeStatus: activeStatusModal });
                            onClose();
                        }} />
                        <CB title='Cancle' border onPress={onClose} />
                    </View>

                </View>
            </View>
        </Modal>
    )
}

export default FilterModal

const styles = StyleSheet.create({});