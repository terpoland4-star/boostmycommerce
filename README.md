# Boost My Commerce

Site de **Boost My Commerce**, service de [HAM Global Words](https://hamadine-services.com) :
création, optimisation et suivi de fiches Google (Google Business Profile) pour les commerces du Niger.

En ligne : https://boostmycommerce.hamadine-services.com

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Offre, test « Votre fiche est-elle prête ? », méthode, tarifs en FCFA, FAQ, formulaire d'audit gratuit |
| `/guide-fiche-google` | Guide pratique (contenu de référencement naturel) |
| `/mentions-legales`, `/confidentialite` | Pages légales |
| `/404` | Page introuvable |

## Technique

- [Astro](https://astro.build) en sortie **100 % statique** : chaque page est du HTML prêt à lire pour Google,
  sans serveur Node.js en production. Le peu de JavaScript (menu, test, formulaire) est intégré à la page.
- Tailwind CSS v4, polices auto-hébergées (Bricolage Grotesque, Inter) : aucune ressource externe, aucun cookie.
- SEO : balises title/description/canonical par page, Open Graph et Twitter, données structurées JSON-LD
  (`ProfessionalService` avec les offres en XOF, `FAQPage`, `Article`, `BreadcrumbList`), `sitemap-index.xml`, `robots.txt`.
- Le **formulaire d'audit** envoie la demande au back-office HAM Global Words (`POST https://hamadine-services.com/api/boost-audit`) :
  elle apparaît dans `/admin/requests` avec une référence et une notification par email.
  En cas d'échec, le visiteur peut envoyer la même demande sur WhatsApp en un clic.

Les **tarifs**, la FAQ, les coordonnées et les activités se modifient dans `src/lib/site.ts`.

## Développement

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # vérification des types
npm run build    # site statique dans dist/
npm run og       # régénère public/og.png et les icônes (nécessite Playwright)
```

Pour tester le formulaire contre un back-office local :
`PUBLIC_AUDIT_ENDPOINT=http://localhost:3000/api/boost-audit npm run build`, et lancer le back-office avec
`BOOST_AUDIT_EXTRA_ORIGINS=http://localhost:4321`.

## Mise en ligne

Chaque fusion sur `main` construit le site sur GitHub et l'envoie sur le VPS (`.github/workflows/deploy.yml`).
Le serveur n'a besoin que de nginx.

### Une seule fois sur le VPS

```bash
sudo mkdir -p /var/www/boostmycommerce/site
sudo chown -R debian: /var/www/boostmycommerce
sudo cp deploy/nginx-boostmycommerce.conf /etc/nginx/sites-available/boostmycommerce
sudo ln -s /etc/nginx/sites-available/boostmycommerce /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d boostmycommerce.hamadine-services.com
```

### Secrets du dépôt (Settings › Secrets and variables › Actions)

Les mêmes valeurs que pour le dépôt `hamadine-services` :
`VPS_HOST`, `VPS_USER` (utilisateur propriétaire de `/var/www/boostmycommerce`), `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`,
et `VPS_PORT` si le port SSH n'est pas 22. Sans ces secrets, le workflow construit le site sans le mettre en ligne.
