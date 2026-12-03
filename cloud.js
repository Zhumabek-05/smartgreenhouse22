import {firebaseConfig} from './firebase-config.js';
const label=document.getElementById('cloud');
if(firebaseConfig){try{
  const v='https://www.gstatic.com/firebasejs/10.12.2/';
  const {initializeApp}=await import(v+'firebase-app.js');
  const {getFirestore,doc,getDoc,setDoc}=await import(v+'firebase-firestore.js');
  const ref=doc(getFirestore(initializeApp(firebaseConfig)),'greenhouse','main');
  const snap=await getDoc(ref);
  if(snap.exists())window.loadCloud(snap.data());
  window.cloudSave=s=>setDoc(ref,JSON.parse(JSON.stringify(s))).then(()=>label.textContent='☁️ Firebase: сақталды').catch(()=>label.textContent='Firebase қатесі');
  label.textContent='☁️ Firebase қосылды';
}catch(e){label.textContent='Firebase қатесі: жергілікті сақтау';console.error(e);}}
