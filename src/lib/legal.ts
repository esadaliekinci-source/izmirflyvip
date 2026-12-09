import { siteConfig } from "./config";
import type { Locale } from "./i18n/config";

export type LegalSlug = "kvkk" | "privacy" | "cookies" | "terms";
export const LEGAL_SLUGS: LegalSlug[] = ["kvkk", "privacy", "cookies", "terms"];
export type LegalDoc = { title: string; description: string; sections: { heading: string; body: string[] }[] };

const UPDATED = "2026-12-09";
export const LEGAL_UPDATED = UPDATED;

function contact(tr: boolean) {
  const c = siteConfig;
  const tax = c.companyTaxInfo ? ` (${c.companyTaxInfo})` : "";
  return tr
    ? `${c.companyName}${tax} · ${c.address} · ${c.email} · ${c.phone}`
    : `${c.companyName}${tax} · ${c.address} · ${c.email} · ${c.phone}`;
}

function tr(): Record<LegalSlug, LegalDoc> {
  const c = siteConfig;
  return {
    kvkk: {
      title: "KVKK Aydınlatma Metni",
      description: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
      sections: [
        {
          heading: "1. Veri sorumlusu",
          body: [
            `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${c.companyName} (“Şirket”) tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
            `İletişim: ${contact(true)}`,
          ],
        },
        {
          heading: "2. İşlenen kişisel veriler",
          body: [
            "Kimlik ve iletişim: ad soyad, telefon numarası, e-posta adresi.",
            "Rezervasyon bilgileri: alış ve bırakış adresi, tarih ve saat, yolcu ve bavul sayısı, uçuş numarası, seçilen araç, ücret, tarafınızca yazılan not.",
            "İşlem güvenliği: IP adresi, tarayıcı ve cihaz bilgisi, işlem kayıtları (log).",
            "WhatsApp üzerinden bize ilettiğiniz mesajlar ve içerikleri.",
            "Hesap oluşturursanız: ad soyad, e-posta adresi ve şifre (şifre yalnızca geri döndürülemez şekilde şifrelenmiş olarak saklanır). Yorum yazarsanız: yorum metni, puan ve adınızın kısaltılmış hali (ör. “Ayşe Y.”).",
          ],
        },
        {
          heading: "3. İşleme amaçları",
          body: [
            "Transfer rezervasyonunuzun alınması, onaylanması, yürütülmesi ve gerektiğinde sizinle iletişime geçilmesi.",
            "Ücretlendirme, faturalandırma ve muhasebe süreçlerinin yürütülmesi.",
            "Müşteri hesabınızın oluşturulması ve yönetilmesi, rezervasyonlarınızın hesabınızda gösterilmesi; yorumların onay sonrası sitede yayınlanması.",
            "Hukuki yükümlülüklerin yerine getirilmesi, uyuşmazlık halinde hakların tesisi, kullanılması ve korunması.",
            "Web sitesinin ve bilgi sistemlerinin güvenliğinin sağlanması, kötüye kullanımın önlenmesi.",
          ],
        },
        {
          heading: "4. Hukuki sebepler",
          body: [
            "KVKK m.5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması), m.5/2-ç (hukuki yükümlülük), m.5/2-e (bir hakkın tesisi, kullanılması veya korunması) ve m.5/2-f (veri sorumlusunun meşru menfaati) hükümleri.",
          ],
        },
        {
          heading: "5. Verilerin aktarılması",
          body: [
            "Verileriniz; hizmetin sunulması için gerekli olduğu ölçüde transferi gerçekleştiren sürücü ve operasyon ekibimize, yetkili kamu kurum ve kuruluşlarına, mali müşavir ve hukuk danışmanlarımıza aktarılabilir.",
            "Web sitesi ve veritabanı hizmetleri, yurt dışında sunucuları bulunan hizmet sağlayıcılar (barındırma ve veritabanı altyapısı) aracılığıyla verilmektedir. WhatsApp ile mesaj gönderdiğinizde mesajınız WhatsApp (Meta) altyapısından geçer; bu aktarım sizin kendi tercihinizle başlatılır. Yurt dışına aktarım, KVKK m.9 ve ilgili mevzuatta öngörülen şartlara uygun olarak yapılır.",
            "Kişisel verileriniz satılmaz ve pazarlama amacıyla üçüncü kişilerle paylaşılmaz.",
          ],
        },
        {
          heading: "6. Toplama yöntemi",
          body: ["Verileriniz, web sitemizdeki rezervasyon formu, WhatsApp, telefon ve e-posta kanallarıyla otomatik veya kısmen otomatik yollarla toplanır."],
        },
        {
          heading: "7. Saklama süresi",
          body: [
            "Hesabınızı ve yorumlarınızı silmemizi istediğinizde (e-posta ile) hesabınız ve yorumlarınız silinir; rezervasyon kayıtları yasal saklama süresi boyunca tutulur. Verileriniz işleme amacı için gerekli süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca (ör. ticari defter ve fatura belgeleri için 10 yıl) saklanır; sürenin sonunda silinir, yok edilir veya anonim hale getirilir.",
          ],
        },
        {
          heading: "8. KVKK m.11 kapsamındaki haklarınız",
          body: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme; işlenmişse bilgi talep etme; işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme; yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme; eksik veya yanlış işlenmişse düzeltilmesini isteme; KVKK m.7 çerçevesinde silinmesini veya yok edilmesini isteme; bu işlemlerin aktarıldığı üçüncü kişilere bildirilmesini isteme; otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme; kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme haklarına sahipsiniz.",
          ],
        },
        {
          heading: "9. Başvuru",
          body: [
            `Haklarınıza ilişkin taleplerinizi, kimliğinizi tespit edici bilgilerle birlikte ${c.email} adresine yazılı olarak iletebilirsiniz. Talepleriniz niteliğine göre en geç otuz gün içinde sonuçlandırılır. Başvurunuzun yanıtından memnun kalmamanız halinde Kişisel Verileri Koruma Kurumu'na şikâyette bulunma hakkınız saklıdır.`,
          ],
        },
      ],
    },
    privacy: {
      title: "Gizlilik Politikası",
      description: "Web sitemizde kişisel verilerinizi nasıl kullandığımız ve koruduğumuz.",
      sections: [
        {
          heading: "Genel",
          body: [
            `Bu politika, ${c.siteUrl} adresindeki web sitesini (“Site”) kullanırken verilerinizi nasıl işlediğimizi özetler. Ayrıntılı bilgi için KVKK Aydınlatma Metni'ni inceleyin.`,
          ],
        },
        {
          heading: "Topladığımız bilgiler",
          body: [
            "Rezervasyon formuna yazdığınız ad, telefon, e-posta, adres, uçuş ve not bilgileri ile güvenlik amaçlı teknik kayıtlar (IP adresi, tarayıcı bilgisi).",
            "Sitede reklam veya davranış takibi yapılmaz.",
          ],
        },
        {
          heading: "Bilgilerin kullanımı",
          body: ["Bilgileriniz yalnızca rezervasyonunuzu işlemek, sizinle iletişim kurmak, yasal yükümlülükleri yerine getirmek ve Site güvenliğini sağlamak için kullanılır."],
        },
        {
          heading: "Güvenlik",
          body: [
            "Site, şifreli (HTTPS) bağlantı üzerinden sunulur. Yönetim paneli şifreyle korunur, rezervasyon fiyatları sunucuda doğrulanır ve kötüye kullanıma karşı istek sınırlaması uygulanır. Buna rağmen internet üzerinden hiçbir iletimin tamamen güvenli olduğu garanti edilemez.",
          ],
        },
        {
          heading: "Üçüncü taraf bağlantılar",
          body: ["Site; WhatsApp ve Instagram gibi üçüncü taraf hizmetlere bağlantılar içerir. Bu hizmetlerin gizlilik uygulamalarından ilgili sağlayıcılar sorumludur."],
        },
        {
          heading: "İletişim",
          body: [`Sorularınız için: ${contact(true)}`],
        },
      ],
    },
    cookies: {
      title: "Çerez Politikası",
      description: "Sitemizde kullanılan çerezler ve benzeri teknolojiler.",
      sections: [
        {
          heading: "Çerez nedir?",
          body: ["Çerezler, ziyaret ettiğiniz web sitesinin cihazınıza kaydettiği küçük metin dosyalarıdır."],
        },
        {
          heading: "Sitemizde kullanılanlar",
          body: [
            "Sitemiz yalnızca site işleyişi için zorunlu olan teknolojileri kullanır: giriş yaptığınızda oluşan oturum çerezi (müşteri hesabı için 30 gün, yönetici için 12 saat geçerlidir) ve rezervasyon sihirbazında seçimlerinizin sayfalar arasında korunmasını sağlayan, tarayıcınızı kapattığınızda silinen geçici oturum verisi.",
            "Analiz, reklam veya takip amaçlı çerez kullanılmaz; bu nedenle ayrıca bir çerez onay bandı gösterilmez. İleride bu tür bir araç eklenirse bu politika güncellenir ve gerekli onay alınır.",
          ],
        },
        {
          heading: "Çerezleri yönetme",
          body: ["Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz. Zorunlu verilerin engellenmesi rezervasyon sihirbazının çalışmasını etkileyebilir."],
        },
      ],
    },
    terms: {
      title: "Kullanım ve Rezervasyon Şartları",
      description: "Transfer rezervasyonu, ücretlendirme, iptal ve sorumluluk koşulları.",
      sections: [
        {
          heading: "1. Taraflar ve konu",
          body: [
            `Bu şartlar, ${c.companyName} (“Hizmet Sağlayıcı”) ile web sitesi veya WhatsApp üzerinden rezervasyon talebinde bulunan kişi (“Müşteri”) arasındaki özel transfer hizmetini düzenler.`,
            `Hizmet Sağlayıcı bilgileri: ${contact(true)}`,
          ],
        },
        {
          heading: "2. Hizmet",
          body: [
            `Hizmet, ${c.airportName} ile seçilen bölge arasında, seçilen araçla yapılan özel (paylaşımsız) yolcu transferidir. Araçların yolcu ve bavul kapasiteleri sitede belirtilmiştir; kapasitenin aşılması halinde daha büyük araç gerekebilir.`,
          ],
        },
        {
          heading: "3. Rezervasyon ve onay",
          body: [
            "Sitedeki form yoluyla gönderilen talep, WhatsApp üzerinden Hizmet Sağlayıcı tarafından teyit edilene kadar kesinleşmiş sayılmaz. Müşteri; ad, telefon, adres, tarih, saat ve uçuş bilgilerinin doğru ve eksiksiz olmasından sorumludur.",
          ],
        },
        {
          heading: "4. Ücret ve ödeme",
          body: [
            "Site üzerinde gösterilen ücretler, belirtilen güzergah için sabit transfer ücretidir ve Türk Lirası cinsindendir. Fiyatı gösterilmeyen araç/güzergahlar için fiyat WhatsApp üzerinden bildirilir.",
            "Yabancı dil sayfalarında gösterilen Euro/Dolar tutarları yalnızca bilgi amaçlı yaklaşık değerlerdir; geçerli ücret Türk Lirası (TL) cinsinden gösterilen sabit ücrettir.",
            "Ödeme yöntemi ve zamanı rezervasyon teyidi sırasında bildirilir. Site üzerinden online kart ödemesi alınmamaktadır.",
            "Belirtilen güzergah dışındaki duraklar, ek bekleme, güzergah değişikliği veya fazladan istenen hizmetler için ek ücret talep edilebilir; bu durumlar önceden Müşteri'ye bildirilir.",
          ],
        },
        {
          heading: "5. Uçuş takibi ve bekleme",
          body: [
            "Havalimanından karşılamalarda uçuş numarası verilmişse uçuş saati takip edilir. Uçuş gecikmeleri nedeniyle karşılama saati buna göre ayarlanır. Bagaj teslimi sonrasında makul bir bekleme süresi ücrete dahildir; bu süreyi aşan beklemeler için ek ücret talep edilebilir.",
          ],
        },
        {
          heading: "6. İptal ve değişiklik",
          body: [
            "Müşteri, rezervasyon değişikliği veya iptal taleplerini WhatsApp, telefon veya e-posta ile mümkün olan en kısa sürede bildirmelidir.",
            "Transfer saatinden en az 24 saat önce yapılan iptal ve değişiklikler ücretsizdir. Daha geç yapılan iptallerde veya Müşteri'nin belirtilen yerde bulunmaması (no-show) halinde, araç tahsis edilmiş olduğundan ücretin tamamı veya bir kısmı talep edilebilir.",
            "Hizmet Sağlayıcı; mücbir sebep, araç arızası veya yetkili kurum kararları nedeniyle transferi gerçekleştiremezse Müşteri'ye derhal bilgi verir, uygun bir alternatif sunar veya alınmış bir ödeme varsa iade eder.",
          ],
        },
        {
          heading: "7. Müşteri yükümlülükleri",
          body: [
            "Araç içinde güvenlik kurallarına ve sürücünün makul yönlendirmelerine uyulması; araca zarar verilmemesi; yasadışı veya tehlikeli madde taşınmaması gerekir. Aracın temizlik ve onarım masrafları, Müşteri'nin kusurlu davranışından doğuyorsa Müşteri'ye yansıtılabilir.",
            "Çocuk koltuğu gibi özel talepler rezervasyon sırasında bildirilmelidir.",
          ],
        },
        {
          heading: "8. Sorumluluk",
          body: [
            "Hizmet Sağlayıcı, hizmeti özenle ve yürürlükteki mevzuata uygun şekilde sunar. Trafik, hava koşulları, yol çalışması gibi kontrol dışı sebeplerle oluşabilecek gecikmelerden doğan dolaylı zararlardan, kasıt veya ağır kusur bulunmadıkça sorumlu tutulamaz. Bu madde, tüketicinin kanundan doğan haklarını sınırlamaz.",
          ],
        },
        {
          heading: "9. Hesap ve yorumlar",
          body: [
            "Hesap oluşturmak zorunlu değildir; hesapsız da rezervasyon yapılabilir. Hesap bilgilerinizin gizliliğinden ve şifrenizin korunmasından siz sorumlusunuz.",
            "Yorumlar, Hizmet Sağlayıcı tarafından incelenip onaylandıktan sonra yayınlanır. Hakaret, yasadışı, yanıltıcı veya gerçek bir hizmet deneyimine dayanmayan yorumlar yayınlanmayabilir veya kaldırılabilir. Yorumunuzun yayınlanmasıyla adınızın kısaltılmış hali ve puanınız sitede görünür.",
            "Kişisel verileriniz KVKK Aydınlatma Metni'nde açıklandığı şekilde işlenir.",
          ],
        },
        {
          heading: "10. Uyuşmazlıklar",
          body: [
            "Bu şartlara Türk hukuku uygulanır. Tüketici sıfatıyla yapılan başvurularda, yürürlükteki parasal sınırlar dahilinde Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.",
          ],
        },
      ],
    },
  };
}

