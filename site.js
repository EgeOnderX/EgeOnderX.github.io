/* Shared: theme, language, New Year extras */
(() => {
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const langs = ['en', 'tr', 'de', 'zh'];
  // key = English text, value = [tr, de, zh]
  const T = {
    "Ultra Realistic Physics Simulator": ["Ultra Gerçekçi Fizik Simülatörü", "Ultrarealistischer Physiksimulator", "超真实物理模拟器"],
    "Random Things": ["Rastgele Şeyler", "Zufälliges", "随便看看"], "Search...": ["Ara...", "Suchen...", "搜索..."], "Follow": ["Takip et", "Folgen", "关注"],
    "Color Palette": ["Renk Paleti", "Farbpalette", "调色板"], "Click a color to copy it.": ["Kopyalamak için renge tıkla.", "Zum Kopieren auf eine Farbe klicken.", "点击颜色即可复制。"], "Generate": ["Üret", "Erzeugen", "生成"], "Follower Manager": ["Takipçi Yöneticisi", "Follower-Verwaltung", "关注管理器"],
    "Chain reaction": ["Zincirleme tepki", "Kettenreaktion", "连锁反应"],
    "Roll snowballs": ["Kartopu yuvarla", "Schneebälle rollen", "滚雪球"], "Press to make a small snowball, then roll it on the snow to grow it. Release with a swipe to throw.": ["Basıp küçük bir kartopu yap, büyütmek için karda yuvarla. Fırlatmak için savurup bırak.", "Drücken für einen kleinen Schneeball, zum Vergrößern im Schnee rollen. Mit Schwung loslassen zum Werfen.", "按下生成小雪球，在雪地上滚动使它变大，甩动后松开即可投掷。"],
    "Snow Workshop": ["Kar Atölyesi", "Schneewerkstatt", "雪之工坊"], "Snowball": ["Kartopu", "Schneeball", "雪球"], "Move and throw": ["Taşı ve fırlat", "Bewegen und werfen", "移动和投掷"], "Decorate snowman": ["Kardan adamı süsle", "Schneemann schmücken", "装饰雪人"], "Clear": ["Temizle", "Leeren", "清空"], "Hold to pack a snowball, then release. Touching balls stick; hard hits break them.": ["Basılı tutup kartopu yap, sonra bırak. Değen toplar yapışır; sert darbeler parçalar.", "Gedrückt halten, um einen Schneeball zu formen, dann loslassen. Bälle haften; harte Treffer zerbrechen sie.", "按住捏雪球，然后松开。相碰的雪球会粘住，猛烈撞击会碎裂。"], "Latest releases": ["Son sürümler", "Neueste Releases", "最新发布"], "Recently updated": ["Son güncellenenler", "Kürzlich aktualisiert", "最近更新"], "Show more": ["Daha fazla göster", "Mehr anzeigen", "显示更多"], "downloads": ["indirme", "Downloads", "次下载"],
    "The token must belong to the username you entered.":["Token, girdiğiniz kullanıcı adına ait olmalı.","Das Token muss zum eingegebenen Benutzernamen gehören.","令牌必须属于所输入的用户名。"],
    "Default English Dictionary (dumbgpt.brain) loaded and merged successfully!": ["Varsayılan sözlük yüklendi.", "Wörterbuch geladen.", "默认词库加载成功。"], "Custom Brain file imported and merged successfully!": ["Bellek dosyası içe aktarıldı.", "Brain-Datei importiert.", "记忆文件导入成功。"], "Failed to load 'dumbgpt.brain'. Ensure the file exists and you are running via a web server.": ["'dumbgpt.brain' yüklenemedi. Dosyayı ve web sunucusunu kontrol edin.", "'dumbgpt.brain' konnte nicht geladen werden.", "无法加载 dumbgpt.brain。"], "Failed to parse the brain file. Ensure it is a valid JSON format.": ["Dosya okunamadı. Geçerli JSON olmalı.", "Datei ist kein gültiges JSON.", "文件不是有效的 JSON。"],
    "Pocket computers & retro hardware": ["Cep bilgisayarları ve retro donanım", "Taschencomputer & Retro-Hardware", "掌上电脑与复古硬件"], "Arduino, ESP32, and embedded systems": ["Arduino, ESP32 ve gömülü sistemler", "Arduino, ESP32 und Embedded-Systeme", "Arduino、ESP32 与嵌入式系统"], "Windows kernel & Linux distributions": ["Windows çekirdeği ve Linux dağıtımları", "Windows-Kernel & Linux-Distributionen", "Windows 内核与 Linux 发行版"], "Electrical & electronic systems": ["Elektrik ve elektronik sistemler", "Elektrik & Elektronik", "电气与电子系统"], "Physics & chemistry": ["Fizik ve kimya", "Physik & Chemie", "物理与化学"], "Artificial intelligence": ["Yapay zekâ", "Künstliche Intelligenz", "人工智能"], "HTML and HTA scripting": ["HTML ve HTA betikleri", "HTML- und HTA-Skripting", "HTML 与 HTA 脚本"], "Systems-level programming": ["Sistem seviyesi programlama", "Systemprogrammierung", "系统级编程"], "Building ARM-compatible .exe applications for Windows Mobile": ["Windows Mobile için ARM uyumlu .exe uygulamaları geliştirme", "ARM-kompatible .exe-Programme für Windows Mobile", "为 Windows Mobile 开发 ARM .exe 程序"], "OS: Windows 11 & Linux Mint (dual boot) + MS-DOS bootable flash drive": ["İşletim sistemi: Windows 11 ve Linux Mint (çift önyükleme) + MS-DOS USB", "Betriebssystem: Windows 11 & Linux Mint (Dual-Boot) + MS-DOS-Stick", "系统：Windows 11 与 Linux Mint（双启动）+ MS-DOS 启动盘"], "CPU: Intel Core i7 13th Gen (16 cores / 20 threads)": ["İşlemci: Intel Core i7 13. nesil (16 çekirdek / 20 iş parçacığı)", "CPU: Intel Core i7 13. Gen (16 Kerne / 20 Threads)", "处理器：第 13 代 Intel Core i7（16 核 / 20 线程）"], "Storage: 1 TB NVMe SSD": ["Depolama: 1 TB NVMe SSD", "Speicher: 1 TB NVMe SSD", "存储：1 TB NVMe 固态硬盘"], "GPU: NVIDIA RTX 4050 (Laptop GPU)": ["Ekran kartı: NVIDIA RTX 4050 (dizüstü)", "Grafik: NVIDIA RTX 4050 (Laptop)", "显卡：NVIDIA RTX 4050（笔记本）"], "Editor: Visual Studio 2005 and 2022, Python IDLE": ["Editör: Visual Studio 2005 ve 2022, Python IDLE", "Editor: Visual Studio 2005 und 2022, Python IDLE", "编辑器：Visual Studio 2005 与 2022、Python IDLE"], "© 2025–2026 Ege Önder. All rights reserved.": ["© 2025–2026 Ege Önder. Tüm hakları saklıdır.", "© 2025–2026 Ege Önder. Alle Rechte vorbehalten.", "© 2025–2026 Ege Önder 版权所有。"], "This website and all content, design, images, and code are the exclusive property of Ege Önder.": ["Bu sitedeki tüm içerik, tasarım, görsel ve kodlar yalnızca Ege Önder'e aittir.", "Alle Inhalte, Designs, Bilder und Codes dieser Website sind Eigentum von Ege Önder.", "本网站的全部内容、设计、图片和代码归 Ege Önder 所有。"], "No part of this website may be copied, modified, distributed, or used without express written permission.": ["Açık yazılı izin olmadan hiçbir bölümü kopyalanamaz, değiştirilemez, dağıtılamaz veya kullanılamaz.", "Ohne ausdrückliche schriftliche Genehmigung darf nichts kopiert, geändert, verbreitet oder genutzt werden.", "未经明确书面许可，不得复制、修改、分发或使用。"], "Loading projects...": ["Projeler yükleniyor...", "Projekte werden geladen...", "正在加载项目..."], "Help": ["Yardım", "Hilfe", "帮助"], "Welcome to Microslop": ["Microslop'a hoş geldiniz", "Willkommen bei Microslop", "欢迎来到 Microslop"], "The future of nonsense technology.": ["Saçma teknolojinin geleceği.", "Die Zukunft der Unsinnstechnik.", "无厘头科技的未来。"], "Buy Xbox Slop Edition now!": ["Xbox Slop Edition'ı hemen al!", "Jetzt die Xbox Slop Edition kaufen!", "立即购买 Xbox Slop 版！"], "Introducing Microslop Copilot – the future of slop programs!": ["Microslop Copilot karşınızda: slop programların geleceği!", "Microslop Copilot: die Zukunft der Slop-Programme!", "Microslop Copilot 登场：垃圾软件的未来！"], "Download Microslop Winslop 11": ["Microslop Winslop 11'i İndir", "Microslop Winslop 11 herunterladen", "下载 Microslop Winslop 11"], "Download Now": ["Şimdi İndir", "Jetzt herunterladen", "立即下载"], "Get Microslop 365 with your Winslop 11 download only 19325 dollars!": ["Winslop 11 indirmenle Microslop 365 sadece 19325 dolar!", "Microslop 365 zum Winslop-11-Download für nur 19325 Dollar!", "下载 Winslop 11 加购 Microslop 365 仅需 19325 美元！"], "Yes, I will take this amazing offer and pay $10,000": ["Evet, bu harika teklifi alıp 10.000 dolar ödeyeceğim", "Ja, ich nehme das Angebot und zahle 10.000 Dollar", "好的，我接受这超值优惠并支付 10000 美元"], "No, I eat children.": ["Hayır, ben çocuk yiyorum.", "Nein, ich esse Kinder.", "不，我吃小孩。"], "Yes, I will buy this amazing slop!": ["Evet, bu muhteşem slop'u alacağım!", "Ja, ich kaufe diesen tollen Slop!", "好的，我要买这个超棒的垃圾！"], "No, I am dumb": ["Hayır, ben aptalım", "Nein, ich bin dumm", "不，我很笨"], "Frequently Asked Questions": ["Sık Sorulan Sorular", "Häufige Fragen", "常见问题"], "How do I move my mouse?": ["Faremi nasıl hareket ettiririm?", "Wie bewege ich meine Maus?", "怎么移动鼠标？"], "→ Ask to your dad": ["→ Babana sor", "→ Frag deinen Vater", "→ 问你爸爸"], "How do I shut down my computer?": ["Bilgisayarımı nasıl kapatırım?", "Wie fahre ich den Computer herunter?", "怎么关机？"], "→ Ask to your hardware manufacturer": ["→ Donanım üreticine sor", "→ Frag den Hardwarehersteller", "→ 问硬件厂商"], "© 2025 Microslop. All rights reserved.": ["© 2025 Microslop. Tüm hakları saklıdır.", "© 2025 Microslop. Alle Rechte vorbehalten.", "© 2025 Microslop 版权所有。"], "Download started...": ["İndirme başladı...", "Download gestartet...", "开始下载..."], "Sorry, your 234 GB Windows setup file could not be downloaded.": ["Üzgünüz, 234 GB'lık Windows kurulum dosyan indirilemedi.", "Die 234 GB große Windows-Setupdatei konnte nicht geladen werden.", "抱歉，234 GB 的 Windows 安装文件下载失败。"], "A lightweight, 100% offline language model running on a dynamic 2D–5D N-gram transition architecture.": ["Dinamik 2D–5D N-gram mimarisiyle tamamen çevrimdışı çalışan hafif bir dil modeli.", "Ein leichtes Offline-Sprachmodell mit dynamischen 2D–5D-N-Grammen.", "基于动态 2D–5D N-gram 的轻量级离线语言模型。"], "Dynamic N-Gram Engine:": ["Dinamik N-Gram Motoru:", "Dynamische N-Gramm-Engine:", "动态 N-Gram 引擎："], "Uses 2D to 5D token context windows to predict natural word transitions without cloud APIs.": ["Bulut API'si olmadan 2D–5D bağlam pencereleriyle sonraki kelimeyi tahmin eder.", "Sagt Wortfolgen mit 2D–5D-Kontextfenstern ohne Cloud-API voraus.", "用 2D–5D 上下文窗口预测词语衔接，无需云端接口。"], "Context Fallback Strategy:": ["Bağlam Geri Düşme Stratejisi:", "Kontext-Fallback:", "上下文回退策略："], "Evaluates context from highest (5D) to lowest (2D) tier to maintain maximum sentence coherence.": ["Tutarlılık için bağlamı en yüksekten (5D) en düşüğe (2D) değerlendirir.", "Prüft den Kontext von 5D bis 2D für maximale Kohärenz.", "从 5D 到 2D 依次匹配，保持句子连贯。"], "Self-Training Memory:": ["Kendini Eğiten Bellek:", "Selbstlernender Speicher:", "自学习记忆："], "Learns new vocabulary and n-gram associations directly from conversation inputs in real time.": ["Sohbetten gerçek zamanlı olarak yeni kelimeler ve bağlantılar öğrenir.", "Lernt neue Wörter und Verknüpfungen live aus dem Gespräch.", "实时从对话中学习新词和关联。"], "Type a message below to talk with DumbGpt live in your browser. Supported Commands:": ["DumbGpt ile konuşmak için aşağıya mesaj yaz. Komutlar:", "Schreib unten eine Nachricht an DumbGpt. Befehle:", "在下方输入消息与 DumbGpt 对话。支持的命令："], "Hello! I am DumbGpt. Talk to me so I can learn and respond using my N-gram brain!": ["Merhaba! Ben DumbGpt. Benimle konuş ki öğrenip cevap verebileyim!", "Hallo! Ich bin DumbGpt. Sprich mit mir, damit ich lerne!", "你好！我是 DumbGpt。和我聊天，让我学习并回复！"], "Type a message or command (e.g. /stoptrain/)...": ["Mesaj veya komut yaz (ör. /stoptrain/)...", "Nachricht oder Befehl (z. B. /stoptrain/)...", "输入消息或命令（如 /stoptrain/）..."], "Default dictionary has been loaded into my memory. I am much smarter now!": ["Varsayılan sözlük belleğime yüklendi. Artık çok daha zekiyim!", "Wörterbuch geladen. Ich bin jetzt viel klüger!", "默认词库已载入，我聪明多了！"], "Custom brain dictionary has been loaded into my memory.": ["Özel bellek dosyası yüklendi.", "Eigene Brain-Datei geladen.", "自定义记忆文件已载入。"], "Boot (QEMU Sim)": ["Başlat (QEMU Sim.)", "Booten (QEMU-Sim.)", "启动（QEMU 模拟）"], "Welcome String Message:": ["Karşılama Mesajı:", "Begrüßungstext:", "欢迎消息："], "RAM Check": ["RAM Kontrolü", "RAM-Prüfung", "内存检查"], "Disk Check": ["Disk Kontrolü", "Datenträgerprüfung", "磁盘检查"], "Enable A20 Line": ["A20 Hattını Etkinleştir", "A20-Leitung aktivieren", "启用 A20 线"], "Protected Mode": ["Korumalı Mod", "Protected Mode", "保护模式"], "Target Kernel Binary Filename:": ["Hedef Çekirdek Dosya Adı:", "Name der Kernel-Datei:", "目标内核文件名："], "Fallback Disk Failure Message:": ["Disk Hatası Mesajı:", "Meldung bei Datenträgerfehler:", "磁盘错误消息："], "DOWNLOAD .ASM": [".ASM İNDİR", ".ASM LADEN", "下载 .ASM"], "COMPILE INFOS": ["DERLEME BİLGİSİ", "KOMPILIERINFOS", "编译说明"], "LIVE ASSEMBLY (ASM) PREVIEW": ["CANLI ASSEMBLY ÖNİZLEME", "LIVE-ASSEMBLY-VORSCHAU", "汇编实时预览"], "Ready. Configure parameters and click 'DOWNLOAD .ASM'.": ["Hazır. Ayarları yapıp '.ASM İNDİR'e tıkla.", "Bereit. Einstellungen wählen und '.ASM LADEN' klicken.", "就绪。设置参数后点击“下载 .ASM”。"], "Please wait while your .asm file is generating...": [".asm dosyan hazırlanıyor...", "Die .asm-Datei wird erzeugt...", "正在生成 .asm 文件..."], "SUCCESS: bootloader.asm downloaded successfully.": ["BAŞARILI: bootloader.asm indirildi.", "ERFOLG: bootloader.asm heruntergeladen.", "成功：bootloader.asm 已下载。"], "Checking NASM environment...": ["NASM ortamı kontrol ediliyor...", "NASM-Umgebung wird geprüft...", "正在检查 NASM 环境..."], "INFO: Web browser cannot run NASM or generate ISOs directly.": ["BİLGİ: Tarayıcı NASM çalıştıramaz veya ISO üretemez.", "INFO: Der Browser kann weder NASM ausführen noch ISOs erzeugen.", "提示：浏览器无法运行 NASM 或生成 ISO。"], "Boot simulation triggered...": ["Önyükleme simülasyonu başlatıldı...", "Boot-Simulation gestartet...", "启动模拟中..."], "ERROR: QEMU is a local executable. Cannot run via browser.": ["HATA: QEMU yerel bir programdır, tarayıcıda çalışmaz.", "FEHLER: QEMU ist ein lokales Programm und läuft nicht im Browser.", "错误：QEMU 是本地程序，无法在浏览器中运行。"], "To compile: 1. Download ASM | 2. Run: nasm -f bin bootloader.asm -o bootloader.bin": ["Derlemek için ASM indirip çalıştırın: nasm -f bin bootloader.asm -o bootloader.bin", "ASM laden und ausführen: nasm -f bin bootloader.asm -o bootloader.bin", "下载 ASM 后运行：nasm -f bin bootloader.asm -o bootloader.bin"],
    "Home":["Ana Sayfa","Start","首页"], "Projects":["Projeler","Projekte","项目"], "Fun":["Eğlence","Spaß","娱乐"],
    "Tools":["Araçlar","Werkzeuge","工具"], "About":["Hakkımda","Über mich","关于"], "News":["Haberler","Neuigkeiten","动态"],
    "Loading...":["Yükleniyor...","Lädt...","加载中..."], "Mini Games":["Mini Oyunlar","Minispiele","小游戏"],
    "Interests":["İlgi Alanları","Interessen","兴趣"], "Currently Learning":["Şu An Öğreniyorum","Lerne gerade","正在学习"],
    "My Dev Environment":["Geliştirme Ortamım","Meine Entwicklungsumgebung","开发环境"], "Contact":["İletişim","Kontakt","联系方式"],
    "Copy":["Kopyala","Kopieren","复制"], "Copied":["Kopyalandı","Kopiert","已复制"], "My Projects":["Projelerim","Meine Projekte","我的项目"],
    "Search projects...":["Proje ara...","Projekte suchen...","搜索项目..."], "View on GitHub":["GitHub'da Gör","Auf GitHub ansehen","在 GitHub 查看"],
    "No matching projects found.":["Eşleşen proje yok.","Keine Treffer.","没有匹配的项目。"],
    "No description provided.":["Açıklama yok.","Keine Beschreibung.","暂无描述。"],
    "Could not load data from GitHub. Try again later.":["GitHub verisi alınamadı. Daha sonra deneyin.","GitHub-Daten nicht verfügbar. Bitte später erneut.","无法加载 GitHub 数据，请稍后再试。"],
    "No releases yet.":["Henüz sürüm yok.","Noch keine Releases.","暂无发布。"], "View release":["Sürümü gör","Release ansehen","查看版本"],
    "Hi, I’m Ege Önder (@EgeOnderX)":["Merhaba, ben Ege Önder (@EgeOnderX)","Hallo, ich bin Ege Önder (@EgeOnderX)","你好，我是 Ege Önder (@EgeOnderX)"],
    "A curious mind exploring everything from low-level computing to artificial intelligence. Always building, breaking, blowing things up and learning.":["Düşük seviye programlamadan yapay zekâya her şeyi kurcalayan meraklı biri. Sürekli yapıyor, bozuyor, patlatıyor ve öğreniyorum.","Neugierig auf alles von Low-Level-Computing bis KI. Immer am Bauen, Kaputtmachen und Lernen.","从底层计算到人工智能，我什么都想探索。不断构建、拆解和学习。"],
    "Some of the stuff I've been working on. You can find more on my GitHub profile.":["Üzerinde çalıştığım bazı şeyler. Fazlası GitHub profilimde.","Einige meiner Arbeiten. Mehr auf GitHub.","我做过的一些东西，更多请看 GitHub。"],
    "Download Current Memory (DumbGpt.brain)":["Belleği İndir (DumbGpt.brain)","Speicher herunterladen","下载当前记忆"],
    "Add Default English Dictionary":["Varsayılan İngilizce Sözlüğü Ekle","Englisches Wörterbuch laden","加载英语词库"],
    "Import Brain File":["Bellek Dosyası Yükle","Brain-Datei importieren","导入记忆文件"], "Send":["Gönder","Senden","发送"],
    "Project Highlights":["Öne Çıkanlar","Highlights","项目亮点"], "Chat with DumbGpt":["DumbGpt ile Sohbet","Mit DumbGpt chatten","与 DumbGpt 聊天"]
  };
  let lang = get('lang') || (navigator.language || 'en').slice(0, 2);
  if (!langs.includes(lang)) lang = 'en';
  let theme = get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.documentElement.dataset.theme = theme;

  const P = [
    [/^Learned Vocabulary: (\d+) words$/, ['Öğrenilen kelime: $1', 'Gelernte Wörter: $1', '已学词汇：$1']],
    [/^\[INFO\] Training mode: ONLINE.*$/, ['[BİLGİ] Eğitim açık', '[INFO] Training an', '[信息] 训练已开启']],
    [/^\[INFO\] Training mode: OFF.*$/, ['[BİLGİ] Eğitim kapalı, otomatik düzeltme açık', '[INFO] Training aus, Autokorrektur an', '[信息] 训练关闭，自动纠错开启']],
    [/^\[INFO\] The word '(.*)' and all.*$/, ["[BİLGİ] '$1' ve bağlantıları silindi", "[INFO] '$1' und Verknüpfungen gelöscht", "[信息] 已删除“$1”及其关联"]],
    [/^\[INFO\] '(.*)' is not currently.*$/, ["[BİLGİ] '$1' bellekte yok", "[INFO] '$1' ist nicht im Speicher", "[信息] 记忆中没有“$1”"]],
    [/^\[INFO\] (\d+) connections.*phrase '(.*)' destroyed!$/, ["[BİLGİ] '$2' için $1 bağlantı silindi", "[INFO] $1 Verknüpfungen zu '$2' gelöscht", "[信息] 已删除“$2”的 $1 个关联"]],
    [/^\[INFO\] No trace.*phrase '(.*)'\.$/, ["[BİLGİ] '$1' için kayıt yok", "[INFO] Nichts zu '$1' gefunden", "[信息] 未找到“$1”"]],
    [/^\[ERR\] Type the (word|phrase).*$/, ['[HATA] Silinecek metni yazın', '[FEHLER] Bitte Text zum Löschen angeben', '[错误] 请输入要删除的内容']]
  ];
  const tr = en => {
    const i = langs.indexOf(lang) - 1;
    if (i < 0) return en;
    if (T[en]) return T[en][i];
    const p = P.find(([re]) => re.test(en));
    return p ? en.replace(p[0], p[1][i]) : en;
  };
  function apply(root = document.body) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const core = n.textContent.trim().replace(/^(?:(?!©)[\p{Extended_Pictographic}\uFE0F\u200D]|\s)+|(?:\s|(?!©)[\p{Extended_Pictographic}\uFE0F\u200D])+$/gu, '');
      const en = n._en || core;
      if (n.parentElement.closest('script,style,.user-message,.code-preview,#user_list,.project-card h3')) continue;
      if (!T[en] && !P.some(([re]) => re.test(en))) continue;
      const cur = core;
      n._en = en;
      if (cur !== tr(en)) n.textContent = n.textContent.replace(cur, tr(en));
    }
    root.querySelectorAll('input[placeholder]').forEach(i => {
      i.dataset.en ||= i.placeholder;
      i.placeholder = tr(i.dataset.en);
    });
  }
  window.Site = { get lang() { return lang; }, tr };

  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('nav, .navbar');
    const box = document.createElement('span');
    box.className = 'controls';
    box.innerHTML = `<span class="seg" role="group" aria-label="Language">${langs.map(l => `<button type="button" data-l="${l}">${l === 'zh' ? '中文' : l.toUpperCase()}</button>`).join('')}</span><button type="button" class="theme" aria-label="Theme">◐</button>`;
    const wrap = document.createElement('span'), gear = document.createElement('button');
    wrap.className = 'settings'; gear.type = 'button'; gear.className = 'gear'; gear.textContent = '⚙'; gear.setAttribute('aria-label', 'Settings');
    gear.onclick = e => { e.stopPropagation(); wrap.classList.toggle('open'); };
    box.onclick = e => e.stopPropagation();
    document.addEventListener('click', () => wrap.classList.remove('open'));
    wrap.append(gear, box); bar?.appendChild(wrap);
    const mark = () => box.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === lang));
    const changed = () => {
      document.documentElement.lang = lang;
      mark();
      apply();
      greet();
      dispatchEvent(new CustomEvent('langchange', { detail: lang }));
    };
    box.querySelectorAll('[data-l]').forEach(x => x.onclick = () => { lang = x.dataset.l; set('lang', lang); changed(); });
    box.querySelector('.theme').onclick = () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      set('theme', theme);
    };

    /* New Year: 25 Dec - 2 Jan only (preview with ?newyear=1) */
    const now = new Date(), m = now.getMonth(), d = now.getDate();
    const season = (m === 11 && d >= 25) || (m === 0 && d <= 2) || location.search.includes('newyear=1');
    let banner;
    function greet() {
      if (!banner) return;
      const t = new Date(), before = t.getMonth() === 11;
      const year = t.getFullYear() + (before ? 1 : 0);
      const days = Math.ceil((new Date(year, 0, 1) - t) / 864e5);
      const i = langs.indexOf(lang);
      banner.textContent = before
        ? [`${days} days until ${year}`, `Yeni yıla (${year}) ${days} gün kaldı`, `Noch ${days} Tage bis ${year}`, `距离 ${year} 年还有 ${days} 天`][i]
        : [`Happy New Year ${year}!`, `Mutlu yıllar! Hoş geldin ${year}`, `Frohes neues Jahr ${year}!`, `${year} 新年快乐！`][i];
    }
    if (season && !/(snow|physics)\.html$/.test(location.pathname)) {
      banner = document.createElement('div');
      banner.className = 'ny-banner';
      bar?.after(banner);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (let k = 0; k < 24; k++) {
          const f = document.createElement('i');
          f.className = 'snow';
          f.style.cssText = `left:${Math.random() * 99}vw;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 18}s`;
          document.body.appendChild(f);
        }
      }
    }
    changed();
    new MutationObserver(list => list.forEach(r => r.addedNodes.forEach(n => apply(n.nodeType === 1 ? n : r.target))))
      .observe(document.body, { childList: true, subtree: true });
  });
})();
