import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';
import MathJax from 'react-native-mathjax';

const ReadMoreComp = ({data}) => {

    const [text, setText] = useState(data);
    const [readMore, setReadMore] = useState(false);
    // cosnt [readMore, setReadMore] = useState(false);

    useEffect(() => {
        if(data){
            setText(data)
        }
    },[]);
  return (
    <View>
        {/* { text && (readMore == false) && <Text>{text.substring(0,200)}</Text>}
        { text && (readMore == true) && <Text>{text}</Text> } */}


        {/* { text && (readMore == false) && <MathJaxSvg fontSize={12} color="#000000" fontCache={true}>{`<div>${text.substring(0,200)}</div>`}</MathJaxSvg>}
        { text && (readMore == true) && <MathJaxSvg fontSize={12} color="#000000" fontCache={true}>{`<div>${text}</div>`}</MathJaxSvg> } */}






        { text && (readMore == false) && <MathJax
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
          `<div style="color: ${'black'}">` + text.substring(0,200) + '</div>'
        }>
      </MathJax>}


        { text && (readMore == true) && 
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
          `<div style="color: ${'black'}">` + text + '</div>'
        }>
      </MathJax> }





        { text && (readMore == false) && <Text onPress={() => {setReadMore(true)}} style={{textAlign: 'right'}}>read more</Text>}
        { text && (readMore == true) && <Text onPress={() => {setReadMore(false)}} style={{textAlign: 'right'}}>read less</Text>}
      <Text>ReadMoreComp</Text>
    </View>
  )
}

export default ReadMoreComp

const styles = StyleSheet.create({})