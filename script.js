import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBTr2YvACx4L-4Fqka1WK2qsHvq4b5oItQ",
  authDomain: "oxy-beaumonde.firebaseapp.com",
  projectId: "oxy-beaumonde",
  storageBucket: "oxy-beaumonde.firebasestorage.app",
  messagingSenderId: "55527445796",
  appId: "1:55527445796:web:3470f239bad80ccd188fb1"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

document.getElementById("loginBtn").addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    document.getElementById("userInfo").innerText =
      "Welcome " + user.displayName;
  } catch (error) {
    console.error(error);
    alert("Login failed");
  }
});
