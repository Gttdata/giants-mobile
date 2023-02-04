import { StyleSheet } from "react-native";
import { BORDER_RADIUS, SECONDARY_COLOR } from "../../constants/Constants";



export const styles = StyleSheet.create({
    nameStyle: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 14,
        color: '#000000A6'
    },
    roleStyle: {
        fontFamily: 'Poppins-Medium',
        fontSize: 10,
        color: SECONDARY_COLOR,
        marginTop: 2,
    },
    dateStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 10,
        color: '#000000A6',
        marginTop: 4,
    },
    uniqueStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 10,
        color: SECONDARY_COLOR,
        marginTop: 4,
        textAlign: 'right'
    },
    annoucementStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 14,
        color: '#000000A6',
        marginTop: 4,
    },
    subject: {
        fontFamily: 'Poppins-Medium',
        fontSize: 14,
        color: '#000000A6',
        marginTop: 2,
    },
    detailTextStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: '#000000A6',
      },
      createButtonStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // borderWidth: 1,
        // borderColor: "#47A7FF",
        borderRadius: BORDER_RADIUS,
        height: 38,
        paddingHorizontal: 14,
      },
      containerViewStyle: {
        height: 58,
        width: '100%',
        backgroundColor: '#FFF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        borderRadius: BORDER_RADIUS,
      },
})