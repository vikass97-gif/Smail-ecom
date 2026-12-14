# Cocoonelle Store

Landing page Next.js pour les coffrets Cocoonelle.

## Développement

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Configuration WhatsApp

Copier `.env.example` vers `.env.local` et renseigner le numéro professionnel au format international, sans `+` ni espaces. Exemple de format : `2126XXXXXXXX`.

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=2126XXXXXXXX
```

La variable doit être ajoutée aux environnements Preview et Production du projet Vercel. Après sa modification, relancer le déploiement.

## Déploiement Vercel

Importer le dépôt GitHub dans Vercel. Vercel détecte Next.js et configure les commandes de build automatiquement. Chaque push sur `main` déclenche un déploiement de production ; les branches et pull requests créent des previews.

Avant la mise en production, remplacer les photos illustratives par les photos des produits et vérifier les prix, descriptions et conditions de livraison.
