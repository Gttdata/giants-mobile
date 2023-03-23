import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';

const ReadText2 = ({text}) => {
  const [readtext, setReadtext] = useState(true);

  const readMore = () => {
    setReadtext(false);
  };

  const readLess = () => {
    setReadtext(true);
  };

  return (
    <View style={{}}>
      {/* {readtext &&  text && (
        <MathJax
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
          `<div` + text.substring(0,200) + '</div>'
        }>
      </MathJax>
      )} */}

{ readtext &&  text && <MathJaxSvg 
  fontSize={16}
  color="#000000"
  fontCache={true}
>
  {`<div>  ${text.substring(0,200)} </div>`}
</MathJaxSvg>}

      {/* {readtext == false && text && (
        <MathJax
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
          `<div>` + text + '</div>'
        }>
      </MathJax>
      )} */}

{ readtext == false && text  && <MathJaxSvg 
  fontSize={16}
  color="#000000"
  fontCache={true}
>
  {`<div>  ${text} </div>`}
</MathJaxSvg>}



      {readtext && text != null ? (
        text.length >= 200 && (
          <Text style={[styles.readMoreLessStyle, {}]} onPress={readMore}>
            Read more
          </Text>
        )
      ) : (
        <Text style={[styles.readMoreLessStyle, {}]} onPress={readLess}>
          Read less
        </Text>
      )}
    </View>
  );
};

export default ReadText2;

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
    color: '#828282',
  },
});
