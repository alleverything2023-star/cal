
import {
  initializeApp,
  getApps,
  getApp
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
  getDatabase,
  ref
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

import {
  getAuth,
  onAuthStateChanged,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC8xaZlj3hnMNYeppvbtxZFLqw4q-9ca9g",
  authDomain: "call-a9823.firebaseapp.com",
  projectId: "call-a9823",
  storageBucket: "call-a9823.firebasestorage.app",
  messagingSenderId: "656862118456",
  appId: "1:656862118456:web:46dc8bfbdaf355ef9b9ccd",
  measurementId: "G-DRZKNJF6NY",
  databaseURL: "https://call-a9823-default-rtdb.asia-southeast1.firebasedatabase.app"
};

export let app;
export let db;
export let connectedRef;
export let auth;

// Firebaseサーバータイムスタンプ
export const serverTimestamp = {
  ".sv": "timestamp"
};

try {
  // Firebase App初期化
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }

  // Realtime Database初期化
  db = getDatabase(app);

  // 接続状態取得用の参照
  connectedRef = ref(db, ".info/connected");

  // Authentication初期化
  auth = getAuth(app);

  console.log("Firebase initialization successful");

} catch (error) {
  console.error("Firebase initialization failed:", error);
  throw error;
}

// 匿名ログイン処理
async function initializeAuth() {
  try {
    // Firebaseの初期認証状態が確定するまで待つ
    const existingUser = await new Promise((resolve, reject) => {
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          unsubscribe();
          resolve(user);
        },
        (error) => {
          unsubscribe();
          reject(error);
        }
      );
    });

    // すでにログイン済みなら、そのユーザーを利用
    if (existingUser) {
      console.log("既存のログインを確認:", existingUser.uid);
      return existingUser;
    }

    // 未ログインなら匿名ログイン
    const result = await signInAnonymously(auth);

    console.log("匿名ログイン成功！");
    console.log("UID:", result.user.uid);

    return result.user;

  } catch (error) {
    console.error("匿名ログイン失敗:", error);
    throw error;
  }
}

// 認証完了を待つPromise
export const authReady = initializeAuth();

// 認証済みユーザー
export const currentUser = await authReady;

console.log("Firebase authentication ready");
console.log("Current UID:", currentUser.uid);
