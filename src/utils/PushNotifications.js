import messaging from '@react-native-firebase/messaging';

export async function requestUserPermissions() {
  const authStatus = await messaging.requestPermission();
  const enabled =  authStatus === messaging.AuthorizationStatus.AUTHORIZED || authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if(enabled){
    console.log('Authorization status',authStatus);
  }
}


export const NotificationServices = () => {


    messaging().onNotificationOpenedApp(remoteMessage => {
        console.log(
          'Notification caused app to open from background state:',
          remoteMessage.notification,
        );
      });


       // Check whether an initial notification is available
    messaging()
    .getInitialNotification() 
    .then(remoteMessage => {
      if (remoteMessage) {
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage.notification,
        );
        // setInitialRoute(remoteMessage.data.type); // e.g. "Settings"
      }
    //   setLoading(false);
    });
}