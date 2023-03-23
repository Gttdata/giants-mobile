import {ActivityIndicator, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import {BORDER_RADIUS} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import {Switch} from 'react-native-elements';
import {apiCallPost, apiCallPut} from '../../../services/Services';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toast } from '../../../global/GlobalFunctions';

const EditUnit = ({onClose, getUnits, item, }) => {

  console.log("n\nedit item", item);
  const [status, setStatus] = useState(true);
const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [fedData, setFedData] = useState([]);
  const [date, setDate] = useState(false);

  const [formData, setFormData] = useState({
    selectedFed: '',
    selectedFedName: '',
    selectedFedShortName: '',
    unitName: '',
    shortName: '',
    date: new Date(),
  })

  console.log("\n\nedit unit info", item);



  useEffect(() => {

    setFormData({
      selectedFed: item.FEDERATION_ID,
      selectedFedName: item.FEDERATION_NAME,
      selectedFedShortName: item.FEDERATION_SHORT_NAME,
      unitName: item.NAME,
      shortName: item.SHORT_NAME,
      date: new Date(item.BO_DATE),
    })
    setStatus(item.STATUS == 1 ? true : false);
    getFed()

},[]);

const editUnitHandler = async () => {


    let body = {
        BO_DATE: moment(formData.date).format('YYYY-MM-DD'),
        CIRCULAR_COUNT: item.CIRCULAR_COUNT,//
        CLIENT_ID: 1,
        DIRECTOR: item.DIRECTOR,//
        EVENT_COUNT: item.EVENT_COUNT,//
        FEDERATION_ID: formData.selectedFed,
        FEDERATION_NAME: formData.selectedFedName,//
        FEDERATION_SHORT_NAME: formData.selectedFedShortName,//
        GROUP_COUNT: item.GROUP_COUNT,//
        ID: item.ID,//
        MEETING_COUNT: item.MEETING_COUNT,//
        MEMBER_COUNT: item.MEMBER_COUNT,//
        NAME: formData.unitName,
        OFFICER1: item.OFFICER1,//
        OFFICER2: item.OFFICER1,//
        POST_COUNT: item.POST_COUNT,//
        PROJECT_COUNT: item.PROJECT_COUNT,//
        SHORT_NAME: formData.shortName,
        STATUS: status == true ? 1 : 0 ,
    }
    console.log("my body",body);

    let res = await apiCallPut('api/unit/update',body);
    console.log('unit create res', res);
    if(res.code === 200){
        toast("Unit Created Successfully");
        getUnits();
        onClose();
    }else {
        toast("Something Went Wrong");
    }
}

  const getFed = async () => {
    let res = await apiCallPost('api/federation/get', {});

    console.log('fed get res', res);

    if (res.code === 200) {
      setFedData(res.data);
    }
  };

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <Header2 title="Edit Unit" onBack={onClose} />

        <ScrollView  contentContainerStyle={{padding: 10}} >
          <Text style={styles.textLableStyle}>Federation</Text>
          <View style={[styles.container, {flexDirection: 'row'}]}>
            <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
                data={fedData}
              //   search
              maxHeight={300}
              labelField="NAME"
              valueField="ID"
              placeholder="Select Federation"
              searchPlaceholder="Search..."
                value={formData.selectedFed}
              onChange={item => {
                console.log('hello', item.ID);
                console.log('dropdown',item);
                setFormData({...formData, selectedFed: item.ID, selectedFedName: item.NAME, selectedFedShortName: item.FEDERATION_SHORT_NAME});
              }}
            />
          </View>

          <Spacer />

          <Text style={styles.textLableStyle}>Unit Name</Text>
          <View style={[styles.dateViewStyle, {width: '100%'}]}>
            <TextInput
              onChangeText={e => {
                  setFormData({...formData, unitName: e});
              }}
              placeholder="Enter Unit Name"
              value={formData.unitName}
              style={{flex: 1, backgroundColor: '#fff'}}
            />
          </View>

          <Spacer />

          <Text style={styles.textLableStyle}>Short Name</Text>
          <View style={[styles.dateViewStyle, {width: '100%'}]}>
            <TextInput
              onChangeText={e => {
                setFormData({...formData, shortName: e});
              }}
              placeholder="Enter Short Name"
              value={formData.shortName}
              style={{flex: 1, backgroundColor: '#fff'}}
            />
          </View>

          <Spacer />

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <TouchableOpacity onPress={() => {setDate(true)}} style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>Date</Text>
              <View style={styles.dateViewInputStyle}>
                <Text>{moment(formData.date).format('DD/MMM/YYYY')}</Text>
              </View>
            </TouchableOpacity>

            <View style={{flex: 1, marginLeft: 5}}>
              <Text style={styles.nameStyle}>Active Status</Text>
              <Switch
                style={{alignSelf: 'flex-start'}}
                value={status}
                onValueChange={value => setStatus(value)}
              />
            </View>
          </View>


          <Text>This functionality will be available tomorrow servers are not responding</Text>
        </ScrollView>

        <View style={styles.bottomViewStyle}>
        {/* <ActivityIndicator size="small" color="#0000ff" /> */}
        <TouchableOpacity
          onPress={onClose}
          style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={showUpdateBtn ? () => editUnitHandler() : null}
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Save & Close
            </Text>
          ) : (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {date && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={formData.date}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setDate(false);
            setFormData({...formData, date: selectedDate});
          }}
        />
      )}


      </View>
    </Modal>
  );
};

export default EditUnit;

const styles = StyleSheet.create({
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 14},
  container: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
  },
  bottomViewStyle: {
    height: 60,
    width: '100%',
    borderTopColor: '#707070',
    borderTopWidth: 1,
    paddingVertical: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
  },
  cancelButtonStyle: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3.5,
  },
  updateButtonStyle: {
    flex: 1,
    height: 48,
    backgroundColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3.5,
  },
  dateViewInputStyle: {
    // flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    height: 48,
    // width: '100%',
    justifyContent: 'center'
  },
  dateViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    width: '40%',
    height: 48,
    backgroundColor: '#fff',
    paddingHorizontal: 7,
  },
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 14,
  },
  iconStyle: {
    width: 20,
    height: 20,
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
  },
});
