import axios from 'axios';
import Toast from "../components/toast/Toast";

export const ApiPath = {
    verifyFace: '/api/v1/verifyFace',
    getVerifyInfo: '/api/v1/getVerifyInfo',
    verifyFaceOfLivingFace: '/api/v1/verifyFaceOfLivingFace',
    getVerifyInfoOfLivingFace: '/api/v1/getVerifyInfoOfLivingFace',
    getCode: '/api/v1/getCode',

    // 项目列表
    queryPersonProjectList: '/sys/appCheck/queryPersonProjectList',
    // 签到
    projectSave: '/sys/appCheck/save',
}

export const BASE_URL = 'http://172.18.20.46:30002';
export const UPLOAD_BASE_URL = 'http://172.18.20.185:20002';

// axios.defaults.baseURL = BASE_URL;

//请求拦截器
axios.interceptors.request.use(
    function(config) {
        // 添加响应头等等设置
        config.headers.userToken = 'this is my token';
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
        // console.log(response.headers)
        console.log(response.data);
        console.log('============接口返回数据 end=============')
        // console.log(response);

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

function PostAxios(url, data) {
    return axios({
        method: 'POST',
        url: BASE_URL + url,
        data,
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

