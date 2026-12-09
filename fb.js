import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut,sendPasswordResetEmail} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,collection,getDocs} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore-lite.js';
let auth=null,db=null;
window.FB={
  init(cfg){const app=initializeApp(cfg);auth=getAuth(app);db=getFirestore(app);},
  onUser(cb){return onAuthStateChanged(auth,cb)},
  login(email,pw){return signInWithEmailAndPassword(auth,email,pw)},
  logout(){return signOut(auth)},
  reset(email){return sendPasswordResetEmail(auth,email)},
  async load(uid){const s=await getDoc(doc(db,'users',uid));return s.exists()?s.data():null},
  async list(){const q=await getDocs(collection(db,'users'));return q.docs.map(d=>({id:d.id,...d.data()}))},
  save(uid,data){return setDoc(doc(db,'users',uid),data)}
};
window.dispatchEvent(new Event('fb-ready'));
