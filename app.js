// Import the functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD5FV2pZQpUa5DgkEISG6N15wvd1UEQqOw",
    authDomain: "realtime-database-d0558.firebaseapp.com",
    databaseURL: "https://realtime-database-d0558-default-rtdb.firebaseio.com",
    projectId: "realtime-database-d0558",
    storageBucket: "realtime-database-d0558.firebasestorage.app",
    messagingSenderId: "109851855109",
    appId: "1:109851855109:web:1094105f38019cb9f34f6c",
    measurementId: "G-J49KBT2XZH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Reference to counter
const counterRef = ref(db, "counter");

// Function to update counter value in database
function updateCounter(value) {
    set(counterRef, value);
}

// Increment button click
document.getElementById("increment").addEventListener("click", () => {
    let count = Number(document.getElementById("count").innerText);
    updateCounter(count + 1);
    playSound()
});

// Decrement button click
document.getElementById("decrement").addEventListener("click", () => {
    let count = Number(document.getElementById("count").innerText);
    updateCounter(count - 1);
    playSound()
});

// Sync counter value from database to UI
onValue(counterRef,function (snapshot) {
  
      document.getElementById("count").innerText =snapshot.val();
    
});

// Audio 
const audioSound = new Audio("./Audio/buttonSound.mp3")

// Function
const playSound = () => {
    audioSound.currentTime = 0
    audioSound.play()
}