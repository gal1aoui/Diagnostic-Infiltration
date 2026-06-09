-- =============================================================================
-- Seed data — Diagnostic Infiltration Switzerland (diag_dev)
-- Run: mysql -u root diag_dev < scripts/seed.sql
--
-- Admin user is NOT included — run `npm run db:seed-admin` separately.
-- Safe to re-run: uses INSERT IGNORE / ON DUPLICATE KEY where possible.
-- =============================================================================

SET NAMES utf8mb4;
SET foreign_key_checks = 0;

-- -----------------------------------------------------------------------------
-- site_settings
-- -----------------------------------------------------------------------------
INSERT INTO site_settings (site_key, business_name, phone, whatsapp, email, address, schema_latitude, schema_longitude)
VALUES (
  'default',
  'DiagInfiltration Sàrl',
  '+41 22 700 10 20',
  '+41 79 700 10 20',
  'contact@diaginfiltration.ch',
  'Route de Frontenex 62, 1207 Genève',
  '46.2044',
  '6.1432'
) ON DUPLICATE KEY UPDATE
  business_name    = VALUES(business_name),
  phone            = VALUES(phone),
  whatsapp         = VALUES(whatsapp),
  email            = VALUES(email),
  address          = VALUES(address),
  schema_latitude  = VALUES(schema_latitude),
  schema_longitude = VALUES(schema_longitude);

-- -----------------------------------------------------------------------------
-- services
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO services
  (locale, slug, title, summary, body_markdown, seo_title, seo_description, is_published, sort_order)
VALUES

('fr-CH', 'diagnostic-infiltration-eau',
 'Diagnostic d\'infiltration d\'eau',
 'Localisation précise des infiltrations d\'eau par méthodes non destructives. Rapport détaillé sous 48h.',
 '## Qu\'est-ce que le diagnostic d\'infiltration d\'eau ?\n\nUn diagnostic d\'infiltration identifie avec précision l\'origine et le trajet de l\'eau qui pénètre dans un bâtiment. Nous utilisons des technologies non destructives pour éviter toute dégradation supplémentaire.\n\n## Méthodes utilisées\n\n- Caméra thermique infrarouge\n- Humidimètre professionnel\n- Test au fluorescéine\n- Inspection endoscopique\n\n## Délais et rapport\n\nIntervention sous 24–48h. Rapport PDF complet remis dans les 2 jours ouvrables.',
 'Diagnostic infiltration eau Suisse | DiagInfiltration',
 'Localisation non destructive des infiltrations d\'eau. Intervention rapide en Suisse romande. Rapport sous 48h.',
 1, 0),

('fr-CH', 'expertise-humidite',
 'Expertise humidité',
 'Analyse complète de l\'humidité dans les murs, sols et plafonds. Identification des causes et recommandations de traitement.',
 '## Pourquoi une expertise humidité ?\n\nL\'humidité excessive dans un bâtiment engendre moisissures, dégradation des matériaux et risques pour la santé. Notre expertise en identifie les causes profondes.\n\n## Notre processus\n\n1. Relevé hygrométrique complet\n2. Cartographie des zones humides\n3. Prélèvements si moisissures suspectées\n4. Rapport avec préconisations chiffrées\n\n## Applications\n\n- Caves et sous-sols\n- Murs enterrés\n- Terrasses et balcons\n- Toitures-terrasses',
 'Expertise humidité bâtiment Suisse | DiagInfiltration',
 'Diagnostic humidité professionnel pour maisons et immeubles en Suisse romande. Causes, solutions et devis.',
 1, 1),

('fr-CH', 'thermographie-infrarouge',
 'Thermographie infrarouge',
 'Détection par caméra thermique des ponts thermiques, fuites d\'air et défauts d\'isolation. Résultats immédiats.',
 '## La thermographie, qu\'est-ce que c\'est ?\n\nLa caméra infrarouge mesure les différences de température en surface pour révéler les zones problématiques invisibles à l\'œil nu.\n\n## Ce que nous détectons\n\n- Ponts thermiques\n- Fuites d\'air et défauts d\'étanchéité\n- Infiltrations actives\n- Défauts d\'isolation\n- Courts-circuits dans les planchers chauffants\n\n## Conditions optimales\n\nLa thermographie est idéale en hiver (écart de température intérieur/extérieur ≥ 10°C).',
 'Thermographie infrarouge bâtiment Suisse | DiagInfiltration',
 'Détection par caméra thermique des infiltrations et ponts thermiques. Intervention rapide en Suisse romande.',
 1, 2),

('fr-CH', 'diagnostic-toiture',
 'Diagnostic toiture',
 'Inspection complète de votre toiture : étanchéité, état des matériaux, chéneaux et relevés. Drone disponible.',
 '## Diagnostic toiture complet\n\nNos experts inspectent l\'ensemble de votre couverture pour prévenir les sinistres coûteux.\n\n## Éléments inspectés\n\n- Tuiles, ardoises ou membrane d\'étanchéité\n- Faîtage et arêtiers\n- Chéneaux et descentes d\'eau\n- Relevés et solins\n- Fenêtres de toit et lucarnes\n- Souches de cheminée\n\n## Inspection par drone\n\nPour les toitures inaccessibles ou à forte pente, nous disposons d\'un drone équipé d\'une caméra haute résolution.',
 'Diagnostic toiture Suisse | DiagInfiltration',
 'Inspection professionnelle de toiture en Suisse romande. Détection des défauts d\'étanchéité avant sinistre.',
 1, 3),

('fr-CH', 'bilan-energetique',
 'Bilan énergétique',
 'Évaluation de la performance énergétique de votre bâtiment. Certification CECB et recommandations de rénovation.',
 '## Bilan énergétique et CECB\n\nLe Certificat Énergétique Cantonal des Bâtiments (CECB) est obligatoire lors de la vente dans de nombreux cantons suisses.\n\n## Ce que comprend le bilan\n\n- Relevé des surfaces et volumes chauffés\n- Analyse de l\'enveloppe thermique\n- Évaluation des installations techniques\n- Calcul de la consommation d\'énergie\n- Recommandations de rénovation chiffrées\n- Délivrance du certificat CECB',
 'Bilan énergétique CECB Suisse | DiagInfiltration',
 'Certification énergétique CECB et bilan thermique pour bâtiments en Suisse romande. Devis gratuit.',
 1, 4),

