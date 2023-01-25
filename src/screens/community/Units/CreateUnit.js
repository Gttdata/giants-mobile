import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import {BORDER_RADIUS, SECONDARY_COLOR} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import {Switch} from 'react-native-elements';
import {apiCallPost} from '../../../services/Services';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {toast} from '../../../global/GlobalFunctions';

const CreateUnit = ({onClose, getUnits}) => {
  const [status, setStatus] = useState(true);
  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [fedData, setFedData] = useState([]);
  const [date, setDate] = useState(false);

  const [ fedListLoader, setFedListLoader] = useState(false);



  const [formData, setFormData] = useState({
    selectedFed: '',
    unitName: '',
    shortName: '',
    date: new Date(),
  });

  useEffect(() => {
    getFed();
  }, []);

  const createUnitHandler = async () => {


    let UNIT = formData.unitName;
    let SHORT = formData.shortName;
    if (!UNIT.replace(/\s/g, '').length) {
      console.log(
        'string only contains whitespace (ie. spaces, tabs or line breaks)',
      );
      toast('Please Enter Valid Text As A Unit Name');
      return;
    }
    if (!SHORT.replace(/\s/g, '').length) {
      console.log(
        'string only contains whitespace (ie. spaces, tabs or line breaks)',
      );
      toast('Please Enter Valid Text As A Short Name');
      return;
    }


    try {
      setShowUpdateBtn(false);
      if (formData.selectedFed == '') {
        toast('Please Select Federation');
        return;
      } else if (formData.unitName == '') {
        toast('Please Enter Unit Name');
        return;
      } else if (formData.shortName == '') {
        toast('Please Enter Short Name');
        return;
      }
  
      let body = {
        BO_DATE: moment(formData.date).format('YYYY-MM-DD'),
        CLIENT_ID: 1,
        FEDERATION_ID: formData.selectedFed,
        // NAME: formData.unitName,
        // SHORT_NAME: formData.shortName,
        NAME: UNIT.trim(),
        SHORT_NAME: SHORT.trim(),
        STATUS: status,
      };
      console.log('my body', body);
      // return;
  
      let res = await apiCallPost('api/unit/create', body);
      console.log('unit create res', res);
      if (res.code === 200) {
        toast('Unit Created Successfully');
        getUnits(); 
        onClose();
      } else {
        toast('Something Went Wrong');
      }
    } catch (error) {
      console.error('create unit error',error);
    } finally{
      setShowUpdateBtn(true);
    }
  };


  const getFed = async () => {

    try {
      setFedListLoader(true);
      let res = await apiCallPost('api/federation/get', {});
  
      console.log('fed get res', res);
  
      if (res.code === 200) {
        setFedData(res.data);   
      }
    } catch (error) {
      console.error('get fed list error',error);
    } finally{
      setFedListLoader(false);
    }
 
  };

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <Header2 title="Create Unit" onBack={onClose} />

        <ScrollView contentContainerStyle={{padding: 10}}>
          <Text style={styles.textLableStyle}>Federation</Text>
          <View style={[styles.container, {flexDirection: 'row'}]}>
            <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              disable={fedListLoader}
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
                setFormData({...formData, selectedFed: item.ID});
              }}
            />
            { fedListLoader && <ActivityIndicator color={SECONDARY_COLOR} size='small' />}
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
            <TouchableOpacity
              onPress={() => {
                setDate(true);
              }}
              style={{flex: 1, marginRight: 5}}>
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
        </ScrollView>

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              // navigation.goBack();
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => createUnitHandler() : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Create & Close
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

export default CreateUnit;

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
    justifyContent: 'center',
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
