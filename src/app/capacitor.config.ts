import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.banco.reto',
  appName: 'Reto Banco',
  webDir: 'dist/reto/browser',
  server: {
    androidScheme: 'https',
    cleartext: false,
    hostname: 'localhost'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: true,
      spinnerColor: '#999999',
      splashFullScreen: true,
      splashImmersive: true
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#3871c2',
      overlaysWebView: true
    },
    Keyboard: {
      resize: 'body',
      scroll: true,
      hideFormAccessoryBar: true
    },
    LocalNotifications: {
      smallIcon: 'ic_launcher',
      iconColor: '#3871c2',
      sound: 'default'
    },
    BiometricAuth: {
      reason: 'Autenticación requerida para acceder a la aplicación',
      subtitle: 'Usa tu huella digital o Face ID',
      cancelButtonTitle: 'Cancelar',
      fallbackTitle: 'Usar contraseña'
    }
  },
  android: {
    buildToolsVersion: '34.0.0',
    minSdkVersion: 23,
    targetSdkVersion: 34,
    compileSdkVersion: 34,
    useAndroidX: true,
    allowMixedContent: true,
    webContentsDebuggingEnabled: false,
    gradleVersion: '8.4',
    kotlin: {
      version: '1.9.22'
    },
    signingConfig: {
      store: undefined,
      storePassword: undefined,
      alias: undefined,
      aliasPassword: undefined
    },
    variables: {
      androidMinSdkVersion: 23,
      androidTargetSdkVersion: 34,
      androidCompileSdkVersion: 34
    }
  },
  ios: {
    minVersion: '13.0',
    cordovaSwiftVersion: '5.0',
    minXcodeVersion: '15.0',
    cordovaPlugins: [],
    xcodeBuildConfig: {
      developmentTeam: undefined,
      codeSignIdentity: 'Apple Development',
      provisioningProfile: undefined
    },
    scheme: {
      environment: 'development'
    }
  },
  cordova: {
    preferences: {
      ScrollEnabled: 'false',
      Orientation: 'portrait',
      'android-minSdkVersion': '23',
      'android-targetSdkVersion': '34'
    }
  },
  logger: {
    level: 'error',
    maxLogSize: 10485760,
    maxFiles: 5
  },
  experimental: {
    legacyBranding: false,
    animate: true
  }
};

export default config;