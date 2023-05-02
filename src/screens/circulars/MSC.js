import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import { BORDER_RADIUS, BOX_BORDER_COLOR, SECONDARY_TEXT_COLOR } from '../../constants/Constants';

const data1 = [
  { label: 'Item 1', value: '1' },
  { label: 'Item 2', value: '2' },
  { label: 'Item 3', value: '3' },
  { label: 'Item 4', value: '4' },
  { label: 'Item 5', value: '5' },
  { label: 'Item 6', value: '6' },
  { label: 'Item 7', value: '7' },
  { label: 'Item 8', value: '8' },
];

const MSC = ({data, selected, setSelected}) => {
//   const [selected, setSelected] = useState([]);

  return (
    <View 
    style={styles.container}
    // style={ selected.length >= 1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, borderRadius: BORDER_RADIUS} : {} }
    >
      <MultiSelect
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        search
        data={data ? data : data1}
        labelField="NAME"
        valueField="ID"
        placeholder="Select item"
        searchPlaceholder="Search..."
        value={selected}
        onChange={item => {
          setSelected(item);
        }}

        selectedStyle={styles.selectedStyle}
      />
    </View>
  );
};

export default MSC;

const styles = StyleSheet.create({
  container:{ padding: 0 },
  dropdown: {
    // height: 50,
    padding: 4,
    // backgroundColor: 'transparent',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
    borderWidth: 0.7, borderColor: BOX_BORDER_COLOR,
    borderRadius: BORDER_RADIUS,
    color: SECONDARY_TEXT_COLOR
  },
  placeholderStyle: {
    fontSize: 13,
    color: SECONDARY_TEXT_COLOR
  },
  selectedTextStyle: {
    fontSize: 13,
    color: SECONDARY_TEXT_COLOR
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 13,
    color: SECONDARY_TEXT_COLOR
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
  },
});