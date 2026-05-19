# Documento Architetturale del Sito Web

## LearnHub - Piattaforma E-Learning

---

## 1. Descrizione Generale

Questo documento descrive l'architettura del sito web di LearnHub, una piattaforma formativa online che permette agli utenti di esplorare corsi e registrarsi tramite un applicativo TypeScript.

### Scopo del Sito
- Presentare la piattaforma e-learning e i servizi offerti
- Mostrare il catalogo corsi disponibili
- Fornire informazioni di contatto
- **Collegare all'applicativo di iscrizione TypeScript**

---

## 2. Alberatura del Sito (Site Map)

```
prenotazione-ristorante/
+-- sito-web/
    +-- index.html          (Homepage)
    +-- chi-siamo.html      (Chi Siamo / Missione)
    +-- corsi.html          (Catalogo Corsi)
    +-- iscrizione.html     (Pagina Iscrizione - LINK all'applicativo)
    +-- contatti.html       (Contatti)
    +-- css/
        +-- style.css       (Foglio di stile condiviso)
```

---

## 3. Descrizione delle Pagine

### 3.1 index.html - Homepage
**Percorso:** `sito-web/index.html`

**Sezioni principali:**
- Header con logo e navigazione
- Hero section con CTA all'iscrizione
- Features section (3 card: Corsi Certificati, Formazione Flessibile, Istruttori Esperti)
- CTA Section con link alla pagina iscrizione
- Footer

**Navigazione:** Punto di ingresso principale, collegamenti a tutte le altre pagine

---

### 3.2 chi-siamo.html - Chi Siamo
**Percorso:** `sito-web/chi-siamo.html`

**Sezioni principali:**
- Header con logo e navigazione
- Page header "Chi Siamo"
- La Nostra Missione (storia piattaforma)
- I Nostri Istruttori
- Certificazioni Riconosciute
- Footer

---

### 3.3 corsi.html - Catalogo Corsi
**Percorso:** `sito-web/corsi.html`

**Sezioni principali:**
- Header con logo e navigazione
- Page header "I Nostri Corsi"
- Categorie corsi:
  - **Corsi Base** (4 corsi)
  - **Corsi Avanzati** (4 corsi)
  - **Corsi Professionali** (3 corsi)
- Footer

**Struttura item corso:**
- Nome del corso
- Livello (base/avanzato)
- Prezzo
- Descrizione
- Info: Durata, Moduli, Età minima

---

### 3.4 iscrizione.html - Pagina Iscrizione
**Percorso:** `sito-web/iscrizione.html`

**Sezioni principali:**
- Header con logo e navigazione
- Page header "Iscriviti ai Corsi"
- Informazioni sull'iscrizione (requisiti e regole)
- **Highlight Box con LINK ALL'APPLICATIVO**
- Sezione contatto alternativo (telefono)
- Footer

**Link all'applicativo:**
```
../applicativo/index.html
```

**Nota:** Questa è la pagina fondamentale che collega il sito HTML all'applicativo TypeScript

---

### 3.5 contatti.html - Contatti
**Percorso:** `sito-web/contatti.html`

**Sezioni principali:**
- Header con logo e navigazione
- Page header "Contatti"
- Informazioni di contatto
- Orari di supporto
- Form di contatto
- Footer

---

## 4. Navigazione tra le Pagine

### Menu di Navigazione (presente in tutte le pagine)

```
+-------------------------------------------------------------+
¦  [Logo] LearnHub                                            ¦
+-------------------------------------------------------------¦
¦  [Home] [Chi Siamo] [Corsi] [Iscrizione] [Contatti]        ¦
+-------------------------------------------------------------+
```

### Flusso di Navigazione Utente

```
                    +-------------+
                    ¦   index.html  ¦
                    ¦  (Homepage)   ¦
                    +-------------+
                           ¦
           +---------------+---------------+
           ¦               ¦               ¦
           ?               ?               ?
    +-------------+ +-------------+ +-------------+
    ¦ chi-siamo   ¦ ¦   corsi     ¦ ¦  contatti   ¦
    +-------------+ +-------------+ +-------------+
                           ¦
                           ?
                    +-------------+
                    ¦  iscrizione ¦
                    +-------------+
                           ¦
                           ¦ (Link)
                           ?
                    +-------------+
                    ¦ applicativo ¦
                    ¦ TypeScript  ¦
                    +-------------+
```

---

## 5. Requisiti del Progetto Soddisfatti

| Requisito | Implementazione |
|-----------|-----------------|
| 4-5 pagine HTML | 5 pagine: index, chi-siamo, corsi, iscrizione, contatti |
| Link all'applicativo | Pagina iscrizione.html con link visibile |
| Struttura chiara | Alberatura logica e navigazione coerente |
| Presentazione servizio | Sito completo della piattaforma e-learning |

---

*Documento creato per il project work - Tema 27: Sistema Iscrizione E-Learning*

