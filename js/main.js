"use strict";

// 稳定的姓名、求职方向和界面文案沿用原来的中英文写法。
// 经常更新的资料与全部正文来自 cv-data.js。
const english = {
    skip: "Skip to resume",
    toolbar: "Resume tools",
    cvLabel: "CURRICULUM VITAE",
    languageLabel: "Choose a language",
    download: "Download CV as PDF",
    photoAlt: "Profile photo placeholder",
    photo: "PHOTO",
    name: "Mohan Li",
    job: "Target role: AI Full-Stack Engineer",
    footer: "Mohan Li · Curriculum Vitae"
};
const messages = {
    generating: { zh: "正在生成 PDF…", en: "Generating PDF…" },
    downloaded: { zh: "PDF 已生成，下载已开始。", en: "Your PDF is ready. The download has started." },
    failed: { zh: "PDF 生成失败，请重试。", en: "PDF generation failed. Please try again." },
    incomplete: { zh: "简历资料的中英文尚未填写完整，请补齐后再导出 PDF。", en: "Some resume content is missing a Chinese or English translation. Please complete it before exporting." },
    invalid: { zh: "简历资料未能加载，请检查资料文件。", en: "Resume content could not be loaded. Please check the data file." },
    missing: { zh: "[缺少中文]", en: "[English translation missing]" }
};
const translatedElements = [...document.querySelectorAll("[data-i18n]")];
const translatedAttributes = [...document.querySelectorAll("[data-i18n-aria]")];
const chineseText = new Map(translatedElements.map(element => [element, element.textContent]));
const chineseLabels = new Map(translatedAttributes.map(element => [element, element.getAttribute("aria-label")]));
const chineseDescription = document.querySelector('meta[name="description"]').content;
const languageButtons = [...document.querySelectorAll("[data-language]")];
const downloadButton = document.getElementById("download-button");
const downloadLabel = downloadButton.querySelector("span");
const downloadStatus = document.getElementById("download-status");
const contentWarning = document.getElementById("content-warning");
let currentLanguage = "zh";
let translationIssues = [];
let isGenerating = false;
let downloadState = "";
let pdfLibraryPromise;
let workExperience = { zh: "", en: "", dateKey: "" };

// 使用上海的日历日期计算，避免浏览器时区与夏令时影响天数和整月边界。
function getExperienceDuration(now = new Date(), config = CV_DATA.experience) {
    const startDate = config?.startDate;
    if (typeof startDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
        throw new Error("CV_DATA.experience.startDate must use YYYY-MM-DD.");
    }
    const start = new Date(`${startDate}T00:00:00Z`);
    if (!Number.isFinite(start.getTime()) || start.toISOString().slice(0, 10) !== startDate) {
        throw new Error("CV_DATA.experience.startDate is not a valid date.");
    }
    if (!["yearsMonths", "decimalYears"].includes(config.format)) {
        throw new Error("CV_DATA.experience.format must be yearsMonths or decimalYears.");
    }
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(now);
    const value = type => Number(parts.find(part => part.type === type).value);
    const year = value("year");
    const month = value("month");
    const day = value("day");
    const dateKey = `${year}-${month}-${day}`;
    const days = Math.max(0, (Date.UTC(year, month - 1, day) - start.getTime()) / 86400000);
    if (config.format === "decimalYears") {
        const years = (days / 365.25).toFixed(2);
        return { zh: `${years}年`, en: `${years} ${Number(years) === 1 ? "year" : "years"}`, dateKey };
    }
    const totalMonths = Math.max(0,
        (year - start.getUTCFullYear()) * 12 + month - (start.getUTCMonth() + 1)
        - (day < start.getUTCDate() ? 1 : 0)
    );
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const zh = [];
    const en = [];
    if (years) {
        zh.push(`${years}年`);
        en.push(`${years} ${years === 1 ? "year" : "years"}`);
    }
    if (months) {
        zh.push(`${months}个月`);
        en.push(`${months} ${months === 1 ? "month" : "months"}`);
    }
    return { zh: zh.join("") || "不足1个月", en: en.join(" ") || "less than 1 month", dateKey };
}

