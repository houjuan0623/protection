//
//  RNAliyunFaceManager.m
//  GradeProtection
//
//  Created by jindun on 2023/8/11.
//

#import "RNAliyunFaceManager.h"
#import <AliyunFaceAuthFacade/AliyunFaceAuthFacade.h>

@implementation RNAliyunFaceManager

RCT_EXPORT_MODULE()

- (dispatch_queue_t)methodQueue {
  return dispatch_get_main_queue();
}

- (NSArray<NSString *> *)supportedEvents {
  return @[];
}

RCT_EXPORT_METHOD(getMetaInfo:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject) {
  resolve([AliyunFaceAuthFacade getMetaInfo]);
}

RCT_EXPORT_METHOD(faceVerifyWithCertifyId: (NSString *)certifyId resolve:(RCTPromiseResolveBlock)resolve reject:(RCTPromiseRejectBlock)reject) {
   
  NSMutableDictionary *extParams = [NSMutableDictionary dictionary];
  UIViewController *rootVC = UIApplication.sharedApplication.delegate.window.rootViewController;
  [extParams setValue: rootVC forKey:@"currentCtr"];
  
  [AliyunFaceAuthFacade verifyWith:certifyId extParams:extParams onCompletion:^(ZIMResponse * _Nonnull response) {
    dispatch_async(dispatch_get_main_queue(), ^{
      BOOL isSuccess = NO;
       NSString *title = @"刷脸成功";
       switch (response.code) {
           case ZIMResponseSuccess://1000。
            isSuccess = YES;
               break;
           case ZIMInterrupt://1003。
               title = @"用户退出";
               break;
           case ZIMNetworkfail://2002。
               title = @"网络错误";
               break;
           case ZIMTIMEError: //2003。
               title = @"设备时间设置不对";
               break;
           case ZIMResponseFail: //2006。
               title = @"认证失败";
               break;
           case ZIMInternalError://1001。
               title = @"初始化失败";
               break;
           default:
               break;
       }
      
      resolve(@{@"code": @(response.code), @"title": title});
    });
  }];
}

@end
