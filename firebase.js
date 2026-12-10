
import { initializeApp } from "firebase/app";
import {
  getDatabase,
  limitToLast,
  onValue,
  query,
  ref,
  set,
  update,
} from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_EXISTING_FIREBASE_API_KEY",
  authDomain: "smartmotor-iot.firebaseapp.com",
  databaseURL:
    "https://smartmotor-iot-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartmotor-iot",
  storageBucket: "smartmotor-iot.firebasestorage.app",
  messagingSenderId: "407121793604",
  appId: "1:407121793604:web:e2bafe22e2d83e2cf02211",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export function subscribeTelemetry(callback) {
  return onValue(
    ref(db, "motor/telemetry"),
    (snapshot) => callback(snapshot.val()),
    (error) => console.error("Telemetry error:", error)
  );
}

export function subscribeHistory(callback, n = 60) {
  const historyQuery = query(
    ref(db, "motor/history"),
    limitToLast(n)
  );

  return onValue(
    historyQuery,
    (snapshot) => {
      const rows = [];
      snapshot.forEach((child) => rows.push(child.val()));
      callback(rows);
    },
    (error) => console.error("History error:", error)
  );
}

export function sendCommand(name, value) {
  return update(ref(db, "motor/commands"), {
    [name]: value,
  });
}

export function initCommands() {
  return set(ref(db, "motor/commands"), {
    motor: true,
    fan: false,
    buzzer: false,
  });
}

export const THRESH = {
  current: 100,
  temp: 40,
  accel: 11,
  voltMin: 9,
};
