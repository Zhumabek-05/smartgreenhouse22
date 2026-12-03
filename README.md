# Ақылды жылыжай — іске қосу нұсқаулығы
1. Папкада терминал ашып: `python -m http.server 8000`, содан кейін http://localhost:8000
2. Бұлт: console.firebase.google.com → жаңа жоба → Firestore Database құру → Web app қосу → мәндерді firebase-config.js файлына қою.
3. Firestore Rules (тек оқу жобасына арналған, кез келген адам жаза алады):
```
rules_version = '2';
service cloud.firestore { match /databases/{db}/documents {
  match /greenhouse/main { allow read, write: if true; } } }
```
4. Жариялау: бүкіл папканы Netlify Drop (app.netlify.com/drop) бетіне сүйреп апарыңыз.
