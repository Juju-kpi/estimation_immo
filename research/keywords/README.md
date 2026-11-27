# Keyword research data: sellmyhome.fr

Raw data collected on 2026-11-27. This file only describes what the data contains; it makes no recommendations.

## Files

- `autocomplete.json`: 195 Google Autocomplete calls (`suggestqueries.google.com`, `client=chrome`). Each object has `hl`, `gl`, `seed` and `suggestions`. Alphabet-expansion calls also have `expansion_of`.
- `trends.json`: Google Trends data from `pytrends`, timeframe `today 5-y` (weekly, 2021-11-21 → 2026-11-22). It holds interest_over_time, related_queries (top + rising) and a per-call `error` and `attempt_log`.

## Call status

- Autocomplete: 195/195 calls returned HTTP 200 with valid JSON, with **0 failures**. 43 calls returned an empty suggestion list (a valid response with no suggestions):
  - fr/fr « vendre appartement paris depuis l'étranger »
  - fr/fr « vendre appartement paris expatrié »
  - fr/fr « expatrié acheter appartement paris »
  - fr/fr « retour en france acheter appartement paris »
  - fr/fr « vente off market paris »
  - fr/fr « mobilité professionnelle paris logement »
  - en/us « sell my paris apartment »
  - en/gb « sell my paris apartment »
  - en/us « selling property in paris »
  - en/gb « selling property in paris »
  - en/us « relocating to paris for work »
  - en/gb « relocating to paris for work »
  - en/us « french expat returning to france »
  - en/gb « french expat returning to france »
  - fr/fr « pied à terre paris b »
  - fr/fr « pied à terre paris g »
  - fr/fr « pied à terre paris j »
  - fr/fr « pied à terre paris n »
  - fr/fr « pied à terre paris q »
  - fr/fr « pied à terre paris s »
  - fr/fr « pied à terre paris w »
  - en/us « sell apartment paris b »
  - en/us « sell apartment paris c »
  - en/us « sell apartment paris e »
  - en/us « sell apartment paris g »
  - en/us « sell apartment paris h »
  - en/us « sell apartment paris l »
  - en/us « sell apartment paris m »
  - en/us « sell apartment paris n »
  - en/us « sell apartment paris p »
  - en/us « sell apartment paris q »
  - en/us « sell apartment paris r »
  - en/us « sell apartment paris s »
  - en/us « sell apartment paris u »
  - en/us « sell apartment paris v »
  - en/us « sell apartment paris w »
  - en/us « sell apartment paris z »
  - en/us « pied a terre paris e »
  - en/us « pied a terre paris g »
  - en/us « pied a terre paris j »
  - en/us « pied a terre paris k »
  - en/us « pied a terre paris q »
  - en/gb « buy apartment in paris q »
- Google Trends: all 3 interest_over_time calls and all 6 related_queries calls succeeded on the first attempt (no HTTP 429, so no retries were needed). **0 failures.**
- Related queries returning no data (empty, not an error): FR « immobilier de prestige paris » (top and rising both empty), FR « vendre appartement paris » (rising empty).

## Theme grouping method

Suggestions are deduplicated per market (FR = hl=fr/gl=fr, US = hl=en/gl=us, GB = hl=en/gl=gb). Each one is assigned by keyword matching to the first theme that matches, in this order: taxes/legal → expatriates → retirement → relocation/work → luxury/prestige → buying/pied-à-terre → selling. A suggestion that names a neighbourhood or arrondissement is **also** listed under « Neighbourhoods ». « Other » collects what matched no theme (rentals, homonyms such as Paris Ontario or Paris KY, books, films). Assignment is automatic and some cases are borderline.

## Autocomplete: FR market (450 distinct suggestions)

### Selling (184)

