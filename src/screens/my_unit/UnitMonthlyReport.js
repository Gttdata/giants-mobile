import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { StatusBar } from 'react-native'
import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../color/Color';
import Ionicons from 'react-native-vector-icons/Ionicons';

const UnitMonthlyReport = ({ navigation }) => {

    const backHandler = () => {
        navigation.goBack();
    }

    const DATA = [{ month: "April" }, { month: "May" }, { month: "June" }];

    return (
        <View style={{ flex: 1, backgroundColor: NEW_BACKGROUND_COLOR }}>
            <StatusBar
                backgroundColor={NEW_PRIMARY_COLOR}
            />
                <View>
    <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center',  paddingHorizontal: 20, elevation: 7 }}>
            {/* left side */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={backHandler}>
                <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
                </TouchableOpacity>
                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_COLOR, marginLeft: 16 }}>Monthly Report</Text>
            </View>

        </View>
    </View>

            <View style={{ flex: 1, padding: 10 }}>

                {DATA.map((item, index) => <View key={`$month_report_${index}`} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20, paddingHorizontal: 10, borderRadius: 8, backgroundColor: '#fff', marginBottom: 10 }}>
                    <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_DARK_COLOR }}>{item.month}</Text>

                    <View style={{ flexDirection: 'row' }}>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_TEXT_DARK_COLOR }}>View Report</Text>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_PRIMARY_COLOR, marginLeft: 10 }}>Download</Text>
                    </View>
                </View>)}

            </View>
        </View>
    )
}

export default UnitMonthlyReport

const styles = StyleSheet.create({})
