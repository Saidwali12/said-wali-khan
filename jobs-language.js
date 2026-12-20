/* Dedicated multilingual UI for the Saidwali Jobs Portal.
   Translates portal controls and verified vacancy text in Pashto and English only.
   Keeps the original job feed, application links, registration API and email workflow unchanged. */
(function () {
  "use strict";
  const T = {
    "سیدولي خان جاب پورټل": {en:"Said Wali Khan Jobs Portal",ar:"بوابة وظائف سيد ولي خان"},
    "⬅ شاتګ": {en:"⬅ Back",ar:"⬅ رجوع"},
    "د کونړ، نورستان، لغمان او ننګرهار تازه کاري فرصتونه | د ایمیل له لارې مستقیم غوښتنلیک | د پای نېټه حتمي وګورئ": {en:"Latest job opportunities in Kunar, Nuristan, Laghman and Nangarhar | Apply directly by email | Check the deadline",ar:"أحدث فرص العمل في كونر ونورستان ولغمان وننكرهار | التقديم مباشرة عبر البريد الإلكتروني | تحقق من الموعد النهائي"},
    "د کونړ، نورستان، لغمان او ننګرهار د کار اعلانونه": {en:"Job vacancies in Kunar, Nuristan, Laghman and Nangarhar",ar:"إعلانات الوظائف في كونر ونورستان ولغمان وننكرهار"},
    "یوازې هغه بستونه چې د ادارې اصلي ایمیل او د غوښتنلیک موضوع یې تایید شوې وي.": {en:"Only vacancies with verified employer contact details or official application links are listed.",ar:"تُدرج فقط الوظائف التي تم التحقق من بيانات اتصال الجهة أو روابط التقديم الرسمية لها."},
    "د هر بست د غوښتنلیک تڼۍ به د ادارې ایمیل، د بست موضوع او اړوند معلومات چمتو کړي. خپل CV او اسناد ورسره ضمیمه کړئ او ایمیل خپله واستوئ. د خبرتیا په ایمیل کې به د همدې بست د سیدولي خان پاڼې لینک او د اصلي اعلان لینک هم وي.": {en:"The email-application button prepares the employer's email, vacancy subject and details. Attach your CV and documents, then send the email yourself. Job-alert emails also include the link to this vacancy on the Saidwali portal and the original announcement.",ar:"يجهّز زر التقديم عبر البريد الإلكتروني عنوان الرسالة وبريد الجهة وتفاصيل الوظيفة. أرفق سيرتك الذاتية ومستنداتك ثم أرسل الرسالة بنفسك. تتضمن رسائل التنبيه رابط الوظيفة في بوابة سيد ولي خان ورابط الإعلان الأصلي."},
    "📝 د ثبت‌نام سیستم د فعالېدو په تمه": {en:"📝 Registration system is being activated",ar:"📝 بانتظار تفعيل نظام التسجيل"},
    "د نوماندانو ثبت‌نام به د خوندي ډیټابېس، فایل‌ذخیرې او ایمیل تنظیماتو تر بشپړېدو وروسته فعال شي.": {en:"Applicant registration will be enabled after the secure database, file storage and email settings are ready.",ar:"سيُفعّل تسجيل المتقدمين بعد اكتمال إعدادات قاعدة البيانات الآمنة وتخزين الملفات والبريد الإلكتروني."},
    "📝 د کار غوښتونکو ثبت‌نام": {en:"📝 Job Seeker Registration",ar:"📝 تسجيل الباحثين عن عمل"},
    "خپل معلومات ثبت کړئ او د خپل ټاکلي ولایت د نویو دندو خبرتیاوې په ایمیل ترلاسه کړئ.": {en:"Register your details to receive email alerts for new jobs in your selected province.",ar:"سجّل معلوماتك لتلقي تنبيهات الوظائف الجديدة في الولاية التي تختارها عبر البريد الإلكتروني."},
    "✕ تړل": {en:"✕ Close",ar:"✕ إغلاق"},
    "د کار غوښتونکو ثبت‌نام": {en:"Job Seeker Registration",ar:"تسجيل الباحثين عن عمل"},
    "ټول اړین معلومات په سمه توګه ولیکئ. عکس او CV دواړه اړین دي؛ فایلونه تر ۸ MB پورې پورته کړئ.": {en:"Complete all required fields accurately. A photo and CV are required; each file must be no larger than 8 MB.",ar:"أدخل جميع المعلومات المطلوبة بدقة. الصورة والسيرة الذاتية إلزاميتان؛ يجب ألا يتجاوز حجم كل ملف 8 ميغابايت."},
    "نوم *": {en:"Full name *",ar:"الاسم *"},
    "د پلار نوم *": {en:"Father's name *",ar:"اسم الأب *"},
    "د تحصیل درجه *": {en:"Education level *",ar:"المستوى التعليمي *"},
    "تحصیلي درجه وټاکئ": {en:"Select education level",ar:"اختر المستوى التعليمي"},
    "ابتدائیه": {en:"Primary",ar:"ابتدائي"},
    "ثانویه": {en:"Secondary",ar:"ثانوي"},
    "بکلوریا": {en:"High school diploma",ar:"الثانوية العامة"},
    "دیپلوم": {en:"Diploma",ar:"دبلوم"},
    "لیسانس": {en:"Bachelor's degree",ar:"بكالوريوس"},
    "ماسټري": {en:"Master's degree",ar:"ماجستير"},
    "دوکتورا": {en:"Doctorate",ar:"دكتوراه"},
    "نور": {en:"Other",ar:"أخرى"},
    "د ټیلیفون شمېره *": {en:"Phone number *",ar:"رقم الهاتف *"},
    "ایمیل ادرس *": {en:"Email address *",ar:"عنوان البريد الإلكتروني *"},
    "د کوم ولایت/ولایتونو لپاره دنده غواړئ؟ *": {en:"Which province(s) are you seeking work in? *",ar:"في أي ولاية/ولايات تبحث عن عمل؟ *"},
    "ولایت وټاکئ": {en:"Select province",ar:"اختر الولاية"},
    "کونړ": {en:"Kunar",ar:"كونر"},
    "نورستان": {en:"Nuristan",ar:"نورستان"},
    "لغمان": {en:"Laghman",ar:"لغمان"},
    "ننګرهار": {en:"Nangarhar",ar:"ننكرهار"},
    "ټول څلور ولایتونه": {en:"All four provinces",ar:"الولايات الأربع"},
    "عکس (JPG/PNG/WebP، تر ۸ MB) *": {en:"Photo (JPG/PNG/WebP, up to 8 MB) *",ar:"الصورة (JPG/PNG/WebP، حتى 8 ميغابايت) *"},
    "CV / خلص سوانح (PDF/DOC/DOCX، تر ۸ MB) *": {en:"CV / Resume (PDF/DOC/DOCX, up to 8 MB) *",ar:"السيرة الذاتية (PDF/DOC/DOCX، حتى 8 ميغابايت) *"},
    "زه اجازه ورکوم چې زما نوم، د اړیکې معلومات او ټاکل شوی ولایت د کارموندنې لپاره خوندي شي، او د خپل ټاکلي ولایت د نویو یا تازه شوو دندو خبرتیاوې زما ایمیل ته راولېږل شي. زه هر وخت د خبرتیاوو د بندولو غوښتنه کولای شم. *": {en:"I consent to storing my name, contact details and selected province for recruitment purposes, and receiving email alerts about new or updated jobs in that province. I may request to stop alerts at any time. *",ar:"أوافق على حفظ اسمي وبيانات الاتصال والولاية المحددة لأغراض التوظيف، وإرسال تنبيهات الوظائف الجديدة أو المحدّثة في تلك الولاية إلى بريدي الإلكتروني. يمكنني طلب إيقاف التنبيهات في أي وقت. *"},
    "ثبت‌نام بشپړ کړئ": {en:"Complete Registration",ar:"إكمال التسجيل"},
    "ټولې سیمې": {en:"All regions",ar:"جميع المناطق"},
    "د بستونو شمېر...": {en:"Loading vacancy count...",ar:"عدد الوظائف..."},
    "ښودل شوي بستونه: ": {en:"Vacancies shown: ",ar:"الوظائف المعروضة: "},
    "د بستونو معلومات لوستل کېږي...": {en:"Loading vacancy information...",ar:"جارٍ تحميل معلومات الوظائف..."},
    "اوس مهال په دې سیمه کې تایید شوی فعال بست نشته.": {en:"There are currently no verified active vacancies in this region.",ar:"لا توجد حاليًا وظائف نشطة وموثقة في هذه المنطقة."},
    "شرایط: ": {en:"Requirements: ",ar:"المتطلبات: "},
    "د اعلان نېټه: ": {en:"Posted: ",ar:"تاريخ النشر: "},
    "د پای نېټه: ": {en:"Closing date: ",ar:"تاريخ الإغلاق: "},
    "د اعلان له مخې": {en:"As stated in the notice",ar:"حسب الإعلان"},
    "د ادارې ایمیل: ": {en:"Employer email: ",ar:"بريد جهة التوظيف: "},
    "غوښتنلیک: د ادارې رسمي آنلاین فورم": {en:"Application: Employer's official online form",ar:"التقديم: النموذج الإلكتروني الرسمي للجهة"},
    "↗ رسمي آنلاین غوښتنلیک": {en:"↗ Official online application",ar:"↗ التقديم الإلكتروني الرسمي"},
    "✉ د ایمیل له لارې غوښتنلیک": {en:"✉ Apply by email",ar:"✉ التقديم عبر البريد الإلكتروني"},
    "بل ایمیل اپلېکېشن": {en:"Alternative email link",ar:"رابط بريد إلكتروني بديل"},
    "د غوښتنلیک وخت ختم شوی یا لینک تایید نه دی": {en:"Application period has ended or the link is unverified",ar:"انتهت فترة التقديم أو لم يتم التحقق من الرابط"},
    "د بست د ثبت نام وخت ختم شوی دی.": {en:"The application period for this vacancy has ended.",ar:"انتهت فترة التقديم لهذه الوظيفة."},
    "د ثبت نام لپاره ": {en:"",ar:"يتبقى "},
    " ورځې پاتې دي.": {en:" days left to apply.",ar:" يومًا للتقديم."},
    "اصلي اعلان: ": {en:"Original announcement: ",ar:"الإعلان الأصلي: "},
    "مهم لینکونه": {en:"Useful links",ar:"روابط مهمة"},
    "د بستونو معلومات اوس نه لوډېږي. لږ وروسته بیا هڅه وکړئ.": {en:"Vacancy information could not be loaded. Please try again shortly.",ar:"تعذر تحميل معلومات الوظائف الآن. يرجى المحاولة مرة أخرى بعد قليل."},
    "د معلوماتو ستونزه": {en:"Information error",ar:"خطأ في المعلومات"},
    "عکس پورته کړئ؛ اندازه یې باید تر ۸ MB کمه وي.": {en:"Please upload a photo smaller than 8 MB.",ar:"يرجى رفع صورة يقل حجمها عن 8 ميغابايت."},
    "CV پورته کړئ؛ اندازه یې باید تر ۸ MB کمه وي.": {en:"Please upload a CV smaller than 8 MB.",ar:"يرجى رفع سيرة ذاتية يقل حجمها عن 8 ميغابايت."},
    "ثبت‌نام روان دی...": {en:"Registering...",ar:"جارٍ التسجيل..."},
    "✓ ثبت‌نام په بریالیتوب بشپړ شو! اوس به د دندو پاڼې ته بېرته ولاړ شئ.": {en:"✓ Registration successful! You will now return to the jobs page.",ar:"✓ اكتمل التسجيل بنجاح! ستعود الآن إلى صفحة الوظائف."},
    "له سرور سره اړیکه ټینګه نه شوه. وروسته بیا هڅه وکړئ.": {en:"Could not connect to the server. Please try again later.",ar:"تعذر الاتصال بالخادم. يرجى المحاولة لاحقًا."},
    "نوی اعلان": {en:"New vacancy",ar:"إعلان جديد"},
    "Enumerator (Economic Resilience)": {en:"Enumerator (Economic Resilience)",ar:"باحث تعداد (القدرة على الصمود الاقتصادي)"},
    "General Support (Enumerator)": {en:"General Support (Enumerator)",ar:"الدعم العام (باحث تعداد)"},
    "لږ تر لږه د لېسې یا ډیپلوم زده کړې او د اړوندې برخې یو کال تجربه؛ پښتو او دري ژبې ته بلدتیا اړینه ده. د بشپړو شرایطو لپاره اصلي اعلان وګورئ.": {en:"At least high-school or diploma education and one year of relevant experience; knowledge of Pashto and Dari is required. See the original notice for full requirements.",ar:"يشترط الحصول على تعليم ثانوي أو دبلوم على الأقل وسنة واحدة من الخبرة ذات الصلة؛ وإتقان البشتوية والدارية. راجع الإعلان الأصلي للاطلاع على الشروط كاملة."},
    "د دندې بشپړ شرایط د اصلي اعلان په لینک کې وګورئ.": {en:"See the original announcement for the full job requirements.",ar:"راجع رابط الإعلان الأصلي للاطلاع على متطلبات الوظيفة كاملة."},
    "Full Time": {en:"Full Time",ar:"دوام كامل"},
    "© 2026 Said Wali Khan Job Portal": {en:"© 2026 Said Wali Khan Job Portal",ar:"© ٢٠٢٦ بوابة وظائف سيد ولي خان"}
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
        const key = "jobs" + attr;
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