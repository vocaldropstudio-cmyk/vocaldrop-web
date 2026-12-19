// Config real del proyecto Firebase de VocalDrop -- se rellena en cuanto
// Joan cree el proyecto en https://console.firebase.google.com (gratis,
// plan Spark) y pegue aquí los valores de "Configuración del proyecto >
// Tus apps > SDK setup and configuration". NO es un secreto -- esta clave
// está pensada para ir en el cliente, la seguridad real vive en las
// reglas de Firestore (ver firestore.rules), no en ocultar esto.
export const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID",
};
