Welcome to the skype-killer wiki!


Распознавание речи в браузере https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition

Сервисы перевода: 
 - Yandex https://tech.yandex.ru/translate/
 - Google ?
 - ?

API
===

Определение языка
-----------------

```
var detector = new LocaleDetector();
detector.detect(?????) // TODO не понятно что на вход
detector.onResult = function(locale) { ... } // locale - распознанный язык 
```

Распознавание
-------------

```
var reco = new Recognizer(locale); // locale - язык распознавания
reco.onResult = function(Result) { ... }
reco.start(); // Начать распозначание
reco.stop(); // закончить распознавание
```

### Объект результата распознавания

```
Result.locale // String, язык
Result.id // порядковый номер результата, увеличивается с каждым новым результатом, пока живет Recognizer
Result.text // собственно, распознанный кусок
```

