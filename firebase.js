// firebase.js - Compatibility mode configuration

// إعدادات مشروعك من فايربيز
const firebaseConfig = {
  apiKey: "AIzaSyBGxomQ8hYdtU_LZrors1mSUV5CM_Jd3uc",
  authDomain: "my-project-83ce2.firebaseapp.com",
  projectId: "my-project-83ce2",
  storageBucket: "my-project-83ce2.firebasestorage.app",
  messagingSenderId: "492998720241",
  appId: "1:492998720241:web:fc2cdc47d4715129d08750",
  measurementId: "G-0K6W529MPQ"
};

// تهيئة Firebase
firebase.initializeApp(firebaseConfig);

// تهيئة الخدمات للوصول العام
window.db = firebase.firestore();   
window.auth = firebase.auth();      

// تكوين موفري المصادقة
window.googleProvider = new firebase.auth.GoogleAuthProvider();
window.facebookProvider = new firebase.auth.FacebookAuthProvider();

// إعداد النطاقات المطلوبة
window.googleProvider.addScope('profile');
window.googleProvider.addScope('email');
window.facebookProvider.addScope('email');
window.facebookProvider.addScope('public_profile');