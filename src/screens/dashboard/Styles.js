import {StyleSheet} from 'react-native';
import { BORDER_RADIUS, BOX_BORDER_COLOR, PLACEHOLDER_TEXT_COLOR, PRIMARY_TEXT_COLOR, SECONDARY_TEXT_COLOR } from '../../constants/Constants';

export const styles = StyleSheet.create({
  subContainer:{
    // height: 300,
    width: '100%',
    backgroundColor: '#fff',
    elevation: 6,
    // flex: 1,
    borderRadius: 8,
  },
  headerStyle: {
    height: 52,
    width: '100%',
    backgroundColor: '#FFF',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    // position: 'absolute',
    // top: 0,
    // right: 0, 
    // left: 0,
    zIndex: 10,
    shadowColor: '#000',
    elevation: 8,
  },
  horizontalScrollItemContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    elevation: 7,
    borderRadius: BORDER_RADIUS,
    marginRight: 20,
  },
  cardUpperPartContainer: {
    opacity: 1,
    borderBottomWidth: 10,
    borderBottomColor: '#ff8d73',
    width: '100%',
    // height: 70,
    flexDirection: 'row',
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 7,
  },
  cardBottomText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: SECONDARY_TEXT_COLOR,
    textAlign: 'center'
  },
  cardBottomCount: {
    textAlign: 'center',
    fontFamily: 'Poppins-SemiBold',
    color: PRIMARY_TEXT_COLOR
  },
  microView: {
    height: 70, flex: 1,
    justifyContent: 'center', alignItems: 'center', overflow: 'scroll'
  },
  headerTextStyle: {
    fontFamily: 'Poppins-Bold',
    color: PRIMARY_TEXT_COLOR
  },
  dropdown: {
    height: 36,
    width: '30%',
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
    fontSize: 12,
    color: PLACEHOLDER_TEXT_COLOR,
    fontFamily: 'Poppins-Regular',
    marginTop: 2,
  },
  selectedTextStyle: {
    fontSize: 12,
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
    fontSize: 12,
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
