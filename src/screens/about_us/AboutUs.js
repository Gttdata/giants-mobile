import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NEW_BACKGROUND_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import SimpleHeader from '../../components/new_components/SimpleHeader'

const AboutUs = ({navigation}) => {
  const backHandler = () => {
    navigation.goBack();
  }
  return (
    <View style={{flex: 1, backgroundColor: "#FFFFFF"}}>
        <SimpleHeader label='About Us' backHandler={backHandler} />

        <View style={{flex: 1, alignItems: 'center', padding: 20}}>
            <ScrollView>
            <Image 
                source={require('../../assets/new_images/AboutUs.png')}
                style={{height: 95, width: '100%'}}
            />
            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: '#343434', marginTop: 20}}>About Us</Text>
            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 10, letterSpacing: 0.5, }}>Each letter is significant in the word ‘G I A N T S’. It is an acronym and stands for Generosity, Integrity, Action, Nobility, Truthfulness and Service. these qualities are manifestations of good solid citizenship. Each member of the organisation is expected to live up to these ideals.{"\n"}
GIANTS movement provides its members an ideology base and organisation platform to enable citizens to play their role for community welfare. Every good citizen wishes to do some useful social services. Giants translate that wish into will.{"\n"}
Every citizen has a responsibility to contribute and do something which goes beyond the welfare and happiness of his own family. Our member makes a commitment that with Generosity in his heart and with Integrity as his guide, he shall carry out his Actions and with Nobility in his heart and Truth as his guide he shall do service that he shall be G I A N T S.</Text>
            </ScrollView>
        </View>
    </View>
  )
}

export default AboutUs

const styles = StyleSheet.create({})