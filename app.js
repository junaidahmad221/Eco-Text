function speak() {
    let text = document.getElementById("t").value;
    let rate = document.getElementById("rate").value;

    let speech = new SpeechSynthesisUtterance(text);
    speech.rate = rate;

    speechSynthesis.speak(speech);
}