// 页面保持打开或从后台返回时，跨日后更新；PDF 生成期间保留当前快照。
function refreshExperience() {
    if (!isGenerating && getExperienceDuration().dateKey !== workExperience.dateKey) renderResume();
}

// 校验实际使用的每个双语字段；错误路径会输出到控制台，方便定位。
function validateData(data) {
    getExperienceDuration(new Date(), data.experience);
    const issues = [];
    function text(value, path) {
        for (const language of ["zh", "en"]) {
            if (typeof value?.[language] !== "string" || !value[language].trim()) {
                issues.push(`${path}.${language}`);
            }
        }
    }
    function array(value, path) {
        if (!Array.isArray(value)) throw new Error(`${path} must be an array.`);
        return value;
    }
    function bullets(value, path) {
        array(value, path).forEach((item, index) => text(item, `${path}[${index}]`));
    }
    text(data.salary, "CV_DATA.salary");
    array(data.profile, "CV_DATA.profile").forEach((item, index) => {
        text(item.label, `CV_DATA.profile[${index}].label`);
        text(item.value, `CV_DATA.profile[${index}].value`);
    });
    array(data.sections, "CV_DATA.sections").forEach((section, sectionIndex) => {
        const path = `CV_DATA.sections[${sectionIndex}]`;
        text(section.title, `${path}.title`);
        switch (section.type) {
            case "list":
                bullets(section.items, `${path}.items`);
                break;
            case "education":
            case "experience":
                array(section.entries, `${path}.entries`).forEach((entry, entryIndex) => {
                    const entryPath = `${path}.entries[${entryIndex}]`;
                    const fields = section.type === "education" ? ["school", "major", "degree", "period"] : ["title", "period"];
                    fields.forEach(field => text(entry[field], `${entryPath}.${field}`));
                    for (const field of ["company", "context"]) {
                        if (field in entry) text(entry[field], `${entryPath}.${field}`);
                    }
                    if (section.type === "experience") bullets(entry.bullets, `${entryPath}.bullets`);
                });
                break;
            case "skills":
                array(section.groups, `${path}.groups`).forEach((group, groupIndex) => {
                    const groupPath = `${path}.groups[${groupIndex}]`;
                    text(group.label, `${groupPath}.label`);
                    array(group.items, `${groupPath}.items`).forEach((item, itemIndex) => {
                        text(item.text, `${groupPath}.items[${itemIndex}].text`);
                        if ("badge" in item) text(item.badge, `${groupPath}.items[${itemIndex}].badge`);
                    });
                });
                break;
            case "portfolio":
                array(section.entries, `${path}.entries`).forEach((entry, entryIndex) => {
                    text(entry.label, `${path}.entries[${entryIndex}].label`);
                    bullets(entry.bullets, `${path}.entries[${entryIndex}].bullets`);
                });
                break;
            default:
                throw new Error(`${path}.type is not supported: ${section.type}`);
        }
    });
    return issues;
}

function localize(value) {
    const text = value?.[currentLanguage];
    if (typeof text === "string" && text.trim()) return text.replaceAll("{experience}", workExperience[currentLanguage]);
    const fallback = value?.[currentLanguage === "zh" ? "en" : "zh"] || "";
    return `${messages.missing[currentLanguage]} ${fallback}`.trim().replaceAll("{experience}", workExperience[currentLanguage]);
}

