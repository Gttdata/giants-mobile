import { View, Text } from "react-native"

const TextField = ({title, isMandatory}) => {

    return (
        <View style={{flexDirection: 'row', marginBottom: 6}}>
            {isMandatory && <Text style={{color:'red', marginRight: 6}}>*</Text>}
            <Text>{title}</Text>
        </View>
    )
}

export default TextField;