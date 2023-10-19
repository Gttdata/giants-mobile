import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { NEW_BACKGROUND_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import SimpleHeader from '../../components/new_components/SimpleHeader';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Octicons from 'react-native-vector-icons/Octicons';

const SEARCH = () => <View style={{height: 40, borderWidth: 1, borderColor: '#AAAAAA', borderRadius: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginTop: 20}}>
<AntDesign name="search1" size={20} color={NEW_TEXT_SECONDARY_COLOR} style={{marginRight: 10}} />
<Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: "#AAAAAA"}}>Search</Text>
</View>

const FAQ = ({navigation}) => {

    const [isExpanded, setIsExpanded] = useState({ visible: false, viewKey: 0});

  return (
    <View style={{flex: 1, backgroundColor: "#FFFFFF"}}>
        <SimpleHeader label='FAQ' backHandler={()=> navigation.goBack()} />

        <View style={{flex: 1, alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10}}>
            <ScrollView>
                <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: '#343434'}}>We are here to help you with anything and everything on this app</Text>


                <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR}}>
                In this application we expect at a day’s start is you, better and happier than yesterday. We have got you covered share your concern or check our frequently asked questions listed below.
                </Text>

                <SEARCH/>

                <Text style={{fontFamily: 'Poppins-Medium', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 20, marginBottom: 10}}>Frequently Asked Questions</Text>





                <View style={{borderWidth: 1, borderColor: "#AAAAAA", height: (isExpanded.visible && isExpanded.viewKey == 1 )  ? null: 30, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, overflow: 'hidden', marginBottom: 10}}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR}}>How to change password?</Text>    
                        <Octicons 
                        onPress={()=> {setIsExpanded(prevState => {
                            
                            return (
                                { visible: !prevState.visible, viewKey: 1}
                            )
                            }
                            )}} 
                        name={ (isExpanded.visible && isExpanded.viewKey == 1) ? 'dash' : 'plus'} size={20} color={NEW_TEXT_COLOR} />

                    </View>

                    <Text>
                    You can change your password first you have press on menu button(you can find on main screen) then press on key button to get into the password changing screen. There you can change your password
                    </Text>
                </View>



                <View style={{borderWidth: 1, borderColor: "#AAAAAA", height: (isExpanded.visible && isExpanded.viewKey == 2 )  ? null: 30, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, overflow: 'hidden', marginBottom: 10}}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR}}>How to create posts</Text>    
                        <Octicons 
                        onPress={()=> {setIsExpanded(prevState => {
                            
                            return (
                                { visible: !prevState.visible, viewKey: 2}
                            )
                            }
                            )}} 
                        name={ (isExpanded.visible && isExpanded.viewKey == 2) ? 'dash' : 'plus'} size={20} color={NEW_TEXT_COLOR} />

                    </View>

                    <Text>
                    First you have to go to posts screen by pressing on posts icon in the main screen then you can find the Plus button on your bottom right of the screen press on it then You can fill the fields and post it.
                    </Text>
                </View>

            </ScrollView>
        </View>
    </View>
  )
}

export default FAQ

const styles = StyleSheet.create({})