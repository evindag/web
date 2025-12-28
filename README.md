# Mağaza Tanıtım Sitesi

Modern, dikkat çekici ve responsive bir mağaza tanıtım web sitesi.

## Özellikler

- ✨ Modern ve şık tasarım
- 🎠 Otomatik ve manuel kontrol edilebilen slider (yavaş geçiş)
- 📱 Tam responsive tasarım (mobil uyumlu)
- 🗺️ Google Maps entegrasyonu
- 📞 İletişim bilgileri bölümü
- 🎨 Smooth animasyonlar ve geçişler
- 📦 Admin panel için hazır JSON yapısı

## Kurulum

1. Tüm dosyaları bir klasöre kopyalayın
2. `index.html` dosyasını bir web tarayıcısında açın
3. Google Maps için API anahtarı alın ve `index.html` dosyasındaki `YOUR_API_KEY` kısmını değiştirin

## Google Maps API Anahtarı Nasıl Alınır?

1. [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
2. Yeni bir proje oluşturun veya mevcut projeyi seçin
3. "APIs & Services" > "Library" bölümüne gidin
4. "Maps JavaScript API"yi arayın ve etkinleştirin
5. "Credentials" bölümünden API anahtarınızı oluşturun
6. `index.html` dosyasındaki `YOUR_API_KEY` kısmını bu anahtarla değiştirin

## Görsel ve İçerik Güncelleme

Tüm görseller ve içerikler `data.json` dosyasından yüklenmektedir. Bu dosyayı düzenleyerek:

- Slider görsellerini ve metinlerini güncelleyebilirsiniz
- Ürün görsellerini ve bilgilerini değiştirebilirsiniz
- İletişim bilgilerini güncelleyebilirsiniz
- Harita konumunu değiştirebilirsiniz

### data.json Yapısı

```json
{
  "slider": [
    {
      "image": "görsel-url",
      "title": "Başlık",
      "description": "Açıklama"
    }
  ],
  "products": [
    {
      "image": "görsel-url",
      "title": "Ürün Adı",
      "description": "Ürün Açıklaması"
    }
  ],
  "contact": {
    "address": "Adres bilgisi",
    "phone": "Telefon numarası",
    "email": "E-posta adresi",
    "hours": "Çalışma saatleri",
    "map": {
      "lat": 41.0082,
      "lng": 28.9784
    }
  }
}
```

## Admin Panel Entegrasyonu

Site, ileride admin panel entegrasyonu için hazırlanmıştır. Admin panelden:

- Slider görselleri eklenebilir/düzenlenebilir
- Ürün görselleri ve bilgileri güncellenebilir
- İletişim bilgileri değiştirilebilir
- Harita konumu güncellenebilir

Tüm bu işlemler `data.json` dosyasını güncelleyerek yapılabilir.

## Tarayıcı Desteği

- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)

## Notlar

- Slider otomatik olarak 8 saniyede bir geçiş yapar
- Slider üzerine gelindiğinde otomatik geçiş durur
- Mobil cihazlarda swipe (kaydırma) ile slider kontrol edilebilir
- Tüm görseller lazy loading ile yüklenir (performans için)

## Lisans

Bu proje özel kullanım içindir.


