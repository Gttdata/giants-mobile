import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
// import MathJax from 'react-native-mathjax';

const ReadText2 = ({text}) => {
  const [readtext, setReadtext] = useState(true);


  let res = '';
  if(text != undefined && text != null){
    res = text.replace(/\\/g, "");
  }
  
  let res2 = res.replace(/font-size:14px/g,"");
  console.log('back slash',res);
  console.log('back slash res2',res2);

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

      {readtext && res && (
        <TouchableOpacity
          onPress={readMore}
          style={{height: 40, overflow: 'hidden'}}>
          <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
            {/* {`<div>  ${res.substring(0,200)} </div>`} */}
            {`<div>  ${res2} </div>`}
          </MathJaxSvg>
        </TouchableOpacity>
      )}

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

      {readtext == false && res && (
        <TouchableOpacity onPress={readLess}>
          <MathJaxSvg fontSize={16} color="#000000" fontCache={true}>
            {`<div>  ${res2} </div>`}
          </MathJaxSvg>
        </TouchableOpacity>
      )}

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
