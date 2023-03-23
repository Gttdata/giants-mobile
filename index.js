/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';
// import { store } from './app/store'

import { Provider } from 'react-redux'
import { store } from './src/redux/store';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });


const reduxProvider = () => {
    return (
        <Provider store={store}>
            <App />
        </Provider>
    )
}
// AppRegistry.registerComponent(appName, () => App);

AppRegistry.registerComponent(appName, () => reduxProvider );