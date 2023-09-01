package com.kingduns.cpjd;

import android.util.Log;

import com.alipay.face.api.ZIMCallback;
import com.alipay.face.api.ZIMFacadeBuilder;
import com.alipay.face.api.ZIMResponse;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.alipay.face.api.ZIMFacade;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeMap;


public class RNAliyunFaceModule extends ReactContextBaseJavaModule {

    private final ReactApplicationContext reactContext;

    public RNAliyunFaceModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "RNAliyunFaceManager";
    }

    @ReactMethod
    public void getMetaInfo(final Promise promise) {
        // 获取MetaInfos
        String metaInfos = ZIMFacade.getMetaInfos(reactContext);

        promise.resolve(metaInfos);
    }

    @ReactMethod
    public void faceVerifyWithCertifyId(final String certifyId, final Promise promise) {
        // 开始验证
        ZIMFacade zimFacade = ZIMFacadeBuilder.create(reactContext);
        zimFacade.verify(certifyId, true, null, new ZIMCallback() {
            @Override
            public boolean response(final ZIMResponse response) {
                String title = "";
                boolean isSuccess = false;
                if (1000 == response.code) {
                    title = "认证成功";
                    isSuccess = true;
                    Log.d("AliyunFace", "认证成功");
                } else if (1003 == response.code){
                    title = "用户退出";
                } else if (2002 == response.code){
                    title = "网络错误";
                } else if (2003 == response.code){
                    title = "设备时间设置不对";
                } else if (2006 == response.code){
                    title = "认证失败";
                } else if (1001 == response.code){
                    title = "初始化失败";
                }
                WritableMap dictionary = new WritableNativeMap();
                dictionary.putInt("code", response.code); // Integer.toString(response.code)
                dictionary.putString("title", title);
                promise.resolve(dictionary);
//                callback.invoke(dictionary);
                return true;
            }
        });
    }
}
