# Documento Architetturale dell'Applicativo

## Sistema Iscrizione Piattaforma E-Learning - Tema 27

**Tecnologia:** TypeScript con supporto AI
**IDE:** Cursor

---

## 1. Panoramica

L'applicativo gestisce l'iscrizione a corsi online con validazione dei requisiti di età e numero di moduli.

### Campi del Form
1. **Nome utente** (string)
2. **Età** (number) - dato numerico
3. **Corso scelto** (select)
4. **Numero di moduli** (number) - dato numerico

### Messaggi di Output
- "Corso non adatto" (se età < minima richiesta)
- "Numero moduli non valido" (se supera massimo)
- "Registrazione accettata" (se tutto valido)

---

## 2. Diagramma di Flusso

```
+-----------------------------------------------------------------------------+
¦                    APPLICATIVO ISCRIZIONE CORSI                             ¦
¦                         TEMA 27 - E-LEARNING                                ¦
+-----------------------------------------------------------------------------+

+---------------+
¦   INIZIO      ¦
+---------------+
        ¦
        ?
+---------------------------------+
¦       MOSTRA FORM ISCRIZIONE      ¦
¦    Nome | Eta | Corso | Moduli   ¦
+---------------------------------+
        ¦
        ? (Click Conferma)
+---------------------------------+
¦         VALIDAZIONE DATI        ¦
+---------------------------------¦
¦                                 ¦
¦ +-----------------------------+ ¦
¦ ¦ Validazione Nome:           ¦ ¦
¦ ¦ • Non vuoto?                ¦ ¦
¦ ¦ • Minimo 2 caratteri?       ¦ ¦
¦ ¦ • Solo lettere?             ¦ ¦
¦ +-----------------------------+ ¦
¦                                 ¦
¦ +-----------------------------+ ¦
¦ ¦ Validazione Eta (NUMERO):   ¦ ¦
¦ ¦ • E un numero valido?       ¦ ¦
¦ ¦ • Intero?                   ¦ ¦
¦ ¦ • Tra 14 e 100 anni?        ¦ ¦
¦ +-----------------------------+ ¦
¦                                 ¦
¦ +-----------------------------+ ¦
¦ ¦ Validazione Corso:          ¦ ¦
¦ ¦ • Corso selezionato?        ¦ ¦
¦ ¦ • Esiste nella lista?       ¦ ¦
¦ ¦ • Base o Avanzato?          ¦ ¦
¦ +-----------------------------+ ¦
¦                                 ¦
¦ +-----------------------------+ ¦
¦ ¦ Controllo Eta vs Corso:     ¦ ¦
¦ ¦ +-------------------------+ ¦ ¦
¦ ¦ ¦ Corsi Base:             ¦ ¦ ¦
¦ ¦ ¦ • Intro Computer: 14+   ¦ ¦ ¦
¦ ¦ ¦ • Office: 16+             ¦ ¦ ¦
¦ ¦ ¦ • Internet: 14+           ¦ ¦ ¦
¦ ¦ ¦ • Marketing: 16+          ¦ ¦ ¦
¦ ¦ +-------------------------+ ¦ ¦
¦ ¦ +-------------------------+ ¦ ¦
¦ ¦ ¦ Corsi Avanzati:         ¦ ¦ ¦
¦ ¦ ¦ • Python: 18+           ¦ ¦ ¦
¦ ¦ ¦ • Web Dev: 18+          ¦ ¦ ¦
¦ ¦ ¦ • Data Science: 20+     ¦ ¦ ¦
¦ ¦ ¦ • Graphic: 16+          ¦ ¦ ¦
¦ ¦ ¦ • Project Mgmt: 18+     ¦ ¦ ¦
¦ ¦ +-------------------------+ ¦ ¦
¦ ¦                               ¦ ¦
¦ ¦ Se eta < minima:            ¦ ¦
¦ ¦ ? "Corso non adatto"        ¦ ¦
¦ +-----------------------------+ ¦
¦                                 ¦
¦ +-----------------------------+ ¦
¦ ¦ Validazione Moduli (NUMERO) ¦ ¦
¦ ¦ • E un numero valido?       ¦ ¦
¦ ¦ • Intero?                   ¦ ¦
¦ ¦ • Minimo 1?                 ¦ ¦
¦ ¦ • NON supera massimo corso? ¦ ¦
¦ ¦                             ¦ ¦
¦ ¦ Se supera massimo:          ¦ ¦
¦ ¦ ? "Numero moduli non valido"¦ ¦
¦ +-----------------------------+ ¦
¦                                 ¦
+---------------------------------+
               ¦
          +---------+
          ?         ?
+-------------+ +------------+
¦  Errori?    ¦ ¦  Valido?   ¦
+-------------+ +------------+
   Sì /              \ No
      /                \
     ?                  ?
+-------------+   +-----------------+
¦ Mostra      ¦   ¦   PROCESSING    ¦
¦ Errori nel  ¦   ¦   (1.5 sec)     ¦
¦ Form        ¦   +-----------------+
+-------------+            ¦
                           ?
                    +--------------+
                    ¦  Verifica    ¦
                    ¦  Età Corso   ¦
                    +--------------+
                            ¦
                    +-----------------+
                    ?                  ?
            +-------------+     +--------------+
            ¦ Eta OK      ¦     ¦ Eta troppo   ¦
            ¦             ¦     ¦ bassa        ¦
            +-------------+     +--------------+
                   ¦                    ¦
                   ?                    ?
            +-------------+     +--------------+
            ¦ Verifica    ¦     ¦  RESULT      ¦
            ¦ Moduli      ¦     ¦  (Errore)    ¦
            +-------------+     ¦              ¦
                   ¦            ¦ "Corso non   ¦
            +-------------+     ¦  adatto"     ¦
            ?             ?     +--------------+
    +-----------+  +----------+
    ¦ Moduli    ¦  ¦ Moduli   ¦
    ¦ OK        ¦  ¦ troppi   ¦
    ¦           ¦  ¦          ¦
    +-----------+  +----------+
          ¦             ¦
          ?             ?
   +----------+   +----------+
   ¦  RESULT  ¦   ¦ RESULT   ¦
   ¦ (Success)¦   ¦ (Errore) ¦
   ¦          ¦   ¦          ¦
   ¦ "Regist- ¦   ¦ "Numero  ¦
   ¦ razione  ¦   ¦ moduli   ¦
   ¦ accettata"¦   ¦ non      ¦
   ¦          ¦   ¦ valido"  ¦
   +----------+   +----------+
```