('fr-CH', 'expertise-avant-achat',
 'Expertise avant achat immobilier',
 'Accompagnement lors de l\'achat d\'un bien : état général, humidité, toiture, installations. Rapport complet avant signature.',
 '## Sécurisez votre achat immobilier\n\nAvant de signer un acte de vente, faites inspecter le bien par un expert indépendant. Notre rapport identifie les défauts cachés et chiffre les travaux à prévoir.\n\n## Éléments contrôlés\n\n- Structure et gros œuvre\n- Toiture et étanchéité\n- Humidité et infiltrations\n- Installations électriques (visuel)\n- Plomberie et sanitaires\n- Isolation thermique\n\n## Délai\n\nVisite dans les 48h, rapport sous 3 jours ouvrables.',
 'Expertise avant achat immobilier Suisse | DiagInfiltration',
 'Inspection indépendante avant achat immobilier en Suisse romande. Rapport complet et chiffré sous 3 jours.',
 1, 5);

-- -----------------------------------------------------------------------------
-- areas
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO areas
  (locale, slug, name, canton, summary, body_markdown, seo_title, seo_description, is_published)
VALUES

('fr-CH', 'geneve', 'Genève', 'GE',
 'Interventions rapides dans tout le canton de Genève et la couronne franco-genevoise.',
 '## Diagnostic bâtiment à Genève\n\nDiagInfiltration intervient dans tout le canton de Genève, de la Ville de Genève aux communes de Carouge, Lancy, Meyrin, Vernier et Thônex.\n\n## Contexte local\n\nLe patrimoine genevois est dense et mixte : immeubles du XIXe siècle, villas des années 1960–1980, constructions récentes. Les nappes phréatiques élevées rendent les caves particulièrement exposées.\n\n## Délai d\'intervention\n\nIntervention sous 24h pour les urgences dans le canton de Genève.',
 'Diagnostic infiltration Genève | DiagInfiltration',
 'Expert en diagnostic d\'infiltration et humidité à Genève. Intervention rapide, rapport sous 48h.',
 1),

('fr-CH', 'lausanne', 'Lausanne', 'VD',
 'Expert en diagnostic bâtiment à Lausanne et dans le canton de Vaud.',
 '## Diagnostic bâtiment à Lausanne\n\nNous couvrons Lausanne et toute la région vaudoise : Nyon, Morges, Renens, Prilly, Pully, ainsi que le nord vaudois et la Broye.\n\n## Spécificités vaudoises\n\nLe Jorat et les zones de coteaux présentent une topographie exigeante. Les sous-sols en terrasses sont particulièrement exposés aux infiltrations latérales.',
 'Diagnostic infiltration Lausanne | DiagInfiltration',
 'Diagnostic humidité et infiltration à Lausanne et dans le canton de Vaud. Expert certifié.',
 1),

('fr-CH', 'neuchatel', 'Neuchâtel', 'NE',
 'Interventions dans le canton de Neuchâtel, du Littoral aux Vallées.',
 '## Diagnostic bâtiment à Neuchâtel\n\nNous couvrons l\'ensemble du canton de Neuchâtel : Neuchâtel ville, La Chaux-de-Fonds, Le Locle, Val-de-Travers et le Littoral.\n\n## Particularités régionales\n\nLes constructions du Jura neuchâtelois sont soumises à des conditions climatiques rudes (altitude, gel/dégel). Les caves et soubassements y sont souvent mal drainés.',
 'Diagnostic infiltration Neuchâtel | DiagInfiltration',
 'Expert diagnostic humidité et infiltration à Neuchâtel. Intervention dans tout le canton.',
 1),

('fr-CH', 'fribourg', 'Fribourg', 'FR',
 'Couverture du canton de Fribourg, service bilingue français-allemand.',
 '## Diagnostic bâtiment à Fribourg\n\nNotre équipe intervient dans tout le canton de Fribourg, de la ville de Fribourg à la Gruyère, au Lac et à la Glâne. Service disponible en français et en allemand.',
 'Diagnostic infiltration Fribourg | DiagInfiltration',
 'Diagnostic humidité et infiltration à Fribourg. Service bilingue, intervention rapide dans tout le canton.',
 1),

('fr-CH', 'berne', 'Berne', 'BE',
 'Interventions dans le canton de Berne francophone : Bienne, Moutier, Jura bernois.',
 '## Diagnostic bâtiment dans le canton de Berne\n\nNous intervenons dans la partie francophone du canton de Berne : Bienne, Moutier, Saint-Imier, Tavannes et le Jura bernois. Interventions possibles à Berne-ville sur demande.',
 'Diagnostic infiltration Bienne Jura bernois | DiagInfiltration',
 'Expert en diagnostic d\'infiltration et humidité à Bienne et dans le Jura bernois.',
 1),

('fr-CH', 'valais', 'Valais', 'VS',
 'Expert en diagnostic bâtiment en Valais, de Monthey à Brigue.',
 '## Diagnostic bâtiment en Valais\n\nDiagInfiltration couvre le Valais romand : Sion, Martigny, Monthey, Sierre. Les constructions valaisannes sont exposées à l\'humidité de fonte des neiges et aux pluies méditerranéennes.',
 'Diagnostic infiltration Valais | DiagInfiltration',
 'Diagnostic humidité et infiltration en Valais. Expert certifié, intervention à Sion, Martigny, Monthey.',
 1);

-- -----------------------------------------------------------------------------
-- blog_categories
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO blog_categories (locale, slug, name) VALUES
('fr-CH', 'conseils-pratiques',        'Conseils pratiques'),
('fr-CH', 'actualites-reglementaires', 'Actualités réglementaires'),
('fr-CH', 'etudes-de-cas',             'Études de cas'),
('fr-CH', 'guides-techniques',         'Guides techniques');

-- -----------------------------------------------------------------------------
-- blog_posts
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO blog_posts
  (locale, category_id, slug, title, excerpt, body_markdown, seo_title, seo_description, published_at, is_published)
VALUES

