import { StyleSheet } from "react-native";
import { BORDER_RADIUS, BOX_BORDER_COLOR, deviceHeight, PRIMARY_COLOR, PRIMARY_TEXT_COLOR, SECONDARY_COLOR, SECONDARY_TEXT_COLOR } from "../../../constants/Constants";
import { NEW_TEXT_COLOR } from "../../../color/Color";

export const styles = StyleSheet.create({
    mainContainerView: {
      backgroundColor: '#fff',
      borderColor: '#D9D9D9',
      borderWidth: 1,
      width: '95%',
      maxHeight: '80%',
      borderRadius: BORDER_RADIUS,
    },
    selectedViewContainer: {
        maxHeight: deviceHeight * 0.2,
        overflow: 'hidden',
        borderColor: BOX_BORDER_COLOR,
        borderWidth: 0.7,
        borderRadius: BORDER_RADIUS,
        padding: 10,
      },
    bottomBtnStyle: {
      borderWidth: 0.7,
      borderColor: PRIMARY_COLOR,
      borderRadius: 24,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 4,
    },
    textInputStyle: {
      borderRadius: BORDER_RADIUS,
      borderColor: BOX_BORDER_COLOR,
      borderWidth: 0.7,
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
      color: '#000',
      marginBottom: 4,
      height: 40,
      padding: 8
    },
    bottomBtnTextStyle: {
      fontFamily: 'Poppins-Regular',
      color: PRIMARY_COLOR,
    },
    headerContainerView: {
      borderBottomColor: '#D9D9D9',
      height: 60,
      justifyContent: 'center',
      borderBottomWidth: 0.7,
    },
    textLabelStyle: {fontFamily: 'Poppins-Medium', fontSize: 12, marginTop: 10, color: NEW_TEXT_COLOR },
    selectedText: {fontFamily: 'Poppins-Regular', fontSize: 12, color: PRIMARY_TEXT_COLOR},
    searched: {fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR},
    searchedItem:{fontFamily: 'Poppins-Regular', fontSize: 12, color: SECONDARY_TEXT_COLOR},
    dateAndIconWrapper: {
      flexDirection: 'row',
      borderWidth: 0.7,
      borderColor: '#D9D9D9',
      // flex: 1,
      // minHeight: 40,
      height: 40,
      borderRadius: BORDER_RADIUS,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 4,
      // backgroundColor: 'yellow',
    },
    dropdown: {
      height: 48,
      // backgroundColor: 'transparent',
      borderRadius: BORDER_RADIUS,
      paddingHorizontal: 10,
      backgroundColor: '#FFF',
      borderColor: BOX_BORDER_COLOR,
      borderWidth: 0.7,
      // borderBottomColor: 'gray',
      // borderBottomWidth: 0.5,
    },
    addBtnStyle: {
      fontFamily: 'Poppins-Regular',
      width: '30%',
      backgroundColor: SECONDARY_COLOR,
      color: '#fff',
      alignSelf: 'center',
      textAlign: 'center',
      padding: 7,
      borderRadius: BORDER_RADIUS,
      marginVertical: 4,
    },
    placeholderStyle: {
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
    },
    selectedTextStyle: {
      fontSize: 12,
      fontFamily: 'Poppins-Regular',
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
      // borderWidth: 1,
      // borderColor: '#000'
    },
  });