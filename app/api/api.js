import axios from 'axios';
import Toast from "../components/toast/Toast";
import { getToken, setIsLogin, setToken } from '../storage';
import QS from 'qs';
import { resetLogin } from '../../RootNavigation';

export const GET_CODE_SECRET_KEY = `sds@%23@%23sfdsf.';;333sjduns`
export const APP_ID = 'duchajigou'
export const HEADERS_FORM = {'Content-Type' : 'application/x-www-form-urlencoded'}


const baseUrl = 'http://172.18.20.185:20001'
const baseUrl1 = 'http://172.18.20.185:20001'

export const ApiPath = {

    verifyFace: '/api/v1/verifyFace',
    getVerifyInfo: '/api/v1/getVerifyInfo',
    verifyFaceOfLivingFace: '/api/v1/verifyFaceOfLivingFace',
    getVerifyInfoOfLivingFace: '/api/v1/getVerifyInfoOfLivingFace',
    getCode: '/api/v1/getCode',

    // 获取验证码
    getSmsCode: baseUrl + '/microsys/sys/userlogin/smscode',
    // 验证码登录
    smsLogin: baseUrl + '/microsys/sys/login',
    // 获取注册人脸certifyId
    getRegisterCertifyId: baseUrl + '/microsys/sys/userreg/certifyId',
    // 查询人脸注册结果
    verifyCertifyId: baseUrl + '/microsys/sys/userreg/verifycertifyId',

    // 获取登录人脸certifyId
    getUserCertifyId: baseUrl + '/microsys/sys/userlogin/certifyId',
    // 查询人脸登录结果
    userLoginVerifyCertifyId: baseUrl + '/microsys/sys/userlogin/verifycertifyId',
    // 获取当前用户信息
    getCurrentUserInfo: baseUrl + '/microsys/sys/user/current/info',
    // 获取组织信息
    getMycompany: baseUrl + '/microsys/sys/user/mycompany',

    
    // 项目列表
    queryPersonProjectList: baseUrl1 + '/gonganzyl/sys/appCheck/queryPersonProjectList',
    // 签到
    projectSave: baseUrl1 + '/gonganzyl/sys/appCheck/save',
    // 首页统计
    homePageStatistics: baseUrl1 + '/gonganzyl/sys/appCheck/homePageStatistics',
    // 首页风险统计
    riskStatistics: baseUrl1 + '/gonganzyl/sys/appCheck/riskStatistics',
    // 签到统计
    queryClockStatistics: baseUrl1 + '/gonganzyl/sys/appCheck/queryClockStatistics',
    // 签到详情
    queryClockDetail: baseUrl1 + '/gonganzyl/sys/appCheck/queryClockDetail',

}

export const BASE_URL = '';
export const UPLOAD_BASE_URL = 'http://172.18.20.185:20002';
export const IMAGE_BASE_URL = 'http://172.18.20.185:20002/sys/minio/getfile';

// axios.defaults.baseURL = BASE_URL;

//请求拦截器
axios.interceptors.request.use(
    async function(config) {
        // 添加响应头等等设置
        let token = await getToken()
        config.headers.Authorization = `Bearer ${token || ''}`;
        config.headers['app-id'] = APP_ID;
        config.headers['deviceType'] = 'app';
        // if (token) {
        //     config.headers['token-info'] = token;
        // }
        
        return config;
    },
    function(error) {
        return Promise.reject(error); // 请求出错
    }
);

//返回拦截器
axios.interceptors.response.use(
    function(response) {
        console.log('============接口返回数据 start=============')
        console.log(response.config.url)
        console.log(response.config.method)
        console.log(response.config.data)
        console.log(response.config.params)
        console.log(response.config.headers)
        console.log(response.headers)
        console.log(response.data);
        console.log('============接口返回数据 end=============')
        // console.log(response);

        if (response.data.code === 401) {
            setIsLogin(false)
            setToken('')
            resetLogin()
        }
        return response.data;
        // if (response.data.code !== 200) {
        //     let { msg } = response.data;
        //     // 服务端出现了一些问题的情况下
        //     Toast.show(msg)
        //     // 等等按钮事件
        //     return Promise.reject(msg);
        // } else {
        //     // 服务端一切正常 返回data数据
        //     return response.data.data;
        // }
    },
    function(error) {
        return Promise.reject(error);
    }
);

function PostAxios(url, data, isJson = true) {
    return axios({
        method: 'POST',
        url: BASE_URL + url,
        data: isJson ? data : QS.stringify(data),
    });
}

function GetAxios(url, data) {
    return axios({
        method: 'GET',
        url: BASE_URL + url,
        params: data,
    });
}

// 上传文件
// const formData = new FormData()
// formData.append('files', file);
// formData.append('name', '2323');
function UploadFile(data) {
    // return axios({
    //     method: 'POST',
    //     url: UPLOAD_BASE_URL + '/sys/minio/upload',
    //     data,
    //     headers: {
    //         'Content-Type': 'multipart/form-data'
    //     }
    // })
    return new Promise(function (resolve, reject) {
        let formData = new FormData();

        let file = {uri: data.uri, type: 'application/octet-stream', name: 'image.png'};
        formData.append('file', file);
        fetch(UPLOAD_BASE_URL + '/sys/minio/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'multipart/form-data;charset=utf-8',
                // "x-access-token": token,
            },
            body: formData,
        }).then((response) => response.json())
            .then((responseData)=> {
                console.log('uploadImage', responseData);
                resolve(responseData);
            })
            .catch((err)=> {
                console.log('err', err);
                reject(err);
            });
    });
}

export {
    PostAxios,
    GetAxios,
    UploadFile
};

