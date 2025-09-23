// Import the functions you need from the SDKs you need
import { PERMISSION_NOTI } from 'constants/app'
import { SLICES } from 'constants/redux'
import { initializeApp } from 'firebase/app'
import { getMessaging, getToken, onMessage, isSupported, deleteToken } from 'firebase/messaging'
import { BaseAPI } from 'services/api/BaseAPI'
import { getDataLocal, lowerCase, removeDataLocal, saveDataLocal } from 'utils/function'
import ReduxServices from 'utils/redux'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

// Initialize Firebase
const FirebaseService = {
  firebaseConfig: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTHDOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID_FB,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGINGSENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APPID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
  },
  isWindowSupported: async () => {
    const isSupportFirebaseMess = await isSupported()
    return isSupportFirebaseMess &&
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  },
  createFirebase: async () => {
    const isSupportFirebaseMess = await FirebaseService.isWindowSupported()
    if (isSupportFirebaseMess) {
      const app = initializeApp(FirebaseService.firebaseConfig)
      return app
    }
    return null
  },
  createMess: async () => {
    return getMessaging(await FirebaseService.createFirebase())
  },
  recursiveCreateToken: async (callBack, registration, numberReq = 0) => {
    if (numberReq >= 5) {
      callBack && callBack(null)
      return null
    } else {
      try {
        const permission = await navigator.permissions.query({ name: 'notifications' })
        if (permission.state === 'granted') {
          const token = await getToken(await FirebaseService.createMess(), {
            vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VERIFIED_API_KEY,
            serviceWorkerRegistration: registration
          })
          callBack && callBack(token)
          console.log({ token })
          return token
        }
      } catch (error) {
        numberReq++
        return await FirebaseService.recursiveCreateToken(callBack, registration, numberReq)
      }
    }
  },
  createToken: async (callback) => {
    const firebaseUrl = encodeURIComponent(JSON.stringify(FirebaseService.firebaseConfig))
    const registration = await navigator.serviceWorker.getRegistration(`/firebase-messaging-sw.js?firebaseConfig=${firebaseUrl}`)
    return await FirebaseService.recursiveCreateToken(callback, registration, 0)
  },
  deleteToken: async () => {
    const cloudMess = await FirebaseService.createMess()
    const isDelete = await deleteToken(cloudMess)
    return isDelete
  },
  checkRefreshToken: (callBackRefresh, callbackPermission) => {
    navigator.permissions.query({ name: 'notifications' }).then(async (result) => {
      const indexedDB = window.indexedDB
      const db = await indexedDB.databases()
      const dataMessage = db.find(store => store?.name.includes('firebase-messaging'))

      if (result.state === 'prompt') {
        if (dataMessage) {
          indexedDB.deleteDatabase('firebase-messaging-database')
          indexedDB.deleteDatabase('firebase-installations-database')
          removeDataLocal(PERMISSION_NOTI.isFistPermissionNoti)
          callbackPermission && callbackPermission()
        }
      }
      if (result.state === 'granted' && getDataLocal(PERMISSION_NOTI.isPushNotificationsEnabled) === false) {
        if (dataMessage) {
          indexedDB.deleteDatabase('firebase-messaging-database')
          indexedDB.deleteDatabase('firebase-installations-database')
        }
        const tokenNew = await FirebaseService.createToken()
        let infoNotiUser = getDataLocal(SLICES.infoNotiUser)
        if (infoNotiUser) {
          infoNotiUser = JSON.parse(infoNotiUser)
          saveDataLocal(SLICES.infoNotiUser, JSON.stringify({
            address: infoNotiUser.address,
            token: tokenNew
          }))
          const { locale } = ReduxServices.getReduxDataByKey(SLICES.intl)
          BaseAPI.post(
            '/firebase-notification/register', {
              address: infoNotiUser.address,
              token: tokenNew,
              language: locale
            }
          ).catch(_err => {
            // error here
          })
        }

        saveDataLocal(PERMISSION_NOTI.isPushNotificationsEnabled, true)
        callBackRefresh && callBackRefresh(tokenNew)
      }
    })
  },
  requestPermission: async (callback, callbackReject) => {
    const isSupportFirebaseMess = await FirebaseService.isWindowSupported()
    if (isSupportFirebaseMess) {
      navigator.permissions.query({ name: 'notifications' }).then(async (result) => {
        if (result.state === 'prompt') {
          callback && callback()
        }
      })
    } else {
      callbackReject && callbackReject()
    }
  },
  addListenMessage: async (callback) => {
    const isSupportFirebaseMess = await FirebaseService.isWindowSupported()
    if (isSupportFirebaseMess) {
      onMessage(await FirebaseService.createMess(), (payload) => {
        const infoUser = ReduxServices.getReduxDataByKey(SLICES.userGroupData)
        if (infoUser?.slug === payload.data?.groupSlug) {
          callback && callback(payload)
        }
      })
    }
  }
}
export default FirebaseService
