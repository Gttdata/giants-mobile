import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NEW_BACKGROUND_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import SimpleHeader from '../../components/new_components/SimpleHeader'

const PrivacyPolicy = ({navigation}) => {
  return (
    <View style={{flex: 1, backgroundColor: "#FFFFFF"}}>
        <SimpleHeader label='Privacy Policy' backHandler={()=> navigation.goBack()} />

        <View style={{flex: 1, alignItems: 'center', padding: 20}}>
            <ScrollView>
            <Image 
                source={require('../../assets/new_images/PrivacyPolicy.png')}
                style={{height: 95, width: '100%'}}
            />
            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: '#343434', marginTop: 20}}>Privacy Policy</Text>


            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 10, letterSpacing: 0.5, }}>UjjVilas Technologies & Software Pvt. Ltd, its subsidiaries, and any other directly controlled entities as may exist from time to time, hereinafter referred to as ‘UjjVilas’, ‘we’, ‘us’ or ‘our’ is committed to respecting your privacy and choices.

This document uses the term UjjVilas, we, us, our, which means the UjjVilas as an organization, its people (employees or contractors), vendors, sub-contractors, and the processes.

By agreeing to avail of the services and by submitting your personal information, you consent to the collection, transfer, processing, storage, disclosure, and other uses thereof as described in this Privacy Policy.

This document outlines the data privacy protection policy of the organization UjjVilas. It describes in detail, how UjjVilas collects, processes, and discloses information, and what choices you have with respect to the information. While UjjVilas had always been diligent in protecting corporate and personal data, this policy is an amendment to the existing protection in light of the GDPR compliance’s requirements. This policy is also amended to bring better readability and clarity, in order to prevent any ambiguity in terms of its content and/or intentions.</Text>
            </ScrollView>
        </View>
    </View>
  )
}

export default PrivacyPolicy

const styles = StyleSheet.create({})