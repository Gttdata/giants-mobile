import { FlatList, StyleSheet, Text, View, Dimensions } from 'react-native'
import React, {useRef} from 'react'

const DATA = [{name: 'Sahil', id: 1}, {name: 'Harsh', id:2}, {name: 'Amit', id:3}];
const {height, width} = Dimensions.get("window");

const Slider = () => {
    const myRef = useRef();

    const render = ({item}) => {
        return (
            <View style={{borderColor: '#000', borderWidth: 1, padding: 10, flex: 1, width:width, backgroundColor: 'gray' }}>
                <Text>{item.name}</Text>
            </View>
        )
    }
  return (
    <View>
      {/* <Text>Slider</Text> */}

      <Text>Slider</Text>

      <FlatList
      ref={myRef}
      data={DATA}
      keyExtractor={(item) => `${item.id}`}
      horizontal
      renderItem={render}
      />


      <FlatList
      myRef={myRef}
      data={DATA}
      pagingEnabled={true}
      onViewableItemsChanged={e => {
        console.log('onViewableItemsChanged : ',e);
        let obj = {
          index: e?.viewableItems?.[0].index,
          animated: true,
        }
        myRef?.current.scrollToIndex(obj);
      }}
      keyExtractor={(item) => `${item.id}`}
      horizontal
      renderItem={render}
      />
    </View>
  )
}

export default Slider

const styles = StyleSheet.create({})