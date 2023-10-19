import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { StatusBar } from 'react-native'
import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../color/Color'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Dropdown } from 'react-native-element-dropdown';


const data = [
  { label: 'Item 1', value: '1' },
  { label: 'Item 2', value: '2' },
  { label: 'Item 3', value: '3' },
  { label: 'Item 4', value: '4' },
  { label: 'Item 5', value: '5' },
  { label: 'Item 6', value: '6' },
  { label: 'Item 7', value: '7' },
  { label: 'Item 8', value: '8' },
];


const FederationMonthlyReport = ({ navigation }) => {

  const [value, setValue] = useState(null); 
  const [isFocus, setIsFocus] = useState(false);

    const backHandler = () => {
        navigation.goBack();
    }

    const DATA = [{ month: "April" }, { month: "May" }, { month: "June" }];

    return (
        <View style={{ flex: 1, backgroundColor: NEW_BACKGROUND_COLOR }}>
            <StatusBar
                backgroundColor={NEW_PRIMARY_COLOR}
            />
            {/* <SimpleHeader label="Monthly Report" backHandler={backHandler} /> */}
        <View style={{ height: 106, width: '100%', backgroundColor: '#fff', elevation: 5 }}>
          <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, }}>
            {/* left side */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={backHandler}>
                <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
              </TouchableOpacity>
              <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_COLOR, marginLeft: 16 }}>Monthly Report</Text>
            </View>

          </View>

          {/* Dropdown */}
          <View style={{ flexDirection: 'row', paddingHorizontal: 20 }}>

            <View style={{ flex: 1 }}>
              <View style={styles.container}>
                <Dropdown
                  style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={data}
                  search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? 'Select Unit' : '...'}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setValue(item.value);
                    setIsFocus(false);
                  }}

                />
              </View>
            </View>


            <View style={{ flex: 1 , marginLeft: 10}}>
              <View style={styles.container}>
                <Dropdown
                  style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={data}
                  search
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  placeholder={!isFocus ? 'Select Group' : '...'}
                  searchPlaceholder="Search..."
                  value={value}
                  onFocus={() => setIsFocus(true)}
                  onBlur={() => setIsFocus(false)}
                  onChange={item => {
                    setValue(item.value);
                    setIsFocus(false);
                  }}

                />
              </View>
            </View>
          </View>
        </View>

            <View style={{ flex: 1, padding: 10 }}>

                {DATA.map((item, index) => <View key={`$month_report_${index}`} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20, paddingHorizontal: 10, borderRadius: 8, backgroundColor: '#fff', marginBottom: 10 }}>
                    <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_DARK_COLOR }}>{item.month}</Text>

                    <View style={{ flexDirection: 'row' }}>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_TEXT_DARK_COLOR }}>View Report</Text>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_PRIMARY_COLOR, marginLeft: 10 }}>Download</Text>
                    </View>
                </View>)}

            </View>
        </View>
    )
}

export default FederationMonthlyReport


const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    // padding: 16,
  },
  dropdown: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 12,
  },
  placeholderStyle: {
    fontSize: 12,
  },
  selectedTextStyle: {
    fontSize: 12,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 12,
  },
});