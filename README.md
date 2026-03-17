# ⚓ Kokk på havet

AI-drevet oppskriftsgenerator bygget med Next.js.

## Slik deployer du til Vercel

### Steg 1 — Last opp til GitHub
1. Gå til github.com og lag et nytt repository kalt `kokk-paa-havet`
2. Last opp alle filene i denne mappen

### Steg 2 — Koble til Vercel
1. Gå til vercel.com og logg inn
2. Klikk "Add New Project"
3. Velg ditt GitHub-repository
4. Klikk "Deploy"

### Steg 3 — Legg til API-nøkkel (VIKTIG!)
1. I Vercel-dashbordet: gå til Settings → Environment Variables
2. Legg til:
   - Name: `ANTHROPIC_API_KEY`
   - Value: (din API-nøkkel fra console.anthropic.com)
3. Klikk Save og redeploy

### Ferdig! 🎉
Appen din er live på f.eks. kokk-paa-havet.vercel.app
