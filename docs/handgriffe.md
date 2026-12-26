# Handgriffe (Ticket #3)

Schritte, die nur Tobias erledigen kann. Reihenfolge = empfohlene Abarbeitung.

## 1. Vercel (erledigt: Projekt verbunden)

Kontrolle unter Vercel → Project → Settings → Git:

- **Production Branch** = `main`
- **Preview Deployments** aktiv (jeder PR bekommt eine eigene URL)

## 2. Umami

Die Website ist angelegt. Jetzt die **Website-ID** in Vercel hinterlegen:

1. Umami → _Settings → Websites_ → bei deiner Website auf **Edit** → **Tracking code**. Dort steht
   `data-website-id="xxxxxxxx-xxxx-…"`. Nur diese UUID kopieren (keine Geheimnisse, sie ist im Seitenquelltext öffentlich).
2. Vercel → Project → _Settings → Environment Variables_ → neu anlegen:
   - Name: `NEXT_PUBLIC_UMAMI_WEBSITE_ID`
   - Value: die UUID
   - Environments: **Production** (Preview/Development leer lassen, damit Tests und PR-Vorschauen die Statistik nicht verfälschen)
3. Einmal **Redeploy** auslösen (Env-Variablen wirken nur auf neue Deployments).

Mehr braucht es nicht: Das Tracking-Script (Umami Cloud) ist eingebunden und wird mit dieser Variable aktiv. Bewerbungslinks und Events: siehe [README](../README.md#bewerbungslinks-und-analytics).
In Umami muss die Domain der Website (`tobias-roeske.dev`) eingetragen sein.

## 3. Foto

Datei in guter Auflösung (mind. ca. 1200 px Kantenlänge, WebP bevorzugt) ablegen unter:

```
public/images/profil.webp
```

Das Layout skaliert das Bild; das Original darf also gross sein.

## 4. CV-PDFs

Vorher **bereinigen** (siehe CONTEXT.md „Bewusst nicht auf der Seite“): keine Adresse, keine Telefonnummer, kein Geburtsdatum, keine Referenzpersonen, keine Zeugnisse/Noten.
Auch die PDF-Metadaten prüfen (Autor, Titel – beim Export aus Word/Pages gern mit echtem Namen/Pfad).

Ablegen unter genau diesen Namen:

```
public/cv/tobias-roeske-cv-de.pdf
public/cv/tobias-roeske-cv-en.pdf
```

Sie sind danach unter `/cv/tobias-roeske-cv-de.pdf` bzw. `/cv/tobias-roeske-cv-en.pdf` erreichbar.
Hinweis: Was in `public/` committet wird, ist öffentlich (auch in der Git-Historie) – nur die bereinigte Fassung committen.

Hochladen geht ohne lokales Setup direkt auf GitHub: Repo → Branch wechseln → _Add file → Upload files_ → Zielordner `public/cv/`, dann als PR gegen `main` (direkter Push auf `main` ist gesperrt).

## 5. Domain `tobias-roeske.dev`

1. Vercel → _Domains_ → `tobias-roeske.dev` kaufen.
2. Projekt → _Settings → Domains_ → `tobias-roeske.dev` hinzufügen, dazu `www.tobias-roeske.dev` als Weiterleitung darauf.
3. Unter _Deployments_ das letzte Production-Deployment neu deployen (**Redeploy**).
4. Umami → _Settings → Websites → Edit_ → Domain ändern.
5. Prüfen: `https://tobias-roeske.dev/de/skills?via=test` führt auf `/de?via=test#arbeit`.