- agence.immobiliere premium paris
- appartement vendre paris 9
- estimation appartement hosman
- estimation appartement paris 5
- estimation appartement paris 7
- estimation appartement paris en ligne
- estimation paris appartement
- prix vente appartement paris gouv
- vendre appartement a paris
- vendre appartement paris 11
- vendre appartement paris 12
- vendre appartement paris 13
- vendre appartement paris 14
- vendre appartement paris 15
- vendre appartement paris 16
- vendre appartement paris 17
- vendre appartement paris 19
- vendre appartement paris 20
- vendre appartement paris 6
- vendre appartement à paris
- vendre un appartement a paris
- vendre un appartement à paris
- vente appartement a paris
- vente appartement a paris 15
- vente appartement a paris 16
- vente appartement alésia paris 14
- vente appartement avenue de paris versailles
- vente appartement avenue foch paris
- vente appartement avenue kleber paris
- vente appartement beaugrenelle paris
- vente appartement boucicaut paris
- vente appartement boulevard raspail paris
- vente appartement claude francois paris
- vente appartement edgar quinet paris
- vente appartement familiale paris 6
- vente appartement gambetta paris 20
- vente appartement grand paris
- vente appartement grand pavois paris
- vente appartement hlm paris
- vente appartement immeuble walter paris
- vente appartement institutionnel paris
- vente appartement jardin paris
- vente appartement jardin paris 16
- vente appartement jo paris
- vente appartement ledru rollin paris 12
- vente appartement loué paris
- vente appartement mairie de paris
- vente appartement meublé paris
- vente appartement neuf paris 11
- vente appartement neuf paris 13
- vente appartement neuf paris 15
- vente appartement neuf paris 17
- vente appartement odeon paris
- vente appartement paris
- vente appartement paris 1
- vente appartement paris 10
- vente appartement paris 10 le bon coin
- vente appartement paris 10 particulier
- vente appartement paris 11 le bon coin
- vente appartement paris 11 particulier
- vente appartement paris 11 saint ambroise
- vente appartement paris 12
- vente appartement paris 12 daumesnil
- vente appartement paris 12 le bon coin
- vente appartement paris 12 nation
- vente appartement paris 13 le bon coin
- vente appartement paris 13 particulier
- vente appartement paris 14
- vente appartement paris 14 montparnasse
- vente appartement paris 14 montsouris
- vente appartement paris 14 particulier
- vente appartement paris 14ème le bon coin
- vente appartement paris 15 le bon coin
- vente appartement paris 16 auteuil
- vente appartement paris 16 auteuil nord
- vente appartement paris 16 le bon coin
- vente appartement paris 16 nord
- vente appartement paris 16 pap
- vente appartement paris 16 passy
- vente appartement paris 16 seloger
- vente appartement paris 16 terrasse
- vente appartement paris 16 trocadero
- vente appartement paris 16 victor hugo
- vente appartement paris 16 vue tour eiffel
- vente appartement paris 16eme
- vente appartement paris 16eme 3 pieces
- vente appartement paris 17 le bon coin
- vente appartement paris 17 ternes
- vente appartement paris 18 grande carriere
- vente appartement paris 18 jules joffrin
- vente appartement paris 18ème montmartre
- vente appartement paris 19ème buttes chaumont
- vente appartement paris 2
- vente appartement paris 2 pieces
- vente appartement paris 20
- vente appartement paris 20 gambetta
- vente appartement paris 20 particulier
- vente appartement paris 3
- vente appartement paris 3 le bon coin
- vente appartement paris 4
- vente appartement paris 5
- vente appartement paris 5 jardin des plantes
- vente appartement paris 5 le bon coin
- vente appartement paris 5 particulier
- vente appartement paris 7
- vente appartement paris 7 gros caillou
- vente appartement paris 7 le bon coin
- vente appartement paris 75002
- vente appartement paris 75003
- vente appartement paris 75004
- vente appartement paris 75005
- vente appartement paris 75006
- vente appartement paris 75007
- vente appartement paris 75008
- vente appartement paris 75009
- vente appartement paris 75011
- vente appartement paris 75012
- vente appartement paris 75015
- vente appartement paris 7eme
- vente appartement paris 8
- vente appartement paris 9
- vente appartement paris 9 à rénover
- vente appartement paris 9ème arrondissement
- vente appartement paris a renover
- vente appartement paris aux encheres
- vente appartement paris avec jardin
- vente appartement paris avec terrasse
- vente appartement paris bastille
- vente appartement paris batignolles
- vente appartement paris belleville
- vente appartement paris bien ici
- vente appartement paris buttes chaumont
- vente appartement paris canal saint martin
- vente appartement paris centre
- vente appartement paris dernier étage
- vente appartement paris encheres
- vente appartement paris f2
- vente appartement paris gambetta
- vente appartement paris gare de lyon
- vente appartement paris gare montparnasse
- vente appartement paris gouv
- vente appartement paris habitat
- vente appartement paris historique
- vente appartement paris ile saint louis
- vente appartement paris jourdain
- vente appartement paris le bon coin
- vente appartement paris les halles
- vente appartement paris marais
- vente appartement paris montmartre
- vente appartement paris montparnasse
- vente appartement paris nation
- vente appartement paris neuf
- vente appartement paris pap
- vente appartement paris pas cher
- vente appartement paris quartier latin
- vente appartement paris raspail
- vente appartement paris seloger
- vente appartement paris studio
- vente appartement paris t2
- vente appartement paris terrasse
- vente appartement paris terrasse dernier étage
- vente appartement paris trocadero
- vente appartement paris urgent
- vente appartement paris vue tour eiffel
- vente appartement paris vue tour eiffel terrasse
- vente appartement paris xv
- vente appartement paris à rénover
- vente appartement place dauphine paris
- vente appartement rue delambre paris
- vente appartement rue jacob paris
- vente appartement rue jouvenet paris 16
- vente appartement rue orfila paris 20
- vente appartement rue raynouard paris 16
- vente appartement saint germain des pres paris
- vente appartement t2 paris 10
- vente appartement terrasse paris 14
- vente appartement terrasse paris 15
- vente appartement tour rubis paris 13
- vente appartement à paris
- vente appartement à rénover paris 15
- vente appartements paris 17 quartier villiers
- vente immobilier saint germain des prés 49170
- vente studio saint germain des pres
- ventes appartements à jasmin paris 16

### Buying / pied-à-terre (139)

