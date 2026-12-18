import { siteConfig } from "./config";
import type { Locale } from "./i18n/config";

export type LegalSlug = "kvkk" | "privacy" | "cookies" | "terms";
export const LEGAL_SLUGS: LegalSlug[] = ["kvkk", "privacy", "cookies", "terms"];
export type LegalDoc = {
  title: string;
  description: string;
  sections: { heading: string; body: string[] }[];
};

const UPDATED = "2026-12-09";
export const LEGAL_UPDATED = UPDATED;

function contact() {
  const c = siteConfig;
  const tax = c.companyTaxInfo ? ` (${c.companyTaxInfo})` : "";
  return `${c.companyName}${tax} · ${c.address} · ${c.email} · ${c.phone}`;
}

function tr(): Record<LegalSlug, LegalDoc> {
  const c = siteConfig;
  return {
    kvkk: {
      title: "KVKK Aydınlatma Metni",
      description:
        "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında aydınlatma metni.",
      sections: [
        {
          heading: "1. Veri sorumlusu",
          body: [
            `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ${c.companyName} (“Şirket”) tarafından aşağıda açıklanan kapsamda işlenmektedir.`,
            `İletişim: ${contact()}`,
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
            "Site, barındırma ve performans ölçümü için Vercel Inc. (ABD) altyapısını kullanır; bu kapsamda IP adresi, tarayıcı bilgisi ve sayfa istekleri gibi teknik veriler Vercel sunucularında işlenir.",
            "Kişisel verileriniz satılmaz ve pazarlama amacıyla üçüncü kişilerle paylaşılmaz.",
          ],
        },
        {
          heading: "6. Toplama yöntemi",
          body: [
            "Verileriniz, web sitemizdeki rezervasyon formu, WhatsApp, telefon ve e-posta kanallarıyla otomatik veya kısmen otomatik yollarla toplanır.",
          ],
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
      description:
        "Web sitemizde kişisel verilerinizi nasıl kullandığımız ve koruduğumuz.",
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
          body: [
            "Bilgileriniz yalnızca rezervasyonunuzu işlemek, sizinle iletişim kurmak, yasal yükümlülükleri yerine getirmek ve Site güvenliğini sağlamak için kullanılır.",
          ],
        },
        {
          heading: "Güvenlik",
          body: [
            "Site, şifreli (HTTPS) bağlantı üzerinden sunulur. Yönetim paneli şifreyle korunur, rezervasyon fiyatları sunucuda doğrulanır ve kötüye kullanıma karşı istek sınırlaması uygulanır. Buna rağmen internet üzerinden hiçbir iletimin tamamen güvenli olduğu garanti edilemez.",
          ],
        },
        {
          heading: "Üçüncü taraf bağlantılar",
          body: [
            "Site; WhatsApp ve Instagram gibi üçüncü taraf hizmetlere bağlantılar içerir. Bu hizmetlerin gizlilik uygulamalarından ilgili sağlayıcılar sorumludur.",
          ],
        },
        {
          heading: "İletişim",
          body: [`Sorularınız için: ${contact()}`],
        },
      ],
    },
    cookies: {
      title: "Çerez Politikası",
      description: "Sitemizde kullanılan çerezler ve benzeri teknolojiler.",
      sections: [
        {
          heading: "Çerez nedir?",
          body: [
            "Çerezler, ziyaret ettiğiniz web sitesinin cihazınıza kaydettiği küçük metin dosyalarıdır.",
          ],
        },
        {
          heading: "Sitemizde kullanılanlar",
          body: [
            "Sitemiz yalnızca site işleyişi için zorunlu olan teknolojileri kullanır: giriş yaptığınızda oluşan oturum çerezi (müşteri hesabı için 30 gün, yönetici için 12 saat geçerlidir) ve rezervasyon sihirbazında seçimlerinizin sayfalar arasında korunmasını sağlayan, tarayıcınızı kapattığınızda silinen geçici oturum verisi.",
            "Analiz, reklam veya takip amaçlı çerez kullanılmaz; bu nedenle ayrıca bir çerez onay bandı gösterilmez. İleride bu tür bir araç eklenirse bu politika güncellenir ve gerekli onay alınır.",
            "Sitenin hızını ölçmek için Vercel Speed Insights kullanılır. Bu araç çerez kullanmaz ve sizi tanımlamaz; yalnızca sayfa adresi, cihaz türü ve yükleme süreleri gibi anonim performans ölçümlerini Vercel Inc. (ABD) sunucularına gönderir.",
          ],
        },
        {
          heading: "Çerezleri yönetme",
          body: [
            "Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz. Zorunlu verilerin engellenmesi rezervasyon sihirbazının çalışmasını etkileyebilir.",
          ],
        },
      ],
    },
    terms: {
      title: "Kullanım ve Rezervasyon Şartları",
      description:
        "Transfer rezervasyonu, ücretlendirme, iptal ve sorumluluk koşulları.",
      sections: [
        {
          heading: "1. Taraflar ve konu",
          body: [
            `Bu şartlar, ${c.companyName} (“Hizmet Sağlayıcı”) ile web sitesi veya WhatsApp üzerinden rezervasyon talebinde bulunan kişi (“Müşteri”) arasındaki özel transfer hizmetini düzenler.`,
            `Hizmet Sağlayıcı bilgileri: ${contact()}`,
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
      description:
        "Information notice under Turkish Law No. 6698 on the Protection of Personal Data.",
      sections: [
        {
          heading: "1. Data controller",
          body: [
            `Under Law No. 6698 on the Protection of Personal Data (“KVKK”), your personal data is processed by ${c.companyName} (the “Company”) as data controller, as described below. Where this English version differs from the Turkish version, the Turkish version prevails.`,
            `Contact: ${contact()}`,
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
          body: [
            "KVKK Art. 5/2-c (necessary for a contract), 5/2-ç (legal obligation), 5/2-e (legal claims) and 5/2-f (legitimate interests).",
          ],
        },
        {
          heading: "5. Sharing and transfers",
          body: [
            "Data may be shared, as far as needed to provide the service, with the driver and operations team, competent authorities, and our accountants and legal advisers.",
            "The website and database are provided through hosting and database providers whose servers are located abroad. If you contact us via WhatsApp, your message passes through WhatsApp (Meta) infrastructure at your own choice. Transfers abroad are made in line with KVKK Art. 9 and related regulations.",
            "The Site uses Vercel Inc. (USA) for hosting and performance measurement; technical data such as IP address, browser details and page requests are processed on Vercel servers.",
            "We do not sell your data or share it with third parties for marketing.",
          ],
        },
        {
          heading: "6. Collection method",
          body: [
            "Through the booking form on this website, WhatsApp, phone and email, by automatic or partly automatic means.",
          ],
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
          body: [
            `Send your request in writing with identifying information to ${c.email}. We reply within thirty days at the latest. You may also complain to the Personal Data Protection Authority.`,
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      description: "How we use and protect your personal data on this website.",
      sections: [
        {
          heading: "Overview",
          body: [
            `This policy summarises how we handle data when you use ${c.siteUrl} (the “Site”). See the KVKK notice for details.`,
          ],
        },
        {
          heading: "What we collect",
          body: [
            "The name, phone, email, address, flight and note details you enter in the booking form, and technical logs kept for security (IP address, browser information).",
            "The Site does not use advertising or behavioural tracking.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "Only to process your booking, contact you, meet legal obligations and keep the Site secure.",
          ],
        },
        {
          heading: "Security",
          body: [
            "The Site is served over encrypted HTTPS. The admin area is password-protected, prices are verified on the server and requests are rate-limited. No transmission over the internet can be guaranteed to be completely secure.",
          ],
        },
        {
          heading: "Third-party links",
          body: [
            "The Site links to services such as WhatsApp and Instagram, which have their own privacy practices.",
          ],
        },
        { heading: "Contact", body: [`Questions: ${contact()}`] },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      description: "Cookies and similar technologies used on this website.",
      sections: [
        {
          heading: "What are cookies?",
          body: [
            "Cookies are small text files a website stores on your device.",
          ],
        },
        {
          heading: "What we use",
          body: [
            "Only what is strictly necessary: a login session cookie (created only after you sign in; valid for 30 days for customers and 12 hours for administrators) and temporary session data that keeps your choices in the booking wizard between pages and is erased when you close the browser.",
            "We use no analytics, advertising or tracking cookies, so no cookie banner is shown. If this changes, this policy will be updated and consent obtained.",
            "We use Vercel Speed Insights to measure how fast the Site loads. It sets no cookies and does not identify you; it only sends anonymous performance measurements (page address, device type, load times) to Vercel Inc. (USA).",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can delete or block cookies in your browser settings. Blocking necessary data may stop the booking wizard from working.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Use and Booking",
      description:
        "Booking, pricing, cancellation and liability terms for transfers.",
      sections: [
        {
          heading: "1. Parties and subject",
          body: [
            `These terms govern the private transfer service between ${c.companyName} (the “Provider”) and the person requesting a booking through the website or WhatsApp (the “Customer”). Where this English version differs from the Turkish version, the Turkish version prevails.`,
            `Provider: ${contact()}`,
          ],
        },
        {
          heading: "2. Service",
          body: [
            `A private (non-shared) passenger transfer between ${c.airportName} and the selected area in the selected vehicle. Passenger and luggage capacities are shown on the Site; exceeding them may require a larger vehicle.`,
          ],
        },
        {
          heading: "3. Booking and confirmation",
          body: [
            "A request sent through the form is not final until the Provider confirms it via WhatsApp. The Customer is responsible for the accuracy of name, phone, address, date, time and flight details.",
          ],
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
          body: [
            "If a flight number is provided for an airport pick-up, the flight is monitored and the pick-up time adjusted for delays. A reasonable waiting time after baggage collection is included; longer waits may incur an extra charge.",
          ],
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
          body: [
            "The Provider performs the service with due care and in line with applicable law. It is not liable for indirect losses caused by delays beyond its control (traffic, weather, roadworks) unless there is intent or gross negligence. This does not limit consumer rights under mandatory law.",
          ],
        },
        {
          heading: "9. Personal data",
          body: ["Personal data is processed as described in the KVKK notice."],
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
          body: [
            "Turkish law applies. For consumer complaints, Consumer Arbitration Committees and Consumer Courts are competent within the applicable monetary limits.",
          ],
        },
      ],
    },
  };
}

function de(): Record<LegalSlug, LegalDoc> {
  const c = siteConfig;
  return {
    kvkk: {
      title: "Datenschutzhinweis (KVKK)",
      description:
        "Informationshinweis nach dem türkischen Gesetz Nr. 6698 über den Schutz personenbezogener Daten.",
      sections: [
        {
          heading: "1. Verantwortlicher",
          body: [
            `Nach dem Gesetz Nr. 6698 über den Schutz personenbezogener Daten („KVKK“) werden Ihre personenbezogenen Daten von ${c.companyName} („das Unternehmen“) als Verantwortlicher im Rahmen der nachstehenden Beschreibung verarbeitet.`,
            `Kontakt: ${contact()}`,
          ],
        },
        {
          heading: "2. Verarbeitete personenbezogene Daten",
          body: [
            "Identität und Kontakt: Name, Telefonnummer, E-Mail-Adresse.",
            "Buchungsdaten: Abhol- und Zieladresse, Datum und Uhrzeit, Anzahl der Fahrgäste und Gepäckstücke, Flugnummer, gewähltes Fahrzeug, Preis und von Ihnen eingegebene Hinweise.",
            "Transaktionssicherheit: IP-Adresse, Browser- und Geräteinformationen, Transaktionsprotokolle (Logs).",
            "Mitteilungen und deren Inhalte, die Sie uns über WhatsApp senden.",
          ],
        },
        {
          heading: "3. Verarbeitungszwecke",
          body: [
            "Annahme, Bestätigung und Durchführung Ihrer Transferbuchung sowie Kontaktaufnahme mit Ihnen bei Bedarf.",
            "Preisgestaltung, Rechnungsstellung und Buchhaltung.",
            "Erfüllung rechtlicher Pflichten sowie Geltendmachung, Ausübung und Verteidigung von Rechten im Streitfall.",
            "Gewährleistung der Sicherheit der Website und der Informationssysteme sowie Verhinderung von Missbrauch.",
          ],
        },
        {
          heading: "4. Rechtsgrundlagen",
          body: [
            "KVKK Art. 5/2-c (unmittelbarer Bezug zum Abschluss oder zur Erfüllung eines Vertrags), Art. 5/2-ç (rechtliche Verpflichtung), Art. 5/2-e (Geltendmachung, Ausübung oder Verteidigung eines Rechts) und Art. 5/2-f (berechtigtes Interesse des Verantwortlichen).",
          ],
        },
        {
          heading: "5. Weitergabe von Daten",
          body: [
            "Ihre Daten können, soweit für die Erbringung der Dienstleistung erforderlich, an unser Fahrer- und Operationsteam, an zuständige Behörden sowie an unsere Steuerberater und Rechtsberater weitergegeben werden.",
            "Website- und Datenbankdienste werden über Dienstleister (Hosting- und Datenbankinfrastruktur) mit Servern im Ausland bereitgestellt. Wenn Sie uns über WhatsApp schreiben, wird Ihre Nachricht auf Ihre eigene Wahl über die WhatsApp-(Meta-)Infrastruktur übermittelt. Übermittlungen ins Ausland erfolgen nach Maßgabe von KVKK Art. 9 und den einschlägigen Vorschriften.",
            "Für Hosting und Leistungsmessung nutzt die Website Vercel Inc. (USA); dabei werden technische Daten wie IP-Adresse, Browserangaben und Seitenaufrufe auf Servern von Vercel verarbeitet.",
            "Ihre personenbezogenen Daten werden nicht verkauft und nicht zu Marketingzwecken an Dritte weitergegeben.",
          ],
        },
        {
          heading: "6. Erhebungsmethode",
          body: [
            "Ihre Daten werden über das Buchungsformular auf unserer Website, über WhatsApp, Telefon und E-Mail automatisch oder teilautomatisiert erhoben.",
          ],
        },
        {
          heading: "7. Speicherdauer",
          body: [
            "Ihre Daten werden für die Dauer des Verarbeitungszwecks und für die gesetzlich vorgeschriebenen Aufbewahrungsfristen (z. B. 10 Jahre für Handelsbücher und Rechnungen) gespeichert und anschließend gelöscht, vernichtet oder anonymisiert.",
          ],
        },
        {
          heading: "8. Ihre Rechte (KVKK Art. 11)",
          body: [
            "Sie haben das Recht, zu erfahren, ob Ihre personenbezogenen Daten verarbeitet werden und, falls ja, Auskunft zu verlangen; den Zweck der Verarbeitung und die zweckentsprechende Verwendung zu erfahren; die Dritten zu erfahren, an die Daten im In- oder Ausland übermittelt werden; die Berichtigung unvollständiger oder unrichtiger Daten zu verlangen; im Rahmen von KVKK Art. 7 die Löschung oder Vernichtung zu verlangen; die Benachrichtigung der Empfänger über diese Vorgänge zu verlangen; einer Sie benachteiligenden Folge der ausschließlich automatisierten Analyse zu widersprechen; und bei einem Schaden infolge rechtswidriger Verarbeitung Ersatz zu verlangen.",
          ],
        },
        {
          heading: "9. Antragstellung",
          body: [
            `Anträge zu Ihren Rechten können Sie zusammen mit Angaben zu Ihrer Identität schriftlich an ${c.email} richten. Anträge werden je nach Art spätestens innerhalb von dreißig Tagen beantwortet. Sind Sie mit der Antwort nicht zufrieden, können Sie sich bei der Datenschutzbehörde beschweren.`,
          ],
        },
      ],
    },
    privacy: {
      title: "Datenschutzerklärung",
      description:
        "Wie wir Ihre personenbezogenen Daten auf dieser Website verwenden und schützen.",
      sections: [
        {
          heading: "Überblick",
          body: [
            `Diese Erklärung fasst zusammen, wie wir Daten verarbeiten, wenn Sie ${c.siteUrl} (die „Website“) nutzen. Einzelheiten finden Sie im KVKK-Hinweis.`,
          ],
        },
        {
          heading: "Welche Daten wir erheben",
          body: [
            "Die von Ihnen im Buchungsformular eingegebenen Angaben zu Name, Telefon, E-Mail, Adresse, Flug und Hinweisen sowie aus Sicherheitsgründen geführte technische Protokolle (IP-Adresse, Browserinformationen).",
            "Die Website verwendet keine Werbung und kein Verhaltens-Tracking.",
          ],
        },
        {
          heading: "Verwendung der Daten",
          body: [
            "Ihre Daten werden ausschließlich zur Bearbeitung Ihrer Buchung, zur Kontaktaufnahme mit Ihnen, zur Erfüllung rechtlicher Pflichten und zur Sicherheit der Website verwendet.",
          ],
        },
        {
          heading: "Sicherheit",
          body: [
            "Die Website wird über eine verschlüsselte HTTPS-Verbindung bereitgestellt. Der Verwaltungsbereich ist passwortgeschützt, Buchungspreise werden serverseitig geprüft und Anfragen werden zur Missbrauchsvermeidung begrenzt. Dennoch kann keine Übertragung über das Internet vollständig sicher garantiert werden.",
          ],
        },
        {
          heading: "Links zu Drittanbietern",
          body: [
            "Die Website enthält Links zu Diensten Dritter wie WhatsApp und Instagram. Für deren Datenschutzpraktiken sind die jeweiligen Anbieter verantwortlich.",
          ],
        },
        {
          heading: "Kontakt",
          body: [`Bei Fragen: ${contact()}`],
        },
      ],
    },
    cookies: {
      title: "Cookie-Richtlinie",
      description:
        "Auf dieser Website verwendete Cookies und ähnliche Technologien.",
      sections: [
        {
          heading: "Was sind Cookies?",
          body: [
            "Cookies sind kleine Textdateien, die eine Website auf Ihrem Gerät speichert.",
          ],
        },
        {
          heading: "Was wir verwenden",
          body: [
            "Nur technisch notwendige Technologien: ein Sitzungscookie für die Anmeldung von Website-Administratoren (nur für Administratoren und nur nach der Anmeldung) sowie temporäre Sitzungsdaten, die Ihre Auswahl im Buchungsassistenten zwischen den Seiten erhalten und beim Schließen des Browsers gelöscht werden.",
            "Es werden keine Analyse-, Werbe- oder Tracking-Cookies verwendet; daher wird kein Cookie-Zustimmungsbanner angezeigt. Sollten künftig solche Tools eingesetzt werden, wird diese Richtlinie aktualisiert und die erforderliche Einwilligung eingeholt.",
            "Zur Messung der Ladegeschwindigkeit nutzen wir Vercel Speed Insights. Dieses Tool setzt keine Cookies und identifiziert Sie nicht; es übermittelt nur anonyme Leistungsdaten (Seitenadresse, Gerätetyp, Ladezeiten) an Vercel Inc. (USA).",
          ],
        },
        {
          heading: "Cookies verwalten",
          body: [
            "Sie können Cookies in Ihren Browsereinstellungen löschen oder blockieren. Das Blockieren notwendiger Daten kann die Funktion des Buchungsassistenten beeinträchtigen.",
          ],
        },
      ],
    },
    terms: {
      title: "Nutzungs- und Buchungsbedingungen",
      description:
        "Bedingungen für Buchung, Preisgestaltung, Stornierung und Haftung bei Transfers.",
      sections: [
        {
          heading: "1. Parteien und Gegenstand",
          body: [
            `Diese Bedingungen regeln den privaten Transferdienst zwischen ${c.companyName} (der „Anbieter“) und der Person, die über die Website oder WhatsApp eine Buchung anfragt (der „Kunde“).`,
            `Angaben zum Anbieter: ${contact()}`,
          ],
        },
        {
          heading: "2. Leistung",
          body: [
            `Ein privater (nicht geteilter) Personentransfer zwischen ${c.airportName} und dem gewählten Gebiet mit dem gewählten Fahrzeug. Die Kapazitäten für Fahrgäste und Gepäck sind auf der Website angegeben; bei Überschreitung kann ein größeres Fahrzeug erforderlich sein.`,
          ],
        },
        {
          heading: "3. Buchung und Bestätigung",
          body: [
            "Eine über das Formular gesendete Anfrage gilt erst als verbindlich, wenn der Anbieter sie über WhatsApp bestätigt hat. Der Kunde ist für die Richtigkeit und Vollständigkeit von Name, Telefon, Adresse, Datum, Uhrzeit und Flugdaten verantwortlich.",
          ],
        },
        {
          heading: "4. Preis und Zahlung",
          body: [
            "Die auf der Website angezeigten Preise sind feste Transferpreise in türkischen Lira für die angegebene Strecke. Für Fahrzeuge oder Strecken ohne angegebenen Preis wird der Preis über WhatsApp mitgeteilt.",
            "Zahlungsmethode und -zeitpunkt werden bei der Buchungsbestätigung mitgeteilt. Eine Online-Kartenzahlung über die Website ist nicht möglich.",
            "Zusätzliche Halte außerhalb der angegebenen Strecke, verlängerte Wartezeiten, Streckenänderungen oder zusätzlich gewünschte Leistungen können Zusatzkosten verursachen; diese werden dem Kunden vorab mitgeteilt.",
          ],
        },
        {
          heading: "5. Flugverfolgung und Wartezeit",
          body: [
            "Bei Flughafenabholungen wird bei Angabe einer Flugnummer der Flug beobachtet und die Abholzeit bei Verspätungen entsprechend angepasst. Eine angemessene Wartezeit nach der Gepäckausgabe ist im Preis enthalten; längere Wartezeiten können kostenpflichtig sein.",
          ],
        },
        {
          heading: "6. Stornierung und Änderungen",
          body: [
            "Der Kunde sollte Änderungs- oder Stornierungswünsche so früh wie möglich über WhatsApp, Telefon oder E-Mail mitteilen.",
            "Stornierungen und Änderungen mindestens 24 Stunden vor der Transferzeit sind kostenfrei. Bei späteren Stornierungen oder wenn der Kunde am angegebenen Ort nicht erscheint (No-Show), kann der volle oder ein Teil des Preises berechnet werden, da das Fahrzeug zugewiesen wurde.",
            "Kann der Anbieter den Transfer wegen höherer Gewalt, Fahrzeugpanne oder behördlicher Entscheidungen nicht durchführen, informiert er den Kunden unverzüglich, bietet eine geeignete Alternative an oder erstattet eine bereits erfolgte Zahlung.",
          ],
        },
        {
          heading: "7. Pflichten des Kunden",
          body: [
            "Die Sicherheitsregeln und die zumutbaren Anweisungen des Fahrers sind zu beachten; das Fahrzeug darf nicht beschädigt und es dürfen keine illegalen oder gefährlichen Stoffe befördert werden. Reinigungs- oder Reparaturkosten, die durch ein Verschulden des Kunden entstehen, können dem Kunden in Rechnung gestellt werden.",
            "Besondere Wünsche wie Kindersitze sind bei der Buchung mitzuteilen.",
          ],
        },
        {
          heading: "8. Haftung",
          body: [
            "Der Anbieter erbringt die Leistung mit der gebotenen Sorgfalt und nach geltendem Recht. Für mittelbare Schäden aus Verzögerungen durch nicht beherrschbare Umstände (Verkehr, Wetter, Baustellen) haftet er nicht, sofern keine Absicht oder grobe Fahrlässigkeit vorliegt. Dies beschränkt die gesetzlichen Verbraucherrechte nicht.",
          ],
        },
        {
          heading: "9. Personenbezogene Daten",
          body: [
            "Ihre personenbezogenen Daten werden wie im KVKK-Hinweis beschrieben verarbeitet.",
          ],
        },
        {
          heading: "10. Streitigkeiten",
          body: [
            "Es gilt türkisches Recht. Für Verbraucherbeschwerden sind innerhalb der geltenden Streitwertgrenzen die Verbraucherschiedsstellen und Verbrauchergerichte zuständig.",
          ],
        },
      ],
    },
  };
}

function ru(): Record<LegalSlug, LegalDoc> {
  const c = siteConfig;
  return {
    kvkk: {
      title: "Уведомление о персональных данных (KVKK)",
      description:
        "Информационное уведомление в соответствии с Законом Турции № 6698 о защите персональных данных.",
      sections: [
        {
          heading: "1. Оператор данных",
          body: [
            `В соответствии с Законом № 6698 о защите персональных данных («KVKK») ваши персональные данные обрабатываются ${c.companyName} («Компания») в качестве оператора данных в объёме, описанном ниже.`,
            `Контакт: ${contact()}`,
          ],
        },
        {
          heading: "2. Обрабатываемые данные",
          body: [
            "Идентификационные и контактные данные: имя и фамилия, номер телефона, адрес электронной почты.",
            "Данные бронирования: адреса подачи и высадки, дата и время, количество пассажиров и мест багажа, номер рейса, выбранный автомобиль, стоимость и оставленные вами примечания.",
            "Безопасность транзакций: IP-адрес, сведения о браузере и устройстве, журналы операций (логи).",
            "Сообщения и их содержание, которые вы направляете нам через WhatsApp.",
          ],
        },
        {
          heading: "3. Цели обработки",
          body: [
            "Приём, подтверждение и выполнение вашего бронирования трансфера, а также связь с вами при необходимости.",
            "Ценообразование, выставление счетов и бухгалтерский учёт.",
            "Исполнение юридических обязанностей, а также установление, осуществление и защита прав в случае спора.",
            "Обеспечение безопасности сайта и информационных систем, предотвращение злоупотреблений.",
          ],
        },
        {
          heading: "4. Правовые основания",
          body: [
            "Положения ст. 5/2-c KVKK (непосредственная связь с заключением или исполнением договора), ст. 5/2-ç (юридическая обязанность), ст. 5/2-e (установление, осуществление или защита права) и ст. 5/2-f (законные интересы оператора).",
          ],
        },
        {
          heading: "5. Передача данных",
          body: [
            "Ваши данные могут передаваться в объёме, необходимом для оказания услуги, нашей команде водителей и операционному персоналу, уполномоченным государственным органам, а также нашим бухгалтерам и юристам.",
            "Услуги сайта и базы данных предоставляются через поставщиков услуг (хостинг и инфраструктура базы данных), серверы которых находятся за рубежом. Если вы направляете нам сообщение через WhatsApp, оно проходит через инфраструктуру WhatsApp (Meta) по вашему собственному выбору. Передача за рубеж осуществляется в соответствии со ст. 9 KVKK и применимыми нормами.",
            "Для хостинга и измерения производительности сайт использует инфраструктуру Vercel Inc. (США); при этом технические данные, такие как IP-адрес, сведения о браузере и запросы страниц, обрабатываются на серверах Vercel.",
            "Ваши персональные данные не продаются и не передаются третьим лицам в маркетинговых целях.",
          ],
        },
        {
          heading: "6. Способ сбора",
          body: [
            "Ваши данные собираются через форму бронирования на нашем сайте, а также через WhatsApp, телефон и электронную почту автоматически или частично автоматически.",
          ],
        },
        {
          heading: "7. Срок хранения",
          body: [
            "Ваши данные хранятся в течение срока, необходимого для целей обработки, и сроков, установленных законодательством (например, 10 лет для торговых книг и счетов), после чего удаляются, уничтожаются или обезличиваются.",
          ],
        },
        {
          heading: "8. Ваши права (ст. 11 KVKK)",
          body: [
            "Вы вправе узнать, обрабатываются ли ваши персональные данные, и если да — запросить информацию; узнать цель обработки и соответствует ли ей использование; узнать третьих лиц, которым данные передаются внутри страны или за рубеж; требовать исправления неполных или неточных данных; требовать удаления или уничтожения в рамках ст. 7 KVKK; требовать уведомления получателей об этих действиях; возражать против результата, возникшего не в вашу пользу в результате автоматизированного анализа; требовать возмещения ущерба, причинённого незаконной обработкой.",
          ],
        },
        {
          heading: "9. Подача заявления",
          body: [
            `Заявления о реализации ваших прав вы можете направить в письменной форме вместе с идентифицирующими сведениями на адрес ${c.email}. Заявления рассматриваются в зависимости от их характера не позднее чем в течение тридцати дней. Если вы не удовлетворены ответом, вы вправе обратиться с жалобой в Управление по защите персональных данных.`,
          ],
        },
      ],
    },
    privacy: {
      title: "Политика конфиденциальности",
      description:
        "Как мы используем и защищаем ваши персональные данные на этом сайте.",
      sections: [
        {
          heading: "Общие сведения",
          body: [
            `Эта политика описывает, как мы обрабатываем данные при использовании сайта ${c.siteUrl} («Сайт»). Подробности см. в Уведомлении KVKK.`,
          ],
        },
        {
          heading: "Какие данные мы собираем",
          body: [
            "Указанные вами в форме бронирования имя, телефон, электронная почта, адрес, сведения о рейсе и примечания, а также технические журналы в целях безопасности (IP-адрес, сведения о браузере).",
            "Сайт не использует рекламу и поведенческое отслеживание.",
          ],
        },
        {
          heading: "Использование данных",
          body: [
            "Ваши данные используются исключительно для обработки бронирования, связи с вами, исполнения юридических обязанностей и обеспечения безопасности Сайта.",
          ],
        },
        {
          heading: "Безопасность",
          body: [
            "Сайт предоставляется по зашифрованному соединению HTTPS. Административная панель защищена паролем, цены бронирований проверяются на сервере, а запросы ограничиваются для предотвращения злоупотреблений. Тем не менее невозможно гарантировать полную безопасность любой передачи данных через интернет.",
          ],
        },
        {
          heading: "Ссылки на третьих лиц",
          body: [
            "Сайт содержит ссылки на сторонние сервисы, такие как WhatsApp и Instagram. За их практику конфиденциальности отвечают соответствующие поставщики.",
          ],
        },
        {
          heading: "Контакты",
          body: [`По вопросам: ${contact()}`],
        },
      ],
    },
    cookies: {
      title: "Политика cookie",
      description:
        "Файлы cookie и аналогичные технологии, используемые на этом сайте.",
      sections: [
        {
          heading: "Что такое cookie?",
          body: [
            "Cookie — это небольшие текстовые файлы, которые сайт сохраняет на вашем устройстве.",
          ],
        },
        {
          heading: "Что мы используем",
          body: [
            "Только строго необходимые технологии: сессионный cookie для входа администраторов сайта (создаётся только для администраторов и только после входа) и временные сессионные данные, которые сохраняют ваш выбор в мастере бронирования между страницами и удаляются при закрытии браузера.",
            "Аналитические, рекламные и отслеживающие cookie не используются, поэтому баннер согласия на cookie не показывается. Если такие инструменты появятся, эта политика будет обновлена и будет получено необходимое согласие.",
            "Для измерения скорости загрузки сайта используется Vercel Speed Insights. Этот инструмент не использует cookie и не идентифицирует вас; он передаёт только анонимные данные о производительности (адрес страницы, тип устройства, время загрузки) компании Vercel Inc. (США).",
          ],
        },
        {
          heading: "Управление cookie",
          body: [
            "Вы можете удалить или заблокировать cookie в настройках браузера. Блокировка необходимых данных может повлиять на работу мастера бронирования.",
          ],
        },
      ],
    },
    terms: {
      title: "Условия использования и бронирования",
      description:
        "Условия бронирования, ценообразования, отмены и ответственности при трансферах.",
      sections: [
        {
          heading: "1. Стороны и предмет",
          body: [
            `Настоящие условия регулируют услугу частного трансфера между ${c.companyName} («Исполнитель») и лицом, запрашивающим бронирование через сайт или WhatsApp («Клиент»).`,
            `Сведения об Исполнителе: ${contact()}`,
          ],
        },
        {
          heading: "2. Услуга",
          body: [
            `Частный (несовместный) пассажирский трансфер между ${c.airportName} и выбранным районом на выбранном автомобиле. Вместимость по пассажирам и багажу указана на Сайте; при её превышении может потребоваться автомобиль большего размера.`,
          ],
        },
        {
          heading: "3. Бронирование и подтверждение",
          body: [
            "Запрос, отправленный через форму, не считается окончательным, пока Исполнитель не подтвердит его через WhatsApp. Клиент отвечает за точность и полноту имени, телефона, адреса, даты, времени и сведений о рейсе.",
          ],
        },
        {
          heading: "4. Стоимость и оплата",
          body: [
            "Указанные на Сайте цены являются фиксированными ценами трансфера в турецких лирах для указанного маршрута. Для автомобилей или маршрутов без указанной цены стоимость сообщается через WhatsApp.",
            "Способ и время оплаты сообщаются при подтверждении бронирования. Онлайн-оплата картой через Сайт не принимается.",
            "Дополнительные остановки вне указанного маршрута, увеличенное ожидание, изменение маршрута или дополнительные услуги могут повлечь дополнительные расходы; о них Клиент уведомляется заранее.",
          ],
        },
        {
          heading: "5. Отслеживание рейса и ожидание",
          body: [
            "При встрече в аэропорту, если указан номер рейса, рейс отслеживается, а время встречи корректируется с учётом задержек. Разумное время ожидания после выдачи багажа включено в стоимость; за более длительное ожидание может взиматься дополнительная плата.",
          ],
        },
        {
          heading: "6. Отмена и изменения",
          body: [
            "Клиент должен сообщать об изменениях или отмене бронирования через WhatsApp, по телефону или электронной почте как можно скорее.",
            "Отмена и изменения не позднее чем за 24 часа до времени трансфера бесплатны. При более поздней отмене или неявке Клиента (no-show) может быть взыскана полная или частичная стоимость, поскольку автомобиль уже выделен.",
            "Если Исполнитель не может выполнить трансфер по причине обстоятельств непреодолимой силы, поломки автомобиля или решений уполномоченных органов, он незамедлительно уведомляет Клиента, предлагает подходящую альтернативу или возвращает полученную оплату.",
          ],
        },
        {
          heading: "7. Обязанности Клиента",
          body: [
            "Необходимо соблюдать правила безопасности и разумные указания водителя, не повреждать автомобиль и не перевозить незаконные или опасные вещества. Расходы на уборку или ремонт, возникшие по вине Клиента, могут быть отнесены на Клиента.",
            "Об особых пожеланиях, таких как детское кресло, необходимо сообщить при бронировании.",
          ],
        },
        {
          heading: "8. Ответственность",
          body: [
            "Исполнитель оказывает услугу с должной осмотрительностью и в соответствии с действующим законодательством. Он не несёт ответственности за косвенные убытки, вызванные задержками по не зависящим от него обстоятельствам (дорожное движение, погода, дорожные работы), если не имело места умысел или грубая неосторожность. Это не ограничивает предусмотренные законом права потребителя.",
          ],
        },
        {
          heading: "9. Персональные данные",
          body: [
            "Ваши персональные данные обрабатываются в порядке, описанном в Уведомлении KVKK.",
          ],
        },
        {
          heading: "10. Споры",
          body: [
            "Применяется турецкое право. По потребительским обращениям в пределах действующих суммовых порогов компетентны потребительские арбитражные комиссии и потребительские суды.",
          ],
        },
      ],
    },
  };
}

/** Returns the localized legal document, falling back to English for unsupported locales. */
export function getLegalDoc(locale: Locale, slug: LegalSlug): LegalDoc {
  switch (locale) {
    case "tr":
      return tr()[slug];
    case "de":
      return de()[slug];
    case "ru":
      return ru()[slug];
    default:
      return en()[slug];
  }
}
