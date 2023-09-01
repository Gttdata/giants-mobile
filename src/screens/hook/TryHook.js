import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useReducer } from 'react'
import { INITIAL_STATE, tryReducer } from './tryReducer'
import { Button } from 'react-native'
import { TextInput } from 'react-native'
import { FORM_INITIAL_STATE, formReducer } from './formReducer'

const TryHook = () => {

    const [state, dispatch] = useReducer(formReducer, FORM_INITIAL_STATE);

    const handleFetch = () => {
        dispatch({ type: "FETCH_START" });
        fetch("https://jsonplaceholder.typicode.com/posts/1")
            .then((res) => {
                return res.json();
            })
            .then((data) => {

                console.log('data', data);
                dispatch({ type: "FETCH_SUCCESS", payload: data });
            })
            .catch(err => {
                console.warn('err while fetching', err);
                dispatch({ type: "FETCH_ERROR" });
            })
    }

    console.log('stateee', state.title);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f2f2f2' }}>
            {/* <Button title='fetch' onPress={handleFetch} />
        {state.error && <Text>Error while fetching</Text>}
        {state.post?.title && <Text>{state.post?.title}</Text>} */}

            <TextInput placeholder='Title' 
            value={state.title} 
            onChangeText={(e) => {
                console.log('eee in text input', e);
                dispatch({ type: "CHANGE_TEXT_INPUT", payload: { name: "title", value: e } });
            }} />
            <TextInput placeholder='Desc' />
            <TextInput placeholder='Price' />

        </View>
    )
}

export default TryHook

const styles = StyleSheet.create({})