- a vendre appartement paris 1
- a vendre appartement paris 3
- achat appartement a paris
- achat appartement a paris 13
- achat appartement a paris pas cher
- achat appartement brs paris
- achat appartement f1 paris
- achat appartement familial
- achat appartement familial paris
- achat appartement gobelins paris 13
- achat appartement goncourt paris
- achat appartement grand paris
- achat appartement hespérides paris
- achat appartement hlm paris
- achat appartement mezzanine paris
- achat appartement neuf paris 12
- achat appartement neuf paris 14ème arrondissement
- achat appartement neuf paris 16
- achat appartement neuf paris 19
- achat appartement neuf paris 20
- achat appartement paris 11 voltaire
- achat appartement paris 12 particulier
- achat appartement paris 13 place d italie
- achat appartement paris 14 denfert rochereau
- achat appartement paris 15 particulier
- achat appartement paris 15 rue du commerce
- achat appartement paris 15 vaugirard
- achat appartement paris 17 monceau
- achat appartement paris 19ème century 21
- achat appartement paris 3 chambres
- achat appartement paris 3 pieces
- achat appartement paris 30 m2
- achat appartement paris 40 m2
- achat appartement paris 50 m2
- achat appartement paris 75009
- achat appartement paris 8 monceau
- achat appartement paris 8 triangle d or
- achat appartement paris 9 saint georges
- achat appartement paris apport
- achat appartement paris atypique
- achat appartement paris avec terrasse
- achat appartement paris avec travaux
- achat appartement paris banlieue proche
- achat appartement paris bercy
- achat appartement paris bon coin
- achat appartement paris boulogne billancourt
- achat appartement paris centre
- achat appartement paris century 21
- achat appartement paris duplex
- achat appartement paris encheres
- achat appartement paris entre particulier
- achat appartement paris et alentours
- achat appartement paris f2
- achat appartement paris f3
- achat appartement paris gare de l est
- achat appartement paris gobelins
- achat appartement paris guy hoquet
- achat appartement paris guy moquet
- achat appartement paris habitat
- achat appartement paris ile de france
- achat appartement paris intra muros
- achat appartement paris jardin
- achat appartement paris jules joffrin
- achat appartement paris junot
- achat appartement paris la defense
- achat appartement paris le bon coin
- achat appartement paris le figaro
- achat appartement paris le marais
- achat appartement paris montparnasse 2 pièces
- achat appartement paris neuf
- achat appartement paris neuilly sur seine
- achat appartement paris pap
- achat appartement paris pas cher
- achat appartement paris place des vosges
- achat appartement paris prix
- achat appartement paris quartier montparnasse
- achat appartement paris republique
- achat appartement paris rooftop
- achat appartement paris seloger
- achat appartement paris studio
- achat appartement paris t3
- achat appartement paris tour eiffel
- achat appartement paris travaux
- achat appartement paris xv
- achat appartement paris xvi
- achat appartement renover paris
- achat appartement saint germain des prés
- achat appartement sur paris
- achat appartement t1 paris
- achat appartement t2 paris 15eme
- achat appartement t4 paris
- achat appartement à paris
- achat pied a terre paris
- achat pied à terre paris
- acheter pied à terre paris
- acheter un pied à terre à paris
- appartement a vendre grand pavois paris 15
- appartement a vendre in paris
- appartement a vendre paris france
- appartement a vendre paris intra muros
- appartement a vendre paris opera
- appartement a vendre paris quai de seine
- appartement saint germain des prés location
- appartement à vendre paris xie
- appartement à vendre paris xiiie
- appartement à vendre paris xviie
- appartement à vendre urgent paris
- elegant art deco pied à terre paris 16
- elegant art deco pied à terre paris 16 airbnb
- grand appartement a vendre paris
- le pied à terre librairie paris
- le pied à terre paris
- le pied à terre paris 18
- librairie le pied à terre paris 18
- librairie le pied à terre rue custine paris
- location studio saint germain des prés
- pied a terre a paris
- pied a terre collection paris
- pied a terre in paris for sale
- pied a terre madeleine paris
- pied a terre palestro paris
- pied a terre paris a vendre
- pied a terre paris airbnb
- pied a terre paris apartments
- pied a terre paris for rent
- pied a terre paris for sale
- pied a terre paris hotel
- pied a terre paris meaning
- pied a terre paris oberkampf
- pied a terre paris price
- pied a terre paris reddit
- pied a terre paris rentals
- pied de terre paris for sale
- pied à paris
- pied à terre in paris
- pied à terre paris location
- pied à terre paris à vendre
- pied à terre parisien
- pied à terre à paris

### Expatriates / return to France (0)

_No suggestions._

### Retirement (2)

- achat appartement senior paris
- vente appartement paris viager

### Relocation / work (1)

- salaire agent immobilier de luxe paris

### Luxury / prestige (102)

- achat appartement de luxe paris
- achat appartement de prestige paris 16
- achat appartement haussmannien paris
- achat appartement luxe paris
- achat appartement luxe paris 11
- achat appartement luxe paris 14ème
- achat appartement luxe paris 17
- achat appartement luxe paris 7ème avec terrasse
- achat appartement luxe paris 8
- achat appartement paris belles demeures
- achat appartement paris immeuble haussmannien
- achat appartement paris luxe
- achat immobilier de luxe paris
- agence immobilier de luxe paris kretz
- agence immobilier de luxe paris netflix
- agence immobilier luxe paris
- agence immobilier prestige paris
- agence immobilière de luxe paris
- agence immobilière de luxe paris 16
- agence immobilière de luxe paris famille
- agence immobilière de luxe paris famille kretz
- agence immobilière de luxe paris kretz
- agence immobilière de luxe paris netflix
- agence immobilière familiale de luxe paris
- agence immobilière guy hoquet prestige paris 16 muette
- agence immobilière l adresse de prestige paris 7 bosquet
- agence immobilière l adresse de prestige paris 7 rue cler
- agence immobilière laforêt prestige paris 6eme
- agence immobilière laforêt prestige paris 7
- agent immobilier luxe paris famille
- appartement a vendre paris kretz
- appartement de luxe paris
- appartement de luxe paris 11
- appartement de luxe paris 12
- appartement de luxe paris 16
- appartement de luxe paris 17
- appartement de luxe paris 6
- appartement de luxe paris 7
- appartement de luxe paris 8
- appartement de luxe paris avec piscine
- appartement de luxe paris location
- appartement de luxe paris vue tour eiffel
- appartement de luxe paris à vendre
- appartement de prestige paris
- appartement de prestige paris 2eme
- appartement de prestige paris 6eme
- bien de prestige paris
- demeure de prestige paris
- immobilier de luxe paris
- immobilier de luxe paris 14
- immobilier de luxe paris 16
- immobilier de luxe paris 6
- immobilier de luxe paris 7
- immobilier de luxe paris 8
- immobilier de luxe paris famille
- immobilier de prestige paris
- immobilier de prestige paris 16
- immobilier de prestige paris 5
- immobilier de prestige paris 8
- pied a terre luxe paris
- prix appartement de luxe paris
- prix appartement haussmannien
- prix appartement haussmannien alger
- prix appartement haussmannien paris
- prix fenêtre appartement haussmannien
- prix immeuble haussmannien
- prix immeuble haussmannien paris
- prix location appartement haussmannien paris
- prix moyen appartement haussmannien
- prix rénovation appartement haussmannien
- varenne babylone agence immobilière de luxe paris 75007
- vente appartement de luxe paris
- vente appartement de luxe paris 16
- vente appartement de luxe paris 8
- vente appartement de prestige paris
- vente appartement haussmannien
- vente appartement haussmannien alger
- vente appartement haussmannien alger centre
- vente appartement haussmannien beziers
- vente appartement haussmannien bordeaux
- vente appartement haussmannien lyon
- vente appartement haussmannien marseille
- vente appartement haussmannien montpellier
- vente appartement haussmannien narbonne
- vente appartement haussmannien oran
- vente appartement haussmannien paris
- vente appartement haussmannien paris 12
- vente appartement haussmannien rouen
- vente appartement haussmannien saint etienne
- vente appartement haussmannien strasbourg
- vente appartement haussmannien toulon
- vente appartement luxe paris
- vente appartement luxe paris 16
- vente appartement luxe paris 6
- vente appartement luxe paris 7
- vente appartement paris barnes
- vente appartement paris haussmannien
- vente appartement paris jardin du luxembourg
- vente appartement paris luxe
- vente appartement prestige paris
- vente d'appartement de luxe a paris 3eme arrondissement
- vente immobilier de luxe paris