('fr-CH',
 (SELECT id FROM blog_categories WHERE slug = 'conseils-pratiques'        AND locale = 'fr-CH'),
 'comment-detecter-infiltration-eau-maison',
 'Comment détecter une infiltration d\'eau dans votre maison',
 'Taches d\'humidité, odeurs de moisissures, efflorescence : voici les signes qui ne trompent pas et les premiers gestes à adopter.',
 '## Les signes d\'une infiltration\n\nUne infiltration d\'eau ne se manifeste pas toujours de manière spectaculaire. Voici les indices à surveiller :\n\n- **Taches sombres** sur les murs ou plafonds\n- **Odeur de cave** ou de moisissures\n- **Efflorescence** (dépôts blancs de sel) sur la maçonnerie\n- **Peinture qui cloque** ou papier peint qui se décolle\n\n## Que faire en premier ?\n\n1. Identifier si l\'humidité est croissante (venant du sol) ou descendante (venant du toit)\n2. Vérifier les joints de fenêtres et portes extérieures\n3. Contrôler les gouttières et descentes d\'eau pluviale\n4. Faire appel à un expert pour une localisation précise\n\n## Quand appeler un professionnel ?\n\nDès que les traces d\'humidité dépassent 0,5 m², un diagnostic professionnel est recommandé.',
 'Détecter une infiltration d\'eau | Guide pratique',
 'Signes d\'infiltration d\'eau dans une maison : taches, moisissures, efflorescence. Guide et conseils d\'expert.',
 '2026-01-15', 1),

('fr-CH',
 (SELECT id FROM blog_categories WHERE slug = 'guides-techniques'         AND locale = 'fr-CH'),
 'thermographie-infrarouge-bilan-energetique',
 'Thermographie infrarouge : comment fonctionne ce diagnostic ?',
 'La caméra thermique révèle ce que l\'œil ne voit pas. Découvrez comment fonctionne la thermographie appliquée au bâtiment.',
 '## Principe physique\n\nTout corps émet un rayonnement infrarouge proportionnel à sa température. La caméra thermique capte ce rayonnement et le convertit en image colorée.\n\n## Applications dans le bâtiment\n\n### Détection des infiltrations\nL\'eau froide crée une zone plus froide détectable par thermographie.\n\n### Ponts thermiques\nLes zones mal isolées perdent plus de chaleur et apparaissent plus froides sur les façades.\n\n### Planchers chauffants\nLa thermographie permet de vérifier l\'uniformité de la distribution de chaleur.\n\n## Conditions de mesure\n\nPour un résultat fiable, l\'écart de température intérieur/extérieur doit être d\'au moins 10°C.',
 'Thermographie infrarouge bâtiment : fonctionnement',
 'Comment fonctionne la thermographie infrarouge pour le diagnostic bâtiment ? Ponts thermiques, infiltrations.',
 '2026-02-03', 1),

('fr-CH',
 (SELECT id FROM blog_categories WHERE slug = 'actualites-reglementaires' AND locale = 'fr-CH'),
 'cecb-obligation-vente-immeuble-suisse',
 'CECB : ce qui change pour la vente d\'un bien immobilier en Suisse',
 'Le Certificat Énergétique Cantonal des Bâtiments devient obligatoire dans de plus en plus de cantons. Ce que vous devez savoir avant de vendre.',
 '## Qu\'est-ce que le CECB ?\n\nLe CECB évalue la consommation d\'énergie d\'un bâtiment sur une échelle de A (très performant) à G (énergivore).\n\n## Obligation par canton (2026)\n\n| Canton | Statut |\n|--------|--------|\n| GE | Obligatoire à la vente depuis 2020 |\n| VD | Recommandé, obligation en cours |\n| NE | Obligatoire à la vente depuis 2024 |\n| FR | En consultation |\n| BE | Recommandé |\n| VS | Projet de loi déposé |\n\n## Impact sur la valeur du bien\n\nLes biens avec une note CECB A ou B se vendent en moyenne 8 % plus cher que les biens notés E ou F.',
 'CECB obligation vente immobilier Suisse 2026',
 'Le CECB devient obligatoire pour la vente dans plusieurs cantons suisses. Calendrier et implications.',
 '2026-03-10', 1),

('fr-CH',
 (SELECT id FROM blog_categories WHERE slug = 'etudes-de-cas'             AND locale = 'fr-CH'),
 'cave-inondee-geneve-diagnostic-solution',
 'Étude de cas : cave inondée à Genève — diagnostic et solution',
 'Une villa à Carouge présentait des remontées d\'eau dans sa cave chaque printemps. Retour sur notre diagnostic et les travaux préconisés.',
 '## Contexte\n\nUne villa individuelle des années 1970 à Carouge (GE) présente chaque printemps des remontées d\'eau dans la cave, avec jusqu\'à 15 cm d\'eau lors des épisodes de dégel.\n\n## Diagnostic réalisé\n\n**Méthodes utilisées :**\n- Humidimétrie des murs (4 faces)\n- Thermographie infrarouge\n- Test au fluorescéine dans le regard pluvial\n\n**Conclusions :**\nLa cave est construite sans drainage périphérique. La nappe phréatique remonte saisonnièrement à 40 cm sous le niveau du dallage. La membrane d\'étanchéité extérieure est dégradée sur la face nord.\n\n## Solution préconisée\n\n1. Drainage périphérique avec géotextile\n2. Application d\'une membrane d\'étanchéité par injection\n3. Cuvelage intérieur en mortier cristallisant\n\n**Coût estimé :** CHF 18 000–24 000\n**Résultat :** Cave sèche depuis 2 saisons.',
 'Étude de cas : cave inondée Carouge Genève',
 'Diagnostic et traitement d\'une cave inondée à Carouge (GE). Nappe phréatique, étanchéité, drainage.',
 '2026-04-22', 1),

('fr-CH',
 (SELECT id FROM blog_categories WHERE slug = 'conseils-pratiques'        AND locale = 'fr-CH'),
 'entretenir-toiture-tuiles-suisse',
 '5 gestes pour entretenir sa toiture en tuiles et éviter les infiltrations',
 'Une inspection régulière de la toiture permet d\'éviter 80 % des infiltrations. Voici les points à contrôler chaque année.',
 '## Pourquoi entretenir sa toiture régulièrement ?\n\nUne tuile cassée ou un joint de solins décollé peuvent, en quelques mois, causer des infiltrations coûteuses.\n\n## Les 5 gestes essentiels\n\n### 1. Inspecter les tuiles après chaque hiver\nLe gel/dégel fragilise les tuiles poreuses. Remplacez toute tuile fissurée immédiatement.\n\n### 2. Nettoyer les chéneaux à l\'automne\nLes feuilles mortes obstruent les gouttières, provoquant des débordements.\n\n### 3. Vérifier les solins et relevés\nLes jonctions entre toiture et murs (cheminées, lucarnes) sont les points faibles numéro un.\n\n### 4. Contrôler les fenêtres de toit\nLes joints des fenêtres Velux vieillissent en 10–15 ans.\n\n### 5. Faire inspecter par drone tous les 5 ans\nUne inspection par drone détecte les défauts invisibles depuis le sol.',
 '5 gestes pour entretenir sa toiture | DiagInfiltration',
 'Entretien toiture en tuiles : 5 gestes clés pour prévenir les infiltrations. Conseils d\'experts en Suisse.',
 '2026-05-08', 1);

