(() => {
  const end = Date.parse("2027-01-01T08:00:00Z");
  const gift = document.getElementById("read25");
  const closed = document.getElementById("closed");
  function checkTime() {
    const remaining = end - Date.now();
    if (remaining <= 0) {
      gift.hidden = true;
      if (closed) closed.hidden = false;
      return false;
    }
    setTimeout(checkTime, Math.min(remaining, 2147483647));
    return true;
  }
  window.addEventListener("pageshow", e => { if (e.persisted) checkTime(); });
  if (!checkTime()) return;

  // One anonymous page-load count. No cookies, identifiers or query strings.
  if (location.origin === "https://alpozcan.github.io") {
    const page = closed ? "gift" : "home";
    fetch("https://middleearth-news.fly.dev/v1/read25/views/" + page, {
      method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "origin", keepalive: true
    }).catch(() => {});
  }

  const messages = {
  "ar-SA": [
    "هدية للمشتركين الجدد والعائدين! ٣ أشهر مجانًا في Fellowship+ بالرمز READ25 حتى ٣١ ديسمبر بتوقيت المحيط الهادئ، بلا تجديد تلقائي. اشتراكك ساري؟ شارك الهدية!",
    "هدية للقرّاء",
    "٢٥٬٠٠٠ استخدام حول العالم",
    "افتح في App Store",
    "شارك الهدية",
    "تم نسخ الرابط",
    "تطبيق غير رسمي من صنع المعجبين"
  ],
  "ca": [
    "Regalem 3 mesos de Fellowship+ a qui s’hi subscriu per primer cop o hi torna. Codi READ25 fins al 31 de desembre (PT). Sense renovació automàtica. Passa-ho!",
    "Un regal per als lectors",
    "25.000 bescanvis arreu del món",
    "Obre a l’App Store",
    "Comparteix el regal",
    "Enllaç copiat",
    "App no oficial feta per fans"
  ],
  "cs": [
    "Noví i vracející se předplatitelé mají s kódem READ25 3 měsíce Fellowship+ zdarma do 31. 12. (PT). Bez automatického obnovení. Už máte předplatné? Sdílejte kód!",
    "Dárek pro čtenáře",
    "25 000 uplatnění po celém světě",
    "Otevřít v App Storu",
    "Sdílet dárek",
    "Odkaz zkopírován",
    "Neoficiální fanouškovská aplikace"
  ],
  "da": [
    "Nye og tidligere abonnenter får 3 måneders gratis Fellowship+ med READ25 til og med 31. december (PT). Ingen automatisk fornyelse. Har du abonnement? Del koden!",
    "En gave til læsere",
    "25.000 indløsninger på verdensplan",
    "Åbn i App Store",
    "Del gaven",
    "Linket er kopieret",
    "Uofficiel fanapp"
  ],
  "de-DE": [
    "Für neue und ehemalige Abonnenten gibt’s 3 Monate Fellowship+ gratis mit READ25 bis 31.12. (PT). Keine automatische Verlängerung. Schon dabei? Gib den Code weiter!",
    "Ein Geschenk für Leserinnen und Leser",
    "Weltweit 25.000 Einlösungen",
    "Im App Store öffnen",
    "Geschenk teilen",
    "Link kopiert",
    "Inoffizielle Fan-App"
  ],
  "el": [
    "Για νέους και πρώην συνδρομητές, 3 μήνες Fellowship+ δωρεάν με READ25 έως 31/12 (PT). Χωρίς αυτόματη ανανέωση. Έχεις συνδρομή; Μοιράσου τον κωδικό!",
    "Ένα δώρο για τους αναγνώστες",
    "25.000 εξαργυρώσεις παγκοσμίως",
    "Άνοιγμα στο App Store",
    "Μοιράσου το δώρο",
    "Ο σύνδεσμος αντιγράφηκε",
    "Ανεπίσημη εφαρμογή από θαυμαστές"
  ],
  "es-ES": [
    "Si es tu primera suscripción o la anterior ya terminó, tienes 3 meses gratis de Fellowship+ con READ25 hasta el 31/12 (PT). Sin renovación automática. ¡Compártelo!",
    "Un regalo para quienes leen",
    "25.000 canjes en todo el mundo",
    "Abrir en el App Store",
    "Comparte el regalo",
    "Enlace copiado",
    "Aplicación no oficial hecha por fans"
  ],
  "es-MX": [
    "Si es tu primera suscripción o la anterior ya venció, te regalamos 3 meses de Fellowship+ con READ25 hasta el 31/12 (PT). Sin renovación automática. ¡Comparte el código!",
    "Un regalo para quienes leen",
    "25.000 canjes en todo el mundo",
    "Abrir en el App Store",
    "Comparte el regalo",
    "Enlace copiado",
    "Aplicación no oficial hecha por fans"
  ],
  "fi": [
    "Uudet ja entiset tilaajat saavat 3 kk Fellowship+ -palvelua maksutta koodilla READ25 31.12. asti (PT). Ei automaattista uusimista. Jo tilaaja? Jaa koodi!",
    "Lahja lukijoille",
    "25 000 lunastusta maailmanlaajuisesti",
    "Avaa App Storessa",
    "Jaa lahja",
    "Linkki kopioitu",
    "Epävirallinen fanisovellus"
  ],
  "fr-CA": [
    "Nouveaux et anciens abonnés, profitez de 3 mois gratuits de Fellowship+ avec READ25 jusqu’au 31 décembre (HP). Aucun renouvellement automatique. Partagez le code!",
    "Un cadeau pour les lecteurs",
    "25 000 utilisations dans le monde",
    "Ouvrir dans l’App Store",
    "Partager le cadeau",
    "Lien copié",
    "Appli non officielle créée par des fans"
  ],
  "fr-FR": [
    "Nouveaux et anciens abonnés, profitez de 3 mois de Fellowship+ offerts avec READ25 jusqu’au 31 décembre (PT). Sans renouvellement automatique. Faites passer le code !",
    "Un cadeau pour les lecteurs",
    "25 000 utilisations dans le monde",
    "Ouvrir dans l’App Store",
    "Partager le cadeau",
    "Lien copié",
    "Appli non officielle créée par des fans"
  ],
  "he": [
    "מתנה למנויים חדשים וחוזרים! 3 חודשים חינם ב־Fellowship+ עם הקוד READ25 עד 31 בדצמבר לפי שעון החוף המערבי בארה״ב. ללא חידוש אוטומטי. יש לכם מנוי? שתפו את הקוד!",
    "מתנה לקוראים",
    "25,000 מימושים ברחבי העולם",
    "פתיחה ב־App Store",
    "שיתוף המתנה",
    "הקישור הועתק",
    "אפליקציית מעריצים לא רשמית"
  ],
  "hi": [
    "नए और लौटने वाले सदस्यों के लिए तोहफ़ा! 31 दिसंबर (PT) तक READ25 से Fellowship+ के 3 महीने मुफ़्त। सदस्यता अपने आप नहीं बढ़ेगी। पहले से सदस्य हैं? कोड बाँटें!",
    "पाठकों के लिए तोहफ़ा",
    "दुनिया भर में 25,000 बार इस्तेमाल किया जा सकता है",
    "App Store में खोलें",
    "तोहफ़ा साझा करें",
    "लिंक कॉपी हो गया",
    "प्रशंसकों का बनाया अनौपचारिक ऐप"
  ],
  "hr": [
    "Novi i bivši pretplatnici uz kod READ25 dobivaju 3 mjeseca usluge Fellowship+ besplatno do 31. 12. (PT). Bez automatske obnove. Već imate pretplatu? Podijelite kod!",
    "Dar za čitatelje",
    "25.000 iskorištavanja diljem svijeta",
    "Otvori u App Storeu",
    "Podijeli dar",
    "Poveznica je kopirana",
    "Neslužbena aplikacija obožavatelja"
  ],
  "hu": [
    "Új és korábbi előfizetőknek 3 hónap ingyenes Fellowship+ jár a READ25 kóddal december 31-ig (PT). Nincs automatikus megújítás. Már előfizettél? Add tovább a kódot!",
    "Ajándék olvasóknak",
    "Világszerte 25 000 beváltás",
    "Megnyitás az App Store-ban",
    "Ajándék megosztása",
    "Link másolva",
    "Nem hivatalos rajongói app"
  ],
  "id": [
    "Pelanggan baru dan yang masa langganannya sudah habis dapat 3 bulan gratis Fellowship+ dengan READ25 hingga 31 Desember (PT). Tanpa perpanjangan otomatis. Bagikan kode!",
    "Hadiah untuk pembaca",
    "25.000 penukaran di seluruh dunia",
    "Buka di App Store",
    "Bagikan hadiah",
    "Tautan disalin",
    "Aplikasi penggemar tidak resmi"
  ],
  "it": [
    "Per chi si abbona per la prima volta o ha un abbonamento scaduto, 3 mesi di Fellowship+ in regalo con READ25 fino al 31/12 (PT). Senza rinnovo automatico. Passaparola!",
    "Un regalo per chi legge",
    "25.000 riscatti in tutto il mondo",
    "Apri nell’App Store",
    "Condividi il regalo",
    "Link copiato",
    "App non ufficiale creata dai fan"
  ],
  "ja": [
    "初めて登録する方と以前の登録期間が終了した方に、Fellowship+を3か月無料でプレゼント。12月31日（太平洋時間）までにプロフィールでコード「READ25」を入力してください。自動更新はありません。ご利用中の方は、ぜひお友達にコードをお知らせください。",
    "読者の皆さまへ贈り物",
    "全世界で先着25,000名",
    "App Storeで開く",
    "ギフトを共有",
    "リンクをコピーしました",
    "非公式ファンアプリ"
  ],
  "ko": [
    "신규 구독자와 구독이 만료된 분께 Fellowship+ 3개월을 선물합니다. 12월 31일(태평양 시간)까지 프로필에서 READ25를 입력하세요. 자동 갱신되지 않습니다. 이미 구독 중이라면 친구에게 코드를 전해 주세요!",
    "독자를 위한 선물",
    "전 세계 선착순 25,000명",
    "App Store에서 열기",
    "선물 공유하기",
    "링크 복사 완료",
    "비공식 팬 앱"
  ],
  "ms": [
    "Pelanggan baharu dan bekas pelanggan mendapat 3 bulan Fellowship+ percuma dengan READ25 hingga 31 Disember (PT). Tiada pembaharuan automatik. Kongsikan kod ini!",
    "Hadiah untuk pembaca",
    "25,000 penebusan di seluruh dunia",
    "Buka dalam App Store",
    "Kongsi hadiah",
    "Pautan disalin",
    "Aplikasi peminat tidak rasmi"
  ],
  "nl-NL": [
    "Nieuwe abonnees en oud-abonnees krijgen met READ25 t/m 31 december (PT) 3 maanden Fellowship+ cadeau. Geen automatische verlenging. Al abonnee? Geef de code door!",
    "Een cadeautje voor lezers",
    "Wereldwijd 25.000 keer beschikbaar",
    "Open in de App Store",
    "Deel het cadeau",
    "Link gekopieerd",
    "Onofficiële fanapp"
  ],
  "no": [
    "Nye og tidligere abonnenter får 3 måneder gratis Fellowship+ med READ25 til og med 31. desember (PT). Ingen automatisk fornyelse. Abonnerer du? Del koden!",
    "En gave til lesere",
    "25 000 innløsninger verden over",
    "Åpne i App Store",
    "Del gaven",
    "Lenken er kopiert",
    "Uoffisiell fanapp"
  ],
  "pl": [
    "Dla nowych i byłych subskrybentów 3 miesiące Fellowship+ w prezencie z kodem READ25 do 31 grudnia (PT). Bez automatycznego odnowienia. Masz subskrypcję? Podaj kod dalej!",
    "Prezent dla czytelników",
    "25 000 aktywacji na całym świecie",
    "Otwórz w App Store",
    "Udostępnij prezent",
    "Skopiowano link",
    "Nieoficjalna aplikacja fanowska"
  ],
  "pt-BR": [
    "Para quem nunca assinou ou já teve uma assinatura, 3 meses grátis de Fellowship+ com READ25 até 31/12 (PT). Sem renovação automática. Já assina? Compartilhe o código!",
    "Um presente para quem lê",
    "25 mil resgates no mundo todo",
    "Abrir na App Store",
    "Compartilhar o presente",
    "Link copiado",
    "App não oficial feito por fãs"
  ],
  "pt-PT": [
    "Para novos e antigos assinantes, 3 meses de Fellowship+ grátis com READ25 até 31/12 (PT). Sem renovação automática. Já tem assinatura? Partilhe o código!",
    "Uma prenda para quem lê",
    "25 mil utilizações em todo o mundo",
    "Abrir na App Store",
    "Partilhar a prenda",
    "Ligação copiada",
    "App não oficial criada por fãs"
  ],
  "ro": [
    "Abonații noi și cei cu abonamentul expirat primesc 3 luni de Fellowship+ gratuit cu READ25 până pe 31 decembrie (PT). Fără reînnoire automată. Dă codul mai departe!",
    "Un cadou pentru cititori",
    "25.000 de activări în întreaga lume",
    "Deschide în App Store",
    "Distribuie cadoul",
    "Link copiat",
    "Aplicație neoficială creată de fani"
  ],
  "ru": [
    "Для новых и бывших подписчиков — 3 месяца Fellowship+ в подарок по коду READ25 до 31 декабря включительно (PT). Без автопродления. Уже подписаны? Поделитесь кодом!",
    "Подарок для читателей",
    "25 000 активаций по всему миру",
    "Открыть в App Store",
    "Поделиться подарком",
    "Ссылка скопирована",
    "Неофициальное приложение для поклонников"
  ],
  "sk": [
    "Noví aj bývalí predplatitelia získajú s kódom READ25 3 mesiace Fellowship+ zadarmo do 31. 12. (PT). Bez automatického obnovenia. Máte predplatné? Zdieľajte kód!",
    "Darček pre čitateľov",
    "25 000 uplatnení na celom svete",
    "Otvoriť v App Store",
    "Zdieľať darček",
    "Odkaz sa skopíroval",
    "Neoficiálna fanúšikovská aplikácia"
  ],
  "sv": [
    "Nya och tidigare prenumeranter får 3 månader med Fellowship+ gratis med READ25 till och med 31 december (PT). Ingen automatisk förnyelse. Prenumererar du? Dela koden!",
    "En gåva till läsare",
    "25 000 inlösningar i hela världen",
    "Öppna i App Store",
    "Dela gåvan",
    "Länken kopierad",
    "Inofficiell fanapp"
  ],
  "th": [
    "สมาชิกใหม่และผู้ที่หมดอายุสมาชิกแล้ว รับ Fellowship+ ฟรี 3 เดือนด้วยรหัส READ25 ถึง 31 ธ.ค. (เวลาแปซิฟิก) ไม่มีการต่ออายุอัตโนมัติ แชร์รหัสให้เพื่อนได้เลย!",
    "ของขวัญสำหรับนักอ่าน",
    "จำกัด 25,000 สิทธิ์ทั่วโลก",
    "เปิดใน App Store",
    "แชร์ของขวัญ",
    "คัดลอกลิงก์แล้ว",
    "แอปแฟนคลับที่ไม่เป็นทางการ"
  ],
  "tr": [
    "İlk kez abone olanlara ve aboneliği sona erenlere 31 Aralık (PT) dâhil READ25 ile 3 ay Fellowship+ hediye. Otomatik yenileme yok. Aboneysen kodu paylaş!",
    "Okurlara bir hediye",
    "Dünya genelinde 25.000 kişiyle sınırlı",
    "App Store’da aç",
    "Hediyeyi paylaş",
    "Bağlantı kopyalandı",
    "Resmî olmayan hayran uygulaması"
  ],
  "uk": [
    "Новим і колишнім підписникам даруємо 3 місяці Fellowship+ за кодом READ25 до 31 грудня включно (PT). Без автоматичного поновлення. Уже маєте підписку? Поділіться кодом!",
    "Подарунок для читачів",
    "25 000 активацій у всьому світі",
    "Відкрити в App Store",
    "Поділитися подарунком",
    "Посилання скопійовано",
    "Неофіційний застосунок для шанувальників"
  ],
  "vi": [
    "Người đăng ký mới hoặc đã hết hạn được tặng 3 tháng Fellowship+ với mã READ25 đến hết 31/12 (giờ Thái Bình Dương). Không tự động gia hạn. Hãy chia sẻ mã này!",
    "Món quà dành cho độc giả",
    "25.000 lượt đổi mã trên toàn thế giới",
    "Mở trong App Store",
    "Chia sẻ món quà",
    "Đã sao chép liên kết",
    "Ứng dụng không chính thức của người hâm mộ"
  ],
  "zh-Hans": [
    "首次订阅和订阅已到期的读者，可在 12 月 31 日（太平洋时间）结束前打开个人资料页，使用兑换码 READ25 免费畅享 3 个月 Fellowship+。不会自动续订。正在订阅？把这份礼物分享给朋友吧！",
    "送给读者的礼物",
    "全球限量 25,000 份",
    "在 App Store 中打开",
    "分享礼物",
    "链接已复制",
    "非官方粉丝应用"
  ],
  "zh-Hant": [
    "首次訂閱或訂閱已到期的讀者，於 12 月 31 日（太平洋時間）結束前在個人檔案輸入兌換碼 READ25，即可免費使用 Fellowship+ 3 個月。不會自動續訂。已訂閱嗎？把這份禮物分享給朋友吧！",
    "送給讀者的禮物",
    "全球限量 25,000 份",
    "在 App Store 開啟",
    "分享禮物",
    "已複製連結",
    "非官方粉絲 App"
  ]
};
  const lang = navigator.language;
  const base = lang.split("-")[0];
  const locale = messages[lang] ? lang :
    base === "zh" ? (/Hant|TW|HK|MO/.test(lang) ? "zh-Hant" : "zh-Hans") :
    base === "nb" || base === "nn" ? "no" :
    Object.keys(messages).find(key => key.split("-")[0] === base);
  let copied = "Link copied", copy = "Copy the gift link";
  if (locale) {
    const [text, title, limit, action, send, done, unofficial] = messages[locale];
    gift.lang = locale;
    gift.dir = ["he","ar"].includes(base) ? "rtl" : "ltr";
    if (closed) {
      document.documentElement.lang = locale;
      document.documentElement.dir = gift.dir;
      document.title = title + " · Fellowship+";
      gift.querySelector(".label").textContent = title;
      gift.querySelector("h1").textContent = "Fellowship+";
      gift.querySelector("h1").dir = "ltr";
      gift.querySelector("h1 + p").textContent = text;
      gift.querySelector("h1 + p + p").textContent = limit;
      gift.querySelector(".claim").textContent = action;
      gift.querySelector(".small").textContent = "READ25";
      gift.querySelector("img").alt = "QR · READ25";
      document.querySelector("footer a").textContent = unofficial;
      const button = gift.querySelector("button");
      button.parentNode.replaceChildren(button);
      button.textContent = send;
      copied = done;
      copy = send;
    } else {
      const link = gift.querySelector("a");
      const heading = link.querySelector("strong");
      heading.textContent = title;
      link.replaceChildren(heading, document.createElement("br"), text, " ↗");
    }
  }

  const share = document.getElementById("share");
  if (!share) return;
  const url = document.querySelector('link[rel=canonical]').href;
  share.hidden = false;
  share.onclick = async () => {
    if (!checkTime()) return;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else {
        await navigator.clipboard.writeText(url);
        share.textContent = copied;
      }
    } catch (error) {
      if (error.name !== "AbortError") window.prompt(copy, url);
    }
  };
})();
