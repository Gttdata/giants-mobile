import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import {SECONDARY_TEXT_COLOR} from '../constants/Constants';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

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
  const heightX = useSharedValue(50);
  const [readtext, setReadtext] = useState(true);

  const readMore = () => {
    setReadtext(false);
  };

  const readLess = () => {
    setReadtext(true);
  };

  // console.log(readtext);
  console.log('new component');

  const animateSpread = () => {
    console.log('spread animate stated',heightX.value);
    heightX.value = withTiming(
      300,
      {
        duration: 700,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      e => {
        console.log('ReadText animateSpread complete', e);
        runOnJS(readMore)();
        console.log('spread animate ended',heightX.value);
      },
    );
  };

  const animateShrink = () => {
    heightX.value = withTiming(
      50,
      {
        duration: 700,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      e => {
        console.log('ReadText animateShrink complete', e);
        runOnJS(readLess)();
      },
    );
  };

  let sty = useAnimatedStyle(() => {
    return {
      height: heightX.value,
    };
  });

  let reducedText = (
    <MathJaxSvg fontSize={14} color="#000000" fontCache={true}>
      {`<div>  ${text} </div>`}
    </MathJaxSvg>
  );

  return (
    <Animated.View
      style={{paddingHorizontal: paddingHorizontal ? paddingHorizontal : 0}}>
      {/* below is my animation */}

      <Animated.View
        style={[
          {
            width: '100%',
            backgroundColor: '#fff',
            overflow: 'hidden',
          },
          // ,
          // sty,
        ]}>
        {readtext && (
          <Pressable onPress={() => {setReadtext(false)}} style={{width: '100%', height: 70, overflow: 'hidden'}}>
            <MathJaxSvg fontSize={14} color="#000000" fontCache={true}>
              {`<div>${text}</div>`}
            </MathJaxSvg>
          </Pressable>
        )}
        {readtext == false  && (
          <Pressable onPress={() => {setReadtext(true)}} style={{width: '100%',  padding: 10, }}>
            <MathJaxSvg fontSize={14} color="#000000" fontCache={true}>
              {`<div>${text}</div>`}
            </MathJaxSvg>
          </Pressable>
        )}

        {/* <ScrollView
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={readtext ? false : true}
          scrollEnabled={readtext ? false : true}
          style={{height: '100%', width: '100%'}}>
          <Pressable
            onPress={readtext ? animateSpread : animateShrink}
            style={{height: '100%', width: '100%'}}>
            <MathJaxSvg fontSize={14} color="#000000" fontCache={true}>
              {`<div>${text}</div>`}
            </MathJaxSvg>
          </Pressable>
        </ScrollView> */}
      </Animated.View>

      {/* above is my animation */}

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
    </Animated.View>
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
