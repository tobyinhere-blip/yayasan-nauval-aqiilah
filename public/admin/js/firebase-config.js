// Firebase Configuration - Yayasan Pendidikan Nauval Aqiilah
const firebaseConfig = {
  apiKey: "AIzaSyAxl7rqqIeSPL-ZW3yQhGH46XGsKkQuU7c",
  authDomain: "y-n-a-f38ec.firebaseapp.com",
  databaseURL: "https://y-n-a-f38ec-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "y-n-a-f38ec",
  storageBucket: "y-n-a-f38ec.firebasestorage.app",
  messagingSenderId: "143645112089",
  appId: "1:143645112089:web:48f309c4dd8d56608b3788",
  measurementId: "G-SC04DK1QNT"
};

if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const db = (typeof firebase.database === 'function') ? firebase.database() : null;
const auth = (typeof firebase.auth === 'function') ? firebase.auth() : null;