function element(tag, className = "", text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function link(href, className, text) {
    // 正文使用 textContent，链接只接受网页、电话和邮件协议。
    if (!/^(https?:|mailto:|tel:)/i.test(href)) throw new Error(`Unsupported link: ${href}`);
    const node = element("a", className, text);
    node.href = href;
    if (/^https?:/i.test(href)) {
        node.target = "_blank";
        node.rel = "noopener noreferrer";
    }
    return node;
}

function renderBullets(items) {
    const list = element("ul", "detail-list");
    items.forEach(item => list.append(element("li", "", localize(item))));
    return list;
}

function renderSection(data, index) {
    const section = element("section", `resume-section ${data.type}`);
    const title = element("h2", "", localize(data.title));
    title.id = `section-title-${index}`;
    section.setAttribute("aria-labelledby", title.id);
    section.append(title);

    switch (data.type) {
        case "list":
            section.append(renderBullets(data.items));
            break;
        case "education":
            data.entries.forEach(entry => {
                const row = element("div", "entry-heading education-row");
                row.append(element("h3", "", localize(entry.school)), element("p", "", localize(entry.major)), element("p", "", localize(entry.degree)), element("p", "entry-date", localize(entry.period)));
                section.append(row);
            });
            break;
        case "experience":
            data.entries.forEach(entry => {
                const article = element("article", "project");
                const heading = element("div", "entry-heading");
                heading.append(element("h3", "", localize(entry.title)));
                if (entry.company) heading.append(element("p", "", localize(entry.company)));
                heading.append(element("p", "entry-date", localize(entry.period)));
                article.append(heading);
                if (entry.context) article.append(element("p", "project-context", localize(entry.context)));
                article.append(renderBullets(entry.bullets));
                section.append(article);
            });
            break;
        case "skills": {
            const list = element("dl", "skills-list");
            data.groups.forEach(group => {
                const row = element("div");
                const items = element("dd", "skill-items");
                group.items.forEach(item => {
                    const span = element("span", "", localize(item.text));
                    if (item.badge) {
                        span.append(document.createTextNode(" "), element("small", "", localize(item.badge)));
                    }
                    items.append(span);
                });
                row.append(element("dt", "", localize(group.label)), items);
                list.append(row);
            });
            section.append(list);
            break;
        }
        case "portfolio":
            data.entries.forEach(entry => {
                const article = element("article", "portfolio-entry");
                article.append(link(entry.url, "portfolio-link", localize(entry.label)), renderBullets(entry.bullets));
                section.append(article);
            });
            break;
    }
    return section;
}

function renderResume() {
    workExperience = getExperienceDuration();
    document.getElementById("salary").textContent = localize(CV_DATA.salary);
    const details = document.createDocumentFragment();
    CV_DATA.profile.forEach(item => {
        const row = element("div", item.fullWidth ? "email" : "");
        const value = element("dd");
        if (item.href) value.append(link(item.href, "", localize(item.value)));
        else value.textContent = localize(item.value);
        row.append(element("dt", "", localize(item.label)), value);
        details.append(row);
    });
    document.getElementById("profile-details").replaceChildren(details);
    document.getElementById("resume-body").replaceChildren(...CV_DATA.sections.map(renderSection));
}

function updateDownloadStatus() {
    downloadLabel.textContent = isGenerating ? messages.generating[currentLanguage] : (currentLanguage === "en" ? english.download : chineseText.get(downloadLabel));
    downloadButton.disabled = isGenerating || translationIssues.length > 0;
    downloadButton.setAttribute("aria-busy", String(isGenerating));
    downloadStatus.hidden = !downloadState;
    downloadStatus.textContent = downloadState ? messages[downloadState][currentLanguage] : "";
    downloadStatus.classList.toggle("is-error", downloadState === "failed");
}

function setLanguage(language) {
    currentLanguage = language === "en" ? "en" : "zh";
    const isEnglish = currentLanguage === "en";
    translatedElements.forEach(node => {
        node.textContent = isEnglish ? english[node.getAttribute("data-i18n")] : chineseText.get(node);
    });
    translatedAttributes.forEach(node => {
        node.setAttribute("aria-label", isEnglish ? english[node.getAttribute("data-i18n-aria")] : chineseLabels.get(node));
    });
    document.documentElement.lang = isEnglish ? "en" : "zh-CN";
    document.title = isEnglish ? "Mohan Li | AI Full-Stack Engineer Resume" : "李沫寒｜AI 全栈工程师简历";
    document.querySelector('meta[name="description"]').content = isEnglish
        ? "Mohan Li's AI full-stack engineer resume: enterprise agent planning and framework design, tool calling, vector retrieval, PHP / Node.js backends and Vue3 / TypeScript frontends."
        : chineseDescription;
    languageButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage)));
    renderResume();
    contentWarning.hidden = translationIssues.length === 0;
    contentWarning.textContent = translationIssues.length ? messages.incomplete[currentLanguage] : "";
    document.getElementById("language-status").textContent = isEnglish ? "Resume language: English" : "简历语言已切换为中文";
    downloadState = "";
    updateDownloadStatus();
    try { localStorage.setItem("cv-language", currentLanguage); } catch { /* Storage is optional. */ }
}

