import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { NEW_PLACEHOLDER_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_COLOR } from '../../color/Color'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { TextInput } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { toast } from '../../global/GlobalFunctions';


const AppFeedback = ({ navigation }) => {
    const [selectedStar, setSelectedStar] = useState(10);
    const backHandler = () => {
        navigation.goBack();
    }

    const onSubmitPress = () => {
        toast("Coming soon");
    }
    return (
        <View style={{ flex: 1 }}>
            <SimpleHeader label="App Feddback" backHandler={backHandler} />

            <View style={{ flex: 1, padding: 20, }}>


                    <View style={{
                        height: '45%', width: '100%', borderBottomColor: NEW_PRIMARY_COLOR, borderBottomWidth: 1.5
                    }}>

                        <Image
                            source={require('../../assets/new_images/AppFeedbackImg.png')}
                            style={{height: "100%", width: '100%'}}
                        />

                    </View>

                    <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 30 }}>Please Rate Your Experience</Text>

                    <View style={{ flexDirection: 'row' }}>
                        <Ionicons name='star' size={34} style={{ marginRight: 20 }} color={selectedStar >= 1 && selectedStar <= 5 ? "#FFD700" : null} onPress={() => setSelectedStar(1)} />
                        <Ionicons name='star' size={34} style={{ marginRight: 20 }} color={selectedStar >= 2 && selectedStar <= 5 ? "#FFD700" : null} onPress={() => setSelectedStar(2)} />
                        <Ionicons name='star' size={34} style={{ marginRight: 20 }} color={selectedStar >= 3 && selectedStar <= 5 ? "#FFD700" : null} onPress={() => setSelectedStar(3)} />
                        <Ionicons name='star' size={34} style={{ marginRight: 20 }} color={selectedStar >= 4 && selectedStar <= 5 ? "#FFD700" : null} onPress={() => setSelectedStar(4)} />
                        <Ionicons name='star' size={34} color={selectedStar >= 5 && selectedStar <= 5 ? "#FFD700" : null} onPress={() => setSelectedStar(5)} />
                    </View>

                    <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 30 }}>Review</Text>
                    
                        <TextInput
                            placeholder='Enter Your Review'
                            placeholderTextColor={NEW_PLACEHOLDER_COLOR}
                            multiline={true}
                            numberOfLines={4}
                            style={{ borderWidth: 1, borderColor: NEW_PLACEHOLDER_COLOR, borderRadius: 8, padding: 8, textAlignVertical: 'top' }}
                        />
               


                    <View style={{ flexDirection: 'row', justifyContent: 'center' }}>

                        <TouchableOpacity onPress={onSubmitPress} style={{ height: 48, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40, borderRadius: 8, marginTop: 38 }}>
                            <Text style={{ fontFamily: "Poppins-Mideum", fontSize: 14, color: '#fff' }}>Submit</Text>
                        </TouchableOpacity>

                    </View>

            </View>

        </View>
    )
}

export default AppFeedback

const styles = StyleSheet.create({})