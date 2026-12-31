/* WorkLog 설정
 * api: Apps Script 웹앱 주소(…/exec) — 구글 시트(백업 사본)·내보내기·텔레그램·갤럭시 달력
 * firebase: Firebase 콘솔 → 프로젝트 설정 → 내 앱의 firebaseConfig. 비어 있으면(null) 예전처럼 구글 시트만 씁니다. */
window.WL_CONFIG = {
  api: "https://script.google.com/macros/s/AKfycbzmjlHySTUelT6D8wyP3__EBECFkh9XHzJOPuEqqdLlDOEAuXKFP2Pfgbbf5W4y62lZ/exec",
  firebase: {
      "apiKey": "AIzaSyBkD8qyYqPJhnlWjFBR5j7BIyPG4GCTpkI",
      "authDomain": "worklog-35d1d.firebaseapp.com",
      "projectId": "worklog-35d1d",
      "storageBucket": "worklog-35d1d.firebasestorage.app",
      "messagingSenderId": "530119939171",
      "appId": "1:530119939171:web:50de83201c39957140d456"
  }
};
