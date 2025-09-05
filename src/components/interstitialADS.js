import React, { useEffect } from 'react';
import { InterstitialAd, TestIds, AdEventType } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy';

const InterstitialAdComponent = () => {
  useEffect(() => {
    const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
      keywords: ['fashion', 'clothing'],
    });
    const unsubscribe = interstitial.addAdEventListener(AdEventType.LOADED, () => {
      interstitial.show();
    });
    interstitial.load();
    return () => unsubscribe();
  }, []);
  return null;
};


export default InterstitialAdComponent;

/* pra usar esse ad so chegar no codigo aleatorio importar e colocar <InterstitialAdComponent/> */