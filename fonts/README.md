# MathForge 字體選集

**[開啟試字與下載頁](https://euricotalavan.github.io/mathforge-scratch/fonts/)** ｜ [看一頁微積分講義](sample.pdf) ｜ [XeLaTeX 原始碼](sample.tex) ｜ [來源、版本與 SHA-256](catalog.json)

44 個字體家族，共 76 個上游原版字型檔，約 123 MB。17 個家族提供可變字重。此目錄獨立運作，不會改動主站或 KaTeX。試字頁先顯示實際排印的字樣，選定字體才載入相應檔案。輸入的試字內容只留在當頁記憶體。

## 怎麼選

| 用途 | 繁中 | 西文 | 公式或程式 |
| --- | --- | --- | --- |
| 數學講義 | Noto Serif TC | Libertinus Serif | Libertinus Math |
| 期刊、論文 | Noto Serif TC | STIX Two Text | STIX Two Math |
| 古典風格的書稿 | 源雲明體 TW | EB Garamond | Garamond Math |
| 互動教材 | 粉圓 | Nunito | Noto Sans Math |
| 簡報與字幕 | Noto Sans TC | Inter | IBM Plex Math |
| 手寫旁註 | 芫荽 | Caveat | JetBrains Mono |

中文手寫、簡中書法和標題字的字集可能比較小。試排專有名詞時留意缺字，瀏覽器有時會自動補用其他字體。數學區的 6 個家族共 7 檔都具備 OpenType MATH 表，已用 XeLaTeX 測過基本公式。原站的 KaTeX 保留專用字型。

## 取用

- **手機、平板或電腦**　打開試字頁，點字樣可輸入自己的文字、選款式和調字級。按「下載字體包」可取得單一家族，頁首可下載全套。ZIP 裡的字型檔都已還原，另附授權與來源紀錄。
- **已經有這個 Git 專案**　在本目錄執行 `python3 restore.py`。源雲明體 TW 和霞鶩文楷 TC 在 Git 內各分為兩段，腳本只在缺少原檔時合併，並校驗全部字體與授權的 SHA-256。只檢查可加 `--check`。使用 Python 3.8 以上，無須額外套件。
- **本機試字**　在本目錄執行 `python3 -m http.server 8000 --bind 127.0.0.1`，再開啟 [localhost:8000](http://localhost:8000/)。直接雙擊 HTML 可能被瀏覽器阻擋讀取目錄。
- **XeLaTeX**　在本目錄或全套 ZIP 的根目錄執行 `xelatex sample.tex`。範例直接引用字型檔，內文用 Libertinus Serif，中文用 Noto Serif TC，公式用 STIX Two Math。已安裝字體的軟體亦可直接選用。可變字型的軸支援依軟體而異。

## 授權

本目錄收錄的字型採 [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)，可用於商業出版、影片、簡報、網站或應用程式。用這些字體製作的作品可自行決定授權。請勿單獨販售字型檔。再散布字型時請一併保留同資料夾的版權聲明、授權全文及其他署名資料，並維持字型的 OFL 授權。修改字型前請查看各家保留字體名稱的條款及 [OFL FAQ](https://openfontlicense.org/ofl-faq/)。

原始字型內容未經轉檔或刪字。個別上游授權檔在本目錄統一命名為 OFL.txt，對照表保留原檔名與固定版本的連結。少數授權檔只含條文，該資料夾另附從字型讀出的聲明。使用的字重、字形和版本詳見 [catalog.json](catalog.json)。

## 收藏目錄

### 繁體中文

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [Noto Serif TC](hant/notoseriftc/) | 2 | 繁中明體，適合需要連讀好幾頁的證明。 |
| [芫荽](hant/iansui/) | 1 | 筆畫像一筆一筆寫在方格紙上，可用在提問與旁註。 |
| [粉圓](hant/huninn/) | 1 | 轉角圓潤，適合互動教材的按鈕與短標題。 |
| [辰宇落雁 等寬版](hant/chenyu/) | 1 | 細筆手寫感，適合扉頁題字。字集較小，請先試字。 |
| [源雲明體 TW](hant/genwan/) | 1 | 筆畫末端柔和，適合章首頁與散文引句。 |
| [Noto Sans TC](hant/notosanstc/) | 2 | 筆畫清楚，表格、字幕與介面都好用。 |
| [霞鶩文楷 TC](hant/lxgwwenkaitc/) | 1 | 帶楷書筆意的印刷字，適合課文引言和閱讀小品。 |
| [內海字體 Lite](hant/naikai/) | 1 | 有手寫的停頓感，可用於圖解或便條。精簡版請先試字。 |

### 數學公式

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [STIX Two Math](math/stixtwomath/) | 1 | 搭配 STIX Two Text，適合有大量符號的論文。 |
| [Libertinus Math](math/libertinusmath/) | 1 | 配 Libertinus Serif，讓定理和內文的筆畫接得起來。 |
| [Garamond Math](math/garamondmath/) | 1 | 配 EB Garamond，古典斜體適合數學書的行內公式。 |
| [XITS Math](math/xitsmath/) | 2 | 有一般和粗體兩種，適合投影片中需要強調的公式。 |
| [IBM Plex Math](math/ibmplexmath/) | 1 | 幾何感明顯，適合技術文件、圖表與講座投影片。 |
| [Noto Sans Math](math/notosansmath/) | 1 | 無襯線的公式字，適合搭配黑體做螢幕教材。 |

### 西文襯線

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [Libertinus Serif](serif/libertinusserif/) | 6 | 六款靜態字型，方便在 LaTeX 分出正文、定理與證明。 |
| [STIX Two Text](serif/stixtwotext/) | 2 | 小字仍有清晰的字腔，搭配同系數學字體排論文。 |
| [EB Garamond](serif/ebgaramond/) | 2 | 古典的斜體和收筆，適合人文氣息較重的書稿。 |
| [Literata](serif/literata/) | 2 | 適合平板長文閱讀，標題與小字可分開調整。 |
| [Lora](serif/lora/) | 2 | 筆鋒帶有書寫感，適合短文、引言或專欄。 |
| [Source Serif 4](serif/sourceserif4/) | 2 | 粗細和光學尺寸都能調，適合層級多的長篇文章。 |
| [XITS](serif/xits/) | 4 | 字面緊湊，搭配 XITS Math 可排雙欄技術文件。 |

### 無襯線

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [Inter](sans/inter/) | 2 | 中小尺寸清晰，適合按鈕、選單和數據表格。 |
| [Space Grotesk](sans/spacegrotesk/) | 1 | 筆畫切角鮮明，可用於科普影片和互動圖說。 |
| [Manrope](sans/manrope/) | 1 | 幾何結構簡潔，適合簡報標題與網站導覽。 |
| [Nunito](sans/nunito/) | 2 | 圓頭筆畫親切，搭配粉圓做雙語教學介面。 |
| [Atkinson Hyperlegible Next](sans/atkinsonhyperlegiblenext/) | 2 | 容易辨別 I、l、1 與 O、0，適合題號和操作指引。 |
| [Libertinus Sans](sans/libertinussans/) | 3 | 與同系襯線字搭配，用在例題標籤與圖說。 |

### 封面標題

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [Fraunces](display/fraunces/) | 2 | 粗細、軟硬與字形變化都能調，適合封面大字。 |
| [Bodoni Moda](display/bodonimoda/) | 2 | 粗細對比強，留足空白，適合大尺寸書名。 |
| [Cormorant Garamond](display/cormorantgaramond/) | 2 | 修長的襯線字，適合卷名、章名與扉頁。 |
| [Syne](display/syne/) | 1 | 粗體橫向舒展，可用於展覽海報與片頭。 |
| [Archivo Black](display/archivoblack/) | 1 | 筆畫厚重，適合影片縮圖與短標。 |
| [Bebas Neue](display/bebasneue/) | 1 | 窄身大寫字，適合章節編號和直式海報。 |
| [DM Serif Display](display/dmserifdisplay/) | 2 | 有醒目的襯線與飽滿弧線，適合專欄標題。 |
| [Caprasimo](display/caprasimo/) | 1 | 字面厚實又帶弧度，適合活潑的活動標題。 |

### 等寬程式

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [JetBrains Mono](mono/jetbrainsmono/) | 2 | 程式連字與分明的數字，適合編輯器和演算法。 |
| [IBM Plex Mono](mono/ibmplexmono/) | 4 | 規整的字寬，適合程式區塊、終端輸出與表格。 |
| [Space Mono](mono/spacemono/) | 4 | 辨識度高的等寬字，適合海報日期和編號。 |
| [Libertinus Mono](mono/libertinusmono/) | 1 | 搭配 Libertinus Serif 做行內指令或檔名。 |

### 英文手寫

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [Caveat](script/caveat/) | 1 | 自然的英文手寫字，適合板書補充和箭頭旁的說明。 |
| [Dancing Script](script/dancingscript/) | 1 | 連筆有高低起伏，可做短句與章節開場。 |
| [Sacramento](script/sacramento/) | 1 | 細長的英文連筆，適合落款與邀請卡。 |

### 簡中書法

| 字體 | 檔數 | 建議用法 |
| --- | ---: | --- |
| [馬善政毛筆字](hans/mashanzheng/) | 1 | 筆畫厚，適合簡中海報或短句題字。 |
| [志莽行書](hans/zhimangxing/) | 1 | 筆勢流動，適合簡中封面大字。 |
