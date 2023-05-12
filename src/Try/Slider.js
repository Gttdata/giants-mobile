import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, {useRef} from 'react'

const DATA = [{name: 'Sahil', id: 1}, {name: 'Harsh', id:2}, {name: 'Amit', id:3}];

const Slider = () => {
    const myRef = useRef();

    const render = (item) => {
        return (
            <View>
                <Text>{item.name}</Text>
            </View>
        )
    }
  return (
    <View>
      {/* <Text>Slider</Text> */}

      <FlatList
      data={DATA}
      keyExtractor={(item) => `${item.id}`}
      renderItem={render}
      />
    </View>
  )
}

export default Slider

const styles = StyleSheet.create({})