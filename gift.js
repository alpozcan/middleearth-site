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
  "ar": [
    "خرائط وأشجار عائلة وخطوط زمنية للقرّاء. حدّد أين وصلت في القراءة لإخفاء الأحداث اللاحقة.",
    "نزّل التطبيق مجانًا بلا رمز",
    "٣ أشهر مجانًا من Fellowship+",
    "افتح كل أشجار العائلة.",
    "استخدم الرمز حتى ٣١ ديسمبر (PT). ينتهي الاشتراك تلقائيًا.",
    "للمشتركين الجدد ومن انتهت اشتراكاتهم.",
    "افتح في App Store",
    "شارك الهدية",
    "تم نسخ الرابط",
    "تطبيق غير رسمي من صنع المعجبين",
    "شجرة عائلة يربط فيها خط ذهبي صورتي الوالدين بصورة أكبر لابنهما"
  ],
  "ca": [
    "Mapes, arbres genealògics i cronologies. Indica fins on has llegit per evitar espòilers.",
    "Descarrega l’app gratis sense codi",
    "3 mesos de Fellowship+ gratis",
    "Desbloqueja tots els arbres genealògics.",
    "Bescanvia el codi fins al 31 de desembre (PT). S’acaba automàticament.",
    "Per a nous subscriptors i per a qui ja no té cap subscripció activa.",
    "Obre a l’App Store",
    "Comparteix el regal",
    "Enllaç copiat",
    "App no oficial feta per fans",
    "Arbre genealògic amb una línia daurada que uneix els retrats dels pares amb un retrat més gran del fill"
  ],
  "cs": [
    "Mapy, rodokmeny a časové osy pro čtenáře. Nastavte, kam jste dočetli, a skryjte spoilery.",
    "Stáhnout aplikaci zdarma bez kódu",
    "3 měsíce Fellowship+ zdarma",
    "Odemkněte všechny rodokmeny.",
    "Kód uplatněte do 31. prosince (PT). Předplatné skončí samo.",
    "Pro nové předplatitele a ty, kterým předplatné skončilo.",
    "Otevřít v App Storu",
    "Sdílet dárek",
    "Odkaz zkopírován",
    "Neoficiální fanouškovská aplikace",
    "Rodokmen se zlatou čarou spojující portréty rodičů s větším portrétem syna"
  ],
  "da": [
    "Kort, stamtræer og tidslinjer for læsere. Angiv, hvor langt du har læst, for at skjule spoilere.",
    "Hent appen gratis uden kode",
    "3 måneders gratis Fellowship+",
    "Få adgang til alle stamtræer.",
    "Indløs senest 31. december (PT). Abonnementet slutter automatisk.",
    "For nye og tidligere abonnenter.",
    "Åbn i App Store",
    "Del gaven",
    "Linket er kopieret",
    "Uofficiel fanapp",
    "Stamtræ med en gylden linje fra forældrenes portrætter til et større portræt af deres søn"
  ],
  "de": [
    "Karten, Stammbäume und Zeitleisten zum Mitlesen. Gib deinen Lesestand an, um Spoiler auszublenden.",
    "App kostenlos ohne Code laden",
    "3 Monate Fellowship+ gratis",
    "Schalte alle Stammbäume frei.",
    "Bis 31. Dezember (PT) einlösen. Das Abo endet automatisch.",
    "Für neue Abonnenten und alle, deren Abo abgelaufen ist.",
    "Im App Store öffnen",
    "Geschenk teilen",
    "Link kopiert",
    "Inoffizielle Fan-App",
    "Stammbaum mit einer goldenen Linie von den Porträts der Eltern zum größeren Porträt ihres Sohnes"
  ],
  "el": [
    "Χάρτες, γενεαλογικά δέντρα και χρονολόγια. Δήλωσε μέχρι πού διάβασες για να κρύψεις τα σπόιλερ.",
    "Κατέβασε δωρεάν την εφαρμογή χωρίς κωδικό",
    "3 μήνες Fellowship+ δωρεάν",
    "Ξεκλείδωσε όλα τα γενεαλογικά δέντρα.",
    "Εξαργύρωση έως 31 Δεκεμβρίου (PT). Η συνδρομή λήγει αυτόματα.",
    "Για νέους συνδρομητές και όσους η συνδρομή τους έχει λήξει.",
    "Άνοιγμα στο App Store",
    "Μοιράσου το δώρο",
    "Ο σύνδεσμος αντιγράφηκε",
    "Ανεπίσημη εφαρμογή από θαυμαστές",
    "Γενεαλογικό δέντρο με μια χρυσή γραμμή που συνδέει τα πορτρέτα των γονιών με το μεγαλύτερο πορτρέτο του γιου τους"
  ],
  "es": [
    "Mapas, árboles genealógicos y líneas de tiempo. Indica hasta dónde has leído para ocultar lo que viene después.",
    "Descarga la app gratis sin código",
    "3 meses de Fellowship+ gratis",
    "Desbloquea todos los árboles genealógicos.",
    "Canjea el código hasta el 31 de diciembre (PT). La suscripción termina sola.",
    "Para nuevos suscriptores y quienes ya terminaron su suscripción.",
    "Abrir en el App Store",
    "Comparte el regalo",
    "Enlace copiado",
    "Aplicación no oficial hecha por fans",
    "Árbol genealógico con una línea dorada que une los retratos de los padres con un retrato más grande de su hijo"
  ],
  "fi": [
    "Karttoja, sukupuita ja aikajanoja lukijoille. Kerro, mihin asti olet lukenut, niin sovellus piilottaa juonipaljastukset.",
    "Lataa sovellus maksutta ilman koodia",
    "3 kuukautta Fellowship+‑tilausta maksutta",
    "Avaa kaikki sukupuut.",
    "Lunasta viimeistään 31.12. (PT). Tilaus päättyy automaattisesti.",
    "Uusille tilaajille ja niille, joiden tilaus on päättynyt.",
    "Avaa App Storessa",
    "Jaa lahja",
    "Linkki kopioitu",
    "Epävirallinen fanisovellus",
    "Sukupuu, jossa kultainen viiva yhdistää vanhempien muotokuvat heidän poikansa suurempaan muotokuvaan"
  ],
  "fr": [
    "Cartes, arbres généalogiques et chronologies pour accompagner votre lecture. Indiquez où vous en êtes pour masquer la suite.",
    "Télécharger l’app gratuite sans code",
    "3 mois de Fellowship+ offerts",
    "Accédez à tous les arbres généalogiques.",
    "Utilisez le code avant la fin du 31 décembre (heure du Pacifique). L’abonnement prend fin automatiquement.",
    "Pour les nouveaux abonnés et ceux dont l’abonnement a expiré.",
    "Ouvrir dans l’App Store",
    "Partager le cadeau",
    "Lien copié",
    "Appli non officielle créée par des fans",
    "Arbre généalogique où un trait doré relie les portraits des parents à celui de leur fils, plus grand"
  ],
  "he": [
    "מפות, עצי משפחה וצירי זמן לקוראים. סמנו עד איפה קראתם כדי להסתיר ספוילרים.",
    "הורדת האפליקציה בחינם ללא קוד",
    "3 חודשים של Fellowship+ בחינם",
    "קבלו גישה לכל עצי המשפחה.",
    "למימוש עד 31 בדצמבר (שעון האוקיינוס השקט). המינוי מסתיים אוטומטית.",
    "למנויים חדשים ולמי שהמינוי שלהם הסתיים.",
    "פתיחה ב־App Store",
    "שיתוף המתנה",
    "הקישור הועתק",
    "אפליקציית מעריצים לא רשמית",
    "עץ משפחה שבו קו זהוב מחבר את דיוקנאות ההורים לדיוקן גדול יותר של בנם"
  ],
  "hi": [
    "पाठकों के लिए नक्शे, वंशवृक्ष और समयरेखाएँ। आगे की कहानी छिपाने के लिए बताएँ कि आपने कहाँ तक पढ़ा है।",
    "बिना कोड के मुफ़्त ऐप डाउनलोड करें",
    "3 महीने के लिए Fellowship+ मुफ़्त",
    "सभी वंशवृक्ष देखें।",
    "31 दिसंबर (PT) तक कोड इस्तेमाल करें। सदस्यता अपने आप खत्म हो जाएगी।",
    "नए सदस्यों और उन लोगों के लिए जिनकी सदस्यता खत्म हो चुकी है।",
    "App Store में खोलें",
    "तोहफ़ा साझा करें",
    "लिंक कॉपी हो गया",
    "प्रशंसकों का बनाया अनौपचारिक ऐप",
    "वंशवृक्ष में एक सुनहरी रेखा माता-पिता के चित्रों को उनके बेटे के बड़े चित्र से जोड़ती है"
  ],
  "hr": [
    "Karte, obiteljska stabla i vremenske crte za čitatelje. Označite dokle ste pročitali kako biste sakrili nastavak radnje.",
    "Preuzmite besplatnu aplikaciju bez koda",
    "3 mjeseca usluge Fellowship+ besplatno",
    "Otključajte sva obiteljska stabla.",
    "Iskoristite kod do 31. prosinca (PT). Pretplata završava automatski.",
    "Za nove pretplatnike i one kojima je pretplata istekla.",
    "Otvori u App Storeu",
    "Podijeli dar",
    "Poveznica je kopirana",
    "Neslužbena aplikacija obožavatelja",
    "Obiteljsko stablo na kojem zlatna linija povezuje portrete roditelja s većim portretom njihova sina"
  ],
  "hu": [
    "Térképek, családfák és idővonalak olvasóknak. Jelöld be, hol tartasz, hogy elrejtsd a spoilereket.",
    "Az ingyenes app letöltése kód nélkül",
    "3 hónap ingyenes Fellowship+",
    "Az összes családfát megnyithatod.",
    "Váltsd be december 31-ig (PT). Az előfizetés automatikusan véget ér.",
    "Új előfizetőknek és azoknak, akiknek lejárt az előfizetésük.",
    "Megnyitás az App Store-ban",
    "Ajándék megosztása",
    "Link másolva",
    "Nem hivatalos rajongói app",
    "Családfa, amelyen aranyszínű vonal köti össze a szülők portréit a fiuk nagyobb portréjával"
  ],
  "id": [
    "Peta, silsilah keluarga, dan linimasa untuk pembaca. Tandai sampai mana Anda membaca untuk menyembunyikan bocoran.",
    "Unduh aplikasi gratis tanpa kode",
    "Gratis Fellowship+ selama 3 bulan",
    "Buka semua silsilah keluarga.",
    "Tukarkan kode paling lambat 31 Desember (PT). Langganan berakhir otomatis.",
    "Untuk pelanggan baru dan yang masa langganannya sudah berakhir.",
    "Buka di App Store",
    "Bagikan hadiah",
    "Tautan disalin",
    "Aplikasi penggemar tidak resmi",
    "Pohon keluarga dengan garis emas yang menghubungkan potret kedua orang tua dengan potret putra mereka yang lebih besar"
  ],
  "it": [
    "Mappe, alberi genealogici e cronologie per chi legge. Indica fin dove hai letto per nascondere le anticipazioni.",
    "Scarica l’app gratis senza codice",
    "3 mesi di Fellowship+ gratis",
    "Sblocca tutti gli alberi genealogici.",
    "Riscatta entro il 31 dicembre (PT). L’abbonamento termina da solo.",
    "Per i nuovi abbonati e per chi ha un abbonamento già scaduto.",
    "Apri nell’App Store",
    "Condividi il regalo",
    "Link copiato",
    "App non ufficiale creata dai fan",
    "Albero genealogico con una linea dorata che collega i ritratti dei genitori a un ritratto più grande del figlio"
  ],
  "ja": [
    "読書のお供に地図、家系図、年表を。読んだところを設定すると、その先のネタバレを隠せます。",
    "コードなしで無料アプリをダウンロード",
    "Fellowship+ が3か月無料",
    "すべての家系図が開放されます。",
    "12月31日（太平洋時間）までにコードを引き換えてください。期間終了後は自動的に終了します。",
    "初めて登録する方と、以前の登録期間が終了した方が対象です。",
    "App Storeで開く",
    "ギフトを共有",
    "リンクをコピーしました",
    "非公式ファンアプリ",
    "両親の肖像と、ひと回り大きな息子の肖像を金色の線で結んだ家系図"
  ],
  "ko": [
    "독자를 위한 지도, 가계도, 연표를 만나 보세요. 읽은 곳을 설정하면 이후 내용이 가려집니다.",
    "코드 없이 무료 앱 다운로드",
    "Fellowship+ 3개월 무료",
    "모든 가계도를 열어 보세요.",
    "12월 31일(태평양 시간)까지 코드를 사용하세요. 구독은 자동으로 종료됩니다.",
    "신규 구독자와 이전 구독이 만료된 분께 드립니다.",
    "App Store에서 열기",
    "선물 공유하기",
    "링크 복사 완료",
    "비공식 팬 앱",
    "부모의 초상화와 더 크게 그려진 아들의 초상화가 금색 선으로 이어진 가계도"
  ],
  "ms": [
    "Peta, salasilah keluarga dan garis masa untuk pembaca. Tandakan setakat mana anda membaca untuk menyembunyikan jalan cerita seterusnya.",
    "Muat turun aplikasi percuma tanpa kod",
    "Fellowship+ percuma selama 3 bulan",
    "Buka semua salasilah keluarga.",
    "Tebus selewat-lewatnya 31 Disember (PT). Langganan tamat secara automatik.",
    "Untuk pelanggan baharu dan mereka yang langganannya sudah tamat.",
    "Buka dalam App Store",
    "Kongsi hadiah",
    "Pautan disalin",
    "Aplikasi peminat tidak rasmi",
    "Salasilah keluarga dengan garisan emas yang menghubungkan potret ibu bapa dengan potret anak lelaki mereka yang lebih besar"
  ],
  "nl": [
    "Kaarten, stambomen en tijdlijnen voor lezers. Geef aan hoe ver je bent om spoilers te verbergen.",
    "Download de gratis app zonder code",
    "3 maanden gratis Fellowship+",
    "Ontgrendel alle stambomen.",
    "Wissel de code uiterlijk 31 december (PT) in. Het abonnement stopt vanzelf.",
    "Voor nieuwe abonnees en wie eerder een abonnement had dat inmiddels is afgelopen.",
    "Open in de App Store",
    "Deel het cadeau",
    "Link gekopieerd",
    "Onofficiële fanapp",
    "Stamboom met een gouden lijn die de portretten van de ouders verbindt met een groter portret van hun zoon"
  ],
  "no": [
    "Kart, slektstrær og tidslinjer for lesere. Angi hvor langt du har lest for å skjule spoilere.",
    "Last ned appen gratis uten kode",
    "3 måneder gratis med Fellowship+",
    "Få tilgang til alle slektstrær.",
    "Løs inn innen 31. desember (PT). Abonnementet avsluttes automatisk.",
    "For nye og tidligere abonnenter.",
    "Åpne i App Store",
    "Del gaven",
    "Lenken er kopiert",
    "Uoffisiell fanapp",
    "Slektstre med en gyllen linje fra portrettene av foreldrene til et større portrett av sønnen"
  ],
  "pl": [
    "Mapy, drzewa genealogiczne i osie czasu dla czytelników. Zaznacz, gdzie jesteś w książce, aby ukryć spoilery.",
    "Pobierz bezpłatną aplikację bez kodu",
    "3 miesiące Fellowship+ za darmo",
    "Odblokuj wszystkie drzewa genealogiczne.",
    "Wykorzystaj kod do 31 grudnia (PT). Subskrypcja zakończy się automatycznie.",
    "Dla nowych subskrybentów i osób, których subskrypcja wygasła.",
    "Otwórz w App Store",
    "Udostępnij prezent",
    "Skopiowano link",
    "Nieoficjalna aplikacja fanowska",
    "Drzewo genealogiczne ze złotą linią łączącą portrety rodziców z większym portretem ich syna"
  ],
  "pt": [
    "Mapas, árvores genealógicas e linhas do tempo. Marque até onde leu para ocultar spoilers.",
    "Baixe o app grátis sem código",
    "3 meses de Fellowship+ grátis",
    "Desbloqueie todas as árvores genealógicas.",
    "Resgate até 31 de dezembro (PT). A assinatura termina automaticamente.",
    "Para novos assinantes e quem já teve uma assinatura que terminou.",
    "Abrir na App Store",
    "Compartilhar o presente",
    "Link copiado",
    "App não oficial feito por fãs",
    "Árvore genealógica com uma linha dourada que liga os retratos dos pais a um retrato maior do filho"
  ],
  "pt-PT": [
    "Mapas, árvores genealógicas e cronologias. Indique até onde leu para ocultar spoilers.",
    "Descarregue a app grátis sem código",
    "3 meses de Fellowship+ grátis",
    "Desbloqueie todas as árvores genealógicas.",
    "Resgate até 31 de dezembro (PT). A assinatura termina automaticamente.",
    "Para novos assinantes e para quem já teve uma assinatura que terminou.",
    "Abrir na App Store",
    "Partilhar a prenda",
    "Ligação copiada",
    "App não oficial criada por fãs",
    "Árvore genealógica em que uma linha dourada liga os retratos dos pais a um retrato maior do filho"
  ],
  "ro": [
    "Hărți, arbori genealogici și cronologii pentru cititori. Marchează până unde ai citit ca să ascunzi ce urmează.",
    "Descarcă aplicația gratuită fără cod",
    "3 luni de Fellowship+ gratuit",
    "Deblochează toți arborii genealogici.",
    "Folosește codul până pe 31 decembrie (PT). Abonamentul se încheie automat.",
    "Pentru abonații noi și cei al căror abonament a expirat.",
    "Deschide în App Store",
    "Distribuie cadoul",
    "Link copiat",
    "Aplicație neoficială creată de fani",
    "Arbore genealogic în care o linie aurie unește portretele părinților cu un portret mai mare al fiului lor"
  ],
  "ru": [
    "Карты, родословные и хронология событий для читателей. Отметьте, до какого места дочитали, чтобы скрыть спойлеры.",
    "Скачать бесплатное приложение без кода",
    "3 месяца Fellowship+ бесплатно",
    "Откройте все родословные.",
    "Активируйте код до 31 декабря включительно (PT). Подписка закончится автоматически.",
    "Для новых подписчиков и тех, у кого подписка уже закончилась.",
    "Открыть в App Store",
    "Поделиться подарком",
    "Ссылка скопирована",
    "Неофициальное приложение для поклонников",
    "Семейное древо, на котором золотая линия соединяет портреты родителей с более крупным портретом сына"
  ],
  "sk": [
    "Mapy, rodokmene a časové osi pre čitateľov. Označte, kam ste dočítali, a skryte spojlery.",
    "Stiahnuť aplikáciu zadarmo bez kódu",
    "3 mesiace Fellowship+ zadarmo",
    "Odomknite všetky rodokmene.",
    "Kód uplatnite do 31. decembra (PT). Predplatné sa skončí automaticky.",
    "Pre nových predplatiteľov a tých, ktorým predplatné vypršalo.",
    "Otvoriť v App Store",
    "Zdieľať darček",
    "Odkaz sa skopíroval",
    "Neoficiálna fanúšikovská aplikácia",
    "Rodokmeň so zlatou čiarou spájajúcou portréty rodičov s väčším portrétom ich syna"
  ],
  "sv": [
    "Kartor, släktträd och tidslinjer för läsare. Ange hur långt du har läst för att dölja spoilers.",
    "Hämta appen gratis utan kod",
    "3 månader med Fellowship+ gratis",
    "Lås upp alla släktträd.",
    "Lös in senast 31 december (PT). Prenumerationen avslutas automatiskt.",
    "För nya och tidigare prenumeranter.",
    "Öppna i App Store",
    "Dela gåvan",
    "Länken kopierad",
    "Inofficiell fanapp",
    "Släktträd där en gyllene linje förbinder föräldrarnas porträtt med ett större porträtt av deras son"
  ],
  "th": [
    "แผนที่ ผังตระกูล และเส้นเวลาสำหรับนักอ่าน ระบุว่าอ่านถึงไหนเพื่อซ่อนเนื้อหาที่ยังไม่ได้อ่าน",
    "ดาวน์โหลดแอปฟรีโดยไม่ต้องใช้รหัส",
    "ใช้ Fellowship+ ฟรี 3 เดือน",
    "ปลดล็อกผังตระกูลทั้งหมด",
    "ใช้รหัสภายใน 31 ธันวาคม (PT) การสมัครจะสิ้นสุดโดยอัตโนมัติ",
    "สำหรับสมาชิกใหม่และผู้ที่หมดอายุสมาชิกแล้ว",
    "เปิดใน App Store",
    "แชร์ของขวัญ",
    "คัดลอกลิงก์แล้ว",
    "แอปแฟนคลับที่ไม่เป็นทางการ",
    "แผนผังครอบครัวที่มีเส้นสีทองเชื่อมภาพพ่อและแม่กับภาพลูกชายขนาดใหญ่กว่า"
  ],
  "tr": [
    "Okurlar için haritalar, soy ağaçları ve zaman çizelgeleri. Okuduğunuz yeri işaretleyin, sonrasında olanlar gizlensin.",
    "Ücretsiz uygulamayı kod kullanmadan indirin",
    "3 ay ücretsiz Fellowship+",
    "Tüm soy ağaçlarının kilidini açın.",
    "Kodu 31 Aralık sonuna kadar (Pasifik saati) kullanın. Abonelik kendiliğinden sona erer.",
    "Yeni aboneler ve önceki aboneliği sona erenler için.",
    "App Store’da aç",
    "Hediyeyi paylaş",
    "Bağlantı kopyalandı",
    "Resmî olmayan hayran uygulaması",
    "Anne ve babanın portrelerini oğullarının daha büyük portresine altın renkli bir çizgiyle bağlayan soy ağacı"
  ],
  "uk": [
    "Карти, родоводи й хронологія подій для читачів. Позначте, доки дочитали, щоб приховати спойлери.",
    "Завантажити безкоштовний застосунок без коду",
    "3 місяці Fellowship+ безкоштовно",
    "Відкрийте всі родоводи.",
    "Активуйте код до 31 грудня включно (PT). Підписка завершиться автоматично.",
    "Для нових підписників і тих, чия підписка вже закінчилася.",
    "Відкрити в App Store",
    "Поділитися подарунком",
    "Посилання скопійовано",
    "Неофіційний застосунок для шанувальників",
    "Родинне дерево, на якому золота лінія з’єднує портрети батьків із більшим портретом сина"
  ],
  "vi": [
    "Bản đồ, gia phả và dòng thời gian cho độc giả. Đánh dấu chỗ bạn đã đọc đến để ẩn diễn biến tiếp theo.",
    "Tải ứng dụng miễn phí không cần mã",
    "Miễn phí Fellowship+ trong 3 tháng",
    "Mở khóa tất cả gia phả.",
    "Đổi mã chậm nhất vào ngày 31 tháng 12 (giờ Thái Bình Dương). Gói đăng ký sẽ tự kết thúc.",
    "Dành cho người đăng ký mới và người đã hết hạn đăng ký.",
    "Mở trong App Store",
    "Chia sẻ món quà",
    "Đã sao chép liên kết",
    "Ứng dụng không chính thức của người hâm mộ",
    "Cây gia phả với đường màu vàng kim nối chân dung cha mẹ với bức chân dung lớn hơn của con trai họ"
  ],
  "zh-Hans": [
    "读书时随手查地图、家谱和时间线。设置阅读进度，隐藏后续剧情。",
    "无需兑换码，免费下载应用",
    "免费使用 Fellowship+ 3 个月",
    "解锁全部家谱。",
    "请于 12 月 31 日（太平洋时间）结束前兑换。订阅到期自动结束。",
    "仅限新订阅者和订阅已到期的用户。",
    "在 App Store 中打开",
    "分享礼物",
    "链接已复制",
    "非官方粉丝应用",
    "家谱中，金线将父母的肖像与下方较大的儿子肖像相连"
  ],
  "zh-Hant": [
    "閱讀時隨手查地圖、家譜和時間軸。設定閱讀進度，隱藏後續劇情。",
    "無須兌換碼，免費下載 App",
    "免費使用 Fellowship+ 3 個月",
    "解鎖所有家譜。",
    "請於 12 月 31 日（太平洋時間）結束前兌換。訂閱到期自動結束。",
    "僅限新訂閱者及訂閱已到期的使用者。",
    "在 App Store 開啟",
    "分享禮物",
    "已複製連結",
    "非官方粉絲 App",
    "家譜中，金線將父母的肖像與下方較大的兒子肖像相連"
  ]
};
  const lang = navigator.language;
  const base = lang.split("-")[0];
  const locale = messages[lang] ? lang :
    base === "zh" ? (/Hant|TW|HK|MO/.test(lang) ? "zh-Hant" : "zh-Hans") :
    base === "nb" || base === "nn" ? "no" : base;
  let copied = "Link copied", copy = "Copy the gift link";
  if (messages[locale]) {
    const scope = closed ? document.documentElement : gift;
    scope.lang = locale;
    scope.dir = ["he","ar"].includes(base) ? "rtl" : "ltr";
    const [about, download, deal, plus, date, rules, action, send, done, unofficial, treeAlt] = messages[locale];
    for (const [key, value] of Object.entries({about, download, deal, plus, date, rules})) {
      scope.querySelector("." + key).textContent = value.replace("Fellowship+", "\u2066Fellowship+\u2069");
    }
    if (closed) {
      document.title = "Middle-earth Explorer · " + deal;
      document.querySelector(".tree").alt = treeAlt;
      gift.querySelector(".claim span").textContent = action;
      document.querySelector("footer a").textContent = unofficial;
      gift.querySelector("button").textContent = send;
      copied = done;
      copy = send;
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
