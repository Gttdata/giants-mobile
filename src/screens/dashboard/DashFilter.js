import {StyleSheet, Text, View, Modal} from 'react-native';
import React from 'react';
import { Dropdown } from 'react-native-element-dropdown';
import { BORDER_RADIUS, BOX_BORDER_COLOR, PLACEHOLDER_TEXT_COLOR, PRIMARY_TEXT_COLOR } from '../../constants/Constants';

const YEARDATA = [{VALUE: '2024-2023'},{VALUE: '2023-2022'},{VALUE: '2022-2021'},{VALUE: '2021-2020'},{VALUE: '2020-2019'},]

const DashFilter = ({ selectedYear ,setSelectedYear, onClose}) => {
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View>
        <Text>Year</Text>

        <Dropdown
          style={[styles.dropdown, ]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          itemTextStyle={styles.itemTextStyle}
          data={YEARDATA}
        //   search
          maxHeight={300}
          labelField="VALUE"
          valueField="VALUE"
          placeholder="Select Year"
          searchPlaceholder="Search..."
          value={selectedYear}
          onChange={item => {
            // setValue(item.value);
            console.log('hello', item.VALUE);
            // setEventData({...eventData, selectedEventsValue: item.ID});
            setSelectedYear(item.VALUE);
          }}
        />
      </View>
    </Modal>
  );
};

export default DashFilter;

const styles = StyleSheet.create({
    dropdown: {
        height: 48,
        // backgroundColor: 'transparent',
        borderRadius: BORDER_RADIUS,
        paddingHorizontal: 10,
        backgroundColor: '#FFF',
        // borderBottomColor: 'gray',  
        // borderBottomWidth: 0.5,
        color: '#000',
        borderWidth: 0.7,
        borderColor: BOX_BORDER_COLOR,
        marginHorizontal: 10
      },
      placeholderStyle: {
        fontSize: 14,
        color: PLACEHOLDER_TEXT_COLOR,
        fontFamily: 'Poppins-Regular'
      },
      selectedTextStyle: {
        fontSize: 14,
        fontFamily: 'Poppins-Regular',
        color: '#000',
      },
      itemTextStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: '#000',
      },
      iconStyle: {
        width: 20,
        height: 20,
        color: '#000',
      },
      inputSearchStyle: {
        height: 40,
        fontSize: 16,
      },
      icon: {
        marginRight: 5,
      },
      selectedStyle: {
        borderRadius: 12,
        fontFamily: 'Poppins-Regular',
        color: PRIMARY_TEXT_COLOR
      },
});
