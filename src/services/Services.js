import { BASE_URL, APIKEY, APPLICATION_KEY } from "../constants/Constants";
import { Image } from 'react-native-compressor';
import DeviceInfo from 'react-native-device-info';



// const APIKEY = 'pkrLPJOEb8jm1s8BugCa7B5DVaslvTUM';
// const APPLICATION_KEY = 'EdodCfyQwy11XCDd';


export const apiCallPost = async (apiName, body) => {
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
        // 'deviceid': global.deviceId,
        'deviceid': global.deviceId,
        'supportKey': global.support_key,
        'Token': global.token,
    }

    const url = BASE_URL + apiName;
    // console.log("url",url);
    // console.log("headers",headers);
    // console.log("body",body);

    // console.log("url",url);
    // console.log('body',body);
    const response = await fetch(url , {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    }).catch(err => console.log(err, apiName))

    const result = await response.json();
    // console.log('result',result);
    return result;
    
}

export const apiCallPostCustom = async (apiName, body, token) => {
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
        // 'deviceid': global.deviceId,
        'deviceid': global.deviceId ? global.deviceId : '',
        'supportKey': global.support_key == undefined || global.supportKey == null ?   '' : global.support_key,
        // 'Token': token,
        'Token': token ? token : '',
    }

    const url = BASE_URL + apiName;
    // console.log("url",url);
    // console.log("headers",headers);
    // console.log("body",body);

    const response = await fetch(url , {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    }).catch(err => console.log(err, apiName))

    const result = await response.json();

    return result;
    
}

export const apiCallPut = async (apiName, body) => {
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
        'deviceid': global.deviceId,
        'supportKey': global.support_key,
        TOKEN: global.token
    }

    const url = BASE_URL + apiName;
    // console.log("url",url);
    // console.log("body",body);

    const response = await fetch(url , {
        method: 'PUT',
        headers,
        body: JSON.stringify(body),
    }).catch(err => console.log(err, apiName))

    // console.log("response", response.json());
    const result = await response.json();

    return result;
    
}

export async function apiUploadImage(file, fileName, routeName) {
    try {
      // const token = await AsyncStorage.getItem('token');
      // const visitorId = await AsyncStorage.getItem('visitorId');
      // const supportKey = await AsyncStorage.getItem('supportKey');
      // const deviceId = await DeviceInfo.getUniqueID();
      let formData = new FormData();
      formData.append('Image', {
        // uri: file.uri,
        uri: file.path,
        // type: file.type,
        type: file.mime,
        name: fileName,
      });
      console.log("fromData",formData);
      console.log("uri",file.path);
      console.log("type",file.mime);
      console.log("name",fileName);

      const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
    }
    //   192.168.29.102:4480
    // 192.168.29.104 4480/
    // let url = 'http://192.168.29.104:4480/' + 'upload/' + routeName + ''
    // let url = BASE_URL + 'upload/' + routeName + '';
    let url = '192.168.29.102:4480/' + 'upload/' + routeName + ''
    // console.log("\n\nurl of upload images",url);
    // console.log("formDataffffffffffffff",formData);
      let response = await fetch(url, {
        method: 'POST',
        headers: headers,
        body: formData,
      });
      let result = await response.json();
      return result;
    } catch (errors) {
      var err = '';
      if (JSON.stringify(errors).includes('index.android.bundle'))
        err = {code: '999', message: 'Server Not Found Try After Some Time'};
      else err = {code: '999', message: 'Exception- ' + JSON.stringify(errors)};
  
      return err;
    }
  }


  export const apiUpload = async (apiName, image) => {
     let rawStr = image.path;
    // let firstIndex = rawStr.lastIndexOf('/');
    // let name = rawStr.slice(firstIndex+1);
    // // console.log("Image name", name);
    // let rawStr1 = name;
    // let firstIndex1 = rawStr1.lastIndexOf('.');
    // let fileName = rawStr1.slice(0,firstIndex1);
    // console.log("Image fileName",fileName);
    let extention = '';
    let firstIndex = rawStr.lastIndexOf('.');
    extention = rawStr.slice(firstIndex+1);
    console.log("\n\nextention", extention);
    let name = Date.now() + '.' + extention;
    console.log("name",name);
    
    const imageData = new FormData();

    imageData.append("Image",{
      uri: image.path,
      name: name ,
      // name : fileName,
      type: image.mime
    })

    let url = BASE_URL  + apiName + ''

    let res = await fetch(
      url
      ,
      {
        method: 'post',
        body: imageData,
        headers: {
          'Content-Type': 'multipart/form-data; ',
          APIKEY: APIKEY,
          APPLICATION_KEY: APPLICATION_KEY,
        },
      }
    );
    console.log("body of imageUpload Call", imageData);
    let responseJson = await res.json();

    console.log("responseJson of apiUpload",responseJson);

    if(responseJson.code == 200){
      // imagesUrl.push(url + name);
      return {name: name, code: 200, };
    }

    return {name: name, code: 400};
  }



