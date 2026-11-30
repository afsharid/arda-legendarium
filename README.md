# Middle-earth Legendarium (`arda.ozan.ing`)

[🇬🇧 English](#english) · [🇹🇷 Türkçe](#türkçe)

---

## English

**Live Atlas:** [https://arda.ozan.ing](https://arda.ozan.ing) • **Turkish:** [https://arda.ozan.ing/?lang=tr](https://arda.ozan.ing/?lang=tr) • **Lab Hub:** [https://ozan.ing](https://ozan.ing)

An open-source, book-faithful, interactive **J.R.R. Tolkien Middle-earth & Arda Legendarium** single-page web application — built with **English as the 1st (base) language**, **Türkçe as the 2nd language**, plus full translations in **简体中文**, **Español**, **Deutsch**, and **Français**.

### ✨ Key Features

- **52-Character Cosmic & Genealogical Tree (`2360×1480` SVG):**
  - Traces every major lineage from *Eru Ilúvatar* and the *Ainur* down through the Elves, Edain, Peredhil, Kings of Númenor, Gondor, Arnor, Dwarves of Durin's Folk, and Hobbits of the Shire.
  - Smooth center-preserving pan/zoom, animated **Focus in Family Tree** beacon, lineage path highlighting, and Ring-bearer indicators.
- **60fps Historical Arda Time-Stream & 4 Calibrated Map Styles:**
  - Scrub or stream across **60 canonical milestones** from *Ainulindalë* and the *Years of the Trees* to *Fourth Age 121*.
  - Dynamic world-state layers (*Beleriand* before the War of Wrath, the rise and Akallabêth of *Númenor*, the *Straight Road*, *Greenwood → Mirkwood → Eryn Lasgalen*).
  - 4 selectable cartographic styles: **Book Ink & Parchment**, **Shaded Relief**, **Antique Print**, and **Night Atlas**.
- **149 Character Depictions & Side-by-Side Lightbox:**
  - Compare classic book illustrations (J.R.R. Tolkien watercolors, Alan Lee, John Howe, Ted Nasmith), animated adaptations, and film/series stills in a draggable, edge-resizable Character Card.
- **Rings of Power & Relics Compendium:**
  - Chronological chain of every bearer of the One Ring, the Twenty Rings of Power, race-by-race unseen-world effects, and legendary relics.
- **Character-Synced Orchestral OST Engine:**
  - 32 verified Howard Shore & Bear McCreary themes mapped to all 52 characters via the official YouTube IFrame Player API, with a one-click Mute/Unmute toggle and playlist popover.
- **6 Languages (`?lang=en|tr|zh|es|de|fr`) & Spotlight Search (`⌘K` / `/`):**
  - Instant search across 52 characters, 60 historical events, and 32 soundtrack themes.

### 🌐 Direct Language Links

- 🇬🇧 English (1st / Default): `https://arda.ozan.ing/?lang=en`
- 🇹🇷 Türkçe (2nd): `https://arda.ozan.ing/?lang=tr`
- 🇨🇳 简体中文: `https://arda.ozan.ing/?lang=zh`
- 🇪🇸 Español: `https://arda.ozan.ing/?lang=es`
- 🇩🇪 Deutsch: `https://arda.ozan.ing/?lang=de`
- 🇫🇷 Français: `https://arda.ozan.ing/?lang=fr`

### 🚀 Running Locally

Because the YouTube IFrame Player API requires an `http://` or `https://` origin (`Referer`) to play official orchestral tracks, serve the directory over any local static HTTP server rather than opening `file://` directly:

```bash
python3 -m http.server 8765
# Open http://localhost:8765
```

### 🤝 Contributing

Contributions — new characters, canonical citations, timeline milestones, translation refinements, or public-domain/properly credited illustrations — are warmly welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a Pull Request.

### ⚖️ License & Lore Disclaimer

- **Source Code:** Licensed under the [MIT License](LICENSE).
- **Lore & Trademarks:** Independent, non-commercial fan & educational visualization inspired by the works of **J.R.R. Tolkien** (*The Silmarillion*, *The Lord of the Rings*, *The Hobbit*, *Unfinished Tales*). All Middle-earth names, characters, and lore belong to **The Tolkien Estate** and respective rights holders. Soundtrack streams directly from official YouTube channels via the YouTube IFrame API.

---

## Türkçe

**Canlı Atlas (İngilizce):** [https://arda.ozan.ing](https://arda.ozan.ing) • **Türkçe (2. Dil):** [https://arda.ozan.ing/?lang=tr](https://arda.ozan.ing/?lang=tr) • **Lab Hub:** [https://ozan.ing](https://ozan.ing)

**J.R.R. Tolkien** külliyatına (*Silmarillion*, *Yüzüklerin Efendisi*, *Hobbit*, *Bitmemiş Öyküler*) sadık kalarak hazırlanmış açık kaynak, etkileşimli tek sayfa **Orta Dünya ve Arda Legendarium** web uygulaması. Varsayılan 1. dil **İngilizce**, 2. dil **Türkçe** olmak üzere toplam 6 dilde (`en`, `tr`, `zh`, `es`, `de`, `fr`) çalışır.

### ✨ Öne Çıkan Özellikler

- **52 Karakterlik Kozmik Soyağacı (`2360×1480` SVG):** *Eru Ilúvatar* ve *Ainur*'dan başlayarak Elfler, Edain, Peredhil, Númenor/Gondor/Arnor kralları, Durin Soyu Cüceleri ve Shire Hobbitlerine uzanan soy hatları, **Soyağacında Odakla** kamerası, akrabalık vurgulama ve Yüzük Taşıyıcı göstergeleri.
- **60fps Tarihsel Arda Zaman Akışı & 4 Harita Stili:** *Ainulindalë*'den Dördüncü Çağ 121'e kadar **60 kanonik dönüm noktası**, dinamik katmanlar (*Beleriand*, *Númenor*, *Düz Yol*, *Kuyutorman*) ve **Kitap Mürekkep & Parşömen**, **Kabartma**, **Antik Baskı**, **Gece Atlası** harita modları.
- **149 Karakter Tasviri & Yan Yana Karşılaştırma:** Kitap illüstrasyonları (J.R.R. Tolkien suluboyaları, Alan Lee, John Howe, Ted Nasmith), animasyonlar ve film/dizi karelerini sürüklenip boyutlandırılabilen Kişi Kartı içinde kıyaslama.
- **Güç Yüzükleri & Yadigârlar:** Tek Yüzük'ün kronolojik tüm taşıyıcıları, 20 Güç Yüzüğü ve ırklara göre Gölge Âlemi etkileri.
- **Karaktere Duyarlı Orkestral YouTube OST:** 52 karaktere atanmış 32 doğrulanmış Howard Shore & Bear McCreary teması, tek tık ses aç/kapa ve çalma listesi.
- **6 Dil & Hızlı Arama (`⌘K` / `/`):** Karakterler, zaman anları ve OST parçaları arasında anlık Spotlight arama.

### 🚀 Yerelde Çalıştırma

YouTube IFrame Player API'nin resmi orkestral parçaları oynatabilmesi için dosyayı doğrudan `file://` ile açmak yerine yerel bir HTTP sunucusundan yayınlayın:

```bash
python3 -m http.server 8765
# Tarayıcıda açın: http://localhost:8765/?lang=tr
```

### 🤝 Katkı & Lisans

Yeni karakterler, kitap atıfları, çeviri iyileştirmeleri veya harita/tasarım katkıları için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasını inceleyip Pull Request açabilirsiniz. Kaynak kod [MIT Lisansı](LICENSE) altındadır.