### Taxes / legal (11)

- achat appartement paris frais de notaire
- pied a terre tax paris
- résidence secondaire surtaxe
- surtaxe residence secondaire liste
- surtaxe residence secondaire paris
- surtaxe résidence secondaire 2024
- surtaxe taxe habitation residence secondaire paris
- taxation residence secondaire paris
- vente appartement paris 15 notaire
- vente appartement paris 16 notaire
- vente appartement succession paris

### Neighbourhoods (187)

- a vendre appartement paris 1
- a vendre appartement paris 3
- achat appartement a paris 13
- achat appartement de prestige paris 16
- achat appartement gobelins paris 13
- achat appartement luxe paris 11
- achat appartement luxe paris 17
- achat appartement luxe paris 8
- achat appartement neuf paris 12
- achat appartement neuf paris 14ème arrondissement
- achat appartement neuf paris 16
- achat appartement neuf paris 19
- achat appartement neuf paris 20
- achat appartement paris 11 voltaire
- achat appartement paris 12 particulier
- achat appartement paris 13 place d italie
- achat appartement paris 14 denfert rochereau
- achat appartement paris 15 particulier
- achat appartement paris 15 rue du commerce
- achat appartement paris 15 vaugirard
- achat appartement paris 17 monceau
- achat appartement paris 3 chambres
- achat appartement paris 3 pieces
- achat appartement paris 30 m2
- achat appartement paris 40 m2
- achat appartement paris 50 m2
- achat appartement paris 75009
- achat appartement paris 8 monceau
- achat appartement paris 8 triangle d or
- achat appartement paris 9 saint georges
- achat appartement paris boulogne billancourt
- achat appartement paris le marais
- achat appartement paris neuilly sur seine
- achat appartement saint germain des prés
- agence immobilière de luxe paris 16
- agence immobilière guy hoquet prestige paris 16 muette
- agence immobilière l adresse de prestige paris 7 bosquet
- agence immobilière l adresse de prestige paris 7 rue cler
- agence immobilière laforêt prestige paris 7
- appartement a vendre grand pavois paris 15
- appartement de luxe paris 11
- appartement de luxe paris 12
- appartement de luxe paris 16
- appartement de luxe paris 17
- appartement de luxe paris 6
- appartement de luxe paris 7
- appartement de luxe paris 8
- appartement familial paris 16
- appartement saint germain des pres paris
- appartement saint germain des prés
- appartement saint germain des prés location
- appartement vendre paris 9
- elegant art deco pied à terre paris 16
- elegant art deco pied à terre paris 16 airbnb
- estimation appartement paris 5
- estimation appartement paris 7
- gorgeous studio saint germain des prés
- immobilier de luxe paris 14
- immobilier de luxe paris 16
- immobilier de luxe paris 6
- immobilier de luxe paris 7
- immobilier de luxe paris 8
- immobilier de prestige paris 16
- immobilier de prestige paris 5
- immobilier de prestige paris 8
- immobilier saint germain des prés
- immobilier saint germain des prés 49
- le pied à terre paris 18
- librairie le pied à terre paris 18
- location studio saint germain des prés
- renovated apartment saint germain des prés le bon marché
- studio saint germain des prés
- varenne babylone agence immobilière de luxe paris 75007
- vendre appartement paris 11
- vendre appartement paris 12
- vendre appartement paris 13
- vendre appartement paris 14
- vendre appartement paris 15
- vendre appartement paris 16
- vendre appartement paris 17
- vendre appartement paris 19
- vendre appartement paris 20
- vendre appartement paris 6
- vente appartement a paris 15
- vente appartement a paris 16
- vente appartement alésia paris 14
- vente appartement de luxe paris 16
- vente appartement de luxe paris 8
- vente appartement familiale paris 6
- vente appartement gambetta paris 20
- vente appartement haussmannien paris 12
- vente appartement jardin paris 16
- vente appartement ledru rollin paris 12
- vente appartement luxe paris 16
- vente appartement luxe paris 6
- vente appartement luxe paris 7
- vente appartement neuf paris 11
- vente appartement neuf paris 13
- vente appartement neuf paris 15
- vente appartement neuf paris 17
- vente appartement paris 1
- vente appartement paris 10
- vente appartement paris 10 le bon coin
- vente appartement paris 10 particulier
- vente appartement paris 11 le bon coin
- vente appartement paris 11 particulier
- vente appartement paris 11 saint ambroise
- vente appartement paris 12
- vente appartement paris 12 daumesnil
- vente appartement paris 12 le bon coin
- vente appartement paris 12 nation
- vente appartement paris 13 le bon coin
- vente appartement paris 13 particulier
- vente appartement paris 14
- vente appartement paris 14 montparnasse
- vente appartement paris 14 montsouris
- vente appartement paris 14 particulier
- vente appartement paris 15 le bon coin
- vente appartement paris 15 notaire
- vente appartement paris 16 auteuil
- vente appartement paris 16 auteuil nord
- vente appartement paris 16 le bon coin
- vente appartement paris 16 nord
- vente appartement paris 16 notaire
- vente appartement paris 16 pap
- vente appartement paris 16 passy
- vente appartement paris 16 seloger
- vente appartement paris 16 terrasse
- vente appartement paris 16 trocadero
- vente appartement paris 16 victor hugo
- vente appartement paris 16 vue tour eiffel
- vente appartement paris 17 le bon coin
- vente appartement paris 17 ternes
- vente appartement paris 18 grande carriere
- vente appartement paris 18 jules joffrin
- vente appartement paris 18ème montmartre
- vente appartement paris 2
- vente appartement paris 2 pieces
- vente appartement paris 20
- vente appartement paris 20 gambetta
- vente appartement paris 20 particulier
- vente appartement paris 3
- vente appartement paris 3 le bon coin
- vente appartement paris 4
- vente appartement paris 5
- vente appartement paris 5 jardin des plantes
- vente appartement paris 5 le bon coin
- vente appartement paris 5 particulier
- vente appartement paris 7
- vente appartement paris 7 gros caillou
- vente appartement paris 7 le bon coin
- vente appartement paris 75002
- vente appartement paris 75003
- vente appartement paris 75004
- vente appartement paris 75005
- vente appartement paris 75006
- vente appartement paris 75007
- vente appartement paris 75008
- vente appartement paris 75009
- vente appartement paris 75011
- vente appartement paris 75012
- vente appartement paris 75015
- vente appartement paris 8
- vente appartement paris 9
- vente appartement paris 9 à rénover
- vente appartement paris 9ème arrondissement
- vente appartement paris bastille
- vente appartement paris batignolles
- vente appartement paris ile saint louis
- vente appartement paris marais
- vente appartement paris montmartre
- vente appartement paris quartier latin
- vente appartement paris trocadero
- vente appartement rue jouvenet paris 16
- vente appartement rue orfila paris 20
- vente appartement rue raynouard paris 16
- vente appartement saint germain des pres paris
- vente appartement t2 paris 10
- vente appartement terrasse paris 14
- vente appartement terrasse paris 15
- vente appartement tour rubis paris 13
- vente appartement à rénover paris 15
- vente appartements paris 17 quartier villiers
- vente d'appartement de luxe a paris 3eme arrondissement
- vente immobilier saint germain des prés 49170
- vente studio saint germain des pres
- ventes appartements à jasmin paris 16

