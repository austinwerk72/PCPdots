import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";


// must be removed and abstracted

const firebaseConfig = {
  // Find inside DOTTS doc
  //Must be removed to upload to Github
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export modules for other scripts
export const auth = getAuth(app);
export const db = getFirestore(app);
