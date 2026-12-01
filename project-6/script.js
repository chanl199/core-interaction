 // STEP 1: Find the element where the time goes.
    var clock = document.querySelector('#clock');

// STEP 2: A function that reads the time and shows it.
    function tick() {

        var now = new Date();         // the current date and time
        var h = now.getHours();       // 0 to 23
        var m = now.getMinutes();     // 0 to 59
        var s = now.getSeconds();     // 0 to 59

        // padStart adds a 0 in front of single numbers: 7 becomes 07
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var ss = String(s).padStart(2, '0');

        clock.textContent = hh + ':' + mm + ':' + ss;

        // STEP 3: Your design. Change how the clock looks depending on the time.
        // Use h, m or s. Change colors, fonts, sizes, images, text...
        if (h < 12) {
            // morning
            document.body.style.background = "radial-gradient(circle at center, #FFE68A 20%, #F5A88C 50%, #6fc5f7 100%)";
            document.body.style.color = 'white';
            clock.style.fontFamily = "bd-gravel-vf";
        } else if (h < 18) {
            // afternoon
            document.body.style.background = "radial-gradient(circle at center, #ffe66d 20%, #ffaa52 50%, #87ceeb 100%)";
          document.body.style.color = 'white';
        } else {
            // evening and night
            document.body.style.background ="radial-gradient(circle at 15% 20%, white 1px, transparent 2px), radial-gradient(circle at 80% 15%, white 1.5px, transparent 2.5px), radial-gradient(circle at 25% 70%, white 1px, transparent 2px), radial-gradient(circle at 85% 75%, white 1px, transparent 2px), radial-gradient(circle at 70% 45%, white 1px, transparent 2px), radial-gradient(circle at 10% 85%, white 1.5px, transparent 2.5px), radial-gradient(circle at center, #fffbe8 30%, #68799F 40%, #27365E 60%, #10172F 100%)";
            document.body.style.color = 'black';
            clock.style.fontFamily = "faculty-glyphic";
          
        }
    }

// STEP 4: Run tick once now, then again every 1000 milliseconds (1 second).
    // tick();
    setInterval(tick, 1000);