-- -----------------------------------------------------------------------------
-- faq_items — global (no FK)
-- -----------------------------------------------------------------------------
INSERT INTO faq_items
  (service_id, service_area_page_id, page_id, blog_post_id, question, answer, sort_order, is_published)
VALUES
(NULL, NULL, NULL, NULL,
 'Quel est le délai d\'intervention pour un diagnostic ?',
 'Nous intervenons généralement sous 24 à 48 heures en Suisse romande. Pour les urgences (infiltration active, sinistre en cours), nous proposons une intervention le jour même sous réserve de disponibilité.',
 0, 1),

(NULL, NULL, NULL, NULL,
 'Le diagnostic est-il remboursé par l\'assurance ?',
 'Cela dépend de votre police d\'assurance bâtiment. Si l\'infiltration résulte d\'un sinistre couvert, certains assureurs remboursent tout ou partie du diagnostic. Nous vous fournissons une facture détaillée à soumettre.',
 1, 1),

(NULL, NULL, NULL, NULL,
 'Faut-il être présent lors de l\'inspection ?',
 'La présence du propriétaire ou d\'un représentant est requise pour accéder au bâtiment. Il est recommandé d\'être disponible pendant l\'inspection pour indiquer les zones problématiques connues.',
 2, 1),

(NULL, NULL, NULL, NULL,
 'Combien de temps dure un diagnostic d\'infiltration ?',
 'Une inspection standard dure entre 1h30 et 3h selon la taille du bâtiment. Pour une villa individuelle, comptez 2h en moyenne. Le rapport écrit est remis dans les 2 jours ouvrables suivant l\'intervention.',
 3, 1),

(NULL, NULL, NULL, NULL,
 'Intervenez-vous sur des bâtiments en copropriété (PPE) ?',
 'Oui, nous intervenons régulièrement pour des PPE, pour des appartements individuels comme pour les parties communes. Dans ce cas, nous recommandons la présence du gérant ou administrateur.',
 4, 1),

(NULL, NULL, NULL, NULL,
 'Travaillez-vous avec les assurances et les experts judiciaires ?',
 'Oui. Nos rapports sont rédigés selon les standards acceptés par les assurances et les tribunaux. Nous pouvons intervenir comme expert mandaté par une assurance ou comme expert amiable dans un litige.',
 5, 1),

(NULL, NULL, NULL, NULL,
 'Quelles sont vos certifications professionnelles ?',
 'Nos experts sont certifiés Level II en thermographie infrarouge (ISO 18436-7), membres de la SIA (Société des Ingénieurs et Architectes) et titulaires du brevet fédéral de diagnostiqueur bâtiment.',
 6, 1),

(NULL, NULL, NULL, NULL,
 'Proposez-vous des devis gratuits ?',
 'Oui, le devis est gratuit et sans engagement. Contactez-nous par téléphone ou via le formulaire de contact avec une description de votre problème et, si possible, quelques photos. Nous vous rappelons sous 2h en jours ouvrables.',
 7, 1);

-- -----------------------------------------------------------------------------
-- faq_items — attached to services
-- -----------------------------------------------------------------------------
INSERT INTO faq_items
  (service_id, service_area_page_id, page_id, blog_post_id, question, answer, sort_order, is_published)
SELECT s.id, NULL, NULL, NULL,
 'Quelle est la différence entre une infiltration et une remontée capillaire ?',
 'Une infiltration vient de l\'extérieur (eau de pluie, nappe) et pénètre par gravité ou pression. Une remontée capillaire est ascendante : l\'eau du sol monte dans les matériaux poreux par capillarité. Les deux peuvent coexister et nécessitent des traitements différents.',
 0, 1
FROM services s WHERE s.slug = 'diagnostic-infiltration-eau' AND s.locale = 'fr-CH';

INSERT INTO faq_items
  (service_id, service_area_page_id, page_id, blog_post_id, question, answer, sort_order, is_published)
SELECT s.id, NULL, NULL, NULL,
 'La détection est-elle vraiment non destructive ?',
 'Oui. Nous privilégions les méthodes non destructives : thermographie infrarouge, humidimètre à surface, fluorescéine. Dans des cas très complexes, nous pouvons proposer de petits sondages (trous de 6 mm) après accord du propriétaire.',
 1, 1
FROM services s WHERE s.slug = 'diagnostic-infiltration-eau' AND s.locale = 'fr-CH';

INSERT INTO faq_items
  (service_id, service_area_page_id, page_id, blog_post_id, question, answer, sort_order, is_published)
SELECT s.id, NULL, NULL, NULL,
 'À quelle saison faut-il réaliser une thermographie ?',
 'La thermographie est optimale en période froide, idéalement de novembre à mars, avec un écart de température intérieur/extérieur d\'au moins 10°C. En été, la détection est limitée aux infiltrations actives et aux planchers chauffants.',
 0, 1
FROM services s WHERE s.slug = 'thermographie-infrarouge' AND s.locale = 'fr-CH';

INSERT INTO faq_items
  (service_id, service_area_page_id, page_id, blog_post_id, question, answer, sort_order, is_published)
SELECT s.id, NULL, NULL, NULL,
 'Le CECB est-il obligatoire pour louer un bien ?',
 'En Suisse romande, le CECB n\'est obligatoire à la mise en location que dans certains cantons. Il est en revanche exigé à la vente dans les cantons de GE et NE. Nous vous informons de la réglementation applicable à votre bien lors du devis.',
 0, 1
FROM services s WHERE s.slug = 'bilan-energetique' AND s.locale = 'fr-CH';

-- -----------------------------------------------------------------------------
-- testimonials
-- -----------------------------------------------------------------------------
INSERT INTO testimonials
  (service_id, service_area_page_id, client_name, locality, rating, quote, is_published, sort_order)
VALUES

((SELECT id FROM services WHERE slug = 'diagnostic-infiltration-eau' AND locale = 'fr-CH'), NULL,
 'Marc-André Favre', 'Carouge (GE)', 5,
 'Intervention le lendemain de mon appel. L\'expert a localisé en 20 minutes l\'origine d\'une infiltration que deux artisans n\'avaient pas trouvée en trois ans. Rapport clair et précis. Je recommande vivement.',
 1, 0),

