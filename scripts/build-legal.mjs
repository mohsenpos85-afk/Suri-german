// Builds the public legal pages (DE = binding, TR + EN = translations) from legal/business.json.
// Run: npm run legal   (also runs before every build)
import { readFileSync, writeFileSync } from "node:fs";
const B = JSON.parse(readFileSync(new URL("../legal/business.json", import.meta.url)));
const OUT = new URL("../public/legal/", import.meta.url);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const REQUIRED = ["name", "street", "zipCity", "email", "supabaseRegion"];
const missing = REQUIRED.filter((k) => !B[k]);
const MISS = { de: "FEHLT", tr: "EKSİK", en: "MISSING" };
const LBL = { name: "Name", street: "Straße / Nr.", zipCity: "PLZ, Ort", email: "E-Mail", supabaseRegion: "Supabase-Region" };
const f = (k, l) => B[k] ? esc(B[k]) : `<mark>[${MISS[l]}: ${LBL[k]}]</mark>`;
const mail = (l) => B.email ? `<a href="mailto:${esc(B.email)}">${esc(B.email)}</a>` : f("email", l);
const addr = (l) => `<p>${f("name", l)}<br>${f("street", l)}<br>${f("zipCity", l)}<br>${esc(B.country)}</p>`;
const p = (...x) => x.map((s) => `<p>${s}</p>`).join("\n");
const ul = (...x) => `<ul>${x.map((s) => `<li>${s}</li>`).join("")}</ul>`;
const h = (t, ...b) => `<h2>${t}</h2>\n${b.join("\n")}`;
const table = (head, rows) => `<div class="tw" tabindex="0"><table><thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const file = (page, l) => `/legal/${page}${l === "de" ? "" : "-" + l}.html`;

const NAV = {
  de: { impressum: "Impressum", datenschutz: "Datenschutz", cookies: "Cookies", agb: "AGB", widerruf: "Widerruf & Erstattung" },
  tr: { impressum: "Künye (Impressum)", datenschutz: "Gizlilik", cookies: "Çerezler", agb: "Kullanım Şartları", widerruf: "Cayma & İade" },
  en: { impressum: "Legal Notice", datenschutz: "Privacy", cookies: "Cookies", agb: "Terms", widerruf: "Withdrawal & Refunds" },
};
const UI = {
  de: { back: "Zur App", stand: "Stand", note: "" },
  tr: { back: "Uygulamaya dön", stand: "Tarih", note: "Bu çeviri bilgi amaçlıdır. Hukuken Almanca metin geçerlidir." },
  en: { back: "Back to the app", stand: "Last updated", note: "This translation is for convenience. The German version is legally binding." },
};
const MISSING_NOTE = {
  de: "Diese Seite ist noch nicht vollständig: Anbieterangaben fehlen.",
  tr: "Bu sayfa henüz tamamlanmadı: işletme bilgileri eksik.",
  en: "This page is not complete yet: provider details are missing.",
};

const C = {};
// ───────────────────────── Impressum
C.impressum = {
  de: (l) => [h("Angaben gemäß § 5 DDG", addr(l)), h("Kontakt", p(`E-Mail: ${mail(l)}${B.phone ? `<br>Telefon: ${esc(B.phone)}` : ""}`)),
    B.register ? h("Registereintrag", p(esc(B.register))) : "", B.vatId ? h("Umsatzsteuer-ID", p(`Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${esc(B.vatId)}`)) : "",
    h("Verantwortlich für den Inhalt", p(`${f("name", l)}, Anschrift wie oben`)),
    h("Verbraucherstreitbeilegung", p("Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.")),
    h("Marken und Unabhängigkeit", p("SURI ist ein unabhängiges Lernangebot. Es besteht keine Verbindung zum Goethe-Institut, zu telc, ÖSD, dem BAMF oder den genannten Rundfunkanstalten. Deren Namen und Marken gehören den jeweiligen Inhabern und werden nur beschreibend genannt."))],
  tr: (l) => [h("§ 5 DDG uyarınca bilgiler", addr(l)), h("İletişim", p(`E-posta: ${mail(l)}${B.phone ? `<br>Telefon: ${esc(B.phone)}` : ""}`)),
    B.register ? h("Sicil kaydı", p(esc(B.register))) : "", B.vatId ? h("KDV numarası", p(esc(B.vatId))) : "",
    h("İçerikten sorumlu", p(`${f("name", l)}, adres yukarıdaki gibi`)),
    h("Tüketici uyuşmazlıkları", p("Bir tüketici hakem kurulu önündeki uyuşmazlık çözüm sürecine katılmaya istekli veya yükümlü değiliz.")),
    h("Markalar ve bağımsızlık", p("SURI bağımsız bir öğrenme uygulamasıdır. Goethe-Institut, telc, ÖSD, BAMF veya adı geçen radyo kurumlarıyla bir bağlantısı yoktur. Bu adlar ve markalar sahiplerine aittir, yalnızca tanımlama amacıyla anılır."))],
  en: (l) => [h("Information under § 5 DDG (Germany)", addr(l)), h("Contact", p(`Email: ${mail(l)}${B.phone ? `<br>Phone: ${esc(B.phone)}` : ""}`)),
    B.register ? h("Register entry", p(esc(B.register))) : "", B.vatId ? h("VAT ID", p(esc(B.vatId))) : "",
    h("Responsible for content", p(`${f("name", l)}, address as above`)),
    h("Consumer dispute resolution", p("We are neither willing nor obliged to take part in dispute resolution before a consumer arbitration board.")),
    h("Trademarks and independence", p("SURI is an independent learning product. It is not affiliated with the Goethe-Institut, telc, ÖSD, BAMF or the broadcasters mentioned. Their names and marks belong to their owners and are used only descriptively."))],
};
// ───────────────────────── Datenschutz
C.datenschutz = {
  de: (l) => [
    h("1. Verantwortlicher", addr(l), p(`E-Mail: ${mail(l)}`)),
    h("2. Kurz gesagt", ul("Keine Werbung, keine Analyse- oder Tracking-Dienste, kein Verkauf von Daten.", "Du kannst die App ohne Konto nutzen. Dann bleibt dein Lernstand auf deinem Gerät.", "Texte und Dokumente gehen nur dann an einen KI-Dienst, wenn du eine KI-Funktion benutzt.")),
    h("3. Welche Daten wir verarbeiten", table(["Zweck", "Daten", "Rechtsgrundlage", "Empfänger", "Dauer"], [
      ["Bereitstellung der Seite", "IP-Adresse, Zeitpunkt, Browser- und Gerätedaten", "Art. 6 Abs. 1 lit. f DSGVO (sicherer Betrieb)", "Vercel Inc., USA (Hosting)", "kurzzeitige Server-Logs des Hosters"],
      ["Konto", "Name, E-Mail, Passwort (nur als Hash), Zeitpunkt der Zustimmung zu den AGB", "Art. 6 Abs. 1 lit. b DSGVO", `Supabase (Datenbank und Anmeldung, Region: ${f("supabaseRegion", l)})`, "bis zur Löschung des Kontos"],
      ["Anmeldung mit Google (freiwillig)", "Name, E-Mail und Profilkennung aus deinem Google-Konto", "Art. 6 Abs. 1 lit. b DSGVO", "Google Ireland Ltd., Supabase", "bis zur Löschung des Kontos"],
      ["Lernstand", "Fortschritt, Punkte, Serie, Favoriten, Karten", "Art. 6 Abs. 1 lit. b DSGVO", "dein Gerät; mit Konto auch Supabase", "bis du ihn oder das Konto löschst"],
      ["KI-Tutor, KI-Tests, Übersetzungen", "deine Eingaben und der zugehörige Lerntext", "Art. 6 Abs. 1 lit. b DSGVO", "Supabase (Weiterleitung), Anthropic PBC, USA", "bei uns keine Speicherung der Chats auf dem Server; Übersetzungen werden auf deinem Gerät zwischengespeichert"],
      ["Dokument-Assistent", "Foto oder PDF deines Dokuments, darin evtl. Gesundheits- oder Finanzdaten", "Einwilligung, Art. 6 Abs. 1 lit. a und Art. 9 Abs. 2 lit. a DSGVO", "Supabase (Weiterleitung), Anthropic PBC, USA", "Ergebnisse nur auf deinem Gerät, dort löschbar"],
      ["Radio", "IP-Adresse, erst wenn du auf Play drückst", "Art. 6 Abs. 1 lit. b DSGVO", "Deutschlandradio bzw. WDR und deren Streaming-Dienstleister", "nach deren Datenschutzerklärung"],
      ["Kontaktaufnahme", "deine Nachricht und E-Mail-Adresse", "Art. 6 Abs. 1 lit. b oder f DSGVO", "unser E-Mail-Anbieter", "bis die Anfrage erledigt ist, danach nur soweit gesetzlich nötig"],
    ])),
    h("4. Übermittlung in die USA", p("Vercel, Anthropic und ggf. Google verarbeiten Daten auch in den USA. Grundlage ist ein Angemessenheitsbeschluss der EU-Kommission (EU-US Data Privacy Framework), soweit der Anbieter zertifiziert ist, sonst EU-Standardvertragsklauseln (Art. 46 DSGVO).")),
    h("5. Künstliche Intelligenz", p("Antworten des KI-Tutors, KI-Tests, automatische Übersetzungen und Dokument-Erklärungen werden von einem KI-System erzeugt und können Fehler enthalten. Es findet keine automatisierte Entscheidung mit rechtlicher Wirkung statt (Art. 22 DSGVO). Gib im Chat bitte keine sensiblen Daten ein.")),
    h("6. Kamera, Sprache, Schriftarten", p("Die Kamera wird nur benutzt, wenn du im Dokument-Assistenten ein Foto aufnimmst. Die Aussprache nutzt die Sprachausgabe deines Browsers oder Geräts; je nach Hersteller kann der vorgelesene Text dabei an dessen Dienst gehen. Schriftarten liegen auf unserem eigenen Server; es wird keine Verbindung zu Google Fonts aufgebaut.")),
    h("7. Einwilligung widerrufen", p("Die Einwilligung für den Dokument-Assistenten kannst du jederzeit in der App unter „Profil“ mit Wirkung für die Zukunft widerrufen.")),
    h("8. Deine Rechte", p("Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20 DSGVO). Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO)."), p("<strong>Widerspruchsrecht (Art. 21 DSGVO): Soweit wir Daten auf Grundlage berechtigter Interessen verarbeiten, kannst du aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen.</strong>")),
    h("9. Konto löschen", p("Unter „Profil → Konto löschen“ löschst du dein Konto, die Daten auf dem Server und die Daten der App auf diesem Gerät. Ohne Konto genügt es, die Website-Daten im Browser zu löschen.")),
    h("10. Pflichtangaben und Alter", p("Für ein Konto brauchen wir Name, E-Mail und Passwort; ohne sie ist kein Konto möglich. Ein Konto dürfen Personen ab 16 Jahren anlegen.")),
    h("11. Änderungen", p("Wenn sich die App ändert, passen wir diese Erklärung an. Es gilt die hier veröffentlichte Fassung.")),
  ],
  tr: (l) => [
    h("1. Sorumlu", addr(l), p(`E-posta: ${mail(l)}`)),
    h("2. Kısaca", ul("Reklam yok, analiz veya takip hizmeti yok, veri satışı yok.", "Uygulamayı hesap açmadan kullanabilirsin. O zaman ilerlemen yalnızca cihazında kalır.", "Metinler ve belgeler yalnızca bir yapay zekâ özelliğini kullandığında yapay zekâ hizmetine gider.")),
    h("3. İşlediğimiz veriler", table(["Amaç", "Veri", "Hukuki dayanak", "Alıcı", "Süre"], [
      ["Sitenin sunulması", "IP adresi, zaman, tarayıcı ve cihaz bilgisi", "GDPR md. 6/1-f (güvenli işletim)", "Vercel Inc., ABD (barındırma)", "barındırıcının kısa süreli kayıtları"],
      ["Hesap", "ad, e-posta, şifre (yalnızca hash), şartların kabul zamanı", "GDPR md. 6/1-b", `Supabase (veritabanı ve giriş, bölge: ${f("supabaseRegion", l)})`, "hesap silinene kadar"],
      ["Google ile giriş (isteğe bağlı)", "Google hesabından ad, e-posta ve profil kimliği", "GDPR md. 6/1-b", "Google Ireland Ltd., Supabase", "hesap silinene kadar"],
      ["Öğrenme ilerlemesi", "ilerleme, puan, seri, favoriler, kartlar", "GDPR md. 6/1-b", "cihazın; hesabın varsa Supabase", "sen veya hesap silinene kadar"],
      ["AI Tutor, AI testleri, çeviriler", "yazdıkların ve ilgili ders metni", "GDPR md. 6/1-b", "Supabase (iletim), Anthropic PBC, ABD", "sohbetler sunucumuzda saklanmaz; çeviriler cihazında önbelleğe alınır"],
      ["Belge Asistanı", "belgenin fotoğrafı veya PDF'i; içinde sağlık veya mali veri olabilir", "açık rıza, GDPR md. 6/1-a ve 9/2-a", "Supabase (iletim), Anthropic PBC, ABD", "sonuçlar yalnızca cihazında, oradan silinebilir"],
      ["Radyo", "IP adresi, yalnızca Oynat'a bastığında", "GDPR md. 6/1-b", "Deutschlandradio veya WDR ve yayın sağlayıcıları", "onların gizlilik metnine göre"],
      ["İletişim", "mesajın ve e-posta adresin", "GDPR md. 6/1-b veya f", "e-posta sağlayıcımız", "talep sonuçlanana kadar, sonrası yalnızca yasal zorunluluk varsa"],
    ])),
    h("4. ABD'ye aktarım", p("Vercel, Anthropic ve gerektiğinde Google verileri ABD'de de işler. Dayanak, sağlayıcı sertifikalıysa AB Komisyonu'nun yeterlilik kararı (EU-US Data Privacy Framework), değilse AB Standart Sözleşme Maddeleridir (GDPR md. 46).")),
    h("5. Yapay zekâ", p("AI Tutor cevapları, AI testleri, otomatik çeviriler ve belge açıklamaları bir yapay zekâ sistemi tarafından üretilir ve hata içerebilir. Hukuki sonuç doğuran otomatik karar verilmez (GDPR md. 22). Sohbete hassas bilgi yazma.")),
    h("6. Kamera, ses, yazı tipleri", p("Kamera yalnızca Belge Asistanı'nda fotoğraf çekerken kullanılır. Telaffuz, tarayıcının veya cihazın ses özelliğini kullanır; üreticiye göre okunan metin onun hizmetine gidebilir. Yazı tipleri kendi sunucumuzdadır; Google Fonts'a bağlantı kurulmaz.")),
    h("7. Rızayı geri alma", p("Belge Asistanı için verdiğin onayı uygulamada “Profil” altında istediğin zaman ileriye dönük olarak geri alabilirsin.")),
    h("8. Hakların", p("Bilgi alma (md. 15), düzeltme (16), silme (17), kısıtlama (18) ve veri taşınabilirliği (20) haklarına sahipsin. Bir veri koruma kurumuna şikâyet edebilirsin (md. 77)."), p("<strong>İtiraz hakkı (GDPR md. 21): Meşru menfaate dayalı işlemelere, özel durumundan kaynaklanan nedenlerle istediğin zaman itiraz edebilirsin.</strong>")),
    h("9. Hesabı silme", p("“Profil → Hesabı Sil” ile hesabını, sunucudaki verileri ve uygulamanın bu cihazdaki verilerini silersin. Hesabın yoksa tarayıcıdaki site verilerini silmen yeterlidir.")),
    h("10. Zorunlu bilgiler ve yaş", p("Hesap için ad, e-posta ve şifre gerekir; bunlar olmadan hesap açılamaz. Hesap açmak için en az 16 yaşında olmak gerekir.")),
    h("11. Değişiklikler", p("Uygulama değişirse bu metni güncelleriz. Burada yayınlanan sürüm geçerlidir.")),
  ],
  en: (l) => [
    h("1. Controller", addr(l), p(`Email: ${mail(l)}`)),
    h("2. In short", ul("No ads, no analytics or tracking services, no sale of data.", "You can use the app without an account. Your progress then stays on your device.", "Texts and documents go to an AI service only when you use an AI feature.")),
    h("3. What we process", table(["Purpose", "Data", "Legal basis", "Recipient", "Duration"], [
      ["Delivering the site", "IP address, time, browser and device data", "Art. 6(1)(f) GDPR (secure operation)", "Vercel Inc., USA (hosting)", "short-lived server logs of the host"],
      ["Account", "name, email, password (hash only), time you accepted the terms", "Art. 6(1)(b) GDPR", `Supabase (database and sign-in, region: ${f("supabaseRegion", l)})`, "until the account is deleted"],
      ["Google sign-in (optional)", "name, email and profile ID from your Google account", "Art. 6(1)(b) GDPR", "Google Ireland Ltd., Supabase", "until the account is deleted"],
      ["Learning progress", "progress, points, streak, favourites, cards", "Art. 6(1)(b) GDPR", "your device; with an account also Supabase", "until you delete it or the account"],
      ["AI tutor, AI tests, translations", "what you type and the related lesson text", "Art. 6(1)(b) GDPR", "Supabase (forwarding), Anthropic PBC, USA", "chats are not stored on our server; translations are cached on your device"],
      ["Document assistant", "photo or PDF of your document, which may contain health or financial data", "consent, Art. 6(1)(a) and 9(2)(a) GDPR", "Supabase (forwarding), Anthropic PBC, USA", "results only on your device, where you can delete them"],
      ["Radio", "IP address, only after you press play", "Art. 6(1)(b) GDPR", "Deutschlandradio or WDR and their streaming providers", "under their privacy policies"],
      ["Contacting us", "your message and email address", "Art. 6(1)(b) or (f) GDPR", "our email provider", "until resolved, then only as required by law"],
    ])),
    h("4. Transfers to the USA", p("Vercel, Anthropic and, where used, Google also process data in the USA. The basis is the EU Commission's adequacy decision (EU-US Data Privacy Framework) where the provider is certified, otherwise EU standard contractual clauses (Art. 46 GDPR).")),
    h("5. Artificial intelligence", p("AI tutor answers, AI tests, automatic translations and document explanations are produced by an AI system and may contain mistakes. No automated decisions with legal effect are made (Art. 22 GDPR). Please do not enter sensitive data in the chat.")),
    h("6. Camera, speech, fonts", p("The camera is used only when you take a photo in the document assistant. Pronunciation uses the speech output of your browser or device; depending on the vendor, the spoken text may be sent to its service. Fonts are served from our own server; no connection to Google Fonts is made.")),
    h("7. Withdrawing consent", p("You can withdraw consent for the document assistant at any time in the app under “Profile”, with effect for the future.")),
    h("8. Your rights", p("You have the right of access (Art. 15), rectification (16), erasure (17), restriction (18) and data portability (20 GDPR). You can complain to a data protection authority (Art. 77)."), p("<strong>Right to object (Art. 21 GDPR): where we rely on legitimate interests, you can object at any time on grounds relating to your particular situation.</strong>")),
    h("9. Deleting your account", p("“Profile → Delete account” deletes your account, the data on the server and the app's data on this device. Without an account, clearing the site data in your browser is enough.")),
    h("10. Required data and age", p("An account needs a name, email and password; without them no account is possible. You must be at least 16 to create one.")),
    h("11. Changes", p("We update this policy when the app changes. The version published here applies.")),
  ],
};
// ───────────────────────── Cookies
const keyRows = {
  de: [["Anmeldung", "<code>sb-…</code>", "hält dich angemeldet", "bis zur Abmeldung"], ["Lernstand", "<code>fuxi_…</code>, <code>suri_…</code>", "Fortschritt, Favoriten, Karten, Timer, Plan", "bis du ihn löschst"], ["Einstellungen", "<code>ob_data</code>, <code>ferbun_onboarded</code>", "Sprache, Name, Lernziele, Tag-/Nachtmodus", "bis du sie löschst"], ["Dokument-Assistent", "<code>docassist_…</code>", "deine Einwilligung und letzte Ergebnisse", "bis du sie löschst"], ["Offline-Cache", "Service Worker", "App startet schneller und ohne Netz", "bis zum nächsten Update"]],
  tr: [["Giriş", "<code>sb-…</code>", "oturumunu açık tutar", "çıkış yapana kadar"], ["İlerleme", "<code>fuxi_…</code>, <code>suri_…</code>", "ilerleme, favoriler, kartlar, zamanlayıcı, plan", "sen silene kadar"], ["Ayarlar", "<code>ob_data</code>, <code>ferbun_onboarded</code>", "dil, ad, hedefler, gece/gündüz modu", "sen silene kadar"], ["Belge Asistanı", "<code>docassist_…</code>", "onayın ve son sonuçlar", "sen silene kadar"], ["Çevrimdışı önbellek", "Service Worker", "uygulama daha hızlı ve internetsiz açılır", "sonraki güncellemeye kadar"]],
  en: [["Sign-in", "<code>sb-…</code>", "keeps you signed in", "until you sign out"], ["Progress", "<code>fuxi_…</code>, <code>suri_…</code>", "progress, favourites, cards, timer, plan", "until you delete it"], ["Settings", "<code>ob_data</code>, <code>ferbun_onboarded</code>", "language, name, goals, day/night mode", "until you delete them"], ["Document assistant", "<code>docassist_…</code>", "your consent and recent results", "until you delete them"], ["Offline cache", "service worker", "the app starts faster and without a connection", "until the next update"]],
};
C.cookies = {
  de: () => [h("Keine Tracking-Cookies", p("SURI setzt keine Werbe-, Analyse- oder Tracking-Cookies. Wir nutzen nur den lokalen Speicher deines Browsers für Dinge, die die App zum Funktionieren braucht.")), h("Was gespeichert wird", table(["Bereich", "Schlüssel", "Wofür", "Dauer"], keyRows.de)), h("Warum es kein Cookie-Banner gibt", p("Speicherung, die für einen ausdrücklich gewünschten Dienst unbedingt erforderlich ist, braucht keine Einwilligung (§ 25 Abs. 2 Nr. 2 TDDDG). Sollten wir später Analyse- oder Werbedienste einsetzen, fragen wir vorher.")), h("Löschen", p("Du kannst alles im Browser unter „Website-Daten löschen“ oder mit „Konto löschen“ in der App entfernen. Dein Lernstand auf diesem Gerät geht dabei verloren.")), h("Andere Anbieter", p("Bei der Anmeldung mit Google und beim Öffnen von Sender-Websites gelten die Cookie-Regeln dieser Anbieter."))],
  tr: () => [h("Takip çerezi yok", p("SURI reklam, analiz veya takip çerezi kullanmaz. Yalnızca uygulamanın çalışması için gerekli şeyleri tarayıcının yerel deposunda tutarız.")), h("Neler saklanır", table(["Alan", "Anahtar", "Ne için", "Süre"], keyRows.tr)), h("Neden çerez onay penceresi yok", p("Kullanıcının açıkça istediği hizmet için mutlaka gerekli olan saklama onay gerektirmez (§ 25/2 no. 2 TDDDG). İleride analiz veya reklam hizmeti kullanırsak önce sana sorarız.")), h("Silme", p("Hepsini tarayıcıdaki “site verilerini sil” seçeneğiyle veya uygulamadaki “Hesabı Sil” ile kaldırabilirsin. Bu cihazdaki ilerlemen de silinir.")), h("Diğer sağlayıcılar", p("Google ile girişte ve radyo kanallarının sitelerini açtığında o sağlayıcıların çerez kuralları geçerlidir."))],
  en: () => [h("No tracking cookies", p("SURI sets no advertising, analytics or tracking cookies. We only use your browser's local storage for things the app needs to work.")), h("What is stored", table(["Area", "Key", "Purpose", "Duration"], keyRows.en)), h("Why there is no cookie banner", p("Storage that is strictly necessary for a service you asked for needs no consent (§ 25(2) no. 2 TDDDG). If we ever add analytics or advertising services, we will ask first.")), h("Deleting it", p("Remove everything with “clear site data” in your browser or “Delete account” in the app. Your progress on this device is then lost.")), h("Other providers", p("When you sign in with Google or open a broadcaster's website, their cookie rules apply."))],
};
// ───────────────────────── AGB
C.agb = {
  de: (l) => [
    h("1. Anbieter und Geltung", p(`Diese Bedingungen gelten für die Nutzung der Lern-App SURI von ${f("name", l)} (siehe <a href="${file("impressum", l)}">Impressum</a>) durch Verbraucherinnen und Verbraucher.`)),
    h("2. Leistung", p("SURI bietet Übungen, Texte, Prüfungsvorbereitung und KI-Funktionen zum Deutschlernen. Niveau A1 ist kostenlos. A2 bis C2 gehören zum Plan „Pro“. Ein bestimmter Lernerfolg oder das Bestehen einer Prüfung ist nicht geschuldet. SURI ist kein offizieller Prüfungsanbieter und stellt keine anerkannten Zertifikate aus.")),
    h("3. Konto", p("Ein Konto ist freiwillig und ab 16 Jahren möglich. Bitte mache richtige Angaben und halte dein Passwort geheim. Du kannst dein Konto jederzeit in der App löschen. Ein laufendes Abo musst du gesondert kündigen.")),
    h("4. Pro: Vertragsschluss und Preise", p("Die Darstellung in der App ist noch kein bindendes Angebot. Du bestellst verbindlich, indem du den Bestell-Button anklickst; der Vertrag kommt mit unserer Bestätigung per E-Mail oder der Freischaltung zustande. Es gelten die in der App angezeigten Endpreise. Beim Kauf über Apple App Store oder Google Play gelten zusätzlich deren Bedingungen, auch für Zahlung, Kündigung und Erstattung.")),
    h("5. Laufzeit und Kündigung", ul("Monatsabo: verlängert sich jeweils um einen Monat, jederzeit zum Ende des laufenden Monats kündbar.", "Jahresabo: Laufzeit 12 Monate, kündbar bis zum Ende der Laufzeit. Danach läuft es auf unbestimmte Zeit weiter und ist jederzeit mit einer Frist von höchstens einem Monat kündbar.", "Probezeit: Wird eine kostenlose Probezeit angezeigt und nicht vor ihrem Ende gekündigt, beginnt das bezahlte Abo.", "Einmalkauf („Lebenslang“): keine Verlängerung. Der Zugang besteht, solange SURI angeboten wird.", "Das Recht zur außerordentlichen Kündigung bleibt unberührt.")),
    h("6. Widerruf", p(`Bei Käufen steht dir ein gesetzliches Widerrufsrecht zu. Einzelheiten: <a href="${file("widerruf", l)}">Widerruf & Erstattung</a>.`)),
    h("7. KI-Funktionen", p("KI-Antworten können falsch oder unvollständig sein. Erklärungen des Dokument-Assistenten sind keine Rechts-, Steuer- oder medizinische Beratung. Prüfe Fristen und wichtige Angaben immer im Original oder bei einer Fachstelle.")),
    h("8. Deine Pflichten", p("Nutze die App nicht rechtswidrig, umgehe keine Zugangssperren, lies Inhalte nicht automatisiert aus und lade nur Dokumente hoch, die du verarbeiten lassen darfst.")),
    h("9. Rechte an Inhalten", p("Die Inhalte der App sind urheberrechtlich geschützt. Du darfst sie für dein eigenes Lernen nutzen, aber nicht verbreiten oder verkaufen.")),
    h("10. Verfügbarkeit, Mängel, Änderungen", p("Kurze Unterbrechungen durch Wartung oder Störungen sind möglich. Radioprogramme stammen von den Sendern und können jederzeit entfallen. Für digitale Produkte gelten die gesetzlichen Mängelrechte (§§ 327 ff. BGB). Änderungen bezahlter Leistungen erfolgen nur aus triftigem Grund, ohne Mehrkosten und nach § 327r BGB.")),
    h("11. Haftung", p("Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit und nach dem Produkthaftungsgesetz. Bei einfacher Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Vertragspflichten, begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Wesentlich sind Pflichten, deren Erfüllung den Vertrag erst ermöglicht und auf die du vertrauen darfst.")),
    h("12. Schluss", p("Es gilt deutsches Recht. Zwingende Verbraucherschutzvorschriften des Staates, in dem du lebst, bleiben anwendbar. Ist eine Klausel unwirksam, gilt insoweit das Gesetz.")),
  ],
  tr: (l) => [
    h("1. Sağlayıcı ve kapsam", p(`Bu şartlar, ${f("name", l)} (bkz. <a href="${file("impressum", l)}">Künye</a>) tarafından sunulan SURI öğrenme uygulamasının tüketiciler tarafından kullanımı için geçerlidir.`)),
    h("2. Hizmet", p("SURI Almanca öğrenmek için alıştırmalar, metinler, sınav hazırlığı ve yapay zekâ özellikleri sunar. A1 seviyesi ücretsizdir. A2–C2 “Pro” planındadır. Belirli bir öğrenme başarısı veya sınavı geçme garantisi verilmez. SURI resmî bir sınav kurumu değildir ve tanınan sertifika vermez.")),
    h("3. Hesap", p("Hesap isteğe bağlıdır ve 16 yaşından itibaren açılabilir. Doğru bilgi ver ve şifreni gizli tut. Hesabını uygulamadan istediğin zaman silebilirsin. Devam eden bir aboneliği ayrıca iptal etmen gerekir.")),
    h("4. Pro: sözleşme ve fiyatlar", p("Uygulamadaki gösterim henüz bağlayıcı teklif değildir. Sipariş butonuna basarak bağlayıcı sipariş verirsin; sözleşme e-posta onayımızla veya erişimin açılmasıyla kurulur. Uygulamada görünen toplam fiyatlar geçerlidir. Apple App Store veya Google Play üzerinden alımlarda ödeme, iptal ve iade dahil onların şartları da geçerlidir.")),
    h("5. Süre ve iptal", ul("Aylık abonelik: birer ay uzar, içinde bulunulan ayın sonuna kadar istediğin zaman iptal edilebilir.", "Yıllık abonelik: 12 ay sürer, süre bitene kadar iptal edilebilir. Sonra belirsiz süreli devam eder ve en fazla bir aylık süreyle her zaman iptal edilebilir.", "Deneme: Ücretsiz deneme gösterilir ve bitmeden iptal edilmezse ücretli abonelik başlar.", "Tek ödeme (“Ömür boyu”): uzama yok. Erişim, SURI sunulduğu sürece geçerlidir.", "Haklı nedenle derhal fesih hakkı saklıdır.")),
    h("6. Cayma", p(`Satın almalarda yasal cayma hakkın vardır. Ayrıntılar: <a href="${file("widerruf", l)}">Cayma & İade</a>.`)),
    h("7. Yapay zekâ özellikleri", p("Yapay zekâ cevapları yanlış veya eksik olabilir. Belge Asistanı'nın açıklamaları hukuki, mali veya tıbbi danışmanlık değildir. Süreleri ve önemli bilgileri her zaman asıl belgeden veya uzman bir kurumdan kontrol et.")),
    h("8. Yükümlülüklerin", p("Uygulamayı hukuka aykırı kullanma, erişim engellerini aşma, içerikleri otomatik olarak çekme ve yalnızca işletmeye yetkili olduğun belgeleri yükle.")),
    h("9. İçerik hakları", p("Uygulamanın içerikleri telif hakkıyla korunur. Kendi öğrenimin için kullanabilirsin, dağıtamaz veya satamazsın.")),
    h("10. Erişilebilirlik, ayıp, değişiklik", p("Bakım veya arıza nedeniyle kısa kesintiler olabilir. Radyo yayınları kanallara aittir ve her zaman kalkabilir. Dijital ürünlerde yasal ayıp hakları geçerlidir (§§ 327 vd. BGB). Ücretli hizmet yalnızca geçerli bir nedenle, ek ücret olmadan ve § 327r BGB'ye göre değiştirilir.")),
    h("11. Sorumluluk", p("Kasıt ve ağır ihmalde, yaşam, beden veya sağlığın zarar görmesinde ve ürün sorumluluğu yasasına göre sınırsız sorumluyuz. Hafif ihmalde yalnızca temel sözleşme yükümlülüklerinin ihlalinden, öngörülebilir ve sözleşmeye tipik zararla sınırlı sorumluyuz. Temel yükümlülükler, sözleşmenin yerine gelmesini sağlayan ve güvenebileceğin yükümlülüklerdir.")),
    h("12. Son hükümler", p("Alman hukuku geçerlidir. Yaşadığın ülkenin emredici tüketici koruma kuralları saklıdır. Bir madde geçersizse yerine yasa uygulanır.")),
  ],
  en: (l) => [
    h("1. Provider and scope", p(`These terms apply to consumers using the learning app SURI provided by ${f("name", l)} (see <a href="${file("impressum", l)}">Legal Notice</a>).`)),
    h("2. Service", p("SURI offers exercises, texts, exam preparation and AI features for learning German. Level A1 is free. A2 to C2 are part of the “Pro” plan. No particular learning result or exam pass is promised. SURI is not an official exam provider and issues no recognised certificates.")),
    h("3. Account", p("An account is optional and available from age 16. Please give correct details and keep your password secret. You can delete your account in the app at any time. A running subscription must be cancelled separately.")),
    h("4. Pro: contract and prices", p("What the app shows is not yet a binding offer. You place a binding order by clicking the order button; the contract is formed by our email confirmation or by unlocking access. The total prices shown in the app apply. For purchases through the Apple App Store or Google Play, their terms also apply, including for payment, cancellation and refunds.")),
    h("5. Term and cancellation", ul("Monthly plan: renews by one month at a time; cancel any time to the end of the current month.", "Yearly plan: runs 12 months; cancel up to the end of the term. It then continues indefinitely and can be cancelled at any time with at most one month's notice.", "Trial: if a free trial is shown and not cancelled before it ends, the paid plan starts.", "One-time purchase (“Lifetime”): no renewal. Access lasts for as long as SURI is offered.", "The right to terminate for good cause is unaffected.")),
    h("6. Withdrawal", p(`You have a statutory right of withdrawal for purchases. Details: <a href="${file("widerruf", l)}">Withdrawal & Refunds</a>.`)),
    h("7. AI features", p("AI answers can be wrong or incomplete. Document assistant explanations are not legal, tax or medical advice. Always check deadlines and important details in the original or with a professional.")),
    h("8. Your obligations", p("Do not use the app unlawfully, bypass access limits or scrape content, and only upload documents you are allowed to have processed.")),
    h("9. Rights in content", p("The app's content is protected by copyright. You may use it for your own learning but not distribute or sell it.")),
    h("10. Availability, defects, changes", p("Short interruptions for maintenance or faults are possible. Radio programmes come from the broadcasters and can end at any time. Statutory rights for defective digital products apply (§§ 327 ff. BGB). Paid services change only for a valid reason, at no extra cost and under § 327r BGB.")),
    h("11. Liability", p("We are fully liable for intent and gross negligence, for injury to life, body or health, and under product liability law. For simple negligence we are liable only for breach of essential contractual duties, limited to the foreseeable damage typical for the contract. Essential duties are those that make the contract possible and on which you may rely.")),
    h("12. Final provisions", p("German law applies. Mandatory consumer protection rules of the country where you live remain applicable. If a clause is invalid, the law applies in its place.")),
  ],
};
// ───────────────────────── Widerruf
C.widerruf = {
  de: (l) => [
    p("<strong>Hinweis:</strong> Zurzeit können in SURI noch keine kostenpflichtigen Pläne gekauft werden. Diese Regeln gelten, sobald der Kauf möglich ist."),
    h("Widerrufsrecht", p("Du hast das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsschlusses."), p("Um dein Widerrufsrecht auszuüben, musst du uns mittels einer eindeutigen Erklärung (z. B. Brief oder E-Mail) über deinen Entschluss informieren, diesen Vertrag zu widerrufen:"), addr(l), p(`E-Mail: ${mail(l)}`), p("Du kannst dafür das Muster unten verwenden, das ist aber nicht vorgeschrieben. Zur Wahrung der Frist reicht es, die Mitteilung vor Ablauf der Widerrufsfrist abzusenden.")),
    h("Folgen des Widerrufs", p("Wenn du diesen Vertrag widerrufst, zahlen wir dir alle Zahlungen, die wir von dir erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab Eingang deines Widerrufs zurück. Wir verwenden dasselbe Zahlungsmittel wie bei der ursprünglichen Zahlung, außer wir haben ausdrücklich etwas anderes vereinbart. Für die Rückzahlung berechnen wir keine Entgelte.")),
    h("Kauf über Apple oder Google", p("Hast du im App Store oder bei Google Play gekauft, wickelt der jeweilige Store Zahlung und Erstattung ab. Stelle den Antrag dort.")),
    h("Nach Ablauf der Frist", p("Nach vierzehn Tagen kannst du dein Abo kündigen, siehe <a href=\"" + file("agb", l) + "\">AGB, Nr. 5</a>. Deine gesetzlichen Rechte bei Mängeln bleiben bestehen.")),
    h("Muster-Widerrufsformular", `<div class="form"><p>An: ${f("name", l)}, ${f("street", l)}, ${f("zipCity", l)}, ${f("email", l)}</p><p>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung / Bereitstellung digitaler Inhalte (*):</p><p>Bestellt am (*) / erhalten am (*):<br>Name des/der Verbraucher(s):<br>Anschrift des/der Verbraucher(s):<br>Unterschrift (nur bei Mitteilung auf Papier):<br>Datum:</p><p><small>(*) Unzutreffendes streichen.</small></p></div>`),
  ],
  tr: (l) => [
    p("<strong>Not:</strong> Şu anda SURI'de henüz ücretli plan satın alınamıyor. Bu kurallar satış açıldığında geçerli olur."),
    h("Cayma hakkı", p("Sözleşmenin kurulduğu günden itibaren on dört gün içinde neden göstermeden sözleşmeden cayabilirsin."), p("Bunun için açık bir beyanla (örneğin mektup veya e-posta) bize haber vermen gerekir:"), addr(l), p(`E-posta: ${mail(l)}`), p("Aşağıdaki örneği kullanabilirsin, zorunlu değildir. Süre dolmadan bildirimi göndermen yeterlidir.")),
    h("Caymanın sonucu", p("Senden aldığımız tüm ödemeleri gecikmeden, en geç cayma bildiriminin bize ulaşmasından itibaren on dört gün içinde iade ederiz. Açıkça başka bir şey kararlaştırılmadıysa ödemede kullandığın aynı yöntemi kullanırız. İade için ücret almayız.")),
    h("Apple veya Google üzerinden alım", p("App Store veya Google Play'den aldıysan ödeme ve iadeyi ilgili mağaza yürütür. Talebini orada aç.")),
    h("Süre geçtikten sonra", p("On dört günden sonra aboneliğini iptal edebilirsin, bkz. <a href=\"" + file("agb", l) + "\">Kullanım Şartları, madde 5</a>. Ayıplı üründeki yasal hakların saklıdır.")),
    h("Örnek cayma formu", `<div class="form"><p>Alıcı: ${f("name", l)}, ${f("street", l)}, ${f("zipCity", l)}, ${f("email", l)}</p><p>Aşağıdaki hizmetin / dijital içeriğin sağlanmasına ilişkin sözleşmeden cayıyorum:</p><p>Sipariş tarihi:<br>Ad soyad:<br>Adres:<br>İmza (yalnızca kâğıt bildirimde):<br>Tarih:</p></div>`),
  ],
  en: (l) => [
    p("<strong>Note:</strong> Paid plans cannot be bought in SURI yet. These rules apply once purchases are available."),
    h("Right of withdrawal", p("You may withdraw from the contract within fourteen days without giving a reason. The period is fourteen days from the day the contract was concluded."), p("To do so, tell us with a clear statement (for example by letter or email):"), addr(l), p(`Email: ${mail(l)}`), p("You may use the model form below, but you do not have to. It is enough to send your notice before the period ends.")),
    h("Effects of withdrawal", p("We refund all payments received from you without undue delay, at the latest within fourteen days of receiving your withdrawal. We use the same means of payment you used, unless expressly agreed otherwise, and charge no fee for the refund.")),
    h("Purchases through Apple or Google", p("If you bought in the App Store or on Google Play, that store handles payment and refunds. Please make the request there.")),
    h("After the period", p("After fourteen days you can cancel your subscription, see <a href=\"" + file("agb", l) + "\">Terms, no. 5</a>. Your statutory rights for defects remain.")),
    h("Model withdrawal form", `<div class="form"><p>To: ${f("name", l)}, ${f("street", l)}, ${f("zipCity", l)}, ${f("email", l)}</p><p>I hereby withdraw from my contract for the following service / digital content:</p><p>Ordered on:<br>Name:<br>Address:<br>Signature (only on paper):<br>Date:</p></div>`),
  ],
};

const CSS = `:root{color-scheme:light dark;--bg:#f6f4ec;--ink:#1f2a1a;--mut:#55604c;--line:#cfd3c1;--card:#fff;--a:#3f5f12}
@media (prefers-color-scheme:dark){:root{--bg:#121710;--ink:#eef3e6;--mut:#b3bea6;--line:#37402f;--card:#1b2217;--a:#c9f04a}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:anywhere}
main,header,footer{max-width:760px;margin:0 auto;padding:20px}main{padding-bottom:40px}h1{font-size:27px;line-height:1.2;margin:8px 0 4px;hyphens:auto}h2{font-size:18px;margin:30px 0 8px}
a{color:var(--a)}a:focus-visible,.tw:focus-visible{outline:3px solid var(--a);outline-offset:2px}.sub{color:var(--mut);font-size:14px;margin:0 0 20px}nav{display:flex;flex-wrap:wrap;gap:4px 16px}nav a{padding:8px 0;font-size:14.5px}nav a[aria-current]{font-weight:700;text-decoration:none;color:var(--ink)}
.tw{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--card)}table{border-collapse:collapse;min-width:680px;width:100%;font-size:14px;line-height:1.5}th,td{text-align:start;vertical-align:top;padding:10px 12px;border-bottom:1px solid var(--line);overflow-wrap:normal}tr:last-child td{border-bottom:0}
.form,.note{border:1px solid var(--line);border-radius:12px;background:var(--card);padding:4px 16px}.note{padding:12px 16px}mark{background:#c62828;color:#fff;padding:1px 6px;border-radius:4px;font-weight:700}footer{border-top:1px solid var(--line);color:var(--mut)}`;
const date = (l) => new Date(B.stand + "T12:00:00Z").toLocaleDateString({ de: "de-DE", tr: "tr-TR", en: "en-GB" }[l], { day: "numeric", month: "long", year: "numeric" });

let n = 0;
for (const page of Object.keys(C)) for (const l of ["de", "tr", "en"]) {
  const body = C[page][l](l).filter(Boolean).join("\n");
  const html = `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${NAV[l][page]} | SURI</title>
<style>${CSS}</style>
</head>
<body>
<header>
<nav aria-label="Navigation"><a href="/">← ${UI[l].back}</a>${["de", "tr", "en"].map((x) => `<a href="${file(page, x)}" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="page"' : ""}>${{ de: "Deutsch", tr: "Türkçe", en: "English" }[x]}</a>`).join("")}</nav>
</header>
<main>
<h1>${NAV[l][page]}</h1>
<p class="sub">SURI · ${UI[l].stand}: ${date(l)}${UI[l].note ? `<br>${UI[l].note}` : ""}</p>
${body.includes("<mark>") ? `<p class="note"><strong>${MISSING_NOTE[l]}</strong></p>` : ""}
${body}
</main>
<footer><nav aria-label="Legal">${Object.keys(C).map((x) => `<a href="${file(x, l)}"${x === page ? ' aria-current="page"' : ""}>${NAV[l][x]}</a>`).join("")}</nav></footer>
</body>
</html>
`;
  writeFileSync(new URL(file(page, l).split("/").pop(), OUT), html); n++;
}
console.log(`legal: ${n} pages written`);
if (missing.length) console.warn(`\n⚠️  legal/business.json eksik: ${missing.join(", ")}  (sayfalarda kirmizi EKSIK olarak gorunur)\n`);
