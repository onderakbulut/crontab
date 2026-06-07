document.addEventListener("DOMContentLoaded", () => {
    // Translation Dictionary
    const i18n = {
        en: {
            tagline: "The quick and simple editor for cron schedule expressions",
            minute: "minute",
            hour: "hour",
            day: "day (month)",
            month: "month",
            weekday: "day (week)",
            btnRandom: "Random",
            btnCopy: "Copy",
            btnShare: "Copy Link",
            copied: "Copied!",
            linkCopied: "Link Copied!",
            nextRuns: "Next Execution Times",
            countdownPrefix: "next in ",
            calculating: "Calculating upcoming runs...",
            commonMacros: "Common Macros",
            rebootDesc: "Runs once, at system startup.",
            rebootBadge: "macro: reboot",
            invalidText: "Error: Invalid cron expression format.",
            invalidFields: "Please fix the marked red fields.",
            calcFailed: "Calculation failed.",
            noFuture: "no future runs",
            invalidSchedule: "invalid schedule",
            footerText: "Made with ♥ for developers. Recreated exactly from UI layouts.",
            
            // Help Section Fields
            allowedValues: "allowed values",
            alternativeValues: "alternative values",
            nonStandardSun: "non-standard Sunday",
            anyValueMinute: "any value (every minute)",
            anyValueHour: "any value (every hour)",
            anyValueDay: "any value (every day of the month)",
            anyValueMonth: "any value (every month)",
            anyValueWeekday: "any value (every day of the week)",
            valListSep: "value list separator (e.g. 1,5,10)",
            valListSepSimple: "value list separator (e.g. 0,12)",
            valListSepDay: "value list separator (e.g. 1,15,30)",
            valListSepMonth: "value list separator (e.g. 1,6,12)",
            valListSepWeek: "value list separator (e.g. 1,3,5)",
            valRange: "range of values (e.g. 1-5)",
            valRangeHour: "range of values (e.g. 9-17)",
            valRangeDay: "range of values (e.g. 1-15)",
            valRangeMonth: "range of values (e.g. 6-8 or JUN-AUG)",
            valRangeWeek: "range of values (e.g. 1-5 or MON-FRI)",
            valStep: "step values / increments (e.g. */10)",
            valStepHour: "step values / increments (e.g. */3)",
            valStepDay: "step values / increments (e.g. */2)",
            valStepMonth: "step values / increments (e.g. */4)",
            valStepWeek: "step values / increments (e.g. */2)",
            
            // Macros spans
            yearlySpan: " (annual)",
            monthlySpan: " (monthly)",
            weeklySpan: " (weekly)",
            dailySpan: " (daily)",
            hourlySpan: " (hourly)",
            rebootSpan: " (non-standard)"
        },
        tr: {
            tagline: "Cron zamanlama ifadeleri için hızlı ve basit düzenleyici",
            minute: "dakika",
            hour: "saat",
            day: "gün (ay)",
            month: "ay",
            weekday: "gün (hafta)",
            btnRandom: "Rastgele",
            btnCopy: "Kopyala",
            btnShare: "Linki Kopyala",
            copied: "Kopyalandı!",
            linkCopied: "Link Kopyalandı!",
            nextRuns: "Gelecek Çalışma Zamanları",
            countdownPrefix: "kalan süre ",
            calculating: "Gelecek çalışmalar hesaplanıyor...",
            commonMacros: "Yaygın Makrolar",
            rebootDesc: "Sistem başlangıcında bir kez çalışır.",
            rebootBadge: "makro: reboot",
            invalidText: "Hata: Geçersiz cron ifadesi formatı.",
            invalidFields: "Lütfen işaretli kırmızı alanları düzeltin.",
            calcFailed: "Hesaplama başarısız.",
            noFuture: "gelecekte çalışma yok",
            invalidSchedule: "geçersiz zamanlama",
            footerText: "Geliştiriciler için ♥ ile yapıldı. Arayüz tasarımlarından birebir oluşturuldu.",
            
            // Help Section Fields
            allowedValues: "izin verilen değerler",
            alternativeValues: "alternatif değerler",
            nonStandardSun: "standart dışı Pazar",
            anyValueMinute: "herhangi bir değer (her dakika)",
            anyValueHour: "herhangi bir değer (her saat)",
            anyValueDay: "herhangi bir değer (ayın her günü)",
            anyValueMonth: "herhangi bir değer (her ay)",
            anyValueWeekday: "herhangi bir değer (haftanın her günü)",
            valListSep: "değer listesi ayırıcı (örn. 1,5,10)",
            valListSepSimple: "değer listesi ayırıcı (örn. 0,12)",
            valListSepDay: "değer listesi ayırıcı (örn. 1,15,30)",
            valListSepMonth: "değer listesi ayırıcı (örn. 1,6,12)",
            valListSepWeek: "değer listesi ayırıcı (örn. 1,3,5)",
            valRange: "değer aralığı (örn. 1-5)",
            valRangeHour: "değer aralığı (örn. 9-17)",
            valRangeDay: "değer aralığı (örn. 1-15)",
            valRangeMonth: "değer aralığı (örn. 6-8 veya JUN-AUG)",
            valRangeWeek: "değer aralığı (örn. 1-5 veya MON-FRI)",
            valStep: "adım değerleri / artışlar (örn. */10)",
            valStepHour: "adım değerleri / artışlar (örn. */3)",
            valStepDay: "adım değerleri / artışlar (örn. */2)",
            valStepMonth: "adım değerleri / artışlar (örn. */4)",
            valStepWeek: "adım değerleri / artışlar (örn. */2)",
            
            // Macros spans
            yearlySpan: " (yıllık)",
            monthlySpan: " (aylık)",
            weeklySpan: " (haftalık)",
            dailySpan: " (günlük)",
            hourlySpan: " (saatlik)",
            rebootSpan: " (standart dışı)"
        }
    };

    // DOM Elements
    const inputs = {
        minute: document.getElementById("input-minute"),
        hour: document.getElementById("input-hour"),
        day: document.getElementById("input-day"),
        month: document.getElementById("input-month"),
        weekday: document.getElementById("input-weekday")
    };
    
    const fields = {
        minute: document.querySelector('.cron-field[data-field="minute"]'),
        hour: document.querySelector('.cron-field[data-field="hour"]'),
        day: document.querySelector('.cron-field[data-field="day"]'),
        month: document.querySelector('.cron-field[data-field="month"]'),
        weekday: document.querySelector('.cron-field[data-field="weekday"]')
    };

    const translationText = document.getElementById("translation-text");
    const helpTitle = document.getElementById("help-title");
    const helpIndicatorBadge = document.getElementById("help-indicator-badge");
    const helpSections = {
        minute: document.getElementById("help-minute"),
        hour: document.getElementById("help-hour"),
        day: document.getElementById("help-day"),
        month: document.getElementById("help-month"),
        weekday: document.getElementById("help-weekday")
    };

    const executionList = document.getElementById("execution-times-list");
    const liveCountdown = document.getElementById("live-countdown");
    
    const btnRandom = document.getElementById("btn-random");
    const btnCopy = document.getElementById("btn-copy");
    const btnShare = document.getElementById("btn-share");
    const themeToggle = document.getElementById("theme-toggle");
    
    // State Variables
    let countdownInterval = null;
    let activeFieldName = "minute";
    
    // Auto-detect language
    const browserLang = navigator.language.startsWith("tr") ? "tr" : "en";
    let currentLang = localStorage.getItem("lang") || browserLang;

    // 1. Initial Load & Setup
    initApp();

    function initApp() {
        // Load theme from storage or system preference
        const savedTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        document.documentElement.setAttribute("data-theme", savedTheme);

        // Bind Events
        themeToggle.addEventListener("click", toggleTheme);
        btnRandom.addEventListener("click", generateRandomCron);
        btnCopy.addEventListener("click", copyCronExpression);
        btnShare.addEventListener("click", copyShareLink);
        
        // Handle input focus/active classes and doc panel sync
        Object.keys(inputs).forEach(field => {
            const input = inputs[field];
            
            // Input change events
            input.addEventListener("input", handleInputChange);
            
            // Focus events
            input.addEventListener("focus", () => {
                setActiveField(field);
            });
        });

        // Macro buttons
        document.querySelectorAll(".macro-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const cronExpr = btn.getAttribute("data-cron");
                setCronFromExpression(cronExpr);
                
                // Add minor click scale effect
                btn.style.transform = "scale(0.95)";
                setTimeout(() => btn.style.transform = "", 150);
            });
        });

        // Language Switcher Bindings
        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const lang = btn.getAttribute("data-lang");
                updateLanguage(lang);
            });
        });

        // Load expression from URL hash if present
        loadFromHash();

        // Apply Language
        updateLanguage(currentLang);
        
        // Default active states
        setActiveField("minute");
    }

    // 2. Language Switcher State Manager
    function updateLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("lang", lang);
        
        // Update switcher active states
        document.querySelectorAll(".lang-btn").forEach(btn => {
            if (btn.getAttribute("data-lang") === lang) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // Translate nodes with data-i18n
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (i18n[lang] && i18n[lang][key]) {
                // Keep html child tags (like <code>) intact if present in original text
                // However, we just replace text or html safely
                if (el.querySelector("code")) {
                    // Re-inject codes if translation has standard tags, but since they are short, we can use innerHTML
                    el.innerHTML = i18n[lang][key];
                } else {
                    el.textContent = i18n[lang][key];
                }
            }
        });

        // Re-align focused field text
        setActiveField(activeFieldName);

        // Update overall cron outputs and list rendering
        updateCronOutput();
    }

    // 3. Hash Routing Sync
    function loadFromHash() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            // Hash format: min_hour_day_month_weekday
            const parts = hash.split("_");
            if (parts.length === 5) {
                inputs.minute.value = decodeURIComponent(parts[0]);
                inputs.hour.value = decodeURIComponent(parts[1]);
                inputs.day.value = decodeURIComponent(parts[2]);
                inputs.month.value = decodeURIComponent(parts[3]);
                inputs.weekday.value = decodeURIComponent(parts[4]);
                return;
            }
        }
        // Fallback defaults if no hash
        inputs.minute.value = "5";
        inputs.hour.value = "4";
        inputs.day.value = "*";
        inputs.month.value = "*";
        inputs.weekday.value = "*";
    }

    function updateUrlHash(exprParts) {
        const hash = exprParts.map(part => encodeURIComponent(part)).join("_");
        // Update hash without scrolling page
        history.replaceState(null, null, `#${hash}`);
    }

    // 4. UI State Managers
    function setActiveField(fieldName) {
        activeFieldName = fieldName;
        
        // Manage active classes on fields
        Object.keys(fields).forEach(f => {
            if (f === fieldName) {
                fields[f].classList.add("active");
            } else {
                fields[f].classList.remove("active");
            }
        });

        // Update Help Title & Badge with localized equivalents
        const titleMap = {
            en: {
                minute: "Minute Field Help",
                hour: "Hour Field Help",
                day: "Day of Month Help",
                month: "Month Field Help",
                weekday: "Day of Week Help",
                minuteBadge: "minute",
                hourBadge: "hour",
                dayBadge: "day (month)",
                monthBadge: "month",
                weekdayBadge: "day (week)"
            },
            tr: {
                minute: "Dakika Alanı Yardımı",
                hour: "Saat Alanı Yardımı",
                day: "Ayın Günü Alanı Yardımı",
                month: "Ay Alanı Yardımı",
                weekday: "Haftanın Günü Alanı Yardımı",
                minuteBadge: "dakika",
                hourBadge: "saat",
                dayBadge: "gün (ay)",
                monthBadge: "ay",
                weekdayBadge: "gün (hafta)"
            }
        };

        helpTitle.textContent = titleMap[currentLang][fieldName];
        helpIndicatorBadge.textContent = titleMap[currentLang][fieldName + "Badge"];
        
        // Update badge background colors to match field glows
        helpIndicatorBadge.style.background = `var(--color-${fieldName})`;
        helpIndicatorBadge.style.color = "#ffffff";

        // Toggle visibility of help sections
        Object.keys(helpSections).forEach(s => {
            if (s === fieldName) {
                helpSections[s].classList.add("active");
            } else {
                helpSections[s].classList.remove("active");
            }
        });
    }

    function handleInputChange() {
        updateCronOutput();
    }

    function setCronFromExpression(expr) {
        // Special reboot case
        if (expr === "@reboot") {
            inputs.minute.value = "@reboot";
            inputs.hour.value = "";
            inputs.day.value = "";
            inputs.month.value = "";
            inputs.weekday.value = "";
            updateCronOutput();
            return;
        }

        const parts = expr.split(" ");
        if (parts.length === 5) {
            inputs.minute.value = parts[0];
            inputs.hour.value = parts[1];
            inputs.day.value = parts[2];
            inputs.month.value = parts[3];
            inputs.weekday.value = parts[4];
            updateCronOutput();
        }
    }

    // 5. Validation & Translation Logic
    function updateCronOutput() {
        const parts = [
            inputs.minute.value.trim(),
            inputs.hour.value.trim(),
            inputs.day.value.trim(),
            inputs.month.value.trim(),
            inputs.weekday.value.trim()
        ];

        // Reboot macro special check
        if (parts[0] === "@reboot") {
            inputs.hour.value = "";
            inputs.day.value = "";
            inputs.month.value = "";
            inputs.weekday.value = "";
            
            Object.values(fields).forEach(f => f.classList.remove("invalid"));
            
            const transText = currentLang === 'tr' ? `"Sistem başlangıcında / yeniden başlatmada."` : `"At startup / reboot."`;
            translationText.innerHTML = transText;
            translationText.classList.remove("invalid");
            
            executionList.innerHTML = `<li style="border-color: var(--accent)">${i18n[currentLang].rebootDesc}</li>`;
            liveCountdown.textContent = i18n[currentLang].rebootBadge;
            liveCountdown.style.background = "var(--accent-glow)";
            liveCountdown.style.color = "var(--accent)";
            liveCountdown.style.border = "1px solid var(--accent)";
            
            if (countdownInterval) clearInterval(countdownInterval);
            updateUrlHash(["@reboot", "", "", "", ""]);
            return;
        }

        // Validate each field individually
        let isAllValid = true;
        const validationResults = {
            minute: validateCronField(parts[0], "minute"),
            hour: validateCronField(parts[1], "hour"),
            day: validateCronField(parts[2], "day"),
            month: validateCronField(parts[3], "month"),
            weekday: validateCronField(parts[4], "weekday")
        };

        // Update UI borders based on validation results
        Object.keys(validationResults).forEach(key => {
            if (validationResults[key]) {
                fields[key].classList.remove("invalid");
            } else {
                fields[key].classList.add("invalid");
                isAllValid = false;
            }
        });

        // Sync with URL Hash
        updateUrlHash(parts);

        if (!isAllValid) {
            translationText.innerHTML = i18n[currentLang].invalidText;
            translationText.classList.add("invalid");
            executionList.innerHTML = `<li style="color: #ef4444; border-color: #ef4444;">${i18n[currentLang].invalidFields}</li>`;
            liveCountdown.textContent = i18n[currentLang].invalidSchedule;
            liveCountdown.style.background = "rgba(239, 68, 68, 0.08)";
            liveCountdown.style.color = "#ef4444";
            liveCountdown.style.border = "1px solid rgba(239, 68, 68, 0.2)";
            if (countdownInterval) clearInterval(countdownInterval);
            return;
        }

        // Generate full expression string
        const expression = parts.join(" ");

        try {
            // Get human readable translation from cronstrue
            let translation = cronstrue.toString(expression, { 
                locale: currentLang,
                use24HourTimeFormat: true 
            });
            
            // Format nicely
            translation = translation.charAt(0).toUpperCase() + translation.slice(1);
            if (!translation.endsWith(".")) {
                translation += ".";
            }
            
            translationText.innerHTML = `"${translation}"`;
            translationText.classList.remove("invalid");

            // Calculate next execution times using Croner
            const cronJob = new Cron(expression);
            const nextRuns = cronJob.nextRuns(5);
            
            // Render next run times
            executionList.innerHTML = "";
            nextRuns.forEach(runDate => {
                const dateStr = formatDate(runDate);
                const dayOfWeek = runDate.toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US', { weekday: 'short' });
                executionList.innerHTML += `
                    <li>
                        <span>${dateStr}</span>
                        <span style="opacity: 0.6; font-size: 0.75rem;">(${dayOfWeek})</span>
                    </li>
                `;
            });

            // Start live countdown ticker for the first next run
            startLiveCountdown(cronJob);

        } catch (err) {
            console.error(err);
            translationText.innerHTML = `${i18n[currentLang].calcFailed}: ${err.message}`;
            translationText.classList.add("invalid");
            executionList.innerHTML = `<li style="color: #ef4444; border-color: #ef4444;">${i18n[currentLang].calcFailed}</li>`;
            liveCountdown.textContent = "error";
            if (countdownInterval) clearInterval(countdownInterval);
        }
    }

    // Bulletproof validation using Croner test runs
    function validateCronField(value, fieldType) {
        if (value === null || value === undefined) return false;
        const val = value.trim();
        if (val === "") return false;
        if (val === "*") return true;

        // General character checks
        let allowedRegex = /^[0-9*,\-\/]+$/i;
        if (fieldType === 'month') allowedRegex = /^[0-9*,\-\/|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec]+$/i;
        if (fieldType === 'weekday') allowedRegex = /^[0-9*,\-\/|sun|mon|tue|wed|thu|fri|sat]+$/i;

        if (!allowedRegex.test(val)) return false;

        try {
            let mockExpr = "";
            if (fieldType === 'minute') mockExpr = `${val} * * * *`;
            else if (fieldType === 'hour') mockExpr = `* ${val} * * *`;
            else if (fieldType === 'day') mockExpr = `* * ${val} * *`;
            else if (fieldType === 'month') mockExpr = `* * * ${val} *`;
            else if (fieldType === 'weekday') mockExpr = `* * * * ${val}`;

            new Cron(mockExpr);
            return true;
        } catch (err) {
            return false;
        }
    }

    // Date formatting helper
    function formatDate(date) {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const hh = String(date.getHours()).padStart(2, '0');
        const min = String(date.getMinutes()).padStart(2, '0');
        const sec = String(date.getSeconds()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd} ${hh}:${min}:${sec}`;
    }

    // Real-time ticking countdown
    function startLiveCountdown(cronJob) {
        if (countdownInterval) clearInterval(countdownInterval);

        function tick() {
            const nextRun = cronJob.nextRun();
            if (!nextRun) {
                liveCountdown.textContent = i18n[currentLang].noFuture;
                return;
            }

            const now = new Date();
            const diffMs = nextRun - now;

            if (diffMs <= 0) {
                updateCronOutput();
                return;
            }

            const diffSec = Math.floor(diffMs / 1000);
            const days = Math.floor(diffSec / (3600 * 24));
            const hours = Math.floor((diffSec % (3600 * 24)) / 3600);
            const minutes = Math.floor((diffSec % 3600) / 60);
            const seconds = diffSec % 60;

            // Formatted string
            let countdownStr = i18n[currentLang].countdownPrefix;
            if (days > 0) countdownStr += `${days}${currentLang === 'tr' ? 'g' : 'd'} `;
            if (hours > 0 || days > 0) countdownStr += `${hours}${currentLang === 'tr' ? 's' : 'h'} `;
            countdownStr += `${String(minutes).padStart(2, '0')}${currentLang === 'tr' ? 'd' : 'm'} ${String(seconds).padStart(2, '0')}${currentLang === 'tr' ? 'sn' : 's'}`;

            liveCountdown.textContent = countdownStr;
            liveCountdown.style.background = "rgba(16, 185, 129, 0.08)";
            liveCountdown.style.color = "#10b981";
            liveCountdown.style.border = "1px solid rgba(16, 185, 129, 0.2)";
        }

        tick();
        countdownInterval = setInterval(tick, 1000);
    }

    // 6. Actions & Buttons handlers
    function generateRandomCron() {
        const ranges = {
            minute: ["*", "0", "15", "30", "*/5", "*/15", "*/10", "1-30", "0,30"],
            hour: ["*", "0", "12", "*/2", "*/6", "8-17", "9", "18"],
            day: ["*", "1", "15", "*/5", "1-15", "30"],
            month: ["*", "1", "6", "12", "*/3", "*/6", "JAN,JUN", "SEP-DEC"],
            weekday: ["*", "1-5", "0", "6", "MON-FRI", "SUN", "SAT,SUN"]
        };

        const randomItem = arr => arr[Math.floor(Math.random() * arr.length)];

        inputs.minute.value = randomItem(ranges.minute);
        inputs.hour.value = randomItem(ranges.hour);
        inputs.day.value = randomItem(ranges.day);
        inputs.month.value = randomItem(ranges.month);
        inputs.weekday.value = randomItem(ranges.weekday);

        updateCronOutput();
        setActiveField("minute");
    }

    function copyCronExpression() {
        const parts = [
            inputs.minute.value.trim(),
            inputs.hour.value.trim(),
            inputs.day.value.trim(),
            inputs.month.value.trim(),
            inputs.weekday.value.trim()
        ];
        
        const expression = parts.join(" ");
        navigator.clipboard.writeText(expression).then(() => {
            showCopySuccess(btnCopy, i18n[currentLang].copied);
        }).catch(err => {
            console.error("Failed to copy: ", err);
        });
    }

    function copyShareLink() {
        const shareUrl = window.location.href;
        navigator.clipboard.writeText(shareUrl).then(() => {
            showCopySuccess(btnShare, i18n[currentLang].linkCopied);
        }).catch(err => {
            console.error("Failed to copy link: ", err);
        });
    }

    function showCopySuccess(btn, successMsg) {
        const originalText = btn.querySelector("span").textContent;
        btn.querySelector("span").textContent = successMsg;
        btn.style.borderColor = "#10b981";
        btn.style.color = "#10b981";
        btn.style.background = "rgba(16, 185, 129, 0.08)";

        setTimeout(() => {
            btn.querySelector("span").textContent = originalText;
            btn.style.borderColor = "";
            btn.style.color = "";
            btn.style.background = "";
        }, 1500);
    }

    // 7. Theme Toggle Manager
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        
        const orb1 = document.querySelector(".orb-1");
        const orb2 = document.querySelector(".orb-2");
        if (newTheme === "light") {
            orb1.style.opacity = "0.08";
            orb2.style.opacity = "0.08";
        } else {
            orb1.style.opacity = "0.15";
            orb2.style.opacity = "0.15";
        }
    }
});
