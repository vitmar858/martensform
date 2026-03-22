(() => {
    "use strict";
    function isWebp() {
        function testWebP(callback) {
            let webP = new Image;
            webP.onload = webP.onerror = function() {
                callback(webP.height == 2);
            };
            webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
        }
        testWebP(function(support) {
            let className = support === true ? "webp" : "no-webp";
            document.documentElement.classList.add(className);
        });
    }
    let addWindowScrollEvent = false;
    setTimeout(() => {
        if (addWindowScrollEvent) {
            let windowScroll = new Event("windowScroll");
            window.addEventListener("scroll", function(e) {
                document.dispatchEvent(windowScroll);
            });
        }
    }, 0);
    (function() {
        const burgerMenu = document.getElementById("burger-menu");
        const navItems = document.querySelectorAll(".nav-links span, .side-nav-links span");
        const logoBtn = document.getElementById("logo-btn");
        const mainHeader = document.getElementById("main-header");
        const sidePanel = document.getElementById("side-panel");
        const sidePanelOverlay = document.getElementById("side-panel-overlay");
        function closeMenu() {
            burgerMenu.classList.remove("active");
            sidePanel.classList.remove("open");
            sidePanelOverlay.classList.remove("open");
        }
        function toggleMenu() {
            burgerMenu.classList.toggle("active");
            sidePanel.classList.toggle("open");
            sidePanelOverlay.classList.toggle("open");
        }
        burgerMenu.addEventListener("click", toggleMenu);
        sidePanelOverlay.addEventListener("click", closeMenu);
        logoBtn.addEventListener("click", () => {
            mainHeader.classList.toggle("is-animating");
        });
        burgerMenu.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleMenu();
            }
        });
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                const text = item.textContent.trim();
                navItems.forEach(nav => {
                    nav.classList.toggle("active", nav.textContent.trim() === text);
                });
                if (window.innerWidth <= 768) closeMenu();
            });
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) closeMenu();
        });
        const headerFillText = document.getElementById("headerFillText");
        const headerTextContainer = document.getElementById("headerTextContainer");
        const headerGlowPoint = document.getElementById("headerGlowPoint");
        const headerStatus = document.getElementById("headerStatus");
        const headerComet = document.getElementById("headerComet");
        let headerProgress = 0;
        let headerIsFinishing = false;
        let headerFinishTimer = 0;
        const headerSpeedDelay = 54;
        let headerIsWaveIntervalSet = false;
        let headerCanSpawnSparks = true;
        const sparksList = [];
        let sparksActive = false;
        function updateSparks() {
            for (let i = sparksList.length - 1; i >= 0; i--) {
                const p = sparksList[i];
                p.vx *= .96;
                p.vy += p.gravity;
                p.x += p.vx;
                p.y += p.vy;
                p.life -= p.decay;
                if (p.life <= 0) {
                    p.el.remove();
                    sparksList.splice(i, 1);
                } else {
                    const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                    const angle = Math.atan2(p.vy, p.vx);
                    const baseScale = Math.max(0, p.life);
                    const stretch = Math.max(1, speed * .4);
                    p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${angle}rad) scaleX(${baseScale * stretch}) scaleY(${baseScale})`;
                    p.el.style.opacity = p.life > .8 ? 1 : p.life / .8;
                }
            }
            if (sparksList.length > 0) requestAnimationFrame(updateSparks); else sparksActive = false;
        }
        function spawnRealisticSparks() {
            const pointRect = headerGlowPoint.getBoundingClientRect();
            const count = Math.floor(Math.random() * 4) + 3;
            for (let i = 0; i < count; i++) {
                const spark = document.createElement("div");
                spark.className = "spark-particle";
                spark.style.left = "0px";
                spark.style.top = "0px";
                document.body.appendChild(spark);
                const startX = pointRect.left + pointRect.width / 2;
                const startY = pointRect.top + pointRect.height / 2;
                const vx = (Math.random() - .5) * 12 - 2;
                const vy = (Math.random() - .5) * 10 - 3;
                sparksList.push({
                    el: spark,
                    x: startX,
                    y: startY,
                    vx,
                    vy,
                    gravity: .18 + Math.random() * .15,
                    life: 1,
                    decay: .015 + Math.random() * .02
                });
            }
            if (!sparksActive) {
                sparksActive = true;
                requestAnimationFrame(updateSparks);
            }
        }
        function loadHeaderWord() {
            if (!headerIsFinishing) {
                headerProgress += Math.random() * .7;
                if (headerProgress >= 100) {
                    headerProgress = 100;
                    headerIsFinishing = true;
                    headerStatus.innerText = "закалка...";
                    headerGlowPoint.style.left = "100%";
                    headerGlowPoint.style.right = "auto";
                    headerGlowPoint.style.top = "0";
                    headerGlowPoint.style.bottom = "auto";
                    headerGlowPoint.style.transform = "";
                    headerGlowPoint.style.animation = "pulse-glow 2s infinite ease-in-out";
                    headerComet.style.animation = "comet-fly 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards";
                    headerTextContainer.classList.add("comet-passing");
                    headerTextContainer.classList.add("is-burned");
                    headerComet.addEventListener("animationend", () => {
                        headerComet.style.animation = "";
                        headerTextContainer.classList.remove("comet-passing");
                    }, {
                        once: true
                    });
                    setTimeout(() => {
                        headerCanSpawnSparks = false;
                    }, 3e3);
                }
                headerFillText.style.width = headerProgress + "%";
                const textWidth = headerTextContainer.offsetWidth;
                if (!headerIsFinishing) headerGlowPoint.style.left = headerProgress / 100 * textWidth + "px";
                if (headerProgress < 99) spawnRealisticSparks();
                if (headerProgress > 40 && headerProgress < 80) headerStatus.innerText = "формовка...";
            } else {
                if (!headerIsWaveIntervalSet) {
                    headerIsWaveIntervalSet = true;
                    setTimeout(() => {
                        setInterval(() => {
                            headerFillText.classList.add("shine-effect");
                            headerFillText.addEventListener("animationend", () => {
                                headerFillText.classList.remove("shine-effect");
                            }, {
                                once: true
                            });
                        }, 5e3);
                    }, 1e3);
                }
                if (headerCanSpawnSparks) spawnRealisticSparks();
                headerFinishTimer += headerSpeedDelay;
                if (headerFinishTimer >= 400 && headerStatus.innerText !== "ГОТОВО") {
                    headerStatus.innerText = "ГОТОВО";
                    headerStatus.style.color = "var(--emerald)";
                    setTimeout(() => {
                        headerStatus.style.opacity = "0";
                    }, 2e3);
                }
            }
            setTimeout(loadHeaderWord, headerSpeedDelay);
        }
        headerGlowPoint.classList.add("waiting");
        const startAnimation = () => {
            if (!headerGlowPoint.classList.contains("waiting")) return;
            headerGlowPoint.classList.remove("waiting");
            loadHeaderWord();
        };
        headerGlowPoint.addEventListener("click", startAnimation);
        headerGlowPoint.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                startAnimation();
            }
        });
    })();
    const sunRaysGroup = document.querySelector(".sun-rays-group");
    const sunRaysReverse = document.querySelector(".sun-rays-group-reverse");
    let epicRays = "";
    let strongRays = "";
    for (let i = 0; i < 120; i++) {
        const angle = 360 / 120 * i + (Math.random() * 4 - 2);
        const length = Math.random() * 1e3 + 2500;
        const width = Math.random() * 7.5 + 3.75;
        const animDur = (Math.random() * 4 + 2).toFixed(2);
        const animDel = (Math.random() * -5).toFixed(2);
        epicRays += `<polygon points="-${width},0 ${width},0 0,-${length}" fill="url(#sun-epic-grad)" transform="translate(700, 700) rotate(${angle})" style="animation: ray-opacity ${animDur}s infinite alternate ease-in-out ${animDel}s; mix-blend-mode: screen;" />`;
    }
    for (let i = 0; i < 40; i++) {
        const angle = Math.random() * 360;
        const length = Math.random() * 800 + 2800;
        const width = Math.random() * 12.5 + 6.25;
        const animDur = (Math.random() * 2 + 1.5).toFixed(2);
        const animDel = (Math.random() * -3).toFixed(2);
        strongRays += `<polygon points="-${width},0 ${width},0 0,-${length}" fill="url(#sun-epic-grad-strong)" transform="translate(700, 700) rotate(${angle})" style="animation: ray-opacity ${animDur}s infinite alternate ease-in-out ${animDel}s; mix-blend-mode: screen;" />`;
    }
    sunRaysGroup.innerHTML = epicRays;
    sunRaysReverse.innerHTML = strongRays;
    const planetData = [ {
        name: "Mercury",
        size: 40,
        svg: `<circle cx="50" cy="50" r="30"/><circle cx="40" cy="40" r="5"/><circle cx="60" cy="55" r="7"/><circle cx="45" cy="65" r="3"/>`
    }, {
        name: "Venus",
        size: 55,
        svg: `<circle cx="50" cy="50" r="40"/><path d="M 20 35 Q 50 20 80 35 M 15 50 Q 50 65 85 50 M 20 65 Q 50 80 80 65" fill="none"/>`
    }, {
        name: "Earth",
        size: 65,
        svg: `<circle cx="50" cy="50" r="40"/><path d="M 30 30 Q 45 40 50 25 T 70 35 M 25 65 Q 45 50 65 70" fill="none"/><circle cx="85" cy="20" r="6"/>`
    }, {
        name: "Mars",
        size: 50,
        svg: `<circle cx="50" cy="50" r="35"/><path d="M 40 25 L 60 25 M 25 50 Q 50 65 75 50 M 35 65 L 45 65" fill="none"/>`
    }, {
        name: "Jupiter",
        size: 110,
        isJupiter: true,
        svg: `<circle cx="50" cy="50" r="48"/><path d="M 15 30 L 85 30 M 5 50 L 95 50 M 15 70 L 85 70" fill="none"/><ellipse cx="70" cy="60" rx="10" ry="5"/>`
    }, {
        name: "Saturn",
        size: 140,
        svg: `<circle cx="50" cy="50" r="28"/><ellipse cx="50" cy="50" rx="48" ry="14" fill="none" transform="rotate(-20 50 50)"/><ellipse cx="50" cy="50" rx="54" ry="18" fill="none" transform="rotate(-20 50 50)"/>`
    }, {
        name: "Uranus",
        size: 95,
        svg: `<circle cx="50" cy="50" r="34"/><ellipse cx="50" cy="50" rx="12" ry="48" fill="none" transform="rotate(15 50 50)"/>`
    }, {
        name: "Neptune",
        size: 85,
        svg: `<circle cx="50" cy="50" r="40"/><path d="M 20 40 Q 50 50 80 40 M 25 60 Q 50 70 75 60" fill="none"/><ellipse cx="40" cy="65" rx="8" ry="4"/>`
    } ];
    const geoContainer = document.getElementById("geometry-layer");
    const planetElements = [];
    let isAligned = false;
    let pauseTimeout;
    function setPlanetTransform(p, transform, rotate, snap = false) {
        p.targetTransform = transform;
        p.targetRotate = rotate;
        if (snap) {
            p.el.style.transition = "none";
            p.svg.style.transition = "none";
        } else {
            p.el.style.transition = "transform 24s cubic-bezier(0.25, 0.1, 0.25, 1)";
            p.svg.style.transition = "transform 24s linear, filter 3s ease, stroke 3s ease, fill 3s ease";
        }
        p.el.style.transform = p.targetTransform;
        p.svg.style.transform = p.targetRotate;
    }
    planetData.forEach((p, i) => {
        const wrapper = document.createElement("div");
        wrapper.className = "planet-wrapper";
        wrapper.style.width = `clamp(${p.size * .4}px, ${p.size * .12}vmin, ${p.size * 1.5}px)`;
        wrapper.style.height = `clamp(${p.size * .4}px, ${p.size * .12}vmin, ${p.size * 1.5}px)`;
        let zhdunHtml = p.isJupiter ? `\n                <svg viewBox="0 0 100 100" class="zhdun-svg">\n                    <path d="M 43 15 C 43 5, 57 5, 57 15 C 57 25, 65 35, 75 60 C 85 85, 80 95, 50 95 C 20 95, 15 85, 25 60 C 35 35, 43 25, 43 15 Z" />\n                    <circle cx="45" cy="20" r="1.5" class="zhdun-eye" stroke="none" />\n                    <circle cx="55" cy="20" r="1.5" class="zhdun-eye" stroke="none" />\n                    <path d="M 48 24 Q 53 35 50 45 Q 47 48 45 45 Q 45 35 48 24" />\n                    <path d="M 30 60 Q 40 75 55 70" />\n                    <path d="M 70 60 Q 60 75 45 70" />\n                    <path d="M 45 70 L 48 76 M 48 69 L 51 76 M 51 69 L 54 75" />\n                    <path d="M 32 82 Q 50 88 68 82 M 35 88 Q 50 92 65 88" />\n                </svg>` : "";
        wrapper.innerHTML = `<svg viewBox="0 0 100 100" class="planet-shape" style="transform: rotate(0deg);">${p.svg}</svg>${zhdunHtml}`;
        geoContainer.appendChild(wrapper);
        planetElements.push({
            el: wrapper,
            svg: wrapper.querySelector(".planet-shape"),
            index: i,
            size: p.size,
            targetTransform: "",
            targetRotate: ""
        });
    });
    function floatPlanets() {
        planetElements.forEach(p => {
            const tr = `translate(calc(${Math.random() * 90 + 5}vw - 50%), calc(${Math.random() * 90 + 5}vh - 50%)) scale(1)`;
            const rot = `rotate(${Math.random() * 360}deg)`;
            setPlanetTransform(p, tr, rot);
        });
    }
    function startAlignment(force = false, snap = false) {
        if (isAligned && !force) return;
        isAligned = true;
        const vmin = Math.min(window.innerWidth, window.innerHeight);
        const sunActualWidth = Math.max(600, Math.min(vmin * 1.5, 2500));
        const sunRightEdge = sunActualWidth * .18;
        const availableWidth = window.innerWidth - sunRightEdge - 15;
        const padding = Math.max(2, window.innerWidth * .012);
        const totalPadding = padding * (planetElements.length + 1);
        const totalPlanetSize = planetElements.reduce((sum, p) => sum + p.size, 0);
        let maxScaleX = (availableWidth - totalPadding) / totalPlanetSize;
        let maxScaleY = (window.innerHeight - 40) / 140;
        let baseScale = Math.min(maxScaleX, maxScaleY);
        if (baseScale < .05) baseScale = .05;
        let currentEdgeX = sunRightEdge + padding;
        planetElements.forEach(p => {
            const scaledWidth = p.size * baseScale;
            p.el.classList.add("aligned");
            const tr = `translate(calc(${currentEdgeX + scaledWidth / 2}px - 50%), calc(50vh - 50%)) scale(${baseScale})`;
            const rot = `rotate(0deg)`;
            setPlanetTransform(p, tr, rot, snap);
            currentEdgeX += scaledWidth + padding;
        });
    }
    function breakAlignment() {
        if (!isAligned) return;
        isAligned = false;
        planetElements.forEach(p => p.el.classList.remove("aligned"));
        floatPlanets();
    }
    window.addEventListener("resize", () => {
        if (isAligned) {
            isAligned = false;
            startAlignment(true, true);
        }
    });
    let countdown = 100;
    let isPlaying = false;
    let isWastedMuted = false;
    let mainTimerInterval;
    let sunActive = false;
    let wastedActive = false;
    const timerValueEl = document.getElementById("timer-value");
    const sunElement = document.getElementById("sun-element");
    const wastedScreen = document.getElementById("wasted-screen");
    const playCheckbox = document.getElementById("toggle-play-checkbox");
    const muteCheckbox = document.getElementById("toggle-mute-checkbox");
    muteCheckbox.addEventListener("change", e => {
        isWastedMuted = e.target.checked;
    });
    function formatTime(seconds) {
        if (seconds < 0) return "000";
        return seconds.toString().padStart(3, "0");
    }
    function togglePlay(forceState) {
        if (typeof forceState === "boolean") isPlaying = forceState; else isPlaying = !isPlaying;
        playCheckbox.checked = isPlaying;
        if (isPlaying) {
            document.body.classList.remove("is-paused");
            clearInterval(mainTimerInterval);
            mainTimerInterval = setInterval(tick, 1e3);
            clearTimeout(pauseTimeout);
            planetElements.forEach(p => {
                p.el.style.transition = "transform 24s cubic-bezier(0.25, 0.1, 0.25, 1)";
                p.svg.style.transition = "transform 24s linear, filter 3s ease, stroke 3s ease, fill 3s ease";
                void p.el.offsetWidth;
                if (p.targetTransform) {
                    p.el.style.transform = p.targetTransform;
                    p.svg.style.transform = p.targetRotate;
                }
            });
        } else {
            document.body.classList.add("is-paused");
            clearInterval(mainTimerInterval);
            pauseTimeout = setTimeout(() => {
                planetElements.forEach(p => {
                    const computedTransform = window.getComputedStyle(p.el).transform;
                    const computedSvgTransform = window.getComputedStyle(p.svg).transform;
                    p.el.style.transition = "none";
                    p.svg.style.transition = "none";
                    p.el.style.transform = computedTransform;
                    p.svg.style.transform = computedSvgTransform;
                });
            }, 1e3);
        }
    }
    playCheckbox.addEventListener("change", e => togglePlay(e.target.checked));
    function playWastedSound() {
        const audioEl = document.getElementById("wasted-sound");
        if (audioEl) {
            audioEl.currentTime = 0;
            audioEl.play().catch(e => console.log("Audio play error:", e));
        }
    }
    function updateState() {
        timerValueEl.textContent = formatTime(countdown);
        if (countdown > 24) {
            breakAlignment();
            if (sunActive) {
                sunElement.classList.remove("active");
                sunActive = false;
            }
        } else if (countdown <= 24 && countdown > 10) {
            startAlignment();
            if (sunActive) {
                sunElement.classList.remove("active");
                sunActive = false;
            }
        } else if (countdown <= 10 && countdown > 0) {
            startAlignment();
            if (!sunActive) {
                sunElement.classList.add("active");
                sunActive = true;
            }
        } else if (countdown === 0) {
            startAlignment();
            if (!sunActive) {
                sunElement.classList.add("active");
                sunActive = true;
            }
            if (isWastedMuted) setTimeout(() => {
                countdown = 100;
                sunElement.classList.remove("active");
                sunActive = false;
                updateState();
            }, 1e3); else if (!wastedActive) {
                wastedScreen.classList.add("active");
                wastedActive = true;
                playWastedSound();
                setTimeout(() => {
                    wastedScreen.classList.remove("active");
                    wastedActive = false;
                    countdown = 100;
                    sunElement.classList.remove("active");
                    sunActive = false;
                    updateState();
                }, 5e3);
            }
        }
    }
    function tick() {
        if (countdown > 0) {
            countdown--;
            updateState();
        }
    }
    planetElements.forEach(p => {
        const currentTr = `translate(calc(${Math.random() * 90 + 5}vw - 50%), calc(${Math.random() * 90 + 5}vh - 50%)) scale(1)`;
        const currentRot = `rotate(${Math.random() * 360}deg)`;
        p.el.style.transition = "none";
        p.svg.style.transition = "none";
        p.el.style.transform = currentTr;
        p.svg.style.transform = currentRot;
        p.targetTransform = `translate(calc(${Math.random() * 90 + 5}vw - 50%), calc(${Math.random() * 90 + 5}vh - 50%)) scale(1)`;
        p.targetRotate = `rotate(${Math.random() * 360}deg)`;
    });
    updateState();
    setInterval(() => {
        if (!isAligned && countdown > 24 && isPlaying) floatPlanets();
    }, 24e3);
    const crackNodes = [ {
        x: 180,
        y: 260,
        r: 400
    }, {
        x: 300,
        y: 420,
        r: 500
    }, {
        x: 250,
        y: 580,
        r: 350
    }, {
        x: 780,
        y: 150,
        r: 450
    }, {
        x: 780,
        y: 480,
        r: 550
    }, {
        x: 810,
        y: 780,
        r: 400
    } ];
    const sunburstLayer = document.getElementById("sunburst-layer");
    let sunburstHTML = "";
    crackNodes.forEach((node, index) => {
        let rays = "";
        let strongRays = "";
        for (let i = 0; i < 36; i++) rays += `<polygon points="-${Math.random() * .6 + .2},0 ${Math.random() * .6 + .2},0 0,-${node.r * (Math.random() * .5 + .5)}" fill="url(#ray-grad)" transform="rotate(${360 / 36 * i + (Math.random() * 6 - 3)})" style="animation: ray-opacity ${(Math.random() * 3 + 2).toFixed(2)}s infinite alternate ease-in-out ${(Math.random() * -5).toFixed(2)}s;" />`;
        for (let i = 0; i < 4; i++) strongRays += `<polygon points="-${Math.random() * 1.5 + .5},0 ${Math.random() * 1.5 + .5},0 0,-${node.r * (Math.random() * .4 + .8)}" fill="url(#ray-grad-strong)" transform="rotate(${Math.random() * 360})" style="animation: ray-opacity ${(Math.random() * 2 + 1.5).toFixed(2)}s infinite alternate ease-in-out ${(Math.random() * -3).toFixed(2)}s;" />`;
        sunburstHTML += `<g transform="translate(${node.x}, ${node.y})" class="ray-cluster"><g class="ray-spin-slow" style="transform-origin: 0 0;">${rays}</g><g class="ray-spin-reverse" style="transform-origin: 0 0;">${strongRays}</g><circle r="${node.r * .06}" fill="url(#node-glow)" class="core-pulse" style="animation-delay: ${(index * -.7).toFixed(2)}s;"/></g>`;
    });
    sunburstLayer.innerHTML = sunburstHTML;
    let weather = "солчно";
    if (weather === "солнечно") console.log("берём солнечные очки! "); else console.log("Берём зонт!");
    let isDeveloper = "true";
    if (isDeveloper) console.log("Добро пожаловать в клуб кодеров!"); else console.log("Начни изучать программирование прямо сейчас! 🚀");
    window["FLS"] = true;
    isWebp();
})();