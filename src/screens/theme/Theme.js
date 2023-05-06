import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  setBackgroundColor,
  setDefaultState,
} from '../../redux/features/theme/theme';
// import {storagemmkv} from '../../..';
import {storagemmkv}from '../../constants/Constants';
import ColorPicker from 'react-native-wheel-color-picker';
import {BORDER_RADIUS} from '../../constants/Constants';
import { toast } from '../../global/GlobalFunctions';

const Theme = () => {
  const dispatch = useDispatch();
  const state = useSelector(state => state.themer);
  console.log('themer state', state);

  const [color, setColor] = useState('');

  const onColorChange = color => {
    setColor(color);
  };

  return (
    <ScrollView
      contentContainerStyle={{padding: 45}}
      style={{flex: 1, backgroundColor: '#212021'}}>
      <View style={styles.sectionContainer}>
        <ColorPicker
          color={color}
          onColorChange={color => {
            try {
                // console.log('color selected', color);
              onColorChange(color);
            //   dispatch(setBackgroundColor(color));
            //   storagemmkv.set('themeColor', color);
            } catch (error) {
              console.error('theme selector method error', error);
            }
          }}
          //   onColorChangeComplete={color => alert(`Color selected: ${color}`)}
          thumbSize={30}
          sliderSize={30}
          noSnap={true}
          row={false}
        />
      </View>

      <View style={{width: '100%', padding: 30,  backgroundColor: '#fff', marginTop: 50,  }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          }}>
          <TouchableOpacity
            onPress={() => {
              try {
                onColorChange('#fff0f5');
                dispatch(setDefaultState());
                storagemmkv.set('themeColor', 'white');
                toast('Default Theme Applied');
              } catch (error) {
                console.error('set Default theme selector method error', error);
              }
            }}
            style={{
              backgroundColor: '#fff',
              borderRadius: BORDER_RADIUS,
              borderWidth: 1,
              borderColor: '#ff9999',
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 4,
              flex: 1
            }}>
            <Text style={{color: '#ff9999', padding: 14}}>Set Default</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
                try {
                    // console.log('color selected', color);
                    let oldColor = storagemmkv.getString('themeColor');
                    if(oldColor == color){
                        toast('Already Applied');
                        return;
                    }
                    if(color == '#ffffff' || color == '#ffff' || color == '#fff' || color == '#ffffffff'){
                        toast('white is not allowed');
                        return;
                    }
                  onColorChange(color);
                  dispatch(setBackgroundColor(color));
                  storagemmkv.set('themeColor', color);
                  toast('Applied Successfully');
                } catch (error) {
                  console.error('theme selector method error', error);
                }
            }}
            style={{
              backgroundColor: '#fff',
              borderRadius: BORDER_RADIUS,
              borderWidth: 1,
              borderColor: '#1890ff',
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 4,
              flex: 1
            }}>
            <Text style={{color: '#1890ff', padding: 14}}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default Theme;

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 70,
    paddingHorizontal: 24,
  },
});