### Other (3)

- appartement familial paris
- demeure de charme paris
- immobilier de charme paris

## Autocomplete: US market (227 distinct suggestions)

### Selling (82)

- apartment sale paris france
- best paris real estate agents
- condo sale paris
- emily in paris real estate agent
- english speaking real estate agents in france
- english speaking real estate agents in paris france
- english speaking realtors
- flat sale in paris
- french speaking real estate agent
- homes sale paris
- homes sold paris ontario
- house sale in paris ontario
- house sale paris france
- house sale paris ontario
- house sold in paris ontario zolo
- how much does an apartment in paris cost
- how much is an apartment in central paris
- how much is an apartment in le marais paris
- how much is an apartment in montmartre paris
- how much is an apartment in paris
- how much is an apartment in paris france
- how much is an apartment in paris in usd
- how much is an apartment in paris near the eiffel tower
- how much is an apartment in paris per month
- how much is an apt in paris
- how much is an average apartment in paris
- how much is belly's apartment in paris
- how to become a real estate agent in france
- how to sell an apartment in paris
- paris apartment for sell
- paris apartment prices per square meter
- paris apartment prices trend
- paris apartment to sell
- paris condo prices
- paris house prices
- paris house prices graph
- paris housing market
- paris ky real estate agents
- paris ontario real estate agents
- paris property market 2025
- paris property prices
- paris property prices by arrondissement
- paris property prices graph
- paris real estate agent on house hunters international
- paris real estate agents
- paris real estate market
- paris real estate market 2025
- paris real estate market 2026
- paris real estate market report
- paris real estate market trends
- paris real estate prices
- paris real estate prices by arrondissement
- paris real estate prices graph
- paris real estate prices map
- paris real estate prices over time
- paris texas real estate agents
- paris tn real estate agents
- parisian apartment prices
- property sale in paris
- property sale paris
- property sale paris 16th arrondissement
- real estate agent paris france
- real estate agent paris tx
- recently sold homes paris ky
- recently sold homes paris tn
- sale apartment in paris
- sale apartment paris
- sale flat paris
- sale house in paris
- sale house paris
- sell apartment furniture nyc
- sell apartment gta 5
- sell apartment gta online
- sell apartment gta online reddit
- sell apartment gta v
- sell apartment in gta 5
- sell apartment in india
- sell apartment in nyc
- sell apartment in paris
- sell apartment on gta
- sell apartment paris
- sell art in paris

### Buying / pied-à-terre (74)

- a paris pied a terre designed for a daughter
- achat pied a terre paris
- acheter pied a terre paris
- acheter pied à terre paris
- acheter un pied a terre a paris
- apartment paris for sale
- appartement pied a terre paris
- avoir un pied a terre a paris
- buy apartment in paris 16
- buy apartment in paris center
- buy apartment in paris cheap
- buy apartment in paris france
- buy apartment in paris price
- buy apartment in paris reddit
- buy apartment in paris with eiffel tower view
- buy apt in paris
- buy condo in paris
- buy house in paris
- buy house in paris france
- buy pied a terre paris
- buy property in paris
- buy property in paris france
- buying a pied a terre in paris
- can i buy an apartment in paris
- can you buy property in france without being a citizen
- house for sale in paris
- how much is an apartment in paris for sale
- how much is an apartment in paris to buy
- how much is an apartment in paris to rent
- how much is an average apartment in paris to buy
- how to buy an apartment in paris
- how to buy an apartment in paris france
- le pied a terre librairie paris
- le pied a terre paris
- le pied a terre paris 18
- nyt paris pied a terre
- paris apartment prices to buy
- paris apartment purchase
- paris rent prices
- paris rent prices map
- paris rent prices reddit
- pick your favorite pied a terre in paris
- pied a terre a paris
- pied a terre avenue victor hugo paris
- pied a terre collection paris
- pied a terre fr
- pied a terre in paris
- pied a terre in paris for sale
- pied a terre madeleine paris
- pied a terre oberkampf paris airbnb
- pied a terre palestro paris
- pied a terre paris
- pied a terre paris 16
- pied a terre paris a vendre
- pied a terre paris airbnb
- pied a terre paris apartments
- pied a terre paris for rent
- pied a terre paris for sale
- pied a terre paris hotel
- pied a terre paris location
- pied a terre paris meaning
- pied a terre paris oberkampf
- pied a terre paris price
- pied a terre paris reddit
- pied a terre paris rentals
- pied à terre in paris
- pied à terre paris location
- purchase apartment in paris
- purchase apartment paris
- un pied a terre a paris
- what does pied a terre mean in french
- what does pied-a-terre mean
- what is a pied a terre
- what is a pied a terre in paris

