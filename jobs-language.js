/* Dedicated multilingual UI for the Saidwali Jobs Portal.
   Translates portal controls and verified vacancy text in Pashto and English only.
   Keeps the original job feed, application links, registration API and email workflow unchanged. */
(function () {
  "use strict";
  const T = {
    "سیدولي خان جاب پورټل": {en:"Said Wali Khan Jobs Portal"},
    "⬅ شاتګ": {en:"⬅ Back"},
    "د کونړ، نورستان، لغمان او ننګرهار تازه کاري فرصتونه | د ایمیل له لارې مستقیم غوښتنلیک | د پای نېټه حتمي وګورئ": {en:"Latest job opportunities in Kunar, Nuristan, Laghman and Nangarhar | Apply directly by email | Check the deadline"},
    "د کونړ، نورستان، لغمان او ننګرهار د کار اعلانونه": {en:"Job vacancies in Kunar, Nuristan, Laghman and Nangarhar"},
    "یوازې هغه بستونه چې د ادارې اصلي ایمیل او د غوښتنلیک موضوع یې تایید شوې وي.": {en:"Only vacancies with verified employer contact details or official application links are listed."},
    "د هر بست د غوښتنلیک تڼۍ به د ادارې ایمیل، د بست موضوع او اړوند معلومات چمتو کړي. خپل CV او اسناد ورسره ضمیمه کړئ او ایمیل خپله واستوئ. د خبرتیا په ایمیل کې به د همدې بست د سیدولي خان پاڼې لینک او د اصلي اعلان لینک هم وي.": {en:"The email-application button prepares the employer's email, vacancy subject and details. Attach your CV and documents, then send the email yourself. Job-alert emails also include the link to this vacancy on the Saidwali portal and the original announcement."},
    "📝 د ثبت‌نام سیستم د فعالېدو په تمه": {en:"📝 Registration system is being activated"},
    "د نوماندانو ثبت‌نام به د خوندي ډیټابېس، فایل‌ذخیرې او ایمیل تنظیماتو تر بشپړېدو وروسته فعال شي.": {en:"Applicant registration will be enabled after the secure database, file storage and email settings are ready."},
    "📝 د کار غوښتونکو ثبت‌نام": {en:"📝 Job Seeker Registration"},
    "خپل معلومات ثبت کړئ او د خپل ټاکلي ولایت د نویو دندو خبرتیاوې په ایمیل ترلاسه کړئ.": {en:"Register your details to receive email alerts for new jobs in your selected province."},
    "✕ تړل": {en:"✕ Close"},
    "د کار غوښتونکو ثبت‌نام": {en:"Job Seeker Registration"},
    "ټول اړین معلومات په سمه توګه ولیکئ. عکس او CV دواړه اړین دي؛ فایلونه تر ۸ MB پورې پورته کړئ.": {en:"Complete all required fields accurately. A photo and CV are required; each file must be no larger than 8 MB."},
    "نوم *": {en:"Full name *"},
    "د پلار نوم *": {en:"Father's name *"},
    "د تحصیل درجه *": {en:"Education level *"},
    "تحصیلي درجه وټاکئ": {en:"Select education level"},
    "ابتدائیه": {en:"Primary"},
    "ثانویه": {en:"Secondary"},
    "بکلوریا": {en:"High school diploma"},
    "دیپلوم": {en:"Diploma"},
    "لیسانس": {en:"Bachelor's degree"},
    "ماسټري": {en:"Master's degree"},
    "دوکتورا": {en:"Doctorate"},
    "نور": {en:"Other"},
    "د ټیلیفون شمېره *": {en:"Phone number *"},
    "ایمیل ادرس *": {en:"Email address *"},
    "د کوم ولایت/ولایتونو لپاره دنده غواړئ؟ *": {en:"Which province(s) are you seeking work in? *"},
    "ولایت وټاکئ": {en:"Select province"},
    "کونړ": {en:"Kunar"},
    "نورستان": {en:"Nuristan"},
    "لغمان": {en:"Laghman"},
    "ننګرهار": {en:"Nangarhar"},
    "ټول څلور ولایتونه": {en:"All four provinces"},
    "عکس (JPG/PNG/WebP، تر ۸ MB) *": {en:"Photo (JPG/PNG/WebP, up to 8 MB) *"},
    "CV / خلص سوانح (PDF/DOC/DOCX، تر ۸ MB) *": {en:"CV / Resume (PDF/DOC/DOCX, up to 8 MB) *"},
    "زه اجازه ورکوم چې زما نوم، د اړیکې معلومات او ټاکل شوی ولایت د کارموندنې لپاره خوندي شي، او د خپل ټاکلي ولایت د نویو یا تازه شوو دندو خبرتیاوې زما ایمیل ته راولېږل شي. زه هر وخت د خبرتیاوو د بندولو غوښتنه کولای شم. *": {en:"I consent to storing my name, contact details and selected province for recruitment purposes, and receiving email alerts about new or updated jobs in that province. I may request to stop alerts at any time. *"},
    "ثبت‌نام بشپړ کړئ": {en:"Complete Registration"},
    "ټولې سیمې": {en:"All regions"},
    "د بستونو شمېر...": {en:"Loading vacancy count..."},
    "ښودل شوي بستونه: ": {en:"Vacancies shown: "},
    "د بستونو معلومات لوستل کېږي...": {en:"Loading vacancy information..."},
    "اوس مهال په دې سیمه کې تایید شوی فعال بست نشته.": {en:"There are currently no verified active vacancies in this region."},
    "شرایط: ": {en:"Requirements: "},
    "د اعلان نېټه: ": {en:"Posted: "},
    "د پای نېټه: ": {en:"Closing date: "},
    "د اعلان له مخې": {en:"As stated in the notice"},
    "د ادارې ایمیل: ": {en:"Employer email: "},
    "غوښتنلیک: د ادارې رسمي آنلاین فورم": {en:"Application: Employer's official online form"},
    "↗ رسمي آنلاین غوښتنلیک": {en:"↗ Official online application"},
    "✉ د ایمیل له لارې غوښتنلیک": {en:"✉ Apply by email"},
    "بل ایمیل اپلېکېشن": {en:"Alternative email link"},
    "د غوښتنلیک وخت ختم شوی یا لینک تایید نه دی": {en:"Application period has ended or the link is unverified"},
    "د بست د ثبت نام وخت ختم شوی دی.": {en:"The application period for this vacancy has ended."},
    "د ثبت نام لپاره ": {en:""},
    " ورځې پاتې دي.": {en:" days left to apply."},
    "اصلي اعلان: ": {en:"Original announcement: "},
    "مهم لینکونه": {en:"Useful links"},
    "د بستونو معلومات اوس نه لوډېږي. لږ وروسته بیا هڅه وکړئ.": {en:"Vacancy information could not be loaded. Please try again shortly."},
    "د معلوماتو ستونزه": {en:"Information error"},
    "عکس پورته کړئ؛ اندازه یې باید تر ۸ MB کمه وي.": {en:"Please upload a photo smaller than 8 MB."},
    "CV پورته کړئ؛ اندازه یې باید تر ۸ MB کمه وي.": {en:"Please upload a CV smaller than 8 MB."},
    "ثبت‌نام روان دی...": {en:"Registering..."},
    "✓ ثبت‌نام په بریالیتوب بشپړ شو! اوس به د دندو پاڼې ته بېرته ولاړ شئ.": {en:"✓ Registration successful! You will now return to the jobs page."},
    "له سرور سره اړیکه ټینګه نه شوه. وروسته بیا هڅه وکړئ.": {en:"Could not connect to the server. Please try again later."},
    "نوی اعلان": {en:"New vacancy"},
    "Enumerator (Economic Resilience)": {en:"Enumerator (Economic Resilience)"},
    "General Support (Enumerator)": {en:"General Support (Enumerator)"},
    "لږ تر لږه د لېسې یا ډیپلوم زده کړې او د اړوندې برخې یو کال تجربه؛ پښتو او دري ژبې ته بلدتیا اړینه ده. د بشپړو شرایطو لپاره اصلي اعلان وګورئ.": {en:"At least high-school or diploma education and one year of relevant experience; knowledge of Pashto and Dari is required. See the original notice for full requirements."},
    "د دندې بشپړ شرایط د اصلي اعلان په لینک کې وګورئ.": {en:"See the original announcement for the full job requirements."},
    "Full Time": {en:"Full Time"},
    "© 2026 Said Wali Khan Job Portal": {en:"© 2026 Said Wali Khan Job Portal"}
  };
  const langs = ["ps","en"];
  const langBar = document.getElementById("sw-language-bar");
  function translateText(lang) {
    if (!langs.includes(lang)) lang = "ps";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.body.dir = lang === "en" ? "ltr" : "rtl";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION)$/i.test(parent.tagName) || parent.closest("#sw-language-bar,[contenteditable='true']")) continue;
      const original = node.__swOriginal !== undefined ? node.__swOriginal : (node.__jobsOriginal !== undefined ? node.__jobsOriginal : node.nodeValue);
      if (node.__jobsOriginal === undefined) node.__jobsOriginal = original;
      const trimmed = original.trim();
      if (!trimmed) continue;
      let translated = T[trimmed] && T[trimmed][lang] !== undefined ? T[trimmed][lang] : (lang === "ps" ? trimmed : null);
      if (translated === null) {
        const prefixes = ["ښودل شوي بستونه: ","شرایط: ","د اعلان نېټه: ","د پای نېټه: ","د ادارې ایمیل: ","اصلي اعلان: "];
        const prefix = prefixes.find(p => trimmed.startsWith(p));
        if (prefix) {
          const suffix = trimmed.slice(prefix.length);
          const p = T[prefix] && T[prefix][lang] !== undefined ? T[prefix][lang] : prefix;
          const detail = T[suffix] && T[suffix][lang] ? T[suffix][lang] : suffix;
          translated = p + detail;
        } else if (trimmed.startsWith("د ثبت نام لپاره ") && trimmed.endsWith(" ورځې پاتې دي.")) {
          const n = trimmed.slice("د ثبت نام لپاره ".length, -" ورځې پاتې دي.".length);
          translated = (T["د ثبت نام لپاره "][lang] !== undefined ? T["د ثبت نام لپاره "][lang] : "د ثبت نام لپاره ") + n + (T[" ورځې پاتې دي."][lang] !== undefined ? T[" ورځې پاتې دي."][lang] : " ورځې پاتې دي.");
        } else if (trimmed.includes("،")) {
          translated = trimmed.split("،").map(part => {
            const word = part.trim();
            return (T[word] && T[word][lang]) || word;
          }).join(lang === "en" ? ", " : "، ");
        }
      }
      if (translated !== null && translated !== undefined) {
        const replacement = original.replace(trimmed, translated);
        if (node.nodeValue !== replacement) node.nodeValue = replacement;
      }
    }
    document.querySelectorAll("option").forEach(el => {
      if (el.dataset.jobsOriginal === undefined) el.dataset.jobsOriginal = el.textContent;
      const original = el.dataset.jobsOriginal.trim();
      if (T[original]) {
        const translated = T[original][lang] || original;
        if (el.textContent !== translated) el.textContent = translated;
      }
    });
    document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el => {
      if (el.dataset.jobsPlaceholder === undefined) el.dataset.jobsPlaceholder = el.placeholder;
      const original = el.dataset.jobsPlaceholder;
      if (T[original]) el.placeholder = T[original][lang] || original;
    });
    document.querySelectorAll("[title],[aria-label]").forEach(el => {
      ["title","aria-label"].forEach(attr => {
        const original = el.getAttribute(attr);
        if (!original) return;
        const key = attr === "aria-label" ? "jobsAriaLabel" : "jobsTitle";
        if (el.dataset[key] === undefined) el.dataset[key] = original;
        const source = el.dataset[key];
        if (T[source]) el.setAttribute(attr, T[source][lang] || source);
      });
    });
    document.querySelectorAll(".reg-panel").forEach(el => { el.style.direction = lang === "en" ? "ltr" : "rtl"; });
    document.querySelectorAll(".search-box").forEach(el => { el.style.textAlign = lang === "en" ? "left" : "right"; });
    document.querySelectorAll(".job-card").forEach(el => { el.style.borderRightWidth = lang === "en" ? "0" : "5px"; el.style.borderLeftWidth = lang === "en" ? "5px" : "0"; });
    if (langBar) langBar.querySelectorAll("button").forEach(b => {
      const oc = b.getAttribute("onclick") || "";
      b.style.outline = oc.includes("'" + lang + "'") ? "2px solid #d9ae52" : "none";
    });
  }
  const oldChange = window.changeLanguage;
  window.changeLanguage = function(lang) {
    if (typeof oldChange === "function") oldChange(lang);
    translateText(lang);
  };
  function start() {
    let lang = "ps";
    try { lang = localStorage.getItem("sw_site_language") || "ps"; } catch(e) {}
    if (!langs.includes(lang)) lang = "ps";
    if (typeof oldChange === "function") oldChange(lang);
    translateText(lang);
    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      Promise.resolve().then(() => {
        queued = false;
        lang = langs.includes(window.__swActiveLanguage) ? window.__swActiveLanguage : lang;
        translateText(lang);
      });
    });
    // Only observe inserted/removed elements; ignore text edits made by translation itself.
    observer.observe(document.body, {childList:true,subtree:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();