import { Dimensions } from "react-native";
// import { MMKV } from 'react-native-mmkv';
import { MMKV } from 'react-native-mmkv'
import { NEW_BACKGROUND_COLOR, NEW_TEXT_SECONDARY_COLOR } from "../color/Color";
import { useWindowDimensions } from "react-native";

export const storagemmkv = new MMKV();

const BORDER_RADIUS = 8;
// const BASE_URL = 'https://giantsdemo.uvtechsoft.com:8928/';  //demo
// const STATIC_URL = 'https://giantsdemo.uvtechsoft.com/'; //static demo
// const BASE_URL = 'https://memberportal.giantsinternational.org:8929/';  // new Domain live
// const STATIC_URL = 'https://memberportal.giantsinternational.org/'; //static live

const APIKEY = 'pkrLPJOEb8jm1s8BugCa7B5DVaslvTUM';    //demo
const APPLICATION_KEY = 'EdodCfyQwy11XCDd';    //demo

// const APIKEY = 'uEasCQeYxENglqc9uiHQ5xRvjB73PtSi';  //live live live live
// const APPLICATION_KEY = 'JCuYZ9tY949LohRi'; //live live live live

const BASE_URL = 'http://192.168.29.187:8930/';  //app 
const STATIC_URL = 'http://192.168.29.187'; //static app
// 192.168.29.187:8930

// const APIKEY = 'pkrLPJOEb8jm1s8BugCa7B5DVaslvTUM' //App
// const APPLICATION_KEY = 'EdodCfyQwy11XCDd' //App  192.168.29.191:8930




const PRIMARY_COLOR = '#FF4B4B';
const SECONDARY_COLOR = '#FF7A7A';
const BOX_BORDER_COLOR= '#D9D9D9';
const BUTTON_BORDER = '#47a7ff';

const PRIMARY_TEXT_COLOR = '#2E2E2E';
const SECONDARY_TEXT_COLOR = '#828282';
const TIRNARY_TEXT_COLOR = '#707070';
const PLACEHOLDER_TEXT_COLOR = '#828282';
let old_background_color = '#F2F2F2';
let new_background_color = '#fff0f5';
const BACKGROUND_COLOR = new_background_color;

const SHIMMERING_HIGHLITER = '#FF7A7A30';
// const SHIMMERING_HIGHLITER = '#FF7A7A60';
// const SHIMMERING_HIGHLITER = NEW_BACKGROUND_COLOR;
// const SHIMMERING_HIGHLITER = '#ffeded';


export const respWidth = Math.round((Dimensions.get('screen').width) * 0.9);

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const {width, height} = Dimensions.get('screen');
const deviceWidth = width;
const deviceHeight = height;
const PAGE_SIZE = 6;

const Colors = {
    light: {backgroundColor: '#fff', text: '#000'},
    dark: {backgroundColor: '#000', text: '#fff'}
}
// const windowHeight = Dimensions.get('screen').height;
// const windowWidth = useWindowDimensions.get('screen').width;
// export const storage = new MMKV()

export {BORDER_RADIUS, BASE_URL, STATIC_URL, PRIMARY_COLOR, SECONDARY_COLOR, BOX_BORDER_COLOR, SHIMMERING_HIGHLITER, APIKEY, APPLICATION_KEY, deviceWidth , deviceHeight, PAGE_SIZE, PRIMARY_TEXT_COLOR, SECONDARY_TEXT_COLOR, TIRNARY_TEXT_COLOR, PLACEHOLDER_TEXT_COLOR, Colors, BACKGROUND_COLOR, windowWidth, windowHeight, BUTTON_BORDER};