### Expatriates / return to France (17)

- buying a house in paris as a foreigner
- buying an apartment in paris as a foreigner
- buying an apartment in paris as an american
- buying property in paris as a foreigner
- buying property in paris as an american
- can americans retire in paris
- can an american buy an apartment in paris
- can foreigners buy land in france
- can foreigners buy property in france
- can foreigners buy property in paris
- can you buy property in paris as a foreigner
- how to buy an apartment in paris as a foreigner
- how to buy an apartment in paris as an american
- moving to paris as an american
- moving to paris as an american reddit
- moving to paris from uk
- retiring in paris as an american

### Retirement (5)

- can i retire in paris
- cost to retire in paris
- retire in paris reddit
- retiring in france pros and cons
- retiring in paris france

### Relocation / work (14)

- english speaking real estate jobs paris
- moving to paris as eu citizen
- moving to paris for a year
- moving to paris france
- moving to paris from australia
- moving to paris from canada
- moving to paris from ireland
- moving to paris from london
- moving to paris from nyc
- moving to paris from us
- moving to paris reddit
- moving to paris with a dog
- moving to paris without speaking french
- real estate agent salary paris

### Luxury / prestige (26)

- barnes pied a terre paris
- barnes pied a terre paris 16
- fairway luxury real estate paris
- haussmann prestige paris luxury real estate
- john taylor luxury real estate paris
- luxury apartment for sale paris 16
- luxury apartment for sale paris 8
- luxury paris apartments for sale 8th arrondissement
- luxury parisian apartments for sale
- luxury real estate agency paris
- luxury real estate agent paris
- luxury real estate paris 16
- luxury real estate paris for sale
- luxury real estate paris netflix
- luxury real estate paris rent
- paris france luxury apartments for sale
- paris high end real estate
- paris luxury apartment buy
- paris luxury condos for sale
- paris luxury flats for sale
- paris luxury property for sale
- paris luxury real estate agents
- paris luxury real estate for sale
- photos de tony gomez luxury real estate paris
- pied a terre luxe paris
- vaneau luxury real estate paris

### Taxes / legal (3)

- does paris have a pied a terre tax
- pied a terre tax in paris
- pied a terre tax paris

### Neighbourhoods (13)

- barnes pied a terre paris 16
- buy apartment in paris 16
- how much is an apartment in le marais paris
- how much is an apartment in montmartre paris
- le pied a terre paris 18
- luxury apartment for sale paris 16
- luxury apartment for sale paris 8
- luxury paris apartments for sale 8th arrondissement
- luxury real estate paris 16
- paris property prices by arrondissement
- paris real estate prices by arrondissement
- pied a terre paris 16
- property sale paris 16th arrondissement

### Other (6)

- paris apartment exchange
- paris apartment swap
- paris real estate agency
- paris real estate agency netflix
- paris real estate agency show
- pourquoi paris s'appelle paris

## Autocomplete: GB market (298 distinct suggestions)

### Selling (60)

- apartment in paris cost
- apartment in paris how much
- apartment in paris price
- apartment sale paris france
- best paris real estate agents
- emily in paris real estate agent
- english speaking estate agent france
- english speaking french estate agents
- english speaking real estate agents in paris france
- flat sale in paris
- house sale in paris ontario
- house sold in paris ontario zolo
- how much does an apartment in paris cost
- how much is an apartment in central paris
- how much is an apartment in le marais paris
- how much is an apartment in montmartre paris
- how much is an apartment in paris
- how much is an apartment in paris france
- how much is an apartment in paris in usd
- how much is an apartment in paris near the eiffel tower
- how much is an apartment in paris per month
- how much is an apt in paris
- how much is an average apartment in paris
- how much is belly's apartment in paris
- how to become a real estate agent in france
- how to sell an apartment in france
- paris apartment prices per square meter
- paris apartment prices trend
- paris condo prices
- paris house prices
- paris house prices graph
- paris housing market
- paris ky real estate agents
- paris ontario real estate agents
- paris property market 2025
- paris property prices
- paris property prices by arrondissement
- paris property prices graph
- paris real estate agent on house hunters international
- paris real estate agents
- paris real estate market
- paris real estate market 2025
- paris real estate market 2026
- paris real estate market report
- paris real estate market trends
- paris real estate prices
- paris real estate prices by arrondissement
- paris real estate prices graph
- paris real estate prices map
- paris real estate prices over time
- paris texas real estate agents
- paris tn real estate agents
- parisian apartment prices
- property sale in paris
- real estate agent paris france
- real estate agent paris tx
- sale apartment in paris
- sale house in paris
- sell apartment paris
- selling in paris

### Buying / pied-à-terre (93)

