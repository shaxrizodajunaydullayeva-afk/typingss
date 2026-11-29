(() => {
  "use strict";

  const STORE_KEY = "typemaster-data-v1";
  const SETTINGS_KEY = "typemaster-settings-v1";
  const DEFAULT_SETTINGS = { theme: "dark", language: "en", typingLanguage: "en", normalizeApostrophes: true };
  const dict = {
    en: { workspace:"WORKSPACE",account:"ACCOUNT",home:"Home",typingTest:"Typing test",practice:"Practice",aiCoach:"AI coach",statistics:"Statistics",arena:"Typing arena",leaderboard:"Leaderboard",skillUniverse:"Skill universe",profile:"Profile",settings:"Settings",localProgress:"Local progress",localMode:"Local mode",yourWorkspace:"YOUR PERSONAL TYPING SPACE",welcome:"Welcome back,",welcomeSub:"A few focused minutes can change the way you type.",startTyping:"Start typing",dailyPractice:"DAILY PRACTICE",heroTitle:"Find your<br><span>typing flow.</span>",heroText:"Train your rhythm, build accuracy, and make every keystroke count.",overview:"OVERVIEW",yourProgress:"Your progress",viewAnalytics:"View analytics",bestWpm:"Best WPM",allTimeBest:"All-time personal best",averageWpm:"Average WPM",acrossTests:"Across completed tests",accuracy:"Accuracy",averageAccuracy:"Average accuracy",testsTaken:"Tests taken",testsCompleted:"Completed sessions",lastSevenDays:"LAST 7 DAYS",activity:"Activity",basedOnYourTests:"Based on your completed tests",yourJourney:"YOUR JOURNEY",recentTests:"Recent tests",nextMilestone:"Every session is a step forward.",milestoneText:"Keep practicing to unlock your next skill milestone.",exploreSkills:"Explore skills",typingSession:"TYPING SESSION",testIntro:"Choose a mode, settle into your rhythm, and let your fingers do the work.",normalizeApostrophes:"Match Uzbek apostrophe variants",timeLeft:"TIME LEFT",liveWpm:"LIVE WPM",liveAccuracy:"ACCURACY",ready:"READY",clickToFocus:"Click here and start typing",tapKeyboard:"or press any key to focus the test",restartShortcut:"restart",exitShortcut:"exit test",pause:"Pause",testTip:"Tip: accuracy first. Speed follows a steady rhythm.",sessionComplete:"SESSION COMPLETE",testResults:"Your results",newPersonalBest:"New personal best!",tryAgain:"Try again",viewStatistics:"View statistics",guidedTraining:"GUIDED TRAINING",practiceIntro:"Build one skill at a time with focused exercises.",coachIntro:"Evidence-based guidance, generated from your own practice history.",performanceData:"PERFORMANCE DATA",statsIntro:"Your real progress, one session at a time.",historicalPerformance:"HISTORICAL PERFORMANCE",wpmProgression:"WPM progression",sessionHistory:"SESSION HISTORY",allTests:"All tests",exportData:"Export data",date:"DATE",mode:"MODE",speed:"SPEED",consistency:"CONSISTENCY",noTestsYet:"No tests yet",completeFirstTest:"Complete your first typing test to see your progress here.",arenaIntro:"Race a friend on this device. Both racers use the same text and keyboard." },
    uz: { workspace:"ISH MAYDONI",account:"HISOB",home:"Bosh sahifa",typingTest:"Tez yozish testi",practice:"Mashq",aiCoach:"AI murabbiy",statistics:"Statistika",arena:"Yozish maydoni",leaderboard:"Reyting",skillUniverse:"Ko‘nikmalar olami",profile:"Profil",settings:"Sozlamalar",localProgress:"Mahalliy natijalar",localMode:"Mahalliy rejim",yourWorkspace:"SHAXSIY MASHQ MAYDONINGIZ",welcome:"Xush kelibsiz,",welcomeSub:"Bir necha daqiqalik diqqatli mashq yozish mahoratingizni oshiradi.",startTyping:"Yozishni boshlash",dailyPractice:"KUNDALIK MASHQ",heroTitle:"Yozish<br><span>maromini toping.</span>",heroText:"Ritmni mashq qiling, aniqlikni oshiring va har bir tugmani his eting.",overview:"UMUMIY",yourProgress:"Natijalaringiz",viewAnalytics:"Tahlilni ko‘rish",bestWpm:"Eng yuqori WPM",allTimeBest:"Shaxsiy rekord",averageWpm:"O‘rtacha WPM",acrossTests:"Barcha testlar bo‘yicha",accuracy:"Aniqlik",averageAccuracy:"O‘rtacha aniqlik",testsTaken:"Testlar",testsCompleted:"Yakunlangan mashg‘ulotlar",lastSevenDays:"SO‘NGGI 7 KUN",activity:"Faollik",basedOnYourTests:"Yakunlangan testlar asosida",yourJourney:"SIZNING YO‘LINGIZ",recentTests:"So‘nggi testlar",nextMilestone:"Har bir mashg‘ulot — oldinga qadam.",milestoneText:"Keyingi mahorat bosqichiga yetish uchun mashq qiling.",exploreSkills:"Ko‘nikmalarni ko‘rish",typingSession:"YOZISH MASHG‘ULOTI",testIntro:"Rejimni tanlang, ritmga kirishing va barmoqlaringizni erkin qo‘ying.",normalizeApostrophes:"O‘zbekcha tutuq belgisi variantlarini tenglashtirish",timeLeft:"QOLGAN VAQT",liveWpm:"JORIY WPM",liveAccuracy:"ANIQLIK",ready:"TAYYOR",clickToFocus:"Boshlash uchun shu yerni bosing",tapKeyboard:"yoki testga o‘tish uchun istalgan tugmani bosing",restartShortcut:"qayta boshlash",exitShortcut:"testdan chiqish",pause:"To‘xtatish",testTip:"Maslahat: avval aniqlik, so‘ng marom bilan tezlik.",sessionComplete:"MASHG‘ULOT TUGADI",testResults:"Natijalaringiz",newPersonalBest:"Yangi shaxsiy rekord!",tryAgain:"Qayta urinish",viewStatistics:"Statistikani ko‘rish",guidedTraining:"YO‘NALTIRILGAN MASHQ",practiceIntro:"Bir vaqtda bitta ko‘nikmani maqsadli mashq qiling.",coachIntro:"O‘z mashg‘ulotlaringiz tahliliga asoslangan tavsiyalar.",performanceData:"NATIJA TAHLILI",statsIntro:"Haqiqiy natijalaringiz — har bir mashg‘ulot bo‘yicha.",historicalPerformance:"NATIJALAR TARIXI",wpmProgression:"WPM o‘zgarishi",sessionHistory:"MASHG‘ULOTLAR TARIXI",allTests:"Barcha testlar",exportData:"Ma’lumotlarni yuklab olish",date:"SANA",mode:"REJIM",speed:"TEZLIK",consistency:"BARQARORLIK",noTestsYet:"Hozircha testlar yo‘q",completeFirstTest:"Natijalaringizni ko‘rish uchun ilk testni bajaring.",arenaIntro:"Bir qurilmada do‘stingiz bilan bellashing. Ikkala ishtirokchi ham bir xil matnda yozadi." },
    ru: { workspace:"РАБОЧЕЕ ПРОСТРАНСТВО",account:"АККАУНТ",home:"Главная",typingTest:"Тест печати",practice:"Практика",aiCoach:"AI-тренер",statistics:"Статистика",arena:"Арена печати",leaderboard:"Рейтинг",skillUniverse:"Карта навыков",profile:"Профиль",settings:"Настройки",localProgress:"Локальный прогресс",localMode:"Локальный режим",yourWorkspace:"ВАШЕ ПРОСТРАНСТВО ДЛЯ ПЕЧАТИ",welcome:"С возвращением,",welcomeSub:"Несколько минут сосредоточенной практики меняют всё.",startTyping:"Начать печатать",dailyPractice:"ЕЖЕДНЕВНАЯ ПРАКТИКА",heroTitle:"Найдите свой<br><span>ритм печати.</span>",heroText:"Тренируйте ритм, точность и уверенность каждого нажатия.",overview:"ОБЗОР",yourProgress:"Ваш прогресс",viewAnalytics:"Посмотреть аналитику",bestWpm:"Рекорд WPM",allTimeBest:"Личный рекорд",averageWpm:"Средний WPM",acrossTests:"По всем тестам",accuracy:"Точность",averageAccuracy:"Средняя точность",testsTaken:"Тесты",testsCompleted:"Завершённые сессии",lastSevenDays:"ПОСЛЕДНИЕ 7 ДНЕЙ",activity:"Активность",basedOnYourTests:"По завершённым тестам",yourJourney:"ВАШ ПУТЬ",recentTests:"Последние тесты",nextMilestone:"Каждая сессия — шаг вперёд.",milestoneText:"Тренируйтесь, чтобы открыть следующий навык.",exploreSkills:"Исследовать навыки",typingSession:"СЕССИЯ ПЕЧАТИ",testIntro:"Выберите режим, поймайте ритм и доверьтесь своим пальцам.",normalizeApostrophes:"Считать варианты узбекского апострофа одинаковыми",timeLeft:"ОСТАЛОСЬ",liveWpm:"ТЕКУЩИЙ WPM",liveAccuracy:"ТОЧНОСТЬ",ready:"ГОТОВ",clickToFocus:"Нажмите здесь и начните печатать",tapKeyboard:"или нажмите любую клавишу",restartShortcut:"заново",exitShortcut:"выйти из теста",pause:"Пауза",testTip:"Совет: сначала точность, затем стабильная скорость.",sessionComplete:"СЕССИЯ ЗАВЕРШЕНА",testResults:"Ваш результат",newPersonalBest:"Новый личный рекорд!",tryAgain:"Повторить",viewStatistics:"Статистика",guidedTraining:"ЦЕЛЕВАЯ ПРАКТИКА",practiceIntro:"Развивайте по одному навыку за раз.",coachIntro:"Рекомендации на основе вашей истории практики.",performanceData:"АНАЛИТИКА",statsIntro:"Ваш реальный прогресс, сессия за сессией.",historicalPerformance:"ИСТОРИЯ РЕЗУЛЬТАТОВ",wpmProgression:"Изменение WPM",sessionHistory:"ИСТОРИЯ СЕССИЙ",allTests:"Все тесты",exportData:"Экспорт данных",date:"ДАТА",mode:"РЕЖИМ",speed:"СКОРОСТЬ",consistency:"СТАБИЛЬНОСТЬ",noTestsYet:"Пока нет тестов",completeFirstTest:"Пройдите первый тест, чтобы увидеть прогресс.",arenaIntro:"Соревнуйтесь с другом на одном устройстве и клавиатуре." }
  };
  const words = {
    en: ["the","quick","brown","fox","jumps","over","quiet","fields","where","morning","light","finds","its","way","through","every","open","window","small","ideas","grow","with","patient","practice","clear","focus","steady","hands","make","good","work","feel","natural","and","each","new","day","brings","another","chance","to","begin","again","curious","minds","learn","by","asking","better","questions","strong","habits","are","built","one","careful","moment","at","a","time","gentle","rain","wakes","the","garden","while","bright","birds","sing","above","the","road","ahead","simple","words","can","carry","wonderful","meaning","when","we","give","them","space","to","breathe"],
    "uz-Latn": ["bugun","yangi","kun","bilan","birga","yaxshi","niyat","qilamiz","har","bir","qadam","bizni","maqsadga","yaqinlashtiradi","ilm","olish","uchun","sabr","va","diqqat","kerak","tabiat","go‘zalligi","inson","qalbiga","quvonch","beradi","do‘stlar","bilan","suhbat","hayotni","yanada","mazmunli","qiladi","kitob","o‘qish","tafakkurni","boyitadi","mehnat","orqali","orzular","ro‘yobga","chiqadi","oila","mehr","va","ishonch","maskanidir","bahor","kelganda","dalalar","yashil","libosga","burkanadi","yangi","g‘oyalar","kelajak","uchun","mustahkam","poydevor","yaratadi","bilim","insonni","yuksaltiradi","muloqot","qalblarni","yaqinlashtiradi"],
    "uz-Cyrl": ["бугун","янги","кун","билан","бирга","яхши","ният","қиламиз","ҳар","бир","қадам","бизни","мақсадга","яқинлаштиради","илм","олиш","учун","сабр","ва","диққат","керак","табиат","гўзаллиги","инсон","қалбига","қувонч","беради","дўстлар","билан","суҳбат","ҳаётни","янада","мазмунли","қилади","китоб","ўқиш","тафаккурни","бойитади","меҳнат","орқали","орзулар","рўёбга","чиқади","оила","меҳр","ва","ишонч","масканидир","баҳор","келганда","далалар","яшил","либосга","бурканади","янги","ғоялар","келажак","учун","мустаҳкам","пойдевор","яратади","билим","инсонни","юксалтиради"],
    ru: ["быстрый","ветер","качает","ветви","деревьев","тихий","вечер","собирает","мысли","вокруг","новой","идеи","каждый","человек","учится","в","своём","ритме","внимание","помогает","заметить","важные","детали","книга","открывает","дорогу","к","знаниям","хорошая","привычка","растёт","из","маленьких","шагов","утренний","свет","наполняет","комнату","теплом","друзья","делятся","радостью","и","поддержкой","новый","день","даёт","возможность","начать","сначала","точные","слова","находят","своё","место","спокойная","работа","приносит","уверенность"]
  };
  const advanced = {
    en: ["meticulous","conscientious","idiosyncratic","quintessential","acquiescence","juxtaposition","epistemology","perseverance","bureaucracy","miscellaneous","rhythm","mnemonic","entrepreneur","accommodation","unprecedented","susceptible","phenomenon","conscientiousness","infrastructure","interdisciplinary"],
    "uz-Latn": ["mas’uliyat","muvaffaqiyat","tashabbuskorlik","mustaqillik","muvozanat","xushmuomalalik","dunyoqarash","qadriyat","tafakkur","mehnatsevarlik","g‘ayrat","e’tibor","ma’rifat","muassasa","hamjihatlik"],
    "uz-Cyrl": ["масъулият","муваффақият","ташаббускорлик","мустақиллик","мувозанат","хушмуомалалик","дунёқараш","қадрият","тафаккур","меҳнатсеварлик","ғайрат","эътибор","маърифат","муассаса","ҳамжиҳатлик"],
    ru: ["достопримечательность","преобразование","взаимодействие","самостоятельность","ответственность","совершенствование","достопочтенный","путешественник","предпринимательство","предосторожность","многообразие","воображение"]
  };
  const modeNames = { time:"Time mode", words:"Word count", quote:"Quote mode", zen:"Zen mode", custom:"Custom text", punctuation:"Punctuation", numbers:"Numbers", random:"Random words", advanced:"Advanced vocabulary", accuracy:"Accuracy focus" };
  const translatedModes = {
    uz: {time:"Vaqt bo‘yicha",words:"So‘zlar soni",quote:"Iqtibos",zen:"Erkin yozish",custom:"Maxsus matn",punctuation:"Tinish belgilari",numbers:"Sonlar",random:"Tasodifiy so‘zlar",advanced:"Murakkab lug‘at",accuracy:"Aniqlik mashqi"},
    ru: {time:"На время",words:"Количество слов",quote:"Цитаты",zen:"Свободный режим",custom:"Свой текст",punctuation:"Пунктуация",numbers:"Числа",random:"Случайные слова",advanced:"Сложная лексика",accuracy:"Точность"}
  };
  const quotes = {
    en: ["Small steps taken with care can carry us farther than hurried plans.","A quiet mind can hear the next good idea.","Patience gives a little progress room to grow.","Clear goals make difficult work feel possible."],
    "uz-Latn": ["Bilim olishdan to‘xtagan inson, o‘sishdan ham to‘xtaydi.","Yaxshi niyat va tinimsiz mehnat har qanday yo‘lni yoritadi.","Bugungi kichik qadam ertangi katta natijaning boshlanishidir."],
    "uz-Cyrl": ["Билим олишдан тўхтаган инсон, ўсишдан ҳам тўхтайди.","Яхши ният ва тинимсиз меҳнат ҳар қандай йўлни ёритади.","Бугунги кичик қадам эртанги катта натижанинг бошланишидир."],
    ru: ["Терпение и труд помогают увидеть результат даже в маленьких шагах.","Путешествие в тысячу миль начинается с первого шага. — Лао-цзы","Знание открывает двери, о существовании которых мы не подозревали."]
  };
  const el = (id) => document.getElementById(id);
  const settings = { ...DEFAULT_SETTINGS, ...readJson(SETTINGS_KEY, {}) };
  let state = { name:"Guest typist", createdAt:new Date().toISOString(), tests:[], ...readJson(STORE_KEY,{}) };
  state.tests = Array.isArray(state.tests) ? state.tests : [];
  let currentView = "home", duration = 15, mode = "time", promptText = "", inputValue = "";
  let phase = "ready", startedAt = 0, pausedAt = 0, pauseDuration = 0, timerId = 0, countdownId = 0, countdownValue = 0, arenaPrompt = null;
  let lastInputAt = 0, reactionIntervals = [], speedSamples = [], arenaRun = 0, arenaResults = [];
  let supabaseClient = null, authUser = null, toastTimer = 0;

  function readJson(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (error) { console.error(`Unable to read ${key} from local storage.`, error); return fallback; }
  }
  function persistState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch (error) { console.error("Unable to save TYPEMASTER progress.", error); toast("Could not save your progress. Check available browser storage."); }
  }
  function persistSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
    catch (error) { console.error("Unable to save TYPEMASTER preferences.", error); toast("Could not save your preferences."); }
  }
  function escapeHtml(text) { return String(text).replace(/[&<>"']/g, (char) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char])); }
  function toast(message) {
    const box = el("toast");
    box.textContent = message;
    box.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("show"), 2800);
  }
  function t(key) { return dict[settings.language]?.[key] || dict.en[key] || key; }
  function applyLanguage() {
    document.documentElement.lang = settings.language === "uz" ? "uz" : settings.language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = t(node.dataset.i18n);
      if (value.includes("<br>") || value.includes("<span>")) node.innerHTML = value;
      else node.textContent = value;
    });
    document.querySelectorAll("#mode-select option").forEach((option) => { option.textContent = translatedModes[settings.language]?.[option.value] || modeNames[option.value]; });
    document.querySelectorAll(".nav-link").forEach((button) => { if (button.dataset.view === currentView) el("current-page-label").textContent = button.querySelector("[data-i18n]")?.textContent || "Home"; });
    renderAll();
  }
  function applyTheme() {
    document.body.dataset.theme = settings.theme;
    el("theme-select").value = settings.theme;
    el("theme-toggle").textContent = settings.theme === "dark" ? "☼" : "☾";
    el("interface-language").value = settings.language;
    el("default-typing-language").value = settings.typingLanguage;
    el("typing-language").value = settings.typingLanguage;
    el("settings-normalization").checked = settings.normalizeApostrophes;
    el("apostrophe-normalization").checked = settings.normalizeApostrophes;
  }
  function navigate(view) {
    const target = document.getElementById(`view-${view}`);
    if (!target) return;
    if (phase !== "ready" && (view === "test" || currentView === "test")) resetTest(false);
    if (currentView === "test" && view !== "test" && arenaRun) { arenaRun = 0; arenaPrompt = null; arenaResults = []; }
    currentView = view;
    document.querySelectorAll(".view").forEach((section) => section.classList.toggle("active", section === target));
    document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
    const activeNav = document.querySelector(`.nav-link[data-view="${view}"] [data-i18n]`);
    el("current-page-label").textContent = activeNav?.textContent || ({test:t("typingTest"),home:t("home")})[view] || view;
    el("sidebar").classList.remove("open");
    if (view === "test") {
      renderPrompt();
      renderModeOptions();
      focusTyping();
    }
    if (view === "arena") renderArena();
    window.scrollTo({ top:0, behavior:"smooth" });
  }
  function normalizeChar(char) {
    let value = char.normalize("NFC");
    if (settings.normalizeApostrophes && settings.typingLanguage.startsWith("uz")) value = value.replace(/[\u2018\u2019\u02BB\u02BC\u0060]/g, "'");
    return value;
  }
  function sameChar(a,b) { return normalizeChar(a) === normalizeChar(b); }
  function currentWords() { return words[settings.typingLanguage] || words.en; }
  function choose(list) { return list[Math.floor(Math.random() * list.length)]; }
  function createPrompt() {
    if (mode === "custom" && el("custom-text").value.trim()) return el("custom-text").value.trim().replace(/\s+/g," ");
    const lang = settings.typingLanguage, list = currentWords();
    if (mode === "quote") return choose(quotes[lang] || quotes.en);
    if (mode === "advanced") {
      const vocabulary = advanced[lang] || advanced.en;
      return Array.from({length: mode === "time" ? 65 : 28}, () => choose(vocabulary)).join(" ");
    }
    if (mode === "numbers") return Array.from({length: 120}, () => String(Math.floor(Math.random()*90000)+10000)).join(" ");
    if (mode === "punctuation") return Array.from({length: 85}, (_,i) => `${choose(list)}${i%3===0?",":i%3===1?".":"!"}`).join(" ");
    if (mode === "random") return Array.from({length: 120}, () => choose(list)).join(" ");
    if (mode === "words") return Array.from({length:25}, () => choose(list)).join(" ");
    const targetWords = mode === "zen" ? 180 : Math.max(100, Math.ceil(duration * 4));
    if (mode === "accuracy") return Array.from({length:targetWords}, () => choose(list)).join(" ");
    return Array.from({length:targetWords}, () => choose(list)).join(" ");
  }
  function renderPrompt() {
    clearInterval(timerId); timerId=0;
    clearInterval(countdownId); countdownId=0;
    phase="ready"; startedAt=0; pausedAt=0; pauseDuration=0;
    speedSamples=[]; reactionIntervals=[]; lastInputAt=0;
    promptText = arenaRun === 2 && arenaPrompt ? arenaPrompt : createPrompt();
    if (arenaRun === 1 && !arenaPrompt) arenaPrompt = promptText;
    inputValue = "";
    el("typing-input").value = "";
    el("typing-input").disabled = false;
    el("typing-input").lang = settings.typingLanguage;
    el("typing-text").innerHTML = "";
    for (const [index,char] of Array.from(promptText).entries()) {
      const span = document.createElement("span");
      span.className = "char";
      if (index === 0) span.classList.add("current");
      if (index === 0 || promptText[index - 1] === " ") span.classList.add("word-start");
      span.textContent = char;
      el("typing-text").appendChild(span);
    }
    el("typing-overlay").classList.remove("hidden");
    el("timer-display").textContent = mode === "zen" ? "∞" : String(duration);
    el("live-wpm").textContent = "0";
    el("live-accuracy").innerHTML = "100<span>%</span>";
    el("pause-test").disabled = true;
    el("pause-test").innerHTML = `Ⅱ <span>${t("pause")}</span>`;
    el("test-state").className = "test-state";
    el("test-state").querySelector("span").textContent = t("ready");
    el("test-language-note").textContent = ({en:"English", "uz-Latn":"O‘zbekcha · Lotin", "uz-Cyrl":"Ўзбекча · Кирилл", ru:"Русский"})[settings.typingLanguage] + " · case-sensitive";
    el("mode-description").textContent = mode === "time" ? `${duration}s · ${t("testIntro").split(".")[0]}.` : mode === "words" ? "25 words · finish the passage to complete." : mode === "zen" ? "No timer · press Finish when you're ready." : mode === "custom" ? "Practice with text you choose." : ({quote:"Original quotes in your selected language.",punctuation:"Practice punctuation and capitalization.",numbers:"Build accuracy with number sequences.",random:"A fresh selection of common words.",advanced:"Longer and less common vocabulary.",accuracy:"Take your time; focus on clean keystrokes."})[mode] || "";
    el("custom-text-wrap").classList.toggle("hidden", mode !== "custom");
    if (mode === "zen") el("pause-test").innerHTML = `✓ <span>Finish</span>`;
    el("result-panel").classList.add("hidden");
  }
  function renderModeOptions() {
    const select = el("mode-select");
    select.value = mode;
    const customText = el("custom-text").value;
    if (mode === "custom" && !customText.trim()) {
      el("custom-text").placeholder = settings.typingLanguage.startsWith("uz") ? "Mashq qilmoqchi bo‘lgan matningizni kiriting..." : "Type or paste your own practice text...";
    }
  }
  function focusTyping() {
    if (phase === "running" || phase === "paused" || phase === "countdown") { el("typing-input").focus(); return; }
    if (mode === "custom" && !el("custom-text").value.trim()) { el("custom-text").focus(); toast("Add your practice text first."); return; }
    el("typing-overlay").classList.add("hidden");
    el("countdown").classList.add("hidden");
    el("typing-input").focus({preventScroll:true});
    el("typing-area").classList.add("focused");
  }
  function beginTimer() {
    startedAt = performance.now();
    lastInputAt = startedAt;
    pauseDuration = 0;
    speedSamples = [];
    reactionIntervals = [];
    phase = "running";
    el("pause-test").disabled = false;
    el("test-state").className = "test-state running";
    el("test-state").querySelector("span").textContent = "RUNNING";
    el("typing-overlay").classList.add("hidden");
    timerId = setInterval(updateLive, 100);
    updateLive();
  }
  function currentMetrics() {
    const chars = Array.from(inputValue), target = Array.from(promptText);
    let correct = 0, incorrect = 0, extra = 0;
    chars.forEach((char,index) => { if (index >= target.length) extra++; else if (sameChar(char,target[index])) correct++; else incorrect++; });
    const count = correct + incorrect + extra;
    const accuracy = count ? 100*correct/count : 100;
    const elapsedMs = Math.max(1000, (phase === "paused" ? pausedAt : performance.now()) - startedAt - pauseDuration);
    const elapsedMinutes = elapsedMs / 60000;
    const wpm = Math.round((correct / 5) / elapsedMinutes);
    const rawWpm = Math.round((count / 5) / elapsedMinutes);
    const targetIncomplete = ["words","quote","custom"].includes(mode) ? Math.max(0,target.length-chars.length) : 0;
    const errors = incorrect + extra + targetIncomplete;
    const finalAccuracy = (correct + errors) ? 100*correct/(correct+errors) : 100;
    const elapsedSeconds = Math.max(0.001, elapsedMs/1000);
    const consistency = speedSamples.length > 1 ? Math.max(0,100 - (standardDeviation(speedSamples)/Math.max(1,mean(speedSamples)))*100) : 0;
    return {correct,incorrect,extra,missed:targetIncomplete,errors,accuracy:finalAccuracy,typedAccuracy:accuracy,wpm,rawWpm,elapsedMs,elapsedSeconds,consistency,reaction:reactionIntervals.length ? mean(reactionIntervals) : 0};
  }
  function standardDeviation(values) { const avg=mean(values); return Math.sqrt(mean(values.map((value)=>((value-avg)**2)))); }
  function mean(values) { return values.length ? values.reduce((sum,value)=>sum+value,0)/values.length : 0; }
  function updateLive() {
    if (phase !== "running") return;
    const metrics = currentMetrics();
    const remaining = Math.max(0,duration - metrics.elapsedSeconds);
    el("timer-display").textContent = mode === "zen" ? "∞" : String(Math.ceil(remaining));
    el("live-wpm").textContent = String(metrics.wpm);
    el("live-accuracy").innerHTML = `${Math.round(metrics.typedAccuracy)}<span>%</span>`;
    speedSamples.push(metrics.wpm);
    if (mode !== "zen" && remaining <= 0) finishTest();
  }
  function onTypingInput() {
    if (phase === "ready") beginTimer();
    if (phase === "countdown") { el("typing-input").value = inputValue; return; }
    if (phase !== "running") { el("typing-input").value = inputValue; return; }
    const newValue = el("typing-input").value;
    const oldChars = Array.from(inputValue), newChars = Array.from(newValue);
    const now = performance.now();
    if (newChars.length > oldChars.length) {
      if (oldChars.length) reactionIntervals.push(now-lastInputAt);
      lastInputAt = now;
    }
    inputValue = newValue;
    paintTyping();
    updateLive();
    if (mode !== "time" && mode !== "zen" && Array.from(inputValue).length >= Array.from(promptText).length) finishTest();
  }
  function paintTyping() {
    const text=el("typing-text"), target=Array.from(promptText), chars=Array.from(inputValue);
    text.querySelector(".typing-cursor")?.remove();
    while(text.children.length>Math.max(target.length,chars.length))text.lastElementChild.remove();
    for(let i=text.children.length;i<target.length;i++){
      const span=document.createElement("span");
      span.className="char";
      if(i===0||promptText[i-1]===" ")span.classList.add("word-start");
      span.textContent=target[i];
      text.appendChild(span);
    }
    for(let i=target.length;i<chars.length;i++){
      if(text.children.length>i)continue;
      const span=document.createElement("span");
      span.className="char";
      span.textContent=chars[i];
      text.appendChild(span);
    }
    const spans=text.children;
    for(let index=0;index<spans.length;index++){
      spans[index].classList.remove("correct","incorrect","current");
      if(index<chars.length)spans[index].classList.add(index<target.length&&sameChar(chars[index],target[index])?"correct":"incorrect");
      else if(index===chars.length)spans[index].classList.add("current");
    }
    let cursor=text.querySelector(".typing-cursor");
    if(chars.length>=spans.length){
      if(!cursor){cursor=document.createElement("span");cursor.className="typing-cursor";cursor.setAttribute("aria-hidden","true");}
      text.appendChild(cursor);
    }else if(cursor)cursor.remove();
    const current=el("typing-text").querySelector(".current, .typing-cursor");
    if (current) {
      const parent=el("typing-area");
      const parentRect=parent.getBoundingClientRect(), rect=current.getBoundingClientRect();
      if (rect.bottom > parentRect.bottom-22) parent.scrollTop+=rect.bottom-parentRect.bottom+22;
      else if (rect.top < parentRect.top+12) parent.scrollTop-=parentRect.top+12-rect.top;
    }
  }
  function finishTest() {
    if (phase !== "running" && phase !== "paused") return;
    clearInterval(timerId); timerId=0;
    if (phase === "paused") { pauseDuration += performance.now()-pausedAt; phase = "running"; }
    const metrics=currentMetrics();
    phase="complete";
    el("typing-input").disabled=true;
    el("pause-test").disabled=true;
    el("test-state").className="test-state";
    el("test-state").querySelector("span").textContent="COMPLETE";
    const record={id:createId(),date:new Date().toISOString(),mode,language:settings.typingLanguage,duration:Math.max(1,Math.round(metrics.elapsedSeconds)),wpm:metrics.wpm,rawWpm:metrics.rawWpm,accuracy:metrics.accuracy,correct:metrics.correct,incorrect:metrics.incorrect,extra:metrics.extra,missed:metrics.missed,errors:metrics.errors,consistency:metrics.consistency,reaction:metrics.reaction,words:Math.floor(inputValue.trim().split(/\s+/).filter(Boolean).length),samples:summarizeSamples(speedSamples)};
    const previousBest=Math.max(0,...state.tests.map((test)=>Number(test.wpm)||0));
    state.tests.unshift(record);
    persistState();
    renderAll();
    showResults(record,record.wpm>previousBest);
    if (authUser) syncRecord(record).catch((error)=>{ console.error("Unable to sync completed test.",error); toast("Saved locally; cloud sync failed. Check your connection."); });
    if (arenaRun) {
      arenaResults.push(record.wpm);
      const scoreId=arenaRun===1?"arena-score-one":"arena-score-two";
      el(scoreId).textContent=`${record.wpm} WPM · ${Math.round(record.accuracy)}%`;
      if (arenaRun===1) { arenaRun=2; toast("Racer one finished. Pass the keyboard to racer two."); resetTest(false); duration=30; mode="time"; renderPrompt(); navigate("test"); }
      else { arenaRun=0; arenaPrompt=null; const winner=arenaResults[0]===arenaResults[1]?"It’s a tie!":`Racer ${arenaResults[0]>arenaResults[1]?"one":"two"} wins.`; el("arena-note").textContent=`${winner} ${arenaResults[0]} vs ${arenaResults[1]} WPM`; renderArena(); toast("Local race complete."); }
    }
  }
  function summarizeSamples(samples) { const stride=Math.max(1,Math.floor(samples.length/30)); return samples.filter((_,index)=>index%stride===0).slice(-30); }
  function createId() {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    const bytes=crypto.getRandomValues(new Uint8Array(16));
    bytes[6]=(bytes[6]&0x0f)|0x40;bytes[8]=(bytes[8]&0x3f)|0x80;
    const hex=Array.from(bytes,(byte)=>byte.toString(16).padStart(2,"0")).join("");
    return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
  }
  function showResults(record,isBest) {
    el("result-wpm").textContent=record.wpm;
    el("result-accuracy").textContent=`${Math.round(record.accuracy)}%`;
    el("new-record").classList.toggle("hidden",!isBest);
    const metrics=[["Raw WPM",record.rawWpm],["Correct chars",record.correct],["Incorrect chars",record.incorrect],["Extra chars",record.extra],["Missed chars",record.missed],["Error rate",`${Math.round(record.errors/Math.max(1,record.correct+record.errors)*100)}%`],["Consistency",`${Math.round(record.consistency)}%`],["Avg. reaction",record.reaction?`${Math.round(record.reaction)} ms`:"—"],["Duration",`${record.duration}s`]];
    el("result-metrics").innerHTML=metrics.map(([label,value])=>`<div class="metric-item"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>`).join("");
    el("result-chart").innerHTML=makeLineChart([record],true);
    el("result-panel").classList.remove("hidden");
    el("result-panel").scrollIntoView({behavior:"smooth",block:"nearest"});
  }
  function resetTest(showOverlay=true) {
    clearInterval(timerId); timerId=0; clearInterval(countdownId); countdownId=0;
    phase="ready"; startedAt=0; pausedAt=0; pauseDuration=0; speedSamples=[]; reactionIntervals=[]; lastInputAt=0;
    el("typing-input").disabled=false;
    if (showOverlay) renderPrompt();
    if (currentView==="test"&&showOverlay) focusTyping();
  }
  function togglePause() {
    if (mode === "zen" && phase === "running") { finishTest(); return; }
    if (phase === "running") { phase="paused"; pausedAt=performance.now(); clearInterval(timerId); timerId=0; el("pause-test").innerHTML=`▶ <span>Resume</span>`; el("test-state").className="test-state paused"; el("test-state").querySelector("span").textContent="PAUSED"; }
    else if (phase === "paused") { pauseDuration+=performance.now()-pausedAt; phase="running"; timerId=setInterval(updateLive,100); el("pause-test").innerHTML=`Ⅱ <span>${t("pause")}</span>`; el("test-state").className="test-state running"; el("test-state").querySelector("span").textContent="RUNNING"; el("typing-input").focus({preventScroll:true}); updateLive(); }
  }
  function makeLineChart(records,compact=false) {
    const values=records.map((test)=>Number(test.wpm)||0), width=compact?700:860, height=compact?90:180, left=compact?4:35, right=width-5, top=8, bottom=height-(compact?8:23);
    if (!values.length) return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="No typing test data yet"><text x="${width/2}" y="${height/2}" text-anchor="middle" class="chart-axis">Complete a test to see your WPM chart</text></svg>`;
    const max=Math.max(10,...values), min=Math.min(0,...values), spread=Math.max(1,max-min);
    const points=values.map((value,index)=>({x:left+(values.length===1?(right-left)/2:index*(right-left)/(values.length-1)),y:bottom-((value-min)/spread)*(bottom-top)}));
    const line=points.map((point,index)=>`${index?"L":"M"}${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(" ");
    const grid=compact?"":Array.from({length:4},(_,index)=>{const y=top+index*(bottom-top)/3;return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" class="chart-gridline"/><text x="0" y="${y+3}" class="chart-axis">${Math.round(max-index*max/3)}</text>`;}).join("");
    const gradient=`<defs><linearGradient id="chart-gradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".2"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>`;
    const area=`${line} L${points[points.length-1].x},${bottom} L${points[0].x},${bottom} Z`;
    const dots=points.map((point,index)=>`<circle class="chart-point" cx="${point.x}" cy="${point.y}" r="${compact?2.5:3.5}"><title>${escapeHtml(new Date(records[index].date).toLocaleString())}: ${values[index]} WPM</title></circle>`).join("");
    const labels=compact?"":points.map((point,index)=>index%Math.max(1,Math.ceil(points.length/7))===0||index===points.length-1?`<text x="${point.x}" y="${height-4}" text-anchor="middle" class="chart-axis">${escapeHtml(new Date(records[index].date).toLocaleDateString(undefined,{month:"short",day:"numeric"}))}</text>`:"").join("");
    return `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="WPM progression chart">${gradient}${grid}<path class="chart-area" d="${area}"/><path class="chart-line" d="${line}"/>${dots}${labels}</svg>`;
  }
  function renderActivityChart() {
    const cutoff=Date.now()-6*86400000;
    const last=state.tests.filter((test)=>new Date(test.date).getTime()>=cutoff).slice().reverse();
    el("home-chart").innerHTML=makeLineChart(last);
    el("activity-total").textContent=`${last.length} ${last.length===1?"session":"sessions"}`;
  }
  function sparkline(values,colorClass="") {
    if (!values.length) return "";
    const max=Math.max(...values,1), points=values.map((v,i)=>`${i? "L":"M"}${(i*100/Math.max(1,values.length-1)).toFixed(1)},${22-(v/max*18).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 100 24" preserveAspectRatio="none"><path d="${points}"/></svg>`;
  }
  function renderDashboard() {
    const tests=state.tests, best=Math.max(0,...tests.map((test)=>Number(test.wpm)||0)), average=tests.length?mean(tests.map((test)=>Number(test.wpm)||0)):0, accuracy=tests.length?mean(tests.map((test)=>Number(test.accuracy)||0)):0, totalWords=tests.reduce((sum,test)=>sum+(Number(test.words)||0),0);
    const set=(id,value)=>{const node=el(id);if(node)node.textContent=value;};
    set("home-best",tests.length?String(best):"—"); set("home-avg",tests.length?String(Math.round(average)):"—"); set("home-accuracy",tests.length?`${Math.round(accuracy)}%`:"—"); set("home-tests",String(tests.length)); set("words-total",`${totalWords.toLocaleString()} words typed`);
    el("accuracy-meter").style.width=`${accuracy}%`; set("accuracy-meter-label",`${Math.round(accuracy)}%`);
    const todayStart=new Date();todayStart.setHours(0,0,0,0);
    renderPeriod("today",tests.filter((test)=>new Date(test.date)>=todayStart));
    renderPeriod("week",tests.filter((test)=>Date.now()-new Date(test.date).getTime()<=7*86400000));
    renderPeriod("month",tests.filter((test)=>Date.now()-new Date(test.date).getTime()<=30*86400000));
    const recent=tests.slice(0,4);
    el("recent-tests").innerHTML=recent.length?recent.map((test)=>`<div class="recent-item"><span class="recent-glyph">${modeGlyph(test.mode)}</span><div><strong>${escapeHtml(modeNames[test.mode]||test.mode)}</strong><small>${escapeHtml(formatDate(test.date))} · ${Math.round(test.accuracy)}%</small></div><span class="recent-result">${Math.round(test.wpm)} <small>WPM</small></span></div>`).join(""):`<div class="recent-empty">Your completed sessions will appear here.</div>`;
    renderActivityChart();
    const lastValues=tests.slice(0,7).map((test)=>Number(test.wpm)||0).reverse();
    el("spark-best").innerHTML=sparkline(lastValues);el("spark-avg").innerHTML=sparkline(lastValues);
  }
  function renderPeriod(prefix,tests) {
    const average=tests.length?Math.round(mean(tests.map((test)=>Number(test.wpm)||0))):"—";
    const practiceSeconds=tests.reduce((sum,test)=>sum+(Number(test.duration)||0),0);
    el(`period-${prefix}-tests`).textContent=`${tests.length} ${tests.length===1?"session":"sessions"}`;
    el(`period-${prefix}-detail`).textContent=`${average} WPM · ${formatPracticeTime(practiceSeconds)} practice`;
  }
  function formatPracticeTime(seconds) {
    const totalMinutes=Math.floor(seconds/60);
    if(totalMinutes<1)return seconds>0?"<1m":"0m";
    const hours=Math.floor(totalMinutes/60),minutes=totalMinutes%60;
    return hours?`${hours}h ${minutes}m`:`${totalMinutes}m`;
  }
  function renderStatistics() {
    const tests=state.tests, best=Math.max(0,...tests.map((test)=>Number(test.wpm)||0)), average=tests.length?Math.round(mean(tests.map((test)=>Number(test.wpm)||0))):0, accuracy=tests.length?Math.round(mean(tests.map((test)=>Number(test.accuracy)||0))):0;
    el("analytics-best").textContent=tests.length?String(best):"—"; el("analytics-avg").textContent=tests.length?String(average):"—"; el("analytics-accuracy").textContent=tests.length?`${accuracy}%`:"—"; el("analytics-tests").textContent=String(tests.length);
    el("analytics-chart").innerHTML=makeLineChart(tests.slice(0,50).reverse());
    el("history-rows").innerHTML=tests.map((test)=>`<tr><td>${escapeHtml(formatDate(test.date,true))}</td><td>${escapeHtml(modeNames[test.mode]||test.mode)}</td><td class="mono">${Math.round(test.wpm)} WPM</td><td class="mono">${Math.round(test.accuracy)}%</td><td class="mono">${Math.round(test.consistency||0)}%</td></tr>`).join("");
    el("empty-history").classList.toggle("hidden",tests.length>0);
  }
  function modeGlyph(value) { return ({time:"⌁",words:"≡",quote:"❝",zen:"◌",custom:"✎",punctuation:"?!",numbers:"#",random:"✳",advanced:"✦",accuracy:"◎"})[value]||"⌨"; }
  function formatDate(date,includeTime=false) { return new Date(date).toLocaleString(undefined,includeTime?{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}:{month:"short",day:"numeric"}); }
  function getXp() { return state.tests.reduce((sum,test)=>sum+(Number(test.correct)||0),0); }
  function renderUniverse() {
    const xp=getXp(), level=Math.floor(Math.sqrt(xp/150))+1, progress=Math.min(100,(xp-(level-1)**2*150)/Math.max(1,(level**2-(level-1)**2)*150)*100);
    const rank=level>=10?"Virtuoso":level>=6?"Flow master":level>=3?"Rhythm builder":"Newcomer";
    el("universe-level").textContent=String(level);el("universe-rank").textContent=rank;el("universe-xp").textContent=xp.toLocaleString();el("level-progress").style.width=`${progress}%`;el("level-progress-copy").textContent=`${Math.round(progress)}% to level ${level+1}`;
    el("sidebar-level").textContent=`Level ${level}`;el("sidebar-streak").textContent=state.tests.length?`${state.tests.length} ${state.tests.length===1?"session":"sessions"} completed`:"Your journey starts here";
    const achievements=[
      ["First keystrokes","Complete your first typing test",state.tests.length>=1,"⌨"],
      ["Finding your rhythm","Complete 5 typing tests",state.tests.length>=5,"⌁"],
      ["Dedicated practice","Complete 25 typing tests",state.tests.length>=25,"✳"],
      ["Careful typist","Reach 95% accuracy in a test",state.tests.some((test)=>test.accuracy>=95),"◎"],
      ["Speed spark","Reach 40 WPM in a test",state.tests.some((test)=>test.wpm>=40),"↗"],
      ["Word explorer","Type 1,000 words in total",state.tests.reduce((sum,test)=>sum+(test.words||0),0)>=1000,"◉"]
    ];
    el("achievement-grid").innerHTML=achievements.map(([name,description,earned,icon])=>`<article class="achievement-card ${earned?"earned":""}"><span class="achievement-icon">${icon}</span><div><strong>${name}</strong><small>${description}</small></div><span>${earned?"EARNED":"LOCKED"}</span></article>`).join("");
  }
  function renderProfile() {
    const tests=state.tests,best=Math.max(0,...tests.map((test)=>Number(test.wpm)||0)),wordsTyped=tests.reduce((sum,test)=>sum+(Number(test.words)||0),0),name=state.name||"Guest typist",first=Array.from(name)[0]?.toUpperCase()||"T";
    el("welcome-name").textContent=name;el("sidebar-name").textContent=name;el("profile-name-display").textContent=name;el("profile-name").value=name;el("sidebar-avatar").textContent=first;el("top-avatar").textContent=first;el("profile-avatar").textContent=first;el("profile-best").textContent=tests.length?String(best):"—";el("profile-total-tests").textContent=String(tests.length);el("profile-total-words").textContent=wordsTyped.toLocaleString();el("profile-joined").textContent=`Practicing since ${new Date(state.createdAt||Date.now()).toLocaleDateString(undefined,{month:"long",year:"numeric"})}.`;
  }
  function renderCoach() {
    const recent=state.tests.slice(0,8);
    if(!recent.length){el("coach-headline").textContent="Your first insight is one test away.";el("coach-copy").textContent="Complete a typing session and your coach will look for patterns in your speed, accuracy, and consistency.";el("coach-recommendations").innerHTML="";return;}
    const avgAcc=mean(recent.map((test)=>test.accuracy)), avgWpm=mean(recent.map((test)=>test.wpm)), first=recent[recent.length-1], delta=recent.length>1?recent[0].wpm-first.wpm:0;
    el("coach-headline").textContent=avgAcc<90?"Slow down to build a cleaner rhythm.":delta>0?`Your speed is up ${Math.round(delta)} WPM from your first session.`:"Your practice is building a steady baseline.";
    el("coach-copy").textContent=`Across your last ${recent.length} ${recent.length===1?"session":"sessions"}, your average was ${Math.round(avgWpm)} WPM at ${Math.round(avgAcc)}% accuracy. These insights use only your saved results.`;
    const tips=[];
    if(avgAcc<95)tips.push("<strong>Focus:</strong> aim for 95% accuracy before pushing your pace.");
    else tips.push("<strong>Keep it steady:</strong> maintain your accuracy while gradually increasing duration.");
    if(recent.length<5)tips.push("<strong>Build a baseline:</strong> complete a few more tests to reveal reliable trends.");
    else if(mean(recent.map((test)=>test.consistency||0))<75)tips.push("<strong>Try a rhythm drill:</strong> use Practice for short, even bursts.");
    el("coach-recommendations").innerHTML=tips.map((tip)=>`<div class="recommendation">${tip}</div>`).join("");
  }
  function renderPractice() {
    const cards=[
      ["⌁","Steady rhythm","Train even keystrokes with a 30-second time test.","time",30],
      ["◎","Accuracy focus","Practice clean input without a speed target.","accuracy",30],
      ["✦","Advanced vocabulary","Get familiar with longer and less common words.","advanced",30],
      ["?!","Punctuation flow","Build confidence around punctuation and capitalization.","punctuation",30],
      ["#","Number sequences","Practice typing numbers accurately.","numbers",30],
      ["❝","Read & type","Type a short original quote at your own pace.","quote",60]
    ];
    el("practice-grid").innerHTML=cards.map(([icon,title,description,chosenMode,chosenDuration])=>`<article class="panel practice-card"><div class="practice-icon">${icon}</div><h3>${title}</h3><p>${description}</p><button class="subtle-link practice-launch" data-mode="${chosenMode}" data-duration="${chosenDuration}">Start exercise <b>→</b></button></article>`).join("");
  }
  function renderAll() { renderDashboard();renderStatistics();renderProfile();renderUniverse();renderCoach();renderPractice(); }
  function exportData() {
    const file={product:"TYPEMASTER",version:1,exportedAt:new Date().toISOString(),profile:{name:state.name,createdAt:state.createdAt},settings,tests:state.tests};
    const blob=new Blob([JSON.stringify(file,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download=`typemaster-progress-${new Date().toISOString().slice(0,10)}.json`;link.click();URL.revokeObjectURL(url);toast("Your progress export has been downloaded.");
  }
  function renderArena() {
    if (!el("arena-note").textContent) el("arena-note").textContent="Each racer’s result is also saved to local practice history.";
  }
  async function getSupabase() {
    const config=window.TYPEMASTER_SUPABASE;
    if(!config?.url||!config?.anonKey)throw new Error("Supabase is not configured. Add your project URL and public anon key to supabase-config.js.");
    if(!supabaseClient){
      const module=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      supabaseClient=module.createClient(config.url,config.anonKey);
    }
    return supabaseClient;
  }
  function setAuthFeedback(message,isError=false) { const node=el("auth-feedback");node.textContent=message;node.style.color=isError?"var(--red)":"var(--accent)"; }
  function setAuthStatus(message,configured=false) { const node=el("auth-status");node.classList.toggle("configured",configured);node.querySelector("span").textContent=message; }
  async function handleAuth(action) {
    const email=el("auth-email").value.trim(),password=el("auth-password").value;
    setAuthFeedback("");
    try {
      const client=await getSupabase();
      let result;
      if(action==="login")result=await client.auth.signInWithPassword({email,password});
      else if(action==="signup")result=await client.auth.signUp({email,password});
      else if(action==="reset"){if(!email)throw new Error("Enter your email address first.");result=await client.auth.resetPasswordForEmail(email,{redirectTo:window.location.href});}
      if(result?.error)throw result.error;
      if(action==="reset"){setAuthFeedback("If that email belongs to an account, a reset link has been sent.");return;}
      authUser=result?.data?.session?.user||(action==="login"?result?.data?.user:null);
      if(action==="signup"&&!result?.data?.session)setAuthFeedback("Check your email to confirm your new account.");
      else if(authUser){setAuthStatus(`Signed in as ${authUser.email}`,true);el("auth-logout").classList.remove("hidden");setAuthFeedback("Signed in. Your new sessions will sync to your Supabase account.");await syncExistingTests();await loadCloudProfile();renderAll();}
      else setAuthFeedback("Account request submitted. Check your email to continue.");
    } catch(error) { console.error(`Supabase ${action} failed.`,error);setAuthFeedback(error.message||"Unable to complete account request.",true); }
  }
  async function loadCloudProfile() {
    if(!supabaseClient||!authUser)return;
    const {data,error}=await supabaseClient.from("typemaster_profiles").select("display_name").eq("id",authUser.id).maybeSingle();
    if(error)throw error;
    if(data?.display_name){state.name=data.display_name;persistState();renderProfile();}
  }
  async function syncExistingTests() {
    if(!supabaseClient||!authUser)return;
    const local=state.tests.map((record)=>toCloudRecord(record,authUser.id));
    if(local.length){const {error}=await supabaseClient.from("typemaster_tests").upsert(local);if(error)throw error;}
    const {data,error}=await supabaseClient.from("typemaster_tests").select("id,created_at,mode,language,duration_seconds,wpm,raw_wpm,accuracy,correct_chars,incorrect_chars,extra_chars,missed_chars,consistency,reaction_ms,words_typed").eq("user_id",authUser.id).order("created_at",{ascending:false}).limit(500);
    if(error)throw error;
    const merged=new Map(state.tests.map((record)=>[record.id,record]));
    for(const row of data||[])if(!merged.has(row.id))merged.set(row.id,{id:row.id,date:row.created_at,mode:row.mode,language:row.language,duration:row.duration_seconds,wpm:row.wpm,rawWpm:row.raw_wpm,accuracy:Number(row.accuracy),correct:row.correct_chars,incorrect:row.incorrect_chars,extra:row.extra_chars,missed:row.missed_chars,consistency:Number(row.consistency),reaction:Number(row.reaction_ms),words:row.words_typed,samples:[]});
    state.tests=Array.from(merged.values()).sort((a,b)=>new Date(b.date)-new Date(a.date));
    persistState();
  }
  function toCloudRecord(record,userId) {
    return {id:record.id,user_id:userId,created_at:record.date,mode:record.mode,language:record.language,duration_seconds:record.duration,wpm:record.wpm,raw_wpm:record.rawWpm,accuracy:record.accuracy,correct_chars:record.correct,incorrect_chars:record.incorrect,extra_chars:record.extra,missed_chars:record.missed,consistency:record.consistency,reaction_ms:record.reaction,words_typed:record.words};
  }
  async function syncRecord(record) {
    const client=await getSupabase();
    const {error}=await client.from("typemaster_tests").upsert(toCloudRecord(record,authUser.id));
    if(error)throw error;
  }
  async function handleLogout() {
    try { const client=await getSupabase();const {error}=await client.auth.signOut();if(error)throw error;authUser=null;setAuthStatus("Signed out. Your local guest data is still available.");el("auth-logout").classList.add("hidden");setAuthFeedback("You have been signed out."); }
    catch(error){console.error("Supabase logout failed.",error);setAuthFeedback(error.message||"Unable to sign out.",true);}
  }
  function initializeAuth() {
    const configured=Boolean(window.TYPEMASTER_SUPABASE?.url&&window.TYPEMASTER_SUPABASE?.anonKey);
    if(configured){setAuthStatus("Supabase configured. Sign in to sync your account.",true);getSupabase().then(async(client)=>{const {data,error}=await client.auth.getSession();if(error)throw error;authUser=data.session?.user||null;if(authUser){setAuthStatus(`Signed in as ${authUser.email}`,true);el("auth-logout").classList.remove("hidden");await loadCloudProfile();}client.auth.onAuthStateChange((_event,session)=>{authUser=session?.user||null;});}).catch((error)=>{console.error("Unable to initialize Supabase Auth.",error);setAuthFeedback(error.message||"Could not connect to Supabase.",true);});}
  }
  function registerEvents() {
    document.querySelectorAll("[data-view]").forEach((button)=>button.addEventListener("click",()=>navigate(button.dataset.view)));
    document.querySelectorAll("[data-go]").forEach((button)=>button.addEventListener("click",()=>navigate(button.dataset.go)));
    el("menu-toggle").addEventListener("click",()=>el("sidebar").classList.toggle("open"));
    el("theme-toggle").addEventListener("click",()=>{settings.theme=settings.theme==="dark"?"light":"dark";persistSettings();applyTheme();});
    el("theme-select").addEventListener("change",(event)=>{settings.theme=event.target.value;persistSettings();applyTheme();});
    el("interface-language").addEventListener("change",(event)=>{settings.language=event.target.value;persistSettings();applyLanguage();});
    el("typing-language").addEventListener("change",(event)=>{settings.typingLanguage=event.target.value;persistSettings();if(currentView==="test"){resetTest(false);renderPrompt();focusTyping();}});
    el("default-typing-language").addEventListener("change",(event)=>{settings.typingLanguage=event.target.value;persistSettings();el("typing-language").value=settings.typingLanguage;resetTest(false);renderPrompt();if(currentView==="test")focusTyping();});
    el("settings-normalization").addEventListener("change",(event)=>{settings.normalizeApostrophes=event.target.checked;persistSettings();el("apostrophe-normalization").checked=settings.normalizeApostrophes;if(currentView==="test")focusTyping();});
    el("apostrophe-normalization").addEventListener("change",(event)=>{settings.normalizeApostrophes=event.target.checked;persistSettings();el("settings-normalization").checked=settings.normalizeApostrophes;if(currentView==="test")focusTyping();});
    document.querySelectorAll("[data-duration]").forEach((button)=>button.addEventListener("click",()=>{document.querySelectorAll("[data-duration]").forEach((item)=>item.classList.toggle("selected",item===button));const custom=button.dataset.duration==="custom";el("custom-duration").classList.toggle("hidden",!custom);if(!custom)duration=Number(button.dataset.duration);else duration=Math.min(600,Math.max(5,Number(el("custom-duration").value)||45));resetTest();}));
    el("custom-duration").addEventListener("change",()=>{duration=Math.min(600,Math.max(5,Number(el("custom-duration").value)||45));el("custom-duration").value=String(duration);resetTest();});
    el("mode-select").addEventListener("change",(event)=>{mode=event.target.value;resetTest();renderPrompt();});
    el("custom-text").addEventListener("input",()=>{if(mode==="custom"&&phase==="ready")renderPrompt();});
    el("typing-area").addEventListener("click",()=>{if(phase==="ready")focusTyping();else if(phase==="running"||phase==="paused")el("typing-input").focus();});
    el("typing-input").addEventListener("input",()=>{if(phase==="ready")beginTimer();onTypingInput();});
    el("typing-input").addEventListener("keydown",(event)=>{if(event.key==="Tab"){event.preventDefault();resetTest();}else if(event.key==="Escape"){event.preventDefault();navigate("home");}});
    window.addEventListener("focus",()=>{if(currentView==="test"&&phase!=="complete")focusTyping();});
    document.addEventListener("visibilitychange",()=>{if(!document.hidden&&currentView==="test"&&phase!=="complete")focusTyping();});
    document.addEventListener("keydown",(event)=>{
      if(currentView!=="test")return;
      const target=event.target;
      const inTypingInput=target===el("typing-input");
      if(event.key==="Escape"){event.preventDefault();navigate("home");return;}
      if(event.key==="Tab"&&!inTypingInput){event.preventDefault();resetTest();focusTyping();return;}
      if(inTypingInput||target instanceof HTMLInputElement||target instanceof HTMLTextAreaElement||target instanceof HTMLSelectElement||target instanceof HTMLButtonElement||event.ctrlKey||event.metaKey||event.altKey)return;
      if(event.key.length===1||event.key==="Backspace"){
        event.preventDefault();
        focusTyping();
        const input=el("typing-input");
        const start=input.selectionStart??input.value.length;
        const end=input.selectionEnd??input.value.length;
        if(event.key==="Backspace"){
          const from=start===end?Math.max(0,start-1):start;
          input.setRangeText("",from,end,"end");
        }else input.setRangeText(event.key,start,end,"end");
        input.dispatchEvent(new Event("input",{bubbles:true}));
      }
    });
    el("restart-test").addEventListener("click",()=>resetTest());
    el("pause-test").addEventListener("click",togglePause);
    el("try-again").addEventListener("click",()=>{resetTest();el("result-panel").classList.add("hidden");});
    el("close-results").addEventListener("click",()=>el("result-panel").classList.add("hidden"));
    el("save-profile").addEventListener("click",async()=>{const name=el("profile-name").value.trim();if(!name){el("profile-feedback").textContent="Please enter a display name.";return;}state.name=name;persistState();renderProfile();el("profile-feedback").textContent="Profile saved on this device.";if(authUser){try{const client=await getSupabase();const {error}=await client.from("typemaster_profiles").upsert({id:authUser.id,display_name:name,updated_at:new Date().toISOString()});if(error)throw error;}catch(error){console.error("Unable to sync profile.",error);el("profile-feedback").textContent=`Saved locally. Cloud sync failed: ${error.message}`;}}});
    el("export-data").addEventListener("click",exportData);el("settings-export").addEventListener("click",exportData);
    el("clear-data").addEventListener("click",()=>{if(!window.confirm("Clear all TYPEMASTER profile and test data saved in this browser? This cannot be undone."))return;state={name:"Guest typist",createdAt:new Date().toISOString(),tests:[]};persistState();renderAll();toast("Local profile and test history cleared.");});
    document.querySelectorAll(".practice-launch").forEach((button)=>button.addEventListener("click",()=>{mode=button.dataset.mode;duration=Number(button.dataset.duration);el("mode-select").value=mode;document.querySelectorAll("[data-duration]").forEach((item)=>item.classList.toggle("selected",item.dataset.duration===String(duration)));renderPrompt();navigate("test");}));
    el("auth-login").addEventListener("click",()=>handleAuth("login"));el("auth-signup").addEventListener("click",()=>handleAuth("signup"));el("auth-reset").addEventListener("click",()=>handleAuth("reset"));el("auth-logout").addEventListener("click",handleLogout);
    el("arena-start").addEventListener("click",()=>{arenaRun=1;arenaPrompt=null;arenaResults=[];duration=30;mode="time";el("arena-note").textContent="Racer one is up first. Racer two goes next.";navigate("test");document.querySelectorAll("[data-duration]").forEach((item)=>item.classList.toggle("selected",item.dataset.duration==="30"));resetTest();focusTyping();});
  }
  function setup() {
    applyTheme();applyLanguage();registerEvents();
    mode=el("mode-select").value;duration=15;
    renderPrompt();renderAll();initializeAuth();
  }
  setup();
})();