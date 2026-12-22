# 李沫寒 / Mohan Li · CV

原生 HTML、CSS 和 JavaScript，无框架、无需构建。参考原 PDF 的蓝色信息栏、圆角、字体层级与分隔线，支持中英文切换和浏览器内生成 PDF。

## 使用

直接用浏览器打开 `index.html`，也可使用 VS Code Live Server。默认显示中文，浏览器允许时会记住上次选择的语言。

页面主要操作只有语言切换和 PDF 下载。下载的是**当前语言、当前资料生成的 PDF**，不会下载 `assets` 中的旧原稿。手机端导出也会使用固定的 A4 桌面版式。

## 日常修改

经常更新的资料统一维护在 **`js/cv-data.js` 的 `const CV_DATA`** 中：

- `salary`：薪资期望。
- `experience`：工作年限的起始日期和显示格式，页头与专业概述共用同一结果。
- `profile`：年龄、工作年限、在职状态、联系方式等个人资料。
- `sections`：正文各章节。移动章节对象即可调整章节顺序。
- 每个章节内的 `entries`、`items`、`bullets`、`groups` 也按数组顺序显示。复制、删除或移动同级对象即可增删和排序，无需编号，不必修改 HTML 或渲染脚本。

每段中英文放在同一个对象中，例如一条经历描述：

```js
{
  zh: "负责企业平台的前端开发与维护。",
  en: "Develop and maintain the frontend of enterprise platforms."
}
```

即使两个语言的内容相同（如数字、日期或技术名称），也保留 `zh` 和 `en` 两个字段，以便统一校验。缺少一项、留空或只填空格时，页面会提示资料不完整，控制台会列出具体字段路径，补齐前禁用 PDF 导出。缺少译文的段落会明确标记，不会悄悄混用语言。

`sections` 支持以下排版类型：

| type | 用途 | 内容数组 |
| --- | --- | --- |
| `list` | 个人优势、补充说明 | `items`：双语段落 |
| `education` | 教育经历 | `entries`：`school`、`major`、`degree`、`period` |
| `experience` | 工作或项目经历 | `entries`：`title`、`period`、`bullets`，可加 `company`、`context` |
| `skills` | 技能、语言、证书 | `groups`：`label` 和 `items`；每项有 `text`，可加 `badge` |
| `portfolio` | 作品链接及说明 | `entries`：`url`、`label`、`bullets` |

姓名、求职方向及按钮、无障碍标签等稳定内容仍放在 `index.html` 与 `js/main.js` 的 `english` 中。年龄、履历日期和项目状态仍手动维护。

工作年限从 `experience.startDate`（当前为 `2024-09-18`）计算至浏览器当时的上海日期，中英文文本中的 `{experience}` 会自动替换。默认 `format: "yearsMonths"` 按完整日历月显示，例如 `2026-12-04` 显示“2年2个月 / 2 years 2 months”，到 `2026-12-18` 才增加一个月，不将未满月的天数进位。

如需小数年，将 `experience.format` 改为 `"decimalYears"`：按实际日历天数除以 `365.25`，保留两位小数。起始日期当天计为 0 天；`2026-12-04` 为 `2.21年 / 2.21 years`。

打开页面、切换语言、页面跨日及返回前台时会更新，下载 PDF 前也会更新。日期只读取浏览器时钟，不需要后端；浏览器时钟需要正确。

## PDF 导出

使用 [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) **0.14.0**，其 bundle 包含 html2canvas 和 jsPDF。固定版本及许可证保存在 `assets/vendor/`，第一次点击下载时才加载，不需要安装 npm 包，也不需要转换服务或上传简历。

生成期间显示进度提示并暂时禁用重复下载和语言切换。失败时显示提示，可重新点击下载。中文文件名为 `李沫寒_简历_中文.pdf`，英文文件名为 `Mohan_Li_CV_EN.pdf`。

该库通过图片保留网页外观，**PDF 正文无法直接选中或搜索**。需要可选择文字的 PDF 时，可使用浏览器自带的“打印 → 另存为 PDF”；页面保留了 A4 打印样式。链接会由导出库添加为 PDF 链接。

## 文件

```text
index.html              页面外壳、姓名、求职方向、固定中文文案
js/cv-data.js           经常修改的资料及正文，中英文成对保存
js/main.js              固定英文文案、校验、渲染、语言切换、PDF 导出
css/style.css           桌面、手机、PDF 导出与打印样式
assets/vendor/          固定版本的第三方 PDF 库及许可证
assets/CV_李沫寒.pdf     最初参考原稿，不参与导出
assets/favicon.svg      站点图标
```

资料由 JavaScript 加载，禁用 JavaScript 时会显示启用提示。

## 替换照片

将照片存为 `assets/photo.jpg`，把 `index.html` 中 `.photo-placeholder` 整个元素替换为旁边注释中的 `<img>`。已有尺寸、圆角与裁切样式，导出 PDF 时也会包含照片。建议使用仓库内的本地图片。

## GitHub Pages

推送代码后，在仓库 **Settings → Pages** 中选择从分支部署，分支选 `main`，目录选 `/ (root)`。资源使用相对路径，不需要生成 `dist`。部署时请一并保留 `assets/vendor/`。

此仓库包含本人授权展示的姓名、联系方式和履历，最初参考 PDF 也在公开资源目录中。
