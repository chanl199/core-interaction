var music = ["rhythm","harmony","birds","cat", "wind-chime","white-noise"];
var audio = [];

for (let i = 0; i < music.length; i++) {
    let instrument = document.querySelector("#" + music[i]);
    audio[i] = new Audio("audio/" + music[i] + ".mp3");

    audio[i].loop = true;

    if (music[i] === "cat") {
        audio[i].volume = 0.5;
    } else if (music[i] === "birds" || music[i] === "white-noise") {
        audio[i].volume = 0.02;
    } else if (music[i] === "rhythm" || music[i] === "wind-chime") {
        audio[i].volume = 0.08;
    } else {
        audio[i].volume = 0.8;
    }

    instrument.addEventListener("click", function() {
        if (audio[i].paused) {
            audio[i].play();
            instrument.classList.add("glow");
        } else {
            audio[i].pause();
            instrument.classList.remove("glow");
        }
    });
}

document.querySelector(".reset").addEventListener("click", function() {
    for (let i = 0; i < music.length; i++) {
        let instrument = document.querySelector("#" + music[i]);

        audio[i].pause();
        audio[i].currentTime = 0;
        instrument.classList.remove("glow");
    }
});