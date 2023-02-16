import {StyleSheet} from 'react-native';
import { PRIMARY_TEXT_COLOR } from '../../constants/Constants';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  textinput: {
    backgroundColor: '#FFF',
    flex: 1,
    paddingHorizontal: 14,
    // color: '#828282'
    color: PRIMARY_TEXT_COLOR
  },
  textinput_container: {
    flexDirection: 'row',
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#fff',
    alignItems: 'center',
    borderColor: '#000',
    borderWidth: 1,
    width: '100%',
    marginTop: 40,
    borderColor: '#D9D9D9',
    paddingHorizontal: 14,
  },
});
