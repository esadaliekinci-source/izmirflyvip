# İzmir Fly VIP Transfer

Next.js 15 + React 19 + TypeScript + Tailwind + Framer Motion + Prisma + PostgreSQL ile hazırlanmış, VIP transfer rezervasyon sitesi.
Dil: Türkçe (kök dizin), ayrıca `/en`, `/de`, `/ru`.

> Marka adı `src/lib/config.ts` ve `src/components/Logo.tsx` içinden değiştirin.

> Sorun mu var? `fix-and-check.bat` dosyasına çift tıklayın: eski dosyaları siler, veritabanı bağlantısını ve kod hatalarını kontrol eder.

## Hızlı kurulum

```bash
cp .env.example .env          # değerleri düzenleyin (WhatsApp numarası, AUTH_SECRET)
docker compose up -d          # yerel PostgreSQL (Supabase kullanacaksanız gerekmez)
npm install
npm run dev                   # önce migrasyonları uygular ve 3 aracı seed eder, sonra başlar
```

Site: http://localhost:3000 · Admin: http://localhost:3000/admin
`.env.example` içindeki geliştirme şifresi `admin12345` (e-posta: `ADMIN_EMAIL`). **Canlıya almadan önce mutlaka değiştirin.**

## Admin şifresi ve gizli anahtar

```bash
npm run hash-password -- "yeni-sifreniz"      # çıktıyı ADMIN_PASSWORD_HASH olarak yazın
openssl rand -base64 48                       # çıktıyı AUTH_SECRET olarak yazın
```

## Görünüm

Arka plan (`src/components/LuxBackground.tsx`): İzmir fotoğrafları yavaşça birbirine geçer, üstte altın renkli yıldızlar yanıp söner. Fotoğraflar `public/bg/show-*.webp`; kendi yüksek çözünürlüklü fotoğraflarınızı aynı adlarla (veya `LuxBackground.tsx` içindeki listeyi değiştirerek) koyabilirsiniz, site otomatik küçültüp optimize eder. Metin rengi `tailwind.config.ts` içindeki `white`, başlıklar altın; yazı boyutu `globals.css` içindeki `html { font-size }`.

## Hesap, yorum ve döviz

- **Fiyat listesi:** `/prices` (menüde “Fiyatlar”): tüm bölgeler ve araç fiyatları, her dilde.
- **Döviz:** yabancı dil sayfalarında fiyatın yanında yaklaşık € $ £ ₽ tutarı görünür. Kurlar **internetten canlı** alınır (ücretsiz, anahtar gerekmez, saatte bir yenilenir). Sabit kur isterseniz /admin → Güzergahlar & Fiyatlar → “Döviz kuru” kutusuna yazın; boş bırakırsanız canlı kur kullanılır. Geçerli fiyat her zaman TL'dir.
- **Hesap:** `/account` sayfasında e-posta + şifre ile kayıt ve giriş. Hesap zorunlu değildir; hesapla girenlerin adı/e-postası rezervasyon formuna otomatik gelir ve rezervasyonlarını görürler.
- **Yorumlar:** anasayfada. Yorum yazmak için giriş gerekir. Yorumlar **sizin onayınıza kadar görünmez**: /admin → Yorumlar → Yayınla / Reddet / Sil.
- Güncelleme sonrası veritabanına yeni tabloları ekleyin: `npx prisma migrate deploy` (Neon/Supabase adresleri `.env` içindeyken). `npm run dev` bunu kendisi yapar.
- Not: e-posta doğrulaması yoktur (e-posta servisi/API gerektirir). Sahte hesaplara karşı yorumlar onaya bağlıdır.

## Hızlı düzenleme (Ctrl + Shift + L)

Sitenin herhangi bir sayfasında **Ctrl + Shift + L** tuşlarına basın: güzergah ve fiyat düzenleme penceresi açılır
(giriş yapmadıysanız önce admin e-posta/şifre sorulur). Bölge ekleyin, fiyat değiştirin, **Kaydet**'e basın, **Esc** ile kapatın; sayfa yeni fiyatlarla yenilenir.
Ziyaretçiler bu kısayoldan hiçbir şey göremez; kaydetmek için admin girişi şarttır.

## Hukuki sayfalar

KVKK Aydınlatma Metni, Gizlilik, Çerez ve Kullanım/Rezervasyon Şartları sayfaları sitenin altından (`/legal/kvkk`, `/legal/privacy`, `/legal/cookies`, `/legal/terms`) açılır.
Metinler `src/lib/legal.ts` dosyasındadır. Şirket unvanı ve vergi bilgisi `.env` içindeki `NEXT_PUBLIC_COMPANY_NAME` ve `NEXT_PUBLIC_COMPANY_TAX_INFO` ile girilir.
**Bunlar hazır şablondur; yayına almadan önce bir avukata/mali müşavire okutun** (özellikle iptal süreleri, ödeme şekli ve şirket bilgileri).

## Admin paneli nasıl kullanılır

`/admin` adresine gidin, `ADMIN_EMAIL` ve şifrenizle giriş yapın (oturum 12 saat sürer).

- **Rezervasyonlar:** gelen tüm talepler. Durumu *Bekliyor → Onaylandı → Tamamlandı / İptal* olarak değiştirin.
- **Güzergahlar & Fiyatlar:** bölge ekleyin/silin/adını değiştirin, her araç için fiyat yazıp o satırın **Kaydet** düğmesine basın. Boş bırakılan fiyat müşteride “Fiyat Sor” (WhatsApp) olarak görünür.
- **Araçlar:** araç adı, yolcu/bavul kapasitesi, görsel yolu, aktif/pasif ve sıra.

## Güvenlik notları

