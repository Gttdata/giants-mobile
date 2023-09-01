import { TextInput } from "react-native"
import { View } from "react-native"
import { BORDER_RADIUS, BOX_BORDER_COLOR, PLACEHOLDER_TEXT_COLOR } from "../constants/Constants"

const CTP = ({value,onChangeText, placeholder = ""}) => {

    return (
        <View>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
                style={{ borderWidth: 1, borderColor: BOX_BORDER_COLOR, borderRadius: BORDER_RADIUS, padding: 6 }}
            />
        </View>
    )
}

export default CTP;