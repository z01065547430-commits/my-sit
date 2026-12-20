// ========= 1. عدّل بياناتك هنا بسهولة =========
const CORRECT_PASSWORD = "toty1";
const TARGET_DATE = new Date("2027-01-01T00:00:00").getTime();

// رسائل الظروف (بدون عناوين في البداية وتظهر سطر بسطر)
const customMessages = {
    message1: "عارفة أنا يوم ما حبيتك مكنش عشان شكلك وبس أنا حبيت روحك وحبيت طيبة قلبك وحبيت تفاصيلك الصغيرة اللي يمكن انتي نفسك مش واخدة بالك منها حسيت معاكي بإحساس مختلف وحسيت إنك مش مجرد حد في حياتي لأ انتي بقيتي حتة مني وإن فرحتك من فرحتي وزعلك بيأثر فيا وكأن اللي بيحصل ليكي بيحصل ليا",
    message2: "أنا كل اللي بتمناه إنك تكوني مبسوطة ومرتاحة ومحققة كل حاجة نفسك فيها ومش عاوز أشوف في عينيكي زعل ولا خوف من أي حاجة وعاوزك تعرفي إنك مش لوحدك وإن طول ما ربنا مقدرلي هكون في ضهرك وأشجعك وأساعدك وأقف جنبك في كل خطوة وأفرح بنجاحك كأنه نجاحي وأتمنى أشوفك دايما في أحسن حال",
    message3: "عارفة مهما بعدنا عن بعض ومهما حصل بينا بحس إني مش قادر أستغنى عن وجودك في حياتي عشان وجودك بالنسبالي فيه إحساس بالراحة والاطمئنان حتى في أوقات الخلاف وحتى لما الدنيا بتكون مش أحسن حاجة بفضل أتمنى إننا نكون بخير مع بعض ونفهم بعض أكتر ونتخطى أي حاجة صعبة\n\nونفسي من قلبي تفضلي معايا ونكبر ونحقق كل أحلامنا سوا ونبص في يوم لورا ونفتكر كل حاجة عدينا بيها ونكون فخورين إننا قدرنا نوصل لكل اللي نفسنا فيه\n\nربنا يديمك في حياتي ويكتب لنا الخير والسعادة ويجمعنا دايما على خير يا توتي"
};

// الرسالة الختامية (تظهر سطر بسطر)
const finalCustomMessage = "وقبل ما تمشي من هنا عاوز أقولك حاجة يا توتي\n\nعارفة يمكن مهما كتبت ومهما حاولت أوصفلك مكانتك عندي مش هعرف أوصل كل اللي جوايا بس حبيت أعملك الحكاية الصغيرة دي عشان أفكرك إنك مش مجرد شخص عدى في حياتي انتي ليكي تفاصيل وذكريات ومواقف كتير محفورة جوايا\n\nأنا لسه فاكر ضحكتنا وهزارنا ومشاوِيرنا وكل مرة كنا بنبقى مبسوطين فيها من غير ما نحتاج أي حاجة غير إننا نكون مع بعض وفاكر قد إيه كانت أبسط اللحظات معاكي بتعمل فرق كبير في يومي\n\nعارفة أنا مش عارف المستقبل مخبيلنا إيه بس كل اللي أتمناه إن ربنا يكتبلك الخير والفرحة في كل خطوة وإنك تفضلي دايما مبسوطة وناجحة وتوصلي لكل حاجة بتحلمي بيها\n\nونفسي يكون لينا ذكريات كتير لسه مستنيانا ونضحك فيها على حاجات صغيرة ونعيش تفاصيل جديدة نفتكرها بعد سنين ونبتسم زي ما بنبتسم لما نفتكر أيامنا الحلوة\n\nوفي النهاية عاوزك تفتكري إن فيه حد بيحب يشوفك مبسوطة وإن ضحكتك من الحاجات اللي بتفرحه وإنك هتفضلي دايما توتي اللي ليها مكان مميز في قلبه\n\nكل سنة وانتي طيبة يا حبيبتي وكل سنة وانتي أجمل حكاية وأحلى صدفة وأغلى إنسانة\n\nبحبك يا توتي";