((SELECT id FROM services WHERE slug = 'expertise-avant-achat' AND locale = 'fr-CH'), NULL,
 'Sophie Pellegrini', 'Lausanne (VD)', 5,
 'Rapport complet remis en 48h avant la signature chez le notaire. L\'expert a détecté des traces d\'humidité dans la cave qui nous ont permis de renégocier le prix. Un investissement largement rentabilisé.',
 1, 1),

(NULL, NULL,
 'François Dubois', 'Neuchâtel (NE)', 4,
 'Très professionnel. La thermographie a révélé des ponts thermiques importants que nous n\'avions pas suspectés. Le rapport avec les recommandations de travaux est très bien documenté.',
 1, 2),

((SELECT id FROM services WHERE slug = 'diagnostic-toiture' AND locale = 'fr-CH'), NULL,
 'Isabelle Roth', 'Sion (VS)', 5,
 'Diagnostic complet de notre toiture à l\'aide d\'un drone. Rapport photo très détaillé qui a permis à notre couvreur d\'intervenir avec précision. Excellent rapport qualité/prix.',
 1, 3),

((SELECT id FROM services WHERE slug = 'expertise-humidite' AND locale = 'fr-CH'), NULL,
 'Jean-Pierre Magnin', 'Fribourg (FR)', 4,
 'Notre villa de 1965 avait des problèmes d\'humidité dans deux chambres. Le diagnostic a identifié une membrane d\'étanchéité défaillante en façade nord. Les travaux préconisés ont résolu le problème définitivement.',
 1, 4),

(NULL, NULL,
 'Christine Mayer', 'Bienne (BE)', 5,
 'J\'ai fait appel à DiagInfiltration dans le cadre d\'un litige avec mon assurance bâtiment. Le rapport d\'expertise a été décisif et j\'ai obtenu gain de cause. Merci pour le professionnalisme et la disponibilité.',
 1, 5),

((SELECT id FROM services WHERE slug = 'bilan-energetique' AND locale = 'fr-CH'), NULL,
 'Alain Zimmermann', 'Morges (VD)', 5,
 'CECB obtenu rapidement pour la mise en vente de notre maison. L\'expert a également fourni des recommandations de rénovation très utiles pour valoriser le bien auprès des acheteurs.',
 1, 6),

(NULL, NULL,
 'Nathalie Bonvin', 'Monthey (VS)', 5,
 'Réactivité exemplaire : appel le lundi matin, intervention le mardi après-midi, rapport le jeudi. L\'infiltration dans notre garage était due à un joint de dilatation fissuré. Merci !',
 1, 7);

-- -----------------------------------------------------------------------------
-- leads — 20 rows, mix of statuses and dates
-- -----------------------------------------------------------------------------
INSERT INTO leads
  (full_name, email, phone, service_slug, area_slug, message, preferred_contact_method, status, source_page, created_at, updated_at)
VALUES

('Thomas Burnier', 'thomas.burnier@gmail.com', '+41 79 234 56 78',
 'diagnostic-infiltration-eau', 'geneve',
 'Tache d\'humidité récurrente chaque hiver sur le mur de ma chambre (3e étage), environ 40x30 cm. Possible de faire une expertise ?',
 'phone', 'new', '/services/diagnostic-infiltration-eau',
 DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),

('Céline Maret', 'celine.maret@bluewin.ch', '+41 21 345 67 89',
 'expertise-avant-achat', 'lausanne',
 'Nous souhaitons acheter un appartement de 4,5 pièces à Lausanne-Ouchy. Acte signé dans 3 semaines. Pouvez-vous intervenir rapidement ?',
 'phone', 'contacted', '/services/expertise-avant-achat',
 DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 4 DAY)),

('Pierre-Yves Nicolet', 'py.nicolet@gmail.com', '+41 32 456 78 90',
 'thermographie-infrarouge', 'neuchatel',
 'Nos factures de chauffage ont augmenté de 30 % depuis notre déménagement il y a 2 ans. Je suspecte un problème d\'isolation. Pouvez-vous faire une thermographie ?',
 'email', 'new', '/services/thermographie-infrarouge',
 DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),

('Marie-Claire Favre', 'mc.favre@sunrise.ch', '+41 22 567 89 01',
 'diagnostic-infiltration-eau', 'geneve',
 'Cave inondée à chaque fonte des neiges depuis 3 ans. Environ 5 cm d\'eau. Cherche une solution définitive.',
 'phone', 'in_progress', '/services/diagnostic-infiltration-eau',
 DATE_SUB(NOW(), INTERVAL 12 DAY), DATE_SUB(NOW(), INTERVAL 8 DAY)),

('André Perroud', 'a.perroud@hotmail.com', '+41 26 678 90 12',
 'expertise-humidite', 'fribourg',
 'Moisissures récurrentes dans la salle de bains et une chambre. Traitement réalisé deux fois sans résultat durable. Besoin d\'un diagnostic sérieux.',
 'phone', 'closed', '/services/expertise-humidite',
 DATE_SUB(NOW(), INTERVAL 30 DAY), DATE_SUB(NOW(), INTERVAL 25 DAY)),

('Laurence Pittet', 'laurence.pittet@gmail.com', '+41 79 789 01 23',
 'diagnostic-toiture', 'lausanne',
 'Suite à la tempête de la semaine dernière, une tuile semble s\'être déplacée. Légère tache au plafond du grenier.',
 'phone', 'closed', '/services/diagnostic-toiture',
 DATE_SUB(NOW(), INTERVAL 45 DAY), DATE_SUB(NOW(), INTERVAL 43 DAY)),

('Stéphane Morand', 's.morand@bluewin.ch', '+41 27 890 12 34',
 'bilan-energetique', 'valais',
 'Vente prévue en août. Besoin du CECB. Maison de 1978, isolation partielle refaite en 2005.',
 'email', 'new', '/services/bilan-energetique',
 DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),

('Karine Lüthi', 'karine.luthi@gmail.com', '+41 31 901 23 45',
 'diagnostic-infiltration-eau', 'berne',
 'Infiltration visible sous la baie vitrée du salon depuis 2 hivers. Joint extérieur refait une fois sans succès.',
 'phone', 'contacted', '/services/diagnostic-infiltration-eau',
 DATE_SUB(NOW(), INTERVAL 7 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY)),