- 2 bedroom apartment in paris to buy
- apartment in paris location
- apartment in paris rental
- apartment in paris to buy
- apartments in paris for short term rental
- apartments in paris long term rental
- apartments in paris short term rental
- average price to buy an apartment in paris
- best website to buy apartment in paris
- buy 1 bedroom apartment in paris
- buy 2 bedroom apartment in paris
- buy an apartment in paris
- buy an apartment in paris cheap
- buy apartment in central paris
- buy apartment in france paris
- buy apartment in kilburn
- buy apartment in marais paris
- buy apartment in montmartre paris
- buy apartment in paris
- buy apartment in paris 16
- buy apartment in paris center
- buy apartment in paris cheap
- buy apartment in paris france
- buy apartment in paris price
- buy apartment in paris reddit
- buy apartment in paris with eiffel tower view
- buy apartment in woolwich
- buy apartment near disneyland paris
- buy apartment near paris
- buy apartment paris 16eme arrondissement
- buy apartment paris 7 arrondissement
- buy apartment paris le marais
- buy apartment paris saint germain
- buy apartment versailles
- buy apt in paris
- buy ballet flats in paris
- buy condo in paris
- buy condo in paris france
- buy flat in paris
- buy flat in paris france
- buy flats in paris
- buy house in paris
- buy house in paris france
- buy house in paris ontario
- buy new apartment in paris
- buy one bedroom apartment in paris
- buy property in paris
- buy property in paris france
- buy studio apartment in paris
- buy studio apartment paris
- buying an apartment in paris reddit
- buying apartment in paris reddit
- buying property paris
- can i buy an apartment in paris
- can you buy property in france without being a citizen
- cost to buy apartment in paris
- house for sale in paris
- how do i buy an apartment in paris
- how much is an apartment in paris for sale
- how much is an apartment in paris to buy
- how much is an apartment in paris to rent
- how much is an average apartment in paris to buy
- how much to buy an apartment in paris
- how much to buy apartment in paris
- how to buy an apartment in paris
- how to buy apartment in paris
- i want to buy an apartment in paris
- is buying an apartment in paris a good investment
- is buying property in paris a good investment
- paris apartment prices to buy
- paris rent prices
- paris rent prices map
- paris rent prices reddit
- pied a terre collection paris
- pied a terre madeleine paris
- pied a terre oberkampf paris airbnb
- pied a terre palestro paris
- pied a terre paris
- pied a terre paris 16
- pied a terre paris airbnb
- pied a terre paris apartments
- pied a terre paris for rent
- pied a terre paris for sale
- pied a terre paris hotel
- pied a terre paris location
- pied a terre paris meaning
- pied a terre paris oberkampf
- pied a terre paris price
- pied a terre paris reddit
- pied a terre paris rentals
- purchase apartment in paris
- should i buy an apartment in paris
- where to buy apartment in paris

### Expatriates / return to France (23)

- buying a house in paris as a foreigner
- buying an apartment in paris as a foreigner
- buying an apartment in paris as an american
- buying property in france as a british citizen
- buying property in france as a foreigner
- buying property in paris as a foreigner
- buying property in paris as an american
- can american buy apartment in paris
- can americans retire in paris
- can an american buy an apartment in paris
- can foreigner buy apartment in paris
- can foreigners buy land in france
- can foreigners buy property in france
- can foreigners buy property in paris
- can i buy an apartment in paris as an american
- can you buy property in paris as a foreigner
- how to buy an apartment in paris as an american
- moving to paris as an american
- moving to paris as an american reddit
- moving to paris from uk
- retire in france from uk
- retiring in paris as an american
- sell property abroad free

### Retirement (6)

- can i retire in paris
- cost to retire in paris
- retire in paris reddit
- retiring in france income requirements
- retiring in france pros and cons
- retiring in paris france

### Relocation / work (14)

- english speaking real estate jobs paris
- moving to paris as eu citizen
- moving to paris for a year
- moving to paris france
- moving to paris from australia
- moving to paris from canada
- moving to paris from ireland
- moving to paris from london
- moving to paris from nyc
- moving to paris from us
- moving to paris reddit
- moving to paris with a dog
- moving to paris without speaking french
- real estate agent salary paris

### Luxury / prestige (27)

- apartment in paris luxury
- apartment in paris sotheby's
- buy luxury apartment in paris
- buy luxury house in paris
- fairway luxury real estate paris
- haussmann prestige paris luxury real estate
- john taylor luxury real estate paris
- luxury apartment for sale paris 16
- luxury apartment for sale paris 8
- luxury paris apartments for sale 8th arrondissement
- luxury parisian apartments for sale
- luxury real estate agency paris
- luxury real estate agent paris
- luxury real estate paris 16
- luxury real estate paris for sale
- luxury real estate paris netflix
- luxury real estate paris rent
- paris france luxury apartments for sale
- paris high end real estate
- paris luxury apartment buy
- paris luxury condos for sale
- paris luxury flats for sale
- paris luxury property for sale
- paris luxury real estate agents
- paris luxury real estate for sale
- photos de tony gomez luxury real estate paris
- vaneau luxury real estate paris

### Taxes / legal (0)

_No suggestions._

### Neighbourhoods (20)

- apartment in paris le marais
- apartment in paris marais
- apartments in paris latin quarter
- apartments in paris montmartre
- buy apartment in marais paris
- buy apartment in montmartre paris
- buy apartment in paris 16
- buy apartment paris 16eme arrondissement
- buy apartment paris 7 arrondissement
- buy apartment paris le marais
- buy apartment paris saint germain
- how much is an apartment in le marais paris
- how much is an apartment in montmartre paris
- luxury apartment for sale paris 16
- luxury apartment for sale paris 8
- luxury paris apartments for sale 8th arrondissement
- luxury real estate paris 16
- paris property prices by arrondissement
- paris real estate prices by arrondissement
- pied a terre paris 16

### Other (71)

