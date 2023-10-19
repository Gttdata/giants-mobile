import { StyleSheet, Text, View, Dimensions } from 'react-native'
import React from 'react'
import WaveyHeader from './WaveyHeader'
import WaveBorder from './WaveyHeader'
import LinearGradient from 'react-native-linear-gradient';

const HT = Dimensions.get('window').height;
const WD = Dimensions.get('window').width;

const PracticeScreen = () => {
  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
        <LinearGradient colors={["#FFE8E8","#A1D2FF"]} style={{height: 200}}>
        </LinearGradient>
        <View style={{flexDirection: 'row', marginTop: -(WD/3)/2}}>
            <View style={styles.drop}></View>
            <View style={styles.drop}></View>
            {/* <View style={styles.drop}></View> */}
        </View>
    </View>
  )
}

export default PracticeScreen

const styles = StyleSheet.create({
    container: {
        position: 'relative',
      },
      drop: {
        width: WD/2,
        // height: 100,
        height: WD/2,
        borderRadius: (WD/2)/2, // Adjust the radius to control the shape
        // backgroundColor: 'blue', // Adjust the color to match your design
        backgroundColor: '#fff', // Adjust the color to match your design
      },
      shadow: {
        position: 'absolute',
        top: 120, // Adjust the distance from the drop
        left: 20, // Adjust the horizontal offset
        width: 80, // Adjust the width of the shadow
        height: 20, // Adjust the height of the shadow
        backgroundColor: 'rgba(0, 0, 0, 0.3)', // Adjust the shadow color and opacity
        borderRadius: 10, // Adjust the radius to control the shape of the shadow
        elevation: 5, // Adjust the elevation to control the shadow depth
      },
})