('Roberto Ferreira', 'r.ferreira@yahoo.fr', '+41 22 012 34 56',
 'expertise-avant-achat', 'geneve',
 'Villa des années 60 à Plan-les-Ouates. Vendeur dit pas de problème humidité mais je veux une confirmation indépendante avant compromis.',
 'phone', 'in_progress', '/services/expertise-avant-achat',
 DATE_SUB(NOW(), INTERVAL 18 DAY), DATE_SUB(NOW(), INTERVAL 14 DAY)),

('Claudine Rossier', 'c.rossier@gmail.com', '+41 24 123 45 67',
 'thermographie-infrarouge', 'lausanne',
 'Plancher chauffant récemment installé, une zone semble ne pas chauffer uniformément. Pouvez-vous vérifier ?',
 'email', 'closed', '/services/thermographie-infrarouge',
 DATE_SUB(NOW(), INTERVAL 60 DAY), DATE_SUB(NOW(), INTERVAL 55 DAY)),

('Nicolas Kohler', 'n.kohler@gmail.com', '+41 32 234 56 78',
 'diagnostic-toiture', 'neuchatel',
 'Toiture ardoise début XXe siècle. Avant d\'investir dans une réfection complète, je veux connaître son état réel.',
 'phone', 'new', '/services/diagnostic-toiture',
 DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),

('Valérie Schneider', 'v.schneider@sunrise.ch', '+41 22 345 67 89',
 'expertise-humidite', 'geneve',
 'Appartement au RDC, murs périphériques avec remontées. Propriétaire (PPE) nie le problème. Besoin d\'un rapport d\'expert indépendant.',
 'email', 'contacted', '/services/expertise-humidite',
 DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 9 DAY)),

('Bertrand Tissot', 'b.tissot@gmail.com', '+41 26 456 78 90',
 NULL, 'fribourg',
 'Devis pour un diagnostic global de ma maison de maître 1900 avant travaux de rénovation. Environ 400 m² habitables.',
 'phone', 'new', '/contact',
 DATE_SUB(NOW(), INTERVAL 4 DAY), DATE_SUB(NOW(), INTERVAL 4 DAY)),

('Sandra Meier', 'sandra.m.2024@gmail.com', '+41 79 567 89 01',
 'bilan-energetique', 'berne',
 'CECB obligatoire pour vente, notaire demande document. Maison 6 pièces à Moutier, construction 1985.',
 'phone', 'closed', '/services/bilan-energetique',
 DATE_SUB(NOW(), INTERVAL 75 DAY), DATE_SUB(NOW(), INTERVAL 70 DAY)),

('Dominique Aubert', 'd.aubert@bluewin.ch', '+41 21 678 90 12',
 'diagnostic-infiltration-eau', 'lausanne',
 'Terrasse du 1er étage fuit dans le garage en dessous lors de fortes pluies. Revêtement refait il y a 5 ans.',
 'phone', 'in_progress', '/services/diagnostic-infiltration-eau',
 DATE_SUB(NOW(), INTERVAL 22 DAY), DATE_SUB(NOW(), INTERVAL 19 DAY)),

('Promo-Villas 2000 SA', 'contact@promovillas2000.ch', '+41 22 789 01 23',
 NULL, NULL,
 'Développement de 12 villas sur la commune de Bernex. Souhaitons établir un contrat-cadre pour diagnostics et CECB sur l\'ensemble de la promotion.',
 'email', 'contacted', '/contact',
 DATE_SUB(NOW(), INTERVAL 14 DAY), DATE_SUB(NOW(), INTERVAL 12 DAY)),

('Achille Fontana', 'achille.fontana@gmail.com', '+41 27 890 12 34',
 'expertise-humidite', 'valais',
 'Chalet construit en 2010 à Verbier. Moisissures apparues en hiver dernier dans le vide sanitaire. Problème récent.',
 'phone', 'new', '/services/expertise-humidite',
 NOW(), NOW()),

('Morgane Blanc', 'morgane.blanc33@hotmail.com', '+41 22 901 23 45',
 NULL, NULL,
 'Besoin d\'un diagnostic d\'infiltration',
 'phone', 'spam', '/contact',
 DATE_SUB(NOW(), INTERVAL 20 DAY), DATE_SUB(NOW(), INTERVAL 20 DAY)),

('Thierry Vuillaume', 't.vuillaume@gmail.com', '+41 32 012 34 56',
 'expertise-avant-achat', 'neuchatel',
 'Maison de ville avec cave voûtée, construction 1890. Traces blanches sur la maçonnerie lors de la visite. Vendeur dit pas de problème.',
 'phone', 'closed', '/services/expertise-avant-achat',
 DATE_SUB(NOW(), INTERVAL 50 DAY), DATE_SUB(NOW(), INTERVAL 46 DAY)),

('Camille Reymond', 'c.reymond@gmail.com', '+41 21 123 45 67',
 'thermographie-infrarouge', 'lausanne',
 'Logement en cours de vente, acheteur demande thermographie pour négocier. Besoin rapport officiel.',
 'email', 'new', '/services/thermographie-infrarouge',
 DATE_SUB(NOW(), INTERVAL 6 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY));

-- -----------------------------------------------------------------------------
-- lead_events
-- -----------------------------------------------------------------------------
INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'status_changed',
  'Premier contact téléphonique. Visite planifiée pour le surlendemain.',
  DATE_SUB(NOW(), INTERVAL 4 DAY)
FROM leads WHERE email = 'celine.maret@bluewin.ch';

INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'status_changed',
  'Intervention réalisée. Rapport envoyé par email. Client satisfait, travaux négociés avec le vendeur.',
  DATE_SUB(NOW(), INTERVAL 3 DAY)
FROM leads WHERE email = 'celine.maret@bluewin.ch';

INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'status_changed',
  'Diagnostic réalisé. Cave saturée par nappe phréatique. Devis travaux envoyé (CHF 18 000–24 000).',
  DATE_SUB(NOW(), INTERVAL 9 DAY)
FROM leads WHERE email = 'mc.favre@sunrise.ch';

INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'status_changed',
  'Travaux en cours chez entrepreneur partenaire. Suivi prévu dans 4 semaines.',
  DATE_SUB(NOW(), INTERVAL 8 DAY)
FROM leads WHERE email = 'mc.favre@sunrise.ch';

INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'note',
  'Marqué comme spam — numéro de téléphone invalide, message trop générique.',
  DATE_SUB(NOW(), INTERVAL 20 DAY)