function en(): Record<LegalSlug, LegalDoc> {
  const c = siteConfig;
  return {
    kvkk: {
      title: "Personal Data Notice (KVKK)",
      description: "Information notice under Turkish Law No. 6698 on the Protection of Personal Data.",
      sections: [
        {
          heading: "1. Data controller",
          body: [
            `Under Law No. 6698 on the Protection of Personal Data (“KVKK”), your personal data is processed by ${c.companyName} (the “Company”) as data controller, as described below. Where this English version differs from the Turkish version, the Turkish version prevails.`,
            `Contact: ${contact(false)}`,
          ],
        },
        {
          heading: "2. Data we process",
          body: [
            "Identity and contact: name, phone number, email address.",
            "Booking details: pick-up and drop-off addresses, date and time, number of passengers and bags, flight number, selected vehicle, price and any note you write.",
            "Security: IP address, browser/device information and technical logs.",
            "Messages you send us through WhatsApp.",
            "If you create an account: name, email address and password (the password is stored only in irreversibly hashed form). If you write a review: the review text, rating and a shortened version of your name (e.g. “Ayse Y.”).",
          ],
        },
        {
          heading: "3. Purposes",
          body: [
            "Receiving, confirming and carrying out your transfer booking and contacting you when needed.",
            "Pricing, invoicing and accounting.",
            "Creating and managing your customer account, showing your bookings in it, and publishing reviews on the website after approval.",
            "Meeting legal obligations and establishing, exercising or defending legal claims.",
            "Keeping the website and our systems secure and preventing misuse.",
          ],
        },
        {
          heading: "4. Legal bases",
          body: ["KVKK Art. 5/2-c (necessary for a contract), 5/2-ç (legal obligation), 5/2-e (legal claims) and 5/2-f (legitimate interests)."],
        },
        {
          heading: "5. Sharing and transfers",
          body: [
            "Data may be shared, as far as needed to provide the service, with the driver and operations team, competent authorities, and our accountants and legal advisers.",
            "The website and database are provided through hosting and database providers whose servers are located abroad. If you contact us via WhatsApp, your message passes through WhatsApp (Meta) infrastructure at your own choice. Transfers abroad are made in line with KVKK Art. 9 and related regulations.",
            "We do not sell your data or share it with third parties for marketing.",
          ],
        },
        {
          heading: "6. Collection method",
          body: ["Through the booking form on this website, WhatsApp, phone and email, by automatic or partly automatic means."],
        },
        {
          heading: "7. Retention",
          body: ["On request (by email) your account and reviews are deleted; booking records are kept for the legal retention period. Data is kept for as long as needed for the purposes above and for periods required by law (for example 10 years for invoices and accounting records), then deleted, destroyed or anonymised."],
        },
        {
          heading: "8. Your rights (KVKK Art. 11)",
          body: [
            "You may ask whether your data is processed and request information; learn the purpose and whether it is used accordingly; learn to whom it is transferred in Turkey or abroad; request correction of incomplete or inaccurate data; request deletion or destruction under KVKK Art. 7; request notification of these actions to recipients; object to a result against you arising from automated analysis; and claim compensation for damage caused by unlawful processing.",
          ],
        },
        {
          heading: "9. How to apply",
          body: [`Send your request in writing with identifying information to ${c.email}. We reply within thirty days at the latest. You may also complain to the Personal Data Protection Authority.`],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      description: "How we use and protect your personal data on this website.",
      sections: [
        { heading: "Overview", body: [`This policy summarises how we handle data when you use ${c.siteUrl} (the “Site”). See the KVKK notice for details.`] },
        {
          heading: "What we collect",
          body: [
            "The name, phone, email, address, flight and note details you enter in the booking form, and technical logs kept for security (IP address, browser information).",
            "The Site does not use advertising or behavioural tracking.",
          ],
        },
        { heading: "How we use it", body: ["Only to process your booking, contact you, meet legal obligations and keep the Site secure."] },
        {
          heading: "Security",
          body: ["The Site is served over encrypted HTTPS. The admin area is password-protected, prices are verified on the server and requests are rate-limited. No transmission over the internet can be guaranteed to be completely secure."],
        },
        { heading: "Third-party links", body: ["The Site links to services such as WhatsApp and Instagram, which have their own privacy practices."] },
        { heading: "Contact", body: [`Questions: ${contact(false)}`] },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      description: "Cookies and similar technologies used on this website.",
      sections: [
        { heading: "What are cookies?", body: ["Cookies are small text files a website stores on your device."] },
        {
          heading: "What we use",
          body: [
            "Only what is strictly necessary: a login session cookie (created only after you sign in; valid for 30 days for customers and 12 hours for administrators) and temporary session data that keeps your choices in the booking wizard between pages and is erased when you close the browser.",
            "We use no analytics, advertising or tracking cookies, so no cookie banner is shown. If this changes, this policy will be updated and consent obtained.",
          ],
        },
        { heading: "Managing cookies", body: ["You can delete or block cookies in your browser settings. Blocking necessary data may stop the booking wizard from working."] },
      ],
    },
    terms: {
      title: "Terms of Use and Booking",
      description: "Booking, pricing, cancellation and liability terms for transfers.",
      sections: [
        {
          heading: "1. Parties and subject",
          body: [
            `These terms govern the private transfer service between ${c.companyName} (the “Provider”) and the person requesting a booking through the website or WhatsApp (the “Customer”). Where this English version differs from the Turkish version, the Turkish version prevails.`,
            `Provider: ${contact(false)}`,
          ],
        },
        {
          heading: "2. Service",
          body: [`A private (non-shared) passenger transfer between ${c.airportName} and the selected area in the selected vehicle. Passenger and luggage capacities are shown on the Site; exceeding them may require a larger vehicle.`],
        },
        {
          heading: "3. Booking and confirmation",
          body: ["A request sent through the form is not final until the Provider confirms it via WhatsApp. The Customer is responsible for the accuracy of name, phone, address, date, time and flight details."],
        },
        {
          heading: "4. Price and payment",
          body: [
            "Prices on the Site are fixed transfer prices in Turkish Lira for the stated route. For vehicles or routes without a listed price, the price is given via WhatsApp.",
            "Euro/US dollar amounts shown on non-Turkish pages are approximate and for information only; the binding price is the fixed price in Turkish Lira (TL).",
            "The payment method and timing are communicated at confirmation. No online card payment is taken on the Site.",
            "Extra stops, extended waiting, route changes or additional services may incur extra charges, which will be communicated beforehand.",
          ],
        },
        {
          heading: "5. Flight tracking and waiting",
          body: ["If a flight number is provided for an airport pick-up, the flight is monitored and the pick-up time adjusted for delays. A reasonable waiting time after baggage collection is included; longer waits may incur an extra charge."],
        },
        {
          heading: "6. Cancellation and changes",
          body: [
            "Please report changes or cancellations by WhatsApp, phone or email as soon as possible.",
            "Cancellations or changes made at least 24 hours before the transfer are free of charge. For later cancellations or a no-show, the full or part of the price may be charged because the vehicle has been allocated.",
            "If the Provider cannot perform the transfer due to force majeure, breakdown or official decisions, it will inform the Customer immediately, offer a suitable alternative or refund any payment received.",
          ],
        },
        {
          heading: "7. Customer obligations",
          body: [
            "Follow safety rules and the driver's reasonable instructions, do not damage the vehicle and do not carry illegal or dangerous items. Cleaning or repair costs caused by the Customer's fault may be charged.",
            "Special requests such as child seats must be made at booking.",
          ],
        },
        {
          heading: "8. Liability",
          body: ["The Provider performs the service with due care and in line with applicable law. It is not liable for indirect losses caused by delays beyond its control (traffic, weather, roadworks) unless there is intent or gross negligence. This does not limit consumer rights under mandatory law."],
        },
        {
          heading: "9. Account and reviews",
          body: [
            "An account is optional; you can also book without one. You are responsible for keeping your account details and password confidential.",
            "Reviews are published after the Provider has checked and approved them. Reviews that are abusive, unlawful, misleading or not based on a real service experience may be rejected or removed. When published, a shortened version of your name and your rating appear on the website.",
            "Personal data is processed as described in the KVKK notice.",
          ],
        },
        {
          heading: "10. Governing law and disputes",
          body: ["Turkish law applies. For consumer complaints, Consumer Arbitration Committees and Consumer Courts are competent within the applicable monetary limits."],
        },
      ],
    },
  };
}

/** German and Russian visitors get the English text; the Turkish text is the binding one. */
export function getLegalDoc(locale: Locale, slug: LegalSlug): LegalDoc {
  return (locale === "tr" ? tr() : en())[slug];
}
