import {StyleSheet} from 'react-native';
import { PRIMARY_COLOR, PRIMARY_TEXT_COLOR, SECONDARY_COLOR } from '../../constants/Constants';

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
    width: '90%',
    marginTop: 40,
    borderColor: '#D9D9D9',
    paddingHorizontal: 14,
  },
  loginTouchableSty: {
    height: 48,
    width: '90%',
    backgroundColor: '#FF4B4B',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    // marginTop: 40,
  },
  imgWrapper: {
    padding: 60,
    backgroundColor: '#fff',
    marginTop: -70,
    borderRadius: 170,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    elevation: 10,
    shadowColor: SECONDARY_COLOR,
  },
  mainTextSty: {
    fontFamily: 'Poppins-Bold',
    fontSize: 16,
    marginTop: 30,
    color: '#2E2E2E',
  },
  subContainer: {
    backgroundColor: '#fff',
    height: '65%',
    width: '87%',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 150,
  }
});