// 公开 npm 包的固定版本，随仓库保存；仅在第一次下载时加载。
// 包含 html2canvas 和 jsPDF，不需要 npm 安装、构建或服务端转换。
function loadPdfLibrary() {
    if (typeof window.html2pdf === "function") return Promise.resolve();
    if (!pdfLibraryPromise) {
        pdfLibraryPromise = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "assets/vendor/html2pdf-0.14.0.bundle.min.js";
            script.onload = () => {
                if (typeof window.html2pdf === "function") resolve();
                else {
                    script.remove();
                    reject(new Error("html2pdf did not initialize."));
                }
            };
            script.onerror = () => {
                script.remove();
                reject(new Error("Unable to load the PDF library."));
            };
            document.head.append(script);
        }).catch(error => {
            pdfLibraryPromise = undefined;
            throw error;
        });
    }
    return pdfLibraryPromise;
}

async function downloadPdf() {
    if (isGenerating || translationIssues.length) return;
    refreshExperience();
    isGenerating = true;
    downloadState = "generating";
    languageButtons.forEach(button => { button.disabled = true; });
    updateDownloadStatus();
    let stage;
    try {
        await loadPdfLibrary();
        // 独立副本固定为 A4 桌面宽度，手机导出也保持相同排版。
        stage = element("div", "pdf-stage");
        stage.setAttribute("aria-hidden", "true");
        const source = document.getElementById("resume").cloneNode(true);
        source.classList.add("pdf-export");
        source.removeAttribute("id");
        source.removeAttribute("tabindex");
        source.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
        source.querySelectorAll("[aria-labelledby]").forEach(node => node.removeAttribute("aria-labelledby"));
        // 导出时将经历章节标题与首个项目放在一起，避免标题单独留在页尾。
        source.querySelectorAll(".resume-section.experience").forEach(section => {
            const heading = section.querySelector("h2");
            const firstProject = section.querySelector(".project");
            if (!heading || !firstProject) return;
            const lead = element("div", "pdf-experience-lead");
            section.insertBefore(lead, heading);
            lead.append(heading, firstProject);
        });
        stage.append(source);
        document.body.append(stage);
        await document.fonts.ready;
        await Promise.all([...source.querySelectorAll("img")].map(image => image.decode()));
        const filename = currentLanguage === "en" ? "Mohan_Li_CV_EN.pdf" : "李沫寒_简历_中文.pdf";
        await window.html2pdf().set({
            filename,
            margin: [8, 0, 8, 0],
            image: { type: "png" },
            enableLinks: true,
            html2canvas: { scale: 2, windowWidth: 794, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff", useCORS: true, logging: false },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait", compress: true },
            pagebreak: { mode: ["css"], avoid: [".profile", ".entry-heading", ".detail-list li", ".skills-list > div", "h2"] }
        }).from(source).save();
        downloadState = "downloaded";
    } catch (error) {
        console.error("PDF export failed:", error);
        downloadState = "failed";
    } finally {
        stage?.remove();
        isGenerating = false;
        languageButtons.forEach(button => { button.disabled = false; });
        updateDownloadStatus();
    }
}

try {
    translationIssues = validateData(CV_DATA);
    if (translationIssues.length) console.error("Missing translations in js/cv-data.js:", translationIssues);
    let preferredLanguage = "zh";
    try { preferredLanguage = localStorage.getItem("cv-language") || "zh"; } catch { /* Default to Chinese. */ }
    setLanguage(preferredLanguage);
    languageButtons.forEach(button => button.addEventListener("click", () => {
        if (!isGenerating) setLanguage(button.dataset.language);
    }));
    downloadButton.addEventListener("click", downloadPdf);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) refreshExperience();
    });
    window.setInterval(refreshExperience, 60_000);
    document.querySelector(".language-switch").hidden = false;
    downloadButton.hidden = false;
} catch (error) {
    contentWarning.hidden = false;
    contentWarning.textContent = messages.invalid[currentLanguage];
    console.error("Invalid CV data:", error);
}