---

## 3. Input dell'Applicativo

### Campi Obbligatori (Requisiti Tema 27)

| Campo | Tipo | Requisito |
|-------|------|-----------|
| **Nome utente** | string | Identificazione |
| **Età** | **number** | **Dato numerico** richiesto (14-100) |
| **Corso scelto** | string | Selezione da lista |
| **Numero moduli** | **number** | **Dato numerico** richiesto |
| Pulsante | action | Conferma Iscrizione |

---

## 4. Controlli Logici e Condizioni

### 4.1 Validazione Età vs Corso

**Corsi Base:**
- Introduzione al Computer: età minima 14
- Office Essentials: età minima 16
- Fondamenti di Internet: età minima 14
- Digital Marketing: età minima 16

**Corsi Avanzati:**
- Programmazione Python: età minima 18
- Web Development: età minima 18
- Data Science & AI: età minima 20
- Graphic Design: età minima 16
- Project Management: età minima 18

**Se età < minima:**
? Mostra **"Corso non adatto"**

### 4.2 Validazione Numero Moduli

**Limiti per corso:**
- Base: tutti i moduli disponibili
- Avanzati: alcuni limitano i moduli selezionabili

**Se moduli > massimo:**
? Mostra **"Numero moduli non valido"**

### 4.3 Differenza Base vs Avanzato

| Caratteristica | Corsi Base | Corsi Avanzati |
|----------------|------------|----------------|
| Età minima | 14-16 anni | 16-20 anni |
| Moduli max | Tutti disponibili | Limitati |
| Prezzo | €79-199 | €249-499 |
| Complessità | Introduzione | Professionale |

---

## 5. Output e Risultati

### 5.1 Successo: "Registrazione accettata"
```
{
  success: true,
  enrollment: {
    userName: "Mario Rossi",
    age: 25,
    courseId: "python-programming",
    selectedModules: 15,
    confirmationCode: "LH-100142837",
    courseName: "Programmazione Python",
    totalPrice: 186.88,
    status: "confermata"
  },
  message: "Registrazione accettata"
}
```

### 5.2 Errore Età: "Corso non adatto"
```
{
  success: false,
  errors: ["Corso non adatto: età minima richiesta 18 anni"]
}
```

### 5.3 Errore Moduli: "Numero moduli non valido"
```
{
  success: false,
  errors: ["Numero moduli non valido: massimo 20 per questo corso"]
}
```

---

## 6. Struttura File TypeScript

```
applicativo/
+-- src/
¦   +-- types.ts          # Definizioni tipi e corsi disponibili
¦   +-- validator.ts      # Logica validazione (eta, moduli)
¦   +-- bookingService.ts # Elaborazione iscrizioni
¦   +-- app.ts            # UI e interazione
+-- dist/                 # JS compilato
¦   +-- types.js
¦   +-- validator.js
¦   +-- bookingService.js
¦   +-- app.js
+-- index.html            # Interfaccia
+-- styles.css            # Stili
+-- package.json
+-- tsconfig.json
```

---

## 7. Requisiti Tema 27 Soddisfatti

| Requisito | Implementazione |
|-----------|-----------------|
| Nome utente | ? Campo obbligatorio |
| Età | ? Dato numerico, 14-100 |
| Corso scelto | ? Select con corsi base/avanzati |
| Numero moduli | ? Dato numerico |
| Età minima corsi | ? Controllo implementato |
| "Corso non adatto" | ? Messaggio mostrato |
| Controllo moduli max | ? Implementato |
| "Numero moduli non valido" | ? Messaggio mostrato |
| Base vs Avanzati | ? Condizioni diverse |
| "Registrazione accettata" | ? Messaggio successo |
| TypeScript | ? Progetto completo TS |

---

*Documento per Project Work - Tema 27 E-Learning*

