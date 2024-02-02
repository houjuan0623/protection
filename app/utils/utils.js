import * as AmapGeolocation from 'react-native-amap-geolocation';
import { AMAMP_KEY } from '../../config';

export const backUploadLocation = async () => {

  await AmapGeolocation.init({
    android: AMAMP_KEY.ANDROID,
    ios: AMAMP_KEY.IOS,
  });

  console.log('111111');
  // android
  AmapGeolocation.setNeedAddress(false);
  AmapGeolocation.setMockEnable(false);
  // ios
  AmapGeolocation.setLocatingWithReGeocode(false);

  AmapGeolocation.Geolocation.getCurrentPosition(({ coords, location }) => {
      console.log('获取到当前定位');
      console.log(coords);
      console.log(location);
  });

  // Perform an example HTTP request.
  // Important:  await asychronous tasks when using HeadlessJS.
  let response = await fetch('');
  let responseJson = await response.json();
  console.log('[BackgroundFetch HeadlessTask] response: ', responseJson);
}