FROM leads WHERE email = 'morgane.blanc33@hotmail.com';

INSERT INTO lead_events (lead_id, event_type, notes, created_at)
SELECT id, 'status_changed',
  'Visite réalisée à Plan-les-Ouates. Rapport complet remis. Humidité détectée en cave, négociation en cours.',
  DATE_SUB(NOW(), INTERVAL 13 DAY)
FROM leads WHERE email = 'r.ferreira@yahoo.fr';

-- -----------------------------------------------------------------------------
-- redirects
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO redirects (from_path, to_path, status_code, is_active) VALUES
('/expertise',           '/services/expertise-avant-achat',    301, 1),
('/thermographie',       '/services/thermographie-infrarouge', 301, 1),
('/contact-urgence',     '/contact',                           302, 1);

-- -----------------------------------------------------------------------------
-- brief alignment: strict premium diagnostic positioning
-- -----------------------------------------------------------------------------

UPDATE site_settings
SET
  business_name = 'Diagnostic Infiltration',
  phone = COALESCE(phone, '+41 22 000 00 00'),
  whatsapp = COALESCE(whatsapp, '+41 22 000 00 00'),
  email = COALESCE(email, 'contact@diagnostic-infiltration.ch'),
  address = COALESCE(address, 'Genève, Suisse'),
  schema_latitude = COALESCE(schema_latitude, '46.2044'),
  schema_longitude = COALESCE(schema_longitude, '6.1432')
WHERE site_key = 'default';

UPDATE services
SET is_published = 0
WHERE slug NOT IN (
  'diagnostic-infiltration',
  'recherche-fuite',
  'analyse-devis-etancheite',
  'expertise-avant-travaux',
  'accompagnement-travaux'
);

INSERT INTO services
  (locale, slug, title, summary, body_markdown, seo_title, seo_description, is_published, sort_order)
VALUES
('fr-CH', 'diagnostic-infiltration',
 'Diagnostic infiltration',
 'Inspection sur site pour comprendre l''origine réelle d''une infiltration avant tout engagement de travaux.',
 '## Une inspection indépendante avant travaux\n\nNous analysons les symptômes, le contexte du bâtiment et les devis déjà reçus afin de distinguer l''urgence, les causes probables et les travaux réellement nécessaires.\n\n## Ce que vous recevez\n\n- Inspection des zones touchées\n- Lecture critique des symptômes d''humidité\n- Hypothèses de causes classées par probabilité\n- Priorités d''action avant dépenses importantes\n- Synthèse claire pour propriétaire, PPE ou régie',
 'Diagnostic infiltration Genève Nyon Lausanne',
 'Avis indépendant avant travaux pour infiltration d''eau à Genève, Nyon et Lausanne.',
 1, 0),
('fr-CH', 'recherche-fuite',
 'Recherche de fuite',
 'Identification des causes probables d''une fuite ou d''une entrée d''eau sans démarrer directement un chantier lourd.',
 '## Identifier la cause probable\n\nLa recherche de fuite sert à éviter les décisions trop rapides : ouvrir une terrasse, refaire une toiture ou remplacer un drainage sans preuve suffisante.\n\n## Points analysés\n\n- Traces visibles et zones actives\n- Terrasse, balcon, toiture, façade ou sous-sol\n- Conditions d''apparition de l''eau\n- Historique des interventions précédentes\n- Recommandations pour investigations complémentaires',
 'Recherche de fuite Genève Lausanne',
 'Recherche de fuite et avis indépendant avant travaux à Genève, Nyon et Lausanne.',
 1, 1),
('fr-CH', 'analyse-devis-etancheite',
 'Analyse de devis étanchéité',
 'Étude critique de devis très différents pour comprendre ce qui est justifié, excessif ou incomplet.',
 '## Comprendre les écarts de devis\n\nUn même problème peut générer un devis à CHF 18''000, CHF 42''000 ou CHF 75''000. L''analyse indépendante aide à vérifier si les travaux proposés répondent bien à la cause.\n\n## Analyse réalisée\n\n- Comparaison des postes et hypothèses\n- Identification des zones floues ou surdimensionnées\n- Questions à poser aux entreprises\n- Risques techniques non traités\n- Avis synthétique avant signature',
 'Analyse devis étanchéité Genève Lausanne',
 'Analyse indépendante de devis d''étanchéité avant signature.',
 1, 2),
('fr-CH', 'expertise-avant-travaux',
 'Expertise avant travaux',
 'Avis indépendant avant de valider un chantier d''étanchéité, de drainage, de terrasse ou de toiture.',
 '## Décider avant d''engager un budget important\n\nL''expertise avant travaux sécurise la décision lorsque les enjeux financiers sont élevés ou lorsque plusieurs intervenants proposent des solutions contradictoires.\n\n## Cas fréquents\n\n- Terrasse ou balcon à refaire\n- Sous-sol humide ou cave infiltrée\n- Toiture suspectée\n- Façade ou joint de dilatation en cause\n- Litige entre propriétaire, PPE, régie ou assurance',
 'Expertise avant travaux infiltration',
 'Avis indépendant avant travaux d''étanchéité à Genève, Nyon et Lausanne.',
 1, 3),
('fr-CH', 'accompagnement-travaux',
 'Accompagnement travaux',
 'Orientation du propriétaire et coordination d''intervenants spécialisés lorsque des travaux deviennent nécessaires.',
 '## Être accompagné sans conflit d''intérêt\n\nNous ne vendons pas des travaux d''étanchéité. Notre rôle est d''aider à choisir les bons spécialistes, à clarifier les priorités et à garder une lecture objective des propositions.\n\n## Accompagnement possible\n\n- Préparation des questions techniques\n- Aide à la consultation d''entreprises\n- Coordination avec spécialistes qualifiés\n- Relecture d''offres ajustées\n- Suivi de décision côté propriétaire',
 'Accompagnement travaux infiltration',
 'Aide à la décision et accompagnement avant travaux d''étanchéité.',
 1, 4)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  summary = VALUES(summary),
  body_markdown = VALUES(body_markdown),
  seo_title = VALUES(seo_title),
  seo_description = VALUES(seo_description),
  is_published = VALUES(is_published),
  sort_order = VALUES(sort_order);

UPDATE areas
SET is_published = 0
WHERE slug NOT IN ('geneve', 'nyon', 'gland', 'rolle', 'morges', 'lausanne');

