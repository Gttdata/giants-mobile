import { StyleSheet } from "react-native";
import { BORDER_RADIUS } from "../../../constants/Constants";


export const styles = StyleSheet.create({
    tileDesin:{
          padding: 10,
          borderRadius: BORDER_RADIUS,
          elevation: 7,
          shadowColor: '#000',
          backgroundColor: '#fff',
          marginBottom: 10
        },
    container: {
        flex: 1, 
        // paddingVertical: 10,
    },
    projectName: {
        fontFamily: "Poppins-Bold",
        fontSize: 14,
        color: '#000'
    },
    dateStyle: {
        fontFamily: "Poppins-Regular",
        fontSize: 10,
        color: '#000'
    },
    projectType:{
        fontFamily: "Poppins-Regular",
        fontSize:12,
        color: '#828282'
    },
    organisedBy:{
        fontFamily: "Poppins-Regular",
        fontSize:10,
        color: '#828282' 
    },
    awardText: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
        color: '#1890ff'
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