// صورك الـ 4 (مباشرة في الجذر مع فحص تلقائي للامتدادات)
const memoriesData = [
    { src: "photo-1.jpeg", caption: "أول ذكرى لينا وهنا بدأت الحكاية ❤️" },
    { src: "photo-2.jpeg", caption: "تفصيلة تانية بحبها من قلبي ✨" },
    { src: "photo-3.jpeg", caption: "كل لحظة معاكي بتفرق في يومي 🌹" },
    { src: "photo-4.jpeg", caption: "أحلى ضحكة وأغلى إنسانة في دنيتي 💕" }
];

// ========= 2. مشغل الأغنية المعزول (Shadow DOM) =========
let shadowAudio = null;
const audioHost = document.getElementById("customAudioHost");

if (audioHost) {
    const shadow = audioHost.attachShadow({ mode: "open" });

    shadow.innerHTML = `
        <style>
            * { box-sizing: border-box; }
            .card {
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 12px 16px;
                border-radius: 20px;
                background: rgba(255, 255, 255, 0.16);
                border: 1px solid rgba(255, 255, 255, 0.28);
                color: #fff;
                font-family: system-ui, -apple-system, sans-serif;
                max-width: 440px;
                margin: 0 auto;
            }
            button {
                border: none;
                border-radius: 50%;
                cursor: pointer;
                color: #fff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            #play {
                width: 44px;
                height: 44px;
                font-size: 16px;
                background: linear-gradient(135deg, #ff4d7e, #b83280);
            }
            #mute {
                width: 36px;
                height: 36px;
                font-size: 14px;
                background: rgba(255, 255, 255, 0.2);
            }
            .info {
                flex: 1;
                min-width: 0;
                text-align: right;
            }
            .title {
                font-size: 14px;
                font-weight: 700;
                margin-bottom: 6px;
            }
            .bar {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 12px;
                direction: ltr;
            }
            input[type="range"] {
                flex: 1;
                accent-color: #ff7aa2;
                cursor: pointer;
            }
        </style>

        <audio id="bgMusic" src="song.mp3" preload="metadata" loop></audio>

        <div class="card">
            <button type="button" id="play" aria-label="تشغيل أو إيقاف">▶</button>
            <div class="info">
                <div class="title">بحبك 🎶</div>
                <div class="bar">
                    <span id="cur">0:00</span>
                    <input type="range" id="prog" min="0" max="100" value="0" step="0.1">
                    <span id="dur">0:00</span>
                </div>
            </div>
            <button type="button" id="mute" aria-label="كتم الصوت">🔊</button>
        </div>
    `;

    shadowAudio = shadow.getElementById("bgMusic");
    const play = shadow.getElementById("play");
    const mute = shadow.getElementById("mute");
    const prog = shadow.getElementById("prog");
    const cur = shadow.getElementById("cur");
    const dur = shadow.getElementById("dur");

    const fmt = (sec) => {
        if (!isFinite(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    play.onclick = () => (shadowAudio.paused ? shadowAudio.play().catch(() => { }) : shadowAudio.pause());
    shadowAudio.onplay = () => (play.textContent = "❚❚");
    shadowAudio.onpause = () => (play.textContent = "▶");
    shadowAudio.onloadedmetadata = () => (dur.textContent = fmt(shadowAudio.duration));
    shadowAudio.ontimeupdate = () => {
        if (!shadowAudio.duration) return;
        prog.value = (shadowAudio.currentTime / shadowAudio.duration) * 100;
        cur.textContent = fmt(shadowAudio.currentTime);
    };
    prog.oninput = () => {
        if (!shadowAudio.duration) return;
        shadowAudio.currentTime = (prog.value / 100) * shadowAudio.duration;
    };
    mute.onclick = () => {
        shadowAudio.muted = !shadowAudio.muted;
        mute.textContent = shadowAudio.muted ? "🔇" : "🔊";
    };
}

// ========= 3. العد التنازلي =========
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
    const diff = Math.max(0, TARGET_DATE - Date.now());
    daysEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
    hoursEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    minutesEl.textContent = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
    secondsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ========= 4. تسجيل الدخول =========
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const loginMessage = document.getElementById("loginMessage");
const loginScreen = document.getElementById("loginScreen");
const mainContent = document.getElementById("mainContent");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (passwordInput.value.trim().toLowerCase() === CORRECT_PASSWORD.toLowerCase()) {
        loginMessage.textContent = "";
        loginScreen.classList.add("hidden");
        mainContent.classList.remove("hidden");
        if (shadowAudio) {
            shadowAudio.play().catch(() => { });
        }
    } else {
        loginMessage.textContent = "كلمة السر مش مظبوطة، جربي تاني ❤️";
    }
});

// ========= 5. بناء صفحة الصور الرومانسية (4 صور + فحص امتداد تلقائي) =========
const galleryGrid = document.getElementById("galleryGrid");
const tilts = ["-2.5deg", "2deg", "-1.5deg", "2.5deg"];

function loadImageWithExtensions(img, card, baseSrc) {
    const cleanSrc = baseSrc.replace(/^(\.\/|images\/|music\/)+/i, "");
    const match = cleanSrc.match(/^(.*)\.(jpeg|jpg|png|webp)$/i);
    const stem = match ? match[1] : cleanSrc;
    const originalExt = match ? match[2].toLowerCase() : "jpeg";
    const candidates = [
        `${stem}.${originalExt}`,
        `${stem}.jpeg`,
        `${stem}.jpg`,
        `${stem}.png`,
        `${stem}.webp`
    ].filter((v, i, arr) => arr.indexOf(v) === i);

    let idx = 0;

    function tryNext() {
        if (idx >= candidates.length) {
            card.classList.add("missing-photo");
            if (!card.querySelector(".missing-badge")) {
                const badge = document.createElement("div");
                badge.className = "missing-badge";
                badge.innerHTML = `<strong>الصورة مش موجودة</strong><span>${cleanSrc}</span>`;
                card.prepend(badge);
            }
            return;
        }
        img.src = candidates[idx++];
    }

    img.onerror = tryNext;
    tryNext();
}

if (galleryGrid) {
    galleryGrid.innerHTML = "";
    memoriesData.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "polaroid-card";
        card.style.setProperty("--tilt", tilts[index % tilts.length]);

        const img = document.createElement("img");
        img.alt = item.caption || "صورة";
        loadImageWithExtensions(img, card, item.src);

        const cap = document.createElement("p");
        cap.className = "polaroid-caption";
        cap.textContent = item.caption;

        card.append(img, cap);
        galleryGrid.appendChild(card);
    });
}