- apartment in paris book
- apartment in paris called
- apartment in paris centre
- apartment in paris cheap
- apartment in paris city centre
- apartment in paris eiffel tower view
- apartment in paris for holiday
- apartment in paris for short stay
- apartment in paris for students
- apartment in paris france
- apartment in paris holiday
- apartment in paris ky
- apartment in paris locked for 70 years
- apartment in paris long term
- apartment in paris lucy foley
- apartment in paris movie
- apartment in paris near eiffel tower
- apartment in paris novel
- apartment in paris one bedroom
- apartment in paris ontario
- apartment in paris opened after 70 years
- apartment in paris overlooking eiffel tower
- apartment in paris reddit
- apartment in paris short stay
- apartment in paris short term
- apartment in paris sims 4
- apartment in paris sims 4 cc
- apartment in paris student
- apartment in paris studio
- apartment in paris texas
- apartment in paris tn
- apartment in paris ubalt
- apartment in paris untouched for 70 years
- apartment in paris view of eiffel tower
- apartment in paris with balcony
- apartment in paris with eiffel tower view
- apartment in paris with terrace
- apartment in paris with view
- apartments in paris central
- apartments in paris city
- apartments in paris for cheap
- apartments in paris for vacation
- apartments in paris france zillow
- apartments in paris furnished
- apartments in paris ky utilities included
- apartments in paris la defense
- apartments in paris leboncoin
- apartments in paris maine
- apartments in paris mo
- apartments in paris monthly
- apartments in paris near arc de triomphe
- apartments in paris near disneyland
- apartments in paris near eiffel tower airbnb
- apartments in paris near me
- apartments in paris near notre dame
- apartments in paris near the louvre
- apartments in paris on
- apartments in paris seloger
- apartments in paris st germain
- apartments in paris tennessee
- apartments in paris to stay
- apartments in paris tx all bills paid
- apartments in paris unfurnished
- apartments in paris vacation
- apartments in paris with air conditioning
- apartments in paris with balcony and view of eiffel tower
- apartments in paris zillow
- paris apartment with jacuzzi
- paris real estate agency
- paris real estate agency netflix
- paris real estate agency show
## Google Trends (today 5-y, weekly)

Index 0–100, relative within each comparison group (the 4 terms of one market are compared with each other). « Direction » compares the average of the first 52 weeks (Nov 2021 → Nov 2022) with the last 52 weeks (Nov 2025 → Nov 2026). « Peak months » are the calendar months with the highest average over the 5 years.

### FR (geo=FR)

| Term | 1st year avg | Last year avg | Direction | Max (week) | Peak months | Non-zero weeks |
|---|---|---|---|---|---|---|
| vendre appartement paris | 60.9 | 63.6 | stable / slightly up | 100 (2026-03-22) | March, January, February | 262/262 |
| appartement de luxe paris | 1.8 | 1.4 | slightly down, very low volume | 13 (2022-01-23) | April, November, January | 47/262 |
| pied à terre paris | 0.1 | 0.3 | near zero | 9 (2026-08-30) | August, June, September | 5/262 |
| immobilier de prestige paris | 0.0 | 0.0 | near zero | 7 (2023-09-10, 2024-08-25) | September, August | 2/262 |

Related queries, « vendre appartement paris »: top = appartement a vendre paris 16 (100), paris 15 (87), paris 17 (62), paris 14 (51), paris 13 (47), paris 11 (46), appartement à vendre paris 15 (44), paris 12 (44), appartement à vendre paris 16 (42), paris 18 (35). Rising: no data.
Related queries, « immobilier de prestige paris »: no data (top and rising empty).

### US (geo=US)

| Term | 1st year avg | Last year avg | Direction | Max (week) | Peak months | Non-zero weeks |
|---|---|---|---|---|---|---|
| moving to paris | 8.8 | 59.4 | strong rise | 100 (2026-01-25) | March, April, May | 222/262 |
| paris apartment for sale | 4.9 | 9.7 | up | 26 (2025-11-30) | July, March, May | 91/262 |
| buy apartment in paris | 0.2 | 4.1 | up from near zero | 26 (2026-01-25) | January, November, February | 19/262 |
| pied a terre paris | 0.0 | 0.0 | near zero | 14 (2025-11-16, only non-zero week) | n/a | 1/262 |

Related queries, « paris apartment »: top = the paris apartment (100), apartment in paris (83), paris rent apartment (25), paris apartment book (22), book the paris apartment (16), apartment for rent paris (14), rent apartment in paris (14), paris apartment lucy foley (14), lucy foley the paris apartment (13), paris apartment for sale (11). Rising = the paris apartment pdf, the paris apartment lucy foley review / summary / release date, and other variants about Lucy Foley's novel.
Related queries, « moving to paris »: top = moving to paris from us (100), big is moving to paris (80), big is moving to paris meme (12). Rising = big is moving to paris meme (+77,000 %), big is moving to paris (+300 %).

### GB (geo=GB)

| Term | 1st year avg | Last year avg | Direction | Max (week) | Peak months | Non-zero weeks |
|---|---|---|---|---|---|---|
| moving to paris | 0.0 | 23.3 | rise (zero data before) | 100 (2026-08-09) | August, July, May | 35/262 |
| paris apartment for sale | 0.0 | 5.1 | rise from zero, sparse | 77 (2026-08-09) | August, March, November | 10/262 |
| buy apartment in paris | 0.0 | 0.0 | near zero | 30 (2023-07-16, only non-zero week) | n/a | 1/262 |
| pied a terre paris | 0.0 | 0.0 | no data (all zeros) | n/a | n/a | 0/262 |

Related queries, « paris apartment »: top = apartment in paris (100), the paris apartment (76), paris rent apartment (39), paris apartment to rent (20), rent apartment in paris (20), apartment for sale paris (19), paris apartment for rent (18), paris apartment book (14), paris apartment hotels (14), paris apartment rental (13). Rising = where is emily in paris apartment, emily in paris apartment location, the paris apartment summary, the paris apartment by lucy foley, and other variants (the Emily in Paris series and Lucy Foley's novel).
Related queries, « moving to paris »: top = moving to paris from uk (100), big is moving to paris (27), big is moving to paris meme (6). Rising = big is moving to paris (+343,850 %), big is moving to paris meme (+80,400 %).

Factual note: in the US and GB, the related queries for « moving to paris » include a meme (« big is moving to paris », from Sex and the City). These rising queries appear over the same period as the rise of the term.