- Canlıda `ADMIN_PASSWORD_HASH` ve `AUTH_SECRET` değiştirilmemişse admin girişi bilerek kapalı kalır.
- Canlıda otomatik: HTTPS zorunluluğu (HSTS), içerik güvenlik politikası (CSP), çerçeveleme engeli, sameSite=strict oturum çerezi, çapraz site istek (CSRF) kontrolü, giriş denemesi sınırı, fiyatın sunucuda okunması.
- Sizin yapmanız gerekenler: güçlü admin şifresi, düzenli `npm update`, Supabase şifresini gizli tutmak.

## Fiyatlandırma (sabit güzergah fiyatları)

Fiyatlar kilometreye göre **hesaplanmaz**; harici harita/API ve API anahtarı yoktur. Her fiyat, müşterinin verdiği listedeki gibi
**İzmir Adnan Menderes Havalimanı ↔ bölge** için sabit bir tutardır ve veritabanında saklanır.

- İlk kurulumda 48 bölge ve **Mercedes Vito** fiyatları otomatik yüklenir (`src/lib/routes-data.ts`).
- Renault Megane ve Mercedes Sprinter için henüz fiyat yoktur: müşteri bu araçlarda “Fiyat Sor” (WhatsApp) görür.
  Fiyatı girdiğiniz anda o araç o güzergahta online seçilebilir hale gelir.
- Fiyat iki yön için de aynıdır (havalimanı → bölge ve bölge → havalimanı).
- **/admin → Güzergahlar & Fiyatlar** sekmesinden bölge ekleyip silebilir, adını değiştirebilir, her araç için fiyat girebilirsiniz (boş = online fiyat yok).
- Güvenlik: rezervasyonda fiyat sunucuda veritabanından okunur; tarayıcıdan gelen fiyat dikkate alınmaz.
- Listede olmayan bölgeler için sihirbazda “WhatsApp'tan fiyat sorun” bağlantısı vardır.

Mevcut kurulumunuzu güncellerken `npm run dev` (veya `npx prisma migrate deploy`) yeni tabloları oluşturur ve eski km tabanlı sütunları kaldırır.

## Klasör yapısı

```
prisma/            schema, migrations, seed (3 araç)
public/vehicles/   araç SVG çizimleri (kendi çizimimiz)
scripts/           hash-password
tests/             fiyat hesabı testleri (npm test)
src/
  middleware.ts    dil yönlendirme + /admin koruması
  app/
    [locale]/      /, /transfer, /vehicles, /about, /faq, /contact, /booking
    admin/         /admin ve /admin/login
    api/           quote, bookings, admin/*
    robots.ts, sitemap.ts
  components/      sihirbaz, rota çizimi, formlar, admin paneli ...
  lib/             pricing, auth, validation, i18n (tr/en/de/ru) ...
```

## Rezervasyon akışı

1. Güzergah (havalimanı ↔ bölge) → 2. Tarih, saat ve yolcu sayısı → 3. Araç seçimi → 4. Sabit fiyat özeti → 5. Bilgiler ve onay.
Kayıt veritabanına yazılır, ardından müşteri sabit formatlı Türkçe mesajla `NEXT_PUBLIC_WHATSAPP_NUMBER` numarasına yönlendirilir.
Megane 5 yolcunun üzerinde devre dışı kalır; 13 yolcunun üzerinde uyarı gösterilir.

## Yayına alma, adım adım (Vercel + Supabase)

Müşteri ve ziyaretçiler Docker kullanmaz; Docker yalnızca kendi bilgisayarınızda test içindir.

1. **Veritabanı:** supabase.com → New project. Şifreyi not edin. Connect → iki bağlantı adresini kopyalayın:
   *Transaction pooler* (port 6543, sonuna `?pgbouncer=true`) → `DATABASE_URL`, *Direct connection* (port 5432) → `DIRECT_URL`.
2. **Tabloları ve fiyatları yükleyin** (kendi bilgisayarınızda, `.env` içinde Supabase adresleri varken):
   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```
3. **Kodu GitHub'a yükleyin** (github.com → yeni özel depo → proje dosyalarını yükleyin; `.env` ve `node_modules` yüklenmez).
4. **Vercel:** vercel.com → Add New → Project → GitHub deponuzu seçin → Environment Variables bölümüne `.env` içindeki tüm değişkenleri girin
   (`DATABASE_URL`, `DIRECT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` = canlı adres, WhatsApp/iletişim değerleri) → Deploy.
5. **Alan adı:** Vercel → Project → Settings → Domains → alan adınızı ekleyin, Vercel'in gösterdiği DNS kayıtlarını alan adı sağlayıcınızda girin.
   Sonra `NEXT_PUBLIC_SITE_URL` değerini gerçek adresle güncelleyip yeniden deploy edin.
6. `/admin` adresinden giriş yapın, şifrenizi değiştirdiğinizden emin olun, Megane ve Sprinter fiyatlarını girin.

## Yayından önce kontrol listesi

- Araç görsellerini lisanslı gerçek fotoğraflarla değiştirin (`public/vehicles`, admin panelinden görsel yolu).
- Ana sayfa, SSS ve çeviri metinlerini (`src/lib/i18n/dictionaries`) müşteriyle birlikte gözden geçirin; EN/DE/RU çevirileri ana dil konuşuru tarafından kontrol edilmelidir.
- İletişim bilgileri, WhatsApp numarası, şirket unvanı, KVKK/gizlilik ve mesafeli satış metinleri.
- Varsayılan admin şifresi ve `AUTH_SECRET` değiştirilmiş olmalı.
- Megane ve Sprinter için güzergah fiyatlarını /admin'den girin.

## Komutlar

`npm run dev` · `npm run build` · `npm start` · `npm test` · `npx prisma studio`
