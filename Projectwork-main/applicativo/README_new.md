# Applicativo TypeScript - Iscrizione Corsi

## Tema 27: Sistema Iscrizione Piattaforma E-Learning

## Requisiti Implementati

| Requisito | Implementazione |
|-----------|-----------------|
| Nome utente | ? Campo obbligatorio |
| Et� | ? **Dato numerico** 14-100 |
| Corso scelto | ? Select corsi base/avanzati |
| Numero moduli | ? **Dato numerico** |
| Controllo eta minima | ? Verifica per ogni corso |
| "Corso non adatto" | ? Se eta < minima |
| Controllo moduli max | ? Non supera limite corso |
| "Numero moduli non valido" | ? Se moduli troppi |
| Base vs Avanzati | ? Condizioni diverse |
| "Registrazione accettata" | ? Messaggio successo |
| TypeScript | ? Progetto completo TS |
| Supporto AI | ? Sviluppato con Cursor |

## Struttura

```
applicativo/
+-- src/
�   +-- types.ts           # Tipi, corsi disponibili, costanti
�   +-- validator.ts       # Validazione eta e moduli
�   +-- bookingService.ts  # Elaborazione iscrizioni
�   +-- app.ts             # UI principale
+-- dist/                  # JS compilato
�   +-- types.js
�   +-- validator.js
�   +-- bookingService.js
�   +-- app.js
+-- index.html             # Interfaccia
+-- styles.css             # Stili
+-- package.json
+-- tsconfig.json
+-- README.md
```

## Validazioni Implementate

### Controllo Eta
- Corsi Base: 14-16 anni minimo
- Corsi Avanzati: 16-20 anni minimo
- Se eta < minima: **"Corso non adatto"**

### Controllo Moduli
- Verifica non superi `maxModulesSelectable`
- Se supera: **"Numero moduli non valido"**

### Corsi Disponibili

**Base:**
- Intro Computer (8 moduli, eta 14+)
- Office Essentials (12 moduli, eta 16+)
- Internet Basics (6 moduli, eta 14+)
- Digital Marketing (16 moduli, eta 16+, max 10)

**Avanzati:**
- Python (24 moduli, eta 18+, max 20)
- Web Full Stack (32 moduli, eta 18+, max 25)
- Data Science (40 moduli, eta 20+, max 30)
- Graphic Design (20 moduli, eta 16+, max 15)
- Project Management (16 moduli, eta 18+, max 12)

## Come Eseguire

1. Apri `index.html` in un browser moderno
2. Compila il form:
   - Nome: [il tuo nome]
   - Eta: [14-100]
   - Corso: [seleziona dalla lista]
   - Moduli: [1 - max corso]
3. Clicca **Conferma Iscrizione**
4. Risultato:
   - Valid: **"Registrazione accettata"**
   - Eta bassa: **"Corso non adatto"**
   - Moduli troppi: **"Numero moduli non valido"**

## Test Consigliati

| Test | Input | Output Atteso |
|------|-------|---------------|
| Successo | Eta 25, Python, 15 moduli | "Registrazione accettata" |
| Eta bassa | Eta 15, Python | "Corso non adatto" (richiede 18) |
| Moduli max | Eta 25, Python, 25 moduli | "Numero moduli non valido" (max 20) |

---
*Project Work - Tema 27 E-Learning*

