import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.stoneholdkingdoms.app',
  appName: 'Stonehold Kingdoms',
  webDir: 'web',
  backgroundColor: '#2b1a10',
  android: { allowMixedContent: false },
  plugins: {
    SplashScreen: { launchShowDuration: 1200, backgroundColor: '#2b1a10', showSpinner: false },
    FirebaseAuthentication: { skipNativeAuth: true, providers: ['google.com'] },
  },
};

export default config;