function animateGallery() {
    const cards = document.querySelectorAll(".polaroid-card");
    cards.forEach((c) => c.classList.remove("show"));
    cards.forEach((c, idx) => {
        setTimeout(() => c.classList.add("show"), idx * 240);
    });
}

// ========= 6. حفر ليزر حتة بحتة لبوكيه الورد + لمعة + بحبك =========
const bouquetStage = document.querySelector(".bouquet-stage");
const loveText = document.getElementById("loveText");
const replayBouquet = document.getElementById("replayBouquet");
const laserTip = document.getElementById("laserTip");

let laserRafId = null;
let loveTimer = null;

function prepareBouquetPaths() {
    const paths = Array.from(document.querySelectorAll("#bouquetSvg .draw-path"));
    paths.forEach((path) => {
        const len = Math.ceil(path.getTotalLength());
        path.style.setProperty("--path-len", len);
        path.style.transition = "none";
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
    });
    return paths;
}

function tracePathWithLaser(path, durationMs) {
    return new Promise((resolve) => {
        const totalLen = path.getTotalLength();
        const start = performance.now();

        path.style.transition = "none";
        path.style.strokeDasharray = totalLen;
        path.style.strokeDashoffset = totalLen;

        requestAnimationFrame(() => {
            path.style.transition = `stroke-dashoffset ${durationMs}ms linear`;
            path.style.strokeDashoffset = 0;
        });

        function step(now) {
            const progress = Math.min(1, (now - start) / durationMs);
            const pt = path.getPointAtLength(progress * totalLen);
            if (laserTip) {
                laserTip.setAttribute("cx", pt.x);
                laserTip.setAttribute("cy", pt.y);
            }
            if (progress < 1) {
                laserRafId = requestAnimationFrame(step);
            } else {
                resolve();
            }
        }

        laserRafId = requestAnimationFrame(step);
    });
}

