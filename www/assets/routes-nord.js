var ROUTES_NORD = {
 "version": "v38-fusion",
 "date": "2026-12-08",
 "sources": [
  "routes-nord.js (base : tracé OSRM réel, 14 croisements, 46 haltes, 8 spots)",
  "routes-nord-v38.json (v38-routes-nord : 58 arrêts km par km, 8 pourvoiries, règles)",
  "Catalogue de l'appli (CATALOG, 63 691 plans d'eau) et POURVOIRIES (496 entrées, pourvoiries-v31.js)",
  "Jeu « Poissons du Québec » v0.5 (espèces désignées, rivières à saumon)"
 ],
 "rules": [
  "Non-résidents : nord du 52e parallèle, la pêche exige une pourvoirie (règle 2026, à revérifier chaque année).",
  "Territoire cri (CBJNQ) : guide obligatoire autour des communautés cries, respecter les panneaux et les lignes de trappe.",
  "Zones et limites de pêche 2026 (peche.faune.gouv.qc.ca) : à revérifier chaque année.",
  "Prix et horaires d'essence : données anciennes (2005–2013) — toujours affichés « à confirmer », jamais comme actuels.",
  "« * » = source non vérifiée (espèces). « (À confirmer) » = donnée incertaine — jamais affichée comme ouverte ou actuelle.",
  "Aucune coordonnée, espèce, prix ou fosse inventée : les coordonnées sans source sont interpolées au km le long du tracé OSRM (± ~350 m) et marquées comme telles."
 ],
 "roads": [
  {
   "id": "billy-diamond",
   "name": "Route Billy-Diamond",
   "lengthKm": 620,
   "surface": "Asphalte — entièrement pavée selon Wikivoyage (2024) ; des guides récents signalent des sections dégradées ou en gravier au nord du km 381, à vérifier sur Québec 511 avant de partir.",
   "description": "Ancienne route de la Baie-James, renommée en 2020 en l'honneur de Billy Diamond, grand chef cri. Relie Matagami (km 0) à Radisson (km 620), dans le prolongement de la route 109. Aucun village entre Matagami et Radisson, hormis des campements cris ; un seul relais avec essence (km 381). Kiosque d'enregistrement obligatoire au km 6. Zones de pêche traversées : 16 (km 0 à ~5), 17 (~5 à ~65), 22 sud (~65 à ~342), 22 nord (~342 à 620). Saison zone 22 : 1er juin au 7 septembre pour doré jaune, brochet, omble de fontaine, ouananiche, touladi et perchaude ; zone 17 : doré et brochet du 22 mai 2026 au 31 mars 2027, ombles et touladi du 24 avril au 7 septembre.",
   "fuel": "Essence à Matagami (km 0), au relais routier du km 381 (seule station sur la route) et à Radisson (km 617). Aucune autre station sur 620 km — faire le plein avant de partir et prévoir une réserve.",
   "cell": "Aucun réseau cellulaire sur la quasi-totalité du parcours entre Matagami et Radisson. Téléphones d'urgence en bordure de route (km 201, 247, 301, 444, 504). Wi-Fi public au relais du km 381.",
   "emergency": "Kiosque d'enregistrement au km 6 (inscription obligatoire). Téléphones d'urgence aux km 201, 247, 301, 444 et 504. Secours les plus proches : Matagami (sud) ou Radisson / Chisasibi (nord). Québec 511 pour l'état des routes.",
   "zones": [
    "16",
    "17",
    "22"
   ],
   "points": [
    [
     49.760267,
     -77.650453
    ],
    [
     49.773228,
     -77.614483
    ],
    [
     49.773466,
     -77.572793
    ],
    [
     49.792474,
     -77.545129
    ],
    [
     49.794762,
     -77.501927
    ],
    [
     49.800362,
     -77.463737
    ],
    [
     49.808803,
     -77.42391
    ],
    [
     49.806808,
     -77.383118
    ],
    [
     49.806511,
     -77.341588
    ],
    [
     49.818366,
     -77.30135
    ],
    [
     49.835926,
     -77.263878
    ],
    [
     49.851357,
     -77.244158
    ],
    [
     49.877816,
     -77.254916
    ],
    [
     49.898303,
     -77.229875
    ],
    [
     49.902898,
     -77.181072
    ],
    [
     49.900929,
     -77.151551
    ],
    [
     49.897785,
     -77.112796
    ],
    [
     49.923018,
     -77.099961
    ],
    [
     49.946357,
     -77.118965
    ],
    [
     49.975144,
     -77.120442
    ],
    [
     49.998621,
     -77.126814
    ],
    [
     50.025193,
     -77.127927
    ],
    [
     50.05527,
     -77.1171
    ],
    [
     50.080396,
     -77.118421
    ],
    [
     50.101883,
     -77.100363
    ],
    [
     50.131721,
     -77.086936
    ],
    [
     50.154471,
     -77.087538
    ],
    [
     50.187114,
     -77.090631
    ],
    [
     50.209276,
     -77.099618
    ],
    [
     50.230908,
     -77.092384
    ],
    [
     50.257824,
     -77.099627
    ],
    [
     50.288949,
     -77.090807
    ],
    [
     50.310007,
     -77.088411
    ],
    [
     50.337068,
     -77.080368
    ],
    [
     50.362884,
     -77.093671
    ],
    [
     50.383971,
     -77.109693
    ],
    [
     50.413021,
     -77.132317
    ],
    [
     50.429663,
     -77.14944
    ],
    [
     50.447516,
     -77.166529
    ],
    [
     50.461787,
     -77.202327
    ],
    [
     50.474282,
     -77.248078
    ],
    [
     50.480502,
     -77.28373
    ],
    [
     50.492529,
     -77.32728
    ],
    [
     50.493917,
     -77.366078
    ],
    [
     50.497026,
     -77.401065
    ],
    [
     50.503475,
     -77.443556
    ],
    [
     50.509908,
     -77.483772
    ],
    [
     50.519632,
     -77.527962
    ],
    [
     50.538395,
     -77.544339
    ],
    [
     50.566767,
     -77.548639
    ],
    [
     50.583977,
     -77.565641
    ],
    [
     50.608825,
     -77.563092
    ],
    [
     50.63475,
     -77.583787
    ],
    [
     50.650401,
     -77.60175
    ],
    [
     50.671688,
     -77.629283
    ],
    [
     50.689247,
     -77.653427
    ],
    [
     50.708533,
     -77.682769
    ],
    [
     50.732047,
     -77.687058
    ],
    [
     50.752145,
     -77.676073
    ],
    [
     50.771301,
     -77.64555
    ],
    [
     50.793144,
     -77.609801
    ],
    [
     50.813021,
     -77.609801
    ],
    [
     50.837288,
     -77.62817
    ],
    [
     50.861119,
     -77.636889
    ],
    [
     50.885147,
     -77.621133
    ],
    [
     50.905366,
     -77.646211
    ],
    [
     50.932807,
     -77.649396
    ],
    [
     50.958282,
     -77.645784
    ],
    [
     50.983311,
     -77.633458
    ],
    [
     51.005883,
     -77.618052
    ],
    [
     51.025398,
     -77.590465
    ],
    [
     51.049684,
     -77.572547
    ],
    [
     51.068856,
     -77.549398
    ],
    [
     51.096346,
     -77.546633
    ],
    [
     51.121285,
     -77.546374
    ],
    [
     51.13784,
     -77.514856
    ],
    [
     51.162633,
     -77.502323
    ],
    [
     51.180504,
     -77.467719
    ],
    [
     51.202964,
     -77.444063
    ],
    [
     51.223896,
     -77.427272
    ],
    [
     51.25091,
     -77.420116
    ],
    [
     51.273032,
     -77.403198
    ],
    [
     51.298368,
     -77.381671
    ],
    [
     51.31295,
     -77.350661
    ],
    [
     51.333688,
     -77.369305
    ],
    [
     51.349287,
     -77.40366
    ],
    [
     51.365944,
     -77.443213
    ],
    [
     51.384856,
     -77.449321
    ],
    [
     51.407102,
     -77.436881
    ],
    [
     51.429968,
     -77.454379
    ],
    [
     51.451089,
     -77.449752
    ],
    [
     51.478233,
     -77.431267
    ],
    [
     51.497652,
     -77.437943
    ],
    [
     51.520969,
     -77.459631
    ],
    [
     51.54406,
     -77.440149
    ],
    [
     51.568378,
     -77.427156
    ],
    [
     51.592619,
     -77.406713
    ],
    [
     51.614306,
     -77.396109
    ],
    [
     51.638586,
     -77.38671
    ],
    [
     51.663673,
     -77.391876
    ],
    [
     51.685691,
     -77.39113
    ],
    [
     51.709799,
     -77.376216
    ],
    [
     51.732533,
     -77.383356
    ],
    [
     51.753763,
     -77.400251
    ],
    [
     51.77438,
     -77.423713
    ],
    [
     51.799138,
     -77.420742
    ],
    [
     51.82337,
     -77.419856
    ],
    [
     51.846311,
     -77.436434
    ],
    [
     51.870737,
     -77.434982
    ],
    [
     51.89362,
     -77.418249
    ],
    [
     51.916281,
     -77.399316
    ],
    [
     51.937827,
     -77.366535
    ],
    [
     51.952903,
     -77.339084
    ],
    [
     51.973084,
     -77.315456
    ],
    [
     51.996618,
     -77.301862
    ],
    [
     52.01803,
     -77.272834
    ],
    [
     52.040592,
     -77.286555
    ],
    [
     52.053997,
     -77.291454
    ],
    [
     52.072461,
     -77.260947
    ],
    [
     52.085533,
     -77.22452
    ],
    [
     52.105479,
     -77.203771
    ],
    [
     52.129863,
     -77.218801
    ],
    [
     52.141449,
     -77.190006
    ],
    [
     52.151826,
     -77.151781
    ],
    [
     52.176544,
     -77.136913
    ],
    [
     52.202771,
     -77.111241
    ],
    [
     52.215245,
     -77.084722
    ],
    [
     52.235238,
     -77.059517
    ],
    [
     52.258532,
     -77.075497
    ],
    [
     52.269009,
     -77.105006
    ],
    [
     52.290601,
     -77.104767
    ],
    [
     52.315902,
     -77.093979
    ],
    [
     52.339648,
     -77.105663
    ],
    [
     52.365648,
     -77.108581
    ],
    [
     52.388542,
     -77.132882
    ],
    [
     52.397138,
     -77.172162
    ],
    [
     52.399916,
     -77.218744
    ],
    [
     52.395907,
     -77.255301
    ],
    [
     52.407234,
     -77.294554
    ],
    [
     52.42208,
     -77.326395
    ],
    [
     52.45077,
     -77.341986
    ],
    [
     52.471091,
     -77.345537
    ],
    [
     52.491493,
     -77.341412
    ],
    [
     52.510976,
     -77.312665
    ],
    [
     52.53105,
     -77.295951
    ],
    [
     52.553591,
     -77.301751
    ],
    [
     52.569344,
     -77.33627
    ],
    [
     52.587498,
     -77.363899
    ],
    [
     52.606674,
     -77.407959
    ],
    [
     52.625116,
     -77.410627
    ],
    [
     52.650637,
     -77.404993
    ],
    [
     52.669731,
     -77.382468
    ],
    [
     52.698856,
     -77.36135
    ],
    [
     52.718103,
     -77.346297
    ],
    [
     52.746453,
     -77.343931
    ],
    [
     52.770387,
     -77.353226
    ],
    [
     52.791284,
     -77.342621
    ],
    [
     52.802262,
     -77.305321
    ],
    [
     52.829991,
     -77.292805
    ],
    [
     52.852689,
     -77.288458
    ],
    [
     52.879477,
     -77.273213
    ],
    [
     52.896361,
     -77.261318
    ],
    [
     52.92199,
     -77.273528
    ],
    [
     52.946357,
     -77.288606
    ],
    [
     52.968204,
     -77.318138
    ],
    [
     52.991746,
     -77.322411
    ],
    [
     53.003804,
     -77.355199
    ],
    [
     53.026771,
     -77.366139
    ],
    [
     53.04416,
     -77.39946
    ],
    [
     53.069305,
     -77.402585
    ],
    [
     53.091615,
     -77.419074
    ],
    [
     53.101844,
     -77.463416
    ],
    [
     53.121738,
     -77.492546
    ],
    [
     53.135289,
     -77.470604
    ],
    [
     53.162843,
     -77.465032
    ],
    [
     53.192337,
     -77.464433
    ],
    [
     53.212961,
     -77.438641
    ],
    [
     53.228805,
     -77.417333
    ],
    [
     53.251083,
     -77.405864
    ],
    [
     53.276134,
     -77.41825
    ],
    [
     53.294774,
     -77.44364
    ],
    [
     53.320875,
     -77.443201
    ],
    [
     53.345689,
     -77.473372
    ],
    [
     53.362997,
     -77.502249
    ],
    [
     53.372494,
     -77.526777
    ],
    [
     53.395876,
     -77.546273
    ],
    [
     53.412562,
     -77.568196
    ],
    [
     53.429274,
     -77.593553
    ],
    [
     53.456154,
     -77.585361
    ],
    [
     53.479824,
     -77.603188
    ],
    [
     53.49966,
     -77.62698
    ],
    [
     53.521485,
     -77.6423
    ],
    [
     53.536988,
     -77.674626
    ],
    [
     53.558611,
     -77.667829
    ],
    [
     53.583207,
     -77.683544
    ],
    [
     53.605888,
     -77.685193
    ],
    [
     53.626054,
     -77.691327
    ],
    [
     53.640885,
     -77.720978
    ],
    [
     53.671437,
     -77.738221
    ],
    [
     53.689787,
     -77.742884
    ],
    [
     53.716845,
     -77.747314
    ],
    [
     53.727483,
     -77.70977
    ],
    [
     53.733187,
     -77.656135
    ],
    [
     53.741099,
     -77.620328
    ],
    [
     53.753966,
     -77.580508
    ],
    [
     53.772367,
     -77.586362
    ],
    [
     53.782384,
     -77.607326
    ],
    [
     53.793953,
     -77.630698
    ],
    [
     53.795031,
     -77.637055
    ]
   ],
   "crossings": [
    {
     "river": "Rivière Bell",
     "km": 2,
     "lat": 49.76976,
     "lon": -77.62735,
     "species": [
      "Doré jaune*",
      "Grand brochet*",
      "Meunier noir*",
      "Meunier rouge*",
      "Perchaude*",
      "Saumon atlantique"
     ],
     "shore": "Halte routière près du pont, côté ouest (voisin du golf de Matagami). Pêche du bord possible près du pont.",
     "pools": [
      {
       "name": "Fosse au pied du pont, rive ouest",
       "lat": 49.76976,
       "lon": -77.62735,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Poissons du Québec v0.5 (saumon)"
      }
     ],
     "notes": "Saumon atlantique : rivière à saumon désignée selon le jeu « Poissons du Québec » v0.5 (présence à confirmer).",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Poissons du Québec v0.5 (saumon)"
    },
    {
     "river": "Rivière Waswanipi",
     "km": 37,
     "lat": 49.8855,
     "lon": -77.25057,
     "species": [
      "Doré jaune*",
      "Grand brochet*",
      "Touladi*",
      "Esturgeon jaune*",
      "Grand corégone*",
      "Perchaude*"
     ],
     "shore": "Jonction du chemin du Camping du Lac Matagami. Pêche du bord possible près du pont. Mise à l'eau.",
     "pools": [],
     "notes": "Aucune liste d'espèces publiée trouvée pour la rivière elle-même ; le lac Waswanipi voisin contient doré jaune, grand brochet, perchaude et esturgeon jaune (catalogue de l'appli).",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Allons pêcher) (lac Waswanipi) ; Réserve aquatique projetée du Lac-Waswanipi (MDDEP 2018)"
    },
    {
     "river": "Rivière Canet",
     "km": 49,
     "lat": 49.90557,
     "lon": -77.10759,
     "species": [],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "Aucune liste d'espèces publiée trouvée pour cette rivière.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "river": "Rivière Muskeg",
     "km": 99,
     "lat": 50.3353,
     "lon": -77.08017,
     "species": [],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "Aucune liste d'espèces publiée trouvée pour cette rivière.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "river": "Rivière Broadback",
     "km": 232,
     "lat": 51.1872,
     "lon": -77.46573,
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Esturgeon jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Laquaiche argentée*",
      "Meunier noir*",
      "Meunier rouge*",
      "Omble de fontaine*"
     ],
     "shore": "Halte routière au pont. Pêche du bord possible près du pont.",
     "pools": [
      {
       "name": "Fosse au pied du pont",
       "lat": 51.1872,
       "lon": -77.46573,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Pourvoirie de la rivière Broadback (grandquebec.com)"
      }
     ],
     "notes": "Pourvoirie Broadback (doré jaune et grand brochet) dans le secteur. Pêche à la mouche seulement en rivière.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Pourvoirie de la rivière Broadback (grandquebec.com)"
    },
    {
     "river": "Rivière Rupert",
     "km": 257,
     "lat": 51.35528,
     "lon": -77.4285,
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Esturgeon jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*",
      "Omble de fontaine",
      "Touladi*"
     ],
     "shore": "Halte routière aménagée sur la rive est, face aux rapides Kaumwakweyuch et au pont haubané. Terrain de camping de la rivière Rupert accessible par un chemin vers le nord ; tables de pique-nique au lac Mezières. Mise à l'eau.",
     "pools": [
      {
       "name": "Rapides Kaumwakweyuch",
       "lat": 51.35381,
       "lon": -77.42393,
       "notes": "Rapides sous le pont haubané, face à la halte (rive est). Coordonnées publiées par Wikivoyage (point OSM).",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; EIE Troilus (IAAC) ; Camp Louis Jolliet ; bilan Hydro-Québec Eastmain-Sarcelle-Rupert 2016"
      },
      {
       "name": "Fosse au pied du pont, rive est",
       "lat": 51.35381,
       "lon": -77.42393,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; EIE Troilus (IAAC) ; Camp Louis Jolliet ; bilan Hydro-Québec Eastmain-Sarcelle-Rupert 2016"
      }
     ],
     "notes": "Omble de fontaine : inventaires de terrain du bassin de la Rupert (EIE du projet minier Troilus, IAAC) et Guide de consommation (site Évacuateur de crue). Coordonnées du pont publiées par Wikivoyage ; l'interpolation au km 257 donne un point à ~350 m. Belvédère. Arrêt recommandé. Fosse/rapides au pied du pont.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; EIE Troilus (IAAC) ; Camp Louis Jolliet ; bilan Hydro-Québec Eastmain-Sarcelle-Rupert 2016"
    },
    {
     "river": "Rivière Pontax III",
     "km": 294,
     "lat": 51.63832,
     "lon": -77.38702,
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Esturgeon jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*",
      "Meunier rouge*",
      "Omble de fontaine*"
     ],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "La rivière Pontax est traversée 3 fois par la route (km 294, 307 et 312) — même rivière, trois ponts. Table mandow.ca : Pontax I/II/III aux km 294/301/314 (numérotation et km différents de Wikivoyage 294/307/312) — à confirmer.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP)"
    },
    {
     "river": "Rivière Pontax I",
     "km": 307,
     "lat": 51.73764,
     "lon": -77.39152,
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Esturgeon jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*",
      "Meunier rouge*",
      "Omble de fontaine*"
     ],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "La rivière Pontax est traversée 3 fois par la route (km 294, 307 et 312) — même rivière, trois ponts. Table mandow.ca : Pontax I/II/III aux km 294/301/314 (numérotation et km différents de Wikivoyage 294/307/312) — à confirmer.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP)"
    },
    {
     "river": "Rivière Pontax II",
     "km": 312,
     "lat": 51.77428,
     "lon": -77.42365,
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Esturgeon jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*",
      "Meunier rouge*",
      "Omble de fontaine*"
     ],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "La rivière Pontax est traversée 3 fois par la route (km 294, 307 et 312) — même rivière, trois ponts. Table mandow.ca : Pontax I/II/III aux km 294/301/314 (numérotation et km différents de Wikivoyage 294/307/312) — à confirmer.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP)"
    },
    {
     "river": "Rivière Jolicœur",
     "km": 326,
     "lat": 51.8869,
     "lon": -77.42801,
     "species": [],
     "shore": "Pêche du bord possible près du pont (aucune halte aménagée).",
     "pools": [],
     "notes": "Aucune liste d'espèces publiée trouvée pour cette rivière. Carpe commune observée (espèce exotique, jeu « Poissons du Québec » v0.5 S07) — pas une espèce à pêcher.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "river": "Rivière Eastmain",
     "km": 395,
     "lat": 52.33108,
     "lon": -77.09866,
     "species": [
      "Grand corégone*",
      "Doré jaune*",
      "Grand brochet*",
      "Meunier rouge*",
      "Esturgeon jaune*",
      "Meunier noir*",
      "Cisco de lac*"
     ],
     "shore": "Halte de la Rivière Eastmain au pont. Pêche du bord possible près du pont.",
     "pools": [
      {
       "name": "Fosse au pied du pont",
       "lat": 52.33108,
       "lon": -77.09866,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Frayères PK 203/207, suivi Hydro-Québec 2012"
      }
     ],
     "notes": "Belvédère, plus beau pont de la route. Débit réduit par la dérivation. Frayères PK 203/207.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Frayères PK 203/207, suivi Hydro-Québec 2012"
    },
    {
     "river": "Rivière Opinaca",
     "km": 411,
     "lat": 52.39544,
     "lon": -77.2548,
     "species": [
      "Grand corégone*"
     ],
     "shore": "Halte routière sur la rive est, près du pont. Route forestière vers le nord-est jusqu'à l'aérodrome Opinaca et au barrage (Poste Mukeg).",
     "pools": [
      {
       "name": "Fosse au pied du pont, rive est",
       "lat": 52.39544,
       "lon": -77.2548,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; terrespubliquesquebec.com (réservoir)"
      }
     ],
     "notes": "Le réservoir Opinaca voisin (doré jaune, grand brochet, grand corégone, meunier rouge) est accessible par la route forestière ; camping rustique (10 sites, latrines, foyers) au réservoir.",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; terrespubliquesquebec.com (réservoir)"
    },
    {
     "river": "Rivière Beaver",
     "km": 552,
     "lat": 53.37239,
     "lon": -77.52676,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "river": "Rivière East Beaver",
     "km": 561,
     "lat": 53.42919,
     "lon": -77.59352,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    }
   ],
   "halts": [
    {
     "name": "Halte de la Rivière Bell",
     "km": 2,
     "lat": 49.76976,
     "lon": -77.62735,
     "services": [],
     "notes": "Halte routière voisin du golf, en bordure du pont (côté ouest).",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Kiosque d'enregistrement",
     "km": 6,
     "lat": 49.77323,
     "lon": -77.57368,
     "services": [],
     "notes": "Inscription obligatoire au registre (sécurité). Arche routière. Cartes des haltes et campings disponibles. Jonction de la route forestière R-1005 vers Lebel-sur-Quévillon (106 km). S'enregistrer, cartes, inscription visite centrales Robert-Bourassa / LG-1. Ouvert 24 h.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte routière",
     "km": 135,
     "lat": 50.50226,
     "lon": -77.44045,
     "services": [],
     "notes": "Halte routière municipale saisonnière.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 201,
     "lat": 50.95823,
     "lon": -77.64578,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte de la Rivière Broadback",
     "km": 232,
     "lat": 51.1872,
     "lon": -77.46573,
     "services": [],
     "notes": "Halte routière au pont de la rivière Broadback.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Jonction Waskaganish",
     "km": 237,
     "lat": 51.22364,
     "lon": -77.42728,
     "services": [],
     "notes": "Route vers Waskaganish (102 km). Halte routière.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 247,
     "lat": 51.30307,
     "lon": -77.37475,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte de la Rivière Rupert",
     "km": 257,
     "lat": 51.35528,
     "lon": -77.4285,
     "services": [
      "tables de pique-nique",
      "camping"
     ],
     "notes": "Halte sur la rive est, face aux rapides Kaumwakweyuch et au pont haubané. Terrain de camping de la rivière Rupert à proximité (chemin vers le nord) ; tables de pique-nique au lac Mezières.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte des Passages",
     "km": 275,
     "lat": 51.48929,
     "lon": -77.43307,
     "services": [],
     "notes": "Jonction avec la route du Nord vers Nemaska (117 km) et Chibougamau (440 km). 424 km de gravier vers Chibougamau via Nemaska (117 km).",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 301,
     "lat": 51.69458,
     "lon": -77.38933,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte du Lac Mirabelli",
     "km": 323,
     "lat": 51.86201,
     "lon": -77.43373,
     "services": [],
     "notes": "Halte au bord du lac Mirabelli. Mise à l'eau ; pêche du bord.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Jonction Eastmain",
     "km": 351,
     "lat": 52.05382,
     "lon": -77.29264,
     "services": [],
     "notes": "Route vers Eastmain (103 km). Village cri d'Eastmain à 103 km.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Relais routier municipal",
     "km": 381,
     "lat": 52.23516,
     "lon": -77.05957,
     "services": [
      "essence",
      "repas",
      "dépanneur",
      "eau potable",
      "hébergement",
      "toilettes",
      "wifi"
     ],
     "notes": "Seule station-service sur les 620 km de la route. Denrées de base, eau potable, repas. Wi-Fi public selon les guides récents. SEUL service sur 620 km. Essence 24 h, mécanique 7 h-18 h, premiers soins 24 h (horaires du vieux guide — à confirmer). Tél. 819 638-7948 (à confirmer).",
     "source": "Wikivoyage — Route Billy-Diamond (km) ; guides de voyage Baie-James 2026"
    },
    {
     "name": "Halte de la Rivière Eastmain",
     "km": 395,
     "lat": 52.33108,
     "lon": -77.09866,
     "services": [],
     "notes": "Halte au pont de la rivière Eastmain.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte de la Rivière Opinaca",
     "km": 411,
     "lat": 52.39544,
     "lon": -77.2548,
     "services": [],
     "notes": "Halte sur la rive est, près du pont.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte de la chaine de lacs",
     "km": 440,
     "lat": 52.58128,
     "lon": -77.35243,
     "services": [],
     "notes": "Halte routière. Mise à l'eau.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 444,
     "lat": 52.60075,
     "lon": -77.39864,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte du Vieux Comptoir",
     "km": 467,
     "lat": 52.78463,
     "lon": -77.35397,
     "services": [],
     "notes": "Halte routière. Belvédère. Ponceau 80 m x 16 m.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte du Lac Biron",
     "km": 503,
     "lat": 53.03384,
     "lon": -77.39059,
     "services": [],
     "notes": "Halte routière municipale saisonnière.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 504,
     "lat": 53.04092,
     "lon": -77.39892,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte du chemin de Wemindji",
     "km": 518,
     "lat": 53.13178,
     "lon": -77.48438,
     "services": [],
     "notes": "Halte routière municipale saisonnière. Jonction de la route vers Wemindji (96 km). Village cri de Wemindji à 96 km.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Halte du Lac Yasinski",
     "km": 542,
     "lat": 53.31084,
     "lon": -77.44282,
     "services": [],
     "notes": "Halte au bord du lac Yasinski.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Jonction Transtaïga",
     "km": 544,
     "lat": 53.32732,
     "lon": -77.44954,
     "services": [],
     "notes": "Départ de la route Transtaïga vers l'est (666 km jusqu'au réservoir Caniapiscau). Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Halte de la Rivière Castor",
     "km": 561,
     "lat": 53.42919,
     "lon": -77.59352,
     "services": [],
     "notes": "Halte routière municipale saisonnière, nommée d'après la rivière Castor voisine ; traversée de la rivière par la route non confirmée dans les sources consultées. La table mandow.ca indique aussi la traversée de la rivière East Beaver à ce km (nouveau croisement créé).",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Camping des Pins",
     "km": 582,
     "lat": 53.58093,
     "lon": -77.68085,
     "services": [
      "camping"
     ],
     "notes": "Terrain de camping. Wikivoyage le situe « près du pont de la rivière Pontax II » — incohérent avec le pont Pontax II au km 312 ; à confirmer.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Camp Cri",
     "km": 584,
     "lat": 53.59664,
     "lon": -77.67744,
     "services": [
      "hébergement"
     ],
     "notes": "Gîte touristique.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Camp Cri — Lac Noisette",
     "km": 586,
     "lat": 53.60925,
     "lon": -77.69282,
     "services": [
      "hébergement"
     ],
     "notes": "Lac Noisette ouvert à la baignade.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Aéroport Radisson Grande-Rivière",
     "km": 590,
     "lat": 53.63247,
     "lon": -77.71524,
     "services": [],
     "notes": "Vols commerciaux et cargo (Air Inuit) ; vols nolisés pour Hydro-Québec.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Aéroport LG-2",
     "km": 598,
     "lat": 53.69854,
     "lon": -77.74529,
     "services": [
      "essence"
     ],
     "notes": "Essence lun-ven 7 h-17 h, sam 7 h 30-11 h 30 (ancien — à confirmer). Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Jonction Chisasibi",
     "km": 600,
     "lat": 53.7162,
     "lon": -77.74699,
     "services": [],
     "notes": "Route vers Chisasibi (90 km). Route asphaltée vers Chisasibi (90 km).",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Jonction Radisson",
     "km": 617,
     "lat": 53.77589,
     "lon": -77.59578,
     "services": [
      "essence"
     ],
     "notes": "Accès à Radisson (5 km via l'avenue des Groseillers) : essence, épicerie, hébergement, camping. SQ, bureaux de la faune, centre d'information.",
     "source": "Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Centrales Robert-Bourassa et LG-2",
     "km": 620,
     "lat": 53.79216,
     "lon": -77.61675,
     "services": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    }
   ],
   "spots": [
    {
     "name": "Lac Matagami — Camping / Pourvoirie du Lac Matagami",
     "lat": 49.8864,
     "lon": -77.6634,
     "water": "Lac Matagami",
     "species": [
      "Doré jaune",
      "Grand brochet",
      "Perchaude",
      "Esturgeon jaune",
      "Touladi*",
      "Grand corégone*"
     ],
     "access": "Pourvoirie et camping au bord du lac (Matagami), emplacements VR, accès direct par la route.",
     "notes": "Dernière épicerie et dernière essence avant Radisson. Coordonnées du lac (catalogue de l'appli). Camping 70 sites, plage surveillée, mi-juin à fête du Travail. Mise à l'eau.",
     "source": "Catalogue de l'appli (Allons pêcher) ; guides de voyage Baie-James 2026"
    },
    {
     "name": "Réservoir Opinaca — camping rustique",
     "lat": 52.4723,
     "lon": -76.3474,
     "water": "Réservoir Opinaca",
     "species": [
      "Doré jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier rouge*"
     ],
     "access": "10 sites de bivouac rustiques (latrines, foyers, bois à prévoir), accessibles par chemin de service depuis le km 411 de la Billy-Diamond.",
     "notes": "Coordonnées du réservoir (catalogue de l'appli) ; l'emplacement exact du camping n'est pas publié — à confirmer sur place.",
     "source": "Catalogue de l'appli (Guide de consommation MELCCFP) ; terrespubliquesquebec.com ; guides de voyage Baie-James 2026"
    },
    {
     "name": "Réservoir Robert-Bourassa — belvédère du dévidoir",
     "lat": 53.78741,
     "lon": -77.46843,
     "water": "Réservoir Robert-Bourassa",
     "species": [
      "Doré jaune",
      "Grand brochet",
      "Touladi",
      "Omble de fontaine",
      "Grand corégone"
     ],
     "access": "Belvédère aménagé en fin de route, face au dévidoir du réservoir (vue sur la vallée de la Grande Rivière).",
     "notes": "Coordonnées du point de vue publiées par Wikivoyage. Pêche du bord depuis le belvédère non documentée.",
     "source": "Catalogue de l'appli (Allons pêcher) ; Wikivoyage — Route Billy-Diamond (km)"
    },
    {
     "name": "Lac Gull et rivière Waswanipi",
     "km": 48,
     "lat": 49.89759,
     "lon": -77.11323,
     "water": "Lac Gull et rivière Waswanipi",
     "species": [
      "Doré jaune*",
      "Grand brochet*",
      "Touladi*",
      "Esturgeon jaune*"
     ],
     "access": "Mise à l'eau. Accessible depuis la route (km 48).",
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; Réserve aquatique Lac-Waswanipi (MDDEP 2018) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Ouescapis",
     "km": 80,
     "lat": 50.17113,
     "lon": -77.08408,
     "water": "Lac Ouescapis",
     "species": [
      "Doré jaune",
      "Grand brochet",
      "Cisco de lac",
      "Méné à tache noire",
      "Méné émeraude",
      "Meunier noir"
     ],
     "access": "Mise à l'eau. Accessible depuis la route (km 80).",
     "notes": " Coordonnées interpolées par km, ~350 m. Espèces DÉJÀ sur la fiche du plan d'eau (v2.2, inventaires MFFP) — non remises dans les ajouts.",
     "source": "Dossier v38 (table km par km) ; Inventaires MFFP (jeu Poissons du Québec v0.5, S18) — déjà en v2.2 ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Rodayer",
     "km": 189,
     "lat": 50.86038,
     "lon": -77.63731,
     "water": "Lac Rodayer",
     "species": [
      "Doré jaune*",
      "Doré noir*",
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*"
     ],
     "access": "Accessible depuis la route (km 189).",
     "notes": " Coordonnées interpolées par km, ~350 m. Espèces selon le catalogue de l'appli (déjà sur la fiche) — non mentionnées dans le dossier v38.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Mézière",
     "km": 255,
     "lat": 51.34876,
     "lon": -77.40175,
     "water": "Lac Mézière",
     "species": [],
     "access": "Mise à l'eau. Accessible depuis la route (km 255).",
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Des Saules",
     "km": 372,
     "lat": 52.17537,
     "lon": -77.13882,
     "water": "Lac Des Saules",
     "species": [],
     "access": "Mise à l'eau. Accessible depuis la route (km 372).",
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Miron",
     "km": 503,
     "lat": 53.03384,
     "lon": -77.39059,
     "water": "Lac Miron",
     "species": [],
     "access": "Mise à l'eau. Accessible depuis la route (km 503).",
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Lac Yasinski",
     "km": 542,
     "lat": 53.31084,
     "lon": -77.44282,
     "water": "Lac Yasinski",
     "species": [
      "Doré jaune*"
     ],
     "access": "Accessible depuis la route (km 542).",
     "notes": "Belvédère. Un des plus importants lieux de fraie du doré au Canada.",
     "source": "Dossier v38 (table km par km) ; mandow.ca ; coordonnées de la halte du même nom (km 542)"
    }
   ],
   "rules": [
    "Zone 17 (Matagami) puis zone 22 au nord du km 395 environ — limites 2026 à revérifier chaque année (peche.faune.gouv.qc.ca).",
    "Territoire cri (CBJNQ) : guide obligatoire autour des communautés, respecter les panneaux et les lignes de trappe.",
    "Surface : pavée selon Wikivoyage ; guides 2026 signalent du gravier et des sections dégradées au nord du km 381 — vérifier Québec 511 avant de partir.",
    "Essence : relais km 381 (24 h) — seul service sur la route. Prix/horaires à confirmer (données 2005–2013).",
    "Cellulaire : aucun signal sur la majeure partie de la route ; téléphones SOS aux km 23, 100, 130, 205, 351, 407, 412, 467, 500, 550, 600.",
    "Enregistrement : kiosque au km 6 (ouvert 24 h) — inscription obligatoire pour les visites de centrales."
   ]
  },
  {
   "id": "transtaiga",
   "name": "Route Transtaïga",
   "lengthKm": 666,
   "surface": "Gravier sur toute sa longueur ; déneigée et entretenue même en hiver. Exigeante pour les pneus — roue de secours et kit anticrevaison indispensables.",
   "description": "Route de gravier de 579 km de la jonction avec la Billy-Diamond (km 544) jusqu'à Brisay, puis 84 km de route forestière jusqu'à Caniapiscau (total 666 km). Caniapiscau est le point le plus éloigné de toute ville par la route au Québec. Aucun commerce ni service sauf la Pourvoirie Mirage (km 358). La route passe le long des réservoirs Robert-Bourassa, La Grande-3, La Grande-4, Laforge-1 et Laforge-2, du lac Sakami et du réservoir de Caniapiscau. Zone de pêche 22 nord sur tout le parcours (la limite de la zone 23 est à l'est du méridien 69°30' O). Saison zone 22 : 1er juin au 7 septembre pour doré jaune, brochet, omble de fontaine, ouananiche, touladi et perchaude. Cinq traversées de rivières nommées sont documentées sur cette route (Sakami km 59, De Pontois km 203, Asatawasach km 243, La Grande Rivière km 358, rivières sans nom km 457/516/521) ; la jonction se situe entre la rivière au Castor (nord) et la rivière des Peupliers (sud).",
   "fuel": "Essence seulement à la Pourvoirie Mirage (km 358). Aucune autre station entre la jonction (km 0) et Caniapiscau (km 666) — faire le plein à chaque occasion et prévoir des bidons de réserve.",
   "cell": "Aucun réseau cellulaire sur toute la route. Téléphone d'urgence au km 23. Téléphone satellite recommandé.",
   "emergency": "Aucun service d'urgence sur la route. Téléphone d'urgence au km 23. Aéroports (La Grande-3 km 94, Fontanges km 526, Lac Pau km 661) desservis par Hydro-Québec / Air Inuit. Prévenir quelqu'un de son itinéraire ; autonomie complète requise (eau, nourriture, essence, trousse de premiers soins, vêtements chauds).",
   "zones": [
    "22"
   ],
   "points": [
    [
     53.327319,
     -77.449534
    ],
    [
     53.327842,
     -77.404658
    ],
    [
     53.331648,
     -77.368244
    ],
    [
     53.329764,
     -77.318935
    ],
    [
     53.334394,
     -77.280215
    ],
    [
     53.342252,
     -77.239335
    ],
    [
     53.3472,
     -77.197156
    ],
    [
     53.353752,
     -77.152261
    ],
    [
     53.36043,
     -77.104195
    ],
    [
     53.362261,
     -77.070566
    ],
    [
     53.371757,
     -77.029659
    ],
    [
     53.382043,
     -76.984291
    ],
    [
     53.389928,
     -76.946922
    ],
    [
     53.397021,
     -76.910151
    ],
    [
     53.420827,
     -76.897633
    ],
    [
     53.438341,
     -76.868341
    ],
    [
     53.442161,
     -76.824481
    ],
    [
     53.457768,
     -76.793968
    ],
    [
     53.469152,
     -76.750887
    ],
    [
     53.476786,
     -76.693435
    ],
    [
     53.484844,
     -76.669634
    ],
    [
     53.501974,
     -76.627696
    ],
    [
     53.510168,
     -76.587865
    ],
    [
     53.515229,
     -76.549092
    ],
    [
     53.531027,
     -76.514244
    ],
    [
     53.543684,
     -76.473675
    ],
    [
     53.549633,
     -76.42931
    ],
    [
     53.554529,
     -76.382275
    ],
    [
     53.567699,
     -76.312161
    ],
    [
     53.568743,
     -76.299849
    ],
    [
     53.569396,
     -76.254065
    ],
    [
     53.570428,
     -76.212802
    ],
    [
     53.570516,
     -76.158152
    ],
    [
     53.564874,
     -76.121768
    ],
    [
     53.551244,
     -76.091414
    ],
    [
     53.522624,
     -76.079653
    ],
    [
     53.503053,
     -76.04812
    ],
    [
     53.485987,
     -76.03076
    ],
    [
     53.459949,
     -76.018632
    ],
    [
     53.445312,
     -75.990779
    ],
    [
     53.439266,
     -75.949433
    ],
    [
     53.435949,
     -75.910946
    ],
    [
     53.433274,
     -75.868106
    ],
    [
     53.431111,
     -75.825751
    ],
    [
     53.43269,
     -75.784271
    ],
    [
     53.439624,
     -75.741983
    ],
    [
     53.4369,
     -75.697418
    ],
    [
     53.44357,
     -75.657242
    ],
    [
     53.453161,
     -75.61228
    ],
    [
     53.466165,
     -75.569364
    ],
    [
     53.470853,
     -75.533758
    ],
    [
     53.472871,
     -75.485178
    ],
    [
     53.48167,
     -75.451103
    ],
    [
     53.474161,
     -75.401214
    ],
    [
     53.47374,
     -75.363985
    ],
    [
     53.485833,
     -75.325812
    ],
    [
     53.493314,
     -75.284248
    ],
    [
     53.488494,
     -75.243614
    ],
    [
     53.480804,
     -75.19861
    ],
    [
     53.472718,
     -75.158206
    ],
    [
     53.4819,
     -75.106707
    ],
    [
     53.486601,
     -75.073158
    ],
    [
     53.493908,
     -75.029202
    ],
    [
     53.49588,
     -74.983755
    ],
    [
     53.501908,
     -74.938836
    ],
    [
     53.508168,
     -74.901722
    ],
    [
     53.524949,
     -74.868575
    ],
    [
     53.536574,
     -74.82831
    ],
    [
     53.543329,
     -74.786747
    ],
    [
     53.553516,
     -74.745795
    ],
    [
     53.554434,
     -74.701721
    ],
    [
     53.549589,
     -74.662045
    ],
    [
     53.544171,
     -74.609903
    ],
    [
     53.546428,
     -74.577674
    ],
    [
     53.552152,
     -74.535252
    ],
    [
     53.550839,
     -74.483517
    ],
    [
     53.562463,
     -74.453198
    ],
    [
     53.579309,
     -74.421977
    ],
    [
     53.590898,
     -74.382931
    ],
    [
     53.591444,
     -74.343607
    ],
    [
     53.607274,
     -74.309731
    ],
    [
     53.61681,
     -74.266968
    ],
    [
     53.616457,
     -74.228599
    ],
    [
     53.619667,
     -74.186122
    ],
    [
     53.63308,
     -74.150931
    ],
    [
     53.635266,
     -74.11168
    ],
    [
     53.63213,
     -74.068438
    ],
    [
     53.638758,
     -74.017832
    ],
    [
     53.643426,
     -73.982345
    ],
    [
     53.646741,
     -73.94014
    ],
    [
     53.646727,
     -73.894047
    ],
    [
     53.654022,
     -73.853851
    ],
    [
     53.664236,
     -73.8133
    ],
    [
     53.676932,
     -73.765418
    ],
    [
     53.685855,
     -73.738581
    ],
    [
     53.706804,
     -73.711966
    ],
    [
     53.731436,
     -73.692363
    ],
    [
     53.754457,
     -73.686018
    ],
    [
     53.776573,
     -73.65878
    ],
    [
     53.792864,
     -73.631837
    ],
    [
     53.815567,
     -73.621548
    ],
    [
     53.83016,
     -73.587006
    ],
    [
     53.833341,
     -73.538389
    ],
    [
     53.830509,
     -73.497034
    ],
    [
     53.823927,
     -73.451115
    ],
    [
     53.81479,
     -73.407731
    ],
    [
     53.806977,
     -73.369837
    ],
    [
     53.804944,
     -73.325436
    ],
    [
     53.782906,
     -73.316352
    ],
    [
     53.77203,
     -73.291783
    ],
    [
     53.773977,
     -73.25
    ],
    [
     53.764462,
     -73.211823
    ],
    [
     53.772213,
     -73.167732
    ],
    [
     53.781486,
     -73.123872
    ],
    [
     53.786018,
     -73.082235
    ],
    [
     53.789064,
     -73.041483
    ],
    [
     53.787334,
     -72.999332
    ],
    [
     53.776674,
     -72.95878
    ],
    [
     53.770925,
     -72.91713
    ],
    [
     53.776352,
     -72.878465
    ],
    [
     53.795333,
     -72.857542
    ],
    [
     53.810712,
     -72.823262
    ],
    [
     53.82799,
     -72.775606
    ],
    [
     53.825757,
     -72.75
    ],
    [
     53.843008,
     -72.709754
    ],
    [
     53.85079,
     -72.673225
    ],
    [
     53.863591,
     -72.640189
    ],
    [
     53.871451,
     -72.609651
    ],
    [
     53.88505,
     -72.57245
    ],
    [
     53.897071,
     -72.532448
    ],
    [
     53.915286,
     -72.502191
    ],
    [
     53.923945,
     -72.461115
    ],
    [
     53.922866,
     -72.415253
    ],
    [
     53.918769,
     -72.379525
    ],
    [
     53.922669,
     -72.332134
    ],
    [
     53.932128,
     -72.296142
    ],
    [
     53.933276,
     -72.250318
    ],
    [
     53.945646,
     -72.207734
    ],
    [
     53.955097,
     -72.176249
    ],
    [
     53.967646,
     -72.141666
    ],
    [
     53.979572,
     -72.094239
    ],
    [
     53.982523,
     -72.055059
    ],
    [
     53.982122,
     -72.005672
    ],
    [
     53.996565,
     -71.980127
    ],
    [
     53.998583,
     -71.932117
    ],
    [
     54.008897,
     -71.897286
    ],
    [
     54.026726,
     -71.859641
    ],
    [
     54.03154,
     -71.822039
    ],
    [
     54.048059,
     -71.7823
    ],
    [
     54.060132,
     -71.751283
    ],
    [
     54.08109,
     -71.724514
    ],
    [
     54.092726,
     -71.692049
    ],
    [
     54.100644,
     -71.652035
    ],
    [
     54.109152,
     -71.614029
    ],
    [
     54.13418,
     -71.60707
    ],
    [
     54.151916,
     -71.576303
    ],
    [
     54.165808,
     -71.539312
    ],
    [
     54.179833,
     -71.501103
    ],
    [
     54.20015,
     -71.472222
    ],
    [
     54.227319,
     -71.45433
    ],
    [
     54.246449,
     -71.44244
    ],
    [
     54.262623,
     -71.409638
    ],
    [
     54.269795,
     -71.366337
    ],
    [
     54.296701,
     -71.330788
    ],
    [
     54.3269,
     -71.299526
    ],
    [
     54.335045,
     -71.291119
    ],
    [
     54.358463,
     -71.280823
    ],
    [
     54.377309,
     -71.295181
    ],
    [
     54.400783,
     -71.297962
    ],
    [
     54.424318,
     -71.28461
    ],
    [
     54.452197,
     -71.300625
    ],
    [
     54.475189,
     -71.300674
    ],
    [
     54.498491,
     -71.264504
    ],
    [
     54.51267,
     -71.253642
    ],
    [
     54.533615,
     -71.226462
    ],
    [
     54.550355,
     -71.194299
    ],
    [
     54.557474,
     -71.156872
    ],
    [
     54.562564,
     -71.113039
    ],
    [
     54.57133,
     -71.069397
    ],
    [
     54.579917,
     -71.025402
    ],
    [
     54.586582,
     -70.981285
    ],
    [
     54.577158,
     -70.933489
    ],
    [
     54.576401,
     -70.899112
    ],
    [
     54.565588,
     -70.859749
    ],
    [
     54.536218,
     -70.823013
    ],
    [
     54.520778,
     -70.795719
    ],
    [
     54.525958,
     -70.76688
    ],
    [
     54.519582,
     -70.721733
    ],
    [
     54.515397,
     -70.675728
    ],
    [
     54.497439,
     -70.656399
    ],
    [
     54.488882,
     -70.600368
    ],
    [
     54.472949,
     -70.5805
    ],
    [
     54.455214,
     -70.567866
    ],
    [
     54.444921,
     -70.532526
    ],
    [
     54.440473,
     -70.496685
    ],
    [
     54.434704,
     -70.453447
    ],
    [
     54.44679,
     -70.421154
    ],
    [
     54.461815,
     -70.393862
    ],
    [
     54.480382,
     -70.365585
    ],
    [
     54.48725,
     -70.34095
    ],
    [
     54.504216,
     -70.311715
    ],
    [
     54.524732,
     -70.324402
    ],
    [
     54.551962,
     -70.300569
    ],
    [
     54.569208,
     -70.290144
    ],
    [
     54.595523,
     -70.289425
    ],
    [
     54.608428,
     -70.328971
    ],
    [
     54.630416,
     -70.322881
    ],
    [
     54.651819,
     -70.33983
    ],
    [
     54.667148,
     -70.310433
    ],
    [
     54.680175,
     -70.276486
    ],
    [
     54.700007,
     -70.244172
    ],
    [
     54.725082,
     -70.234814
    ],
    [
     54.729549,
     -70.198208
    ],
    [
     54.749285,
     -70.170227
    ],
    [
     54.775423,
     -70.148293
    ],
    [
     54.780524,
     -70.106178
    ],
    [
     54.785498,
     -70.047265
    ],
    [
     54.792043,
     -70.02717
    ],
    [
     54.79375,
     -69.971578
    ],
    [
     54.805156,
     -69.94228
    ],
    [
     54.820351,
     -69.907049
    ],
    [
     54.82535,
     -69.866465
    ],
    [
     54.838786,
     -69.831269
    ],
    [
     54.854875,
     -69.819447
    ]
   ],
   "crossings": [
    {
     "river": "Rivière Sakami",
     "km": 59,
     "lat": 53.47904,
     "lon": -76.68087,
     "species": [],
     "shore": "Pont avec vue sur le lac Sakami. Jonction du chemin du camping du lac Sakami à 3 km (km 56).",
     "pools": [
      {
       "name": "Fosse au pied du pont",
       "lat": 53.47904,
       "lon": -76.68087,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Transtaïga (km) ; Catalogue de l'appli (Allons pêcher) (lac Sakami)"
      },
      {
       "name": "Rapides de l'exutoire Sakami (visibles au nord)",
       "lat": 53.47904,
       "lon": -76.68087,
       "notes": "Point de vue — pas de pêche documentée.",
       "source": "Wikivoyage — Route Transtaïga (km) ; Catalogue de l'appli (Allons pêcher) (lac Sakami)"
      }
     ],
     "notes": "Aucune liste d'espèces publiée trouvée pour la rivière elle-même ; le lac Sakami voisin contient cisco de lac, doré jaune, grand brochet, grand corégone et lotte (catalogue de l'appli). Exutoire : rapides visibles au nord, point de vue.",
     "source": "Wikivoyage — Route Transtaïga (km) ; Catalogue de l'appli (Allons pêcher) (lac Sakami)"
    },
    {
     "river": "Rivière De Pontois",
     "km": 203,
     "lat": 53.54367,
     "lon": -74.80297,
     "species": [],
     "shore": "Pont et halte de la Pontois, située au fond d'une baie. Mise à l'eau.",
     "pools": [
      {
       "name": "Fosse au pied du pont",
       "lat": 53.54367,
       "lon": -74.80297,
       "notes": "emplacement approximatif (au pied du pont)",
       "source": "Wikivoyage — Route Transtaïga (km) ; jamesbayroad.com (km 203) ; Catalogue de l'appli (Rivière De Pontois)"
      }
     ],
     "notes": "Aucune liste d'espèces publiée trouvée pour cette rivière. CORRECTION FUSION : la rivière passe au km 203 (table jamesbayroad.com, point catalogue « Rivière De Pontois » à 1,3 km), pas au km 277 comme l'indiquait Wikivoyage. La halte du km 277 existe bien, mais elle n'est pas sur la Pontois. DERNIER camping et DERNIÈRE halte officielle vers l'est. 2 mises à l'eau, abris x3, belvédère sur les rapides. Fosse/rapides visibles.",
     "source": "Wikivoyage — Route Transtaïga (km) ; jamesbayroad.com (km 203) ; Catalogue de l'appli (Rivière De Pontois)"
    },
    {
     "river": "Rivière Asatawasach",
     "km": 243,
     "lat": 53.61621,
     "lon": -74.26943,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "river": "La Grande Rivière",
     "km": 358,
     "lat": 53.77833,
     "lon": -72.86713,
     "species": [
      "Saumon atlantique"
     ],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": "Pont sur La Grande Rivière (rivière à saumon désignée). Rivière à saumon désignée selon le jeu « Poissons du Québec » v0.5 (présence à confirmer). Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "river": "Rivière sans nom",
     "km": 457,
     "lat": 54.10379,
     "lon": -71.64334,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "river": "Rivière sans nom",
     "km": 516,
     "lat": 54.49289,
     "lon": -71.27184,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [
      {
       "name": "Rapides visibles du pont",
       "lat": 54.49289,
       "lon": -71.27184,
       "notes": "Rapides visibles depuis le pont.",
       "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
      }
     ],
     "notes": "Beaux rapides visibles du pont. Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "river": "Rivière sans nom",
     "km": 521,
     "lat": 54.52663,
     "lon": -71.23626,
     "species": [],
     "shore": "Pêche du bord possible près du pont.",
     "pools": [],
     "notes": "Beau lac et rapides. Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    }
   ],
   "halts": [
    {
     "name": "Jonction Billy-Diamond km 544",
     "km": 0,
     "lat": 53.32732,
     "lon": -77.44953,
     "services": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Téléphone d'urgence",
     "km": 23,
     "lat": 53.35704,
     "lon": -77.12847,
     "services": [
      "téléphone d'urgence"
     ],
     "notes": "Téléphone d'urgence en bordure de route.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Jonction camping Robert-Bourassa",
     "km": 39,
     "lat": 53.397,
     "lon": -76.91017,
     "services": [],
     "notes": "Chemin vers le nord jusqu'au terrain de camping Robert-Bourassa.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Jonction camping lac Sakami",
     "km": 56,
     "lat": 53.47043,
     "lon": -76.72371,
     "services": [],
     "notes": "Chemin vers le sud jusqu'au terrain de camping du lac Sakami.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Aéroport de La Grande-3",
     "km": 94,
     "lat": 53.5708,
     "lon": -76.19815,
     "services": [],
     "notes": "Aéroport au service d'Hydro-Québec. Téléphone d'urgence — le dernier vers l'est.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Jonction La Grande-3 / hameau de Sakami",
     "km": 100,
     "lat": 53.56214,
     "lon": -76.11297,
     "services": [],
     "notes": "Route vers le nord (30 km) jusqu'à la centrale La Grande-3 et au hameau de Sakami. Belvédère sur le barrage. Village Sakami privé, fermé au public.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Halte de la Rivière De Pontois",
     "km": 202,
     "lat": 53.53909,
     "lon": -74.81565,
     "services": [],
     "notes": "DERNIER camping et DERNIÈRE halte officielle vers l'est. 2 mises à l'eau, camping ×2, abris ×3, belvédère sur les rapides. Halte routière (services non détaillés dans les sources).",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Halte routière (km 277)",
     "km": 277,
     "lat": 53.66568,
     "lon": -73.79925,
     "services": [],
     "notes": "Nommée « Halte de la Pontois » dans Wikivoyage, mais la rivière De Pontois passe au km 203 (point catalogue) — nom à confirmer. Halte au pont de la rivière Pontois, située au fond d'une baie.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Lac Cladonia — Pourvoirie Nouchimi",
     "km": 286,
     "lat": 53.71355,
     "lon": -73.70476,
     "services": [],
     "notes": "Pourvoirie Nouchimi (abandonnée) et base d'hydravion Cargair. (À CONFIRMER) Guide ancien : essence/resto/chambres. Wikipedia : fermé depuis août 2013, essence au dépôt CargAir à 500 m. Ne pas afficher comme ouvert. (À confirmer) Sources contradictoires — ne pas afficher comme ouvert.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Aéroport LG-4",
     "km": 292,
     "lat": 53.76082,
     "lon": -73.67838,
     "services": [],
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Jonction La Grande-Quatre / observatoire LG-4",
     "km": 306,
     "lat": 53.83396,
     "lon": -73.54294,
     "services": [],
     "notes": "Hameau de travailleurs de La Grande-Quatre (vers le sud) ; observatoire LG-4 à 5 km au nord (vue panoramique). Vue sur le barrage LG-4. Plateforme brûlée en 2005.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Pourvoirie Mirage — relais routier",
     "km": 358,
     "lat": 53.77833,
     "lon": -72.86713,
     "services": [
      "essence",
      "repas",
      "hébergement",
      "dépanneur"
     ],
     "notes": "Seul relais routier de la Transtaïga : essence, hôtellerie / chalet, restauration, base d'hydravion, piste d'avion (CPM3). Pourvoirie de chasse et pêche. Jonction vers Laforge-1 (38 km au nord). DERNIÈRE essence et DERNIERS services de la Transtaïga. Essence/diesel 6 h-21 h, resto, dortoir et chambres, base d'hydravion, piste CPM3. Déjà dans l'appli (pourvoirie) — ajouter le km 358 et le rôle de dernier service. Tél. 819 854-5151 (horaires à confirmer).",
     "source": "Wikivoyage — Route Transtaïga (km) ; guides de voyage Baie-James 2026"
    },
    {
     "name": "Pourvoirie Donat Asselin",
     "km": 382,
     "lat": 53.87619,
     "lon": -72.59839,
     "services": [],
     "notes": "Hiver seulement, pas d'essence. Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Accès LA-1 (42 km nord)",
     "km": 395,
     "lat": 53.9196,
     "lon": -72.43358,
     "services": [],
     "notes": "Privé. Pourvoirie Kiskimaastakin à 63 km au nord (essence clients seulement). Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    },
    {
     "name": "Jonction Laforge-2",
     "km": 525,
     "lat": 54.55016,
     "lon": -71.19483,
     "services": [],
     "notes": "Route vers le nord (6 km) jusqu'à la centrale Laforge-2. Privé.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Aéroport Fontanges",
     "km": 526,
     "lat": 54.55694,
     "lon": -71.18506,
     "services": [],
     "notes": "Aéroport au service d'Hydro-Québec, près du lac des Maceuses.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Jonction Brisay",
     "km": 579,
     "lat": 54.44856,
     "lon": -70.52926,
     "services": [],
     "notes": "Hameau de Brisay et installations hydroélectriques (vers le sud). Fin de la Transtaïga proprement dite ; la route forestière continue 84 km jusqu'à Caniapiscau. 658 km de Radisson. Panneaux d'interprétation, belvédère, visite libre. Pas de services. Route plus rude après Brisay (4x4 recommandé).",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Aéroport Lac Pau",
     "km": 661,
     "lat": 54.81893,
     "lon": -69.89383,
     "services": [],
     "notes": "Aéroport terrestre de Caniapiscau.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Jack Hume Adventures",
     "km": 661,
     "lat": 54.81893,
     "lon": -69.89383,
     "services": [
      "hébergement"
     ],
     "notes": "Camp de chasse et pêche à Caniapiscau.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Caniapiscau (localité)",
     "km": 661,
     "lat": 54.81893,
     "lon": -69.89383,
     "services": [],
     "notes": "Localité ; point le plus éloigné de toute ville par la route au Québec (Radisson à 741 km par la route).",
     "source": "Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Digue KA-4",
     "km": 664,
     "lat": 54.82918,
     "lon": -69.85457,
     "services": [],
     "notes": "Infrastructure hydroélectrique sur le réservoir Caniapiscau.",
     "source": "Wikivoyage — Route Transtaïga (km)"
    }
   ],
   "spots": [
    {
     "name": "Lac Sakami — camping",
     "lat": 53.221,
     "lon": -76.7642,
     "water": "Lac Sakami",
     "species": [
      "Cisco de lac*",
      "Doré jaune*",
      "Grand brochet*",
      "Grand corégone*",
      "Lotte*"
     ],
     "access": "Terrain de camping du lac Sakami (chemin vers le sud au km 56 de la Transtaïga).",
     "notes": "Coordonnées du lac (catalogue de l'appli) ; le camping est sur la rive du lac, au bout du chemin du km 56. Camping rudimentaire, 1,4 km de la route. Niveau conventionné (dérivation Rupert). Mise à l'eau.",
     "source": "Catalogue de l'appli (Guide de consommation MELCCFP) ; Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Réservoir Robert-Bourassa — point de vue (km 61 à 98)",
     "lat": 53.55301,
     "lon": -76.40221,
     "water": "Réservoir Robert-Bourassa",
     "species": [
      "Doré jaune",
      "Grand brochet",
      "Touladi",
      "Omble de fontaine",
      "Grand corégone"
     ],
     "access": "Point de vue panoramique du côté nord de la route, entre les km 61 et 98.",
     "notes": "Coordonnées interpolées au km 80 du tracé. Pêche du bord depuis le point de vue non documentée. Camping ~10 sites, belvédère. Accès étroit et rude, 3 km de la route. Mise à l'eau.",
     "source": "Catalogue de l'appli (Allons pêcher) ; Wikivoyage — Route Transtaïga (km)"
    },
    {
     "name": "Réservoir Laforge 1",
     "lat": 54.3503,
     "lon": -72.0621,
     "water": "Réservoir Laforge 1",
     "species": [
      "Grand brochet*",
      "Grand corégone*",
      "Meunier noir*",
      "Touladi*"
     ],
     "access": "Par la route vers le nord au km 358 (38 km jusqu'à la centrale Laforge-1).",
     "notes": "Coordonnées du réservoir (catalogue de l'appli). Espèces selon terrespubliquesquebec.com.",
     "source": "terrespubliquesquebec.com ; Catalogue de l'appli (Allons pêcher)"
    },
    {
     "name": "Réservoir Laforge 2",
     "lat": 54.6892,
     "lon": -70.7189,
     "water": "Réservoir Laforge 2",
     "species": [
      "Grand brochet*",
      "Grand corégone*",
      "Lotte*",
      "Meunier rouge*"
     ],
     "access": "Par la route vers le nord au km 525 (6 km jusqu'à la centrale Laforge-2).",
     "notes": "Coordonnées du réservoir (catalogue de l'appli).",
     "source": "Catalogue de l'appli (Guide de consommation MELCCFP) ; terrespubliquesquebec.com"
    },
    {
     "name": "Réservoir Caniapiscau — rive nord",
     "lat": 54.1224,
     "lon": -69.7594,
     "water": "Réservoir Caniapiscau",
     "species": [
      "Touladi",
      "Omble de fontaine",
      "Grand brochet",
      "Ouananiche*",
      "Ombre arctique*"
     ],
     "access": "Rive nord du réservoir, accessible depuis la route forestière Brisay–Caniapiscau (km 579 à 666). Camp de chasse et pêche Jack Hume Adventures (km 661).",
     "notes": "ATTENTION ZONE : Allons pêcher indique ce réservoir en zone 23 (grille sans doré), mais les polygones officiels de l'appli le placent en zone 22 nord (limite 22/23 au méridien 69°30' O) — à confirmer avant de pêcher le doré là-bas. Coordonnées du réservoir (catalogue de l'appli). FIN DE LA ROUTE. Pas de services. Touladi 15-25 lb, brochet ~20 lb (Ternay). Piste d'aviation (nolisés). À gauche : barrage Caniapiscau. À droite : base Air Saguenay, lac Pau. Explo-sylva : resto/chambres mi-juin à mi-oct, pas d'essence.",
     "source": "Catalogue de l'appli (Allons pêcher) ; Wikivoyage — Route Transtaïga (km) ; dossier v38 (Pourvoirie Ternay ; zone 23 ; Lac Justone)"
    },
    {
     "name": "Réservoir LG-4",
     "km": 341,
     "lat": 53.78546,
     "lon": -73.09979,
     "water": "Réservoir LG-4",
     "species": [],
     "access": "Mise à l'eau. Accessible depuis la route (km 341).",
     "notes": " Coordonnées interpolées par km, ~350 m.",
     "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
    }
   ],
   "rules": [
    "Zone 22 (Laforge) puis zone 23 au nord — limites 2026 à revérifier chaque année (peche.faune.gouv.qc.ca). Attention : le réservoir Caniapiscau est au catalogue en zone 23 mais les polygones officiels le placent en zone 22 nord — le doré n'y est pas attribué.",
    "Territoire cri (CBJNQ) : guide obligatoire autour des communautés, respecter les panneaux et les lignes de trappe.",
    "Non-résidents : nord du 52e parallèle, la pêche exige une pourvoirie (règle 2026).",
    "Essence : dernière essence au km 358 (Pourvoirie Mirage) ; aucun service ensuite jusqu'à Brisay (km 582) et Caniapiscau (km 666). Prix/horaires à confirmer (données 2005–2013).",
    "Cellulaire : aucun signal sur la majeure partie de la route ; téléphone d'urgence à l'aéroport LG-3 (km 94).",
    "Dernier camping et dernière halte officielle vers l'est : rivière De Pontois (km 203)."
   ]
  }
 ],
 "catalogueSpecies": [
  {
   "index": 9586,
   "nom": "Rivière Bell",
   "especes": [
    "Saumon atlantique"
   ],
   "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Poissons du Québec v0.5 (saumon)",
   "distanceKm": 5.4,
   "road": "billy-diamond",
   "km": 2
  },
  {
   "index": 34870,
   "nom": "Rivière Waswanipi",
   "especes": [
    "Doré jaune*",
    "Grand brochet*",
    "Touladi*",
    "Esturgeon jaune*",
    "Grand corégone*",
    "Perchaude*"
   ],
   "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Allons pêcher) (lac Waswanipi) ; Réserve aquatique projetée du Lac-Waswanipi (MDDEP 2018)",
   "distanceKm": 0.7,
   "road": "billy-diamond",
   "km": 37
  },
  {
   "index": 34425,
   "nom": "Rivière Broadback",
   "especes": [
    "Omble de fontaine*"
   ],
   "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Pourvoirie de la rivière Broadback (grandquebec.com)",
   "distanceKm": 98.5,
   "road": "billy-diamond",
   "km": 232
  },
  {
   "index": 34801,
   "nom": "Rivière Rupert",
   "especes": [
    "Omble de fontaine",
    "Touladi*"
   ],
   "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; EIE Troilus (IAAC) ; Camp Louis Jolliet ; bilan Hydro-Québec Eastmain-Sarcelle-Rupert 2016",
   "distanceKm": 92.9,
   "road": "billy-diamond",
   "km": 257
  },
  {
   "index": 18918,
   "nom": "Rivière Eastmain",
   "especes": [
    "Esturgeon jaune*",
    "Meunier noir*",
    "Cisco de lac*"
   ],
   "source": "Wikivoyage — Route Billy-Diamond (km) ; Catalogue de l'appli (Guide de consommation MELCCFP) ; Frayères PK 203/207, suivi Hydro-Québec 2012",
   "distanceKm": 100,
   "road": "billy-diamond",
   "km": 395
  },
  {
   "index": 82,
   "nom": "Lac Matagami",
   "especes": [
    "Touladi*"
   ],
   "source": "Catalogue de l'appli (Allons pêcher) ; guides de voyage Baie-James 2026",
   "distanceKm": 0,
   "road": "billy-diamond",
   "km": null
  },
  {
   "index": 2195,
   "nom": "Réservoir Laforge 1",
   "especes": [
    "Grand brochet*",
    "Grand corégone*",
    "Meunier noir*",
    "Touladi*"
   ],
   "source": "terrespubliquesquebec.com ; Catalogue de l'appli (Allons pêcher)",
   "distanceKm": 0,
   "road": "transtaiga",
   "km": null
  },
  {
   "index": 81,
   "nom": "Réservoir Caniapiscau",
   "especes": [
    "Ouananiche*",
    "Ombre arctique*"
   ],
   "source": "Dossier v38 + Catalogue de l'appli (Allons pêcher) ; Wikivoyage — Route Transtaïga (km) ; dossier v38 (Pourvoirie Ternay ; zone 23 ; Lac Justone)",
   "distanceKm": 0,
   "road": "transtaiga",
   "km": null
  }
 ],
 "pourvoiriesAdd": [
  {
   "n": "POURVOIRIE NOUCHIMI",
   "l": "Eeyou Istchee Baie-James",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 53.71355,
   "ln": -73.70476,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche en lac|Pêche en rivière",
   "e": "",
   "km": 286,
   "road": "transtaiga",
   "role": "Pourvoirie de la rivière Nouchimi (km 286)",
   "note": "(À confirmer) Sources contradictoires : ouvert selon un guide, fermé depuis 2013 selon Wikipedia — ne pas afficher comme ouvert.",
   "source": "Dossier v38 (table km par km) ; coordonnées de la halte du même nom (km 286)",
   "a_confirmer": true
  },
  {
   "n": "POURVOIRIE EXPLO-SYLVA",
   "l": "Caniapiscau",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 54.8708,
   "ln": -69.8718,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche en lac|Pêche en rivière",
   "e": "",
   "km": 640,
   "road": "transtaiga",
   "role": "Pourvoirie du lac Pau (réservoir Caniapiscau)",
   "note": "Resto/chambres mi-juin à mi-oct, pas d'essence. Emplacement exact à confirmer (coordonnées = point catalogue du lac Pau, idx 30956).",
   "source": "Dossier v38 (Explo-sylva) ; catalogue de l'appli (Lac Pau, idx 30956)"
  },
  {
   "n": "POURVOIRIE DONAT ASSELIN",
   "l": "Caniapiscau",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 53.87619,
   "ln": -72.59839,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche en lac|Pêche guidée",
   "e": "Grand brochet|Truite",
   "km": 382,
   "road": "transtaiga",
   "role": "Pourvoirie du réservoir Caniapiscau (km 382)",
   "note": "Pêche guidée, brochet et truite. Coordonnées interpolées par km, ~350 m.",
   "source": "Dossier v38 (table km par km) ; coordonnées interpolées au km le long du tracé OSRM"
  },
  {
   "n": "POURVOIRIE DU LAC JUSTONE (CAMP FACOLLI)",
   "l": "Caniapiscau",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 53.269735,
   "ln": -68.304623,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche en lac|Pêche en rivière",
   "e": "Touladi|Ouananiche|Omble de fontaine|Grand brochet",
   "km": 655,
   "road": "transtaiga",
   "role": "Camp des chutes Facolli (réservoir Caniapiscau)",
   "note": "Camp distinct du Club de pêche du lac La Justone (idx 84, à ~48 km). Chutes Facolli : fosse à ouananiche. Espèces marquées * sur la fiche du réservoir — sources non vérifiées.",
   "source": "Dossier v38 (chutes Facolli, 53.269735, -68.304623)"
  },
  {
   "n": "CAMP JACK HUME (CANIAPISCAU)",
   "l": "Caniapiscau",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 54.81893,
   "ln": -69.89383,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche en lac",
   "e": "",
   "km": 661,
   "road": "transtaiga",
   "role": "Camp de la rivière Caniapiscau (km 661)",
   "note": "4e camp du même nom dans l'appli (les 3 autres sont sur la rivière Koksoak, loin au nord). Coordonnées = halte du même nom (km 661).",
   "source": "Dossier v38 (table km par km) ; coordonnées de la halte du même nom (km 661)"
  },
  {
   "n": "POURVOIRIE BROADBACK (PONT KM 232)",
   "l": "Eeyou Istchee Baie-James",
   "r": "Baie-James",
   "ra": "Nord-du-Québec",
   "la": 51.1872,
   "ln": -77.46573,
   "t": "",
   "w": "",
   "c": "",
   "p": "Pêche à la mouche|Pêche en rivière",
   "e": "Omble de fontaine|Doré jaune|Grand brochet",
   "km": 232,
   "road": "billy-diamond",
   "role": "Pourvoirie de la rivière Broadback (pont km 232)",
   "note": "Pêche à la mouche seulement en rivière (Doré jaune, Grand brochet, Omble de fontaine*). Distincte de la Pourvoirie Broadback existante (idx 241, à ~160 km).",
   "source": "Dossier v38 (table km par km) ; coordonnées du croisement du même nom (km 232)"
  }
 ],
 "pourvoiriesUpdate": [
  {
   "index": 403,
   "name": "POURVOIRIE MIRAGE",
   "km": 358,
   "road": "transtaiga",
   "role": "Dernière essence vers l'est (km 358)",
   "note": "Pourvoirie Mirage, km 358 de la Transtaïga : dernière essence (essence/diesel 6 h–21 h, horaires à confirmer), resto, dortoir et chambres, base d'hydravion, piste CPM3. Tél. 819 854-5151 (déjà sur la fiche).",
   "source": "Dossier v38 (table km par km) ; pourvoiries-v31.js"
  },
  {
   "index": 460,
   "name": "POURVOIRIE TERNAY",
   "road": "transtaiga",
   "role": "Camp du réservoir Caniapiscau (Facolli)",
   "note": "Camp de la Pourvoirie Ternay sur le réservoir Caniapiscau (chutes Facolli, 53.269735, -68.304623) : touladi 15–25 lb, grand brochet ~20 lb, ouananiche, ombre arctique (espèces marquées * — source non vérifiée). Accès par hydravion ou route de gravier. Zone 23 (attention : le réservoir est aussi revendiqué en zone 22 nord — voir l'alerte sur la fiche du réservoir).",
   "source": "Dossier v38 (Pourvoirie Ternay ; zone 23 ; Lac Justone)"
  },
  {
   "index": 472,
   "name": "POURVOYEURS DE LA RIVIÈRE DELAY",
   "road": "transtaiga",
   "role": "Pêche au saumon sur la rivière Delay",
   "note": "Pourvoyeurs de la rivière Delay (Caniapiscau) : pêche au saumon 5–12 lb, accès par hydravion. Autres camps de la même pourvoirie aux idx 470 et 471 (appli).",
   "source": "Dossier v38 (rivière Delay)"
  }
 ]
};
