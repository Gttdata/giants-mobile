import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Header2 from '../../../components/Header2';
import {ScrollView} from 'react-native';
import {Image} from 'react-native';
import {BORDER_RADIUS} from '../../../constants/Constants';
import { Spacer } from '../../../components/Spacer';
import { TouchableOpacity } from 'react-native';

const BODGroup = ({navigation}) => {
  return (
    <View style={{flex: 1}}>
      <Header2 title="Add BOD Member" onBack={() => navigation.goBack()} />

      <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 10}}>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>President</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>

            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>

        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>VPI</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>VPE</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Secretory</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Treasurer</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Director1</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Director2</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Director3</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Director4</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        {/* Main View */}
        <View
          style={{
            borderWidth: 0.7,
            borderColor: '#a9a9a9',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
            padding: 10,
          }}>
            <Text style={{textAlign: 'right', fontFamily: 'Poppins-Bold', fontSize: 18}}>Director5</Text>
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <Image
            source={require('../../../assets/Avataar.jpg')}
            style={{height: 90, width: 90, borderRadius: 45}}
            resizeMode="cover"
          />

            <Text style={{fontFamily: 'Poppins-Bold', fontSize: 16}}>Rohit Kulkarni</Text>
            <Text style={{fontFamily: 'Poppins-Light',fontSize:10}}>9989876599</Text>

            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>Giants Wellfare Foundation Federation 2C</Text>

            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16}}>Young Group Bhilwadi</Text>
            <TouchableOpacity style={{borderRadius:BORDER_RADIUS, borderWidth: 0.7, borderColor: '#a9a9a9', paddingHorizontal:13, paddingVertical:6}}><Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text></TouchableOpacity>
            </View>
        </View>
        <Spacer/>
        
      </ScrollView>
    </View>
  );
};

export default BODGroup;

const styles = StyleSheet.create({});