UPDATE blog_posts
SET is_published = 0
WHERE slug IN (
  'cecb-obligation-vente-immeuble-suisse',
  'thermographie-infrarouge-bilan-energetique',
  'entretenir-toiture-tuiles-suisse'
);

UPDATE faq_items
SET is_published = 0
WHERE question LIKE '%CECB%'
  OR answer LIKE '%CECB%'
  OR answer LIKE '%Suisse romande%';

UPDATE testimonials
SET is_published = 0
WHERE quote LIKE '%CECB%'
  OR locality LIKE '%(NE)%'
  OR locality LIKE '%(FR)%'
  OR locality LIKE '%(BE)%'
  OR locality LIKE '%(VS)%'
  OR locality LIKE '%Neuch%'
  OR locality LIKE '%Fribourg%'
  OR locality LIKE '%Valais%'
  OR locality LIKE '%Moutier%';

UPDATE leads
SET
  service_slug = CASE service_slug
    WHEN 'diagnostic-infiltration-eau' THEN 'diagnostic-infiltration'
    WHEN 'expertise-humidite' THEN 'diagnostic-infiltration'
    WHEN 'thermographie-infrarouge' THEN 'recherche-fuite'
    WHEN 'diagnostic-toiture' THEN 'expertise-avant-travaux'
    WHEN 'bilan-energetique' THEN 'analyse-devis-etancheite'
    WHEN 'expertise-avant-achat' THEN 'expertise-avant-travaux'
    ELSE service_slug
  END,
  area_slug = CASE
    WHEN area_slug IN ('neuchatel', 'fribourg', 'berne', 'valais') THEN 'geneve'
    ELSE area_slug
  END,
  source_page = REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    COALESCE(source_page, '/contact'),
    '/services/diagnostic-infiltration-eau', '/services/diagnostic-infiltration'),
    '/services/expertise-humidite', '/services/diagnostic-infiltration'),
    '/services/thermographie-infrarouge', '/services/recherche-fuite'),
    '/services/diagnostic-toiture', '/services/expertise-avant-travaux'),
    '/services/bilan-energetique', '/services/analyse-devis-etancheite'),
    '/services/expertise-avant-achat', '/services/expertise-avant-travaux');

INSERT INTO areas
  (locale, slug, name, canton, summary, body_markdown, seo_title, seo_description, is_published)
VALUES
('fr-CH', 'geneve', 'Genève', 'GE',
 'Genève, Vernier, Meyrin, Lancy, Carouge, Versoix, Veyrier, Thônex, Chêne-Bougeries et Cologny.',
 '## Diagnostic infiltration à Genève\n\nObtenez un avis indépendant avant de signer un devis d''étanchéité ou de lancer des travaux coûteux.\n\n## Situations fréquentes\n\n- Mur humide\n- Terrasse ou balcon qui fuit\n- Sous-sol infiltré\n- Toiture ou façade suspectée',
 'Expert infiltration Genève',
 'Diagnostic infiltration et analyse de devis à Genève.',
 1),
('fr-CH', 'nyon', 'Nyon', 'VD',
 'Nyon et la Côte vaudoise pour diagnostics indépendants avant travaux d''étanchéité.',
 '## Diagnostic infiltration à Nyon\n\nAnalyse indépendante des infiltrations, problèmes d''humidité et devis d''étanchéité avant travaux.',
 'Expert infiltration Nyon',
 'Diagnostic infiltration et analyse de devis à Nyon.',
 1),
('fr-CH', 'gland', 'Gland', 'VD',
 'Interventions ciblées à Gland pour infiltrations, humidité persistante et analyse de devis.',
 '## Diagnostic infiltration à Gland\n\nAvis indépendant pour comprendre la cause probable avant de lancer un chantier d''étanchéité.',
 'Expert infiltration Gland',
 'Diagnostic infiltration et analyse de devis à Gland.',
 1),
('fr-CH', 'rolle', 'Rolle', 'VD',
 'Diagnostics à Rolle et environs pour propriétaires, PPE et régies confrontés à des infiltrations.',
 '## Diagnostic infiltration à Rolle\n\nLecture technique indépendante avant travaux de terrasse, toiture, façade ou sous-sol.',
 'Expert infiltration Rolle',
 'Diagnostic infiltration et analyse de devis à Rolle.',
 1),
('fr-CH', 'morges', 'Morges', 'VD',
 'Morges, Saint-Prex, Préverenges et communes proches pour avis indépendant avant travaux.',
 '## Diagnostic infiltration à Morges\n\nAide à la décision avant travaux d''étanchéité, drainage, terrasse ou toiture.',
 'Expert infiltration Morges',
 'Diagnostic infiltration et analyse de devis à Morges.',
 1),
('fr-CH', 'lausanne', 'Lausanne', 'VD',
 'Lausanne, Écublens, Pully et environs pour expertise infiltration et humidité.',
 '## Diagnostic infiltration à Lausanne\n\nAvis indépendant avant d''accepter un devis de plusieurs milliers de francs.',
 'Expert infiltration Lausanne',
 'Diagnostic infiltration et analyse de devis à Lausanne.',
 1)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  canton = VALUES(canton),
  summary = VALUES(summary),
  body_markdown = VALUES(body_markdown),
  seo_title = VALUES(seo_title),
  seo_description = VALUES(seo_description),
  is_published = VALUES(is_published);

INSERT INTO redirects (from_path, to_path, status_code, is_active) VALUES
('/services/diagnostic-infiltration-eau', '/services/diagnostic-infiltration', 301, 1),
('/services/detection-fuites', '/services/recherche-fuite', 301, 1),
('/services/camera-thermique', '/services/recherche-fuite', 301, 1),
('/services/mesure-humidite', '/services/diagnostic-infiltration', 301, 1),
('/services/facade-toiture', '/services/expertise-avant-travaux', 301, 1),
('/services/expertise-humidite', '/services/diagnostic-infiltration', 301, 1),
('/services/thermographie-infrarouge', '/services/recherche-fuite', 301, 1),
('/services/diagnostic-toiture', '/services/expertise-avant-travaux', 301, 1),
('/services/bilan-energetique', '/services/diagnostic-infiltration', 301, 1),
('/services/expertise-avant-achat', '/services/expertise-avant-travaux', 301, 1)
ON DUPLICATE KEY UPDATE
  to_path = VALUES(to_path),
  status_code = VALUES(status_code),
  is_active = VALUES(is_active);

SET foreign_key_checks = 1;
