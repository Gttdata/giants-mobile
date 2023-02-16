import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import { SECONDARY_TEXT_COLOR } from '../constants/Constants';

const ReadText = ({text, paddingHorizontal}) => {

  const [readtext, setReadtext] = useState(true);

  const readMore = () => {
    setReadtext(false);
  };

  const readLess = () => {
    setReadtext(true);
  };

  return (
    <View
      style={{paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0}}>
      {readtext && (
        <Text style={styles.mainTextStyle}>{text.slice(0, 200)}</Text>
      )}
      {readtext == false && <Text style={styles.mainTextStyle}>{text}</Text>}

      {/* <Text>{readtext ? "Read more" : "Read less"}</Text> */}

      {readtext ? (
        text.length >= 200 && (
          <Text
            style={[
              styles.readMoreLessStyle,
              {paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0},
            ]}
            onPress={readMore}>
            Read more
          </Text>
        )
      ) : (
        <Text style={[
          styles.readMoreLessStyle,
          {paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0},
        ]} onPress={readLess}>
          Read less
        </Text>
      )}
    </View>
  );
};

export default ReadText;

const styles = StyleSheet.create({
  readMoreLessStyle: {
    textAlign: 'right',
    fontFamily: 'Poppins-Regular',
    fontSize: 9,
    paddingHorizontal: 10,
    color: '#828282',
  },
  mainTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: SECONDARY_TEXT_COLOR
  },
});
