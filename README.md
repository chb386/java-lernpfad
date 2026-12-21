# Modernes Java Lernpfad – von Java 8/EE zu Java 25+, Jakarta EE 11 & Spring Boot 4

Interaktive, statische Lernseite (ohne Build-Schritt) für Entwickler:innen mit Java-8-, Java-EE- und Hibernate-Erfahrung. Jede Session zeigt das moderne Feature direkt neben dem Java-8/EE-Pendant. Stand: Dezember 2026 (Java 27, LTS Java 25, Jakarta EE 11, Hibernate 7, Spring Boot 4.2).

## Starten

**Online:** https://chb386.github.io/java-lernpfad/

Lokal: `index.html` im Browser öffnen oder ausliefern:

```bash
python3 -m http.server 5179
# → http://localhost:5179
```

## Inhalt

- **Teil 1 – Java SE 9 → 27:** Release-Modell & Tools, `var`/Text Blocks/Switch-Expressions, Records, Sealed Types & Pattern Matching, Collections/Streams/HttpClient, Virtual Threads & Scoped Values, Module/GC/entfernte APIs, Migration 8 → 25
- **Teil 2 – Jakarta EE 11 & Hibernate 7:** Java EE 8 → Jakarta EE 11, CDI statt EJB, REST/JSON/MicroProfile, Jakarta Persistence 3.2 & Jakarta Data, Hibernate 5 → 6 → 7, Security/Testing/Betrieb
- **Teil 3 – Spring Boot für Hibernate/EE-Devs:** mentales Modell, DI & Konfiguration (CDI → Spring), Spring MVC (JAX-RS → Spring), Spring Data JPA, Transaktionen & OSIV, Testen/Security/Produktion
- **Teil 4 – Praxis:** Bibliotheks-API mit abhakbaren Schritten
- Spickzettel (Java 8 → modern, EE 8 → Jakarta EE 11, Hibernate 5 → 7, Jakarta EE → Spring, JPA → Spring Data) und kuratierte Ressourcen

## Features

- Code-Vergleiche „früher vs. heute“, Stolperfallen, Mini-Quiz pro Session
- Fortschritt, Quizantworten und Notizen im `localStorage` (Export/Import als JSON)
- Suche, Dark/Light-Mode, Tastaturnavigation (← / →)

Syntax-Highlighting lädt highlight.js vom CDN.

## Struktur

| Datei | Inhalt |
| --- | --- |
| `index.html` | Grundgerüst |
| `styles.css` | Styles |
| `app.js` | Routing, Rendering, Fortschritt |
| `content-se.js` | Teil 1 – Java SE |
| `content-ee.js` | Teil 2 – Jakarta EE & Hibernate |
| `content-spring.js` | Teil 3 – Spring Boot |
| `content-extra.js` | Praxis, Spickzettel, Ressourcen |
