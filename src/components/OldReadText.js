import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import {SECONDARY_TEXT_COLOR} from '../constants/Constants';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';




const mmlOptions = {
  messageStyle: "none",
  extensions: ["tex2jax.js"],
  jax: ["input/TeX", "output/HTML-CSS"],
  tex2jax: {
    inlineMath: [
      ["$", "$"],
      ["\\(", "\\)"],
    ],
    displayMath: [
      ["$$", "$$"],
      ["\\[", "\\]"],
    ],
    processEscapes: true,
  },
  TeX: {
    extensions: [
      "AMSmath.js",
      "AMSsymbols.js",
      "noErrors.js",
      "noUndefined.js",
    ],
  },
};
const OldReadText = ({text, paddingHorizontal}) => {

        console.log('Old Component');

  return (
    <View
      style={{paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0}}>
      {/* {readtext && (
        <Text style={styles.mainTextStyle}>{text.slice(0, 200)}</Text>
      )} */}
        <MathJax
        mathJaxOptions={mmlOptions}
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          flexShrink: 1,
          padding: 0,
          margin: 0,
        }}
        color={'black'}
        fontSize={16}
        fontCache={true}
        html={
          `<div style="color: ${'black'}">` + text + '</div>'
        }>
        {/* {name} */}
      </MathJax>
      {/* {readtext == false && <Text style={styles.mainTextStyle}>{text}</Text>} */}

    </View>
  );
};


export default OldReadText;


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
    color: SECONDARY_TEXT_COLOR,
  },
});



