import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {initializeAuth,browserLocalPersistence,browserSessionPersistence,setPersistence,onAuthStateChanged,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,doc,getDoc,runTransaction} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore-lite.js';

// Configuración pública de la aplicación web. Firestore comprueba el UID en cada solicitud.
const app=initializeApp({
  apiKey:'AIzaSyDpUKIq7nCYoanMhYvwjHHttM1qk3H83Uc',
  projectId:'mi-cocina-7c826',
  authDomain:'mi-cocina-7c826.firebaseapp.com',
  appId:'1:532263922254:web:f1ca6833693ff0b65ef11f'
});
const auth=initializeAuth(app,{
  persistence:[browserLocalPersistence,browserSessionPersistence],
  popupRedirectResolver:browserPopupRedirectResolver
});
auth.languageCode='es';
const db=getFirestore(app);
export async function session(){await auth.authStateReady(); return auth.currentUser;}
export function watchSession(listener){return onAuthStateChanged(auth,listener);}
export async function login(remember=true){
  await setPersistence(auth,remember ? browserLocalPersistence : browserSessionPersistence);
  const provider=new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  return (await signInWithPopup(auth,provider)).user;
}
export function logout(){return signOut(auth);}
function ref(uid,name){
  if(!uid || auth.currentUser?.uid!==uid) throw Error('La sesión cambió. Vuelve a entrar.');
  return doc(db,'usuarios',uid,name.toLowerCase(),'lista-v1');
}
function decode(snapshot){
  if(!snapshot.exists()) return {revision:0,items:[]};
  const {revision,contenido}=snapshot.data();
  if(!Number.isSafeInteger(revision)||revision<1||typeof contenido!=='string') throw Error('Formato de datos desconocido.');
  return {revision,items:JSON.parse(contenido)};
}
export async function read(uid,name){return decode(await getDoc(ref(uid,name)));}
export async function write(uid,name,items,expected){
  const target=ref(uid,name), contenido=JSON.stringify(items);
  if(new TextEncoder().encode(contenido).length>950000) throw Error('La sección alcanzó su límite de almacenamiento.');
  return runTransaction(db,async tx=>{
    const current=decode(await tx.get(target));
    if(current.revision!==expected) throw Error('Hay cambios en otro dispositivo.');
    if(name==='Recetas' && current.items.some(r=>!items.some(i=>i.id===r.id))) throw Error('Faltan recetas guardadas.');
    const revision=expected+1;
    tx.set(target,{revision,contenido});
    return {items,revision};
  });
}

// Un único documento por edición. Firestore verifica el permiso en el servidor.
export async function edition(uid){
  if(!uid || auth.currentUser?.uid!==uid) throw Error('Sesión no válida');
  try {
    const edition=await getDoc(doc(db,'ediciones','familiar1'));
    if(!edition.exists() || auth.currentUser?.uid!==uid) throw Error('Edición no disponible');
    const packet=edition.get('paquete');
    return typeof packet==='string' ? Uint8Array.from(atob(packet),c=>c.charCodeAt(0)) : packet.toUint8Array();
  } catch(error) {
    if(error.code==='permission-denied')return null;
    throw error;
  }
}
