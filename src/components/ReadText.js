import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import {SECONDARY_TEXT_COLOR} from '../constants/Constants';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';

const mmlOptions = {
  messageStyle: 'none',
  extensions: ['tex2jax.js'],
  jax: ['input/TeX', 'output/HTML-CSS'],
  tex2jax: {
    inlineMath: [
      ['$', '$'],
      ['\\(', '\\)'],
    ],
    displayMath: [
      ['$$', '$$'],
      ['\\[', '\\]'],
    ],
    processEscapes: true,
  },
  TeX: {
    extensions: [
      'AMSmath.js',
      'AMSsymbols.js',
      'noErrors.js',
      'noUndefined.js',
    ],
  },
};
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
      { text &&  readtext && (
        <TouchableOpacity onPress={readMore}>
        <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
          {`<div>  ${text.slice(0, 200)} </div>`}
        </MathJaxSvg>
        </TouchableOpacity>
      )}

      {text && readtext == false && (
         <TouchableOpacity onPress={readLess}>
        <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
          {`<div>${text}</div>`}
        </MathJaxSvg>
        </TouchableOpacity>
      )}
      {readtext ? (
        text &&
        text.length >= 150 && (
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
        <Text
          style={[
            styles.readMoreLessStyle,
            {paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0},
          ]}
          onPress={readLess}>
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
    marginBottom: 4,
  },
  mainTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: SECONDARY_TEXT_COLOR,
  },
});
