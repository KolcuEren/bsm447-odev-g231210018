# PyNews — Python Teknoloji Haberleri (BSM447 Dönem Ödevi)

React Native ve Expo kullanılarak geliştirilmiş, Hacker News (Algolia) üzerinden Python temalı teknoloji haberlerini listeleyen, detaylarını gösteren ve haberleri kalıcı olarak kaydedebilen üç ekranlı mobil uygulama.

## Ödev Bilgileri

| Bilgi | Değer |
| :--- | :--- |
| **Öğrenci No** | `G231210018` |
| **Konu** | `K28 · Teknoloji Haberleri · Hacker News (Algolia)` |
| **Varyant** | `c · Python` — `https://hn.algolia.com/api/v1/search?tags=story&query=python` |
| **Ek Kural** | `7 · Karanlık / aydınlık tema` (`Switch` ile geçiş, `AsyncStorage` ile kalıcı saklama) |
| **Kalıcı Veri Yöntemi** | `@react-native-async-storage/async-storage` (`AsyncStorage`) |

## Özellikler

- **Liste Ekranı (`Python Haberleri`):**
  - Uygulama açılışında `fetch` + `useEffect` ile canlı API verisini çeker (`ActivityIndicator` yükleme durumu ve hata durumunda `"Tekrar dene"` düğmesi).
  - `FlatList` ve benzersiz `keyExtractor` (`objectID`) ile listeleme.
  - Üstteki `TextInput` arama kutusu ile büyük/küçük harfe duyarsız anlık filtreleme.
  - K28 beklentileri: `created_at` üzerinden `"x saat önce / x gün önce"` göreceli zaman hesaplama ve `points >= 500` olan haberler için **"Popüler"** rozeti.
- **Detay Ekranı (`Haber Detayı`):**
  - Seçilen haberi `React Navigation` (`Stack`) `route.params` parametresiyle alır (global değişken kullanılmaz).
  - `author`, `created_at` (tarih + göreceli zaman), `points`, `num_comments` ve `url` bilgilerini gösterir.
  - **"Haberi aç"** düğmesi (`Linking.openURL`): haberin `url` alanı boşsa `https://news.ycombinator.com/item?id={objectID}` adresine yönlendirir.
  - **"Kaydet / Kaydedilenlerden çıkar"** düğmesi ile haberi `AsyncStorage` üzerinden kalıcı olarak ekler veya çıkarır.
- **Kaydedilenler Ekranı (`Kaydedilenler`):**
  - Kaydedilen haberleri listeler; uygulama kapatılıp açıldığında kayıtlar yerinde kalır.
  - Kayıtlı habere dokunulduğunda aynı `Detay` ekranını açar.
- **Ek Kural 7 — Karanlık / Aydınlık Tema:**
  - Üst çubuktaki güneş/ay simgeli `Switch` ile tüm uygulama anlık olarak aydınlık ve karanlık tema arasında geçiş yapar; seçilen tema `AsyncStorage` (`@pynews_theme`) ile saklanır.

## Ekran Görüntüleri

| Liste Ekranı | Detay Ekranı | Kaydedilenler (Karanlık Tema) |
| :---: | :---: | :---: |
| <img src="docs/liste.png" alt="Liste Ekranı" width="240" /> | <img src="docs/detay.png" alt="Detay Ekranı" width="240" /> | <img src="docs/kaydedilenler.png" alt="Kaydedilenler Ekranı" width="240" /> |

## APK Bağlantısı

- **Doğrudan APK İndirme:** https://expo.dev/artifacts/eas/yWmaohxYW9YY_V4ut80A1PNh01vcKCWx6GkUhWa_mTA.apk
- **EAS Build Sayfası:** https://expo.dev/accounts/erenkolcu/projects/pynews-g231210018/builds/4b55eda0-1d83-4203-abb0-e68c95fe2272

## Ekran Kaydı (En Fazla 1 Dakika)

- *(Eklenecek — Liste, Detay, Kaydedilenler, karanlık/aydınlık tema ve kapatıp açınca kalıcılığı gösteren ≤ 1 dakikalık ekran kaydı bağlantısı)*

## Kurulum ve Çalıştırma

```bash
# Bağımlılıkları kurun
npm install

# Expo geliştirme sunucusunu başlatın (farklı ağlarda --tunnel kullanın)
npx expo start

# SDK ve bağımlılık uyumluluğunu doğrulayın
npx expo-doctor

# Android preview APK derlemesi alın
npx eas-cli build -p android --profile preview
```