async function playBouquetAnimation() {
    if (!bouquetStage || !loveText) return;

    cancelAnimationFrame(laserRafId);
    clearTimeout(loveTimer);
    loveText.classList.remove("show");
    bouquetStage.classList.add("drawing");

    const paths = prepareBouquetPaths();

    for (const path of paths) {
        const len = path.getTotalLength();
        const dur = Math.max(180, Math.min(680, len * 3.1));
        await tracePathWithLaser(path, dur);
    }

    bouquetStage.classList.remove("drawing");

    loveTimer = setTimeout(() => {
        loveText.classList.add("show");
    }, 350);
}

if (replayBouquet) {
    replayBouquet.addEventListener("click", playBouquetAnimation);
}

// ========= 7. التنقل بين الصفحات =========
const navTabs = document.querySelectorAll(".nav-tab");
const pageSections = document.querySelectorAll(".page-section");

navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const targetId = tab.dataset.target;
        navTabs.forEach((t) => t.classList.toggle("active", t === tab));
        pageSections.forEach((sec) => sec.classList.toggle("hidden", sec.id !== targetId));

        if (targetId === "sec-gallery") animateGallery();
        if (targetId === "sec-bouquet") playBouquetAnimation();
    });
});

// ========= 8. عرض الرسائل سطر بسطر + قلب أحمر في الآخر =========
let lineTimers = [];

function clearLineTimers() {
    lineTimers.forEach((id) => clearTimeout(id));
    lineTimers = [];
}

function revealLines(container, text, delayMs = 700) {
    clearLineTimers();
    container.innerHTML = "";
    const lines = (text || "").split(/\r?\n/).filter((l) => l.trim() !== "");

    lines.forEach((line, idx) => {
        const div = document.createElement("div");
        div.className = "line-item";
        div.textContent = line;
        container.appendChild(div);

        const t = setTimeout(() => div.classList.add("show"), idx * delayMs);
        lineTimers.push(t);
    });

    const heartDiv = document.createElement("div");
    heartDiv.className = "end-heart";
    heartDiv.textContent = "❤️";
    container.appendChild(heartDiv);

    const heartTimer = setTimeout(() => {
        heartDiv.classList.add("show");
    }, lines.length * delayMs + 250);
    lineTimers.push(heartTimer);
}

const envelopeContent = document.getElementById("envelopeContent");
const envelopeText = document.getElementById("envelopeText");
const closeEnvelope = document.getElementById("closeEnvelope");
const finalButton = document.getElementById("finalButton");
const finalLetter = document.getElementById("finalLetter");
const finalText = document.getElementById("finalText");

document.querySelectorAll(".envelope").forEach((btn) => {
    btn.addEventListener("click", () => {
        const key = btn.dataset.message;
        envelopeContent.classList.remove("hidden");
        revealLines(envelopeText, customMessages[key] || "", 700);
    });
});

if (closeEnvelope) {
    closeEnvelope.addEventListener("click", () => {
        clearLineTimers();
        envelopeContent.classList.add("hidden");
    });
}

if (finalButton && finalLetter && finalText) {
    finalButton.addEventListener("click", () => {
        finalLetter.classList.remove("hidden");
        revealLines(finalText, finalCustomMessage, 750);
    });
}
