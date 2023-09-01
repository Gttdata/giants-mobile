import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { PRIMARY_TEXT_COLOR } from '../../constants/Constants';

const MeetReadSubject = ({text}) => {
    const [readMore, setReadMore] = useState(false);
    if(text == null || text == undefined || text == '' || text == ' '){
        null;
    }


  return (
    <View style={styles.container}>
      {readMore == false ? (
        <Text
        numberOfLines={2}
          style={{fontFamily: "Poppins-Medium", width: '100%', flexWrap: 'wrap', overflow: 'hidden', color: PRIMARY_TEXT_COLOR}}
          onPress={() => {
            setReadMore(true);
          }}>
          {text.slice(0, 400)}
        </Text>
      ) : (
        <Text
          style={{fontFamily: "Poppins-Medium", width: '100%',  flexWrap: 'wrap', overflow: 'hidden', color: PRIMARY_TEXT_COLOR}}
          onPress={() => {
            setReadMore(false);
          }}>
          {text}
        </Text>
      )}
    </View>
  );
}

export default MeetReadSubject

const styles = StyleSheet.create({
    container: {flexWrap: 'wrap', flex: 1, overflow: 'hidden', }
})