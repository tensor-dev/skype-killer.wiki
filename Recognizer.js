class Recognizer {
  constructor(locale){
    this.recognition = new webkitSpeechRecognition();
    this.recognition.lang = locale;
    this.recognition.interimResults = false;
    this.recognition.maxAlternatives = 1;
  }
  start(foo){
    this.recognition.start();
    console.log('Ready to receive a color command.');
    this.recognition.onend = function() {
      this.recognition.start();
    }
    this.recognition.onresult = function(event) {
      var text = event.results[0][0].transcript;
      foo(text);
    }
  }
  stop(foo){
    /*this.recognition.onspeechend = function() {
      this.recognition.stop();
    }*/
    this.recognition.onresult = function(event) {
      var text = event.results[0][0].transcript;
      foo(text);
    }
  }
}
