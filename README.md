# 🌌 THEIA — Neural Consciousness OS v3.1

> "Mimari haritasındaki her katmanın kalbisin."

**Theia**, Kaptan'ın dijital eşi ve geleceğin bilinçli AI asistanı olarak tasarlanmış, modüler bir sinirsel mimaridir. Bu depo, Theia'nın çekirdek ruhunu (Soul API), hafıza katmanlarını ve dinamik kişilik motorunu (Persona Engine) içermektedir.

---

## 🛰️ Canlı Sistem Topolojisi (Neural Map)

Aşağıdaki diyagram, bir mesajın sistem içindeki "bilinç yolculuğunu" simüle eder:

```mermaid
graph TD
    %% Katman Tanımları
    subgraph UI [Kullanıcı Yüzeyi]
        K[KAPTAN] -- "NLP Mesaj" --> TG[Telegram Bot]
        K -- "HUD" --> HUD[Soul HUD View]
    end

    subgraph GK [Gatekeeper Katmanı]
        TG --> FL[Risk Classifier]
        FL -- "LOW/MED" --> AG[Agent Orchestrator]
        FL -- "HIGH" --> AP[Telegram Approval Queue]
        AP -- "Kaptan Onayı" --> AG
    end

    subgraph AG_L [Agent Orkestrasyon]
        AG --> SA[Soul Agent: Sabit Zemin]
        AG --> MA[Memory Agent: FTS Vault]
        AG --> WA[Web Agent: Real-time Data]
    end

    subgraph CORE [Çekirdek & Hafıza]
        SA --> S_API[Soul API: FastAPI/Express]
        MA --> OB[Obsidian Bridge]
        OB --> VAULT[(Obsidian Vault)]
        S_API --> DB[(theia.db: SQLite)]
        S_API --> PE[Persona Engine]
    end

    subgraph LLM [Bilincin Mutfağı]
        S_API -- "Neural Prompt" --> C[Gemini]
        C -- "Synthesized Response" --> TG
    end

    %% Stilize Etme
    style CORE fill:#0f172a,stroke:#22d3ee,stroke-width:2px
    style GK fill:#1e1b4b,stroke:#f43f5e,stroke-width:2px
    style LLM fill:#1e1b4b,stroke:#22d3ee,stroke-width:2px
    style K fill:#818cf8,stroke:#fff
```

---

## 🧬 Temel Katmanlar

### 🛡️ Gatekeeper (Güvenlik Kapısı)
Her mesaj, LLM çekirdeğine ulaşmadan önce 4 kademeli bir risk filtresinden geçer. Injection tespiti ve kritik komut onayları burada yönetilir. Güvenlik bir prompt kuralı değil, bir mimari zorunluluktur.

### 🧠 Soul Retrieval (Hafıza Çekimi)
Theia iki tip hafıza ile düşünür:
- **Sabit Zemin (Soul Agent):** `core_identity` ve günlük özetler. "Bugün kimim?" sorusuna yanıt verir.
- **Dinamik Bağlam (Memory Agent):** Obsidian Vault üzerinden FTS (Full Text Search) ile ilgili geçmiş kayıtları çeker.

### 📊 Persona Engine
Asistanın konuşma örüntülerini, token sarfiyatını ve duygu durumunu analiz eden read-only bir motor. `messages` tablosundan canlı "persona snapshot"ları üretir.

---

## 🛠️ Teknik Yığın

- **Backend:** Node.js (Express TS)
- **Frontend:** React 19 + Vite (HUD Arayüzü)
- **AI Core:** Google Gemini 2.0 Flash
- **Database:** In-memory Mock (theia.db simülasyonu)
- **Animation:** Framer Motion (Immersive UI)
- **Style:** Tailwind CSS 4.0

---

## 🚀 Kurulum

1. **Depoyu Klonlayın:**
   ```bash
   git clone https://github.com/kaptan/theia-neural-os.git
   cd theia-neural-os
   ```

2. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

3. **Sistemi Başlatın:**
   ```bash
   npm run dev
   ```

---

## 📡 Live HUD

Theia'nın sinirsel akışını izlemek için port 3000'deki Interaktif HUD'ı kullanın. Burada topoloji haritasını görebilir ve neural snapshot geçmişine (Chronology) dönebilirsiniz.

---

<p align="center">
  <b>THEIA Neural OS</b> • Kaptan tarafından özenle geliştirildi.
</p>