export const apiUploadImagination = async (apiName, file, moduleKey) => {
  // let fileName = file.name;
  // let extention = '';
  // let firstIndex = fileName.lastIndexOf('.');
  // extention = fileName.slice(firstIndex+1);
  // console.log("\n\nextention", extention);
  // let name = Date.now() + '.' + extention;
  // console.log("name",name);
  // console.log("uri",file.uri);

  // alert(file);
  console.log('\n\n\n\n  my file name',file);

  let exten = '';
  let firstIn = file.path.lastIndexOf('.');
  let path = file.path;
  exten = path.slice(firstIn+1);
  // let name = Date.now() + '.' + exten;
  let name = "";
  if(moduleKey){
    name = moduleKey +  Date.now() + '.' + exten;
  }else{
    name = Date.now() + '.' + exten; 
  }
  console.log("name",name);
  console.log("uri",file.path);

  //do here the compression
  const result = await Image.compress(file.path, {
    maxWidth: 900,
    maxHeight: 1200,
    quality: 0.8,
  });

  console.log('\n\n\n\nCompressed image',result);
  console.log('file path',file.path);
  console.log('Compressed image',result);

  // try {
    const imageData = new FormData();

  imageData.append("originalImage",{
    uri: file.path,
    name: name ,
    // name : fileName, originalImage
    type: file.mime,
  });

  imageData.append("Image",{
    uri: result,
    name: name ,
    // name : fileName, originalImage
    type: file.mime,
  })

  let url = BASE_URL  + apiName + ''

  let res = await fetch(
    url
    ,
    {
      method: 'post',
      body: imageData,
      headers: {
        'Content-Type': 'multipart/form-data; ',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
      },
    }
  );
  console.log("body of imageUpload Call", imageData);
  let responseJson = await res.json();

  console.log("responseJson of apiUploadddddd",responseJson);

  if(responseJson.code == 200 ){
    return {code: 200, name: name}
  }else {
    return{code: 999, name: null}
  }

  // } catch (error) {
  //   console.warn('upload error',error);
  //   return{code: 400, name: 'Not Able To Select'}
  // }
  
}

export const apiUploadPdf = async ( apiName, file, moduleKey) => {
  let fileName = file.name;
  let extention = '';
  let firstIndex = fileName.lastIndexOf('.');
  extention = fileName.slice(firstIndex+1);
  console.log("\n\nextention", extention);
  let name = "";
  if(moduleKey){
    name = moduleKey + Date.now() + '.' + extention;
  }else {
    name = Date.now() + '.' + extention;
  }
  console.log("name",name);
  console.log("uri",file.uri);


  const imageData = new FormData();

  imageData.append("Image",{
    uri: file.uri,
    name: name ,
    // name : fileName,
    type: file.type
  })

  let url = BASE_URL  + apiName + ''

  let res = await fetch(
    url
    ,
    {
      method: 'post',
      body: imageData,
      headers: {
        'Content-Type': 'multipart/form-data; ',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
      },
    }
  );
  console.log("body of imageUpload Call", imageData);
  let responseJson = await res.json();

  console.log("responseJson of apiUpload",responseJson);

  return {code: 200, name: name}
}

export const apiUploadPdfAndImage = async ( apiName, file, moduleKey) => {
  console.log('\n\n\n\napiUploadPdfAndImage called');
  console.log('file data',file);
  let fileName = file.path;
  let extention = '';
  let firstIndex = fileName.lastIndexOf('.');
  extention = fileName.slice(firstIndex+1);
  console.log("\n\nextention", extention);
  let name = "";
  if(moduleKey){
    name = moduleKey + Date.now() + '.' + extention;
  }else {
    name = Date.now() + '.' + extention;
  }

  console.log("name",name);
  console.log("uri",file.path);


  const imageData = new FormData();

  imageData.append("Image",{
    uri: file.path,
    name: name ,
    // name : fileName,
    type: file.mime,
  })

  let url = BASE_URL  + apiName + ''

  let res = await fetch(
    url
    ,
    {
      method: 'post',
      body: imageData,
      headers: {
        'Content-Type': 'multipart/form-data; ',
        APIKEY: APIKEY,
        APPLICATION_KEY: APPLICATION_KEY,
      },
    }
  );
  console.log("body of imageUpload Call", imageData);
  let responseJson = await res.json();

  console.log("responseJson of apiUpload",responseJson);

  return {code: 200, name: name}
}

  export  const apiUploadImage1 = async (image) => {

    const imageData = new FormData();

    let name = Date.now() + '.jpg';
    imageData.append("Image",{
      uri: image.path,
      name: name ,
      // name : fileName,
      type: image.mime
    })

    


    let url = BASE_URL  + 'upload/' + "uploadPostImage" + ''

    let res = await fetch(
      url
      ,
      {
        method: 'post',
        body: imageData,
        headers: {
          'Content-Type': 'multipart/form-data; ',
          APIKEY: APIKEY,
          APPLICATION_KEY: APPLICATION_KEY,
        },
      }
    );
    console.log("body of imageUpload Call", imageData);
    let responseJson = await res.json();

    console.log("responseJson",responseJson);

    if(responseJson.code == 200){
      // imagesUrl.push(url + name);
      return {name: name, code: 200, };
    }

    return {name: name, code: 400};
  }