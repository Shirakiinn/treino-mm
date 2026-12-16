/* Projeto Firebase do Treino MM (login e progresso na nuvem).
   Estes valores são públicos por natureza: quem protege os dados são as regras do Firestore (firebase/firestore.rules).
   Vazio = login desligado (o app funciona só com o progresso no aparelho). */
window.TMM_FIREBASE = {
  apiKey: 'AIzaSyBmKnhH1toTut-Kc9oQbV-zd_8U5F0Ug64',
  projectId: 'treino-sap',
  authDomain: 'treino-sap.firebaseapp.com'
};
/* testes locais com o Firebase Emulator: localStorage 'tmm-fb-emu' = '{"apiKey":"x","projectId":"demo-treino","emulator":"http://127.0.0.1:9099","firestore":"http://127.0.0.1:8080"}' */
try { var e = localStorage.getItem('tmm-fb-emu'); if (e) window.TMM_FIREBASE = JSON.parse(e); } catch (x) {}
