import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const ProjectNameRead = ({text}) => {
    const [readMore, setReadMore] = useState(false);
    if(text == null || text == undefined || text == '' || text == ' '){
        null;
    }

    

  return (
    <View style={styles.container}>
      {readMore == false ? (
        <Text
        numberOfLines={2}
          style={{width: '100%', flexWrap: 'wrap', overflow: 'hidden'}}
          onPress={() => {
            setReadMore(true);
          }}>
          {text.slice(0, 400)}
        </Text>
      ) : (
        <Text
          style={{width: '100%',  flexWrap: 'wrap', overflow: 'hidden'}}
          onPress={() => {
            setReadMore(false);
          }}>
          {text}
        </Text>
      )}
    </View>
  );
}

export default ProjectNameRead

const styles = StyleSheet.create({
    container: {flexWrap: 'wrap', flex: 1, overflow: 'hidden', }
})