/* scripts/learning/data.js */

/**
 * @file Quellbezogener Fragenbestand.
 * @description Frageobjekte, redaktionelle Übungsfassungen und stabile Katalogreferenzen.
 * @author Benjamin Bennewitz [B²]
 */

/**
 * @typedef {object} SachkundeQuestion
 * @property {number} id Stabile numerische Frage-ID.
 * @property {string} uid Dauerhafte quellbezogene ID für gespeicherte Positionen.
 * @property {string} source Lesbarer Katalogname.
 * @property {string} sourceKey Schlüssel für Quellenangaben und Originalverweise.
 * @property {string} sourceId Originalnummer innerhalb des Katalogs.
 * @property {number} [sourcePage] Optionale Seitenangabe der Vorlage.
 * @property {string} prompt Wortlaut der Frage.
 * @property {string} category Themenbezeichnung aus dem Datenbestand.
 * @property {'multi'|'mapping'} type Fragetyp.
 * @property {string[]} options Antwortbuchstaben in der vorgesehenen Reihenfolge.
 * @property {Record<string, string>} answers Antworttexte nach Buchstaben.
 * @property {string[]} correct Vollständiger Lösungsschlüssel als Antworttokens.
 * @property {boolean} requiresVisual Ob die Aufgabenabbildung benötigt wird.
 * @property {string[]} images Lokale Bildpfade relativ zum HTML-Dokument.
 * @property {string[]} [mappingKeys] Positionen einer Zuordnungsaufgabe.
 * @property {string[]} [mappingChoices] Zulässige Ziele der Zuordnung.
 * @property {Record<string, string>} [mappingLabels] Sichtbare Positionsbeschriftungen.
 * @property {Record<string, string>} [mappingTargets] Erläuterungen möglicher Ziele.
 * @property {string[]} [topics] Redaktionell zugeordnete Themen für den Lernfilter.
 * @property {boolean} [reworded] Redaktionell neu formulierte Übungsfrage mit erhaltenem Quellenschlüssel.
 * @property {boolean} [referenceOnly] Kennzeichnet die gesondert einzuordnende historische Vorlage.
 * @property {string} [note] Ergänzender quellenbezogener Hinweis.
 */

/**
 * Redaktionell bestätigte Dubletten: Varianten-ID → gemeinsame Gruppen-ID.
 * Die Gruppen-ID ist eine vorhandene Frage-ID; die Varianten bleiben als Quellenreferenzen erhalten.
 * Weitere semantisch gleichwertige Aufgaben werden erst nach fachlicher Einzelprüfung zugeordnet.
 */
window.LHUNDG_QUESTION_GROUPS = Object.freeze({
  48: 3048,
  159: 3159,
  199: 1028,
  1002: 1050478809,
  1013: 2005,
  1014: 2106,
  1021: 2007,
  1032: 2691468189,
  1063: 134,
  1069: 472534200,
  1075: 3963574175,
  1076: 2257700140,
  1077: 2,
  1091: 104,
  1097: 2164614368,
  2010: 3098,
  2014: 1041,
  2017: 2173422547,
  2018: 1058,
  2020: 1023,
  2023: 1003,
  2024: 1016,
  2026: 1020,
  2028: 1060,
  2030: 1052,
  2031: 1012,
  2036: 1029,
  2038: 1054,
  2040: 1008,
  2042: 1055,
  2043: 1011,
  2045: 1034,
  2046: 1064,
  2048: 1033,
  2049: 1065,
  2050: 2206807635,
  2052: 1067,
  2054: 1004,
  2058: 1068,
  2059: 1005,
  2061: 472534200,
  2062: 1017,
  2064: 1024,
  2065: 1070,
  2068: 1043,
  2070: 1027,
  2072: 1072,
  2074: 1046,
  2075: 1045,
  2076: 1073,
  2077: 1001,
  2080: 1009,
  2091: 2691468189,
  2103: 1010,
  2104: 1037,
  2107: 2164614368,
  2109: 3963574175,
  2110: 1050478809,
  2111: 2257700140,
  2112: 3389489200,
  2113: 1990014422,
  2115: 1040,
  3001: 1,
  3002: 2,
  3003: 3,
  3004: 4,
  3005: 5,
  3006: 6,
  3007: 7,
  3008: 8,
  3009: 9,
  3010: 10,
  3011: 11,
  3012: 12,
  3013: 13,
  3014: 14,
  3015: 15,
  3016: 16,
  3017: 17,
  3018: 18,
  3019: 19,
  3020: 20,
  3021: 21,
  3022: 22,
  3023: 23,
  3024: 24,
  3025: 25,
  3026: 26,
  3027: 27,
  3028: 28,
  3029: 29,
  3030: 30,
  3031: 31,
  3032: 32,
  3033: 33,
  3034: 34,
  3035: 35,
  3036: 36,
  3037: 37,
  3038: 38,
  3039: 39,
  3040: 40,
  3041: 41,
  3042: 42,
  3043: 43,
  3044: 44,
  3045: 45,
  3046: 46,
  3047: 47,
  3049: 49,
  3050: 50,
  3051: 51,
  3052: 52,
  3053: 53,
  3054: 54,
  3055: 55,
  3056: 56,
  3057: 57,
  3058: 58,
  3059: 59,
  3060: 60,
  3061: 61,
  3062: 62,
  3063: 63,
  3064: 64,
  3065: 65,
  3066: 66,
  3067: 67,
  3068: 68,
  3069: 69,
  3070: 70,
  3071: 71,
  3072: 72,
  3073: 73,
  3074: 74,
  3075: 75,
  3076: 76,
  3077: 77,
  3078: 78,
  3079: 79,
  3080: 80,
  3081: 81,
  3082: 82,
  3083: 83,
  3084: 84,
  3085: 85,
  3086: 86,
  3087: 87,
  3088: 88,
  3089: 89,
  3090: 90,
  3091: 91,
  3092: 92,
  3093: 93,
  3094: 94,
  3095: 95,
  3096: 96,
  3097: 97,
  3099: 99,
  3100: 100,
  3101: 101,
  3102: 102,
  3103: 103,
  3104: 104,
  3105: 105,
  3106: 106,
  3107: 107,
  3108: 108,
  3109: 109,
  3110: 110,
  3111: 111,
  3112: 112,
  3113: 113,
  3114: 114,
  3115: 115,
  3116: 116,
  3117: 117,
  3118: 118,
  3119: 119,
  3120: 120,
  3121: 121,
  3122: 122,
  3123: 123,
  3124: 124,
  3125: 125,
  3126: 126,
  3127: 127,
  3128: 128,
  3129: 129,
  3130: 130,
  3131: 131,
  3132: 132,
  3133: 133,
  3134: 134,
  3135: 135,
  3136: 136,
  3137: 137,
  3138: 138,
  3139: 139,
  3140: 140,
  3141: 141,
  3142: 142,
  3143: 143,
  3144: 144,
  3145: 145,
  3146: 146,
  3147: 147,
  3148: 148,
  3149: 149,
  3150: 150,
  3151: 151,
  3152: 152,
  3153: 153,
  3154: 154,
  3155: 155,
  3156: 156,
  3157: 157,
  3158: 158,
  3160: 160,
  3161: 161,
  3162: 162,
  3163: 163,
  3164: 164,
  3165: 165,
  3166: 166,
  3167: 167,
  3168: 168,
  3169: 169,
  3170: 170,
  3171: 171,
  3172: 172,
  3173: 173,
  3174: 174,
  3175: 175,
  3176: 176,
  3177: 177,
  3178: 178,
  3179: 179,
  3180: 180,
  3181: 181,
  3182: 182,
  3183: 183,
  3184: 184,
  3185: 185,
  3186: 186,
  3187: 187,
  3188: 188,
  3189: 189,
  3190: 190,
  3191: 191,
  3192: 192,
  3193: 193,
  3194: 194,
  3195: 195,
  3196: 196,
  3197: 197,
  11662005: 1039,
  13446582: 2084,
  18947098: 2092,
  37159876: 2071,
  57682905: 1018,
  72274780: 2090,
  83508907: 2056,
  92517914: 3963574175,
  98714518: 1027769061,
  115065940: 1043,
  115440899: 2002,
  155251987: 2092,
  219877756: 1040,
  225503300: 2037,
  285518194: 2106,
  314638574: 2073,
  358203304: 2085,
  376227875: 1070,
  380925582: 2008,
  380926686: 2100,
  388362237: 1055,
  420327516: 472534200,
  424918748: 2035,
  476872736: 2078,
  478018673: 2007,
  532736626: 1064,
  580457332: 2063,
  673541658: 3389489200,
  680744906: 1027,
  706997506: 2051,
  775302697: 1073,
  790371873: 2008,
  795357757: 1039,
  808644159: 1043,
  810225810: 667063932,
  823093669: 1073,
  834729842: 2041,
  839005348: 1010,
  846518350: 1220058311,
  888641116: 2015,
  912357772: 1065,
  959423089: 95,
  969212819: 1017,
  969433115: 2034,
  978402813: 2102,
  987597249: 2007,
  989390980: 2101,
  1061307035: 1677417752,
  1075933628: 2066,
  1079341199: 1008,
  1081989372: 2691468189,
  1089957761: 1045,
  1090549423: 2100,
  1129670617: 1037,
  1150762371: 1050478809,
  1154185041: 120,
  1188878887: 1072,
  1222283030: 1016,
  1231538521: 3098,
  1236237326: 2034,
  1237331329: 79,
  1249469114: 2055,
  1261570108: 2078,
  1268405881: 2002,
  1274190750: 2086,
  1293612019: 2102,
  1318760600: 1210689515,
  1386845999: 1010,
  1405387185: 2085,
  1419109441: 1037,
  1426058909: 3098,
  1452000181: 23,
  1460948534: 1990014422,
  1547857980: 2011,
  1566085737: 2100,
  1583582304: 2098,
  1590325920: 50,
  1632779339: 3963574175,
  1635797682: 2025,
  1655740595: 2105,
  1663871322: 1068,
  1686497430: 2069,
  1723260469: 2079,
  1735835453: 2100,
  1770259903: 2164614368,
  1777921910: 1677417752,
  1821089188: 2096,
  1823907109: 2055,
  1846596417: 2035,
  1879129882: 2025,
  1942766358: 2108,
  1964381782: 2005,
  1994069691: 1004,
  2006008273: 1020,
  2009500877: 1990014422,
  2020280520: 1039,
  2070581968: 1042,
  2081432715: 3098,
  2086256184: 2090,
  2131690847: 2105,
  2212263967: 60,
  2281640532: 2071,
  2285043761: 1024,
  2330120803: 849153207,
  2340265052: 1046,
  2356747219: 2025,
  2417593835: 472534200,
  2468996570: 1046,
  2493772125: 2079,
  2509078214: 1004,
  2516351032: 1071,
  2553680625: 2001,
  2601312957: 1042,
  2605594091: 3749454492,
  2638588132: 2094,
  2648817247: 2008,
  2657931627: 1008,
  2685604372: 670948192,
  2685791854: 1012,
  2693442015: 1050478809,
  2698134107: 2164614368,
  2705787872: 1034,
  2715460414: 1008,
  2719195972: 1034,
  2756078039: 2095,
  2769242098: 1011,
  2797380081: 1040,
  2807774208: 2007,
  2833064740: 1033,
  2882052879: 2270757397,
  2884593987: 1043,
  2925272684: 2102,
  2938264113: 2257700140,
  2942461308: 1004,
  2947008119: 2051,
  3010856414: 1064,
  3024272956: 2105,
  3044042676: 1020,
  3076689087: 2095,
  3109968873: 1010,
  3111648197: 472534200,
  3143858315: 60,
  3158208256: 2105,
  3198674192: 2071,
  3237365045: 1033,
  3292120915: 1040,
  3334616557: 3098,
  3345462365: 849153207,
  3359947213: 2096,
  3385089583: 1065,
  3417331066: 1040,
  3417790307: 472534200,
  3425863156: 2007,
  3443066984: 2,
  3480283606: 1042,
  3487936175: 1024,
  3588372079: 1029,
  3668241540: 2039,
  3748570045: 2083,
  3775188942: 1020,
  3784977298: 1990014422,
  3796925313: 1037,
  3802987132: 849153207,
  3814947357: 2912597015,
  3815167555: 2045095529,
  3822197351: 104,
  3882330914: 23,
  3901772290: 134,
  3935932129: 2005,
  3976634873: 2094,
  4089784046: 1001636313,
  4124133269: 1058,
  4150742325: 1023,
  4157432077: 2164614368,
  4187403112: 3963574175,
  4213661888: 1033,
  4225498140: 69,
  4233976654: 2002,
  4269191991: 2098,
  4274467335: 2101,
  4288391607: 1029
});

/** @type {SachkundeQuestion[]} Fragenbestand mit stabilen Angaben zur Herkunft. */
// Quellbezogene Originalobjekte: gleiche Themen aus unterschiedlichen Fassungen behalten ihre eigenen IDs.
window.LHUNDG_QUESTIONS = [{
  "id": 1,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "1",
  "uid": "legacy-1",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Handlungen können zu einer Jagdsequenz beim Hund gehören?",
  "answers": {
    "A": "Ein mögliches Beutetier aufspüren.",
    "B": "Hinter der flüchtenden Beute herlaufen.",
    "C": "Die ergriffene Beute hin und her schütteln.",
    "D": "Sich vorsichtig nähern oder erstarrt in Richtung der Beute stehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 2,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "2",
  "uid": "legacy-2",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Worin können sich Hunde je nach Rasse unterscheiden?",
  "answers": {
    "A": "Alle Hunde bringen dieselben Eigenschaften mit.",
    "B": "Rassen können sich in ihrer Veranlagung unterscheiden, etwa darin, wie stark Jagdverhalten ausgeprägt ist oder wie viel Aktivität der Hund sucht.",
    "C": "Die Rasse beeinflusst ausschließlich das Aussehen.",
    "D": "Rassetypische Veranlagungen gibt es nicht. Allein an der Körpergröße lässt sich erkennen, ob ein Hund etwa gut mit Kindern umgehen kann oder leicht zu erziehen ist."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 3,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "3",
  "uid": "legacy-3",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Ein Kind oder ein Welpe bedrängt einen erwachsenen Hund. Welche Reaktionen können zum arttypischen Abwehrverhalten gehören?",
  "answers": {
    "A": "Der Hund warnt mit einem tiefen Knurren.",
    "B": "Er zieht die Lefzen hoch.",
    "C": "Er duldet das Bedrängen, weil Junge und Kinder grundsätzlich alles dürfen.",
    "D": "Bleibt die Warnung wirkungslos oder wird sie sanktioniert oder bestärkt, kann es bis zum Schnappen oder Beißen kommen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 4,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "4",
  "uid": "legacy-4",
  "type": "multi",
  "topics": ["Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche Zeitspanne umfasst das Welpenalter in der frühen Entwicklung?",
  "answers": {
    "A": "Das gesamte erste Lebensjahr.",
    "B": "Die Zeit von der Geburt bis etwa zur zwölften bis sechzehnten Lebenswoche, wenn sich die frühe Sozialisierungsphase ihrem Ende nähert.",
    "C": "Den ganzen Zeitraum bis zur Geschlechtsreife.",
    "D": "Ausschließlich die Wochen, in denen das Muttertier noch säugt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 5,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "5",
  "uid": "legacy-5",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Folgen sprechen gegen den Einsatz von Strom, aversiven Tönen oder anderen Schmerz- und Schreckreizen im Training?",
  "answers": {
    "A": "Der Hund lernt mit solchen Reizen leichter und dauerhaft zuverlässig.",
    "B": "Der Reiz erklärt dem Hund, dass er sich künftig nach seinem Menschen richten muss.",
    "C": "Der Hund kann den Reiz mit etwas Unbeteiligtem verbinden und daraufhin Angst entwickeln.",
    "D": "Die Reize verursachen Stress. Wie stark er ausfällt, hängt auch von der Art des Reizes und vom Hund ab."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 6,
  "images": [
    "assets/questions/q006.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "6",
  "uid": "legacy-6",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Beschreibung passt am besten zur Körpersprache in der Zeichnung?",
  "answers": {
    "A": "Der Hund wirkt unbeteiligt oder beobachtet aufmerksam.",
    "B": "Die Haltung lässt vor allem Angst erkennen.",
    "C": "Der Hund zeigt eine selbstsichere Drohung.",
    "D": "Die Körperhaltung signalisiert Unterordnung."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 7,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "7",
  "uid": "legacy-7",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Merkmale sind bei der Wahl eines Beißschutzes und beim Einsatz einer Maulschlaufe wichtig?",
  "answers": {
    "A": "Der Korb lässt Abstand zu den Augen und verursacht keine Druckstellen. Den Hund gewöhnt man in kurzen, positiven Schritten daran.",
    "B": "Ein für den Alltag vorgesehener Korb muss genug Raum zum Hecheln mit geöffnetem Fang und zum Trinken bieten.",
    "C": "Eine eng sitzende Maulschlaufe kommt allein für eine kurze tierärztliche Maßnahme unter fachlicher Aufsicht infrage.",
    "D": "Besteht Beißgefahr, muss die Vorrichtung widerstandsfähig und so befestigt sein, dass der Hund sie nicht abstreifen kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 8,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "8",
  "uid": "legacy-8",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Wirkung kann es haben, wenn die Halter während eines Kampfes zweier Hunde laut dazwischenschreien?",
  "answers": {
    "A": "Die Hunde erschrecken so sehr, dass sie sofort voneinander ablassen.",
    "B": "Die gereizte Stimmung kann die Anspannung erhöhen und den Kampf verlängern.",
    "C": "Für das weitere Verhalten der Hunde macht das Rufen keinen Unterschied.",
    "D": "Die Hunde erkennen am Rufen, dass sie aufhören sollen, und trennen sich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 9,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "9",
  "uid": "legacy-9",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Folgen können Zugimpulse an der Leine haben, wenn sie als Korrektur eingesetzt werden?",
  "answers": {
    "A": "Ohne solche Impulse lässt sich lockeres Gehen an der Leine nicht vermitteln.",
    "B": "Auch ein einzelner Ruck kann wehtun. Diese Korrektur gilt als mit dem Tierschutz unvereinbar.",
    "C": "Bei auffälligem Verhalten sind Leinenrucke oft die einzige Möglichkeit für einen Trainingseinstieg.",
    "D": "Wiederholte Ruckbelastung kann Strukturen am Hals verletzen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 10,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "10",
  "uid": "legacy-10",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Warum kann ein Maulkorb auch bei einem ängstlichen Hund infrage kommen?",
  "answers": {
    "A": "Sobald ein Hund ängstlich ist, scheidet ein Maulkorb aus.",
    "B": "Mit kleinschrittigem Training kann der Hund lernen, den Korb entspannt zu tragen.",
    "C": "Ein Hund, der vor allem Angst zeigt, stellt grundsätzlich kein Beißrisiko dar.",
    "D": "Unter Druck ist ein Abwehrbiss möglich. Zudem kann etwa im Nahverkehr eine allgemeine Maulkorbpflicht gelten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 11,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "11",
  "uid": "legacy-11",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Wie ist der Ausdruck „Welpenschutz“ bei Hundekontakten einzuordnen?",
  "answers": {
    "A": "Eine Mutterhündin lässt ihren Nachwuchs grundsätzlich nie allein zurück.",
    "B": "Erwachsene Hunde beißen grundsätzlich keine Welpen. Schnappt einer doch nach einem Welpen, ist sein Verhalten gestört.",
    "C": "Junge Hunde haben bis zum ersten Geburtstag Narrenfreiheit. Erst danach sollte die Erziehung beginnen.",
    "D": "Ein allgemeiner Schutz aufgrund des Alters existiert nicht. Unterwürfige oder beschwichtigende Signale können Konflikte entschärfen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 12,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "12",
  "uid": "legacy-12",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Aussagen beschreiben grundlegende Veranlagungen von Hunden?",
  "answers": {
    "A": "Als jagende Raubtiere können Hunde Jagdverhalten zeigen.",
    "B": "Hunde können außerhalb eines menschlichen Haushalts grundsätzlich nicht überleben, da sie sich niemals selbst Nahrung beschaffen könnten.",
    "C": "Hunde sind sozial und zum Leben in einer Gruppe veranlagt.",
    "D": "Hunde verbringen die meiste Zeit damit, nach Kadavern zu suchen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 13,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "13",
  "uid": "legacy-13",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Was kann dazu beitragen, dass ein angeleinter Hund bei einer Begegnung aggressiv reagiert?",
  "answers": {
    "A": "Fehlt die frühe Erfahrung mit ruhigen Begegnungen an der Leine, kann der Kontakt den Hund verunsichern.",
    "B": "Die Leine begrenzt den Bewegungsraum. Weil der Hund schlechter Abstand schaffen kann, fühlt er sich möglicherweise schneller bedroht.",
    "C": "Der verhinderte Kontakt kann Frust auslösen, der sich in aggressivem Verhalten äußert.",
    "D": "Korrekturen und der Einsatz von Schreck- oder Strafreizen können Aggression bei Leinenbegegnungen begünstigen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 14,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "14",
  "uid": "legacy-14",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Woran lässt sich erkennen, dass eine Welpengruppe das Lernen aller Tiere im Blick behält?",
  "answers": {
    "A": "Gesunde Welpen mit passendem Entwicklungsstand können in einer überschaubaren Gruppe unabhängig von ihrer Rasse mitmachen.",
    "B": "Bei aufdringlichem Verhalten sorgt ein gezielter Schreckreiz dafür, dass der Welpe den Umgang mit Artgenossen lernt.",
    "C": "Zurückhaltende Welpen dürfen Schutz bei ihrer Bezugsperson suchen. Bei Bedarf wird der Kontakt einzeln mit einem passenden Spielpartner aufgebaut.",
    "D": "Neue Umweltreize werden so dosiert, dass auch das empfindlichste Tier der Gruppe damit zurechtkommt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 15,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "15",
  "uid": "legacy-15",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Ausrüstung eignet sich, um einen Hund beim Training zu führen?",
  "answers": {
    "A": "Eine Leine mit gut passendem Brustgeschirr oder breitem Halsband ohne Würgewirkung, bei Bedarf ergänzt durch ein Kopfhalfter.",
    "B": "Ein Band, das auf ein Signal der Fernbedienung Flüssigkeit versprüht.",
    "C": "Ein Sender für unangenehme Ultraschallsignale, der bei unerwünschtem Verhalten ausgelöst wird.",
    "D": "Ein Geschirr, das sich über Zugbänder in den Achseln zusammenzieht."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 16,
  "images": [
    "assets/questions/q016-1.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "16",
  "uid": "legacy-16",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Wie lässt sich die Haltung des abgebildeten Hundes am treffendsten einordnen?",
  "answers": {
    "A": "Er verhält sich neutral oder aufmerksam.",
    "B": "Er zeigt eine Drohung, wirkt dabei aber unsicher.",
    "C": "Sein Auftreten wirkt friedlich.",
    "D": "Er signalisiert Unterordnung."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 17,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "17",
  "uid": "legacy-17",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Was solltest du klären, bevor du dauerhaft einen Hund aufnimmst?",
  "answers": {
    "A": "Darfst du in deiner Situation einen Hund halten?",
    "B": "Reichen deine Zeit und dein Geld voraussichtlich aus, um den Hund zwölf bis fünfzehn Jahre zu versorgen?",
    "C": "Haben die Elterntiere möglichst viele Ausstellungspreise erhalten?",
    "D": "Passt die Veranlagung des in Betracht kommenden Hundes zu deinem Alltag?"
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 18,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "18",
  "uid": "legacy-18",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Ein Hund duckt sich und knurrt, als du dich zum Streicheln über ihn beugst. Du gehst in die Hocke und hältst ihm die Hand zum Schnuppern hin. Warum könnte er daraufhin schnappen?",
  "answers": {
    "A": "Das beweist, dass der Hund früher geschlagen wurde.",
    "B": "Er kann sowohl das Überbeugen als auch die ausgestreckte Hand als Bedrohung aufgefasst haben.",
    "C": "Seine Reaktion beweist eine grundsätzliche Verhaltensstörung.",
    "D": "Durch das Kleinmachen wirkst du schwächer. Hunde greifen schwächere Gegner normalerweise an."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 19,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "19",
  "uid": "legacy-19",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wie lässt sich die frühe Lernphase eines Welpen sinnvoll nutzen?",
  "answers": {
    "A": "Gestalte Begegnungen mit Erwachsenen und Kindern und die später wichtigen Umwelteindrücke so, dass der Welpe sie positiv erlebt.",
    "B": "Schirme den Welpen möglichst ab, weil er Eindrücke noch kaum aufnehmen kann.",
    "C": "Biete früh verschiedene Erfahrungen in einer Intensität an, die der einzelne Welpe bewältigen kann.",
    "D": "Für einen Welpen gelten beim Kennenlernen neuer Eindrücke dieselben Maßstäbe wie für einen erwachsenen Hund."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 20,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "20",
  "uid": "legacy-20",
  "type": "multi",
  "topics": ["Erziehung", "Recht"],
  "reworded": true,
  "prompt": "Bei welchen Erziehungsmitteln ist die Gefahr von Schmerzen oder erheblicher Belastung zu berücksichtigen?",
  "answers": {
    "A": "Bei Halsbändern mit nach innen gerichteten Stacheln und Halsbändern, die sich ohne Begrenzung zuziehen.",
    "B": "Bei schmaler Leinenbefestigung, die unter Zug in den Hals einschneiden kann.",
    "C": "Bei Geräten, die zur Verhaltenskorrektur Stromreize, aversive Töne oder erschreckende Sprüh- oder Luftstöße auslösen.",
    "D": "Bei einem Markersignal, das nach einem erwünschten Verhalten eine Belohnung ankündigt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 21,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "21",
  "uid": "legacy-21",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Verhalten"],
  "reworded": true,
  "prompt": "Welche Veränderungen passen zur geschlechtlichen Reifung eines jungen Hundes?",
  "answers": {
    "A": "Mit der Fortpflanzungsreife können sich das Interesse an Paarungspartnern und das Verhalten bei Begegnungen mit Artgenossen verändern.",
    "B": "Bei manchen Hunden beginnt die Pubertät bereits in der zweiten Hälfte des ersten Lebensjahres.",
    "C": "Reize in der Umgebung können zeitweise mehr Aufmerksamkeit beanspruchen als vertraute Übungen.",
    "D": "Körperliches Maßregeln ist in dieser Phase erforderlich, um die Rangordnung festzulegen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 22,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "22",
  "uid": "legacy-22",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Was gehört zu einer verantwortungsvollen Entscheidung für einen Hund?",
  "answers": {
    "A": "Achte darauf, ob seine Veranlagung zu dir passt. Das Aussehen sollte den Ausschlag nicht geben.",
    "B": "Überlege, ob du auch bei Schwierigkeiten Zeit, Geduld und Kraft für den Hund hast.",
    "C": "Kläre, ob für die Rasse eine Haltungserlaubnis erforderlich ist und welche Voraussetzungen dann gelten.",
    "D": "Prüfe, ob bei einer besonders kurznasigen Rasse zuchtbedingte Probleme an Atmung, Augen, Beinen oder Wirbelsäule gegen deine Wahl sprechen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 23,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "23",
  "uid": "legacy-23",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Bei Schwierigkeiten mit einem Hund ist Unterstützung gefragt. Welche Qualifikation passt zu diesem Anliegen?",
  "answers": {
    "A": "Die Person hat den Hund gezüchtet oder hält selbst einen Hund derselben Rasse.",
    "B": "Die tierärztliche Fachperson hat sich auf Verhaltensmedizin spezialisiert.",
    "C": "Die Person führt ihren eigenen Hund sicher und hat dadurch genug Erfahrung.",
    "D": "Die Trainingsfachperson kann ihre Ausbildung im Umgang mit Problemverhalten belegen, hat Praxiserfahrung und arbeitet mit positiver Verstärkung."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 24,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "24",
  "uid": "legacy-24",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welchen Einfluss haben frühe, gut verträgliche Sinnes- und Umwelterfahrungen auf die Entwicklung eines Welpen?",
  "answers": {
    "A": "Bei stressarm verarbeiteten Erfahrungen können sich im Gehirn zusätzliche neuronale Verbindungen ausbilden.",
    "B": "Gut dosierte Vielfalt kann helfen, später mit Neuem gelassener umzugehen.",
    "C": "Sinneseindrücke können in den ersten Lebenswochen grundsätzlich nicht verarbeitet werden.",
    "D": "Das Gehirn entwickelt sich unabhängig davon, welche Reize den Welpen erreichen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 25,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "25",
  "uid": "legacy-25",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Worauf solltest du achten, bevor dein Hund draußen mit einem anderen Hund spielt?",
  "answers": {
    "A": "In einer Auslaufzone kannst du Kontakt immer zulassen. Fehlendes Interesse regeln die Tiere selbst.",
    "B": "Sprich den Kontakt mit der anderen Person ab und prüfe, ob beide Hunde frei laufen können.",
    "C": "Vermeide ausgelassenes Spiel an der Straße, an der Leine oder wenn es andere stören oder gefährden könnte.",
    "D": "Freilauf ist am sichersten. Kann ein Hund nicht abgeleint werden, wäge die Möglichkeit eines ruhigen Spiels gegen das Risiko verwickelter Leinen ab."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 26,
  "images": [
    "assets/questions/q026.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "26",
  "uid": "legacy-26",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Aussage beschreibt die Körpersprache dieser Figur?",
  "answers": {
    "A": "Der Hund steht neutral oder aufmerksam da.",
    "B": "Der Hund wirkt gelassen.",
    "C": "Der Hund zeigt aggressives Verhalten.",
    "D": "Der Hund nimmt eine unterwürfige Haltung ein."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 27,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "27",
  "uid": "legacy-27",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Gründe können dafür sprechen, vorerst keinen Hund anzuschaffen?",
  "answers": {
    "A": "Durch die Arbeit wäre der Hund jeden Tag länger als sechs Stunden allein.",
    "B": "Eine absehbare Veränderung von Arbeit oder Lebensumständen lässt offen, ob du den Hund weiter halten kannst.",
    "C": "Dir steht kein eigener Garten zur Verfügung.",
    "D": "Du reagierst stark allergisch auf Hundehaare."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 28,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "28",
  "uid": "legacy-28",
  "type": "multi",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wo können Missverständnisse und Konflikte entstehen, wenn Kinder mit einem Hund zusammen sind?",
  "answers": {
    "A": "Ein für das Kind lustiges Spiel kann dem Hund zu viel werden.",
    "B": "Ein Kind reagiert unter Umständen anders, als der Hund es erwartet, weil es dessen Signale falsch liest.",
    "C": "Der gemeinsame Spieltrieb sorgt dafür, dass beide immer problemlos miteinander umgehen.",
    "D": "Die Reaktionen von Kind und Hund lassen sich nicht immer sicher voraussagen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 29,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "29",
  "uid": "legacy-29",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche frühen Erfahrungen erleichtern es einem Welpen, später mit Menschen und Verkehr zurechtzukommen?",
  "answers": {
    "A": "Er lernt Menschen in verschiedenen Lebensaltern in angenehmen Begegnungen kennen.",
    "B": "Er wird entsprechend seiner Belastbarkeit an Straßenverkehr und öffentliche Verkehrsmittel herangeführt.",
    "C": "Um ihn vor Überlastung zu schützen, sollte er fast alle Erfahrungen zu Hause sammeln.",
    "D": "Um Trennung zu lernen, sollte er regelmäßig in einem Zwinger untergebracht werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 30,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "30",
  "uid": "legacy-30",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Was gilt beim Freilauf eines Hundes im Wald in Nordrhein-Westfalen?",
  "answers": {
    "A": "Abseits der Wege muss der Hund nach dem Landesforstgesetz grundsätzlich an die Leine. Auf Wegen können weitere Vorschriften gelten, etwa in einem Schutzgebiet.",
    "B": "Wenige Minuten ohne Leine abseits des Weges sind grundsätzlich erlaubt.",
    "C": "Wo Freilauf erlaubt ist, sollte der Hund sicher abrufbar bleiben. Schon aufgescheuchtes Wild kann durch Stress oder Flucht gefährdet werden.",
    "D": "Beim Betreten des Waldes sind Tiere, Pflanzen und Bewirtschaftung zu schonen. Andere Waldbesucher sollen sich weiterhin angemessen erholen können."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 31,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "31",
  "uid": "legacy-31",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Beobachtungen sprechen dafür, dass ein Hund gegenüber einem Artgenossen imponiert?",
  "answers": {
    "A": "Sein Blick ist starr und geht am Artgenossen vorbei.",
    "B": "Er richtet sich mit erhobenem Kopf und hoch getragener Rute auf und geht steif. Die Ohren stehen aufrecht.",
    "C": "Er bellt mit nach hinten gelegten Ohren.",
    "D": "Er hält die Rute steil nach oben. Bei Erregung sind schnelle, kurze Wedelbewegungen möglich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 32,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "32",
  "uid": "legacy-32",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Bedürfnisse gehören zur täglichen Versorgung eines Hundes?",
  "answers": {
    "A": "Plane genügend körperliche und geistige Beschäftigung ein. Ihr Umfang richtet sich nach Alter und Gesundheit.",
    "B": "Ermögliche ausreichend Kontakt zu Menschen und anderen Hunden. Art und Dauer richten sich nach dem einzelnen Tier.",
    "C": "Sorge für eine ausreichende Futtermenge und jederzeit frisches Trinkwasser.",
    "D": "Bringe den Hund überwiegend in einem Zwinger mit isoliertem Boden unter."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 33,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "33",
  "uid": "legacy-33",
  "type": "multi",
  "topics": ["Haltung und Pflege"],
  "reworded": true,
  "prompt": "Was gilt für die Aufsicht, wenn Kinder mit einem Hund spielen?",
  "answers": {
    "A": "Bei einem Familienhund kann man das Kind allein mitspielen lassen, denn gegenüber Familienmitgliedern besteht kein Bissrisiko.",
    "B": "Kennt und mag der Hund die Kinder, können sie allein mit ihm spielen.",
    "C": "Eine aufmerksame Aufsichtsperson sollte dabeibleiben, weil eine Begegnung jederzeit kippen kann.",
    "D": "Bei einem kleinen Hund kann die Aufsicht entfallen, weil er keine Verletzungen verursachen kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 34,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "34",
  "uid": "legacy-34",
  "type": "multi",
  "topics": ["Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wovon hängt es ab, ob eine Aufzucht im Garten dem Welpen genügend Erfahrungen bietet?",
  "answers": {
    "A": "Die naturnahe Umgebung reicht aus, um die Welpen widerstandsfähig zu machen.",
    "B": "Wenn die Welpen nur im Garten sind, fehlen ihnen ausreichende Erfahrungen mit Menschen und dem Leben im Haushalt.",
    "C": "Entscheidend ist, ob der Welpe trotz Aufzucht im Garten angenehme Kontakte zu Menschen und Hunden hat und Alltagsreize in verträglicher Form kennenlernt.",
    "D": "Wegen möglicher Krankheitserreger sollten Welpen vor der zwölften Woche überhaupt nicht ins Freie."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 35,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "35",
  "uid": "legacy-35",
  "type": "multi",
  "topics": ["Gesundheit", "Recht"],
  "reworded": true,
  "prompt": "Was spricht dafür, einen Hund per Transponder zu kennzeichnen?",
  "answers": {
    "A": "Die Chipnummer identifiziert den Hund und kann über eine Registrierung zum Halter führen. Für große Hunde gilt in NRW eine Kennzeichnungspflicht ab 40 cm Widerristhöhe oder 20 kg Gewicht.",
    "B": "Ein ISO-konformer Chip lässt sich mit einem kompatiblen Lesegerät auch außerhalb Deutschlands auslesen.",
    "C": "Das Einsetzen unter die Haut erfolgt bei einem üblichen Eingriff in der Regel ohne Vollnarkose.",
    "D": "Der Einsatz ist wegen einer grundsätzlichen gesundheitlichen Belastung durch Transponder nicht sinnvoll."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 36,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "36",
  "uid": "legacy-36",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Jemand bewirft seinen Hund zur Korrektur mit einem Schlüsselbund oder einer Kette. Welche unerwünschten Folgen sind möglich?",
  "answers": {
    "A": "Der Hund kann später auch alltägliches Schlüsselklappern mit dem Schreck verbinden.",
    "B": "Das Verhalten lässt sich auf diese Weise ohne Risiko unterbrechen.",
    "C": "Erschrecken oder Schmerzen können so viel Stress auslösen, dass das Lernen erschwert wird und der Hund unsicherer wird.",
    "D": "Der Hund kann auf den falschen Auslöser reagieren. Dadurch können neue Verhaltensprobleme entstehen oder vorhandene zunehmen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 37,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "37",
  "uid": "legacy-37",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Was sollte bei einer artgerechten Hundehaltung gewährleistet sein?",
  "answers": {
    "A": "Der Hund hat jeden Tag häufig Gelegenheit zum Kontakt mit Menschen oder Artgenossen.",
    "B": "Er hat ausreichend Raum, um sich zu bewegen.",
    "C": "Für einen gesunden Hund können drei Spaziergänge mit insgesamt etwa zwei Stunden Auslauf als Orientierung dienen. Entscheidend ist sein individueller Bedarf.",
    "D": "Für den Krankheitsfall ist medizinische Versorgung möglich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 38,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "38",
  "uid": "legacy-38",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Welches Verhalten von Kindern kann ein Hund bei einer Begegnung als unangenehm oder bedrohlich empfinden?",
  "answers": {
    "A": "Das Kind fixiert den Hund mit direktem Blick.",
    "B": "Das Kind schaut am Hund vorbei.",
    "C": "Das Kind hebt ruckartig beide Arme, läuft weg oder wird laut.",
    "D": "Die Hand des Kindes kommt beim Streicheln von oben auf den Kopf zu."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 39,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "39",
  "uid": "legacy-39",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was hilft einem Welpen dabei, mit seinem Menschen zu lernen?",
  "answers": {
    "A": "Gezielte Übungen sollten erst beginnen, wenn der Hund mindestens sechs Monate alt ist.",
    "B": "Übe in kurzen Abschnitten, weil die Aufmerksamkeit schnell nachlässt.",
    "C": "Vermeide strafende Reize, die Furcht vor Menschen auslösen und Vertrauen kosten können.",
    "D": "Bestätige erwünschtes Verhalten von Anfang an. So erlebt der Hund die Zusammenarbeit als lohnend."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 40,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "40",
  "uid": "legacy-40",
  "type": "multi",
  "topics": ["Gesundheit", "Recht"],
  "reworded": true,
  "prompt": "Was spricht dafür, den Tollwutimpfschutz eines Hundes je nach Situation aktuell zu halten?",
  "answers": {
    "A": "Für jeden in Deutschland gehaltenen Hund besteht unabhängig von Haltung und Reisen eine allgemeine Impfpflicht.",
    "B": "Tollwut kann von erkrankten Tieren auf Menschen übertragen werden.",
    "C": "Weil terrestrische Tollwut in Deutschland getilgt ist, ist Tollwutschutz in jeder denkbaren Situation überflüssig.",
    "D": "Ein nachgewiesener wirksamer Schutz kann bei Verdacht auf Kontakt mit einem tollwutkranken Tier rechtlich einen Unterschied machen. Für viele Reisen, etwa grenzüberschreitend innerhalb der EU, ist er Voraussetzung."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 41,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "41",
  "uid": "legacy-41",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Ein Hund legt seinen Kopf auf den Rücken eines Artgenossen. Was kann er mit dieser Geste ausdrücken?",
  "answers": {
    "A": "Als Zeichen der Unterordnung.",
    "B": "Als Einladung zum Spielen.",
    "C": "Als Hinweis auf Müdigkeit.",
    "D": "Als Geste des Imponierens."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 42,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "42",
  "uid": "legacy-42",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Beispiele beschreiben eine Haltung, bei der Bedürfnisse des Hundes deutlich zu kurz kommen?",
  "answers": {
    "A": "Ein großer Hund lebt in einer kleinen Wohnung und ist täglich mehrere Stunden mit seinem Menschen draußen unterwegs.",
    "B": "Ein kranker Hund wird aus Kostengründen dem Tierarzt nicht vorgestellt.",
    "C": "Ein allein gehaltener Hund bleibt täglich mehr als acht Stunden ohne Gesellschaft in Wohnung oder Zwinger.",
    "D": "Ein gesunder Junghund kommt täglich nur dreimal je eine Viertelstunde an kurzer Leine hinaus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 43,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "43",
  "uid": "legacy-43",
  "type": "multi",
  "topics": ["Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wie lässt sich das Spiel zwischen Kind und Hund absichern?",
  "answers": {
    "A": "Eine erwachsene Person bleibt aufmerksam dabei und kann es beenden, sobald es einem der beiden zu viel wird.",
    "B": "Zuerst sollte man mit Unterordnungsübungen nachweisen, dass der Hund das Kind als ranghöher ansieht.",
    "C": "Verteidigt der Hund Spielzeug gegenüber dem Kind, eignet sich gemeinsames Spiel damit nicht.",
    "D": "Auf wildes Gerangel und ungestümes Hinterherlaufen sollte man verzichten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 44,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "44",
  "uid": "legacy-44",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche Art von Übungen passt zu einem Welpen?",
  "answers": {
    "A": "Vermittle Regeln geduldig und bleib dabei berechenbar.",
    "B": "Sorge für angenehme Kontakte und dosiere neue Alltagsreize so, dass der Welpe sie bewältigen kann.",
    "C": "Setze schon früh etwas Druck ein, damit sich falsche Gewohnheiten gar nicht erst bilden.",
    "D": "Lass Übungen als Spiel beginnen, in dem der Welpe ohne Druck lernen kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 45,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "45",
  "uid": "legacy-45",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Fragen zu Wohnung und Nachbarschaft solltest du vor dem Einzug eines Hundes klären?",
  "answers": {
    "A": "Wie viel Bewegungsraum braucht der gewünschte Hund und wie wichtig sind ihm Aufenthalte im Freien?",
    "B": "Jeder Hund passt sich problemlos der Wohnung an. Deshalb spielt die Wohnsituation keine Rolle.",
    "C": "Hast du in der Mietwohnung geklärt, ob die Haltung erlaubt ist?",
    "D": "Wie bellfreudig ist der Hund voraussichtlich und könnte das die Nachbarschaft stören?"
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 46,
  "images": [
    "assets/questions/q046.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "46",
  "uid": "legacy-46",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Beschreibung erfasst die Signale des dargestellten Hundes am besten?",
  "answers": {
    "A": "Der Hund bleibt neutral oder schaut aufmerksam.",
    "B": "Er zeigt deutliche Erschöpfung.",
    "C": "Er droht aus Unsicherheit.",
    "D": "Er zeigt Unterordnung und setzt gleichzeitig zu einer beschwichtigenden Spielaufforderung an."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 47,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "47",
  "uid": "legacy-47",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welchen Vorteil kann es haben, zwei oder mehr Hunde zusammen zu halten?",
  "answers": {
    "A": "Beim mehrstündigen täglichen Alleinbleiben haben die Hunde einen Artgenossen als Sozialpartner.",
    "B": "Durch ständiges gemeinsames Spielen können sie nicht übergewichtig werden.",
    "C": "Verstehen sie sich gut, kann der Kontakt zu Artgenossen ihr Leben bereichern.",
    "D": "Der zweite Hund lernt doppelt so schnell, weil er sich alles Wichtige vom ersten abschaut."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 48,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "48",
  "uid": "legacy-48",
  "type": "multi",
  "topics": ["Verhalten"],
  "prompt": "Es kommt relativ häufig vor, dass Hunde Kinder im Gesicht verletzen. Warum?",
  "answers": {
    "A": "Das Gesicht des Kindes ist oft in Schnauzenhöhe.",
    "B": "Kinder umarmen Hunde gerne und geben ihnen Küsse. Einigen Hunden ist diese Nähe zu viel und sie versuchen sich durch Schnappen aus der Situation zu befreien.",
    "C": "Die Gesichtsverletzungen entstehen fast nie durch Bisse, sondern wenn die Kinder angesprungen werden und dabei hinfallen.",
    "D": "Hunde können in seltenen Fällen versehentlich das Gesicht eines Kindes verletzen, wenn sie über das „Lefzenlecken“ Beschwichtigung signalisieren wollen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 49,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "49",
  "uid": "legacy-49",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Vorbereitungen sind sinnvoll, bevor ein Welpe einzieht?",
  "answers": {
    "A": "Plane anfangs viel Betreuungszeit ein. Es kann Monate dauern, bis der Hund schrittweise mehrere Stunden allein bleiben kann.",
    "B": "Informiere dich gründlich über den Züchter und über charakterliche und erbliche Anlagen der Hunde.",
    "C": "Sorge zwingend für einen Garten, weil ein Welpe sonst kaum stubenrein werden kann.",
    "D": "Prüfe, ob dir die Haltung auch auf längere Sicht in deinem Alltag möglich ist."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 50,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "50",
  "uid": "legacy-50",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Darf ein Hund im öffentlichen Straßenverkehr vom Pkw aus mitgeführt werden, indem er daneben herläuft?",
  "answers": {
    "A": "Bei Zeitdruck ist das ausnahmsweise zulässig.",
    "B": "Das Führen vom Kraftfahrzeug aus ist nach der Straßenverkehrs-Ordnung untersagt.",
    "C": "Nach einer Gewöhnungsphase ist es vom Auto aus erlaubt.",
    "D": "Vom Pkw aus darf man Hunde führen, wenn man dafür einen öffentlichen Feldweg nutzt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 51,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "51",
  "uid": "legacy-51",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Ein Hund spannt den Körper an und hält den Blick starr auf einen Menschen oder einen Artgenossen gerichtet. Welches Signal ergibt sich aus der Kombination?",
  "answers": {
    "A": "Er bekundet damit Zuneigung.",
    "B": "Er zeigt lediglich unverfängliches Imponieren.",
    "C": "Er droht auf offensive Weise.",
    "D": "Er nimmt freundlich sozialen Kontakt auf."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 52,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "52",
  "uid": "legacy-52",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welcher zusätzliche Aufwand kann bei der Haltung mehrerer Hunde entstehen?",
  "answers": {
    "A": "Wenn gemeinsames Spazierengehen nicht klappt, können getrennte Runden nötig werden.",
    "B": "Die Erziehung kann mehr Arbeit machen, weil du mit jedem Hund üben musst.",
    "C": "Futter, Behandlungen, Steuern, Versicherung und Ausstattung bringen Kosten für weitere Tiere mit sich.",
    "D": "Die Hunde lernen voneinander ausschließlich erwünschtes Verhalten. Dadurch wird die Erziehung sehr einfach."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 53,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "53",
  "uid": "legacy-53",
  "type": "multi",
  "reworded": true,
  "prompt": "Ein unbekannter Hund rennt auf dich und dein Kind zu. Wie kannst du dein Kind schützen und dabei ruhig bleiben?",
  "answers": {
    "A": "Ich hebe das Kind unvermittelt hoch, bevor der Hund es erreicht.",
    "B": "Ich fixiere den Hund mit den Augen und treibe ihn fort.",
    "C": "Ich bleibe ruhig, halte mich zwischen Kind und Hund und nehme das Kind bei Bedarf langsam hoch.",
    "D": "Ich mache mich mit erhobenen Armen groß und werde laut."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 54,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "54",
  "uid": "legacy-54",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Welche Beobachtungen sollten dich bei der Herkunft eines angebotenen Welpen vorsichtig machen?",
  "answers": {
    "A": "Die Mutter bellt alle Ankommenden an oder die Welpen bellen, verstecken sich oder weichen Besuchern aus.",
    "B": "Für die Welpen gibt es keinen Abstammungsnachweis.",
    "C": "Du bekommst nur die Welpen zu sehen und kannst die Mutterhündin nicht mit ihnen erleben.",
    "D": "Die Welpen kommen auf alle Besucher zugelaufen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 55,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "55",
  "uid": "legacy-55",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Wie kannst du einen Hund bei der Fahrt im Pkw sicher transportieren?",
  "answers": {
    "A": "Der Beifahrersitz ist ohne weitere Voraussetzungen der passende Platz.",
    "B": "Der Hund darf ausschließlich im Kofferraum mitfahren.",
    "C": "Der Hund ist so zu sichern, dass er bei Fahrmanövern nicht unkontrolliert im Auto bewegt wird.",
    "D": "Eine geeignete Transportbox kann verwendet werden, wenn sie im Fahrzeug wirksam befestigt ist, beispielsweise auf der Rückbank oder im Gepäckraum."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 56,
  "images": [
    "assets/questions/q056.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "56",
  "uid": "legacy-56",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Wie ist das Gesamtbild des Hundes in dieser Zeichnung zu lesen?",
  "answers": {
    "A": "Der Hund wirkt verängstigt und zeigt Unterordnung.",
    "B": "Die Haltung wirkt unbeteiligt oder aufmerksam.",
    "C": "Der Hund ist erregt und droht aus Unsicherheit.",
    "D": "Der Hund droht selbstsicher."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 57,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "57",
  "uid": "legacy-57",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Wodurch zeichnet sich bei einem Welpenkauf eine verantwortungsvolle Zucht aus?",
  "answers": {
    "A": "Die Person verkauft mehrere Rassen, hält sie in sauberen Zwingern und schirmt sie von Besuchern ab.",
    "B": "Sie beantwortet Fragen offen und spricht auch über mögliche Nachteile der Rasse.",
    "C": "Sie sorgt für ständig verfügbare Welpen, damit jede Nachfrage sofort gedeckt ist.",
    "D": "Die Welpen wachsen mit Familienanschluss auf und lernen früh unterschiedliche Alltagssituationen kennen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl"
}, {
  "id": 58,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "58",
  "uid": "legacy-58",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Ein Kind trifft auf einen unbekannten Hund. Welches Verhalten ist angemessen?",
  "answers": {
    "A": "Vorbeigehen, ohne den Hund zu fixieren oder anzusprechen.",
    "B": "Vor einer Annäherung die Bezugsperson des Hundes fragen.",
    "C": "Direkt hingehen und den Hund ohne Rückfrage berühren.",
    "D": "Sich leise von hinten nähern und kurz über den Rücken streichen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 59,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "59",
  "uid": "legacy-59",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was ist mit einer körperlichen Blockade als Korrektur gemeint und wie kann sie sich auswirken?",
  "answers": {
    "A": "Gemeint ist häufig, dem Hund durch eine mehr oder weniger drohende Körperhaltung den Weg zu versperren.",
    "B": "Nimmt der Hund die Geste als Bedrohung wahr, kann er unsicher werden. Dauerhaft kann das Abwehrverhalten oder andere Probleme fördern.",
    "C": "In den Weg treten oder den Hund wegstoßen vermittelt ihm, wie er sich entspannen kann.",
    "D": "Aus der körperlichen Sperre versteht der Hund zuverlässig, welches Verhalten künftig erwünscht ist."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 60,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "60",
  "uid": "legacy-60",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Welche Vorschriften können beim Halten eines Hundes eine Rolle spielen?",
  "answers": {
    "A": "Unter anderem Vorschriften zu Schadensersatz, Straftaten, Bußgeldern und Tierschutz.",
    "B": "Regeln des Bundeslands und der Gemeinde für die Hundehaltung.",
    "C": "Die bundesweit geltende Verordnung über die Haltung von Hunden.",
    "D": "Keine, denn Unkenntnis einer Vorschrift genügt als Rechtfertigung."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 61,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "61",
  "uid": "legacy-61",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Ein Hund bleibt flach liegen und fixiert einen näher kommenden Artgenossen. Welche Reaktionen können daraus folgen?",
  "answers": {
    "A": "Er kann aus der Haltung heraus zu einem spielerischen oder ernst gemeinten Angriff ansetzen.",
    "B": "Er kann auch erst aufstehen, wenn der andere Hund da ist, und dann gewöhnlich Kontakt aufnehmen.",
    "C": "Die Haltung geht allein auf starke Bauchschmerzen zurück und hat mit dem kommenden Hund nichts zu tun.",
    "D": "Er duckt sich in dieser Situation aus Angst."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 62,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "62",
  "uid": "legacy-62",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung", "Haltung und Pflege"],
  "prompt": "Was hilft einem Hund, Vertrauen zu seiner Bezugsperson aufzubauen?",
  "answers": {
    "A": "Im Haus muss der Hund stets auf seinem Platz bleiben.",
    "B": "Beim Spaziergang muss der Hund immer hinter der Bezugsperson laufen.",
    "C": "Die Bezugsperson geht verlässlich mit ihm um und schüchtert ihn nicht ein.",
    "D": "Hund und Mensch machen miteinander positive Erfahrungen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 63,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "63",
  "uid": "legacy-63",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wann endet die frühe Sozialisierungsphase eines Welpen ungefähr?",
  "answers": {
    "A": "Das Ende der achten Woche.",
    "B": "Ungefähr das Ende der zwölften bis sechzehnten Woche.",
    "C": "Den Eintritt der Geschlechtsreife.",
    "D": "Das Ende des ersten Lebensjahres."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 64,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "64",
  "uid": "legacy-64",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Was gilt nach der Tierschutz-Hundeverordnung für das Anbinden als Haltungsform?",
  "answers": {
    "A": "Dazu gibt es keine rechtlichen Anforderungen.",
    "B": "Es ist als Haltungsform zulässig, sobald der Hund sich bewegen und bequem hinlegen kann.",
    "C": "Als Haltungsform ist es immer zulässig, wenn die Leine mindestens drei Meter misst.",
    "D": "Die Haltung an einer Anbindung ist grundsätzlich untersagt. Für begleitete Tätigkeiten, für die der Hund ausgebildet ist, gibt es eine begrenzte Ausnahme unter Vorgaben zu Anbindung und Geschirr oder Halsband."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 65,
  "images": [
    "assets/questions/q065.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "65",
  "uid": "legacy-65",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Einordnung passt am ehesten zu dem abgebildeten Hund?",
  "answers": {
    "A": "Er zeigt Angst und nimmt eine unterwürfige Haltung ein.",
    "B": "Er wirkt neutral bis interessiert und aufmerksam.",
    "C": "Er macht einen müden Eindruck.",
    "D": "Er ist aufgeregt und droht aus Unsicherheit."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 66,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "66",
  "uid": "legacy-66",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung", "Haltung und Pflege"],
  "prompt": "Welche Maßnahmen erleichtern das Zusammenleben mit einem Hund?",
  "answers": {
    "A": "Bestärke Verhalten, das du beim Hund fördern möchtest.",
    "B": "Bestehe darauf, dass der Hund beim Spazierengehen immer hinter dir läuft.",
    "C": "Biete Bewegung und Aufgaben an, die Art, Veranlagung und Alter des Hundes entsprechen.",
    "D": "Bestrafe jede Handlung, die dir beim Hund unerwünscht erscheint."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 67,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "67",
  "uid": "legacy-67",
  "type": "multi",
  "topics": ["Verhalten", "Gesundheit"],
  "reworded": true,
  "prompt": "Der Hund ist unsicher oder hat Schmerzen. Welche Alltagshandlungen können ihn zu einer Abwehrreaktion bringen?",
  "answers": {
    "A": "Zum Anleinen von oben über ihn greifen.",
    "B": "Den Hund mit der Hand aus dem Weg drücken.",
    "C": "Das Angebot zum Ballspiel unbeachtet lassen.",
    "D": "Ohne Vorwarnung nach seinem Körper fassen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 68,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "68",
  "uid": "legacy-68",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche Entwicklung setzt die Aufzucht in den ersten drei Lebensmonaten in Gang?",
  "answers": {
    "A": "Frühe Erfahrungen prägen mit, wie ein Hund später ähnliche Eindrücke einordnet.",
    "B": "Die Zeit hat keine besondere Bedeutung, weil alle wichtigen Erfahrungen genauso gut beliebig spät gesammelt werden können.",
    "C": "Bei rascher Hirnentwicklung können geeignete Aufzuchtbedingungen soziale Sicherheit und Gelassenheit gegenüber Umweltreizen fördern.",
    "D": "Die Bindung an die jeweilige Bezugsperson wird in dieser Zeit endgültig festgelegt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 69,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "69",
  "uid": "legacy-69",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Welche rechtlichen Aussagen zum Kürzen von Ohren und Rute treffen zu?",
  "answers": {
    "A": "Maßgeblich ist allein, ob der Rassestandard gekürzte Ohren oder eine kürzere Rute vorsieht.",
    "B": "Bei Welpen bis zur sechzehnten Woche ist das erlaubt, weil sie Eingriffe noch nicht als schmerzhaft empfinden.",
    "C": "Das Kürzen solcher Körperteile ist grundsätzlich untersagt.",
    "D": "Bei einem jagdlich zu führenden Hund kann im begründeten Einzelfall eine Ausnahme für die Rute bestehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 70,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "70",
  "uid": "legacy-70",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten", "Erziehung"],
  "prompt": "Welche Veränderungen während einer Übung können auf Stress beim Hund hinweisen?",
  "answers": {
    "A": "Training macht Hunden grundsätzlich Freude und kann sie deshalb nie belasten.",
    "B": "Auf vertraute Signale antwortet der Hund kaum oder nur mit Mühe. Unter Stress kann ihm auch das Lernen schwerfallen.",
    "C": "Der Hund ist zunehmend unruhig und kann sich schlecht konzentrieren.",
    "D": "Auf bekannte Signale reagiert er spontan und mit sichtbarer Freude."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 71,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "71",
  "uid": "legacy-71",
  "type": "multi",
  "topics": ["Erziehung", "Gesundheit"],
  "reworded": true,
  "prompt": "Auf dem Untersuchungstisch knurrt der Hund vor Angst. Was hilft im Umgang mit dieser Reaktion?",
  "answers": {
    "A": "Selbst möglichst ruhig bleiben.",
    "B": "Sich zeigen lassen, wie man Untersuchungsschritte mit positiver Bestärkung vorbereitet.",
    "C": "Das Warnen korrigieren, damit der Hund es bei weiteren Untersuchungen unterlässt.",
    "D": "Den Hund mit einem Zuruf oder Geräusch so erschrecken, dass er verstummt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 72,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "72",
  "uid": "legacy-72",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Wieso bleibt die Leine beim Gehen bei manchen Hunden auf Zug?",
  "answers": {
    "A": "Der Hund will über die Wegwahl seine höhere Stellung klarstellen.",
    "B": "Der Hund hat lockeres Mitgehen noch nicht gelernt.",
    "C": "Das Tempo seines Menschen ist für ihn ungewohnt langsam oder Reize lenken seine Aufmerksamkeit vom Mitgehen ab.",
    "D": "Der Hund möchte sich einer für ihn belastenden Situation entziehen und zieht davon."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 73,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "73",
  "uid": "legacy-73",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wann kommt der Einstieg in eine geeignete Welpengruppe infrage?",
  "answers": {
    "A": "Nach der Eingewöhnung, sobald Gesundheit, Impfschutz und Gruppensituation passen. Persönliche Kontakte zu geeigneten erwachsenen und jungen Hunden unterstützen das soziale Lernen.",
    "B": "Erst nach Abschluss sämtlicher Welpenimpfungen darf überhaupt Kontakt zu Artgenossen stattfinden. Der Umgang mit anderen Hunden entwickelt sich ohnehin von selbst.",
    "C": "Auf Kontakt zu anderen Welpen sollte man generell verzichten, damit keine Gelenke belastet werden.",
    "D": "Ein täglich anwesender Artgenosse macht weitere passende Sozialkontakte für die Entwicklung grundsätzlich überflüssig."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Aufzucht"
}, {
  "id": 74,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "74",
  "uid": "legacy-74",
  "type": "multi",
  "topics": ["Gesundheit", "Recht"],
  "reworded": true,
  "prompt": "Wann kann eine Kastration eines Hundes nach deutschem Tierschutzrecht zulässig sein?",
  "answers": {
    "A": "Bei tierärztlicher Indikation, zur Verhinderung unkontrollierter Fortpflanzung oder unter den gesetzlichen Voraussetzungen zur weiteren Haltung.",
    "B": "Das Gesetz erlaubt bei einem Hund unter keinen Umständen eine Kastration.",
    "C": "Der Eingriff braucht im konkreten Fall eine zulässige Begründung. Nutzen und mögliche Belastungen für den Hund müssen sorgfältig abgewogen werden.",
    "D": "Erst ab dem ersten Geburtstag und ausschließlich bei Krankheit."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 75,
  "images": [
    "assets/questions/q075.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "75",
  "uid": "legacy-75",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Wie wird die abgebildete Rückenlage im Zusammenhang mit der übrigen Körperhaltung gedeutet?",
  "answers": {
    "A": "Als Ausdruck von Angst und Unterordnung.",
    "B": "Als Einladung zum Kraulen am Bauch.",
    "C": "Als Zeichen von Müdigkeit.",
    "D": "Als Ausdruck von Aggression."
  },
  "requiresVisual": true,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Bilder"
}, {
  "id": 76,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "76",
  "uid": "legacy-76",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Warum kann ein junger oder ängstlicher Hund beim Begrüßen urinieren?",
  "answers": {
    "A": "Meist fehlt ihm die Stubenreinheit.",
    "B": "Es kann sich um Unterwürfigkeitsharnen handeln. Bei einem Artgenossen kann das beschwichtigend wirken.",
    "C": "Der Hund provoziert absichtlich, um zu erfahren, was man ihm durchgehen lässt.",
    "D": "Normalerweise steckt eine körperlich bedingte Störung der Blasenkontrolle dahinter."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 77,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "77",
  "uid": "legacy-77",
  "type": "multi",
  "topics": ["Verhalten", "Gesundheit"],
  "reworded": true,
  "prompt": "Ein bislang friedlicher Hund reagiert plötzlich mit Aggression. Welcher Schritt hat Vorrang?",
  "answers": {
    "A": "Zeitnah in einer Tierarztpraxis abklären lassen, ob etwa Schmerzen oder eine Erkrankung die Veränderung erklären.",
    "B": "Sofort eine deutliche Strafe setzen, um eine Wiederholung zu verhindern.",
    "C": "Abwarten, weil Aggression an sich zum Repertoire eines Hundes gehört.",
    "D": "Nur den Kohlenhydratanteil der Ration erhöhen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 78,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "78",
  "uid": "legacy-78",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was nehmen Hunde an gesprochenen Worten wahr?",
  "answers": {
    "A": "Menschliche Sprache als Sprachsystem wird von Hunden nicht verstanden.",
    "B": "Mit gesprochenen Erklärungen lässt sich gerade nach einem Fehler zuverlässig vermitteln, was falsch war.",
    "C": "Hunde können bekannte Wortklänge wiedererkennen und mit erlernten Bedeutungen verknüpfen.",
    "D": "Hunde verstehen menschliche Sätze weitgehend wie Menschen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 79,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "79",
  "uid": "legacy-79",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Welche Folgen kann es haben, wenn ein Hund bei einem Unfall ungesichert im Pkw ist?",
  "answers": {
    "A": "Der Hund kann aus dem Auto geschleudert werden und danach davonlaufen.",
    "B": "Wenn der Hund vor dem Aufprall auf dem Boden liegt, sind ernste Folgen grundsätzlich ausgeschlossen.",
    "C": "Beim Aufprall kann der Hund selbst schwer verletzt werden und Menschen im Fahrzeug treffen.",
    "D": "Eine fehlende Sicherung kann bei der Beurteilung einer Mitverantwortung des Fahrers eine Rolle spielen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 80,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "80",
  "uid": "legacy-80",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Beobachtungen sprechen dafür, dass beide Hunde freiwillig miteinander spielen?",
  "answers": {
    "A": "Zwischendurch ist eine Aufforderung zum Weiterspielen zu sehen.",
    "B": "Die Hunde bewegen sich ausgelassen und wechseln meistens die Rollen oder Positionen.",
    "C": "Ein Hund wird bedrängt, fiept laut, schnappt zur Abwehr und klemmt die Rute ein.",
    "D": "Solange es keine offenen Wunden gibt, handelt es sich immer um Spiel."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 81,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "81",
  "uid": "legacy-81",
  "type": "multi",
  "topics": ["Verhalten", "Gesundheit"],
  "reworded": true,
  "prompt": "Was lässt sich vor der Kastration eines Rüden über Konflikte mit anderen Rüden sagen?",
  "answers": {
    "A": "Nach dem Eingriff gehen solche Konflikte in jedem Fall zurück.",
    "B": "Der Eingriff kann das Verhalten bei Begegnungen mit Rüden grundsätzlich nicht beeinflussen.",
    "C": "Die Reaktion lässt sich für den einzelnen Hund nicht sicher vorhersagen. Erlerntes Verhalten verschwindet durch den Eingriff nicht automatisch.",
    "D": "Soweit eine Verhaltensänderung durch den Wegfall männlicher Geschlechtshormone zu erwarten ist, müssen diese Hormone beim Verhalten eine Rolle spielen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 82,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "82",
  "uid": "legacy-82",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Ein Hund läuft auf eine unbekannte Person zu und springt sie an. Was sagt das über die Ursache und den Umgang damit aus?",
  "answers": {
    "A": "Die Handlung allein reicht für eine Deutung als Aggression nicht aus. Weil sie jemanden erschrecken oder überfordern kann, sollte man ein anderes Verhalten trainieren.",
    "B": "Das Anspringen belegt für sich eine aggressive Absicht.",
    "C": "Es handelt sich dabei in jedem Fall um eine Aufforderung zum Spiel.",
    "D": "Die Handlung ist ausschließlich als Zuneigung zu verstehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 83,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "83",
  "uid": "legacy-83",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Wonach richten sich die Anforderungen an einen Hundezwinger und seine Nutzung?",
  "answers": {
    "A": "Wer einen Hund hält, kann die Zwingerbedingungen frei bestimmen.",
    "B": "Für diese Haltung ist die Tierschutz-Hundeverordnung heranzuziehen.",
    "C": "Die Haltung im Zwinger ist ausschließlich für Hunde über vierzig Zentimeter Schulterhöhe vorgesehen.",
    "D": "Die Verordnung betrifft unter anderem Fläche und Ausstattung sowie Auslauf und soziale Kontakte."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 84,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "84",
  "uid": "legacy-84",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Aussagen beschreiben ein Kopfhalfter und seine sachgerechte Anwendung?",
  "answers": {
    "A": "Der Nasenriemen soll das Öffnen des Fangs verhindern und erfüllt damit die Funktion eines Beißschutzes.",
    "B": "Ein Band um den Fang ermöglicht eine behutsame Lenkung am Kopf. Ein zweiter Leinenpunkt am Geschirr oder Halsband kann die Führung absichern.",
    "C": "Der Hund wird in kleinen Schritten an das Hilfsmittel gewöhnt. Die praktische Handhabung sollte fachkundig gezeigt werden.",
    "D": "Der Sitz muss Hecheln erlauben und Abstand zu den Augen lassen. Am Kopf darf die Leine keinen Ruck ausüben."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 85,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "85",
  "uid": "legacy-85",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Unter welchen Umständen ist eine aggressive Reaktion eines Hundes möglich?",
  "answers": {
    "A": "Eine unbekannte Person greift unvermittelt nach ihm und er kann nicht weg.",
    "B": "Während der Hund frisst, wird er unterbrochen oder bedrängt.",
    "C": "Der Hund fürchtet sich bei einer Untersuchung oder empfindet die Handlung als schmerzhaft.",
    "D": "Eine unbekannte Person vermeidet es, ihn anzustarren."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 86,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "86",
  "uid": "legacy-86",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Signale können eine angespannte Hundebegegnung beschwichtigen?",
  "answers": {
    "A": "Mit der Zunge kurz über die Nase fahren.",
    "B": "Eine Vorderpfote anheben.",
    "C": "Den Kopf zur Seite drehen.",
    "D": "Den Blick starr geradeaus richten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 87,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "87",
  "uid": "legacy-87",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Unterstützung kann ein zusätzliches Kopfhalfter bei fachgerechter Führung bieten?",
  "answers": {
    "A": "Die Ausrichtung des Kopfs lässt sich mit leichten Signalen beeinflussen.",
    "B": "Auch bei passendem Sitz und korrekter Anwendung ist keine Unterstützung bei der Führung möglich.",
    "C": "Die Führung am Kopf kann bei sorgfältiger Handhabung mit weniger Kraft auskommen.",
    "D": "Der entscheidende Nutzen ist, kräftige Korrekturen an der Leine zu ermöglichen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 88,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "88",
  "uid": "legacy-88",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "An welchen Kombinationen von Signalen lassen sich Angst oder Anspannung erkennen?",
  "answers": {
    "A": "Der Hund duckt sich und sucht einen Fluchtweg.",
    "B": "Er hechelt mit eingeklemmter Rute und zurückgelegten Ohren.",
    "C": "Er wirkt ruhelos, gähnt und fährt sich wiederholt mit der Zunge über die Nase.",
    "D": "Er wedelt mit weiten Bewegungen ungefähr auf Rückenhöhe."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 89,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "89",
  "uid": "legacy-89",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Welche Vorgehensweisen gehören zu einem souveränen Umgang bei der Erziehung?",
  "answers": {
    "A": "Bei unerwünschtem Verhalten drehst du den Hund auf den Rücken und demonstrierst deine Überlegenheit.",
    "B": "Du trainierst auf Vertrauensbasis und bestärkst erwünschtes Verhalten.",
    "C": "Strafen setzt du nicht als gewöhnliches Erziehungsmittel ein.",
    "D": "Du reagierst auf jeden Versuch des Hundes, Aufmerksamkeit zu bekommen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 90,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "90",
  "uid": "legacy-90",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Ein Verhalten soll mit Wasser aus einer Sprühflasche oder dem Geräusch einer Klapperdose unterbrochen werden. Welche Risiken gibt es?",
  "answers": {
    "A": "Die Furcht kann auf ähnliche Laute und Begegnungen übergehen.",
    "B": "Das ist lediglich eine einfache Unterbrechung der Handlung.",
    "C": "Der plötzliche Reiz kann den Hund unter Stress setzen.",
    "D": "Der Hund kann einen anderen Auslöser mit dem Erschrecken verknüpfen. Das kann bestehende Probleme verstärken."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 91,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "91",
  "uid": "legacy-91",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Welches Verhalten kann dem Hund Orientierung geben?",
  "answers": {
    "A": "Du nimmst ihm regelmäßig das Futter oder einen Kauartikel ab.",
    "B": "Bei unerwünschtem Verhalten drückst du ihn zu Boden oder drehst ihn auf den Rücken.",
    "C": "Drängendes Einfordern von Aufmerksamkeit beachtest du nicht.",
    "D": "Du bleibst gelassen und bestärkst Verhalten, das der Hund häufiger zeigen soll."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 92,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "92",
  "uid": "legacy-92",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie gehst du mit einem Hund um, der in bestimmten Situationen starke Angst entwickelt?",
  "answers": {
    "A": "Setze ihn immer wieder direkt dem vollen Auslöser aus, damit er sich daran gewöhnt.",
    "B": "Vermeide vermeidbare Auslöser vorerst und suche tierärztliche Hilfe mit verhaltenstherapeutischer Erfahrung.",
    "C": "Starke oder anhaltende Angst kann Leid verursachen und ist ein Grund für eine fachliche Behandlung.",
    "D": "Es reicht, nichts zu ändern, solange der Alltag der Bezugsperson nicht leidet."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 93,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "93",
  "uid": "legacy-93",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Was kann hinter einer aggressiven Reaktion unmittelbar beim Zusammentreffen zweier Hunde stecken?",
  "answers": {
    "A": "Der Hund möchte damit seine höhere Stellung durch Unterordnung des anderen beweisen.",
    "B": "Die soziale Situation verunsichert den Hund.",
    "C": "Der andere Hund hat ein Drohsignal gezeigt, das die beteiligten Menschen übersehen haben.",
    "D": "Der Hund hat frühere Begegnungen mit ärgerlichen Reaktionen seiner Bezugsperson verknüpft."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 94,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "94",
  "uid": "legacy-94",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Für einen neu übernommenen Hund steht ein Termin in der Praxis an, obwohl er gesund wirkt. Was kann dafür sprechen?",
  "answers": {
    "A": "Anhand seiner Unterlagen kann die Praxis den Impfschutz einordnen.",
    "B": "Der Hund kann Personal und Abläufe kennenlernen.",
    "C": "Der Besuch bringt ohne sichtbare Beschwerden keinen Nutzen und belastet den Hund übermäßig.",
    "D": "Die Praxis kennt seinen unauffälligen Zustand und kann Veränderungen später besser beurteilen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 95,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "95",
  "uid": "legacy-95",
  "type": "multi",
  "reworded": true,
  "prompt": "Du begegnest unterwegs einem Pferd mit Reiter. Was solltest du mit deinem Hund tun?",
  "answers": {
    "A": "Ist der Hund mit Pferden vertraut, ist keine Sicherung nötig.",
    "B": "Rufe den Hund heran und behalte ihn an der Leine, bis das Pferd vorbei ist und du ein Nachlaufen ausschließen kannst.",
    "C": "Geht das Pferd im Schritt, löst es kein Verfolgen aus.",
    "D": "Halte deinen Hund unter Kontrolle. Selbst ein freundlich wirkender Hund kann ein schreckhaftes Pferd verunsichern."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 96,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "96",
  "uid": "legacy-96",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Woran lässt sich eine gute Bindung zwischen Hund und Bezugsperson erkennen?",
  "answers": {
    "A": "In ihrer Gegenwart verhält sich der Hund gelassen und ungezwungen.",
    "B": "Gemeinsame Übungen mit dieser Person machen dem Hund Spaß.",
    "C": "Häufige Wechsel der Bezugsperson sorgen für eine gute Bindung zu allen Menschen.",
    "D": "Eine gute Bindung schließt Verhaltensprobleme vollständig aus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 97,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "97",
  "uid": "legacy-97",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Was hilft dir, gesundheitliche Veränderungen bei deinem Hund möglichst früh zu bemerken oder ihnen vorzubeugen?",
  "answers": {
    "A": "Impfungen und Parasitenvorsorge mit der Tierarztpraxis auf den Hund abstimmen.",
    "B": "Den Hund beim täglichen Kontakt von Kopf bis Pfote ansehen und auch auf Parasiten achten.",
    "C": "Regelmäßige Vorsorgeuntersuchungen wahrnehmen, auch wenn der Hund gesund wirkt.",
    "D": "Den Hund unabhängig vom Bedarf jede Woche baden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 98,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "98",
  "uid": "legacy-98",
  "type": "multi",
  "topics": ["Verhalten"],
  "prompt": "Zwischen zwei Hunden entwickelt sich eine Rauferei. Wie sollte man reagieren?",
  "answers": {
    "A": "Man sollte die raufenden Hunde so lange möglichst laut anschreien, bis sie aufhören sich zu raufen.",
    "B": "Man sollte sich möglichst gar nicht einmischen, sofern die Kräfteverhältnisse nicht zu extrem unterschiedlich sind. Beide Besitzer sollten sich kommentarlos und zügig in entgegengesetzter Richtung von den Hunden entfernen.",
    "C": "Wenn nur zwei Hunde in die Rauferei verwickelt sind, sollte man die Hunde trennen, indem man am Schwanz oder an den Hinterbeinen zieht, und zwar gleichzeitig bei beiden Hunden.",
    "D": "Man sollte den Hund, der angegriffen worden ist, hinterher trösten und den anderen streng zurechtweisen und bestrafen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 99,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "99",
  "uid": "legacy-99",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Wie kann ein Mensch das Vertrauen seines Hundes im Alltag schwächen?",
  "answers": {
    "A": "Indem er unerwünschte Handlungen durch Strafen beantwortet.",
    "B": "Indem er den Hund in einer schwierigen Situation für seine Reaktion scharf zurechtweist.",
    "C": "Indem er häufig etwas mit dem Hund unternimmt.",
    "D": "Indem er den Hund wiederholt zu Erlebnissen zwingt, vor denen er sich fürchtet, etwa schmerzhaftem Bürsten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 100,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "100",
  "uid": "legacy-100",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Ausrüstung kann ein Training für lockeres Gehen an der Leine unterstützen?",
  "answers": {
    "A": "Eine Halsung, die sich bei jedem Zug ohne Anschlag schließt.",
    "B": "Ein passend eingestelltes, sanft und fachkundig geführtes Kopfhalfter, das nicht einschnürt.",
    "C": "Ein gut sitzendes Brustgeschirr mit vorderem Befestigungsring, sofern es die Vorderläufe beim Gehen nicht behindert.",
    "D": "Ein Halsband mit einer Leine, über die man besonders leicht ruckartig einwirken kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 101,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "101",
  "uid": "legacy-101",
  "type": "multi",
  "reworded": true,
  "topics": ["Haltung und Pflege"],
  "prompt": "Woran lässt sich der passende Bewegungsumfang für einen Hund festmachen?",
  "answers": {
    "A": "Unter anderem an seiner Größe, seinem Alter und seiner Gesundheit.",
    "B": "Hunde sind von Natur aus bequem und kommen grundsätzlich mit sehr wenig Bewegung aus.",
    "C": "Junge Hunde dürfen wegen ihrer Gelenke höchstens fünf Minuten Auslauf pro Lebensmonat bekommen.",
    "D": "Maßgeblich ist vor allem das Futter. Ein großer Fleischanteil verlangt mehr Auslauf."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 102,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "102",
  "uid": "legacy-102",
  "type": "multi",
  "reworded": true,
  "prompt": "Auf der Wiese spielen Kinder Fußball und dein Hund ist ohne Leine. Wie gehst du vorbei?",
  "answers": {
    "A": "Auf einer Auslauffläche darf der Hund ungehindert laufen. Fordere die Kinder zum Weggehen auf.",
    "B": "Ein friedlicher Hund muss nicht gesichert werden. Für einen beschädigten Ball gibt es die Haftpflicht.",
    "C": "Führe den Hund an der Leine vorbei und gib ihn erst wieder frei, wenn er sicher nicht zurück zum Spiel rennt.",
    "D": "Nur ein großer Hund muss hier an die Leine."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 103,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "103",
  "uid": "legacy-103",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was kann ein Hund davon haben, wenn du Berührungen kleinschrittig und mit positiver Bestärkung übst?",
  "answers": {
    "A": "Du kannst eine verlässlichere Grundlage für gegenseitiges Vertrauen schaffen.",
    "B": "Notwendige Pflege wird leichter durchführbar.",
    "C": "Angenehme Nähe kann die Beziehung fördern.",
    "D": "Es genügt, dem Hund seinen Platz in der Rangordnung zu zeigen. Dann ist Berührungstraining überflüssig."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 104,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "104",
  "uid": "legacy-104",
  "type": "multi",
  "reworded": true,
  "prompt": "Wer soll nach einem Spaziergang aus Sicht der Hundehaltung dafür sorgen, dass der Hundekot entfernt wird?",
  "answers": {
    "A": "Die Gemeinde als Gegenleistung für die Hundesteuer.",
    "B": "Die Person, die den Hund hält.",
    "C": "Alle Personen, die den Kot zufällig sehen.",
    "D": "Niemand, weil sich Kot von selbst zersetzt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 105,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "105",
  "uid": "legacy-105",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Hinweise helfen, die gemessene Temperatur eines erwachsenen Hundes in Ruhe einzuordnen?",
  "answers": {
    "A": "Eine rektale Messung um 38 °C ist bei einem erwachsenen Hund in Ruhe plausibel.",
    "B": "Eine rektale Temperatur um 36 °C ist bei einem erwachsenen Hund in Ruhe der Normalwert.",
    "C": "Eine feuchte, kühle Nase ist ein verlässlicher Ersatz für das Thermometer.",
    "D": "Ein rektaler Wert von 39,3 °C oder darüber kann bei einem Hund in Ruhe auf Fieber hinweisen und sollte mit Blick auf Zustand und Messbedingungen beurteilt werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 106,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "106",
  "uid": "legacy-106",
  "type": "multi",
  "reworded": true,
  "prompt": "Du kommst beim Spaziergang an einem Kinderspielplatz vorbei. Wie verhinderst du, dass dein Hund die Kinder bedrängt?",
  "answers": {
    "A": "Ich lasse ihn bei spielenden Kindern mitmachen, wenn er sonst freundlich zu ihnen ist.",
    "B": "Ich leine den Hund für das Vorbeigehen an.",
    "C": "Wenn der Platz gerade leer ist, lasse ich ihn frei durch die Spielfläche laufen.",
    "D": "Ich lasse ihn frei, weil kleine Hunde für Kinder prinzipiell ungefährlich sind."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten", "Recht"]
}, {
  "id": 107,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "107",
  "uid": "legacy-107",
  "type": "multi",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wie können Erwachsene Begegnungen zwischen Kindern und einem Hund absichern?",
  "answers": {
    "A": "Sie achten auf frühe Stresssignale und unterbrechen den Kontakt, sobald der Hund Abstand braucht.",
    "B": "Mit einem Maulkorb kann der Hund ohne weitere Aufsicht zwischen spielenden Kindern laufen.",
    "C": "Bei einem Hund, den Kinder verunsichern, helfen Abstand und gesicherte Führung. Ein geeignetes, positiv antrainiertes Körbchen kann zusätzlich absichern.",
    "D": "Solange das Verhalten des Hundes in solchen Situationen unklar ist, behalten Erwachsene beide Seiten im Blick und verhindern bei Bedarf eine Annäherung."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 108,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "108",
  "uid": "legacy-108",
  "type": "multi",
  "reworded": true,
  "prompt": "In welchen der folgenden Situationen ist es sinnvoll, den Hund anzuleinen?",
  "answers": {
    "A": "Beim Gehen im Stadtzentrum und entlang dicht befahrener Straßen.",
    "B": "Auf gemeinsamen Zuwegen und in Treppenhäusern von Wohnanlagen.",
    "C": "Bei einem Besuch im Geschäft, Restaurant oder Hotel.",
    "D": "In Gegenden, in denen vielfach mit Wild zu rechnen ist."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 109,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "109",
  "uid": "legacy-109",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Weshalb solltest du einen Kontakt zweier angeleinter Hunde vorher absprechen?",
  "answers": {
    "A": "Schon die Leine gibt jedem Hund mehr Selbstbewusstsein und sorgt grundsätzlich für Streit.",
    "B": "Beim Umkreisen können die Leinen ineinander geraten. Die Hunde können dann schlechter reagieren und lassen sich bei einer Eskalation schwerer trennen.",
    "C": "Weil Ausweichen eingeschränkt ist, kann Unsicherheit schneller in Abwehr übergehen.",
    "D": "Manche Hunde zeigen an der Leine schneller Abwehr. Darum sollte man den Kontakt abstimmen und den Tieren bei Zustimmung Bewegungsraum lassen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 110,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "110",
  "uid": "legacy-110",
  "type": "multi",
  "topics": ["Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche Rolle spielt das Alter des Kindes für den Alltag mit dem Hund?",
  "answers": {
    "A": "Frühere Erfahrungen können beeinflussen, mit welcher Altersgruppe der Hund sich wohlfühlt.",
    "B": "Ein Hund behandelt jedes Kind der eigenen Familie immer freundlich, unabhängig von dessen Alter.",
    "C": "Sehr kleine Kinder nehmen die Grenzen eines Hundes oft noch nicht zuverlässig wahr.",
    "D": "Ein Hund, dem lautes Toben zu viel ist, kommt unter Umständen mit ruhigen oder älteren Kindern besser zurecht."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 111,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "111",
  "uid": "legacy-111",
  "type": "multi",
  "reworded": true,
  "prompt": "Ein Jogger kommt euch entgegen und dein Hund ist gerade ohne Leine unterwegs. Welche Maßnahme ist sinnvoll?",
  "answers": {
    "A": "Ich lasse ihn laufen. Selbst wenn er hinrennt, wird er den Jogger nicht verletzen.",
    "B": "Ich nehme ihn zu mir an die Leine und gebe ihn erst frei, wenn er sicher nicht mehr hinterherläuft.",
    "C": "Ich begleite den Jogger kurz im Laufschritt, damit mein Hund nur mich beachtet.",
    "D": "Ich verlagere die Rücksicht auf den Jogger und bitte ihn, langsamer zu werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 112,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "112",
  "uid": "legacy-112",
  "type": "multi",
  "topics": ["Erziehung", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Welche Erfahrungen mit Kindern sollte ein Welpe beim Aufwachsen machen?",
  "answers": {
    "A": "Kinder grundsätzlich von Welpen fernhalten, weil sie Hunde immer bedrängen.",
    "B": "Den Hund frei zu Kindern lassen, solange er sich gegen keine ihrer Handlungen sichtbar wehrt.",
    "C": "Angenehmen Kontakt mit einem einzigen Kind anbieten. Das deckt alle Altersgruppen ab.",
    "D": "Gut begleitete Begegnungen mit Kindern in verschiedenen Lebensaltern ermöglichen, die der Welpe als angenehm erlebt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hund und Kind"
}, {
  "id": 113,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "113",
  "uid": "legacy-113",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Wodurch unterscheidet sich die Kastration eines Hundes von einer Sterilisation?",
  "answers": {
    "A": "Nur Rüden werden kastriert. Hündinnen werden ausschließlich sterilisiert.",
    "B": "Bei der Kastration werden die Keimdrüsen entfernt, bei Hündinnen gegebenenfalls auch die Gebärmutter.",
    "C": "Kastration bedeutet, die Eileiter der Hündin oder die Samenleiter des Rüden zu durchtrennen.",
    "D": "Der Eingriff führt zu dauerhafter Unfruchtbarkeit."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 114,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "114",
  "uid": "legacy-114",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Ein Hund hält einen Knochen oder sein Spielzeug fest und verteidigt es. Welche Erklärungen passen zu diesem Verhalten?",
  "answers": {
    "A": "Der Gegenstand ist ihm wichtig. In sicheren Schritten kann er über Bestärkung lernen, ihn freiwillig abzugeben.",
    "B": "Er verteidigt nur gegenüber Personen, die er in der Rangfolge unter sich sieht.",
    "C": "Er benutzt den Gegenstand, um den höheren Rang gegenüber Menschen zu beweisen.",
    "D": "Frühere Strafen bei der Abgabe können dazu führen, dass er beim nächsten Annäherungsversuch eher abwehrt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 115,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "115",
  "uid": "legacy-115",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Mit welcher ungefähren Dauer ist bei der Trächtigkeit einer Hündin zu rechnen?",
  "answers": {
    "A": "Ungefähr zwölf Wochen.",
    "B": "Bei kleinen Rassen ungefähr vier, bei großen ungefähr acht Wochen.",
    "C": "Etwa drei Viertel eines Jahres.",
    "D": "Rund neun Wochen. Der genaue Zeitraum hängt davon ab, von welchem Zeitpunkt aus gerechnet wird."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 116,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "116",
  "uid": "legacy-116",
  "type": "multi",
  "reworded": true,
  "prompt": "Eine Kindergruppe picknickt auf der Hundewiese, während dein Hund frei läuft. Wie passierst du die Gruppe?",
  "answers": {
    "A": "Ich lasse ihn frei, weil ich ihm keinen Angriff auf Kinder zutraue.",
    "B": "Ich nehme ihn an die Leine, damit die Kinder weder bedrängt noch verängstigt werden.",
    "C": "Ich rufe von Weitem, dass die Kinder sich keine Sorgen machen müssen.",
    "D": "Ich fordere die Gruppe mit Hinweis auf den Hundeauslauf auf, den Platz zu räumen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 117,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "117",
  "uid": "legacy-117",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was kann dazu beitragen, dass sich problematische Verhaltensweisen gar nicht erst festigen?",
  "answers": {
    "A": "Jede unerwünschte Handlung mit einer strengen Strafe beantworten.",
    "B": "Sich berechenbar verhalten und die Bedürfnisse des Hundes verstehen.",
    "C": "Fortwährendes Einfordern von Aufmerksamkeit nicht jedes Mal mit Zuwendung bestätigen.",
    "D": "Erwünschtes Verhalten so bestätigen, dass der Hund es gern wieder zeigt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 118,
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "118",
  "uid": "legacy-118",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Ist bereits während der ersten Läufigkeit eine Trächtigkeit möglich?",
  "answers": {
    "A": "Auch in diesem Zyklus kann es zur Befruchtung kommen.",
    "B": "Eine Hündin kann in ihrem ersten Zyklus noch nicht tragend werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 119,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "119",
  "uid": "legacy-119",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Du bist ohne Leine unterwegs und vor dir nähert sich ein angeleinter Hund. Wie führst du deinen Hund durch die Begegnung?",
  "answers": {
    "A": "Ich lasse ihn zum anderen Hund laufen. Artgenossenkontakt ist grundsätzlich wichtiger als vorherige Absprache.",
    "B": "Ich nehme ihn zu mir und halte ihn angeleint, bis er dem anderen nicht mehr nachlaufen wird.",
    "C": "Ich sichere ihn und frage mit Abstand nach, ob eine Begrüßung erwünscht ist. Nur bei Zustimmung und erwartbar ruhiger Begegnung lasse ich ihn dazu.",
    "D": "Ich rufe ihn zu mir an die Leine, lasse der anderen Person Platz und verhindere, dass mein Hund den anderen bedrängt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 120,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "120",
  "uid": "legacy-120",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Welche Gründe sprechen in NRW für eine Haftpflichtversicherung für deinen Hund?",
  "answers": {
    "A": "Selbst ein gut geführter Hund kann einen Schaden verursachen, für den seine Halterin oder sein Halter einstehen muss. Schwere Verletzungen können zu hohen Ersatzansprüchen führen.",
    "B": "Für große Hunde nach § 11 LHundG NRW, ab zwanzig Kilogramm oder vierzig Zentimetern Widerristhöhe im ausgewachsenen Zustand, ist sie vorgeschrieben.",
    "C": "Wer keine Versicherung hat, darf seinen Hund in NRW grundsätzlich an keinem Ort von der Leine lassen.",
    "D": "Für riskante Folgen eines Schadens vorzusorgen, ist bei Hunden grundsätzlich überflüssig."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 121,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "121",
  "uid": "legacy-121",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Signale passen zu ängstlich-unterwürfigem Verhalten?",
  "answers": {
    "A": "Der Hund hält den anderen im Blickkontakt.",
    "B": "Er zieht den Körper zusammen und geht tief.",
    "C": "Er zieht die Rute ein und legt die Ohren zurück.",
    "D": "Er uriniert, während er sich duckt oder auf dem Rücken liegt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 122,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "122",
  "uid": "legacy-122",
  "type": "multi",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Dir begegnet mit deinem unkastrierten Rüden eine läufige Hündin. Wie verhinderst du unerwünschten Kontakt?",
  "answers": {
    "A": "Der Rüde kann frei bleiben, weil allein die Halterin oder der Halter der Hündin sie sichern muss.",
    "B": "Ich rufe den Rüden zurück, leine ihn an und lasse ihn erst wieder frei, wenn er der Hündin sicher nicht nachläuft.",
    "C": "Ich weise die andere Person darauf hin, dass läufige Hündinnen grundsätzlich aus der Öffentlichkeit fernbleiben müssen.",
    "D": "Außerhalb der Stehtage lasse ich beide unbeaufsichtigt spielen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 123,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "123",
  "uid": "legacy-123",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Was kann dahinterstecken, dass die Leine beim Spazierengehen straff bleibt?",
  "answers": {
    "A": "Der Hund zeigt damit, dass er seinen Menschen nicht als ranghöher betrachtet.",
    "B": "Der bewegungsfreudige Hund findet schwer in das langsamere Tempo seines Menschen.",
    "C": "Für den Hund ist nicht erkennbar, welche Gangart erwartet wird.",
    "D": "Das Mitgehen an lockerer Leine wurde noch gar nicht oder noch nicht unter den aktuellen Bedingungen eingeübt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 124,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "124",
  "uid": "legacy-124",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "In welcher Altersspanne werden viele Hündinnen zum ersten Mal läufig?",
  "answers": {
    "A": "Erst dann, wenn das Körperwachstum abgeschlossen ist.",
    "B": "Ungefähr zwischen dem sechsten und zwölften Lebensmonat.",
    "C": "Bei keiner Hündin vor dem achtzehnten Lebensmonat.",
    "D": "Ab dem Wechsel von Welpenfutter auf das Futter für ausgewachsene Hunde."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 125,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "125",
  "uid": "legacy-125",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was kann einem Hund helfen, der im Alltag schwer zur Ruhe kommt?",
  "answers": {
    "A": "Umfang und Art der Bewegung, Beschäftigung und Ruhe prüfen und an den einzelnen Hund anpassen.",
    "B": "Den Hund wiederholt mit Druck auf seinem Platz festhalten, damit er das Liegenbleiben mit Ruhe verbindet.",
    "C": "Entspanntes Verhalten mit ruhiger Aufmerksamkeit unterstützen und Beschäftigung in einem passenden Moment beginnen.",
    "D": "Eine geeignete gemeinsame Aktivität wählen, die der Hund gut bewältigt und an der beide Freude haben."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 126,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "126",
  "uid": "legacy-126",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Reaktionen sind möglich, wenn ein Hund sich fürchtet und bedroht fühlt?",
  "answers": {
    "A": "Er sucht einen Weg aus der Situation.",
    "B": "Wenn er nicht ausweichen kann, geht er möglicherweise zum Angriff über.",
    "C": "Er wedelt und versucht, Futter zu erbetteln.",
    "D": "Er uriniert unter sich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 127,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "127",
  "uid": "legacy-127",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Wie lässt sich die Futtermenge eines gesunden erwachsenen Hundes mit passendem Ausgangsgewicht im Alltag beurteilen?",
  "answers": {
    "A": "Die Ration soll ausreichen, um eine angemessene Körperkondition und ein stabiles gesundes Gewicht zu erhalten.",
    "B": "Ein stets gefüllter Napf funktioniert bei jedem Hund, weil er die richtige Menge selbst bestimmt.",
    "C": "Wenn er nicht gehorcht, setzt man für den Rest des Tages das Futter ab.",
    "D": "Hunde müssen immer etwas hungrig bleiben, damit sie ansprechbar sind."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 128,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "128",
  "uid": "legacy-128",
  "type": "multi",
  "reworded": true,
  "prompt": "Entgegenkommende Personen fühlen sich in der Nähe deines Hundes erkennbar unwohl. Was tust du?",
  "answers": {
    "A": "Ich lasse alles wie es ist, solange mein Hund dort frei laufen darf und freundlich bleibt.",
    "B": "Ich nähere mich den Menschen und versichere ihnen, dass mein Hund freundlich ist.",
    "C": "Ich rufe den Hund und erkläre ihm in Worten, warum die Menschen so reagieren.",
    "D": "Ich nehme den Hund sofort an die Leine, damit er für die anderen berechenbar auf Abstand bleibt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Verhalten"]
}, {
  "id": 129,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "129",
  "uid": "legacy-129",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Unter welchen Bedingungen können Strafen das Vertrauen des Hundes in seine Bezugsperson schwächen?",
  "answers": {
    "A": "Eine zuvor enge Beziehung schützt vor Vertrauensverlust.",
    "B": "Bei einem sensiblen Hund kann schon ein kleiner, für ihn unverständlicher Eingriff ausreichen.",
    "C": "Wenn menschliche Reaktionen unberechenbar sind und von der Tageslaune abhängen.",
    "D": "Das Risiko besteht ausschließlich bei Hunden, die sich auch sonst ängstlich zeigen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 130,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "130",
  "uid": "legacy-130",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Wie lässt sich die Tagesration eines Hundes sinnvoll anbieten?",
  "answers": {
    "A": "Jeder Hund muss zwei Napfmahlzeiten erhalten und darf darüber hinaus nie Futter bekommen.",
    "B": "Die gesamte Tagesration sollte stets nachgefüllt werden, weil alle Hunde die passende Menge selbst wählen.",
    "C": "Nahrungsmenge, Fütterungszeiten und Futterort können an Hund, Futterart und Alltag angepasst werden.",
    "D": "Ein Teil der Ration lässt sich als Belohnung für passende Übungen verwenden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 131,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "131",
  "uid": "legacy-131",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten", "Erziehung"],
  "prompt": "Welche Rolle spielen Haltung und Bewegungen des Menschen für einen Hund?",
  "answers": {
    "A": "Hunde nehmen solche Signale sehr aufmerksam wahr.",
    "B": "Hunde achten nur darauf, wenn sie eigens dafür trainiert wurden.",
    "C": "Das Verhalten von Menschen ist Hunden gleichgültig.",
    "D": "Für Hunde hat menschliche Körpersprache mehr Gewicht als gesprochene Wörter."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 132,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "132",
  "uid": "legacy-132",
  "type": "multi",
  "topics": ["Verhalten"],
  "reworded": true,
  "prompt": "Welche Erfahrungen oder gesundheitlichen Einflüsse können Angstverhalten bei einem Hund mit erklären?",
  "answers": {
    "A": "Belastende Erlebnisse in der Welpenzeit oder ein einzelnes besonders einschneidendes Ereignis.",
    "B": "Dem Hund fehlen frühere geeignete Kontakte oder Erfahrungen mit den Reizen seiner Umgebung.",
    "C": "Schmerzen können Angstverhalten begünstigen oder eine bereits bestehende Auffälligkeit verstärken.",
    "D": "Vorhersehbarer und freundlicher Umgang, der die Möglichkeiten des Hundes berücksichtigt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 133,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "133",
  "uid": "legacy-133",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Wie reagiert man, solange zwei Hunde beim Decken noch miteinander verbunden sind?",
  "answers": {
    "A": "Den Rüden sofort wegziehen, wenn die Paarung unbeabsichtigt ist.",
    "B": "Die Lösung der Verbindung abwarten und bei einer ungeplanten Paarung zeitnah die Tierarztpraxis zu den weiteren Möglichkeiten befragen.",
    "C": "Die Tiere mit kaltem Wasser übergießen, um die Verbindung schneller zu lösen.",
    "D": "Die Tiere beieinander lassen, bis sie sich selbst lösen. Ein gewaltsames Trennen kann die Geschlechtsorgane verletzen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 134,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "134",
  "uid": "legacy-134",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was hilft dir, mit einem ängstlichen Hund so zu üben, dass er ansprechbar bleibt?",
  "answers": {
    "A": "Die Übung so leicht beginnen, dass der Hund sie in einem möglichst ruhigen Zustand verarbeiten kann.",
    "B": "Auf Gesten und Bewegungen verzichten, die der Hund als Bedrohung erleben könnte.",
    "C": "Auf jede Form von Training verzichten, weil ein ängstlicher Hund grundsätzlich beißen wird.",
    "D": "Die Übung genauso durchführen wie mit einem Hund, der die Situation schon entspannt bewältigt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 135,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "135",
  "uid": "legacy-135",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Veränderungen können zu einer Scheinträchtigkeit passen?",
  "answers": {
    "A": "Nach der Läufigkeit können hormonell bedingte Veränderungen mild verlaufen und von selbst abklingen.",
    "B": "Bei ausgeprägten oder anhaltenden Beschwerden sollte die Hündin tierärztlich untersucht werden.",
    "C": "Möglich sind vergrößerte Milchdrüsen, Milchbildung oder das Sammeln und Bewachen von Gegenständen.",
    "D": "Die hormonellen Veränderungen setzen einen Deckakt voraus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 136,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "136",
  "uid": "legacy-136",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie schnell sollte die Belohnung folgen, damit der Hund sie mit der gerade gezeigten Handlung verknüpft?",
  "answers": {
    "A": "Möglichst unmittelbar, idealerweise innerhalb von etwa ein bis zwei Sekunden.",
    "B": "Bis zu fünf Sekunden später ist genauso günstig wie unmittelbar nach der Handlung.",
    "C": "Entscheidend ist allein, wie gern der Hund das Futter frisst.",
    "D": "Bei längeren Handlungen darf man ein paar Minuten verstreichen lassen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 137,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "137",
  "uid": "legacy-137",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "An welchen Veränderungen könntest du eine beginnende Läufigkeit erkennen?",
  "answers": {
    "A": "Die Hündin sucht häufiger das Weite, reagiert weniger auf vertraute Signale oder ist anderen Hündinnen gegenüber reizbarer.",
    "B": "Sie setzt oder markiert öfter Urin.",
    "C": "Sie bekommt Durchfall.",
    "D": "Es ist ein blutiger Ausfluss zu beobachten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 138,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "138",
  "uid": "legacy-138",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Reaktionen kann Strafe im Training auslösen?",
  "answers": {
    "A": "Gehorsam stellt sich dadurch unmittelbar und zuverlässig ein.",
    "B": "Der Hund kann Vertrauen verlieren und auf seinen Menschen mit Unsicherheit reagieren.",
    "C": "Weil Hunde sich gegenseitig begrenzen, macht ihnen das Training mit Strafen auf Dauer Spaß.",
    "D": "Wenn der Hund die Handlung als Bedrohung erlebt, kann er sich aggressiv zur Wehr setzen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 139,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "139",
  "uid": "legacy-139",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Mehrere Hunde verfolgen einen einzelnen und drängen ihn in die Enge. Wie lässt sich diese Situation einordnen?",
  "answers": {
    "A": "Die Gruppe kann dabei unangemessenes Beuteverhalten zeigen.",
    "B": "Das Verhalten kann als Mobbing eingeordnet werden.",
    "C": "Die Hunde regeln damit die Rangposition des verfolgten Tieres.",
    "D": "Das ist ein typischer Ablauf eines gemeinsamen Spiels."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundebegegnungen"
}, {
  "id": 140,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "140",
  "uid": "legacy-140",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Ein sonst lebhafter Hund zieht sich plötzlich zurück und reagiert weniger auf seinen Alltag. Was ist daraus zu schließen?",
  "answers": {
    "A": "Solange ein Hund ruhig ist, gibt es keinen Anlass, auf eine Veränderung zu achten.",
    "B": "Das ist meistens eine normale Begleiterscheinung des Älterwerdens.",
    "C": "Die Veränderung kann ein Krankheitsanzeichen sein und sollte tierärztlich abgeklärt werden.",
    "D": "Eine Abklärung ist erst nötig, wenn der Hund selbst sein Lieblingsfutter verweigert."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 141,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "141",
  "uid": "legacy-141",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Wie lassen sich Übungszeiten gestalten, damit ein Hund sich gut konzentrieren kann?",
  "answers": {
    "A": "Eine einzige Einheit pro Tag sollte eine Stunde dauern.",
    "B": "Übe möglichst häufig in kurzen Einheiten.",
    "C": "Übe jeden Tag zur gleichen Uhrzeit. Wie lange, entscheidet allein der Trainingsstand.",
    "D": "Genau zwei Übungen pro Spaziergang genügen. Alles darüber überfordert den Hund."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 142,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "142",
  "uid": "legacy-142",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Ein Hund erbricht seit zwei Tagen und hat dazu starken Durchfall. Welche Schritte haben Vorrang?",
  "answers": {
    "A": "Er braucht zeitnah tierärztliche Hilfe, weil erheblicher Flüssigkeitsverlust lebensgefährlich werden kann.",
    "B": "Eine eigene Behandlung mit Kohletabletten ersetzt die Praxisuntersuchung.",
    "C": "Der Flüssigkeitsverlust muss ausgeglichen werden. Wenn der Hund Wasser nicht bei sich behält, beurteilt die Praxis, ob eine Infusion nötig ist.",
    "D": "Regelmäßige Milchgaben gleichen den Flüssigkeitsbedarf in dieser Situation aus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 143,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "143",
  "uid": "legacy-143",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Was trifft auf das Lernen in unterschiedlichen Lebensphasen zu?",
  "answers": {
    "A": "Nach dem ersten Geburtstag kann ein Hund nichts Neues mehr lernen.",
    "B": "Hunde können in jedem Alter dazulernen.",
    "C": "Frühes Üben kann einfacher sein, weil unerwünschte Gewohnheiten sich noch nicht gefestigt haben.",
    "D": "Mit Erziehung sollte man erst nach dem ersten Geburtstag beginnen, weil Welpen dafür noch zu unreif sind."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 144,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "144",
  "uid": "legacy-144",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche beim Hund durch Impfung bekämpfbaren Krankheiten können auch Menschen betreffen?",
  "answers": {
    "A": "Keine der beim Hund impfpräventablen Erkrankungen kann einen Menschen betreffen.",
    "B": "Tollwut, zum Beispiel wenn virushaltiger Speichel bei einem Biss in eine Wunde gelangt.",
    "C": "Leptospirose.",
    "D": "Jeder Erreger bleibt grundsätzlich auf eine einzige Tierart begrenzt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 145,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "145",
  "uid": "legacy-145",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Vorgehensweisen können beim Umlenken unerwünschten Verhaltens helfen, ohne den Hund zu erschrecken?",
  "answers": {
    "A": "In geeigneten Situationen die Aufmerksamkeit entziehen, wenn gerade sie das Verhalten verstärkt.",
    "B": "Das erwünschte Ergebnis für den Hund unerreichbar machen oder die Situation so gestalten, dass sich das Verhalten für ihn nicht lohnt.",
    "C": "Den Hund mit einer Klapperdose oder Wasser abschrecken, weil er die Handlung grundsätzlich nicht mit seinem Menschen verbindet.",
    "D": "Ihn am Nackenfell schütteln, weil dies als natürliche Erziehung durch die Mutterhündin anzusehen ist."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 146,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "146",
  "uid": "legacy-146",
  "type": "multi",
  "topics": ["Gesundheit", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Was solltest du über das Risiko einer Magendrehung und die Gestaltung der Fütterung wissen?",
  "answers": {
    "A": "Große Hunde mit tiefem Brustkorb haben ein erhöhtes Risiko.",
    "B": "Direkt nach einer größeren Mahlzeit sind Ruhe und der Verzicht auf intensive Belastung sinnvoll.",
    "C": "Kräftige Bewegung unmittelbar nach dem Fressen schützt vor einer Magendrehung.",
    "D": "Bei gefährdeten Hunden lässt sich die Tagesration auf mehrere kleinere Portionen verteilen, um große Einzelmahlzeiten zu vermeiden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 147,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "147",
  "uid": "legacy-147",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Was kommt als Belohnung infrage, wenn der Hund gerade das gewünschte Verhalten gezeigt hat?",
  "answers": {
    "A": "Ein kleines Stück Futter.",
    "B": "Ein Spiel mit dem Menschen oder ein Spielzeug.",
    "C": "Den Hund fest umarmen, ihm ins Ohr loben und ihn auf den Kopf küssen.",
    "D": "Etwas, das für diesen Hund gerade attraktiv ist und sich zeitnah mit dem Verhalten verknüpfen lässt."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 148,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "148",
  "uid": "legacy-148",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Folgen können nach der Kastration einer Hündin auftreten?",
  "answers": {
    "A": "Eine Gewichtszunahme tritt bei jeder Hündin zwangsläufig ein.",
    "B": "Bei den meisten Hündinnen folgt auf den Eingriff eine deutliche Zunahme von Angst oder Aggression.",
    "C": "Bei manchen Hündinnen ändert sich die Beschaffenheit des Haarkleids.",
    "D": "Unwillkürlicher Harnverlust ist eine mögliche Folge und kann tierärztlich behandelt werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 149,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "149",
  "uid": "legacy-149",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche Zusammenhänge kann ein Hund aus der Strafe seiner Bezugsperson lernen?",
  "answers": {
    "A": "Er kann daraus zuverlässig allgemeine Regeln für richtiges Verhalten ableiten.",
    "B": "Er kann lernen, in welchen Situationen Menschen für ihn bedrohlich auftreten.",
    "C": "Er lernt dadurch, seine Bezugsperson zu respektieren.",
    "D": "Er kann den Eingriff mit menschlicher Anspannung, dem Ort der Handlung oder einem zufällig zeitgleichen Reiz verbinden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 150,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "150",
  "uid": "legacy-150",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Welche unbeabsichtigten Auswirkungen kann der Einsatz von Strafen haben?",
  "answers": {
    "A": "Furcht kann sich auf die strafende Person und später auf ähnliche Personen oder Umstände ausweiten.",
    "B": "Bei Schmerzen oder Bedrohung ist Gegenwehr möglich.",
    "C": "Der Hund kann einen zeitgleichen, unbeteiligten Reiz mit der Strafe verbinden. Dadurch kann sich ein neues Problem entwickeln.",
    "D": "Mit Schwierigkeiten ist nicht zu rechnen, weil Hunde die Absicht hinter einer Strafe stets verstehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 151,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "151",
  "uid": "legacy-151",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Warum fordert ein Hund möglicherweise immer wieder Zuwendung ein?",
  "answers": {
    "A": "Das ist eine Charakterfrage. Dreiste Hunde müssen in ihre Schranken gewiesen werden.",
    "B": "Verhalten, auf das Menschen reagieren, kann sich genau durch diese Reaktionen festigen.",
    "C": "Das Verhalten kann ausgeprägter sein, wenn der Hund sehr aktiv ist oder wenig passende Beschäftigung bekommt.",
    "D": "Der Hund verlangt Aufmerksamkeit, um die Kontrolle über seinen Menschen zu übernehmen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme – Verständnis"
}, {
  "id": 152,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "152",
  "uid": "legacy-152",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Warum sollte die Zahngesundheit des Hundes regelmäßig überprüft werden?",
  "answers": {
    "A": "Erkrankungen an Zähnen und Zahnfleisch können schmerzhaft sein und das Wohlbefinden erheblich beeinträchtigen.",
    "B": "Eine Kontrolle ist erst nötig, sobald der Atem auffällig riecht.",
    "C": "Regelmäßiges Kauen schließt Zahnerkrankungen zuverlässig aus.",
    "D": "Schwierigkeiten beim Kauen oder Fressen und schlechter Maulgeruch können spät auffallen. Regelmäßige Kontrollen helfen, Auffälligkeiten früher zu bemerken."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 153,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "153",
  "uid": "legacy-153",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie kannst du das ruhige Alleinbleiben zu Hause vorbereiten?",
  "answers": {
    "A": "Innerhalb der ersten sechs Monate sollte ein Hund nie für einen Moment allein sein.",
    "B": "Wenn möglich übst du schon mit dem Welpen kurze Trennungen von Sekunden. Bei entspanntem Verlauf steigerst du erst auf Minuten und später schrittweise weiter.",
    "C": "Die Dauer wird so langsam erhöht, dass der Hund sich an die Abwesenheit gewöhnen kann.",
    "D": "Ein Hund beherrscht entspanntes Alleinbleiben ohne jede Vorbereitung."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 154,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "154",
  "uid": "legacy-154",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Auffälligkeiten können dich auf Flöhe aufmerksam machen?",
  "answers": {
    "A": "Der Hund kratzt sich öfter als sonst.",
    "B": "Regelmäßiges Baden schließt Flohbefall sicher aus.",
    "C": "Ein Kamm holt kleine dunkle Partikel aus dem Fell.",
    "D": "Der Verdacht lässt sich erst mit einem aufwendigen tierärztlichen Test erkennen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 155,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "155",
  "uid": "legacy-155",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Du findest nach deiner Rückkehr Dinge in der Wohnung zerstört vor. Was kann dazu beitragen, dass der Hund bei Abwesenheit Dinge beschädigt?",
  "answers": {
    "A": "Dem Hund fehlt in der Situation Beschäftigung.",
    "B": "Der Hund möchte sich für das Alleinlassen an seiner Bezugsperson rächen.",
    "C": "Der Hund hat möglicherweise Stress oder Angst bei der Trennung.",
    "D": "Das Verhalten spricht vor allem dafür, dass der Hund hungrig war."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 156,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "156",
  "uid": "legacy-156",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Risiken sind bei Geflügel im Hundefutter zu beachten?",
  "answers": {
    "A": "Geflügel als Zutat ist für Hunde grundsätzlich ungeeignet.",
    "B": "Vor allem gegarte Geflügelknochen können splittern und den Verdauungstrakt verletzen.",
    "C": "Rohes Geflügel kann Salmonellen enthalten. Einfrieren macht belastetes Fleisch nicht verlässlich keimfrei.",
    "D": "Ob das Geflügel roh ist oder Knochen enthält, spielt für die Sicherheit keine Rolle."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 157,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "157",
  "uid": "legacy-157",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Wie wird eine Körperhaltung erklärt, die beim Hund wie ein „schlechtes Gewissen“ aussieht?",
  "answers": {
    "A": "Ein schlechtes Gewissen setzt voraus, dass der Hund das Verbot vorher gelernt hat.",
    "B": "Hunde beurteilen eine Handlung nicht anhand menschlicher Vorstellungen von Gut und Böse.",
    "C": "Der Hund kann den Menschen oder die Situation mit etwas Unangenehmem verbinden. Seine ängstliche, unterwürfige Haltung kann beschwichtigend wirken.",
    "D": "Der Hund empfindet Schuld, solange sein Verhalten höchstens einen halben Tag zurückliegt. Danach erinnert er sich nicht mehr daran."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 158,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "158",
  "uid": "legacy-158",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Hinweise helfen, Schmerzen beim Hund zu erkennen und darauf zu reagieren?",
  "answers": {
    "A": "Bei einem plötzlich einsetzenden Schmerz kann ein Hund laut reagieren. Länger andauernde Schmerzen zeigen sich oft erst an veränderter Aktivität oder am Verhalten.",
    "B": "Bei Schmerzverdacht soll die Ursache tierärztlich abgeklärt und der Hund fachgerecht versorgt werden.",
    "C": "Mögliche Ursachen länger andauernder Schmerzen liegen etwa an Zähnen, Ohren, im Verdauungstrakt oder im Bewegungsapparat.",
    "D": "Werden Angst oder Abwehr auffälliger, kommen Schmerzen als Auslöser oder Verstärker in Betracht."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit",
  "note": "Lösungsschlüssel am 06.11.2026 anhand der offiziellen Rhein-Erft-PDF-Tabelle berichtigt: D ist ebenfalls richtig. Die Tabelle läuft über einen Seitenumbruch."
}, {
  "id": 159,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "159",
  "uid": "legacy-159",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "prompt": "Bei Ihrer Rückkehr sehen Sie, dass Ihr Hund einen Haufen in die Wohnung gemacht hat. Warum kommt Ihr Hund geduckt zu Ihnen, als hätte er ein schlechtes Gewissen?",
  "answers": {
    "A": "Der Hund fühlt sich mit seinem Haufen in der Nähe selbst nicht wohl.",
    "B": "Der Hund hat schon mal die Erfahrung gemacht, dass Sie in einer Situation mit hundlichen Hinterlassenschaften in der Wohnung schlechte Stimmung bekommen haben. Daher kommt er Ihnen unterwürfig entgegen, um Sie zu beschwichtigen.",
    "C": "Der Hund weiß genau, was er falsch gemacht hat und kommt deshalb geduckt auf Sie zu.",
    "D": "Der Hund hat ein schlechtes Gewissen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Umgang und Verständnis"
}, {
  "id": 160,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "160",
  "uid": "legacy-160",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie kannst du vorbeugen, dass sich unerwünschtes Verhalten weiter festigt?",
  "answers": {
    "A": "Einmal laut schimpfen. Dann weiß der Hund dauerhaft, welche Handlung unerwünscht war.",
    "B": "Wenn klar ist, was der Hund in dieser Situation erreichen möchte, kann der Zugang daran geknüpft werden, dass er zuvor ein passendes Verhalten zeigt.",
    "C": "Bei Angst oder Stress die Auslöser in verträglichen Schritten bearbeiten. In einem akuten Konflikt lässt sich die emotionale Reaktion nicht einfach abschalten.",
    "D": "Die Umgebung und den Zeitpunkt vorher so wählen, dass der Hund eine passende Alternative überhaupt zeigen kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen",
  "note": "Lösungsschlüssel am 06.11.2026 anhand der offiziellen Rhein-Erft-PDF-Tabelle berichtigt: D ist ebenfalls richtig. Die Tabelle läuft über einen Seitenumbruch."
}, {
  "id": 161,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "161",
  "uid": "legacy-161",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten", "Haltung und Pflege"],
  "prompt": "Bei welchen Merkmalen sind größere Unterschiede zwischen Hunderassen möglich?",
  "answers": {
    "A": "Bei der Motivation zu laufen und sich zu beschäftigen.",
    "B": "Bei der Neigung, das eigene Gebiet zu verteidigen.",
    "C": "Beim Interesse am Jagen.",
    "D": "Bei der Neigung, ängstlich zu reagieren."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen",
  "note": "Lösungsschlüssel am 06.11.2026 anhand der offiziellen Rhein-Erft-PDF-Tabelle berichtigt: D ist ebenfalls richtig. Die Tabelle läuft über einen Seitenumbruch."
}, {
  "id": 162,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "162",
  "uid": "legacy-162",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Welche Folgen kann es haben, wenn ein Hund eine Übung ausschließlich an demselben Ort lernt?",
  "answers": {
    "A": "An anderen Orten gelingt ihm die Übung womöglich schlechter oder gar nicht.",
    "B": "Sobald die Übung an diesem Ort oft genug gelungen ist, führt der Hund sie überall zuverlässig aus.",
    "C": "Der Übungsort spielt keine Rolle. Entscheidend ist eine gleichbleibende Uhrzeit.",
    "D": "Der Hund kann schon beim Erreichen des Ortes mit der Übung beginnen, auch ohne Signal."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 163,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "163",
  "uid": "legacy-163",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Du entdeckst nach deiner Rückkehr, dass der Hund sich in der Wohnung gelöst hat. Wie gehst du damit um?",
  "answers": {
    "A": "Ich führe ihn zur Stelle und zeige ihm durch Schimpfen, was mich stört.",
    "B": "Ich drücke die Schnauze des Hundes an die Stelle, damit er den Zusammenhang lernt.",
    "C": "Ich begrüße ihn wie gewohnt und überlege, ob die Zeit allein zu lang war.",
    "D": "Ich mache die Stelle sauber, ohne die Reaktion an den Hund zu richten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 164,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "164",
  "uid": "legacy-164",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie setzt du Belohnungen so ein, dass der Hund sie im Training gut zuordnen kann?",
  "answers": {
    "A": "Bestätige die gewünschte Handlung möglichst sofort, als Orientierung innerhalb von etwa zwei Sekunden.",
    "B": "Die Belohnung soll für diesen Hund attraktiv sein und ihn dabei nicht so stark ablenken, dass er nicht weiter üben kann.",
    "C": "Futter ist als Belohnung ungeeignet, weil es zwangsläufig Betteln fördert.",
    "D": "Beim Aufbau bestätigst du das Verhalten zunächst zuverlässig, später richtest du die Verstärkung nach dem Übungsstand und der Schwierigkeit aus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 165,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "165",
  "uid": "legacy-165",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Wie kann sich Futter als Belohnung auf ein bestimmtes Verhalten auswirken?",
  "answers": {
    "A": "Weil sich das Verhalten für den Hund lohnt, zeigt er es künftig eher wieder.",
    "B": "Der Hund führt die Handlung grundsätzlich nur noch aus, wenn er das Futter sieht.",
    "C": "Die Belohnung verweichlicht den Hund. Er sollte aus Treue gehorchen und sich nicht bestechen lassen.",
    "D": "Sobald der Hund bei mir Futter bekommt, erkennt er mich nicht mehr als „Rudelführer“ an."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 166,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "166",
  "uid": "legacy-166",
  "type": "multi",
  "reworded": true,
  "topics": ["Erziehung"],
  "prompt": "Wie kannst du deinen Hund dazu einladen, auf deinen Rückruf zu dir zu kommen?",
  "answers": {
    "A": "Geh in die Hocke und locke ihn zu dir.",
    "B": "Beug dich nach vorn und ruf bedrohlich, um deine Überlegenheit zu zeigen.",
    "C": "Wende dich ab, lauf vom Hund weg und ruf ihn dabei.",
    "D": "Ruf möglichst, wenn der Hund zu dir schaut, und lauf zügig von ihm weg. Ist er abgelenkt, bekommt er den Ruf womöglich nicht mit."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Training"
}, {
  "id": 167,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "167",
  "uid": "legacy-167",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Woran kann sich Stress bei einem Hund unter anderem zeigen?",
  "answers": {
    "A": "Er hechelt.",
    "B": "Er kommt schlecht zur Ruhe.",
    "C": "Bei dauerhaftem Stress kann er stark haaren oder stumpfes Fell entwickeln.",
    "D": "Er richtet die Ohren nach vorn und verfolgt interessiert das Geschehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Ausdrucksverhalten Fragen"
}, {
  "id": 168,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "168",
  "uid": "legacy-168",
  "type": "multi",
  "topics": ["Erziehung", "Gesundheit"],
  "reworded": true,
  "prompt": "Was kann passieren, wenn Ausrüstung beim Führen die Luft abschnürt oder schmerzhaft einschneidet?",
  "answers": {
    "A": "Der Hund kann aus den unangenehmen Erfahrungen Furcht vor seiner Bezugsperson entwickeln.",
    "B": "Richtig angewendet ist solches Material risikofrei und die beste Möglichkeit gegen Leinenziehen.",
    "C": "Druck und Schmerz können Stress hervorrufen.",
    "D": "Der Hund kann andere Auslöser mit dem Schmerz verbinden und später ängstlicher oder abwehrend reagieren."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hilfsmittel"
}, {
  "id": 169,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "169",
  "uid": "legacy-169",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Warum lohnt es sich, schon früh eine Begrüßung ohne Anspringen zu üben?",
  "answers": {
    "A": "Menschen können sich erschrecken oder durch das Anspringen verletzt werden.",
    "B": "Dabei kann Kleidung schmutzig oder beschädigt werden.",
    "C": "Wer angesprungen wird, muss das als reine Freude des Hundes hinnehmen.",
    "D": "Eine im Welpenalter gefestigte Gewohnheit ist später schwerer zu verändern."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 170,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "170",
  "uid": "legacy-170",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Dein Hund ist bei mehreren Begegnungen mit Artgenossen aufgefallen. An wen oder was kannst du dich wenden?",
  "answers": {
    "A": "An eine erfahrene Trainingsfachperson mit positiver Verstärkung oder an eine tierärztliche Praxis mit Schwerpunkt Verhaltenstherapie.",
    "B": "An niemanden. Beißereien bei Spaziergängen sind ein normaler Teil des Kontakts.",
    "C": "An ein Tierheim oder eine Praxis zur Einschläferung, weil Probleme bei Begegnungen grundsätzlich eine weitere Haltung ausschließen.",
    "D": "Ausschließlich an jemanden, der einen Maulkorb anpasst. Auf das Verhalten selbst lässt sich nicht mehr einwirken."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 171,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "171",
  "uid": "legacy-171",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Beeinträchtigungen können bei extrem kurzköpfig gezüchteten Hunden wie Französischen Bulldoggen gehäuft auftreten?",
  "answers": {
    "A": "Verengte Atemwege können die Atmung erschweren und auffällige Atemgeräusche verursachen.",
    "B": "In betroffenen Zuchtlinien können Wirbelfehlbildungen zusätzlich zu Rückenbeschwerden führen.",
    "C": "Hervorstehende Augen und unzureichender Lidschluss können die Augenoberfläche schädigen.",
    "D": "Die eingeschränkte Atmung kann Bewegung und Belastbarkeit erheblich begrenzen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 172,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "172",
  "uid": "legacy-172",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Was kann dazu beitragen, dass ein Hund beim Alleinbleiben Trennungsangst entwickelt?",
  "answers": {
    "A": "Ein zweiter Hund verhindert solche Angst in jedem Fall.",
    "B": "Der Hund konnte das ruhige Alleinbleiben zuvor nicht in seinem eigenen Tempo lernen.",
    "C": "Wie ein Hund auf Trennung reagiert, ist allein angeboren.",
    "D": "Die Bezugsperson war lange viel zu Hause und bleibt dann unvermittelt wieder für längere Zeit weg."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 173,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "173",
  "uid": "legacy-173",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Was sollte man bei der Übernahme eines Hundes aus einem ausländischen Tierschutzprojekt klären?",
  "answers": {
    "A": "Welche Erreger in der Herkunftsregion vorkommen, welcher Schutz vor Überträgern sinnvoll ist und wann Untersuchungen vor und nach der Einreise aussagekräftig sind.",
    "B": "Die Aufnahme reicht aus, damit der Hund mit etwas Zeit an jedem neuen Wohnort und in jeder Alltagssituation zurechtkommt.",
    "C": "Bei unbekannter Vorgeschichte sollte man prüfen, wie der Hund mit Menschen und Umweltreizen umgeht und ob die konkrete Wohnumgebung dazu passt.",
    "D": "Ein vollständiger Impfpass und eine Entwurmung machen weitere Abklärungen entbehrlich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Hundewahl",
  "note": "Formulierungsvariante: Die Kammer- und Rhein-Erft-Fassung unterscheiden sich im Antworttext. Der jeweilige Originalwortlaut bleibt erhalten."
}, {
  "id": 174,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "174",
  "uid": "legacy-174",
  "type": "multi",
  "topics": ["Erziehung", "Recht"],
  "reworded": true,
  "prompt": "Welche Vorgaben setzen dem Hundetraining rechtliche Grenzen?",
  "answers": {
    "A": "Wie trainiert wird, entscheidet sich allein daran, ob die Maßnahme für den Menschen funktioniert.",
    "B": "Das Tierschutzgesetz untersagt Schmerzen, Leiden und Schäden ohne vernünftigen Grund. Fehlendes Trainingswissen begründet solche Einwirkungen nicht.",
    "C": "Die Tierschutz-Hundeverordnung schließt Stachelhalsbänder und andere für den Hund schmerzhafte Mittel beim Training aus.",
    "D": "Die Verordnung spricht für die Ausbildung lediglich rechtlich unverbindliche Empfehlungen aus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 175,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "175",
  "uid": "legacy-175",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Welche Anforderungen und Aufgaben gehören zur Aufzucht bei einer Hündin mit Wurf?",
  "answers": {
    "A": "Zu beachten sind unter anderem die Vorschriften für Platz und Wurfkiste sowie eine Möglichkeit für die Hündin, sich zurückzuziehen.",
    "B": "Die Betreuungsperson ermöglicht den Welpen verträgliche Umwelterfahrungen und angenehme Begegnungen mit verschiedenen Menschen.",
    "C": "Sobald es einen Liegeplatz für alle gibt, kann man die Versorgung und Entwicklung vollständig der Hündin überlassen.",
    "D": "Bei Aufzucht in Innenräumen sind Welpen ab fünf Wochen mindestens täglich für angemessene Dauer ins Freie zu lassen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Haltung"
}, {
  "id": 176,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "176",
  "uid": "legacy-176",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Infektionen können Zecken auf Hunde in Deutschland übertragen, auch wenn manche Überträger nur örtlich oder in Innenräumen vorkommen?",
  "answers": {
    "A": "Je nach Zeckenart und Region kommen Borreliose und Infektionen mit FSME-Viren vor.",
    "B": "Mit Speichel übertragene Erreger spielen bei Zecken beim Hund keine Rolle.",
    "C": "Eine Infektion mit Spulwürmern nach einem Zeckenstich ist das typische Risiko.",
    "D": "Anaplasmen und Babesien können durch in Deutschland vorkommende Zecken übertragen werden. Geeignete Überträger können auch Ehrlichien weitergeben."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 177,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "177",
  "uid": "legacy-177",
  "type": "multi",
  "topics": ["Gesundheit", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Unter welchen Umständen ist eine Trächtigkeit nach Kontakt mit einem Rüden möglich?",
  "answers": {
    "A": "Während der empfängnisfähigen Phase. Nachlassender oder heller werdender Ausfluss kann ein Hinweis sein.",
    "B": "Bei einer ersten Läufigkeit kann noch keine Befruchtung stattfinden.",
    "C": "Eine Befruchtung ist auf den Tag beschränkt, an dem die Blutung einsetzt.",
    "D": "Auch wenn die Hunde nach dem Eindringen eine Zeit lang körperlich verbunden bleiben, ist eine Befruchtung möglich."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 178,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "178",
  "uid": "legacy-178",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Gesundheitsrisiken bestehen, wenn ein Hund allein im Auto warten muss?",
  "answers": {
    "A": "Ein geparkter Wagen kann sich bei Wärme rasch so aufheizen, dass der Kreislauf des Hundes in Gefahr gerät.",
    "B": "Die geschlossene Fahrzeugkabine schützt den Hund bei jeder Außentemperatur.",
    "C": "Bei großer Kälte kann ein Hund im Fahrzeug stark auskühlen.",
    "D": "Der Hund gibt überschüssige Wärme vor allem durch Hecheln ab. In einem heißen Fahrzeug kann ihm das schnell nicht mehr genügen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 179,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "179",
  "uid": "legacy-179",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Fragen zur Gesundheitsvorsorge kannst du in der Tierarztpraxis klären?",
  "answers": {
    "A": "Ob und in welchen Abständen eine Behandlung gegen Würmer angezeigt ist.",
    "B": "Welche Impfungen für den Hund in seiner Lebenssituation infrage kommen.",
    "C": "Beratung ist nur bei sichtbaren Beschwerden möglich.",
    "D": "Wie ein zum Risiko passender Floh- und Zeckenschutz aussehen kann."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 180,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "180",
  "uid": "legacy-180",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Was gehört zu einem sinnvollen Impfschutz beim Hund?",
  "answers": {
    "A": "Die Grundimmunisierung beginnt im Welpenalter. Zeitpunkte und Wiederholungen richten sich nach Impfstoff und tierärztlichem Impfplan.",
    "B": "Ein in Deutschland gehaltener Hund braucht Impfungen erst für eine Auslandsreise.",
    "C": "Je nach Erreger, Impfstatus und Risiko gehören Auffrischungen zum Impfplan.",
    "D": "Geht der Impfschutz in einer Population zurück, können sich impfpräventable Infektionen leichter ausbreiten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 181,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "181",
  "uid": "legacy-181",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche vektorübertragenen Infektionen können je nach Herkunftsregion und Vorgeschichte bei Hunden aus Süd- oder Osteuropa eine Rolle spielen?",
  "answers": {
    "A": "Eine Leishmanieninfektion nach einer Exposition gegenüber Sandmücken.",
    "B": "Durch Zecken übertragene Infektionen mit Ehrlichien, Anaplasmen oder Babesien.",
    "C": "Eine Infektion mit bestimmten Rickettsien, die auch ohne deutliche Beschwerden verlaufen kann.",
    "D": "Eine Infektion mit Herzwürmern, deren Larven durch Stechmücken übertragen werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Krankheiten"
}, {
  "id": 182,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "182",
  "uid": "legacy-182",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Recht"],
  "reworded": true,
  "prompt": "Was solltest du vor einer Auslandsreise mit deinem Hund für die gesamte Strecke klären?",
  "answers": {
    "A": "Welche Infektionsrisiken es im Zielland und in den Transitländern gibt und welcher Schutz dort sinnvoll ist.",
    "B": "Welche Nachweise, Kennzeichnungen und Ausrüstung für Hinreise, Durchreise und Rückkehr nötig sind.",
    "C": "Die deutsche Anmeldung des Hundes genügt an jeder Grenze als Nachweis.",
    "D": "Für einen Hund sind beim Grenzübertritt grundsätzlich keine Papiere vorgesehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 183,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "183",
  "uid": "legacy-183",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Welche Anliegen kannst du auch mit einem gesund wirkenden Hund in einer Tierarztpraxis besprechen?",
  "answers": {
    "A": "Ob im Einzelfall Gründe für eine Kastration bestehen.",
    "B": "Eine allgemeine Untersuchung des Gesundheitszustands.",
    "C": "Eine ruhige, positive Gewöhnung eines jungen Hundes an Praxis und Untersuchung.",
    "D": "Fragen zu Impfungen und zur Vorsorge gegen Würmer, Zecken und Flöhe."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Gesundheit"
}, {
  "id": 184,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "184",
  "uid": "legacy-184",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten", "Haltung und Pflege"],
  "prompt": "Was kann einem bisher herrenlosen Hund aus Süd- oder Osteuropa nach der Übernahme die Umstellung erschweren?",
  "answers": {
    "A": "In Deutschland ist sein Leben unabhängig von den Umständen immer besser als vorher.",
    "B": "Er lebt als einziger Hund, obwohl er bisher ständig Gesellschaft von Artgenossen hatte.",
    "C": "Er hält sich überwiegend drinnen auf und geht angeleint hinaus, obwohl er zuvor frei draußen lebte.",
    "D": "Menschen kommen ihm näher und er trifft auf viele bisher unbekannte Umweltreize."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 185,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "185",
  "uid": "legacy-185",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten"],
  "prompt": "Welche Schwierigkeiten im Verhalten können bei einem aus Süd- oder Osteuropa übernommenen Hund anhalten?",
  "answers": {
    "A": "Fehlende Gewöhnung an Menschen, Tiere oder Reize im neuen Umfeld kann bleibende, schwer behandelbare Ängste und Leiden mit sich bringen.",
    "B": "Belastende Erfahrungen vor oder während des Transports können den Hund sein Leben lang ängstlich machen.",
    "C": "Mit freundlichem Umgang und fachkundigem Training wird jeder Hund aus dem Tierschutz zu einem unkomplizierten Begleithund.",
    "D": "Rassetypische Verhaltensweisen können zum geplanten Alltag schlecht passen, etwa starkes territoriales Verhalten bei Herdenschutzhunden oder Mischlingen daraus."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 186,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "186",
  "uid": "legacy-186",
  "type": "multi",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Gesundheitsprobleme sind bei sehr klein gezüchteten Hunden wie Chihuahuas beschrieben?",
  "answers": {
    "A": "Bei Chihuahuas sind unter anderem angeborener Hydrozephalus und eine Neigung zur Patellaluxation beschrieben.",
    "B": "Ein sehr kleiner Kiefer und Veränderungen am Schädel können zu Zahnfehlstellungen und bei betroffenen Tieren zu weiteren Beschwerden beitragen.",
    "C": "Außer der geringen Körpergröße sind keine besonderen gesundheitlichen Beeinträchtigungen beschrieben.",
    "D": "Eine sehr kleine, zierliche Statur kann mit erhöhter Anfälligkeit für Knochenbrüche einhergehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 187,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "187",
  "uid": "legacy-187",
  "type": "multi",
  "reworded": true,
  "topics": ["Verhalten", "Haltung und Pflege"],
  "prompt": "Was ist bei Begegnungen zu beachten, wenn dein Hund deutlich unter fünf oder deutlich über fünfzig Kilogramm wiegt?",
  "answers": {
    "A": "Lass jeden Kontakt zu. Hunde regeln alle Situationen selbst, und Menschen sollten sich dabei immer heraushalten.",
    "B": "Ein sehr kleiner Hund kann bei Kontakt mit einem viel größeren Hund unbeabsichtigt verletzt werden.",
    "C": "Ein sehr kräftiger Hund sollte schon im jungen Alter im passenden Spiel lernen, seine Kraft rücksichtsvoll einzusetzen.",
    "D": "Für sehr leichte wie sehr schwere Hunde kann es schwierig sein, passende Spielpartner zu finden. Wenig geeigneter Kontakt kann ihre Lebensqualität beeinträchtigen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 188,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "188",
  "uid": "legacy-188",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Welche Grundsätze helfen beim Umgang mit einem Hund, der Angst zeigt?",
  "answers": {
    "A": "Ein kleinschrittiger Einstieg gelingt besser, wenn der Hund ansprechbar und entspannt ist.",
    "B": "Solange den Menschen die Angst im Alltag nicht einschränkt, kann man sie unbeachtet lassen.",
    "C": "Man sollte volle Konfrontation wiederholen, bis der Hund sie von selbst toleriert.",
    "D": "Ausgeprägte Angst kann für den Hund erheblich belastend sein. Fachliche Unterstützung kann dabei helfen, einen passenden Umgang zu finden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Maßnahmen"
}, {
  "id": 189,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "189",
  "uid": "legacy-189",
  "type": "multi",
  "topics": ["Verhalten", "Gesundheit"],
  "reworded": true,
  "prompt": "Welche Verhaltensweisen können bei einem Rüden nach der Kastration abnehmen, wenn sie hormonell mitbedingt sind?",
  "answers": {
    "A": "Das Weglaufen auf der Suche nach läufigen Hündinnen.",
    "B": "Sexuell motiviertes Setzen von Harnmarken.",
    "C": "Konkurrenzverhalten gegenüber anderen Rüden in einem sexuellen Kontext.",
    "D": "Das Verfolgen von Wild als typisches Ergebnis des Eingriffs."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Geschlechter"
}, {
  "id": 190,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "190",
  "uid": "legacy-190",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Worauf kannst du bei der Wahl einer Hundeschule achten?",
  "answers": {
    "A": "Schnauzengriff, Nackenstoß und Umdrehen auf den Rücken sind dort feste Mittel zur Korrektur.",
    "B": "Der Hund erlebt den Besuch so, dass er gern wiederkommt.",
    "C": "Die Übungen sind kleinschrittig. Der Hund erhält für erwünschtes Verhalten eine Bestärkung.",
    "D": "Die Fachperson achtet darauf, dass Aufmerksamkeit oder andere angenehme Folgen nicht versehentlich das Gegenteil des Trainingsziels verstärken."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 191,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "191",
  "uid": "legacy-191",
  "type": "multi",
  "reworded": true,
  "prompt": "Welche Schwierigkeiten sind bei der Vermittlung aus dem Ausland zu berücksichtigen?",
  "answers": {
    "A": "Mit der Vermittlung durch einen Verein sind gesundheitliche und praktische Probleme ausgeschlossen.",
    "B": "Mitgebrachte Erreger können für andere Tiere am Zielort ein Infektionsrisiko darstellen.",
    "C": "Fehlen risikogerechte Untersuchungen und Vorsorge, können Parasiten und Infektionen unerkannt eingeführt werden.",
    "D": "Passt die Haltung nicht zu den Bedürfnissen des vermittelten Hundes und muss er abgegeben werden, kann eine weitere Unterbringung nötig werden."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Öffentlichkeit",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 192,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "192",
  "uid": "legacy-192",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Was kann beim Trainieren mit Schreck und Strafe zusätzlich zum gewünschten Effekt passieren?",
  "answers": {
    "A": "Wird sofort reagiert, kann es keine Nebenwirkungen geben.",
    "B": "Die Bindung und das Vertrauen zur Bezugsperson können leiden.",
    "C": "Der Hund kann den Reiz mit etwas zeitgleich Erlebtem verknüpfen, etwa den Ruck mit dem gerade sichtbaren Artgenossen.",
    "D": "Die Angst kann sich auf ähnliche Reize ausweiten, etwa vom Sprühstoß auf andere zischende Geräusche."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Strafen"
}, {
  "id": 193,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "193",
  "uid": "legacy-193",
  "type": "multi",
  "topics": ["Erziehung"],
  "reworded": true,
  "prompt": "Wie bringst du deinem Hund bei, Menschen bei der Begrüßung mit den Pfoten am Boden zu lassen?",
  "answers": {
    "A": "Ich strafe das Anspringen, weil der Hund damit seine höhere Stellung zeigen will.",
    "B": "Ich gestalte Begrüßungen ruhig, damit sie den Hund nicht zusätzlich aufdrehen.",
    "C": "Ich gebe ihm Aufmerksamkeit, solange alle vier Pfoten auf dem Boden stehen.",
    "D": "Bevor er zum ersten Mal springt, frage ich eine bekannte Alternative wie Sitz ab und belohne sie."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 194,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "194",
  "uid": "legacy-194",
  "type": "multi",
  "topics": ["Recht"],
  "reworded": true,
  "prompt": "Welche Aussagen geben den Grundsatz und Anforderungen des Tierschutzgesetzes sinngemäß wieder?",
  "answers": {
    "A": "Der Schutz von Leben und Wohlbefinden des Tieres als Mitgeschöpf liegt in der Verantwortung des Menschen.",
    "B": "Schmerzen, Leiden oder Schäden an einem Tier brauchen einen vernünftigen Grund.",
    "C": "Die für die Haltung nötigen Kenntnisse und Fähigkeiten sind nach dem Gesetz entbehrlich.",
    "D": "Die artgemäße Bewegung darf nicht so stark begrenzt werden, dass Schmerzen oder vermeidbare Belastungen oder Schäden entstehen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rechtliches"
}, {
  "id": 195,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "195",
  "uid": "legacy-195",
  "type": "multi",
  "topics": ["Verhalten", "Erziehung"],
  "reworded": true,
  "prompt": "Bei Hundebegegnungen an der Leine bleibt dein Hund mit ausreichend Abstand noch ansprechbar. Welche Übungen können einem späteren Bellen oder Vorpreschen vorbeugen?",
  "answers": {
    "A": "Bei jeder Begegnung dränge ich ihn körperlich hinter mich.",
    "B": "Wenn er ruhig mit mir vorbeigeht, bestätige ich das Verhalten.",
    "C": "Ich kann ihn beim Vorbeigehen so belohnen, dass er seinen Blick vom anderen Hund löst.",
    "D": "Wenn der Abstand groß genug bleibt, kann ich ihn mit Futter zum ruhigen Mitgehen einladen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Probleme - Ursachen und Vorbeugen"
}, {
  "id": 196,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "196",
  "uid": "legacy-196",
  "type": "multi",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "reworded": true,
  "prompt": "Wovon hängt ab, ob jemand einen Hund an der Leine sicher führen kann?",
  "answers": {
    "A": "Allein vom Trainingsstand des Hundes. Kraft und Untergrund spielen keine Rolle.",
    "B": "Körperkraft der führenden Person sowie Masse und Kraft des Hundes spielen eine Rolle. Eine feste Gewichtsquote ersetzt die Einschätzung nicht.",
    "C": "Unter Ablenkung locker im Tempo eines Menschen zu gehen, kann längeres Training erfordern.",
    "D": "Bei glattem Untergrund, Angst oder starker Erregung kann auch ein sonst leinenführiger Hund kurzfristig schwer zu halten sein."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 197,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "197",
  "uid": "legacy-197",
  "type": "multi",
  "topics": ["Gesundheit"],
  "reworded": true,
  "prompt": "Was ist bei der Auswahl eines Hundes an möglichen erblichen Gesundheitsrisiken zu berücksichtigen?",
  "answers": {
    "A": "Jede Hunderasse ist so belastet, dass nur ein gemischtrassiger Hund gesund sein kann.",
    "B": "Erbliche Risiken können sich zwischen Rassen unterscheiden. Es lohnt sich, vor der Auswahl nach typischen Erkrankungen und Untersuchungen zu fragen.",
    "C": "Auch ein Mischling kann Veranlagungen der beteiligten Linien geerbt haben.",
    "D": "Wenn den Elterntieren keine Erkrankung anzusehen ist, werden alle Welpen gesund."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Rassen"
}, {
  "id": 198,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "correct": [
    "B",
    "C",
    "E",
    "F"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "198",
  "uid": "legacy-198",
  "type": "multi",
  "reworded": true,
  "prompt": "Welche der geschilderten Verhaltensweisen können nach § 3 Abs. 3 LHundG NRW zur Feststellung der Gefährlichkeit im Einzelfall führen?",
  "answers": {
    "A": "Der Hund gehört allein aufgrund seiner Abstammung zu den Chihuahuas.",
    "B": "Der Hund beißt einen Menschen. Der Biss dient nicht der Verteidigung anlässlich einer Straftat.",
    "C": "Der Hund springt einen Menschen so an, dass dadurch eine Gefahr droht.",
    "D": "Der Hund springt auf einen Tisch und nimmt sich etwas zu fressen.",
    "E": "Der Hund verletzt einen anderen Hund durch einen Biss, ohne selbst angegriffen worden zu sein.",
    "F": "Der Hund hetzt, beißt oder reißt andere Tiere, etwa Wild oder Vieh, unkontrolliert."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 199,
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "correct": [
    "A"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "199",
  "uid": "legacy-199",
  "type": "multi",
  "reworded": true,
  "prompt": "Wie viele nach dem LHundG NRW gefährliche Hunde kann eine Person auf demselben Spaziergang gleichzeitig führen?",
  "answers": {
    "A": "Sie darf gleichzeitig höchstens einen gefährlichen Hund führen.",
    "B": "Sie darf mehrere gefährliche Hunde zugleich führen, wenn jeder von ihnen mit dieser Person die Verhaltensprüfung absolviert hat."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 200,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "200",
  "uid": "legacy-200",
  "type": "multi",
  "reworded": true,
  "prompt": "Welche Nachweise oder Vorkehrungen gehören in NRW zu den gesetzlichen Voraussetzungen einer Erlaubnis für einen gefährlichen Hund?",
  "answers": {
    "A": "Eine Unterbringung gewährleisten, die dem Verhalten des Hundes gerecht wird und Ausbrüche verhindert.",
    "B": "Krankenversicherungsschutz für den Hund nachweisen.",
    "C": "Eine Haftpflichtversicherung mit der vorgeschriebenen Deckung für Schäden durch den Hund belegen.",
    "D": "Den Hund fälschungssicher kennzeichnen lassen und die Kennzeichnung nachweisen.",
    "E": "Regelmäßige Teilnahme an einer Hundeschule belegen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 201,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "201",
  "uid": "legacy-201",
  "type": "multi",
  "reworded": true,
  "prompt": "Was gilt nach dem LHundG NRW für gefährliche Hunde im Alltag?",
  "answers": {
    "A": "Die in NRW erteilte Haltungserlaubnis gilt automatisch in allen Bundesländern.",
    "B": "Wer einen gefährlichen Hund ausführt, trägt die Erlaubnis oder eine Kopie bei sich und kann das Dokument auf Verlangen vorzeigen.",
    "C": "Auf einem öffentlichen Gehweg gilt grundsätzlich die Leinenpflicht für gefährliche Hunde.",
    "D": "Das private Treppenhaus eines Mehrfamilienhauses ist generell von der Leinenpflicht ausgenommen."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 202,
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "202",
  "uid": "legacy-202",
  "type": "multi",
  "reworded": true,
  "prompt": "Ein gefährlicher Hund wird abgegeben oder wechselt den Haltungsort. Welche Aussagen zu den gesetzlichen Pflichten oder zur Zucht treffen nicht zu?",
  "answers": {
    "A": "Eine erfolgreich bestandene Verhaltensprüfung erlaubt die Zucht mit einem gefährlichen Hund.",
    "B": "Für die Abgabe oder den Tod genügt die Mitteilung an die Stelle für Hundesteuer. Die Halterperson muss sich nicht an die für das LHundG zuständige Behörde wenden.",
    "C": "Beim Wechsel des Haltungsorts gibt die bisher zuständige Behörde der neuen Stelle die maßgeblichen Feststellungen sowie Erlaubnisse und Befreiungen weiter."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 203,
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "correct": [
    "A",
    "B",
    "E"
  ],
  "source": "Rhein-Erft 203",
  "sourceId": "203",
  "uid": "legacy-203",
  "type": "multi",
  "reworded": true,
  "prompt": "Welche Orte nennt § 2 Abs. 2 LHundG NRW bei der allgemeinen Leinenpflicht für Hunde?",
  "answers": {
    "A": "Fußgängerzonen, Haupteinkaufsbereiche und vergleichbare innerörtliche Zonen mit Publikumsverkehr sowie Veranstaltungen mit Menschenansammlungen.",
    "B": "Kinderspielplätze und der Allgemeinheit zugängliche umfriedete Park-, Garten- und Grünanlagen außerhalb ausdrücklich ausgewiesener Auslaufbereiche.",
    "C": "Ausdrücklich als Hundeauslaufbereich ausgewiesene Flächen aufgrund dieser allgemeinen Regel.",
    "D": "Jeder private Garten mit einem Teich.",
    "E": "Öffentliche Gebäude sowie Schulen und Kindergärten."
  },
  "requiresVisual": false,
  "sourceKey": "legacy203",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1001,
  "uid": "r97-1",
  "source": "Rhein-Erft 97",
  "sourceId": "1",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche der genannten Impfziele können bei einem etwa zwölf Wochen alten Welpen je nach Impfstoff und Bedarf im tierärztlichen Impfplan stehen?",
  "answers": {
    "A": "Staupe und die infektiöse Leberentzündung des Hundes.",
    "B": "Leptospirose und die Infektion mit dem caninen Parvovirus.",
    "C": "Tollwut, sofern sie in diesem Alter nach dem vorgesehenen Impfstoff und für den konkreten Bedarf eingeplant ist.",
    "D": "Leukose der Katze.",
    "E": "Salmonellose als reguläres Impfziel bei Hundewelpen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1002,
  "uid": "r97-2",
  "source": "Rhein-Erft 97",
  "sourceId": "2",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wovon hängt die Dauer des wirksamen Tollwutimpfschutzes in Deutschland ab?",
  "answers": {
    "A": "Sie endet bei allen Impfstoffen nach sechs Monaten.",
    "B": "Maßgeblich ist die für das jeweilige Präparat angegebene Frist bis zur nächsten Impfung.",
    "C": "Die Geltungszeit beträgt unabhängig vom Präparat genau drei Jahre."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit", "Recht"]
}, {
  "id": 1003,
  "uid": "r97-3",
  "source": "Rhein-Erft 97",
  "sourceId": "3",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Beim Spaziergang kommt dir ein Jogger entgegen, während dein Hund frei läuft. Wie regelst du die Begegnung?",
  "answers": {
    "A": "Lass deinen Hund frei weiterlaufen.",
    "B": "Bitte den Jogger, einen größeren Bogen zu machen, und versichere ihm, dass dein Hund nicht beißt.",
    "C": "Leine deinen Hund an und führe ihn am Jogger vorbei."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1004,
  "uid": "r97-4",
  "source": "Rhein-Erft 97",
  "sourceId": "4",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Worauf weist das Knurren hin, wenn sich jemand zu einem Hund auf den Sessel setzen möchte?",
  "answers": {
    "A": "Der Hund bleibt bei der Annäherung entspannt und zeigt, dass sie ihm angenehm ist.",
    "B": "Der Hund versucht mit einem unterwürfigen Signal, eine Begrüßung einzuleiten.",
    "C": "Der Hund warnt die näher kommende Person und kann damit versuchen, Abstand zu halten oder seinen Liegeplatz zu verteidigen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1005,
  "uid": "r97-5",
  "source": "Rhein-Erft 97",
  "sourceId": "5",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Entwicklungsabschnitte brauchen beim Kennenlernen von Menschen, Artgenossen und Umweltreizen besondere Rücksicht?",
  "answers": {
    "A": "In der frühen Sozialisierungsphase ab ungefähr der dritten Lebenswoche bis etwa zum Ende des dritten Lebensmonats, mit individuellen Unterschieden.",
    "B": "Ausschließlich in den ersten zwei Lebenswochen, weil die Sozialisierung danach abgeschlossen ist.",
    "C": "Auch in der beginnenden Pubertät, etwa im zweiten Halbjahr des ersten Lebensjahres, wenn der Junghund zeitweise anders auf Reize reagieren kann."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege", "Verhalten"]
}, {
  "id": 1006,
  "uid": "r97-6",
  "source": "Rhein-Erft 97",
  "sourceId": "6",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Bei welchen der genannten Gelegenheiten musst du in Nordrhein-Westfalen mit einer Vorgabe zum Anleinen rechnen?",
  "answers": {
    "A": "In einem Naturschutzgebiet, dessen Schutzbestimmungen für die Wege eine Leine vorschreiben.",
    "B": "In einer innerörtlichen Fußgängerzone mit Publikumsverkehr.",
    "C": "Auf jeder Fläche außerhalb der Bebauung allein deshalb, weil dort keine Häuser stehen.",
    "D": "In Bus oder Bahn, wenn die geltenden Beförderungsregeln eine Leine verlangen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1007,
  "uid": "r97-7",
  "source": "Rhein-Erft 97",
  "sourceId": "7",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Warum kann ein angeleinter Hund bei einer Begegnung aggressiv reagieren?",
  "answers": {
    "A": "Er ist über die Leine verärgert und lässt den Ärger am anderen Hund aus.",
    "B": "An der Leine kann er kaum Abstand schaffen. Die Begegnung kann sich dadurch schneller bedrohlich anfühlen.",
    "C": "Er empfindet die Bezugsperson als Rückhalt und tritt in ihrer Nähe selbstsicherer auf."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1008,
  "uid": "r97-8",
  "source": "Rhein-Erft 97",
  "sourceId": "8",
  "images": [],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:2",
    "B:3",
    "C:1"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3"
  ],
  "prompt": "Verknüpfen Sie die Aussagen über die Aggressivität richtig miteinander",
  "answers": {},
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "mappingLabels": {
    "A": "Hetzen von beweglichen Objekten",
    "B": "Aggressionen gegen Menschen und / oder Hunde im eigenen Rudel bei unklaren Rangordnungsverhältnissen",
    "C": "Aggression bei Annäherung von fremden Personen und Tieren an das Grundstück bzw. die Wohnung"
  },
  "mappingTargets": {
    "1": "territoriale Aggression / Revieraggression",
    "2": "Beuteaggression",
    "3": "Dominanzaggression"
  }
}, {
  "id": 1009,
  "uid": "r97-9",
  "source": "Rhein-Erft 97",
  "sourceId": "9",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Zu welcher Erregergruppe gehört der Auslöser von Tollwut?",
  "answers": {
    "A": "Zu den bakteriellen Erregern.",
    "B": "Zu den Parasiten.",
    "C": "Zu den Viren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1010,
  "uid": "r97-10",
  "source": "Rhein-Erft 97",
  "sourceId": "10",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Was gilt, wenn ein elektrisches Reizgerät zur Hundeerziehung eingesetzt werden soll?",
  "answers": {
    "A": "Ein solches Trainingsmittel ist unzulässig.",
    "B": "Bei besonders schwer zu trainierenden Hunden gilt eine allgemeine Ausnahme.",
    "C": "Privatpersonen dürfen Stromreize ohne Einschränkung einsetzen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Recht"]
}, {
  "id": 1011,
  "uid": "r97-11",
  "source": "Rhein-Erft 97",
  "sourceId": "11",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Mit welchen Eindrücken sollte ein Welpe auf seine spätere Umgebung vorbereitet werden?",
  "answers": {
    "A": "Außenreize weitgehend fernhalten, weil sie den Welpen bloß verunsichern würden.",
    "B": "Passende Begegnungen mit Menschen, Hunden und Umweltreizen ermöglichen, damit er sich später in vielfältigen Situationen zurechtfinden kann.",
    "C": "Den Welpen zum größten Teil im Zwinger lassen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"]
}, {
  "id": 1012,
  "uid": "r97-12",
  "source": "Rhein-Erft 97",
  "sourceId": "12",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Wie beeinflussen „Zerr“- und „Rauf“-Spiele zwischen Mensch und Hund das Selbstbewusstsein des Hundes, wenn er als Sieger aus diesen Spielen hervorgeht?",
  "answers": {
    "A": "Minderung",
    "B": "Steigerung",
    "C": "Keinen Einfluss"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1013,
  "uid": "r97-13",
  "source": "Rhein-Erft 97",
  "sourceId": "13",
  "images": [
    "assets/sources/rhein97/13-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:2",
    "B:5",
    "C:3",
    "D:1",
    "E:4"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3",
    "4",
    "5"
  ],
  "reworded": true,
  "prompt": "Welche Beschreibung gehört zu welcher dargestellten Rutenhaltung?",
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "mappingLabels": {
    "A": "drohend",
    "B": "Angst",
    "C": "Normalhaltung",
    "D": "aufmerksam",
    "E": "Demut"
  }
}, {
  "id": 1014,
  "uid": "r97-14",
  "source": "Rhein-Erft 97",
  "sourceId": "14",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "reworded": true,
  "prompt": "In welchen Rechtsbereichen können Pflichten rund um die Hundehaltung geregelt sein?",
  "answers": {
    "A": "Vorschriften über Straftaten.",
    "B": "Vorschriften der Ordnungsbehörden.",
    "C": "Zivilrechtliche Pflichten, etwa bei Schadenersatz.",
    "D": "Umweltvorschriften, unter anderem bei Lärmbelastung.",
    "E": "Vorschriften zum Schutz von Tieren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1015,
  "uid": "r97-15",
  "source": "Rhein-Erft 97",
  "sourceId": "15",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Dein Hund folgt deinen Signalen beim Spaziergang. Wann und wie gibst du ihm eine Rückmeldung?",
  "answers": {
    "A": "Streichle ihn ausgiebig, wenn ihr wieder zu Hause seid.",
    "B": "Lass sein Verhalten unkommentiert, denn ein Grund zum Strafen besteht nicht.",
    "C": "Gib ihm erst bei der nächsten Mahlzeit etwas, das er besonders gern frisst.",
    "D": "Lobe ihn direkt nach jedem richtig ausgeführten Signal."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1016,
  "uid": "r97-16",
  "source": "Rhein-Erft 97",
  "sourceId": "16",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Du willst mit deinem Hund vom Auto aus losgehen. In welcher Reihenfolge gehst du vor?",
  "answers": {
    "A": "Lass ihn aussteigen und befestige erst danach die Leine.",
    "B": "Befestige zuerst die Leine und lass ihn dann aus dem Wagen.",
    "C": "Lass ihn aussteigen und direkt frei laufen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"]
}, {
  "id": 1017,
  "uid": "r97-17",
  "source": "Rhein-Erft 97",
  "sourceId": "17",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Warum spielt Wurmvorsorge schon bei sehr jungen Hunden eine Rolle?",
  "answers": {
    "A": "Ein Welpe kann Spulwürmer über die Muttermilch aufnehmen.",
    "B": "Bloße Nähe zu einem Menschen führt zur Ansteckung.",
    "C": "An Plätzen mit Hundekot können Welpen infektiöse Wurmeier aufnehmen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1018,
  "uid": "r97-18",
  "source": "Rhein-Erft 97",
  "sourceId": "18",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Für welche der genannten Rassen ergibt sich bereits aus der Rasseliste des § 3 Abs. 2 LHundG NRW die grundsätzliche Erlaubnispflicht?",
  "answers": {
    "A": "Deutscher Schäferhund.",
    "B": "Bullterrier.",
    "C": "Englische Bulldogge."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1019,
  "uid": "r97-19",
  "source": "Rhein-Erft 97",
  "sourceId": "19",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche direkten Ursachen im Gehörgang kommen bei einer Reizung oder Entzündung infrage?",
  "answers": {
    "A": "Saisonaler Pollenflug als allergischer Auslöser außerhalb des Gehörgangs.",
    "B": "Eingedrungene Fremdkörper oder stärkere Verunreinigung.",
    "C": "Ein Befall mit Ohrmilben."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1020,
  "uid": "r97-20",
  "source": "Rhein-Erft 97",
  "sourceId": "20",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Ein Fußgänger bleibt beim Anblick deines frei laufenden Hundes ängstlich stehen. Wie reagierst du?",
  "answers": {
    "A": "Lass den Hund direkt bei Fuß zügig vorbeilaufen.",
    "B": "Geh wie bisher weiter und lass den Hund frei laufen.",
    "C": "Ruf ihn zu dir und leine ihn an."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1021,
  "uid": "r97-21",
  "source": "Rhein-Erft 97",
  "sourceId": "21",
  "images": [
    "assets/sources/rhein97/21-v2.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Aussagen passen zur Körpersprache in der Abbildung?",
  "answers": {
    "A": "Der Hund zeigt aggressives Verhalten.",
    "B": "Der Hund wirkt ängstlich.",
    "C": "Der Hund zeigt eine Drohung.",
    "D": "Keine der Beschreibungen trifft zu. Die Reaktion vergeht von selbst."
  },
  "requiresVisual": true,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1022,
  "uid": "r97-22",
  "source": "Rhein-Erft 97",
  "sourceId": "22",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Reicht Familienanschluss aus, oder braucht ein Hund auch einen Platz zum ungestörten Ausruhen?",
  "answers": {
    "A": "Familienanschluss reicht aus, ein eigener Ruheplatz ist entbehrlich.",
    "B": "Auch ein Hund mit engem Familienanschluss braucht einen Ort für ungestörten Rückzug.",
    "C": "Ob ein Ruheplatz nötig ist, entscheidet allein die Hunderasse."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1023,
  "uid": "r97-23",
  "source": "Rhein-Erft 97",
  "sourceId": "23",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "reworded": true,
  "prompt": "Wie können die Erfahrungen im Umgang mit einem Hund dessen unerwünschtes Aggressionsverhalten beeinflussen?",
  "answers": {
    "A": "Strafen, Überforderung und andere ungünstige Erfahrungen können zu problematischem Abwehrverhalten beitragen.",
    "B": "Vererbung erklärt allein, warum ein Hund aggressiv reagiert.",
    "C": "Gezielte Ausbildung beseitigt das Risiko vollständig und dauerhaft.",
    "D": "Fachkundiges Training und geeignetes Management können helfen, Auslöser zu erkennen und kritische Situationen zu kontrollieren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1024,
  "uid": "r97-24",
  "source": "Rhein-Erft 97",
  "sourceId": "24",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Was gilt grundsätzlich für ein als Alleinfuttermittel gekennzeichnetes Fertigfutter für gesunde erwachsene Hunde?",
  "answers": {
    "A": "Bei passender Menge kann es den Nährstoffbedarf als ganze Ration decken.",
    "B": "Es muss grundsätzlich durch eine besondere Zusatzration ergänzt werden.",
    "C": "Es eignet sich grundsätzlich nie als einzige Ration."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1025,
  "uid": "r97-25",
  "source": "Rhein-Erft 97",
  "sourceId": "25",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Bei einer Begegnung hebt die andere Person ihren Hund hoch, während deiner frei läuft. Wie gehst du vorbei?",
  "answers": {
    "A": "Lass deinen Hund frei weiterlaufen.",
    "B": "Ruf deinen Hund heran und geh ohne Anleinen im weiten Bogen vorbei.",
    "C": "Leine deinen Hund an und geh in ausreichendem Abstand an der Person vorbei."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1026,
  "uid": "r97-26",
  "source": "Rhein-Erft 97",
  "sourceId": "26",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Ein erwachsener Hund kommt aus dem Tierheim in ein neues Zuhause. Was ist in der Anfangszeit zu berücksichtigen?",
  "answers": {
    "A": "Er wird besonders leicht zu führen sein, weil er die Aufnahme als Gefallen versteht.",
    "B": "In verschiedenen Begegnungen sollte man ihn vorsichtig kennenlernen. Über seine bisherigen Erfahrungen mit kleinen Kindern weiß man möglicherweise wenig.",
    "C": "Belastende Vorerfahrungen können dazu führen, dass der Hund eine erfahrene Betreuung braucht."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1027,
  "uid": "r97-27",
  "source": "Rhein-Erft 97",
  "sourceId": "27",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "In welchem Zeitraum nach Beginn der Läufigkeit kann eine Hündin typischerweise deckbereit sein?",
  "answers": {
    "A": "Ungefähr am vierten bis sechsten Tag ab Beginn der Läufigkeit.",
    "B": "Ungefähr zwischen dem neunten und vierzehnten Tag.",
    "C": "Zu jedem Zeitpunkt während der gesamten Läufigkeit."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1028,
  "uid": "r97-28",
  "source": "Rhein-Erft 97",
  "sourceId": "28",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Wie viele gefährliche Hunde kann dieselbe Person nach dem LHundG NRW zur gleichen Zeit ausführen?",
  "answers": {
    "A": "Höchstens einen.",
    "B": "Höchstens zwei.",
    "C": "Beliebig viele, sobald diese Person mit jedem eine Verhaltensprüfung bestanden hat."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1029,
  "uid": "r97-29",
  "source": "Rhein-Erft 97",
  "sourceId": "29",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Grundsätze helfen einem Hund, erwünschtes Alltagsverhalten zu lernen?",
  "answers": {
    "A": "Die Bezugsperson leitet den Hund freundlich an und gibt ihm klare Signale.",
    "B": "Den Hund Situationen grundsätzlich ohne Anleitung lösen lassen, auch wenn er dabei überfordert ist.",
    "C": "Auf gleiches Verhalten möglichst vorhersehbar reagieren und dieselben Regeln verlässlich üben.",
    "D": "Regeln abhängig von der eigenen Stimmung ohne erkennbaren Zusammenhang wechseln."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1030,
  "uid": "r97-30",
  "source": "Rhein-Erft 97",
  "sourceId": "30",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Haltungs- und Trainingserfahrungen können zu problematischem Verhalten beitragen?",
  "answers": {
    "A": "Der Hund wächst oder lebt ohne ausreichende Kontakte auf.",
    "B": "Die eingesetzten Trainingsmethoden passen nicht zu seinen Bedürfnissen.",
    "C": "Der Hund wird angebunden gehalten.",
    "D": "Solche Schwierigkeiten sind immer schon bei Geburt festgelegt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1031,
  "uid": "r97-31",
  "source": "Rhein-Erft 97",
  "sourceId": "31",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Warum kann ein Hund auf Kinder anders reagieren als auf Erwachsene?",
  "answers": {
    "A": "Aus Hundesicht haben Kinder grundsätzlich besondere Autorität.",
    "B": "Kinder ändern mitunter plötzlich die Richtung oder das Tempo und bewegen sich weniger vorhersehbar.",
    "C": "Kinder können unvermittelt laut werden.",
    "D": "Kinder können sich ohne Absicht so verhalten, dass der Hund es als unangenehm erlebt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1032,
  "uid": "r97-32",
  "source": "Rhein-Erft 97",
  "sourceId": "32",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Was solltest du tun, wenn du am Hund eine festgesaugte Zecke entdeckst?",
  "answers": {
    "A": "Ein geeignetes Zeckenwerkzeug möglichst nah an der Haut ansetzen, die Zecke erfassen und gleichmäßig abziehen.",
    "B": "Öl auftragen und darauf warten, dass die Zecke sich löst.",
    "C": "Die Zecke am sichtbaren Körper zwischen den Fingern zusammendrücken und herausreißen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1033,
  "uid": "r97-33",
  "source": "Rhein-Erft 97",
  "sourceId": "33",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "prompt": "Wie gehe ich mit einem zur Dominanz neigendem Hund um?",
  "answers": {
    "A": "Der Hund bekommt erst etwas zu Fressen wenn er ein Kommando, z.B. Sitz oder Platz, ausgeführt hat",
    "B": "Der Hund geht immer als erster durch die Tür",
    "C": "Ich spiele häufig mit meinem Hund und lasse ihn öfters gewinnen",
    "D": "Wenn der Hund im Weg ist, muss er aufstehen und mich vorbeilassen",
    "E": "Wenn der Hund knurrt, lasse ich ihn gewähren, weil er seine Ruhe haben will",
    "F": "Der Hund darf neben mir auf dem Sofa sitzen"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1034,
  "uid": "r97-34",
  "source": "Rhein-Erft 97",
  "sourceId": "34",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Reaktionen können unerwünschtes Verhalten unterbrechen und dem Hund die nächste Handlung zeigen?",
  "answers": {
    "A": "Ein bekanntes, ruhig gegebenes Signal verwenden, mit dem der Hund die Handlung unterbrechen kann.",
    "B": "Den Hund bei Bedarf mit einem vertrauten Signal auf seinen positiv aufgebauten Platz führen.",
    "C": "Den Hund mit einem Gegenstand schlagen, damit er die Handlung beendet.",
    "D": "Das Spiel mit einem Gegenstand ruhig beenden, etwa indem der Hund ihn auf ein gelerntes Tauschangebot hin abgibt.",
    "E": "Einen späteren Spaziergang streichen, um auf das Verhalten zu reagieren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1035,
  "uid": "r97-35",
  "source": "Rhein-Erft 97",
  "sourceId": "35",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welches Anfangsschema ist bei vielen Leptospirose-Impfstoffen für die Grundimmunisierung eines Hundes vorgesehen?",
  "answers": {
    "A": "Eine einzelne Dosis genügt bei diesen Präparaten als vollständige Anfangsserie.",
    "B": "Zwei Dosen mit einem Abstand von ungefähr drei bis vier Wochen, gemäß den Angaben zum verwendeten Impfstoff.",
    "C": "Eine zusätzliche Dosis ist bei jedem Besuch in der Tierarztpraxis erforderlich."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1036,
  "uid": "r97-36",
  "source": "Rhein-Erft 97",
  "sourceId": "36",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Dein Hund verlässt unbeaufsichtigt das umzäunte Grundstück und verursacht einen Schaden. Wessen Verantwortung kommt wegen der Haltung oder vertraglich übernommenen Aufsicht in Betracht?",
  "answers": {
    "A": "Automatisch die des Grundstückseigentümers, weil der Hund von dort entlaufen ist.",
    "B": "Ausschließlich die der Person, die eine Tür offen gelassen hat.",
    "C": "Die der Halterperson oder einer Person, die die Aufsicht vertraglich übernommen hat, jeweils nach den maßgeblichen Haftungsvoraussetzungen.",
    "D": "Ausschließlich die des Hundes selbst."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1037,
  "uid": "r97-37",
  "source": "Rhein-Erft 97",
  "sourceId": "37",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Welche Möglichkeiten kommen infrage, wenn der bisherige Halter einen gesunden American Staffordshire Terrier nicht weiter halten kann?",
  "answers": {
    "A": "Eine geeignete Privatperson hat die erforderliche Haltungserlaubnis für diesen Hund erhalten und übernimmt ihn nach Absprache.",
    "B": "Ein geeignetes Tierheim nimmt ihn nach Absprache auf.",
    "C": "Er wird an einem Baum angebunden und zurückgelassen.",
    "D": "Er wird allein wegen des Verlusts des bisherigen Platzes eingeschläfert."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1038,
  "uid": "r97-38",
  "source": "Rhein-Erft 97",
  "sourceId": "38",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wann ist es im Alltag sinnvoll, deinen Hund anzuleinen?",
  "answers": {
    "A": "Bei jedem Gang nach draußen, ohne Ausnahme.",
    "B": "Wenn Umgebung und Begegnung es erfordern.",
    "C": "In keiner Situation."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1039,
  "uid": "r97-39",
  "source": "Rhein-Erft 97",
  "sourceId": "39",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Für welche Gruppen kommt in NRW grundsätzlich eine Befreiung von der Leinen- oder Maulkorbpflicht nach den einschlägigen Regeln infrage?",
  "answers": {
    "A": "Nach § 3 Abs. 2 erfasste Rassen und Kreuzungen, etwa der American Staffordshire Terrier.",
    "B": "Nach § 10 erfasste Rassen und Kreuzungen, etwa der Rottweiler.",
    "C": "Hunde, deren Gefährlichkeit im Einzelfall nach § 3 Abs. 3 festgestellt wurde."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1040,
  "uid": "r97-40",
  "source": "Rhein-Erft 97",
  "sourceId": "40",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C",
    "D",
    "E"
  ],
  "reworded": true,
  "prompt": "Für welche der beschriebenen Hunde ist in NRW ein Mikrochip vorgeschrieben? Gehe davon aus, dass keine Gefährlichkeit im Einzelfall festgestellt wurde.",
  "answers": {
    "A": "Ein ausgewachsener Riesenschnauzer mit mindestens 40 cm Widerristhöhe.",
    "B": "Ein erwachsener West Highland White Terrier unter 40 cm und unter 20 kg.",
    "C": "Ein American Staffordshire Terrier als Hund nach § 3 Abs. 2.",
    "D": "Ein ausgewachsener Deutscher Schäferhund mit einem Gewicht von mindestens 20 kg.",
    "E": "Ein ausgewachsener Golden Retriever, der die Grenze von 40 cm Widerristhöhe erreicht."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1041,
  "uid": "r97-41",
  "source": "Rhein-Erft 97",
  "sourceId": "41",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Über welche Wege lassen sich Signale mit einem Hund einüben?",
  "answers": {
    "A": "Ausschließlich mit hörbaren Signalen.",
    "B": "Ausschließlich durch Berührung.",
    "C": "Ausschließlich über Handzeichen oder andere sichtbare Signale.",
    "D": "Hörbare und sichtbare Signale sowie Körperkontakt können beim Lernen zusammen genutzt werden."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1042,
  "uid": "r97-42",
  "source": "Rhein-Erft 97",
  "sourceId": "42",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welche Altersgrenze gilt in Deutschland grundsätzlich für das Trennen eines Welpen vom Muttertier?",
  "answers": {
    "A": "Sobald das Alter fünf Wochen überschreitet.",
    "B": "Wenn der Welpe älter als acht Wochen ist.",
    "C": "Erst wenn der Welpe älter als zwölf Wochen ist."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 1043,
  "uid": "r97-43",
  "source": "Rhein-Erft 97",
  "sourceId": "43",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welcher Mindestwert gilt grundsätzlich für einen einzelnen Rottweiler mit mehr als 50 bis einschließlich 65 cm Widerristhöhe, wenn nur die uneingeschränkt nutzbare Zwingerfläche zählt?",
  "answers": {
    "A": "Acht Quadratmeter.",
    "B": "Sechs Quadratmeter.",
    "C": "Zwanzig Quadratmeter."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 1044,
  "uid": "r97-44",
  "source": "Rhein-Erft 97",
  "sourceId": "44",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche sichtbaren Veränderungen können auf die Läufigkeit hinweisen?",
  "answers": {
    "A": "Die Hündin rollt sich auf dem Boden herum.",
    "B": "Die Vulva ist geschwollen.",
    "C": "Ein blutiges oder graues schleimiges Sekret tritt aus."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1045,
  "uid": "r97-45",
  "source": "Rhein-Erft 97",
  "sourceId": "45",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Vorsorgemaßnahme kann gezielt vor bestimmten Virusinfektionen schützen?",
  "answers": {
    "A": "Viel Zeit draußen verbringen.",
    "B": "Den Obst- und Gemüseanteil in der Futterration erhöhen.",
    "C": "Einen passenden Impfschutz aufbauen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1046,
  "uid": "r97-46",
  "source": "Rhein-Erft 97",
  "sourceId": "46",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welcher Futterbestandteil kann dazu beitragen, dass der Kot sehr hart wird?",
  "answers": {
    "A": "Die bloße Tatsache, dass der Hund Trockenfutter bekommt.",
    "B": "Eine Ration mit zu großem Knochenanteil."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1047,
  "uid": "r97-47",
  "source": "Rhein-Erft 97",
  "sourceId": "47",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche der genannten Gruppen benötigt wegen des Körperaufbaus eine auf das Wachstum abgestimmte Ration?",
  "answers": {
    "A": "Rüden unabhängig von Entwicklungsphase und Lebensumständen.",
    "B": "Ältere ausgewachsene Hunde, weil sie wegen ihres Alters vor allem neue Körpermasse bilden.",
    "C": "Welpen und Junghunde, solange Knochen, Muskeln und andere Gewebe wachsen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1048,
  "uid": "r97-48",
  "source": "Rhein-Erft 97",
  "sourceId": "48",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wovon ernährt sich ein Hundefloh auf seinem Wirt?",
  "answers": {
    "A": "Von abgestorbenen Teilen der Haut.",
    "B": "Vom Blut des Wirts.",
    "C": "Von Gewebe, in das er sich eingegraben hat."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1049,
  "uid": "r97-49",
  "source": "Rhein-Erft 97",
  "sourceId": "49",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Ein Hund schüttelt wiederholt seinen Kopf. Welche Ursachen kommen infrage?",
  "answers": {
    "A": "So widerspricht der Hund den Worten seines Menschen.",
    "B": "Der Hund stellt im Traum eine Jagdsituation nach.",
    "C": "Im Ohr befindet sich möglicherweise etwas, das den Gehörgang reizt.",
    "D": "Eine Entzündung des Gehörgangs kann dazu führen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1050,
  "uid": "r97-50",
  "source": "Rhein-Erft 97",
  "sourceId": "50",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wen solltest du im Blick behalten, wenn Hund und Kind zusammen sind?",
  "answers": {
    "A": "Es reicht, auf den Hund zu achten.",
    "B": "Achte gleichzeitig auf Hund und Kind.",
    "C": "Eine besondere Aufsicht ist überflüssig."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1051,
  "uid": "r97-51",
  "source": "Rhein-Erft 97",
  "sourceId": "51",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Ein Hund legt sich flach hin und fixiert einen herankommenden Artgenossen. Was kann diese Haltung ankündigen?",
  "answers": {
    "A": "Er legt eine kurze Ruhepause ein, weil er müde ist.",
    "B": "Er kann aus der Haltung heraus zu einem spielerischen oder ernsthaften Angriff ansetzen.",
    "C": "Das Liegen deutet hier auf starke Bauchschmerzen hin.",
    "D": "Er möchte sich dem anderen Hund unterordnen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1052,
  "uid": "r97-52",
  "source": "Rhein-Erft 97",
  "sourceId": "52",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wann kann im Laufe des Heranwachsens Jagdverhalten deutlicher auffallen, auch wenn der Hund vorher bereits einzelne jagdähnliche Bewegungen gezeigt hat?",
  "answers": {
    "A": "Bei jedem Hund genau zwischen der achten und vierzehnten Lebenswoche. Danach verändert sich dieses Verhalten nicht mehr.",
    "B": "In der Junghundephase rund um die Pubertät, häufig im zweiten Halbjahr des ersten Lebensjahres.",
    "C": "Erst ab dem zweiten Geburtstag. Zuvor sind Anpirschen oder Hetzen grundsätzlich ausgeschlossen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1053,
  "uid": "r97-53",
  "source": "Rhein-Erft 97",
  "sourceId": "53",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Hat das tägliche Pensum an Bewegung draußen möglicherweise Folgen für das Verhalten?",
  "answers": {
    "A": "Die tägliche Bewegung kann das Verhalten beeinflussen.",
    "B": "Verhaltensunterschiede können von der Dauer der Bewegung unabhängig beurteilt werden."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1054,
  "uid": "r97-54",
  "source": "Rhein-Erft 97",
  "sourceId": "54",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Wie kannst du erwünschtes Verhalten deines Hundes positiv bestätigen?",
  "answers": {
    "A": "Den Hund ausgiebig streicheln.",
    "B": "Ihn mit freundlicher Stimme loben.",
    "C": "Ihn ignorieren.",
    "D": "Ihm eine kleine Futterbelohnung geben."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1055,
  "uid": "r97-55",
  "source": "Rhein-Erft 97",
  "sourceId": "55",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wer trägt im Familienalltag die Verantwortung für sichere, verlässliche Regeln für den Hund?",
  "answers": {
    "A": "Der Hund trägt dieselbe Verantwortung für Regeln und Sicherheit wie erwachsene Menschen im Haushalt.",
    "B": "Der Hund entscheidet über die Abläufe aller Familienmitglieder und legt die Grenzen für Menschen fest.",
    "C": "Die Bezugspersonen gestalten die Regeln und zeigen dem Hund verständlich, was er tun kann."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"]
}, {
  "id": 1056,
  "uid": "r97-56",
  "source": "Rhein-Erft 97",
  "sourceId": "56",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Lern- und Erinnerungsleistungen kannst du beim Hund erwarten?",
  "answers": {
    "A": "Er erschließt sich die Absicht hinter ausführlich erklärten Anweisungen.",
    "B": "Er verbindet eigene Erfahrungen miteinander.",
    "C": "Er kann Erlebtes im Gedächtnis speichern.",
    "D": "Er erinnert sich daran, wie seine Bezugsperson in der Vergangenheit auf sein Verhalten reagiert hat."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1057,
  "uid": "r97-57",
  "source": "Rhein-Erft 97",
  "sourceId": "57",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Auf welchen Sinn stützt sich ein Hund bei der Orientierung besonders stark?",
  "answers": {
    "A": "Auf sein Hörvermögen.",
    "B": "Auf sein Sehvermögen.",
    "C": "Auf seinen Tastsinn.",
    "D": "Auf seinen Geruchssinn."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1058,
  "uid": "r97-58",
  "source": "Rhein-Erft 97",
  "sourceId": "58",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "prompt": "Wie sollte ein Hund getadelt werden?",
  "answers": {
    "A": "durch Schläge",
    "B": "über Leinenruck",
    "C": "über die Stimme",
    "D": "durch Schnauzengriff"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1059,
  "uid": "r97-59",
  "source": "Rhein-Erft 97",
  "sourceId": "59",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Was musst du im Blick behalten, wenn Hund und Kind beieinander sind?",
  "answers": {
    "A": "Die Beobachtung des Hundes allein reicht aus.",
    "B": "Beide müssen aufmerksam begleitet werden, weil die Reaktion des einen den anderen beeinflussen kann.",
    "C": "Die Situation braucht keine besondere Aufmerksamkeit."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1060,
  "uid": "r97-60",
  "source": "Rhein-Erft 97",
  "sourceId": "60",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Was bedeutet es für die sichere Führung, zwei Hunde gleichzeitig mitzunehmen?",
  "answers": {
    "A": "Sind beide angeleint, besteht unabhängig von Größe und Verhalten kein Risiko.",
    "B": "Eine Leine an nur einem der beiden Hunde reicht aus, um beide sicher unter Kontrolle zu haben.",
    "C": "Zwei Hunde können die sichere Führung erschweren, etwa wenn beide gleichzeitig in verschiedene Richtungen ziehen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1061,
  "uid": "r97-61",
  "source": "Rhein-Erft 97",
  "sourceId": "61",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Welche Vorbereitung gehört im Regelfall zu einer privaten Reise mit einem in Deutschland gehaltenen Hund in ein anderes EU-Land?",
  "answers": {
    "A": "Prüfen, ob der Tollwutimpfschutz für den Reisezeitraum und das Zielland gültig nachgewiesen ist.",
    "B": "Chipkennzeichnung und EU-Heimtierausweis für den Hund sicherstellen, soweit keine anerkannte Ausnahme greift.",
    "C": "Sicherstellen, dass der Hund eine Widerristhöhe von höchstens vierzig Zentimetern hat."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 1062,
  "uid": "r97-62",
  "source": "Rhein-Erft 97",
  "sourceId": "62",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Maßnahmen können Teil einer risikobezogenen Wurmvorsorge beim Hund sein?",
  "answers": {
    "A": "Eine Wurmbehandlung im Abstand von genau einem Jahr, grundsätzlich immer unmittelbar vor einer Impfung.",
    "B": "Bei nachgewiesenem Befall nach tierärztlicher Einschätzung gezielt behandeln.",
    "C": "Bei passender Risikoeinstufung regelmäßige vorsorgliche Wurmkuren einplanen, beispielsweise viermal im Jahr bei mittlerem Risiko.",
    "D": "Nach dem Absetzen einmal behandeln und das gesamte übrige Hundeleben darauf verzichten.",
    "E": "Auf Untersuchung und Behandlung grundsätzlich verzichten, weil der Darm jeden Wurmbefall von selbst beseitigt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1063,
  "uid": "r97-63",
  "source": "Rhein-Erft 97",
  "sourceId": "63",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Was berücksichtigst du bei Übungen mit einem Hund, den die Situation verunsichert?",
  "answers": {
    "A": "Die Übung so leicht beginnen, dass der Hund sie in einem möglichst ruhigen Zustand verarbeiten kann.",
    "B": "Auf Gesten und Bewegungen verzichten, die der Hund als Bedrohung erleben könnte.",
    "C": "Auf jede Form von Training verzichten, weil ein ängstlicher Hund grundsätzlich beißen wird.",
    "D": "Die Übung genauso durchführen wie mit einem Hund, der die Situation schon entspannt bewältigt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1064,
  "uid": "r97-64",
  "source": "Rhein-Erft 97",
  "sourceId": "64",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Signale gehören zur grundlegenden Ausbildung eines Hundes?",
  "answers": {
    "A": "Sich auf Signal setzen oder hinlegen.",
    "B": "Auf „Aus“ etwas loslassen.",
    "C": "Auf Signal eine Pfote geben.",
    "D": "Auf Zuruf zur Bezugsperson kommen.",
    "E": "Eine Tür öffnen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1065,
  "uid": "r97-65",
  "source": "Rhein-Erft 97",
  "sourceId": "65",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Auf welche Tierart geht der Haushund zurück?",
  "answers": {
    "A": "Auf den australischen Dingo.",
    "B": "Auf den Wolf.",
    "C": "Auf den Fuchs."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1066,
  "uid": "r97-66",
  "source": "Rhein-Erft 97",
  "sourceId": "66",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Beschreibung passt zum Sozialverhalten eines Haushundes?",
  "answers": {
    "A": "Hunde sind von Natur aus auf ein Leben ohne soziale Beziehungen eingerichtet.",
    "B": "Hunde leben den größten Teil ihres Lebens zwingend in einem Paar aus Rüde und Hündin.",
    "C": "Hunde sind soziale Tiere und können stabile Beziehungen in einer Gruppe aufbauen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Verhalten"]
}, {
  "id": 1067,
  "uid": "r97-67",
  "source": "Rhein-Erft 97",
  "sourceId": "67",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Wie lässt sich aggressives Verhalten grundsätzlich einordnen, wenn es bei Hunden vorkommt?",
  "answers": {
    "A": "Aggressive Reaktionen können zum arttypischen Verhalten gehören.",
    "B": "Aggressive Reaktionen sind bei einem Hund immer eine Verhaltensstörung."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1068,
  "uid": "r97-68",
  "source": "Rhein-Erft 97",
  "sourceId": "68",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wie lange dauert die Trächtigkeit einer Hündin ungefähr?",
  "answers": {
    "A": "Rund sechs Wochen und drei Tage.",
    "B": "Ungefähr fünf Monate.",
    "C": "Ungefähr neun Wochen beziehungsweise 63 Tage."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1069,
  "uid": "r97-69",
  "source": "Rhein-Erft 97",
  "sourceId": "69",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Impfkomponenten können beim Start der Grundimmunisierung eines etwa acht Wochen alten Welpen je nach Präparat und Bedarf vorgesehen sein?",
  "answers": {
    "A": "Eine Impfung gegen Hundestaupe.",
    "B": "Eine Impfkomponente gegen die durch canine Adenoviren verursachte ansteckende Leberentzündung.",
    "C": "Eine Impfung gegen Leptospiren.",
    "D": "Eine Impfkomponente gegen das canine Parvovirus.",
    "E": "Eine reguläre Impfung gegen Salmonellose bei Hundewelpen.",
    "F": "In diesem Alter grundsätzlich keine Impfung, weil auch eine Grundimmunisierung noch zu früh wäre."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1070,
  "uid": "r97-70",
  "source": "Rhein-Erft 97",
  "sourceId": "70",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welche Nährstoffgruppen und Bestandteile liefert eine zusammengesetzte Hunderation?",
  "answers": {
    "A": "Proteine, Kohlenhydrate, Fette, Vitamine, Mineralstoffe und Spurenelemente.",
    "B": "Eine Auswahl aus Knochen, Fett, Fleisch und Milch.",
    "C": "Eine Auswahl aus Quark, rohen Eiern und Getreideprodukten."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1071,
  "uid": "r97-71",
  "source": "Rhein-Erft 97",
  "sourceId": "71",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Was kann beeinflussen, wie viel Bewegung ein Hund im Alltag braucht?",
  "answers": {
    "A": "Seine rassetypischen Anlagen.",
    "B": "Seine Lebensphase.",
    "C": "Ob er männlich oder weiblich ist.",
    "D": "Seine körperliche Verfassung."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1072,
  "uid": "r97-72",
  "source": "Rhein-Erft 97",
  "sourceId": "72",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Welche alltäglichen Beobachtungen passen eher zu einem gesund wirkenden Hund?",
  "answers": {
    "A": "Der Hund nimmt seine Umgebung wach und interessiert wahr.",
    "B": "Sein Fell hat einen unauffälligen Glanz.",
    "C": "Der Hund hat seinen Appetit verloren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1073,
  "uid": "r97-73",
  "source": "Rhein-Erft 97",
  "sourceId": "73",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche regelmäßigen Maßnahmen gehören zur gesundheitlichen Vorsorge für Hunde?",
  "answers": {
    "A": "Passenden Impfschutz sicherstellen.",
    "B": "Wurmbehandlungen nach dem für den Hund geeigneten Vorsorgeplan durchführen.",
    "C": "Fell, Augen, Ohren und Zähne regelmäßig pflegen.",
    "D": "Den Hund unabhängig vom Bedarf jede Woche mit Shampoo baden."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"]
}, {
  "id": 1074,
  "uid": "r97-74",
  "source": "Rhein-Erft 97",
  "sourceId": "74",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche der folgenden Themen können für das örtliche Ordnungsamt bei der Hundehaltung relevant werden?",
  "answers": {
    "A": "Die Mindestbodenfläche eines Zwingers als tierschutzrechtliche Anforderung.",
    "B": "Eine erhebliche Lärmbelästigung durch anhaltendes Bellen.",
    "C": "Die Durchsetzung örtlicher Vorschriften zum Anleinen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1075,
  "uid": "r97-75",
  "source": "Rhein-Erft 97",
  "sourceId": "75",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Ausnahme lässt § 8 Tollwut-Verordnung vom Freilaufverbot in einem amtlich festgelegten gefährdeten Bezirk zu?",
  "answers": {
    "A": "In einem gefährdeten Bezirk gibt es überhaupt keine Ausnahme vom Freilaufverbot.",
    "B": "Der bloße Eintrag einer Impfung im Pass erlaubt Freilauf, auch ohne derzeit wirksamen Schutz und ohne Begleitung.",
    "C": "Für Hunde gelten dort hinsichtlich des Freilaufs keine besonderen Vorgaben.",
    "D": "Der Hund steht nachweislich unter wirksamem Tollwutimpfschutz und wird von einer Person begleitet, der er zuverlässig gehorcht."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Gesundheit", "Recht"]
}, {
  "id": 1076,
  "uid": "r97-76",
  "source": "Rhein-Erft 97",
  "sourceId": "76",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Situation kann in NRW beim Jagdschutz eine Befugnis nach § 25 Abs. 4 Nr. 2 LJG-NRW auslösen?",
  "answers": {
    "A": "Der Hund verlässt beim Spaziergang den Weg im Wald.",
    "B": "Er läuft unangeleint neben seiner Bezugsperson, die ihn weiterhin kontrolliert.",
    "C": "Er ist außer Kontrolle, hetzt erkennbar Wild und könnte es beißen oder reißen. Zusätzlich müssen die weiteren gesetzlichen Voraussetzungen erfüllt sein."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1077,
  "uid": "r97-77",
  "source": "Rhein-Erft 97",
  "sourceId": "77",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Was kann die Zugehörigkeit eines Hundes zu einer Rasse über seine Eigenschaften aussagen?",
  "answers": {
    "A": "Alle Hunde haben unabhängig von Herkunft und Rasse dieselben Anlagen.",
    "B": "Verschiedene Rassen können unterschiedliche Veranlagungen zeigen.",
    "C": "Aus der Rasse ergeben sich nur Unterschiede im sichtbaren Körperbau.",
    "D": "Anlagen unterscheiden sich nicht nach Rasse. Freundlichkeit und Gefährlichkeit lassen sich direkt aus der Größe ablesen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1078,
  "uid": "r97-78",
  "source": "Rhein-Erft 97",
  "sourceId": "78",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Welcher Mehraufwand kann entstehen, wenn du mehrere Hunde betreust?",
  "answers": {
    "A": "Mehrere Hunde müssen zwangsläufig viel öfter nach draußen.",
    "B": "Übungen und Erziehungsarbeit betreffen nun mehrere Tiere.",
    "C": "Futter, tierärztliche Versorgung und Versicherungen können mehr kosten.",
    "D": "Die Hunde können sich gegenseitig in unerwünschtem Verhalten bestärken."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1079,
  "uid": "r97-79",
  "source": "Rhein-Erft 97",
  "sourceId": "79",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Bedeutung haben unterschiedliche, passende Umweltreize schon im Welpenalter?",
  "answers": {
    "A": "Frühe Erfahrungen prägen das spätere Verhalten. Sie können helfen, dass der Hund in solchen Situationen sicherer wird.",
    "B": "Welpen können daraus kaum lernen. Schone sie deshalb die ersten fünf Monate vor unterschiedlichen Umweltreizen.",
    "C": "Solche Erfahrungen machen Welpen grundsätzlich nervöser und schwieriger zu halten.",
    "D": "Frühe Erfahrungen können die Entwicklung des Gehirns unterstützen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"]
}, {
  "id": 1080,
  "uid": "r97-80",
  "source": "Rhein-Erft 97",
  "sourceId": "80",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Beobachtungen sprechen bei einem Welpenkauf für verantwortungsvolle Aufzucht?",
  "answers": {
    "A": "Viele Rassen sind im Angebot und Besucher bekommen die Hunde möglichst gar nicht zu Gesicht.",
    "B": "Die Zuchtperson informiert auch über herausfordernde Eigenschaften der Rasse.",
    "C": "Es stehen ohne Unterbrechung Welpen bereit, um jede Nachfrage bedienen zu können.",
    "D": "Die Welpen wachsen mit Kontakt zur Familie auf und können unterschiedliche Alltagsreize kennenlernen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1081,
  "uid": "r97-81",
  "source": "Rhein-Erft 97",
  "sourceId": "81",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Wie kann ein Hund reagieren, wenn er Angst hat und sich bedroht fühlt?",
  "answers": {
    "A": "Er versucht, sich der Bedrohung durch Flucht zu entziehen.",
    "B": "Er wedelt und bittet um Futter.",
    "C": "Kann er nicht ausweichen, kann er zum Angriff übergehen.",
    "D": "Er kann unter sich urinieren."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1082,
  "uid": "r97-82",
  "source": "Rhein-Erft 97",
  "sourceId": "82",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Woran lässt sich im Alltag eine gute Beziehung zwischen Hund und Halter erkennen?",
  "answers": {
    "A": "Der Hund richtet sein Verhalten häufig nach seiner Bezugsperson aus.",
    "B": "Die Person behandelt den Hund freundlich und bleibt zugleich konsequent.",
    "C": "Beide spielen ausgelassen miteinander und behalten das Spiel unter Kontrolle.",
    "D": "Sobald der Hund um Futter bettelt, bekommt er ein Leckerli."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1083,
  "uid": "r97-83",
  "source": "Rhein-Erft 97",
  "sourceId": "83",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Unter welchen Umständen können Kinder mit einem Hund spielen, ohne dass jemand aufpasst?",
  "answers": {
    "A": "Wenn sie im selben Haushalt leben, weil ein Hund Familienmitglieder niemals beißt.",
    "B": "Wenn der Hund die Kinder gut kennt und sie mag.",
    "C": "Wenn der Hund klein ist.",
    "D": "Auch in vertrauten Situationen kann es kritisch werden. Hund und Kind brauchen Aufsicht."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
}, {
  "id": 1084,
  "uid": "r97-84",
  "source": "Rhein-Erft 97",
  "sourceId": "84",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche menschlichen Reaktionen erschweren den Aufbau von Vertrauen?",
  "answers": {
    "A": "Körperliche Strafen als Reaktion auf Fehler.",
    "B": "Regelmäßig mit dem Hund etwas unternehmen.",
    "C": "Unberechenbar reagieren, sodass der Hund die Folgen seines Verhaltens schlecht einschätzen kann."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1085,
  "uid": "r97-85",
  "source": "Rhein-Erft 97",
  "sourceId": "85",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Welche der Aktivitäten eignet sich besonders für ein ruhiges, beaufsichtigtes Spiel eines Kindes mit dem Hund?",
  "answers": {
    "A": "Schnelles Hinterherjagen hinter wiederholt geworfenen Bällen.",
    "B": "Kraftbetontes Ziehen an den Enden eines Seils.",
    "C": "Sich gegenseitig verfolgen und körperlich rangeln.",
    "D": "Eine einfache Spur vorbereiten, die der Hund mit der Nase verfolgen darf."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"]
}, {
  "id": 1086,
  "uid": "r97-86",
  "source": "Rhein-Erft 97",
  "sourceId": "86",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "prompt": "Wie verhält sich ein dominanter Hund gegenüber Menschen?",
  "answers": {
    "A": "Er bestimmt, wann und womit gespielt wird.",
    "B": "Er ignoriert den Menschen in bestimmten Situationen.",
    "C": "Er läuft auf dem Spaziergang immer hinter dem Menschen um ihn zu kontrollieren.",
    "D": "Er schränkt die Bewegungsfreiheit des Menschen ein, d. h., er liegt im Weg und droht, wenn sich ein Mensch nähert."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"]
}, {
  "id": 1087,
  "uid": "r97-87",
  "source": "Rhein-Erft 97",
  "sourceId": "87",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Aussagen passen zum Lernen bei jungen und älteren Hunden?",
  "answers": {
    "A": "Ein Hund kann auch im Alter noch Neues lernen.",
    "B": "Nach dem ersten Lebensjahr ist die Lernfähigkeit vorbei.",
    "C": "Beim Welpen kann frühes Üben vermeiden, dass sich unerwünschte Gewohnheiten erst entwickeln.",
    "D": "Ein Junghund ist noch nicht lernfähig. Mit Erziehung sollte man warten, bis der Hund älter ist."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1088,
  "uid": "r97-88",
  "source": "Rhein-Erft 97",
  "sourceId": "88",
  "images": [
    "assets/sources/rhein97/88-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "1:C",
    "2:A",
    "3:B"
  ],
  "mappingKeys": [
    "1",
    "2",
    "3"
  ],
  "mappingChoices": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Vergleiche die drei Zeichnungen A bis C. Wo lädt der Hund zum Spiel ein, wo beobachtet er und wo droht er?",
  "mappingLabels": {
    "1": "Den anderen zum Spielen auffordern",
    "2": "Die Umgebung aufmerksam beobachten",
    "3": "Ein Drohsignal zeigen"
  },
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1089,
  "uid": "r97-89",
  "source": "Rhein-Erft 97",
  "sourceId": "89",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Dein Hund kommt im Freilauf auf Zuruf nicht zurück. Wie sicherst du ihn und beugst weiteren Problemen vor?",
  "answers": {
    "A": "Sichere ihn wieder und vereinbare bei einer Hundeschule ein Training für den Grundgehorsam.",
    "B": "Schrei ihn an und drohe mit Strafe. Bei älteren Hunden lohnt sich Training ohnehin nicht mehr.",
    "C": "Führe ihn an der Leine, solange der Grundgehorsam fehlt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung"]
}, {
  "id": 1090,
  "uid": "r97-90",
  "source": "Rhein-Erft 97",
  "sourceId": "90",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Auf dem Spaziergang begegnet ihr einem Reiter. Was ist im Umgang mit deinem Hund zu beachten?",
  "answers": {
    "A": "Wenn der Hund Pferde kennt und sich nicht fürchtet, brauchst du nichts zu unternehmen.",
    "B": "Ruf den Hund heran und leine ihn an. Gib ihn erst wieder frei, wenn das Pferd vorbei ist und der Hund sicher nicht hinterherläuft.",
    "C": "Bei einem langsamen Pferd kann nichts passieren, denn das weckt keinen Jagdtrieb.",
    "D": "Halte deinen Hund unter Kontrolle. Auch ein ruhiger Hund kann ein Pferd erschrecken."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1091,
  "uid": "r97-91",
  "source": "Rhein-Erft 97",
  "sourceId": "91",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wer trägt die Verantwortung dafür, dass die Hinterlassenschaften des eigenen Hundes aufgenommen werden?",
  "answers": {
    "A": "Die Gemeinde als Gegenleistung für die Hundesteuer.",
    "B": "Die Person, die den Hund hält.",
    "C": "Alle Personen, die den Kot zufällig sehen.",
    "D": "Niemand, weil sich Kot von selbst zersetzt."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 1092,
  "uid": "r97-92",
  "source": "Rhein-Erft 97",
  "sourceId": "92",
  "images": [
    "assets/sources/rhein97/92-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "1:C",
    "2:B",
    "3:A"
  ],
  "mappingKeys": [
    "1",
    "2",
    "3"
  ],
  "mappingChoices": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Vergleiche die Figuren A bis C. Welches Signal zeigt die jeweilige Körperhaltung?",
  "mappingLabels": {
    "1": "Sich aus Angst klein machen und beschwichtigen",
    "2": "Gelassen und ohne erkennbare Anspannung ruhen",
    "3": "Sich unterwürfig zeigen"
  },
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten"]
}, {
  "id": 1093,
  "uid": "r97-93",
  "source": "Rhein-Erft 97",
  "sourceId": "93",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Bestandteile sind für eine Hundemahlzeit ungeeignet oder bergen ein besonderes Risiko?",
  "answers": {
    "A": "Splitternde Röhrenknochen, etwa gegarte Geflügelknochen.",
    "B": "Stark gesalzene Reste aus der Küche.",
    "C": "Pansen als sachgerecht zubereiteter und geeigneter Bestandteil einer ausgewogenen Fütterung.",
    "D": "Ungegartes Schweinefleisch, insbesondere rohes Wildschweinfleisch."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1094,
  "uid": "r97-94",
  "source": "Rhein-Erft 97",
  "sourceId": "94",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Wie bestimmt man die passende Futtermenge für einen ausgewachsenen Hund?",
  "answers": {
    "A": "Man füllt den Napf ständig nach. Hunde begrenzen ihre Energieaufnahme zuverlässig selbst.",
    "B": "Die Menge bleibt grundsätzlich so knapp, dass der Hund hungrig bleibt. Das sichert seine Mitarbeit.",
    "C": "Ein fester Fastentag pro Woche gehört zur richtigen Bemessung der Ration.",
    "D": "Man passt die Menge an den Energiebedarf an und kontrolliert Idealgewicht sowie Körperkondition regelmäßig."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1095,
  "uid": "r97-95",
  "source": "Rhein-Erft 97",
  "sourceId": "95",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Aussagen passen zu einem Fertigalleinfuttermittel für einen gesunden ausgewachsenen Hund?",
  "answers": {
    "A": "Passend bemessen ist es als vollständige tägliche Ration geeignet.",
    "B": "Es darf nur zusammen mit zusätzlichen Futtermitteln als Tagesration angeboten werden.",
    "C": "Geeignete Ergänzungen sind möglich, wenn sie zu Bedarf und Gesamtmenge der Ration passen."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"]
}, {
  "id": 1096,
  "uid": "r97-96",
  "source": "Rhein-Erft 97",
  "sourceId": "96",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Für welche der genannten Rassen sieht das LHundG NRW wegen ihrer Rassezugehörigkeit grundsätzlich eine Haltungserlaubnis vor?",
  "answers": {
    "A": "Hunde der Rasse Rottweiler.",
    "B": "Hunde der Rasse Mastino Napoletano.",
    "C": "Hunde der Rasse Deutscher Schäferhund.",
    "D": "Hunde der Rasse Bullterrier.",
    "E": "Hunde der Rasse Irischer Wolfshund.",
    "F": "Hunde der Rasse Französische Bulldogge."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Recht"]
}, {
  "id": 1097,
  "uid": "r97-97",
  "source": "Rhein-Erft 97",
  "sourceId": "97",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Verordnung enthält bundesweite Anforderungen an die Haltung von Hunden?",
  "answers": {
    "A": "Die Vorschriften über die Zucht von Tieren.",
    "B": "Das frühere Recht zur Bekämpfung von Tierseuchen.",
    "C": "Das nordrhein-westfälische Hundegesetz.",
    "D": "Die Tierschutz-Hundeverordnung."
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"]
}, {
  "id": 2001,
  "uid": "koeln-a1",
  "source": "Köln",
  "sourceId": "A1",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "An welchen Körperbereichen kannst du die Stimmung eines Hundes schnell ablesen?",
  "answers": {
    "A": "Das Fell im Nacken.",
    "B": "Die Stellung der Ohren.",
    "C": "Die Haltung der Rute.",
    "D": "Die Augen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2002,
  "uid": "koeln-a2",
  "source": "Köln",
  "sourceId": "A2",
  "images": [
    "assets/sources/koeln/a2-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:1",
    "B:6",
    "C:3",
    "D:4",
    "E:2",
    "F:5"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
  ],
  "reworded": true,
  "prompt": "Welche Bezeichnung passt zu welcher der sechs dargestellten Körperhaltungen?",
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "aufmerksam",
    "B": "ängstlich",
    "C": "will spielen",
    "D": "entspannt",
    "E": "drohend",
    "F": "unterwürfig"
  }
}, {
  "id": 2003,
  "uid": "koeln-a3",
  "source": "Köln",
  "sourceId": "A3",
  "images": [
    "assets/sources/koeln/a3-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:3",
    "B:1",
    "C:2"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3"
  ],
  "reworded": true,
  "prompt": "Welche Bezeichnung gehört zu welcher Kopfhaltung auf den Zeichnungen?",
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "ängstlich",
    "B": "aufmerksam",
    "C": "drohend"
  }
}, {
  "id": 2004,
  "uid": "koeln-a4",
  "source": "Köln",
  "sourceId": "A4",
  "images": [],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:2",
    "B:3",
    "C:1"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3"
  ],
  "reworded": true,
  "prompt": "Welches der aufgeführten Geräusche passt zu welcher Bezeichnung?",
  "answers": {},
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "ängstlich",
    "B": "aufmerksam",
    "C": "drohend"
  },
  "mappingTargets": {
    "1": "tiefes Knurren, Brummen",
    "2": "Winseln",
    "3": "lautlos"
  }
}, {
  "id": 2005,
  "uid": "koeln-a5",
  "source": "Köln",
  "sourceId": "A5",
  "images": [
    "assets/sources/koeln/a5-v2.svg"
  ],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:2",
    "B:5",
    "C:3",
    "D:1",
    "E:4"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3",
    "4",
    "5"
  ],
  "reworded": true,
  "prompt": "Welche Beschreibung gehört zu welcher dargestellten Rutenhaltung?",
  "answers": {},
  "requiresVisual": true,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "drohend",
    "B": "Angst",
    "C": "Normalhaltung",
    "D": "aufmerksam",
    "E": "Demut"
  }
}, {
  "id": 2006,
  "uid": "koeln-a6",
  "source": "Köln",
  "sourceId": "A6",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Dir kommt mit deinem kleinen Hund ein unbekannter großer Hund entgegen. Wie kannst du die Begegnung ruhig passieren?",
  "answers": {
    "A": "Ich hebe meinen Hund aus der Reichweite des anderen hoch.",
    "B": "Ich konzentriere mich darauf, den großen Hund zu vertreiben.",
    "C": "Ich setze den Weg ohne Ausweichversuch zügig fort.",
    "D": "Wenn Platz ist, weiche ich aus. Andernfalls gehe ich zügig weiter."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2007,
  "uid": "koeln-a7",
  "source": "Köln",
  "sourceId": "A7",
  "images": [
    "assets/sources/koeln/a7-v2.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "prompt": "Ihr Hund zeigt untenstehendes Bild. Ist Ihr Hund .........",
  "answers": {
    "A": "aggressiv",
    "B": "hat er Angst",
    "C": "droht er",
    "D": "keines von allem, das Verhalten legt sich wieder"
  },
  "requiresVisual": true,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2008,
  "uid": "koeln-a8",
  "source": "Köln",
  "sourceId": "A8",
  "images": [
    "assets/sources/koeln/a8-v2.svg"
  ],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Aussagen begründet diese Zeichnung des Hundekopfs am ehesten?",
  "answers": {
    "A": "Der Hund zeigt aggressive Körpersprache.",
    "B": "Sein Gesichtsausdruck signalisiert vor allem Angst.",
    "C": "Er warnt sein Gegenüber mit einer Drohmimik.",
    "D": "Es ist kein passendes Signal auszumachen und man kann abwarten."
  },
  "requiresVisual": true,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2009,
  "uid": "koeln-a9",
  "source": "Köln",
  "sourceId": "A9",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Dein frei laufender Hund reagiert auch nach mehreren Rufen nicht. Wie kannst du ihn zum Mitkommen bewegen?",
  "answers": {
    "A": "Lauf ihm hinterher und fang ihn ein.",
    "B": "Bleib stehen und wiederhole den Ruf, bis er kommt.",
    "C": "Ruf weiter und kündige eine Strafe an.",
    "D": "Wenn die Umgebung es sicher zulässt, wende dich ab und geh ein Stück weg, um ihn zum Folgen zu bewegen.",
    "E": "Schimpf ihn heftig aus, falls er doch zurückkommt."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2010,
  "uid": "koeln-a10",
  "source": "Köln",
  "sourceId": "A10",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "prompt": "Ihr Hund ist in eine Beißerei mit einem gleich großen Hund verwickelt. Wie verhalten Sie sich?",
  "answers": {
    "A": "Sie packen ihn am Hals und Rückenfell und ziehen ihn aus dem Geschehen.",
    "B": "Sie versuchen gemeinsam mit ihm den Gegner zu verjagen.",
    "C": "Sie ziehen an der Leine und schlagen notfalls auf ihn ein.",
    "D": "Sie treten zurück und lassen dem Schicksal seinen Lauf, alles andere könnte für mich und meinen Hund gefährlich werden."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2011,
  "uid": "koeln-a12",
  "source": "Köln",
  "sourceId": "A12",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "reworded": true,
  "prompt": "Was kann die Leine bei einem Hund mit aggressiven Reaktionen in einer Begegnung bewirken?",
  "answers": {
    "A": "Begrenzte Ausweichmöglichkeiten oder Spannung an der Leine können die sichtbare Reaktion verstärken.",
    "B": "Das Anleinen senkt das aggressive Verhalten zuverlässig.",
    "C": "Ob der Hund angeleint ist, beeinflusst weder die Bewegungsmöglichkeiten noch die Begegnung.",
    "D": "Mit sachgerechter Führung lässt sich der Bewegungsradius begrenzen und Abstand sichern."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2012,
  "uid": "koeln-a13",
  "source": "Köln",
  "sourceId": "A13",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Welcher Sinn liefert dem Hund besonders viele Informationen, wenn er seine Umgebung erkundet?",
  "answers": {
    "A": "Das Hören.",
    "B": "Das Sehen.",
    "C": "Die Wahrnehmung durch Tasten.",
    "D": "Das Riechen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2013,
  "uid": "koeln-a14",
  "source": "Köln",
  "sourceId": "A14",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Fähigkeiten helfen Hunden, Erfahrungen zu verarbeiten?",
  "answers": {
    "A": "Über vom konkreten Einzelfall unabhängige Begriffe nachdenken.",
    "B": "Einen Sinneseindruck mit einem weiteren Ereignis verbinden.",
    "C": "Informationen speichern.",
    "D": "Frühere Erfahrungen wieder abrufen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2014,
  "uid": "koeln-a15",
  "source": "Köln",
  "sourceId": "A15",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "prompt": "Ein Kommando wird eingeübt",
  "answers": {
    "A": "nur über das Gehör",
    "B": "nur über Körperkontakt",
    "C": "nur über Sichtzeichen",
    "D": "über alles zusammen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2015,
  "uid": "koeln-a16",
  "source": "Köln",
  "sourceId": "A16",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche ruhigen Reaktionen können deinem ängstlichen Hund in einer passenden Situation helfen?",
  "answers": {
    "A": "Mich dem Hund mit leiser, ruhiger Stimme zuwenden.",
    "B": "Durch eine scharf durchgesetzte Anweisung auf die Angst reagieren.",
    "C": "Allein das Befestigen der Leine als unmittelbare Beruhigung einsetzen.",
    "D": "Berührung zulassen oder anbieten, wenn der Hund sie sucht und dabei entspannt bleibt."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2016,
  "uid": "koeln-a17",
  "source": "Köln",
  "sourceId": "A17",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Dein Hund knurrt ein Objekt an und hebt die Lefzen. Wie kannst du die Begegnung beenden?",
  "answers": {
    "A": "Ich lasse die Leine ab und gebe den Hund frei.",
    "B": "Ich sichere ihn an der Leine, gebe ein vertrautes Signal und gehe in eine andere Richtung.",
    "C": "Ich sichere ihn an der Leine und bleibe bei beruhigendem Zureden.",
    "D": "Ich kündige den Menschen in der Umgebung an, dass mein Hund aggressiv reagiert."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2017,
  "uid": "koeln-a18",
  "source": "Köln",
  "sourceId": "A18",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "prompt": "Warum entwickeln sich Hunde zu Problemhunden?",
  "answers": {
    "A": "durch isolierte Haltung",
    "B": "durch falsche Ausbildung",
    "C": "durch Haltung an der Kette",
    "D": "ist stets bereits angeboren"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2018,
  "uid": "koeln-a19",
  "source": "Köln",
  "sourceId": "A19",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "prompt": "Wie sollte ein Hund getadelt werden?",
  "answers": {
    "A": "durch Schläge",
    "B": "über Leinenruck",
    "C": "über die Stimme",
    "D": "durch Schnauzengriff"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2019,
  "uid": "koeln-a20",
  "source": "Köln",
  "sourceId": "A20",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Worauf richtet sich die Aufsicht, wenn ein Kind zusammen mit einem Hund ist?",
  "answers": {
    "A": "Nur auf die Reaktionen des Hundes.",
    "B": "Auf die Signale des Hundes und auf das Verhalten des Kindes.",
    "C": "Eine aufmerksame Begleitung ist dabei nicht erforderlich."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2020,
  "uid": "koeln-a21",
  "source": "Köln",
  "sourceId": "A21",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "prompt": "Die unerwünschten Aggressionen des Hundes",
  "answers": {
    "A": "entstehen durch falsche Erziehung",
    "B": "sind ausschließlich ererbte Eigenschaften",
    "C": "können durch gezielte Ausbildung völlig unterdrückt werden",
    "D": "können durch gezielte Ausbildung unter Kontrolle gehalten werden"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2021,
  "uid": "koeln-a22",
  "source": "Köln",
  "sourceId": "A22",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Dein Hund läuft frei. Eine entgegenkommende Person führt ihren Hund an der Leine. Wie begegnest du ihr?",
  "answers": {
    "A": "Lass deinen Hund frei weiterlaufen.",
    "B": "Lass ihn frei laufen und halte ihn lediglich vom anderen Hund fern.",
    "C": "Leine ihn an und geh mit Abstand an den beiden vorbei."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2022,
  "uid": "koeln-a23",
  "source": "Köln",
  "sourceId": "A23",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Voraussetzungen begünstigen gemeinsames Spiel zwischen Hunden?",
  "answers": {
    "A": "Spielkontakt kann immer zugelassen werden.",
    "B": "Die Hunde kennen einander bereits.",
    "C": "Die Hunde sind gut sozialisiert."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2023,
  "uid": "koeln-a24",
  "source": "Köln",
  "sourceId": "A24",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Beim Spaziergang kommt dir ein Jogger entgegen, während dein Hund frei läuft. Wie regelst du die Begegnung?",
  "answers": {
    "A": "Lass deinen Hund frei weiterlaufen.",
    "B": "Bitte den Jogger, einen größeren Bogen zu machen, und versichere ihm, dass dein Hund nicht beißt.",
    "C": "Leine deinen Hund an und führe ihn am Jogger vorbei."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2024,
  "uid": "koeln-a25",
  "source": "Köln",
  "sourceId": "A25",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Sie starten mit Ihrem Hund einen Spaziergang vom Auto aus.",
  "answers": {
    "A": "Hund aus dem Auto lassen und dann anleinen",
    "B": "Hund anleinen und dann aus dem Auto lassen",
    "C": "Hund aus dem Auto lassen und frei laufen lassen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2025,
  "uid": "koeln-a26",
  "source": "Köln",
  "sourceId": "A26",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wie sicherst du deinen frei laufenden Hund, wenn jemand bei der Begegnung seinen eigenen hochhebt?",
  "answers": {
    "A": "Den Hund in seinem bisherigen Tempo ohne Sicherung weiterlaufen lassen.",
    "B": "Den Hund zurückrufen und ihn beim Ausweichen im Bogen unangeleint lassen.",
    "C": "Den eigenen Hund anleinen, Abstand halten und der anderen Person kurz sagen, wie man vorbeigehen möchte."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2026,
  "uid": "koeln-a27",
  "source": "Köln",
  "sourceId": "A27",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Ein Fußgänger bleibt beim Anblick deines frei laufenden Hundes ängstlich stehen. Wie reagierst du?",
  "answers": {
    "A": "Lass den Hund direkt bei Fuß zügig vorbeilaufen.",
    "B": "Geh wie bisher weiter und lass den Hund frei laufen.",
    "C": "Ruf ihn zu dir und leine ihn an."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2027,
  "uid": "koeln-a28",
  "source": "Köln",
  "sourceId": "A28",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Eine entgegenkommende Person möchte deinen Hund anfassen. Wie setzt du ihr freundlich eine klare Grenze?",
  "answers": {
    "A": "Lass den Kontakt auf jeden Fall zu.",
    "B": "Zieh deinen Hund von der Person weg.",
    "C": "Bitte die Person, den Hund nicht anzufassen und Abstand zu halten."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2028,
  "uid": "koeln-a29",
  "source": "Köln",
  "sourceId": "A29",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "prompt": "Das Führen von zwei Hunden gleichzeitig ist",
  "answers": {
    "A": "gefahrlos, wenn beide angeleint sind",
    "B": "gefahrlos, wenn ein Hund angeleint ist",
    "C": "immer gefährlicher als das Führen eines einzelnen Hundes"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2029,
  "uid": "koeln-a30",
  "source": "Köln",
  "sourceId": "A30",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Was fördert einen guten alltäglichen Umgang mit dem Hund?",
  "answers": {
    "A": "Bleib geduldig, lobe passendes Verhalten und handle konsequent.",
    "B": "Setze dich durch, indem du den Hund fortwährend unterdrückst.",
    "C": "Verbringe jeden Tag regelmäßig Zeit mit dem Hund."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2030,
  "uid": "koeln-a31",
  "source": "Köln",
  "sourceId": "A31",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "In welcher Entwicklungsphase kann ein junger Hund auf Wildspuren und bewegte Reize auffälliger reagieren als noch im Welpenalter?",
  "answers": {
    "A": "Bei jedem Hund genau zwischen der achten und vierzehnten Lebenswoche. Danach verändert sich dieses Verhalten nicht mehr.",
    "B": "In der Junghundephase rund um die Pubertät, häufig im zweiten Halbjahr des ersten Lebensjahres.",
    "C": "Erst ab dem zweiten Geburtstag. Zuvor sind Anpirschen oder Hetzen grundsätzlich ausgeschlossen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2031,
  "uid": "koeln-a32",
  "source": "Köln",
  "sourceId": "A32",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Wie beeinflussen „Zerr“- und „Rauf“-Spiele zwischen Mensch und Hund das Selbstbewußtsein des Hundes, wenn er als Sieger aus diesen Spielen hervorgeht?",
  "answers": {
    "A": "Minderung",
    "B": "Steigerung",
    "C": "Keinen Einfluß"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2032,
  "uid": "koeln-a33",
  "source": "Köln",
  "sourceId": "A33",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welche Rückmeldung hilft einem Welpen im Spiel, seine Beißkraft zu dosieren?",
  "answers": {
    "A": "Die Stärke seiner Bisse ist vorgegeben und durch Erfahrungen nicht zu verändern.",
    "B": "Sobald der Welpe zu fest zubeißt, wird das Spiel für ihn unterbrochen.",
    "C": "Der Mensch erläutert ihm anschließend in Worten, warum der Biss zu kräftig war."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2033,
  "uid": "koeln-a34",
  "source": "Köln",
  "sourceId": "A34",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Kann es sich auf das Verhalten auswirken, wie lange ein Hund täglich draußen unterwegs ist?",
  "answers": {
    "A": "Der Umfang der Bewegung im Freien kann sich im Verhalten bemerkbar machen.",
    "B": "Die Zeit für Bewegung draußen hat grundsätzlich keinen Einfluss auf das Verhalten."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2034,
  "uid": "koeln-a35",
  "source": "Köln",
  "sourceId": "A35",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wann kann eine Kastration Konfliktverhalten eines Rüden abschwächen?",
  "answers": {
    "A": "Ein hormoneller Einfluss auf das Konfliktverhalten ist grundsätzlich ausgeschlossen.",
    "B": "Soweit männliche Geschlechtshormone eine Rolle spielen, kann das betreffende Verhalten abnehmen.",
    "C": "Der Eingriff verstärkt das betreffende Verhalten zwangsläufig."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2035,
  "uid": "koeln-a36",
  "source": "Köln",
  "sourceId": "A36",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Was lässt sich bei einer Hündin vor der Kastration über ihr späteres Konfliktverhalten sagen?",
  "answers": {
    "A": "Der Eingriff dämpft Aggressionsverhalten zuverlässig.",
    "B": "Der Eingriff verstärkt aggressives Verhalten zuverlässig.",
    "C": "Eine allgemeine Wirkung auf das Aggressionsverhalten lässt sich nicht vorhersagen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2036,
  "uid": "koeln-a37",
  "source": "Köln",
  "sourceId": "A37",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Wodurch bleiben Regeln in der Hundeerziehung für den Hund verständlich?",
  "answers": {
    "A": "Die Bezugsperson leitet den Hund freundlich an und gibt ihm klare Signale.",
    "B": "Den Hund Situationen grundsätzlich ohne Anleitung lösen lassen, auch wenn er dabei überfordert ist.",
    "C": "Auf gleiches Verhalten möglichst vorhersehbar reagieren und dieselben Regeln verlässlich üben.",
    "D": "Regeln abhängig von der eigenen Stimmung ohne erkennbaren Zusammenhang wechseln."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2037,
  "uid": "koeln-a38",
  "source": "Köln",
  "sourceId": "A38",
  "images": [],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:4",
    "B:1",
    "C:2",
    "D:3"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C",
    "D"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3",
    "4"
  ],
  "prompt": "Verknüpfen Sie die folgenden Aussagen richtig miteinander",
  "answers": {},
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "Herdenschutzhunde",
    "B": "Wach-und Schutzhunde",
    "C": "Jagdhunde",
    "D": "Hunde der sogenannten Kampfhunderassen"
  },
  "mappingTargets": {
    "1": "verfügen über ausgeprägte Revier- und Beuteaggression",
    "2": "zeichnen sich durch ihre Jagd- und Beuteaggression aus",
    "3": "weisen ein gewisses Potential gesteigerter Aggressivität auf",
    "4": "entwickeln besonders in der Dämmerung und nachts einen ausgeprägten Schutztrieb"
  }
}, {
  "id": 2038,
  "uid": "koeln-a39",
  "source": "Köln",
  "sourceId": "A39",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "prompt": "Wie kann ich meinen Hund loben?",
  "answers": {
    "A": "ausgiebiges Streicheln",
    "B": "lobende Worte",
    "C": "Nichtbeachtung",
    "D": "Leckerlis (Futter)"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2039,
  "uid": "koeln-a40",
  "source": "Köln",
  "sourceId": "A40",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Wann kann die Hündin ihren Nachwuchs oder Nistplatz besonders ausgeprägt verteidigen?",
  "answers": {
    "A": "Verteidigungsverhalten dieser Art kommt bei Hündinnen grundsätzlich nicht vor.",
    "B": "In der frühen Aufzuchtzeit, insbesondere wenn sich jemand dem Wurf nähert.",
    "C": "Auch bei einer Scheinträchtigkeit, wenn die Hündin beispielsweise ihren Rückzugsplatz oder gesammelte Objekte bewacht."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2040,
  "uid": "koeln-a41",
  "source": "Köln",
  "sourceId": "A41",
  "images": [],
  "options": [],
  "type": "mapping",
  "correct": [
    "A:2",
    "B:3",
    "C:1"
  ],
  "mappingKeys": [
    "A",
    "B",
    "C"
  ],
  "mappingChoices": [
    "1",
    "2",
    "3"
  ],
  "prompt": "Verknüpfen Sie die Aussagen über die Aggressivität richtig miteinander",
  "answers": {},
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true,
  "mappingLabels": {
    "A": "Hetzen von beweglichen Objekten",
    "B": "Aggressionen gegen Menschen und / oder Hunde im eigenen Rudel bei unklaren Rangordnungsverhältnissen",
    "C": "Aggression bei Annäherung von fremden Personen und Tieren an das Grundstück bzw. die Wohnung"
  },
  "mappingTargets": {
    "1": "territoriale Aggression / Revieraggression",
    "2": "Beuteaggression",
    "3": "Dominazaggression"
  }
}, {
  "id": 2041,
  "uid": "koeln-a42",
  "source": "Köln",
  "sourceId": "A42",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Warum kann sich die Körpersprache eines Hundes im Kontakt mit Kindern anders entwickeln als mit Erwachsenen?",
  "answers": {
    "A": "Der Hund nimmt Kinder grundsätzlich als ranghöhere Menschen wahr.",
    "B": "Kinder bewegen sich häufig schneller und ändern mitunter plötzlich ihre Richtung oder Haltung.",
    "C": "Ein Kind kann ohne Vorwarnung sehr laut werden.",
    "D": "Kinder können Grenzen und Warnsignale des Hundes falsch einschätzen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2042,
  "uid": "koeln-a43",
  "source": "Köln",
  "sourceId": "A43",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "prompt": "In der Familie sollte der Hund",
  "answers": {
    "A": "ein gleichberechtigtes Familienmitglied sein",
    "B": "die Chefposition einnehmen",
    "C": "die unterste Rangstellung einnehmen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2043,
  "uid": "koeln-a44",
  "source": "Köln",
  "sourceId": "A44",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Der Welpe sollte",
  "answers": {
    "A": "möglichst wenig Kontakt zur Umwelt bekommen, weil er sonst verunsichert wird",
    "B": "Viel Kontakt zu Menschen, Artgenossen und Umweltreizen haben, damit er später in allen Situationen gut zurecht kommt",
    "C": "Überwiegend im Zwinger gehalten werden"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2044,
  "uid": "koeln-a45",
  "source": "Köln",
  "sourceId": "A45",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Ein Welpe schnappt im Spiel heftig nach seinem Gegenüber. Wie solltest du darauf reagieren?",
  "answers": {
    "A": "Die Stärke des Schnappens ist in diesem Zusammenhang unauffällig.",
    "B": "Weil er noch sehr klein ist, sollte man den Welpen einfach weiterspielen lassen.",
    "C": "Man sollte auf das zu heftige Schnappen reagieren und es begrenzen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2045,
  "uid": "koeln-a46",
  "source": "Köln",
  "sourceId": "A46",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Wie kannst du eine unerwünschte Handlung unmittelbar und ohne körperlichen Zwang beenden?",
  "answers": {
    "A": "Ein bekanntes, ruhig gegebenes Signal verwenden, mit dem der Hund die Handlung unterbrechen kann.",
    "B": "Den Hund bei Bedarf mit einem vertrauten Signal auf seinen positiv aufgebauten Platz führen.",
    "C": "Den Hund mit einem Gegenstand schlagen, damit er die Handlung beendet.",
    "D": "Das Spiel mit einem Gegenstand ruhig beenden, etwa indem der Hund ihn auf ein gelerntes Tauschangebot hin abgibt.",
    "E": "Einen späteren Spaziergang streichen, um auf das Verhalten zu reagieren."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2046,
  "uid": "koeln-a47",
  "source": "Köln",
  "sourceId": "A47",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Was sollte ein Hund auf ein Signal hin im Alltag ausführen können?",
  "answers": {
    "A": "Sich auf Signal setzen oder hinlegen.",
    "B": "Auf „Aus“ etwas loslassen.",
    "C": "Auf Signal eine Pfote geben.",
    "D": "Auf Zuruf zur Bezugsperson kommen.",
    "E": "Eine Tür öffnen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2047,
  "uid": "koeln-a48",
  "source": "Köln",
  "sourceId": "A48",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wie eng sollte die Belohnung auf das gewünschte Verhalten folgen?",
  "answers": {
    "A": "Etwa fünf Minuten später.",
    "B": "Nach ungefähr ein bis zwei Sekunden.",
    "C": "Der zeitliche Abstand ist unerheblich."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2048,
  "uid": "koeln-a49",
  "source": "Köln",
  "sourceId": "A49",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "type": "multi",
  "correct": [
    "A",
    "D"
  ],
  "prompt": "Wie gehe ich mit einem zur Dominanz neigendem Hund um:",
  "answers": {
    "A": "Der Hund bekommt erst etwas zu Fressen wenn er ein Kommando, z.B. Sitz oder Platz, ausgeführt hat",
    "B": "Der Hund geht immer als erster durch die Tür",
    "C": "Ich spiele häufig mit meinem Hund und lasse ihn öfters gewinnen",
    "D": "Wenn der Hund im Weg ist, muß er aufstehen und mich vorbeilassen",
    "E": "Wenn der Hund knurrt, lasse ich ihn gewähren, weil er seine Ruhe haben will",
    "F": "Der Hund darf neben mir auf dem Sofa sitzen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2049,
  "uid": "koeln-a50",
  "source": "Köln",
  "sourceId": "A50",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Der Urahn des Hundes ist",
  "answers": {
    "A": "der Dingo",
    "B": "der Wolf",
    "C": "der Fuchs"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2050,
  "uid": "koeln-a51",
  "source": "Köln",
  "sourceId": "A51",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "prompt": "Der Hund ist",
  "answers": {
    "A": "Einzelgänger",
    "B": "lebt als gemischtgeschlechtliches Paar",
    "C": "Rudeltier"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2051,
  "uid": "koeln-a52",
  "source": "Köln",
  "sourceId": "A52",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Form des Zusammenlebens gibt einem Hund im Alltag Orientierung?",
  "answers": {
    "A": "Der Hund trägt dieselbe Verantwortung für die Regeln wie die erwachsenen Menschen.",
    "B": "Alle handeln spontan. Gemeinsame Regeln und wiederkehrende Abläufe sind überflüssig.",
    "C": "Die Bezugspersonen gestalten vertraute Abläufe und vermitteln klare Regeln für das Zusammenleben."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2052,
  "uid": "koeln-a53",
  "source": "Köln",
  "sourceId": "A53",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Gehört die Möglichkeit von Abwehr und Aggression zum Verhaltensrepertoire von Hunden?",
  "answers": {
    "A": "Aggressive Reaktionen können zum arttypischen Verhalten gehören.",
    "B": "Aggressive Reaktionen sind bei einem Hund immer eine Verhaltensstörung."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2053,
  "uid": "koeln-a54",
  "source": "Köln",
  "sourceId": "A54",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wozu kann durchdachtes Training bei aggressivem Verhalten beitragen?",
  "answers": {
    "A": "Aggressives Verhalten häufiger hervorzurufen.",
    "B": "Aggressive Reaktionen besser handhabbar zu machen.",
    "C": "Zu keiner der genannten Veränderungen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2054,
  "uid": "koeln-a55",
  "source": "Köln",
  "sourceId": "A55",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Ein Hund knurrt bei der Annäherung an den Sessel. Welche Aussage passt zu seiner sichtbaren Reaktion?",
  "answers": {
    "A": "Der Hund bleibt bei der Annäherung entspannt und zeigt, dass sie ihm angenehm ist.",
    "B": "Der Hund versucht mit einem unterwürfigen Signal, eine Begrüßung einzuleiten.",
    "C": "Der Hund warnt die näher kommende Person und kann damit versuchen, Abstand zu halten oder seinen Liegeplatz zu verteidigen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2055,
  "uid": "koeln-a56",
  "source": "Köln",
  "sourceId": "A56",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Ein Hund dreht sich auf den Rücken. Welche Botschaften kann er damit je nach Situation vermitteln?",
  "answers": {
    "A": "Der Hund kann bei entspanntem Ausdruck zu einer Berührung am Bauch einladen.",
    "B": "Die Haltung kann in einer angespannten Begegnung Unterordnung ausdrücken.",
    "C": "Der Hund macht damit seine höhere Stellung deutlich."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
  "referenceOnly": true
}, {
  "id": 2056,
  "uid": "koeln-a57",
  "source": "Köln",
  "sourceId": "A57",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Was kannst du unmittelbar tun, wenn dein Hund ankommende Gäste anknurrt?",
  "answers": {
    "A": "Die Besucher bitten, sich zu dem Hund zu beugen und ihn anzusprechen.",
    "B": "Ihn mit einem vertrauten Signal auf einen geschützten Ruheplatz führen und den Abstand zu den Gästen sichern.",
    "C": "Dicht bei den Gästen bleiben und ihn dort streicheln oder füttern, damit er die Nähe aushält."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Erziehung"],
  "referenceOnly": true
}, {
  "id": 2057,
  "uid": "koeln-a58",
  "source": "Köln",
  "sourceId": "A58",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Wie sollten Signale beim Einüben von Kommandos gewählt werden?",
  "answers": {
    "A": "Du kannst das Signal als Teil eines gesprochenen Satzes geben.",
    "B": "Einsilbige Signale sind für den Hund am leichtesten zu lernen.",
    "C": "Verwende für dieselbe Übung jedes Mal denselben Ausdruck."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung"],
  "referenceOnly": true
}, {
  "id": 2058,
  "uid": "koeln-b1",
  "source": "Köln",
  "sourceId": "B1",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wie lange dauert die Trächtigkeit einer Hündin ungefähr?",
  "answers": {
    "A": "Bei ungefähr sechs Wochen und drei Tagen.",
    "B": "Bei ungefähr fünf Monaten.",
    "C": "Bei rund zwei Monaten beziehungsweise etwa 62 Tagen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2059,
  "uid": "koeln-b2",
  "source": "Köln",
  "sourceId": "B2",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Wann sollte man die Begegnungen und neuen Eindrücke des jungen Hundes besonders sorgfältig dosieren?",
  "answers": {
    "A": "In der frühen Sozialisierungsphase ab ungefähr der dritten Lebenswoche bis etwa zum Ende des dritten Lebensmonats, mit individuellen Unterschieden.",
    "B": "Ausschließlich in den ersten zwei Lebenswochen, weil die Sozialisierung danach abgeschlossen ist.",
    "C": "Auch in der beginnenden Pubertät, etwa im zweiten Halbjahr des ersten Lebensjahres, wenn der Junghund zeitweise anders auf Reize reagieren kann."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege", "Verhalten"],
  "referenceOnly": true
}, {
  "id": 2060,
  "uid": "koeln-b3",
  "source": "Köln",
  "sourceId": "B3",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Ab welchem Alter kann ein Welpe im Regelfall von der Mutter getrennt und abgegeben werden?",
  "answers": {
    "A": "Sobald das Alter fünf Wochen überschreitet.",
    "B": "Wenn der Welpe älter als acht Wochen ist.",
    "C": "Erst wenn der Welpe älter als zwölf Wochen ist."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2061,
  "uid": "koeln-b4",
  "source": "Köln",
  "sourceId": "B4",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "reworded": true,
  "prompt": "Gegen welche der genannten Krankheiten kann ein Welpe um die achte Woche bei geeignetem Impfstoff und tierärztlicher Indikation geimpft werden?",
  "answers": {
    "A": "Eine Impfung gegen Hundestaupe.",
    "B": "Eine Impfkomponente gegen die durch canine Adenoviren verursachte ansteckende Leberentzündung.",
    "C": "Eine Impfung gegen Leptospiren.",
    "D": "Eine Impfkomponente gegen das canine Parvovirus.",
    "E": "Eine Impfung gegen die Maul- und Klauenseuche bei Hundewelpen.",
    "F": "Eine reguläre Impfung gegen Salmonellose bei Hundewelpen.",
    "G": "Eine Impfung gegen die Blauzungenkrankheit bei Hundewelpen.",
    "H": "In diesem Alter grundsätzlich keine Impfung, weil auch eine Grundimmunisierung noch zu früh wäre."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2062,
  "uid": "koeln-b5",
  "source": "Köln",
  "sourceId": "B5",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Auf welchen Wegen können sich Welpen mit Spulwürmern anstecken?",
  "answers": {
    "A": "Ein Welpe kann Spulwürmer über die Muttermilch aufnehmen.",
    "B": "Bloße Nähe zu einem Menschen führt zur Ansteckung.",
    "C": "An Plätzen mit Hundekot können Welpen infektiöse Wurmeier aufnehmen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2063,
  "uid": "koeln-b6",
  "source": "Köln",
  "sourceId": "B6",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Kann ein Hund allein durch regelmäßigen Familienkontakt auf einen Rückzugsplatz verzichten?",
  "answers": {
    "A": "Wenn der Hund in der Nähe seiner Familie ist, braucht er keinen ruhigen Bereich.",
    "B": "Auch bei gutem Familienanschluss sollte der Hund selbst einen ungestörten Bereich aufsuchen können.",
    "C": "Bedarf nach Rückzug ergibt sich ausschließlich aus der Rasse."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2064,
  "uid": "koeln-b7",
  "source": "Köln",
  "sourceId": "B7",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "prompt": "Fertigfuttermittel bei erwachsenen, gesunden Hunden",
  "answers": {
    "A": "decken den Bedarf des Tieres",
    "B": "müssen durch spezielle Futtermittel ergänzt werden",
    "C": "dürfen in der Hundeernährung nicht ausschließlich verwendet werden."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2065,
  "uid": "koeln-b8",
  "source": "Köln",
  "sourceId": "B8",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welche der Listen beschreibt Nährstoffe statt einzelner Zutaten?",
  "answers": {
    "A": "Proteine, Kohlenhydrate, Fette, Vitamine, Mineralstoffe und Spurenelemente.",
    "B": "Eine Auswahl aus Knochen, Fett, Fleisch und Milch.",
    "C": "Eine Auswahl aus Quark, rohen Eiern und Getreideprodukten."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2066,
  "uid": "koeln-b9",
  "source": "Köln",
  "sourceId": "B9",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "D"
  ],
  "reworded": true,
  "prompt": "Welche Merkmale helfen dir, den Bewegungsbedarf eines Hundes einzuschätzen?",
  "answers": {
    "A": "Die Zugehörigkeit zu einer Rasse.",
    "B": "Das Alter des Tieres.",
    "C": "Das Geschlecht.",
    "D": "Die gesundheitliche Verfassung.",
    "E": "Das auf der Waage gemessene Körpergewicht."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2067,
  "uid": "koeln-b10",
  "source": "Köln",
  "sourceId": "B10",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Was benötigt ein gesunder erwachsener Hund, der im Haus lebt und keinen Garten hat?",
  "answers": {
    "A": "Regelmäßig angemessenen Auslauf im Freien. Umfang und Belastung richten sich nach dem einzelnen Hund.",
    "B": "Ein kurzer Gang nach draußen am Tag reicht in jedem Fall aus.",
    "C": "Mehrere kurze Toilettenpausen können Bewegung und Erkundung im Freien grundsätzlich ersetzen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2068,
  "uid": "koeln-b11",
  "source": "Köln",
  "sourceId": "B11",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Ein Rottweiler fällt in die Größenstufe über 50 bis einschließlich 65 cm. Wie groß ist die im Regelfall frei benutzbare Zwingerfläche mindestens?",
  "answers": {
    "A": "Acht Quadratmeter.",
    "B": "Sechs Quadratmeter.",
    "C": "Zwanzig Quadratmeter."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2069,
  "uid": "koeln-b12",
  "source": "Köln",
  "sourceId": "B12",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welches Mindestalter nennt der VDH als allgemeinen Rahmen für den Zuchteinsatz einer Hündin?",
  "answers": {
    "A": "Mit mindestens 15 vollendeten Lebensmonaten.",
    "B": "Mit der ersten festgestellten Geschlechtsreife, unabhängig vom Lebensalter.",
    "C": "Mit Beginn der zweiten Läufigkeit, auch wenn sie vor dem genannten Mindestalter eintritt."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2070,
  "uid": "koeln-b13",
  "source": "Köln",
  "sourceId": "B13",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "An welchen Tagen nach dem Beginn der Läufigkeit liegen die fruchtbaren Tage bei vielen Hündinnen ungefähr?",
  "answers": {
    "A": "Ungefähr am vierten bis sechsten Tag ab Beginn der Läufigkeit.",
    "B": "Ungefähr zwischen dem neunten und vierzehnten Tag.",
    "C": "Zu jedem Zeitpunkt während der gesamten Läufigkeit."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2071,
  "uid": "koeln-b14",
  "source": "Köln",
  "sourceId": "B14",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "An welchen körperlichen Veränderungen lässt sich eine Läufigkeit vermuten?",
  "answers": {
    "A": "Die Hündin wälzt sich im Liegen.",
    "B": "Der äußere Genitalbereich ist angeschwollen.",
    "C": "Es zeigt sich blutiges oder grau-schleimiges Sekret."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2072,
  "uid": "koeln-b15",
  "source": "Köln",
  "sourceId": "B15",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Welche sichtbaren Hinweise sprechen für einen unauffälligen Allgemeinzustand des Hundes?",
  "answers": {
    "A": "Der Hund nimmt seine Umgebung wach und interessiert wahr.",
    "B": "Sein Fell hat einen unauffälligen Glanz.",
    "C": "Der Hund hat seinen Appetit verloren."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2073,
  "uid": "koeln-b16",
  "source": "Köln",
  "sourceId": "B16",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Beobachtungen können auf ein gesundheitliches Problem hinweisen?",
  "answers": {
    "A": "Temperatur, Puls oder Atmung weichen vom üblichen Zustand ab.",
    "B": "Der Hund frisst und trinkt unverändert.",
    "C": "Der Hund nimmt deutlich weniger Anteil an seiner Umgebung."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2074,
  "uid": "koeln-b17",
  "source": "Köln",
  "sourceId": "B17",
  "images": [],
  "options": [
    "A",
    "B"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welche Ernährungsgewohnheit kann bei sehr festem Kot eine Rolle spielen?",
  "answers": {
    "A": "Die bloße Tatsache, dass der Hund Trockenfutter bekommt.",
    "B": "Eine Ration mit zu großem Knochenanteil."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2075,
  "uid": "koeln-b18",
  "source": "Köln",
  "sourceId": "B18",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "prompt": "Wie kann ein Hund vor einer Infektion mit Viren geschützt werden?",
  "answers": {
    "A": "viel frische Luft",
    "B": "hoher Gemüseanteil im Futter",
    "C": "Impfung"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2076,
  "uid": "koeln-b19",
  "source": "Köln",
  "sourceId": "B19",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Worum solltest du dich zur Pflege und Vorbeugung im Lauf des Jahres kümmern?",
  "answers": {
    "A": "Passenden Impfschutz sicherstellen.",
    "B": "Wurmbehandlungen nach dem für den Hund geeigneten Vorsorgeplan durchführen.",
    "C": "Fell, Augen, Ohren und Zähne regelmäßig pflegen.",
    "D": "Den Hund unabhängig vom Bedarf jede Woche mit Shampoo baden."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2077,
  "uid": "koeln-b20",
  "source": "Köln",
  "sourceId": "B20",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Auf welche der genannten Krankheiten kann der Impfplan in der zwölften Lebenswoche bei passender Indikation ausgerichtet sein?",
  "answers": {
    "A": "Staupe und die infektiöse Leberentzündung des Hundes.",
    "B": "Leptospirose und die Infektion mit dem caninen Parvovirus.",
    "C": "Tollwut, sofern sie in diesem Alter nach dem vorgesehenen Impfstoff und für den konkreten Bedarf eingeplant ist.",
    "D": "Leukose der Katze.",
    "E": "Salmonellose als reguläres Impfziel bei Hundewelpen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2078,
  "uid": "koeln-b21",
  "source": "Köln",
  "sourceId": "B21",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wer dokumentiert für die Halterperson eine durchgeführte Impfung des Hundes?",
  "answers": {
    "A": "Die Person, die den Hund gezüchtet hat.",
    "B": "Die Tierärztin oder der Tierarzt, die oder der den Hund geimpft hat.",
    "C": "Das Veterinäramt anhand der bloßen Meldung der Halterperson."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit", "Recht"],
  "referenceOnly": true
}, {
  "id": 2079,
  "uid": "koeln-b22",
  "source": "Köln",
  "sourceId": "B22",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Worauf achtet die Tierarztpraxis vor einer geplanten Impfung beim Hund?",
  "answers": {
    "A": "Ob der Hund gesund und nach Untersuchung für die Impfung geeignet ist.",
    "B": "Ob relevante Hinweise auf einen Wurmbefall abgeklärt und bei Bedarf behandelt werden müssen.",
    "C": "Ob äußerer Parasitenbefall vorliegt, der tierärztlich versorgt und bei der Entscheidung berücksichtigt werden sollte.",
    "D": "Ob der Hund grundsätzlich seit dem Vortag nichts mehr gefressen hat."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2080,
  "uid": "koeln-b23",
  "source": "Köln",
  "sourceId": "B23",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "prompt": "Welche Erreger sind die Verursacher der Tollwut?",
  "answers": {
    "A": "Bakterien",
    "B": "Parasiten",
    "C": "Viren"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2081,
  "uid": "koeln-b24",
  "source": "Köln",
  "sourceId": "B24",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Über welches Material kann ein an Tollwut erkranktes Tier den Erreger weitergeben?",
  "answers": {
    "A": "Über Speichel.",
    "B": "Über Schweiß.",
    "C": "Über Ausscheidung mit dem Kot."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2082,
  "uid": "koeln-b25",
  "source": "Köln",
  "sourceId": "B25",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welcher Kontakt ist ein typischer Übertragungsweg bei der klassischen Fuchstollwut?",
  "answers": {
    "A": "Ein Biss durch einen infizierten Fuchs.",
    "B": "Der Kontakt mit Kot eines Rinds ohne Beteiligung von Speichel.",
    "C": "Das bloße Vorbeilaufen an einer Maus."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2083,
  "uid": "koeln-b26",
  "source": "Köln",
  "sourceId": "B26",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C"
  ],
  "reworded": true,
  "prompt": "Woran erkennst du, dass ein Zaun den Hund am Ausbrechen hindert?",
  "answers": {
    "A": "Seine Ausführung verhindert, dass der Hund ihn überklettert oder überspringt.",
    "B": "Der Zaun muss Stacheldraht enthalten.",
    "C": "Der Bereich am Boden verhindert, dass der Hund unter dem Zaun hindurchgräbt."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2084,
  "uid": "koeln-b27",
  "source": "Köln",
  "sourceId": "B27",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Welche Grundfrequenz gilt für die Reinigung des Aufenthaltsbereichs eines Hundes?",
  "answers": {
    "A": "Wenigstens einmal pro Tag.",
    "B": "Einmal in jeder Kalenderwoche.",
    "C": "Einmal im Monat."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2085,
  "uid": "koeln-b28",
  "source": "Köln",
  "sourceId": "B28",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Bei welchen Hunden muss die Ration den Aufbau von Körpergewebe besonders berücksichtigen?",
  "answers": {
    "A": "Hündinnen allein aufgrund ihres Geschlechts.",
    "B": "Alte ausgewachsene Hunde allein aufgrund ihres Alters.",
    "C": "Junge Hunde, solange sie sich im Wachstum befinden."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2086,
  "uid": "koeln-b29",
  "source": "Köln",
  "sourceId": "B29",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wie lässt sich eine übliche selbst zubereitete Mischration aus Fleisch und pflanzlichen Zutaten bedarfsgerecht zusammenstellen?",
  "answers": {
    "A": "Gemüse nach Augenmaß mit wechselnden Küchenresten tierischer Herkunft mischen.",
    "B": "Nur mageres Muskelfleisch füttern. Es deckt den Nährstoffbedarf vollständig.",
    "C": "Fleisch und geeignete pflanzliche Zutaten nach einem berechneten Futterplan kombinieren und fehlende Nährstoffe gezielt ergänzen.",
    "D": "Beliebiges Gemüse und Getreide reichen ohne weitere Bedarfsprüfung als vollständige Ration."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"],
  "referenceOnly": true
}, {
  "id": 2087,
  "uid": "koeln-b30",
  "source": "Köln",
  "sourceId": "B30",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche der Zutaten sind wegen ihrer Zubereitung oder ihres Zustands als Hundefutter problematisch?",
  "answers": {
    "A": "Gegarte Geflügelknochen, die beim Kauen splittern können.",
    "B": "Stark gewürzte Reste menschlicher Mahlzeiten.",
    "C": "Ungegartes Schweine- oder Rindfleisch, das Krankheitserreger enthalten kann.",
    "D": "Gegarter, von Gräten befreiter und für den Hund verträglicher Fisch ohne Würzung."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2088,
  "uid": "koeln-b31",
  "source": "Köln",
  "sourceId": "B31",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welches Getränk darf am üblichen Aufenthaltsort des Hundes nie fehlen?",
  "answers": {
    "A": "Tee als Standardgetränk.",
    "B": "Sauberes Trinkwasser in ausreichender Menge.",
    "C": "Milch zum Durstlöschen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2089,
  "uid": "koeln-b32",
  "source": "Köln",
  "sourceId": "B32",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Auf welche Art schmarotzt der Hundefloh?",
  "answers": {
    "A": "Er ernährt sich von Hautschuppen",
    "B": "Er saugt Blut",
    "C": "Er bohrt sich in die Oberhaut und ernährt sich von Gewebe"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "referenceOnly": true
}, {
  "id": 2090,
  "uid": "koeln-b33",
  "source": "Köln",
  "sourceId": "B33",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Was setzt man gegen erwachsene Flöhe auf dem Hund ein?",
  "answers": {
    "A": "Den Hund häufig schwimmen lassen.",
    "B": "Ein zugelassenes, für den Hund passendes Flohmittel mit Kontaktwirkung, zum Beispiel ein geeignetes Wirkstoffhalsband.",
    "C": "Rohe Zwiebeln als Futterzusatz verwenden."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2091,
  "uid": "koeln-b34",
  "source": "Köln",
  "sourceId": "B34",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Wie entfernst du eine Zecke am Hund mit möglichst wenig Druck auf ihren Körper?",
  "answers": {
    "A": "Ein geeignetes Zeckenwerkzeug möglichst nah an der Haut ansetzen, die Zecke erfassen und gleichmäßig abziehen.",
    "B": "Öl auftragen und darauf warten, dass die Zecke sich löst.",
    "C": "Die Zecke am sichtbaren Körper zwischen den Fingern zusammendrücken und herausreißen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2092,
  "uid": "koeln-b35",
  "source": "Köln",
  "sourceId": "B35",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche der folgenden Krankheiten wird durch Bakterien verursacht, die ein Holzbock auf den Hund übertragen kann?",
  "answers": {
    "A": "Toxoplasmose durch Toxoplasmen.",
    "B": "Frühsommer-Meningoenzephalitis durch FSME-Viren.",
    "C": "Lyme-Borreliose durch Borrelien."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2093,
  "uid": "koeln-b36",
  "source": "Köln",
  "sourceId": "B36",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Bei welcher der genannten Rassen wird ein Auswärtsrollen des Unterlids besonders mit schwerer, lockerer Haut am Kopf in Verbindung gebracht?",
  "answers": {
    "A": "Beim Mastino Napoletano.",
    "B": "Beim Bullterrier.",
    "C": "Beim Kuvasz."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2094,
  "uid": "koeln-b37",
  "source": "Köln",
  "sourceId": "B37",
  "images": [],
  "options": [
    "A",
    "B",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "prompt": "Welche Rassen neigen zu verengten Augenspalten (Entropium)",
  "answers": {
    "A": "Mastino Napoletano",
    "B": "Bullterrier",
    "D": "Kuvasz"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2095,
  "uid": "koeln-b38",
  "source": "Köln",
  "sourceId": "B38",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche dieser Einflüsse können den äußeren Gehörgang eines Hundes reizen oder entzünden?",
  "answers": {
    "A": "Die gewöhnliche Menge an Ohrenschmalz in einem gesunden Ohr.",
    "B": "Eingedrungene Fremdkörper oder Verschmutzungen.",
    "C": "Ein Befall mit Ohrmilben."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2096,
  "uid": "koeln-b39",
  "source": "Köln",
  "sourceId": "B39",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "In welchem ungefähren Alter erreichen viele Hündinnen die Geschlechtsreife?",
  "answers": {
    "A": "Schon rund um den vierten Lebensmonat.",
    "B": "Etwa im siebten bis zehnten Lebensmonat.",
    "C": "Erst ungefähr im achtzehnten Lebensmonat."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2097,
  "uid": "koeln-b40",
  "source": "Köln",
  "sourceId": "B40",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wie lange dauert die Läufigkeit einer Hündin typischerweise insgesamt?",
  "answers": {
    "A": "Rund anderthalb Wochen.",
    "B": "Rund drei Wochen.",
    "C": "Rund einen Monat."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2098,
  "uid": "koeln-b41",
  "source": "Köln",
  "sourceId": "B41",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Beobachtungen können auf eine Läufigkeit hinweisen?",
  "answers": {
    "A": "Die Vulva ist sichtbar angeschwollen.",
    "B": "Es zeigt sich blutiger bis wässriger Ausfluss.",
    "C": "Rüden zeigen bei einer Begegnung auffallend viel Interesse.",
    "D": "Die Hündin sucht mehr Körperkontakt zu ihrer Bezugsperson."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2099,
  "uid": "koeln-b42",
  "source": "Köln",
  "sourceId": "B42",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Aussage beschreibt die mögliche Dauer des Hängens beim Deckakt einer Hündin?",
  "answers": {
    "A": "Die Hunde lösen sich stets innerhalb einer Minute voneinander.",
    "B": "Nach zehn Minuten müssen die Hunde unabhängig vom Verlauf voneinander getrennt werden.",
    "C": "Die Hunde können noch ungefähr eine halbe Stunde miteinander verbunden bleiben. Die genaue Dauer variiert."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2100,
  "uid": "koeln-b43",
  "source": "Köln",
  "sourceId": "B43",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Wie oft wird eine Hündin üblicherweise läufig?",
  "answers": {
    "A": "Jedes Tier wird auf genau eine Läufigkeit pro Jahr festgelegt.",
    "B": "Bei vielen Hündinnen tritt etwa alle sechs Monate eine Läufigkeit auf.",
    "C": "Ungefähr alle drei Monate."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2101,
  "uid": "koeln-b44",
  "source": "Köln",
  "sourceId": "B44",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Welche Infektionsrisiken können von Hundekot ausgehen?",
  "answers": {
    "A": "Hundekot kann keine Krankheitserreger verbreiten.",
    "B": "Eier bestimmter Würmer können mit dem Kot in die Umwelt gelangen.",
    "C": "Bei infizierten Tieren können Salmonellen im Kot vorkommen.",
    "D": "Hunde bilden als Endwirte von Toxoplasma gondii infektiöse Oozysten im Darm und scheiden diese aus."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2102,
  "uid": "koeln-b45",
  "source": "Köln",
  "sourceId": "B45",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Was musst du bedenken, bevor du den Hund ausnahmsweise allein im abgestellten Auto lässt?",
  "answers": {
    "A": "Ein schmaler Fensterspalt verhindert bei jeder Außentemperatur eine Überhitzung.",
    "B": "Allenfalls kurz und nur, wenn Temperatur, Lüftung und Aufsicht einen sicheren Aufenthalt erlauben. Eine feste sichere Minutenzahl gibt es nicht.",
    "C": "Bei Hitze oder wenn sich das Fahrzeug in der Sonne aufheizen kann, muss der Hund mitgenommen werden.",
    "D": "Eine Unterbringung im Kofferraum oder in einer Box macht Temperaturkontrollen überflüssig."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2103,
  "uid": "koeln-b46",
  "source": "Köln",
  "sourceId": "B46",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "A"
  ],
  "reworded": true,
  "prompt": "Wie ist ein Trainingshalsband einzuordnen, das dem Hund elektrische Schläge versetzt?",
  "answers": {
    "A": "Sein Einsatz als Mittel des Trainings ist untersagt.",
    "B": "Bei Hunden, denen das Lernen schwerfällt, darf diese Methode gewählt werden.",
    "C": "Jede Person darf ein solches Gerät ohne Einschränkung einsetzen."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Recht"],
  "referenceOnly": true
}, {
  "id": 2104,
  "uid": "koeln-b47",
  "source": "Köln",
  "sourceId": "B47",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B"
  ],
  "reworded": true,
  "prompt": "Ein gesunder American Staffordshire Terrier braucht wegen persönlicher Umstände einen neuen Platz. Welche Übergaben sind möglich?",
  "answers": {
    "A": "Eine geeignete Privatperson hat die erforderliche Haltungserlaubnis für diesen Hund erhalten und übernimmt ihn nach Absprache.",
    "B": "Ein geeignetes Tierheim nimmt ihn nach Absprache auf.",
    "C": "Er wird an einem Baum angebunden und zurückgelassen.",
    "D": "Er wird allein wegen des Verlusts des bisherigen Platzes eingeschläfert."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2105,
  "uid": "koeln-b48",
  "source": "Köln",
  "sourceId": "B48",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Was ist der nächste Schritt nach einem ungeplanten Deckakt einer Hündin, deren Verpaarung nach dem LHundG NRW zu verhindern war?",
  "answers": {
    "A": "Ich warte mit der Klärung bis zur Geburt, weil vorher nichts getan werden kann.",
    "B": "Ich lasse mich zeitnah in der Tierarztpraxis beraten, damit die Situation und mögliche Maßnahmen fachlich eingeordnet werden.",
    "C": "Eine versehentliche Paarung macht das Einschläfern der Hündin erforderlich."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht", "Gesundheit"],
  "referenceOnly": true
}, {
  "id": 2106,
  "uid": "koeln-c1",
  "source": "Köln",
  "sourceId": "C1",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ],
  "type": "multi",
  "correct": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "reworded": true,
  "prompt": "Welche Rechtsbereiche sind bei der Hundehaltung neben kommunalen Vorschriften zu beachten?",
  "answers": {
    "A": "Regeln zu Straftaten.",
    "B": "Ordnungsrechtliche Vorschriften.",
    "C": "Zivilrechtliche Pflichten, etwa zu Ansprüchen nach einem Schaden.",
    "D": "Vorschriften zur Vermeidung von Lärmbelastung.",
    "E": "Gesetze zum Tierschutz.",
    "F": "Ausschließlich lokale Regelungen der eigenen Gemeinde oder Stadt."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2107,
  "uid": "koeln-c2",
  "source": "Köln",
  "sourceId": "C2",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Wo sind die Mindestanforderungen für die Haltung von Hunden im Freien geregelt?",
  "answers": {
    "A": "Im Recht zur Tierzucht.",
    "B": "In den Regeln für den Transport von Tieren.",
    "C": "In der bundesweiten Tierschutz-Hundeverordnung.",
    "D": "Im nordrhein-westfälischen Hundegesetz."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
  "referenceOnly": true
}, {
  "id": 2108,
  "uid": "koeln-c3",
  "source": "Köln",
  "sourceId": "C3",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Bei welcher der genannten Rassen muss eine Verpaarung aufgrund der Einstufung nach § 3 Abs. 2 LHundG NRW verhindert werden?",
  "answers": {
    "A": "Bullmastiff.",
    "B": "Dogo Argentino.",
    "C": "Bullterrier.",
    "D": "Rottweiler."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2109,
  "uid": "koeln-c4",
  "source": "Köln",
  "sourceId": "C4",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "type": "multi",
  "correct": [
    "D"
  ],
  "reworded": true,
  "prompt": "Unter welchen Voraussetzungen greift die Ausnahme vom Freilaufverbot in einem amtlich ausgewiesenen Tollwutbezirk?",
  "answers": {
    "A": "Das Freilaufverbot gilt nach der Tollwut-Verordnung ausnahmslos für jeden Hund.",
    "B": "Ein irgendwann ausgestellter Impfeintrag genügt, auch wenn der Hund nicht zuverlässig hört.",
    "C": "Mit der amtlichen Ausweisung des Bezirks sind keine Einschränkungen für Hunde verbunden.",
    "D": "Der Hund hat nachweislich wirksamen Impfschutz und gehorcht seiner Begleitperson zuverlässig. Weitere Leinenpflichten gelten weiterhin."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit", "Recht"],
  "referenceOnly": true
}, {
  "id": 2110,
  "uid": "koeln-c5",
  "source": "Köln",
  "sourceId": "C5",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Lässt sich für jeden Hund dieselbe Gültigkeitsdauer einer nachgewiesenen Tollwutimpfung angeben?",
  "answers": {
    "A": "Ja, generell ein halbes Jahr.",
    "B": "Nein. Die Gültigkeitsdauer hängt vom Impfstoff ab und kann etwa ein bis drei Jahre betragen.",
    "C": "Ja, generell genau drei Jahre."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Gesundheit", "Recht"],
  "referenceOnly": true
}, {
  "id": 2111,
  "uid": "koeln-c6",
  "source": "Köln",
  "sourceId": "C6",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Welches Verhalten eines Hundes erfüllt unter den beschriebenen Möglichkeiten eine jagdrechtlich relevante Voraussetzung in NRW?",
  "answers": {
    "A": "Der Hund verlässt beim Spaziergang den Weg im Wald.",
    "B": "Er läuft unangeleint neben seiner Bezugsperson, die ihn weiterhin kontrolliert.",
    "C": "Er ist außer Kontrolle, hetzt erkennbar Wild und könnte es beißen oder reißen. Zusätzlich müssen die weiteren gesetzlichen Voraussetzungen erfüllt sein."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2112,
  "uid": "koeln-c7",
  "source": "Köln",
  "sourceId": "C7",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B"
  ],
  "reworded": true,
  "prompt": "Welche der genannten Rassen fällt in NRW unter eine rassebezogene Haltungserlaubnis?",
  "answers": {
    "A": "Deutscher Schäferhund.",
    "B": "American Bulldog.",
    "C": "Dobermann."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2113,
  "uid": "koeln-c8",
  "source": "Köln",
  "sourceId": "C8",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "B",
    "C"
  ],
  "reworded": true,
  "prompt": "Für welche der genannten Rassen kommt zur Haltungserlaubnis das besondere private oder öffentliche Interesse nach § 4 Abs. 2 LHundG NRW hinzu?",
  "answers": {
    "A": "Rottweiler.",
    "B": "Bullterrier.",
    "C": "American Staffordshire Terrier."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2114,
  "uid": "koeln-c9",
  "source": "Köln",
  "sourceId": "C9",
  "images": [],
  "options": [
    "A",
    "B",
    "C"
  ],
  "type": "multi",
  "correct": [
    "C"
  ],
  "reworded": true,
  "prompt": "Bei welchen Hunden lässt das LHundG NRW die Befreiung von der Leinen- oder Maulkorbpflicht nach § 5 Abs. 3 grundsätzlich nicht zu?",
  "answers": {
    "A": "Pitbull Terrier aufgrund der Rassezugehörigkeit.",
    "B": "American Staffordshire Terrier aufgrund der Rassezugehörigkeit.",
    "C": "Hunde, deren Gefährlichkeit nach § 3 Abs. 3 im Einzelfall festgestellt wurde."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 2115,
  "uid": "koeln-c10",
  "source": "Köln",
  "sourceId": "C10",
  "images": [],
  "options": [
    "A",
    "B",
    "C",
    "D",
    "E"
  ],
  "type": "multi",
  "correct": [
    "A",
    "C",
    "D",
    "E"
  ],
  "reworded": true,
  "prompt": "Welche dieser Hunde fallen in NRW wegen Rasse oder Körpermaßen unter eine Chip-Pflicht? Es liegt keine Gefährlichkeitsfeststellung im Einzelfall vor.",
  "answers": {
    "A": "Ein ausgewachsener Riesenschnauzer mit mindestens 40 cm Widerristhöhe.",
    "B": "Ein erwachsener West Highland White Terrier unter 40 cm und unter 20 kg.",
    "C": "Ein Staffordshire-Terrier einer in § 3 Abs. 2 genannten Rasse.",
    "D": "Ein ausgewachsener Deutscher Schäferhund mit einem Gewicht von mindestens 20 kg.",
    "E": "Ein ausgewachsener Golden Retriever, der die Grenze von 40 cm Widerristhöhe erreicht."
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
}, {
  "id": 3001,
  "uid": "kammer-1",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "1",
  "sourcePage": 3,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Welche Handlungen können zu einer Jagdsequenz beim Hund gehören?",
  "answers": {
    "A": "Ein mögliches Beutetier aufspüren.",
    "B": "Hinter der flüchtenden Beute herlaufen.",
    "C": "Die ergriffene Beute hin und her schütteln.",
    "D": "Sich vorsichtig nähern oder erstarrt in Richtung der Beute stehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3002,
  "uid": "kammer-2",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "2",
  "sourcePage": 5,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Worin können sich Hunde je nach Rasse unterscheiden?",
  "answers": {
    "A": "Alle Hunde bringen dieselben Eigenschaften mit.",
    "B": "Rassen können sich in ihrer Veranlagung unterscheiden, etwa darin, wie stark Jagdverhalten ausgeprägt ist oder wie viel Aktivität der Hund sucht.",
    "C": "Die Rasse beeinflusst ausschließlich das Aussehen.",
    "D": "Rassetypische Veranlagungen gibt es nicht. Allein an der Körpergröße lässt sich erkennen, ob ein Hund etwa gut mit Kindern umgehen kann oder leicht zu erziehen ist."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3003,
  "uid": "kammer-3",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "3",
  "sourcePage": 8,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Ein Kind oder ein Welpe bedrängt einen erwachsenen Hund. Welche Reaktionen können zum arttypischen Abwehrverhalten gehören?",
  "answers": {
    "A": "Der Hund warnt mit einem tiefen Knurren.",
    "B": "Er zieht die Lefzen hoch.",
    "C": "Er duldet das Bedrängen, weil Junge und Kinder grundsätzlich alles dürfen.",
    "D": "Bleibt die Warnung wirkungslos oder wird sie sanktioniert oder bestärkt, kann es bis zum Schnappen oder Beißen kommen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3004,
  "uid": "kammer-4",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "4",
  "sourcePage": 26,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Welche Zeitspanne umfasst das Welpenalter in der frühen Entwicklung?",
  "answers": {
    "A": "Das gesamte erste Lebensjahr.",
    "B": "Die Zeit von der Geburt bis etwa zur zwölften bis sechzehnten Lebenswoche, wenn sich die frühe Sozialisierungsphase ihrem Ende nähert.",
    "C": "Den ganzen Zeitraum bis zur Geschlechtsreife.",
    "D": "Ausschließlich die Wochen, in denen das Muttertier noch säugt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3005,
  "uid": "kammer-5",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "5",
  "sourcePage": 17,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche Folgen sprechen gegen den Einsatz von Strom, aversiven Tönen oder anderen Schmerz- und Schreckreizen im Training?",
  "answers": {
    "A": "Der Hund lernt mit solchen Reizen leichter und dauerhaft zuverlässig.",
    "B": "Der Reiz erklärt dem Hund, dass er sich künftig nach seinem Menschen richten muss.",
    "C": "Der Hund kann den Reiz mit etwas Unbeteiligtem verbinden und daraufhin Angst entwickeln.",
    "D": "Die Reize verursachen Stress. Wie stark er ausfällt, hängt auch von der Art des Reizes und vom Hund ab."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3006,
  "uid": "kammer-6",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "6",
  "sourcePage": 1,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Welche Beschreibung passt am besten zur Körpersprache in der Zeichnung?",
  "answers": {
    "A": "Der Hund wirkt unbeteiligt oder beobachtet aufmerksam.",
    "B": "Die Haltung lässt vor allem Angst erkennen.",
    "C": "Der Hund zeigt eine selbstsichere Drohung.",
    "D": "Die Körperhaltung signalisiert Unterordnung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q006.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3007,
  "uid": "kammer-7",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "7",
  "sourcePage": 29,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Welche Merkmale sind bei der Wahl eines Beißschutzes und beim Einsatz einer Maulschlaufe wichtig?",
  "answers": {
    "A": "Der Korb lässt Abstand zu den Augen und verursacht keine Druckstellen. Den Hund gewöhnt man in kurzen, positiven Schritten daran.",
    "B": "Ein für den Alltag vorgesehener Korb muss genug Raum zum Hecheln mit geöffnetem Fang und zum Trinken bieten.",
    "C": "Eine eng sitzende Maulschlaufe kommt allein für eine kurze tierärztliche Maßnahme unter fachlicher Aufsicht infrage.",
    "D": "Besteht Beißgefahr, muss die Vorrichtung widerstandsfähig und so befestigt sein, dass der Hund sie nicht abstreifen kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3008,
  "uid": "kammer-8",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "8",
  "sourcePage": 23,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Welche Wirkung kann es haben, wenn die Halter während eines Kampfes zweier Hunde laut dazwischenschreien?",
  "answers": {
    "A": "Die Hunde erschrecken so sehr, dass sie sofort voneinander ablassen.",
    "B": "Die gereizte Stimmung kann die Anspannung erhöhen und den Kampf verlängern.",
    "C": "Für das weitere Verhalten der Hunde macht das Rufen keinen Unterschied.",
    "D": "Die Hunde erkennen am Rufen, dass sie aufhören sollen, und trennen sich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3009,
  "uid": "kammer-9",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "9",
  "sourcePage": 17,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche Folgen können Zugimpulse an der Leine haben, wenn sie als Korrektur eingesetzt werden?",
  "answers": {
    "A": "Ohne solche Impulse lässt sich lockeres Gehen an der Leine nicht vermitteln.",
    "B": "Auch ein einzelner Ruck kann wehtun. Diese Korrektur gilt als mit dem Tierschutz unvereinbar.",
    "C": "Bei auffälligem Verhalten sind Leinenrucke oft die einzige Möglichkeit für einen Trainingseinstieg.",
    "D": "Wiederholte Ruckbelastung kann Strukturen am Hals verletzen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3010,
  "uid": "kammer-10",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "10",
  "sourcePage": 29,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Warum kann ein Maulkorb auch bei einem ängstlichen Hund infrage kommen?",
  "answers": {
    "A": "Sobald ein Hund ängstlich ist, scheidet ein Maulkorb aus.",
    "B": "Mit kleinschrittigem Training kann der Hund lernen, den Korb entspannt zu tragen.",
    "C": "Ein Hund, der vor allem Angst zeigt, stellt grundsätzlich kein Beißrisiko dar.",
    "D": "Unter Druck ist ein Abwehrbiss möglich. Zudem kann etwa im Nahverkehr eine allgemeine Maulkorbpflicht gelten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3011,
  "uid": "kammer-11",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "11",
  "sourcePage": 23,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Wie ist der Ausdruck „Welpenschutz“ bei Hundekontakten einzuordnen?",
  "answers": {
    "A": "Eine Mutterhündin lässt ihren Nachwuchs grundsätzlich nie allein zurück.",
    "B": "Erwachsene Hunde beißen grundsätzlich keine Welpen. Schnappt einer doch nach einem Welpen, ist sein Verhalten gestört.",
    "C": "Junge Hunde haben bis zum ersten Geburtstag Narrenfreiheit. Erst danach sollte die Erziehung beginnen.",
    "D": "Ein allgemeiner Schutz aufgrund des Alters existiert nicht. Unterwürfige oder beschwichtigende Signale können Konflikte entschärfen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3012,
  "uid": "kammer-12",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "12",
  "sourcePage": 5,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Welche Aussagen beschreiben grundlegende Veranlagungen von Hunden?",
  "answers": {
    "A": "Als jagende Raubtiere können Hunde Jagdverhalten zeigen.",
    "B": "Hunde können außerhalb eines menschlichen Haushalts grundsätzlich nicht überleben, da sie sich niemals selbst Nahrung beschaffen könnten.",
    "C": "Hunde sind sozial und zum Leben in einer Gruppe veranlagt.",
    "D": "Hunde verbringen die meiste Zeit damit, nach Kadavern zu suchen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3013,
  "uid": "kammer-13",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "13",
  "sourcePage": 23,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Was kann dazu beitragen, dass ein angeleinter Hund bei einer Begegnung aggressiv reagiert?",
  "answers": {
    "A": "Fehlt die frühe Erfahrung mit ruhigen Begegnungen an der Leine, kann der Kontakt den Hund verunsichern.",
    "B": "Die Leine begrenzt den Bewegungsraum. Weil der Hund schlechter Abstand schaffen kann, fühlt er sich möglicherweise schneller bedroht.",
    "C": "Der verhinderte Kontakt kann Frust auslösen, der sich in aggressivem Verhalten äußert.",
    "D": "Korrekturen und der Einsatz von Schreck- oder Strafreizen können Aggression bei Leinenbegegnungen begünstigen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3014,
  "uid": "kammer-14",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "14",
  "sourcePage": 26,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Woran lässt sich erkennen, dass eine Welpengruppe das Lernen aller Tiere im Blick behält?",
  "answers": {
    "A": "Gesunde Welpen mit passendem Entwicklungsstand können in einer überschaubaren Gruppe unabhängig von ihrer Rasse mitmachen.",
    "B": "Bei aufdringlichem Verhalten sorgt ein gezielter Schreckreiz dafür, dass der Welpe den Umgang mit Artgenossen lernt.",
    "C": "Zurückhaltende Welpen dürfen Schutz bei ihrer Bezugsperson suchen. Bei Bedarf wird der Kontakt einzeln mit einem passenden Spielpartner aufgebaut.",
    "D": "Neue Umweltreize werden so dosiert, dass auch das empfindlichste Tier der Gruppe damit zurechtkommt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3015,
  "uid": "kammer-15",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "15",
  "sourcePage": 29,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Welche Ausrüstung eignet sich, um einen Hund beim Training zu führen?",
  "answers": {
    "A": "Eine Leine mit gut passendem Brustgeschirr oder breitem Halsband ohne Würgewirkung, bei Bedarf ergänzt durch ein Kopfhalfter.",
    "B": "Ein Band, das auf ein Signal der Fernbedienung Flüssigkeit versprüht.",
    "C": "Ein Sender für unangenehme Ultraschallsignale, der bei unerwünschtem Verhalten ausgelöst wird.",
    "D": "Ein Geschirr, das sich über Zugbänder in den Achseln zusammenzieht."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3016,
  "uid": "kammer-16",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "16",
  "sourcePage": 1,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Wie lässt sich die Haltung des abgebildeten Hundes am treffendsten einordnen?",
  "answers": {
    "A": "Er verhält sich neutral oder aufmerksam.",
    "B": "Er zeigt eine Drohung, wirkt dabei aber unsicher.",
    "C": "Sein Auftreten wirkt friedlich.",
    "D": "Er signalisiert Unterordnung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q016-1.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3017,
  "uid": "kammer-17",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "17",
  "sourcePage": 20,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Was solltest du klären, bevor du dauerhaft einen Hund aufnimmst?",
  "answers": {
    "A": "Darfst du in deiner Situation einen Hund halten?",
    "B": "Reichen deine Zeit und dein Geld voraussichtlich aus, um den Hund zwölf bis fünfzehn Jahre zu versorgen?",
    "C": "Haben die Elterntiere möglichst viele Ausstellungspreise erhalten?",
    "D": "Passt die Veranlagung des in Betracht kommenden Hundes zu deinem Alltag?"
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3018,
  "uid": "kammer-18",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "18",
  "sourcePage": 11,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Ein Hund duckt sich und knurrt, als du dich zum Streicheln über ihn beugst. Du gehst in die Hocke und hältst ihm die Hand zum Schnuppern hin. Warum könnte er daraufhin schnappen?",
  "answers": {
    "A": "Das beweist, dass der Hund früher geschlagen wurde.",
    "B": "Er kann sowohl das Überbeugen als auch die ausgestreckte Hand als Bedrohung aufgefasst haben.",
    "C": "Seine Reaktion beweist eine grundsätzliche Verhaltensstörung.",
    "D": "Durch das Kleinmachen wirkst du schwächer. Hunde greifen schwächere Gegner normalerweise an."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3019,
  "uid": "kammer-19",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "19",
  "sourcePage": 26,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Wie lässt sich die frühe Lernphase eines Welpen sinnvoll nutzen?",
  "answers": {
    "A": "Gestalte Begegnungen mit Erwachsenen und Kindern und die später wichtigen Umwelteindrücke so, dass der Welpe sie positiv erlebt.",
    "B": "Schirme den Welpen möglichst ab, weil er Eindrücke noch kaum aufnehmen kann.",
    "C": "Biete früh verschiedene Erfahrungen in einer Intensität an, die der einzelne Welpe bewältigen kann.",
    "D": "Für einen Welpen gelten beim Kennenlernen neuer Eindrücke dieselben Maßstäbe wie für einen erwachsenen Hund."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3020,
  "uid": "kammer-20",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "20",
  "sourcePage": 29,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Bei welchen Erziehungsmitteln ist die Gefahr von Schmerzen oder erheblicher Belastung zu berücksichtigen?",
  "answers": {
    "A": "Bei Halsbändern mit nach innen gerichteten Stacheln und Halsbändern, die sich ohne Begrenzung zuziehen.",
    "B": "Bei schmaler Leinenbefestigung, die unter Zug in den Hals einschneiden kann.",
    "C": "Bei Geräten, die zur Verhaltenskorrektur Stromreize, aversive Töne oder erschreckende Sprüh- oder Luftstöße auslösen.",
    "D": "Bei einem Markersignal, das nach einem erwünschten Verhalten eine Belohnung ankündigt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3021,
  "uid": "kammer-21",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "21",
  "sourcePage": 32,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Welche Veränderungen passen zur geschlechtlichen Reifung eines jungen Hundes?",
  "answers": {
    "A": "Mit der Fortpflanzungsreife können sich das Interesse an Paarungspartnern und das Verhalten bei Begegnungen mit Artgenossen verändern.",
    "B": "Bei manchen Hunden beginnt die Pubertät bereits in der zweiten Hälfte des ersten Lebensjahres.",
    "C": "Reize in der Umgebung können zeitweise mehr Aufmerksamkeit beanspruchen als vertraute Übungen.",
    "D": "Körperliches Maßregeln ist in dieser Phase erforderlich, um die Rangordnung festzulegen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3022,
  "uid": "kammer-22",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "22",
  "sourcePage": 20,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Was gehört zu einer verantwortungsvollen Entscheidung für einen Hund?",
  "answers": {
    "A": "Achte darauf, ob seine Veranlagung zu dir passt. Das Aussehen sollte den Ausschlag nicht geben.",
    "B": "Überlege, ob du auch bei Schwierigkeiten Zeit, Geduld und Kraft für den Hund hast.",
    "C": "Kläre, ob für die Rasse eine Haltungserlaubnis erforderlich ist und welche Voraussetzungen dann gelten.",
    "D": "Prüfe, ob bei einer besonders kurznasigen Rasse zuchtbedingte Probleme an Atmung, Augen, Beinen oder Wirbelsäule gegen deine Wahl sprechen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3023,
  "uid": "kammer-23",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "23",
  "sourcePage": 38,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Bei Schwierigkeiten mit einem Hund ist Unterstützung gefragt. Welche Qualifikation passt zu diesem Anliegen?",
  "answers": {
    "A": "Die Person hat den Hund gezüchtet oder hält selbst einen Hund derselben Rasse.",
    "B": "Die tierärztliche Fachperson hat sich auf Verhaltensmedizin spezialisiert.",
    "C": "Die Person führt ihren eigenen Hund sicher und hat dadurch genug Erfahrung.",
    "D": "Die Trainingsfachperson kann ihre Ausbildung im Umgang mit Problemverhalten belegen, hat Praxiserfahrung und arbeitet mit positiver Verstärkung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3024,
  "uid": "kammer-24",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "24",
  "sourcePage": 32,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Welchen Einfluss haben frühe, gut verträgliche Sinnes- und Umwelterfahrungen auf die Entwicklung eines Welpen?",
  "answers": {
    "A": "Bei stressarm verarbeiteten Erfahrungen können sich im Gehirn zusätzliche neuronale Verbindungen ausbilden.",
    "B": "Gut dosierte Vielfalt kann helfen, später mit Neuem gelassener umzugehen.",
    "C": "Sinneseindrücke können in den ersten Lebenswochen grundsätzlich nicht verarbeitet werden.",
    "D": "Das Gehirn entwickelt sich unabhängig davon, welche Reize den Welpen erreichen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3025,
  "uid": "kammer-25",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "25",
  "sourcePage": 23,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Worauf solltest du achten, bevor dein Hund draußen mit einem anderen Hund spielt?",
  "answers": {
    "A": "In einer Auslaufzone kannst du Kontakt immer zulassen. Fehlendes Interesse regeln die Tiere selbst.",
    "B": "Sprich den Kontakt mit der anderen Person ab und prüfe, ob beide Hunde frei laufen können.",
    "C": "Vermeide ausgelassenes Spiel an der Straße, an der Leine oder wenn es andere stören oder gefährden könnte.",
    "D": "Freilauf ist am sichersten. Kann ein Hund nicht abgeleint werden, wäge die Möglichkeit eines ruhigen Spiels gegen das Risiko verwickelter Leinen ab."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3026,
  "uid": "kammer-26",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "26",
  "sourcePage": 1,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Welche Aussage beschreibt die Körpersprache dieser Figur?",
  "answers": {
    "A": "Der Hund steht neutral oder aufmerksam da.",
    "B": "Der Hund wirkt gelassen.",
    "C": "Der Hund zeigt aggressives Verhalten.",
    "D": "Der Hund nimmt eine unterwürfige Haltung ein."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q026.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3027,
  "uid": "kammer-27",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "27",
  "sourcePage": 20,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welche Gründe können dafür sprechen, vorerst keinen Hund anzuschaffen?",
  "answers": {
    "A": "Durch die Arbeit wäre der Hund jeden Tag länger als sechs Stunden allein.",
    "B": "Eine absehbare Veränderung von Arbeit oder Lebensumständen lässt offen, ob du den Hund weiter halten kannst.",
    "C": "Dir steht kein eigener Garten zur Verfügung.",
    "D": "Du reagierst stark allergisch auf Hundehaare."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3028,
  "uid": "kammer-28",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "28",
  "sourcePage": 8,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Wo können Missverständnisse und Konflikte entstehen, wenn Kinder mit einem Hund zusammen sind?",
  "answers": {
    "A": "Ein für das Kind lustiges Spiel kann dem Hund zu viel werden.",
    "B": "Ein Kind reagiert unter Umständen anders, als der Hund es erwartet, weil es dessen Signale falsch liest.",
    "C": "Der gemeinsame Spieltrieb sorgt dafür, dass beide immer problemlos miteinander umgehen.",
    "D": "Die Reaktionen von Kind und Hund lassen sich nicht immer sicher voraussagen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3029,
  "uid": "kammer-29",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "29",
  "sourcePage": 26,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Welche frühen Erfahrungen erleichtern es einem Welpen, später mit Menschen und Verkehr zurechtzukommen?",
  "answers": {
    "A": "Er lernt Menschen in verschiedenen Lebensaltern in angenehmen Begegnungen kennen.",
    "B": "Er wird entsprechend seiner Belastbarkeit an Straßenverkehr und öffentliche Verkehrsmittel herangeführt.",
    "C": "Um ihn vor Überlastung zu schützen, sollte er fast alle Erfahrungen zu Hause sammeln.",
    "D": "Um Trennung zu lernen, sollte er regelmäßig in einem Zwinger untergebracht werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3030,
  "uid": "kammer-30",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "30",
  "sourcePage": 41,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Was gilt beim Freilauf eines Hundes im Wald in Nordrhein-Westfalen?",
  "answers": {
    "A": "Abseits der Wege muss der Hund nach dem Landesforstgesetz grundsätzlich an die Leine. Auf Wegen können weitere Vorschriften gelten, etwa in einem Schutzgebiet.",
    "B": "Wenige Minuten ohne Leine abseits des Weges sind grundsätzlich erlaubt.",
    "C": "Wo Freilauf erlaubt ist, sollte der Hund sicher abrufbar bleiben. Schon aufgescheuchtes Wild kann durch Stress oder Flucht gefährdet werden.",
    "D": "Beim Betreten des Waldes sind Tiere, Pflanzen und Bewirtschaftung zu schonen. Andere Waldbesucher sollen sich weiterhin angemessen erholen können."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3031,
  "uid": "kammer-31",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "31",
  "sourcePage": 3,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Welche Beobachtungen sprechen dafür, dass ein Hund gegenüber einem Artgenossen imponiert?",
  "answers": {
    "A": "Sein Blick ist starr und geht am Artgenossen vorbei.",
    "B": "Er richtet sich mit erhobenem Kopf und hoch getragener Rute auf und geht steif. Die Ohren stehen aufrecht.",
    "C": "Er bellt mit nach hinten gelegten Ohren.",
    "D": "Er hält die Rute steil nach oben. Bei Erregung sind schnelle, kurze Wedelbewegungen möglich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3032,
  "uid": "kammer-32",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "32",
  "sourcePage": 44,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Welche Bedürfnisse gehören zur täglichen Versorgung eines Hundes?",
  "answers": {
    "A": "Plane genügend körperliche und geistige Beschäftigung ein. Ihr Umfang richtet sich nach Alter und Gesundheit.",
    "B": "Ermögliche ausreichend Kontakt zu Menschen und anderen Hunden. Art und Dauer richten sich nach dem einzelnen Tier.",
    "C": "Sorge für eine ausreichende Futtermenge und jederzeit frisches Trinkwasser.",
    "D": "Bringe den Hund überwiegend in einem Zwinger mit isoliertem Boden unter."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3033,
  "uid": "kammer-33",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "33",
  "sourcePage": 8,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Was gilt für die Aufsicht, wenn Kinder mit einem Hund spielen?",
  "answers": {
    "A": "Bei einem Familienhund kann man das Kind allein mitspielen lassen, denn gegenüber Familienmitgliedern besteht kein Bissrisiko.",
    "B": "Kennt und mag der Hund die Kinder, können sie allein mit ihm spielen.",
    "C": "Eine aufmerksame Aufsichtsperson sollte dabeibleiben, weil eine Begegnung jederzeit kippen kann.",
    "D": "Bei einem kleinen Hund kann die Aufsicht entfallen, weil er keine Verletzungen verursachen kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3034,
  "uid": "kammer-34",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "34",
  "sourcePage": 27,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Wovon hängt es ab, ob eine Aufzucht im Garten dem Welpen genügend Erfahrungen bietet?",
  "answers": {
    "A": "Die naturnahe Umgebung reicht aus, um die Welpen widerstandsfähig zu machen.",
    "B": "Wenn die Welpen nur im Garten sind, fehlen ihnen ausreichende Erfahrungen mit Menschen und dem Leben im Haushalt.",
    "C": "Entscheidend ist, ob der Welpe trotz Aufzucht im Garten angenehme Kontakte zu Menschen und Hunden hat und Alltagsreize in verträglicher Form kennenlernt.",
    "D": "Wegen möglicher Krankheitserreger sollten Welpen vor der zwölften Woche überhaupt nicht ins Freie."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3035,
  "uid": "kammer-35",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "35",
  "sourcePage": 41,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Was spricht dafür, einen Hund per Transponder zu kennzeichnen?",
  "answers": {
    "A": "Die Chipnummer identifiziert den Hund und kann über eine Registrierung zum Halter führen. Für große Hunde gilt in NRW eine Kennzeichnungspflicht ab 40 cm Widerristhöhe oder 20 kg Gewicht.",
    "B": "Ein ISO-konformer Chip lässt sich mit einem kompatiblen Lesegerät auch außerhalb Deutschlands auslesen.",
    "C": "Das Einsetzen unter die Haut erfolgt bei einem üblichen Eingriff in der Regel ohne Vollnarkose.",
    "D": "Der Einsatz ist wegen einer grundsätzlichen gesundheitlichen Belastung durch Transponder nicht sinnvoll."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3036,
  "uid": "kammer-36",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "36",
  "sourcePage": 30,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Jemand bewirft seinen Hund zur Korrektur mit einem Schlüsselbund oder einer Kette. Welche unerwünschten Folgen sind möglich?",
  "answers": {
    "A": "Der Hund kann später auch alltägliches Schlüsselklappern mit dem Schreck verbinden.",
    "B": "Das Verhalten lässt sich auf diese Weise ohne Risiko unterbrechen.",
    "C": "Erschrecken oder Schmerzen können so viel Stress auslösen, dass das Lernen erschwert wird und der Hund unsicherer wird.",
    "D": "Der Hund kann auf den falschen Auslöser reagieren. Dadurch können neue Verhaltensprobleme entstehen oder vorhandene zunehmen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3037,
  "uid": "kammer-37",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "37",
  "sourcePage": 44,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Was sollte bei einer artgerechten Hundehaltung gewährleistet sein?",
  "answers": {
    "A": "Der Hund hat jeden Tag häufig Gelegenheit zum Kontakt mit Menschen oder Artgenossen.",
    "B": "Er hat ausreichend Raum, um sich zu bewegen.",
    "C": "Für einen gesunden Hund können drei Spaziergänge mit insgesamt etwa zwei Stunden Auslauf als Orientierung dienen. Entscheidend ist sein individueller Bedarf.",
    "D": "Für den Krankheitsfall ist medizinische Versorgung möglich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3038,
  "uid": "kammer-38",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "38",
  "sourcePage": 8,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Welches Verhalten von Kindern kann ein Hund bei einer Begegnung als unangenehm oder bedrohlich empfinden?",
  "answers": {
    "A": "Das Kind fixiert den Hund mit direktem Blick.",
    "B": "Das Kind schaut am Hund vorbei.",
    "C": "Das Kind hebt ruckartig beide Arme, läuft weg oder wird laut.",
    "D": "Die Hand des Kindes kommt beim Streicheln von oben auf den Kopf zu."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3039,
  "uid": "kammer-39",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "39",
  "sourcePage": 27,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Was hilft einem Welpen dabei, mit seinem Menschen zu lernen?",
  "answers": {
    "A": "Gezielte Übungen sollten erst beginnen, wenn der Hund mindestens sechs Monate alt ist.",
    "B": "Übe in kurzen Abschnitten, weil die Aufmerksamkeit schnell nachlässt.",
    "C": "Vermeide strafende Reize, die Furcht vor Menschen auslösen und Vertrauen kosten können.",
    "D": "Bestätige erwünschtes Verhalten von Anfang an. So erlebt der Hund die Zusammenarbeit als lohnend."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3040,
  "uid": "kammer-40",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "40",
  "sourcePage": 53,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Was spricht dafür, den Tollwutimpfschutz eines Hundes je nach Situation aktuell zu halten?",
  "answers": {
    "A": "Für jeden in Deutschland gehaltenen Hund besteht unabhängig von Haltung und Reisen eine allgemeine Impfpflicht.",
    "B": "Tollwut kann von erkrankten Tieren auf Menschen übertragen werden.",
    "C": "Weil terrestrische Tollwut in Deutschland getilgt ist, ist Tollwutschutz in jeder denkbaren Situation überflüssig.",
    "D": "Ein nachgewiesener wirksamer Schutz kann bei Verdacht auf Kontakt mit einem tollwutkranken Tier rechtlich einen Unterschied machen. Für viele Reisen, etwa grenzüberschreitend innerhalb der EU, ist er Voraussetzung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3041,
  "uid": "kammer-41",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "41",
  "sourcePage": 3,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Ein Hund legt seinen Kopf auf den Rücken eines Artgenossen. Was kann er mit dieser Geste ausdrücken?",
  "answers": {
    "A": "Als Zeichen der Unterordnung.",
    "B": "Als Einladung zum Spielen.",
    "C": "Als Hinweis auf Müdigkeit.",
    "D": "Als Geste des Imponierens."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3042,
  "uid": "kammer-42",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "42",
  "sourcePage": 44,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Welche Beispiele beschreiben eine Haltung, bei der Bedürfnisse des Hundes deutlich zu kurz kommen?",
  "answers": {
    "A": "Ein großer Hund lebt in einer kleinen Wohnung und ist täglich mehrere Stunden mit seinem Menschen draußen unterwegs.",
    "B": "Ein kranker Hund wird aus Kostengründen dem Tierarzt nicht vorgestellt.",
    "C": "Ein allein gehaltener Hund bleibt täglich mehr als acht Stunden ohne Gesellschaft in Wohnung oder Zwinger.",
    "D": "Ein gesunder Junghund kommt täglich nur dreimal je eine Viertelstunde an kurzer Leine hinaus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3043,
  "uid": "kammer-43",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "43",
  "sourcePage": 9,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Wie lässt sich das Spiel zwischen Kind und Hund absichern?",
  "answers": {
    "A": "Eine erwachsene Person bleibt aufmerksam dabei und kann es beenden, sobald es einem der beiden zu viel wird.",
    "B": "Zuerst sollte man mit Unterordnungsübungen nachweisen, dass der Hund das Kind als ranghöher ansieht.",
    "C": "Verteidigt der Hund Spielzeug gegenüber dem Kind, eignet sich gemeinsames Spiel damit nicht.",
    "D": "Auf wildes Gerangel und ungestümes Hinterherlaufen sollte man verzichten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3044,
  "uid": "kammer-44",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "44",
  "sourcePage": 27,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Welche Art von Übungen passt zu einem Welpen?",
  "answers": {
    "A": "Vermittle Regeln geduldig und bleib dabei berechenbar.",
    "B": "Sorge für angenehme Kontakte und dosiere neue Alltagsreize so, dass der Welpe sie bewältigen kann.",
    "C": "Setze schon früh etwas Druck ein, damit sich falsche Gewohnheiten gar nicht erst bilden.",
    "D": "Lass Übungen als Spiel beginnen, in dem der Welpe ohne Druck lernen kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3045,
  "uid": "kammer-45",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "45",
  "sourcePage": 20,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welche Fragen zu Wohnung und Nachbarschaft solltest du vor dem Einzug eines Hundes klären?",
  "answers": {
    "A": "Wie viel Bewegungsraum braucht der gewünschte Hund und wie wichtig sind ihm Aufenthalte im Freien?",
    "B": "Jeder Hund passt sich problemlos der Wohnung an. Deshalb spielt die Wohnsituation keine Rolle.",
    "C": "Hast du in der Mietwohnung geklärt, ob die Haltung erlaubt ist?",
    "D": "Wie bellfreudig ist der Hund voraussichtlich und könnte das die Nachbarschaft stören?"
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3046,
  "uid": "kammer-46",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "46",
  "sourcePage": 1,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Welche Beschreibung erfasst die Signale des dargestellten Hundes am besten?",
  "answers": {
    "A": "Der Hund bleibt neutral oder schaut aufmerksam.",
    "B": "Er zeigt deutliche Erschöpfung.",
    "C": "Er droht aus Unsicherheit.",
    "D": "Er zeigt Unterordnung und setzt gleichzeitig zu einer beschwichtigenden Spielaufforderung an."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q046.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3047,
  "uid": "kammer-47",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "47",
  "sourcePage": 21,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welchen Vorteil kann es haben, zwei oder mehr Hunde zusammen zu halten?",
  "answers": {
    "A": "Beim mehrstündigen täglichen Alleinbleiben haben die Hunde einen Artgenossen als Sozialpartner.",
    "B": "Durch ständiges gemeinsames Spielen können sie nicht übergewichtig werden.",
    "C": "Verstehen sie sich gut, kann der Kontakt zu Artgenossen ihr Leben bereichern.",
    "D": "Der zweite Hund lernt doppelt so schnell, weil er sich alles Wichtige vom ersten abschaut."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3048,
  "uid": "kammer-48",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "48",
  "sourcePage": 9,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Warum sind Begegnungen mit dem Gesicht direkt vor dem Fang eines Hundes für Kinder riskant?",
  "answers": {
    "A": "Bei einem kleinen Kind können Gesicht und Fang des Hundes auf gleicher Höhe sein.",
    "B": "Eine Umarmung oder ein Kuss kann dem Hund zu eng werden. Ein erschrockener Hund kann dann schnappen.",
    "C": "Verletzungen am Gesicht entstehen dabei fast immer durch Hinfallen und nur selten durch einen Biss.",
    "D": "Wenn ein Hund in dieser Nähe nervös über seine Lefzen leckt, kann das ein Zeichen von Unbehagen sein. Hält das Bedrängen an, kann er sich auch mit Schnappen wehren."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3049,
  "uid": "kammer-49",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "49",
  "sourcePage": 21,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welche Vorbereitungen sind sinnvoll, bevor ein Welpe einzieht?",
  "answers": {
    "A": "Plane anfangs viel Betreuungszeit ein. Es kann Monate dauern, bis der Hund schrittweise mehrere Stunden allein bleiben kann.",
    "B": "Informiere dich gründlich über den Züchter und über charakterliche und erbliche Anlagen der Hunde.",
    "C": "Sorge zwingend für einen Garten, weil ein Welpe sonst kaum stubenrein werden kann.",
    "D": "Prüfe, ob dir die Haltung auch auf längere Sicht in deinem Alltag möglich ist."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3050,
  "uid": "kammer-50",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "50",
  "sourcePage": 41,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Darf ein Hund im öffentlichen Straßenverkehr vom Pkw aus mitgeführt werden, indem er daneben herläuft?",
  "answers": {
    "A": "Bei Zeitdruck ist das ausnahmsweise zulässig.",
    "B": "Das Führen vom Kraftfahrzeug aus ist nach der Straßenverkehrs-Ordnung untersagt.",
    "C": "Nach einer Gewöhnungsphase ist es vom Auto aus erlaubt.",
    "D": "Vom Pkw aus darf man Hunde führen, wenn man dafür einen öffentlichen Feldweg nutzt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3051,
  "uid": "kammer-51",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "51",
  "sourcePage": 3,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Ein Hund spannt den Körper an und hält den Blick starr auf einen Menschen oder einen Artgenossen gerichtet. Welches Signal ergibt sich aus der Kombination?",
  "answers": {
    "A": "Er bekundet damit Zuneigung.",
    "B": "Er zeigt lediglich unverfängliches Imponieren.",
    "C": "Er droht auf offensive Weise.",
    "D": "Er nimmt freundlich sozialen Kontakt auf."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3052,
  "uid": "kammer-52",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "52",
  "sourcePage": 21,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welcher zusätzliche Aufwand kann bei der Haltung mehrerer Hunde entstehen?",
  "answers": {
    "A": "Wenn gemeinsames Spazierengehen nicht klappt, können getrennte Runden nötig werden.",
    "B": "Die Erziehung kann mehr Arbeit machen, weil du mit jedem Hund üben musst.",
    "C": "Futter, Behandlungen, Steuern, Versicherung und Ausstattung bringen Kosten für weitere Tiere mit sich.",
    "D": "Die Hunde lernen voneinander ausschließlich erwünschtes Verhalten. Dadurch wird die Erziehung sehr einfach."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3053,
  "uid": "kammer-53",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "53",
  "sourcePage": 56,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Ein unbekannter Hund rennt auf dich und dein Kind zu. Wie kannst du dein Kind schützen und dabei ruhig bleiben?",
  "answers": {
    "A": "Ich hebe das Kind unvermittelt hoch, bevor der Hund es erreicht.",
    "B": "Ich fixiere den Hund mit den Augen und treibe ihn fort.",
    "C": "Ich bleibe ruhig, halte mich zwischen Kind und Hund und nehme das Kind bei Bedarf langsam hoch.",
    "D": "Ich mache mich mit erhobenen Armen groß und werde laut."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3054,
  "uid": "kammer-54",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "54",
  "sourcePage": 21,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Welche Beobachtungen sollten dich bei der Herkunft eines angebotenen Welpen vorsichtig machen?",
  "answers": {
    "A": "Die Mutter bellt alle Ankommenden an oder die Welpen bellen, verstecken sich oder weichen Besuchern aus.",
    "B": "Für die Welpen gibt es keinen Abstammungsnachweis.",
    "C": "Du bekommst nur die Welpen zu sehen und kannst die Mutterhündin nicht mit ihnen erleben.",
    "D": "Die Welpen kommen auf alle Besucher zugelaufen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3055,
  "uid": "kammer-55",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "55",
  "sourcePage": 44,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Wie kannst du einen Hund bei der Fahrt im Pkw sicher transportieren?",
  "answers": {
    "A": "Der Beifahrersitz ist ohne weitere Voraussetzungen der passende Platz.",
    "B": "Der Hund darf ausschließlich im Kofferraum mitfahren.",
    "C": "Der Hund ist so zu sichern, dass er bei Fahrmanövern nicht unkontrolliert im Auto bewegt wird.",
    "D": "Eine geeignete Transportbox kann verwendet werden, wenn sie im Fahrzeug wirksam befestigt ist, beispielsweise auf der Rückbank oder im Gepäckraum."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3056,
  "uid": "kammer-56",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "56",
  "sourcePage": 1,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Wie ist das Gesamtbild des Hundes in dieser Zeichnung zu lesen?",
  "answers": {
    "A": "Der Hund wirkt verängstigt und zeigt Unterordnung.",
    "B": "Die Haltung wirkt unbeteiligt oder aufmerksam.",
    "C": "Der Hund ist erregt und droht aus Unsicherheit.",
    "D": "Der Hund droht selbstsicher."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q056.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3057,
  "uid": "kammer-57",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "57",
  "sourcePage": 22,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Wodurch zeichnet sich bei einem Welpenkauf eine verantwortungsvolle Zucht aus?",
  "answers": {
    "A": "Die Person verkauft mehrere Rassen, hält sie in sauberen Zwingern und schirmt sie von Besuchern ab.",
    "B": "Sie beantwortet Fragen offen und spricht auch über mögliche Nachteile der Rasse.",
    "C": "Sie sorgt für ständig verfügbare Welpen, damit jede Nachfrage sofort gedeckt ist.",
    "D": "Die Welpen wachsen mit Familienanschluss auf und lernen früh unterschiedliche Alltagssituationen kennen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3058,
  "uid": "kammer-58",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "58",
  "sourcePage": 9,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Ein Kind trifft auf einen unbekannten Hund. Welches Verhalten ist angemessen?",
  "answers": {
    "A": "Vorbeigehen, ohne den Hund zu fixieren oder anzusprechen.",
    "B": "Vor einer Annäherung die Bezugsperson des Hundes fragen.",
    "C": "Direkt hingehen und den Hund ohne Rückfrage berühren.",
    "D": "Sich leise von hinten nähern und kurz über den Rücken streichen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3059,
  "uid": "kammer-59",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "59",
  "sourcePage": 17,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Was ist mit einer körperlichen Blockade als Korrektur gemeint und wie kann sie sich auswirken?",
  "answers": {
    "A": "Gemeint ist häufig, dem Hund durch eine mehr oder weniger drohende Körperhaltung den Weg zu versperren.",
    "B": "Nimmt der Hund die Geste als Bedrohung wahr, kann er unsicher werden. Dauerhaft kann das Abwehrverhalten oder andere Probleme fördern.",
    "C": "In den Weg treten oder den Hund wegstoßen vermittelt ihm, wie er sich entspannen kann.",
    "D": "Aus der körperlichen Sperre versteht der Hund zuverlässig, welches Verhalten künftig erwünscht ist."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3060,
  "uid": "kammer-60",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "60",
  "sourcePage": 41,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Welche Vorschriften können beim Halten eines Hundes eine Rolle spielen?",
  "answers": {
    "A": "Unter anderem Vorschriften zu Schadensersatz, Straftaten, Bußgeldern und Tierschutz.",
    "B": "Regeln des Bundeslands und der Gemeinde für die Hundehaltung.",
    "C": "Die bundesweit geltende Verordnung über die Haltung von Hunden.",
    "D": "Keine, denn Unkenntnis einer Vorschrift genügt als Rechtfertigung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3061,
  "uid": "kammer-61",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "61",
  "sourcePage": 3,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Ein Hund bleibt flach liegen und fixiert einen näher kommenden Artgenossen. Welche Reaktionen können daraus folgen?",
  "answers": {
    "A": "Er kann aus der Haltung heraus zu einem spielerischen oder ernst gemeinten Angriff ansetzen.",
    "B": "Er kann auch erst aufstehen, wenn der andere Hund da ist, und dann gewöhnlich Kontakt aufnehmen.",
    "C": "Die Haltung geht allein auf starke Bauchschmerzen zurück und hat mit dem kommenden Hund nichts zu tun.",
    "D": "Er duckt sich in dieser Situation aus Angst."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3062,
  "uid": "kammer-62",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "62",
  "sourcePage": 11,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Was hilft einem Hund, Vertrauen zu seiner Bezugsperson aufzubauen?",
  "answers": {
    "A": "Im Haus muss der Hund stets auf seinem Platz bleiben.",
    "B": "Beim Spaziergang muss der Hund immer hinter der Bezugsperson laufen.",
    "C": "Die Bezugsperson geht verlässlich mit ihm um und schüchtert ihn nicht ein.",
    "D": "Hund und Mensch machen miteinander positive Erfahrungen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3063,
  "uid": "kammer-63",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "63",
  "sourcePage": 27,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Wann endet die frühe Sozialisierungsphase eines Welpen ungefähr?",
  "answers": {
    "A": "Das Ende der achten Woche.",
    "B": "Ungefähr das Ende der zwölften bis sechzehnten Woche.",
    "C": "Den Eintritt der Geschlechtsreife.",
    "D": "Das Ende des ersten Lebensjahres."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3064,
  "uid": "kammer-64",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "64",
  "sourcePage": 45,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Was gilt nach der Tierschutz-Hundeverordnung für das Anbinden als Haltungsform?",
  "answers": {
    "A": "Dazu gibt es keine rechtlichen Anforderungen.",
    "B": "Es ist als Haltungsform zulässig, sobald der Hund sich bewegen und bequem hinlegen kann.",
    "C": "Als Haltungsform ist es immer zulässig, wenn die Leine mindestens drei Meter misst.",
    "D": "Die Haltung an einer Anbindung ist grundsätzlich untersagt. Für begleitete Tätigkeiten, für die der Hund ausgebildet ist, gibt es eine begrenzte Ausnahme unter Vorgaben zu Anbindung und Geschirr oder Halsband."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3065,
  "uid": "kammer-65",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "65",
  "sourcePage": 2,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Welche Einordnung passt am ehesten zu dem abgebildeten Hund?",
  "answers": {
    "A": "Er zeigt Angst und nimmt eine unterwürfige Haltung ein.",
    "B": "Er wirkt neutral bis interessiert und aufmerksam.",
    "C": "Er macht einen müden Eindruck.",
    "D": "Er ist aufgeregt und droht aus Unsicherheit."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q065.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3066,
  "uid": "kammer-66",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "66",
  "sourcePage": 45,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Welche Maßnahmen erleichtern das Zusammenleben mit einem Hund?",
  "answers": {
    "A": "Bestärke Verhalten, das du beim Hund fördern möchtest.",
    "B": "Bestehe darauf, dass der Hund beim Spazierengehen immer hinter dir läuft.",
    "C": "Biete Bewegung und Aufgaben an, die Art, Veranlagung und Alter des Hundes entsprechen.",
    "D": "Bestrafe jede Handlung, die dir beim Hund unerwünscht erscheint."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3067,
  "uid": "kammer-67",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "67",
  "sourcePage": 32,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Der Hund ist unsicher oder hat Schmerzen. Welche Alltagshandlungen können ihn zu einer Abwehrreaktion bringen?",
  "answers": {
    "A": "Zum Anleinen von oben über ihn greifen.",
    "B": "Den Hund mit der Hand aus dem Weg drücken.",
    "C": "Das Angebot zum Ballspiel unbeachtet lassen.",
    "D": "Ohne Vorwarnung nach seinem Körper fassen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3068,
  "uid": "kammer-68",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "68",
  "sourcePage": 28,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Welche Entwicklung setzt die Aufzucht in den ersten drei Lebensmonaten in Gang?",
  "answers": {
    "A": "Frühe Erfahrungen prägen mit, wie ein Hund später ähnliche Eindrücke einordnet.",
    "B": "Die Zeit hat keine besondere Bedeutung, weil alle wichtigen Erfahrungen genauso gut beliebig spät gesammelt werden können.",
    "C": "Bei rascher Hirnentwicklung können geeignete Aufzuchtbedingungen soziale Sicherheit und Gelassenheit gegenüber Umweltreizen fördern.",
    "D": "Die Bindung an die jeweilige Bezugsperson wird in dieser Zeit endgültig festgelegt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3069,
  "uid": "kammer-69",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "69",
  "sourcePage": 42,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Welche rechtlichen Aussagen zum Kürzen von Ohren und Rute treffen zu?",
  "answers": {
    "A": "Maßgeblich ist allein, ob der Rassestandard gekürzte Ohren oder eine kürzere Rute vorsieht.",
    "B": "Bei Welpen bis zur sechzehnten Woche ist das erlaubt, weil sie Eingriffe noch nicht als schmerzhaft empfinden.",
    "C": "Das Kürzen solcher Körperteile ist grundsätzlich untersagt.",
    "D": "Bei einem jagdlich zu führenden Hund kann im begründeten Einzelfall eine Ausnahme für die Rute bestehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3070,
  "uid": "kammer-70",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "70",
  "sourcePage": 14,
  "category": "Training",
  "type": "multi",
  "prompt": "Welche Veränderungen während einer Übung können auf Stress beim Hund hinweisen?",
  "answers": {
    "A": "Training macht Hunden grundsätzlich Freude und kann sie deshalb nie belasten.",
    "B": "Auf vertraute Signale antwortet der Hund kaum oder nur mit Mühe. Unter Stress kann ihm auch das Lernen schwerfallen.",
    "C": "Der Hund ist zunehmend unruhig und kann sich schlecht konzentrieren.",
    "D": "Auf bekannte Signale reagiert er spontan und mit sichtbarer Freude."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3071,
  "uid": "kammer-71",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "71",
  "sourcePage": 38,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Auf dem Untersuchungstisch knurrt der Hund vor Angst. Was hilft im Umgang mit dieser Reaktion?",
  "answers": {
    "A": "Selbst möglichst ruhig bleiben.",
    "B": "Sich zeigen lassen, wie man Untersuchungsschritte mit positiver Bestärkung vorbereitet.",
    "C": "Das Warnen korrigieren, damit der Hund es bei weiteren Untersuchungen unterlässt.",
    "D": "Den Hund mit einem Zuruf oder Geräusch so erschrecken, dass er verstummt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3072,
  "uid": "kammer-72",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "72",
  "sourcePage": 32,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Wieso bleibt die Leine beim Gehen bei manchen Hunden auf Zug?",
  "answers": {
    "A": "Der Hund will über die Wegwahl seine höhere Stellung klarstellen.",
    "B": "Der Hund hat lockeres Mitgehen noch nicht gelernt.",
    "C": "Das Tempo seines Menschen ist für ihn ungewohnt langsam oder Reize lenken seine Aufmerksamkeit vom Mitgehen ab.",
    "D": "Der Hund möchte sich einer für ihn belastenden Situation entziehen und zieht davon."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3073,
  "uid": "kammer-73",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "73",
  "sourcePage": 28,
  "category": "Aufzucht",
  "type": "multi",
  "prompt": "Wann kommt der Einstieg in eine geeignete Welpengruppe infrage?",
  "answers": {
    "A": "Nach der Eingewöhnung, sobald Gesundheit, Impfschutz und Gruppensituation passen. Persönliche Kontakte zu geeigneten erwachsenen und jungen Hunden unterstützen das soziale Lernen.",
    "B": "Erst nach Abschluss sämtlicher Welpenimpfungen darf überhaupt Kontakt zu Artgenossen stattfinden. Der Umgang mit anderen Hunden entwickelt sich ohnehin von selbst.",
    "C": "Auf Kontakt zu anderen Welpen sollte man generell verzichten, damit keine Gelenke belastet werden.",
    "D": "Ein täglich anwesender Artgenosse macht weitere passende Sozialkontakte für die Entwicklung grundsätzlich überflüssig."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3074,
  "uid": "kammer-74",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "74",
  "sourcePage": 42,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Wann kann eine Kastration eines Hundes nach deutschem Tierschutzrecht zulässig sein?",
  "answers": {
    "A": "Bei tierärztlicher Indikation, zur Verhinderung unkontrollierter Fortpflanzung oder unter den gesetzlichen Voraussetzungen zur weiteren Haltung.",
    "B": "Das Gesetz erlaubt bei einem Hund unter keinen Umständen eine Kastration.",
    "C": "Der Eingriff braucht im konkreten Fall eine zulässige Begründung. Nutzen und mögliche Belastungen für den Hund müssen sorgfältig abgewogen werden.",
    "D": "Erst ab dem ersten Geburtstag und ausschließlich bei Krankheit."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3075,
  "uid": "kammer-75",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "75",
  "sourcePage": 2,
  "category": "Ausdrucksverhalten Bilder",
  "type": "multi",
  "prompt": "Wie wird die abgebildete Rückenlage im Zusammenhang mit der übrigen Körperhaltung gedeutet?",
  "answers": {
    "A": "Als Ausdruck von Angst und Unterordnung.",
    "B": "Als Einladung zum Kraulen am Bauch.",
    "C": "Als Zeichen von Müdigkeit.",
    "D": "Als Ausdruck von Aggression."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": true,
  "images": [
    "assets/questions/q075.svg"
  ],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3076,
  "uid": "kammer-76",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "76",
  "sourcePage": 11,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Warum kann ein junger oder ängstlicher Hund beim Begrüßen urinieren?",
  "answers": {
    "A": "Meist fehlt ihm die Stubenreinheit.",
    "B": "Es kann sich um Unterwürfigkeitsharnen handeln. Bei einem Artgenossen kann das beschwichtigend wirken.",
    "C": "Der Hund provoziert absichtlich, um zu erfahren, was man ihm durchgehen lässt.",
    "D": "Normalerweise steckt eine körperlich bedingte Störung der Blasenkontrolle dahinter."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3077,
  "uid": "kammer-77",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "77",
  "sourcePage": 38,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Ein bislang friedlicher Hund reagiert plötzlich mit Aggression. Welcher Schritt hat Vorrang?",
  "answers": {
    "A": "Zeitnah in einer Tierarztpraxis abklären lassen, ob etwa Schmerzen oder eine Erkrankung die Veränderung erklären.",
    "B": "Sofort eine deutliche Strafe setzen, um eine Wiederholung zu verhindern.",
    "C": "Abwarten, weil Aggression an sich zum Repertoire eines Hundes gehört.",
    "D": "Nur den Kohlenhydratanteil der Ration erhöhen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3078,
  "uid": "kammer-78",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "78",
  "sourcePage": 11,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Was nehmen Hunde an gesprochenen Worten wahr?",
  "answers": {
    "A": "Menschliche Sprache als Sprachsystem wird von Hunden nicht verstanden.",
    "B": "Mit gesprochenen Erklärungen lässt sich gerade nach einem Fehler zuverlässig vermitteln, was falsch war.",
    "C": "Hunde können bekannte Wortklänge wiedererkennen und mit erlernten Bedeutungen verknüpfen.",
    "D": "Hunde verstehen menschliche Sätze weitgehend wie Menschen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3079,
  "uid": "kammer-79",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "79",
  "sourcePage": 42,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Welche Folgen kann es haben, wenn ein Hund bei einem Unfall ungesichert im Pkw ist?",
  "answers": {
    "A": "Der Hund kann aus dem Auto geschleudert werden und danach davonlaufen.",
    "B": "Wenn der Hund vor dem Aufprall auf dem Boden liegt, sind ernste Folgen grundsätzlich ausgeschlossen.",
    "C": "Beim Aufprall kann der Hund selbst schwer verletzt werden und Menschen im Fahrzeug treffen.",
    "D": "Eine fehlende Sicherung kann bei der Beurteilung einer Mitverantwortung des Fahrers eine Rolle spielen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3080,
  "uid": "kammer-80",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "80",
  "sourcePage": 24,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Welche Beobachtungen sprechen dafür, dass beide Hunde freiwillig miteinander spielen?",
  "answers": {
    "A": "Zwischendurch ist eine Aufforderung zum Weiterspielen zu sehen.",
    "B": "Die Hunde bewegen sich ausgelassen und wechseln meistens die Rollen oder Positionen.",
    "C": "Ein Hund wird bedrängt, fiept laut, schnappt zur Abwehr und klemmt die Rute ein.",
    "D": "Solange es keine offenen Wunden gibt, handelt es sich immer um Spiel."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3081,
  "uid": "kammer-81",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "81",
  "sourcePage": 38,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Was lässt sich vor der Kastration eines Rüden über Konflikte mit anderen Rüden sagen?",
  "answers": {
    "A": "Nach dem Eingriff gehen solche Konflikte in jedem Fall zurück.",
    "B": "Der Eingriff kann das Verhalten bei Begegnungen mit Rüden grundsätzlich nicht beeinflussen.",
    "C": "Die Reaktion lässt sich für den einzelnen Hund nicht sicher vorhersagen. Erlerntes Verhalten verschwindet durch den Eingriff nicht automatisch.",
    "D": "Soweit eine Verhaltensänderung durch den Wegfall männlicher Geschlechtshormone zu erwarten ist, müssen diese Hormone beim Verhalten eine Rolle spielen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3082,
  "uid": "kammer-82",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "82",
  "sourcePage": 33,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Ein Hund läuft auf eine unbekannte Person zu und springt sie an. Was sagt das über die Ursache und den Umgang damit aus?",
  "answers": {
    "A": "Die Handlung allein reicht für eine Deutung als Aggression nicht aus. Weil sie jemanden erschrecken oder überfordern kann, sollte man ein anderes Verhalten trainieren.",
    "B": "Das Anspringen belegt für sich eine aggressive Absicht.",
    "C": "Es handelt sich dabei in jedem Fall um eine Aufforderung zum Spiel.",
    "D": "Die Handlung ist ausschließlich als Zuneigung zu verstehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3083,
  "uid": "kammer-83",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "83",
  "sourcePage": 45,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Wonach richten sich die Anforderungen an einen Hundezwinger und seine Nutzung?",
  "answers": {
    "A": "Wer einen Hund hält, kann die Zwingerbedingungen frei bestimmen.",
    "B": "Für diese Haltung ist die Tierschutz-Hundeverordnung heranzuziehen.",
    "C": "Die Haltung im Zwinger ist ausschließlich für Hunde über vierzig Zentimeter Schulterhöhe vorgesehen.",
    "D": "Die Verordnung betrifft unter anderem Fläche und Ausstattung sowie Auslauf und soziale Kontakte."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3084,
  "uid": "kammer-84",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "84",
  "sourcePage": 30,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Welche Aussagen beschreiben ein Kopfhalfter und seine sachgerechte Anwendung?",
  "answers": {
    "A": "Der Nasenriemen soll das Öffnen des Fangs verhindern und erfüllt damit die Funktion eines Beißschutzes.",
    "B": "Ein Band um den Fang ermöglicht eine behutsame Lenkung am Kopf. Ein zweiter Leinenpunkt am Geschirr oder Halsband kann die Führung absichern.",
    "C": "Der Hund wird in kleinen Schritten an das Hilfsmittel gewöhnt. Die praktische Handhabung sollte fachkundig gezeigt werden.",
    "D": "Der Sitz muss Hecheln erlauben und Abstand zu den Augen lassen. Am Kopf darf die Leine keinen Ruck ausüben."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3085,
  "uid": "kammer-85",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "85",
  "sourcePage": 35,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Unter welchen Umständen ist eine aggressive Reaktion eines Hundes möglich?",
  "answers": {
    "A": "Eine unbekannte Person greift unvermittelt nach ihm und er kann nicht weg.",
    "B": "Während der Hund frisst, wird er unterbrochen oder bedrängt.",
    "C": "Der Hund fürchtet sich bei einer Untersuchung oder empfindet die Handlung als schmerzhaft.",
    "D": "Eine unbekannte Person vermeidet es, ihn anzustarren."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3086,
  "uid": "kammer-86",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "86",
  "sourcePage": 4,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Welche Signale können eine angespannte Hundebegegnung beschwichtigen?",
  "answers": {
    "A": "Mit der Zunge kurz über die Nase fahren.",
    "B": "Eine Vorderpfote anheben.",
    "C": "Den Kopf zur Seite drehen.",
    "D": "Den Blick starr geradeaus richten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3087,
  "uid": "kammer-87",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "87",
  "sourcePage": 30,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Welche Unterstützung kann ein zusätzliches Kopfhalfter bei fachgerechter Führung bieten?",
  "answers": {
    "A": "Die Ausrichtung des Kopfs lässt sich mit leichten Signalen beeinflussen.",
    "B": "Auch bei passendem Sitz und korrekter Anwendung ist keine Unterstützung bei der Führung möglich.",
    "C": "Die Führung am Kopf kann bei sorgfältiger Handhabung mit weniger Kraft auskommen.",
    "D": "Der entscheidende Nutzen ist, kräftige Korrekturen an der Leine zu ermöglichen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3088,
  "uid": "kammer-88",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "88",
  "sourcePage": 4,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "An welchen Kombinationen von Signalen lassen sich Angst oder Anspannung erkennen?",
  "answers": {
    "A": "Der Hund duckt sich und sucht einen Fluchtweg.",
    "B": "Er hechelt mit eingeklemmter Rute und zurückgelegten Ohren.",
    "C": "Er wirkt ruhelos, gähnt und fährt sich wiederholt mit der Zunge über die Nase.",
    "D": "Er wedelt mit weiten Bewegungen ungefähr auf Rückenhöhe."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3089,
  "uid": "kammer-89",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "89",
  "sourcePage": 12,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Welche Vorgehensweisen gehören zu einem souveränen Umgang bei der Erziehung?",
  "answers": {
    "A": "Bei unerwünschtem Verhalten drehst du den Hund auf den Rücken und demonstrierst deine Überlegenheit.",
    "B": "Du trainierst auf Vertrauensbasis und bestärkst erwünschtes Verhalten.",
    "C": "Strafen setzt du nicht als gewöhnliches Erziehungsmittel ein.",
    "D": "Du reagierst auf jeden Versuch des Hundes, Aufmerksamkeit zu bekommen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3090,
  "uid": "kammer-90",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "90",
  "sourcePage": 30,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Ein Verhalten soll mit Wasser aus einer Sprühflasche oder dem Geräusch einer Klapperdose unterbrochen werden. Welche Risiken gibt es?",
  "answers": {
    "A": "Die Furcht kann auf ähnliche Laute und Begegnungen übergehen.",
    "B": "Das ist lediglich eine einfache Unterbrechung der Handlung.",
    "C": "Der plötzliche Reiz kann den Hund unter Stress setzen.",
    "D": "Der Hund kann einen anderen Auslöser mit dem Erschrecken verknüpfen. Das kann bestehende Probleme verstärken."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3091,
  "uid": "kammer-91",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "91",
  "sourcePage": 12,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Welches Verhalten kann dem Hund Orientierung geben?",
  "answers": {
    "A": "Du nimmst ihm regelmäßig das Futter oder einen Kauartikel ab.",
    "B": "Bei unerwünschtem Verhalten drückst du ihn zu Boden oder drehst ihn auf den Rücken.",
    "C": "Drängendes Einfordern von Aufmerksamkeit beachtest du nicht.",
    "D": "Du bleibst gelassen und bestärkst Verhalten, das der Hund häufiger zeigen soll."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3092,
  "uid": "kammer-92",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "92",
  "sourcePage": 39,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Wie gehst du mit einem Hund um, der in bestimmten Situationen starke Angst entwickelt?",
  "answers": {
    "A": "Setze ihn immer wieder direkt dem vollen Auslöser aus, damit er sich daran gewöhnt.",
    "B": "Vermeide vermeidbare Auslöser vorerst und suche tierärztliche Hilfe mit verhaltenstherapeutischer Erfahrung.",
    "C": "Starke oder anhaltende Angst kann Leid verursachen und ist ein Grund für eine fachliche Behandlung.",
    "D": "Es reicht, nichts zu ändern, solange der Alltag der Bezugsperson nicht leidet."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3093,
  "uid": "kammer-93",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "93",
  "sourcePage": 24,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Was kann hinter einer aggressiven Reaktion unmittelbar beim Zusammentreffen zweier Hunde stecken?",
  "answers": {
    "A": "Der Hund möchte damit seine höhere Stellung durch Unterordnung des anderen beweisen.",
    "B": "Die soziale Situation verunsichert den Hund.",
    "C": "Der andere Hund hat ein Drohsignal gezeigt, das die beteiligten Menschen übersehen haben.",
    "D": "Der Hund hat frühere Begegnungen mit ärgerlichen Reaktionen seiner Bezugsperson verknüpft."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3094,
  "uid": "kammer-94",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "94",
  "sourcePage": 47,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Für einen neu übernommenen Hund steht ein Termin in der Praxis an, obwohl er gesund wirkt. Was kann dafür sprechen?",
  "answers": {
    "A": "Anhand seiner Unterlagen kann die Praxis den Impfschutz einordnen.",
    "B": "Der Hund kann Personal und Abläufe kennenlernen.",
    "C": "Der Besuch bringt ohne sichtbare Beschwerden keinen Nutzen und belastet den Hund übermäßig.",
    "D": "Die Praxis kennt seinen unauffälligen Zustand und kann Veränderungen später besser beurteilen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3095,
  "uid": "kammer-95",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "95",
  "sourcePage": 56,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Du begegnest unterwegs einem Pferd mit Reiter. Was solltest du mit deinem Hund tun?",
  "answers": {
    "A": "Ist der Hund mit Pferden vertraut, ist keine Sicherung nötig.",
    "B": "Rufe den Hund heran und behalte ihn an der Leine, bis das Pferd vorbei ist und du ein Nachlaufen ausschließen kannst.",
    "C": "Geht das Pferd im Schritt, löst es kein Verfolgen aus.",
    "D": "Halte deinen Hund unter Kontrolle. Selbst ein freundlich wirkender Hund kann ein schreckhaftes Pferd verunsichern."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3096,
  "uid": "kammer-96",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "96",
  "sourcePage": 12,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Woran lässt sich eine gute Bindung zwischen Hund und Bezugsperson erkennen?",
  "answers": {
    "A": "In ihrer Gegenwart verhält sich der Hund gelassen und ungezwungen.",
    "B": "Gemeinsame Übungen mit dieser Person machen dem Hund Spaß.",
    "C": "Häufige Wechsel der Bezugsperson sorgen für eine gute Bindung zu allen Menschen.",
    "D": "Eine gute Bindung schließt Verhaltensprobleme vollständig aus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3097,
  "uid": "kammer-97",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "97",
  "sourcePage": 47,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Was hilft dir, gesundheitliche Veränderungen bei deinem Hund möglichst früh zu bemerken oder ihnen vorzubeugen?",
  "answers": {
    "A": "Impfungen und Parasitenvorsorge mit der Tierarztpraxis auf den Hund abstimmen.",
    "B": "Den Hund beim täglichen Kontakt von Kopf bis Pfote ansehen und auch auf Parasiten achten.",
    "C": "Regelmäßige Vorsorgeuntersuchungen wahrnehmen, auch wenn der Hund gesund wirkt.",
    "D": "Den Hund unabhängig vom Bedarf jede Woche baden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3098,
  "uid": "kammer-98",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "98",
  "sourcePage": 24,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Zwei Hunde geraten aneinander. Wie kannst du zunächst reagieren, ohne dich selbst in Gefahr zu bringen?",
  "answers": {
    "A": "Die Hunde aus nächster Nähe möglichst laut anschreien, bis sie sich trennen.",
    "B": "Ruhig bleiben und Abstand halten. Wenn sich die Hunde lösen, können die Bezugspersonen sie in getrennte Richtungen führen und sichern. Hält die Auseinandersetzung an, Hilfe holen.",
    "C": "Die Hunde gleichzeitig am Schwanz oder an den Hinterbeinen wegziehen.",
    "D": "Nach dem Streit anhand des ersten Eindrucks den vermuteten Angreifer streng bestrafen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3099,
  "uid": "kammer-99",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "99",
  "sourcePage": 17,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Wie kann ein Mensch das Vertrauen seines Hundes im Alltag schwächen?",
  "answers": {
    "A": "Indem er unerwünschte Handlungen durch Strafen beantwortet.",
    "B": "Indem er den Hund in einer schwierigen Situation für seine Reaktion scharf zurechtweist.",
    "C": "Indem er häufig etwas mit dem Hund unternimmt.",
    "D": "Indem er den Hund wiederholt zu Erlebnissen zwingt, vor denen er sich fürchtet, etwa schmerzhaftem Bürsten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3100,
  "uid": "kammer-100",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "100",
  "sourcePage": 31,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Welche Ausrüstung kann ein Training für lockeres Gehen an der Leine unterstützen?",
  "answers": {
    "A": "Eine Halsung, die sich bei jedem Zug ohne Anschlag schließt.",
    "B": "Ein passend eingestelltes, sanft und fachkundig geführtes Kopfhalfter, das nicht einschnürt.",
    "C": "Ein gut sitzendes Brustgeschirr mit vorderem Befestigungsring, sofern es die Vorderläufe beim Gehen nicht behindert.",
    "D": "Ein Halsband mit einer Leine, über die man besonders leicht ruckartig einwirken kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3101,
  "uid": "kammer-101",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "101",
  "sourcePage": 45,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Woran lässt sich der passende Bewegungsumfang für einen Hund festmachen?",
  "answers": {
    "A": "Unter anderem an seiner Größe, seinem Alter und seiner Gesundheit.",
    "B": "Hunde sind von Natur aus bequem und kommen grundsätzlich mit sehr wenig Bewegung aus.",
    "C": "Junge Hunde dürfen wegen ihrer Gelenke höchstens fünf Minuten Auslauf pro Lebensmonat bekommen.",
    "D": "Maßgeblich ist vor allem das Futter. Ein großer Fleischanteil verlangt mehr Auslauf."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3102,
  "uid": "kammer-102",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "102",
  "sourcePage": 56,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Auf der Wiese spielen Kinder Fußball und dein Hund ist ohne Leine. Wie gehst du vorbei?",
  "answers": {
    "A": "Auf einer Auslauffläche darf der Hund ungehindert laufen. Fordere die Kinder zum Weggehen auf.",
    "B": "Ein friedlicher Hund muss nicht gesichert werden. Für einen beschädigten Ball gibt es die Haftpflicht.",
    "C": "Führe den Hund an der Leine vorbei und gib ihn erst wieder frei, wenn er sicher nicht zurück zum Spiel rennt.",
    "D": "Nur ein großer Hund muss hier an die Leine."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3103,
  "uid": "kammer-103",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "103",
  "sourcePage": 33,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Was kann ein Hund davon haben, wenn du Berührungen kleinschrittig und mit positiver Bestärkung übst?",
  "answers": {
    "A": "Du kannst eine verlässlichere Grundlage für gegenseitiges Vertrauen schaffen.",
    "B": "Notwendige Pflege wird leichter durchführbar.",
    "C": "Angenehme Nähe kann die Beziehung fördern.",
    "D": "Es genügt, dem Hund seinen Platz in der Rangordnung zu zeigen. Dann ist Berührungstraining überflüssig."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3104,
  "uid": "kammer-104",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "104",
  "sourcePage": 56,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Wer soll nach einem Spaziergang aus Sicht der Hundehaltung dafür sorgen, dass der Hundekot entfernt wird?",
  "answers": {
    "A": "Die Gemeinde als Gegenleistung für die Hundesteuer.",
    "B": "Die Person, die den Hund hält.",
    "C": "Alle Personen, die den Kot zufällig sehen.",
    "D": "Niemand, weil sich Kot von selbst zersetzt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3105,
  "uid": "kammer-105",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "105",
  "sourcePage": 47,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Welche Hinweise helfen, die gemessene Temperatur eines erwachsenen Hundes in Ruhe einzuordnen?",
  "answers": {
    "A": "Eine rektale Messung um 38 °C ist bei einem erwachsenen Hund in Ruhe plausibel.",
    "B": "Eine rektale Temperatur um 36 °C ist bei einem erwachsenen Hund in Ruhe der Normalwert.",
    "C": "Eine feuchte, kühle Nase ist ein verlässlicher Ersatz für das Thermometer.",
    "D": "Ein rektaler Wert von 39,3 °C oder darüber kann bei einem Hund in Ruhe auf Fieber hinweisen und sollte mit Blick auf Zustand und Messbedingungen beurteilt werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3106,
  "uid": "kammer-106",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "106",
  "sourcePage": 57,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Du kommst beim Spaziergang an einem Kinderspielplatz vorbei. Wie verhinderst du, dass dein Hund die Kinder bedrängt?",
  "answers": {
    "A": "Ich lasse ihn bei spielenden Kindern mitmachen, wenn er sonst freundlich zu ihnen ist.",
    "B": "Ich leine den Hund für das Vorbeigehen an.",
    "C": "Wenn der Platz gerade leer ist, lasse ich ihn frei durch die Spielfläche laufen.",
    "D": "Ich lasse ihn frei, weil kleine Hunde für Kinder prinzipiell ungefährlich sind."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3107,
  "uid": "kammer-107",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "107",
  "sourcePage": 9,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Wie können Erwachsene Begegnungen zwischen Kindern und einem Hund absichern?",
  "answers": {
    "A": "Sie achten auf frühe Stresssignale und unterbrechen den Kontakt, sobald der Hund Abstand braucht.",
    "B": "Mit einem Maulkorb kann der Hund ohne weitere Aufsicht zwischen spielenden Kindern laufen.",
    "C": "Bei einem Hund, den Kinder verunsichern, helfen Abstand und gesicherte Führung. Ein geeignetes, positiv antrainiertes Körbchen kann zusätzlich absichern.",
    "D": "Solange das Verhalten des Hundes in solchen Situationen unklar ist, behalten Erwachsene beide Seiten im Blick und verhindern bei Bedarf eine Annäherung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3108,
  "uid": "kammer-108",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "108",
  "sourcePage": 57,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "In welchen der folgenden Situationen ist es sinnvoll, den Hund anzuleinen?",
  "answers": {
    "A": "Beim Gehen im Stadtzentrum und entlang dicht befahrener Straßen.",
    "B": "Auf gemeinsamen Zuwegen und in Treppenhäusern von Wohnanlagen.",
    "C": "Bei einem Besuch im Geschäft, Restaurant oder Hotel.",
    "D": "In Gegenden, in denen vielfach mit Wild zu rechnen ist."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3109,
  "uid": "kammer-109",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "109",
  "sourcePage": 24,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Weshalb solltest du einen Kontakt zweier angeleinter Hunde vorher absprechen?",
  "answers": {
    "A": "Schon die Leine gibt jedem Hund mehr Selbstbewusstsein und sorgt grundsätzlich für Streit.",
    "B": "Beim Umkreisen können die Leinen ineinander geraten. Die Hunde können dann schlechter reagieren und lassen sich bei einer Eskalation schwerer trennen.",
    "C": "Weil Ausweichen eingeschränkt ist, kann Unsicherheit schneller in Abwehr übergehen.",
    "D": "Manche Hunde zeigen an der Leine schneller Abwehr. Darum sollte man den Kontakt abstimmen und den Tieren bei Zustimmung Bewegungsraum lassen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3110,
  "uid": "kammer-110",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "110",
  "sourcePage": 10,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Welche Rolle spielt das Alter des Kindes für den Alltag mit dem Hund?",
  "answers": {
    "A": "Frühere Erfahrungen können beeinflussen, mit welcher Altersgruppe der Hund sich wohlfühlt.",
    "B": "Ein Hund behandelt jedes Kind der eigenen Familie immer freundlich, unabhängig von dessen Alter.",
    "C": "Sehr kleine Kinder nehmen die Grenzen eines Hundes oft noch nicht zuverlässig wahr.",
    "D": "Ein Hund, dem lautes Toben zu viel ist, kommt unter Umständen mit ruhigen oder älteren Kindern besser zurecht."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3111,
  "uid": "kammer-111",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "111",
  "sourcePage": 57,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Ein Jogger kommt euch entgegen und dein Hund ist gerade ohne Leine unterwegs. Welche Maßnahme ist sinnvoll?",
  "answers": {
    "A": "Ich lasse ihn laufen. Selbst wenn er hinrennt, wird er den Jogger nicht verletzen.",
    "B": "Ich nehme ihn zu mir an die Leine und gebe ihn erst frei, wenn er sicher nicht mehr hinterherläuft.",
    "C": "Ich begleite den Jogger kurz im Laufschritt, damit mein Hund nur mich beachtet.",
    "D": "Ich verlagere die Rücksicht auf den Jogger und bitte ihn, langsamer zu werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3112,
  "uid": "kammer-112",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "112",
  "sourcePage": 10,
  "category": "Hund und Kind",
  "type": "multi",
  "prompt": "Welche Erfahrungen mit Kindern sollte ein Welpe beim Aufwachsen machen?",
  "answers": {
    "A": "Kinder grundsätzlich von Welpen fernhalten, weil sie Hunde immer bedrängen.",
    "B": "Den Hund frei zu Kindern lassen, solange er sich gegen keine ihrer Handlungen sichtbar wehrt.",
    "C": "Angenehmen Kontakt mit einem einzigen Kind anbieten. Das deckt alle Altersgruppen ab.",
    "D": "Gut begleitete Begegnungen mit Kindern in verschiedenen Lebensaltern ermöglichen, die der Welpe als angenehm erlebt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3113,
  "uid": "kammer-113",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "113",
  "sourcePage": 50,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Wodurch unterscheidet sich die Kastration eines Hundes von einer Sterilisation?",
  "answers": {
    "A": "Nur Rüden werden kastriert. Hündinnen werden ausschließlich sterilisiert.",
    "B": "Bei der Kastration werden die Keimdrüsen entfernt, bei Hündinnen gegebenenfalls auch die Gebärmutter.",
    "C": "Kastration bedeutet, die Eileiter der Hündin oder die Samenleiter des Rüden zu durchtrennen.",
    "D": "Der Eingriff führt zu dauerhafter Unfruchtbarkeit."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3114,
  "uid": "kammer-114",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "114",
  "sourcePage": 33,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Ein Hund hält einen Knochen oder sein Spielzeug fest und verteidigt es. Welche Erklärungen passen zu diesem Verhalten?",
  "answers": {
    "A": "Der Gegenstand ist ihm wichtig. In sicheren Schritten kann er über Bestärkung lernen, ihn freiwillig abzugeben.",
    "B": "Er verteidigt nur gegenüber Personen, die er in der Rangfolge unter sich sieht.",
    "C": "Er benutzt den Gegenstand, um den höheren Rang gegenüber Menschen zu beweisen.",
    "D": "Frühere Strafen bei der Abgabe können dazu führen, dass er beim nächsten Annäherungsversuch eher abwehrt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3115,
  "uid": "kammer-115",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "115",
  "sourcePage": 50,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Mit welcher ungefähren Dauer ist bei der Trächtigkeit einer Hündin zu rechnen?",
  "answers": {
    "A": "Ungefähr zwölf Wochen.",
    "B": "Bei kleinen Rassen ungefähr vier, bei großen ungefähr acht Wochen.",
    "C": "Etwa drei Viertel eines Jahres.",
    "D": "Rund neun Wochen. Der genaue Zeitraum hängt davon ab, von welchem Zeitpunkt aus gerechnet wird."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3116,
  "uid": "kammer-116",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "116",
  "sourcePage": 57,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Eine Kindergruppe picknickt auf der Hundewiese, während dein Hund frei läuft. Wie passierst du die Gruppe?",
  "answers": {
    "A": "Ich lasse ihn frei, weil ich ihm keinen Angriff auf Kinder zutraue.",
    "B": "Ich nehme ihn an die Leine, damit die Kinder weder bedrängt noch verängstigt werden.",
    "C": "Ich rufe von Weitem, dass die Kinder sich keine Sorgen machen müssen.",
    "D": "Ich fordere die Gruppe mit Hinweis auf den Hundeauslauf auf, den Platz zu räumen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3117,
  "uid": "kammer-117",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "117",
  "sourcePage": 35,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Was kann dazu beitragen, dass sich problematische Verhaltensweisen gar nicht erst festigen?",
  "answers": {
    "A": "Jede unerwünschte Handlung mit einer strengen Strafe beantworten.",
    "B": "Sich berechenbar verhalten und die Bedürfnisse des Hundes verstehen.",
    "C": "Fortwährendes Einfordern von Aufmerksamkeit nicht jedes Mal mit Zuwendung bestätigen.",
    "D": "Erwünschtes Verhalten so bestätigen, dass der Hund es gern wieder zeigt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3118,
  "uid": "kammer-118",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "118",
  "sourcePage": 50,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Ist bereits während der ersten Läufigkeit eine Trächtigkeit möglich?",
  "answers": {
    "A": "Auch in diesem Zyklus kann es zur Befruchtung kommen.",
    "B": "Eine Hündin kann in ihrem ersten Zyklus noch nicht tragend werden."
  },
  "options": [
    "A",
    "B"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3119,
  "uid": "kammer-119",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "119",
  "sourcePage": 34,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Du bist ohne Leine unterwegs und vor dir nähert sich ein angeleinter Hund. Wie führst du deinen Hund durch die Begegnung?",
  "answers": {
    "A": "Ich lasse ihn zum anderen Hund laufen. Artgenossenkontakt ist grundsätzlich wichtiger als vorherige Absprache.",
    "B": "Ich nehme ihn zu mir und halte ihn angeleint, bis er dem anderen nicht mehr nachlaufen wird.",
    "C": "Ich sichere ihn und frage mit Abstand nach, ob eine Begrüßung erwünscht ist. Nur bei Zustimmung und erwartbar ruhiger Begegnung lasse ich ihn dazu.",
    "D": "Ich rufe ihn zu mir an die Leine, lasse der anderen Person Platz und verhindere, dass mein Hund den anderen bedrängt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3120,
  "uid": "kammer-120",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "120",
  "sourcePage": 46,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Welche Gründe sprechen in NRW für eine Haftpflichtversicherung für deinen Hund?",
  "answers": {
    "A": "Selbst ein gut geführter Hund kann einen Schaden verursachen, für den seine Halterin oder sein Halter einstehen muss. Schwere Verletzungen können zu hohen Ersatzansprüchen führen.",
    "B": "Für große Hunde nach § 11 LHundG NRW, ab zwanzig Kilogramm oder vierzig Zentimetern Widerristhöhe im ausgewachsenen Zustand, ist sie vorgeschrieben.",
    "C": "Wer keine Versicherung hat, darf seinen Hund in NRW grundsätzlich an keinem Ort von der Leine lassen.",
    "D": "Für riskante Folgen eines Schadens vorzusorgen, ist bei Hunden grundsätzlich überflüssig."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3121,
  "uid": "kammer-121",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "121",
  "sourcePage": 4,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Welche Signale passen zu ängstlich-unterwürfigem Verhalten?",
  "answers": {
    "A": "Der Hund hält den anderen im Blickkontakt.",
    "B": "Er zieht den Körper zusammen und geht tief.",
    "C": "Er zieht die Rute ein und legt die Ohren zurück.",
    "D": "Er uriniert, während er sich duckt oder auf dem Rücken liegt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3122,
  "uid": "kammer-122",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "122",
  "sourcePage": 25,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Dir begegnet mit deinem unkastrierten Rüden eine läufige Hündin. Wie verhinderst du unerwünschten Kontakt?",
  "answers": {
    "A": "Der Rüde kann frei bleiben, weil allein die Halterin oder der Halter der Hündin sie sichern muss.",
    "B": "Ich rufe den Rüden zurück, leine ihn an und lasse ihn erst wieder frei, wenn er der Hündin sicher nicht nachläuft.",
    "C": "Ich weise die andere Person darauf hin, dass läufige Hündinnen grundsätzlich aus der Öffentlichkeit fernbleiben müssen.",
    "D": "Außerhalb der Stehtage lasse ich beide unbeaufsichtigt spielen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3123,
  "uid": "kammer-123",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "123",
  "sourcePage": 34,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Was kann dahinterstecken, dass die Leine beim Spazierengehen straff bleibt?",
  "answers": {
    "A": "Der Hund zeigt damit, dass er seinen Menschen nicht als ranghöher betrachtet.",
    "B": "Der bewegungsfreudige Hund findet schwer in das langsamere Tempo seines Menschen.",
    "C": "Für den Hund ist nicht erkennbar, welche Gangart erwartet wird.",
    "D": "Das Mitgehen an lockerer Leine wurde noch gar nicht oder noch nicht unter den aktuellen Bedingungen eingeübt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3124,
  "uid": "kammer-124",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "124",
  "sourcePage": 50,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "In welcher Altersspanne werden viele Hündinnen zum ersten Mal läufig?",
  "answers": {
    "A": "Erst dann, wenn das Körperwachstum abgeschlossen ist.",
    "B": "Ungefähr zwischen dem sechsten und zwölften Lebensmonat.",
    "C": "Bei keiner Hündin vor dem achtzehnten Lebensmonat.",
    "D": "Ab dem Wechsel von Welpenfutter auf das Futter für ausgewachsene Hunde."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3125,
  "uid": "kammer-125",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "125",
  "sourcePage": 39,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Was kann einem Hund helfen, der im Alltag schwer zur Ruhe kommt?",
  "answers": {
    "A": "Umfang und Art der Bewegung, Beschäftigung und Ruhe prüfen und an den einzelnen Hund anpassen.",
    "B": "Den Hund wiederholt mit Druck auf seinem Platz festhalten, damit er das Liegenbleiben mit Ruhe verbindet.",
    "C": "Entspanntes Verhalten mit ruhiger Aufmerksamkeit unterstützen und Beschäftigung in einem passenden Moment beginnen.",
    "D": "Eine geeignete gemeinsame Aktivität wählen, die der Hund gut bewältigt und an der beide Freude haben."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3126,
  "uid": "kammer-126",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "126",
  "sourcePage": 4,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Welche Reaktionen sind möglich, wenn ein Hund sich fürchtet und bedroht fühlt?",
  "answers": {
    "A": "Er sucht einen Weg aus der Situation.",
    "B": "Wenn er nicht ausweichen kann, geht er möglicherweise zum Angriff über.",
    "C": "Er wedelt und versucht, Futter zu erbetteln.",
    "D": "Er uriniert unter sich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3127,
  "uid": "kammer-127",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "127",
  "sourcePage": 47,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Wie lässt sich die Futtermenge eines gesunden erwachsenen Hundes mit passendem Ausgangsgewicht im Alltag beurteilen?",
  "answers": {
    "A": "Die Ration soll ausreichen, um eine angemessene Körperkondition und ein stabiles gesundes Gewicht zu erhalten.",
    "B": "Ein stets gefüllter Napf funktioniert bei jedem Hund, weil er die richtige Menge selbst bestimmt.",
    "C": "Wenn er nicht gehorcht, setzt man für den Rest des Tages das Futter ab.",
    "D": "Hunde müssen immer etwas hungrig bleiben, damit sie ansprechbar sind."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3128,
  "uid": "kammer-128",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "128",
  "sourcePage": 58,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Entgegenkommende Personen fühlen sich in der Nähe deines Hundes erkennbar unwohl. Was tust du?",
  "answers": {
    "A": "Ich lasse alles wie es ist, solange mein Hund dort frei laufen darf und freundlich bleibt.",
    "B": "Ich nähere mich den Menschen und versichere ihnen, dass mein Hund freundlich ist.",
    "C": "Ich rufe den Hund und erkläre ihm in Worten, warum die Menschen so reagieren.",
    "D": "Ich nehme den Hund sofort an die Leine, damit er für die anderen berechenbar auf Abstand bleibt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3129,
  "uid": "kammer-129",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "129",
  "sourcePage": 18,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Unter welchen Bedingungen können Strafen das Vertrauen des Hundes in seine Bezugsperson schwächen?",
  "answers": {
    "A": "Eine zuvor enge Beziehung schützt vor Vertrauensverlust.",
    "B": "Bei einem sensiblen Hund kann schon ein kleiner, für ihn unverständlicher Eingriff ausreichen.",
    "C": "Wenn menschliche Reaktionen unberechenbar sind und von der Tageslaune abhängen.",
    "D": "Das Risiko besteht ausschließlich bei Hunden, die sich auch sonst ängstlich zeigen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3130,
  "uid": "kammer-130",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "130",
  "sourcePage": 48,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Wie lässt sich die Tagesration eines Hundes sinnvoll anbieten?",
  "answers": {
    "A": "Jeder Hund muss zwei Napfmahlzeiten erhalten und darf darüber hinaus nie Futter bekommen.",
    "B": "Die gesamte Tagesration sollte stets nachgefüllt werden, weil alle Hunde die passende Menge selbst wählen.",
    "C": "Nahrungsmenge, Fütterungszeiten und Futterort können an Hund, Futterart und Alltag angepasst werden.",
    "D": "Ein Teil der Ration lässt sich als Belohnung für passende Übungen verwenden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3131,
  "uid": "kammer-131",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "131",
  "sourcePage": 12,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Welche Rolle spielen Haltung und Bewegungen des Menschen für einen Hund?",
  "answers": {
    "A": "Hunde nehmen solche Signale sehr aufmerksam wahr.",
    "B": "Hunde achten nur darauf, wenn sie eigens dafür trainiert wurden.",
    "C": "Das Verhalten von Menschen ist Hunden gleichgültig.",
    "D": "Für Hunde hat menschliche Körpersprache mehr Gewicht als gesprochene Wörter."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3132,
  "uid": "kammer-132",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "132",
  "sourcePage": 35,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Welche Erfahrungen oder gesundheitlichen Einflüsse können Angstverhalten bei einem Hund mit erklären?",
  "answers": {
    "A": "Belastende Erlebnisse in der Welpenzeit oder ein einzelnes besonders einschneidendes Ereignis.",
    "B": "Dem Hund fehlen frühere geeignete Kontakte oder Erfahrungen mit den Reizen seiner Umgebung.",
    "C": "Schmerzen können Angstverhalten begünstigen oder eine bereits bestehende Auffälligkeit verstärken.",
    "D": "Vorhersehbarer und freundlicher Umgang, der die Möglichkeiten des Hundes berücksichtigt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3133,
  "uid": "kammer-133",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "133",
  "sourcePage": 50,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Wie reagiert man, solange zwei Hunde beim Decken noch miteinander verbunden sind?",
  "answers": {
    "A": "Den Rüden sofort wegziehen, wenn die Paarung unbeabsichtigt ist.",
    "B": "Die Lösung der Verbindung abwarten und bei einer ungeplanten Paarung zeitnah die Tierarztpraxis zu den weiteren Möglichkeiten befragen.",
    "C": "Die Tiere mit kaltem Wasser übergießen, um die Verbindung schneller zu lösen.",
    "D": "Die Tiere beieinander lassen, bis sie sich selbst lösen. Ein gewaltsames Trennen kann die Geschlechtsorgane verletzen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3134,
  "uid": "kammer-134",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "134",
  "sourcePage": 14,
  "category": "Training",
  "type": "multi",
  "prompt": "Was hilft dir, mit einem ängstlichen Hund so zu üben, dass er ansprechbar bleibt?",
  "answers": {
    "A": "Die Übung so leicht beginnen, dass der Hund sie in einem möglichst ruhigen Zustand verarbeiten kann.",
    "B": "Auf Gesten und Bewegungen verzichten, die der Hund als Bedrohung erleben könnte.",
    "C": "Auf jede Form von Training verzichten, weil ein ängstlicher Hund grundsätzlich beißen wird.",
    "D": "Die Übung genauso durchführen wie mit einem Hund, der die Situation schon entspannt bewältigt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3135,
  "uid": "kammer-135",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "135",
  "sourcePage": 51,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Welche Veränderungen können zu einer Scheinträchtigkeit passen?",
  "answers": {
    "A": "Nach der Läufigkeit können hormonell bedingte Veränderungen mild verlaufen und von selbst abklingen.",
    "B": "Bei ausgeprägten oder anhaltenden Beschwerden sollte die Hündin tierärztlich untersucht werden.",
    "C": "Möglich sind vergrößerte Milchdrüsen, Milchbildung oder das Sammeln und Bewachen von Gegenständen.",
    "D": "Die hormonellen Veränderungen setzen einen Deckakt voraus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3136,
  "uid": "kammer-136",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "136",
  "sourcePage": 14,
  "category": "Training",
  "type": "multi",
  "prompt": "Wie schnell sollte die Belohnung folgen, damit der Hund sie mit der gerade gezeigten Handlung verknüpft?",
  "answers": {
    "A": "Möglichst unmittelbar, idealerweise innerhalb von etwa ein bis zwei Sekunden.",
    "B": "Bis zu fünf Sekunden später ist genauso günstig wie unmittelbar nach der Handlung.",
    "C": "Entscheidend ist allein, wie gern der Hund das Futter frisst.",
    "D": "Bei längeren Handlungen darf man ein paar Minuten verstreichen lassen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3137,
  "uid": "kammer-137",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "137",
  "sourcePage": 51,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "An welchen Veränderungen könntest du eine beginnende Läufigkeit erkennen?",
  "answers": {
    "A": "Die Hündin sucht häufiger das Weite, reagiert weniger auf vertraute Signale oder ist anderen Hündinnen gegenüber reizbarer.",
    "B": "Sie setzt oder markiert öfter Urin.",
    "C": "Sie bekommt Durchfall.",
    "D": "Es ist ein blutiger Ausfluss zu beobachten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3138,
  "uid": "kammer-138",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "138",
  "sourcePage": 18,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche Reaktionen kann Strafe im Training auslösen?",
  "answers": {
    "A": "Gehorsam stellt sich dadurch unmittelbar und zuverlässig ein.",
    "B": "Der Hund kann Vertrauen verlieren und auf seinen Menschen mit Unsicherheit reagieren.",
    "C": "Weil Hunde sich gegenseitig begrenzen, macht ihnen das Training mit Strafen auf Dauer Spaß.",
    "D": "Wenn der Hund die Handlung als Bedrohung erlebt, kann er sich aggressiv zur Wehr setzen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3139,
  "uid": "kammer-139",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "139",
  "sourcePage": 25,
  "category": "Hundebegegnungen",
  "type": "multi",
  "prompt": "Mehrere Hunde verfolgen einen einzelnen und drängen ihn in die Enge. Wie lässt sich diese Situation einordnen?",
  "answers": {
    "A": "Die Gruppe kann dabei unangemessenes Beuteverhalten zeigen.",
    "B": "Das Verhalten kann als Mobbing eingeordnet werden.",
    "C": "Die Hunde regeln damit die Rangposition des verfolgten Tieres.",
    "D": "Das ist ein typischer Ablauf eines gemeinsamen Spiels."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3140,
  "uid": "kammer-140",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "140",
  "sourcePage": 48,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Ein sonst lebhafter Hund zieht sich plötzlich zurück und reagiert weniger auf seinen Alltag. Was ist daraus zu schließen?",
  "answers": {
    "A": "Solange ein Hund ruhig ist, gibt es keinen Anlass, auf eine Veränderung zu achten.",
    "B": "Das ist meistens eine normale Begleiterscheinung des Älterwerdens.",
    "C": "Die Veränderung kann ein Krankheitsanzeichen sein und sollte tierärztlich abgeklärt werden.",
    "D": "Eine Abklärung ist erst nötig, wenn der Hund selbst sein Lieblingsfutter verweigert."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3141,
  "uid": "kammer-141",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "141",
  "sourcePage": 14,
  "category": "Training",
  "type": "multi",
  "prompt": "Wie lassen sich Übungszeiten gestalten, damit ein Hund sich gut konzentrieren kann?",
  "answers": {
    "A": "Eine einzige Einheit pro Tag sollte eine Stunde dauern.",
    "B": "Übe möglichst häufig in kurzen Einheiten.",
    "C": "Übe jeden Tag zur gleichen Uhrzeit. Wie lange, entscheidet allein der Trainingsstand.",
    "D": "Genau zwei Übungen pro Spaziergang genügen. Alles darüber überfordert den Hund."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3142,
  "uid": "kammer-142",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "142",
  "sourcePage": 53,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Ein Hund erbricht seit zwei Tagen und hat dazu starken Durchfall. Welche Schritte haben Vorrang?",
  "answers": {
    "A": "Er braucht zeitnah tierärztliche Hilfe, weil erheblicher Flüssigkeitsverlust lebensgefährlich werden kann.",
    "B": "Eine eigene Behandlung mit Kohletabletten ersetzt die Praxisuntersuchung.",
    "C": "Der Flüssigkeitsverlust muss ausgeglichen werden. Wenn der Hund Wasser nicht bei sich behält, beurteilt die Praxis, ob eine Infusion nötig ist.",
    "D": "Regelmäßige Milchgaben gleichen den Flüssigkeitsbedarf in dieser Situation aus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3143,
  "uid": "kammer-143",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "143",
  "sourcePage": 15,
  "category": "Training",
  "type": "multi",
  "prompt": "Was trifft auf das Lernen in unterschiedlichen Lebensphasen zu?",
  "answers": {
    "A": "Nach dem ersten Geburtstag kann ein Hund nichts Neues mehr lernen.",
    "B": "Hunde können in jedem Alter dazulernen.",
    "C": "Frühes Üben kann einfacher sein, weil unerwünschte Gewohnheiten sich noch nicht gefestigt haben.",
    "D": "Mit Erziehung sollte man erst nach dem ersten Geburtstag beginnen, weil Welpen dafür noch zu unreif sind."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3144,
  "uid": "kammer-144",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "144",
  "sourcePage": 53,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Welche beim Hund durch Impfung bekämpfbaren Krankheiten können auch Menschen betreffen?",
  "answers": {
    "A": "Keine der beim Hund impfpräventablen Erkrankungen kann einen Menschen betreffen.",
    "B": "Tollwut, zum Beispiel wenn virushaltiger Speichel bei einem Biss in eine Wunde gelangt.",
    "C": "Leptospirose.",
    "D": "Jeder Erreger bleibt grundsätzlich auf eine einzige Tierart begrenzt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3145,
  "uid": "kammer-145",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "145",
  "sourcePage": 18,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche Vorgehensweisen können beim Umlenken unerwünschten Verhaltens helfen, ohne den Hund zu erschrecken?",
  "answers": {
    "A": "In geeigneten Situationen die Aufmerksamkeit entziehen, wenn gerade sie das Verhalten verstärkt.",
    "B": "Das erwünschte Ergebnis für den Hund unerreichbar machen oder die Situation so gestalten, dass sich das Verhalten für ihn nicht lohnt.",
    "C": "Den Hund mit einer Klapperdose oder Wasser abschrecken, weil er die Handlung grundsätzlich nicht mit seinem Menschen verbindet.",
    "D": "Ihn am Nackenfell schütteln, weil dies als natürliche Erziehung durch die Mutterhündin anzusehen ist."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3146,
  "uid": "kammer-146",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "146",
  "sourcePage": 53,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Was solltest du über das Risiko einer Magendrehung und die Gestaltung der Fütterung wissen?",
  "answers": {
    "A": "Große Hunde mit tiefem Brustkorb haben ein erhöhtes Risiko.",
    "B": "Direkt nach einer größeren Mahlzeit sind Ruhe und der Verzicht auf intensive Belastung sinnvoll.",
    "C": "Kräftige Bewegung unmittelbar nach dem Fressen schützt vor einer Magendrehung.",
    "D": "Bei gefährdeten Hunden lässt sich die Tagesration auf mehrere kleinere Portionen verteilen, um große Einzelmahlzeiten zu vermeiden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3147,
  "uid": "kammer-147",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "147",
  "sourcePage": 15,
  "category": "Training",
  "type": "multi",
  "prompt": "Was kommt als Belohnung infrage, wenn der Hund gerade das gewünschte Verhalten gezeigt hat?",
  "answers": {
    "A": "Ein kleines Stück Futter.",
    "B": "Ein Spiel mit dem Menschen oder ein Spielzeug.",
    "C": "Den Hund fest umarmen, ihm ins Ohr loben und ihn auf den Kopf küssen.",
    "D": "Etwas, das für diesen Hund gerade attraktiv ist und sich zeitnah mit dem Verhalten verknüpfen lässt."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3148,
  "uid": "kammer-148",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "148",
  "sourcePage": 51,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Welche Folgen können nach der Kastration einer Hündin auftreten?",
  "answers": {
    "A": "Eine Gewichtszunahme tritt bei jeder Hündin zwangsläufig ein.",
    "B": "Bei den meisten Hündinnen folgt auf den Eingriff eine deutliche Zunahme von Angst oder Aggression.",
    "C": "Bei manchen Hündinnen ändert sich die Beschaffenheit des Haarkleids.",
    "D": "Unwillkürlicher Harnverlust ist eine mögliche Folge und kann tierärztlich behandelt werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3149,
  "uid": "kammer-149",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "149",
  "sourcePage": 18,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche Zusammenhänge kann ein Hund aus der Strafe seiner Bezugsperson lernen?",
  "answers": {
    "A": "Er kann daraus zuverlässig allgemeine Regeln für richtiges Verhalten ableiten.",
    "B": "Er kann lernen, in welchen Situationen Menschen für ihn bedrohlich auftreten.",
    "C": "Er lernt dadurch, seine Bezugsperson zu respektieren.",
    "D": "Er kann den Eingriff mit menschlicher Anspannung, dem Ort der Handlung oder einem zufällig zeitgleichen Reiz verbinden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3150,
  "uid": "kammer-150",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "150",
  "sourcePage": 19,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Welche unbeabsichtigten Auswirkungen kann der Einsatz von Strafen haben?",
  "answers": {
    "A": "Furcht kann sich auf die strafende Person und später auf ähnliche Personen oder Umstände ausweiten.",
    "B": "Bei Schmerzen oder Bedrohung ist Gegenwehr möglich.",
    "C": "Der Hund kann einen zeitgleichen, unbeteiligten Reiz mit der Strafe verbinden. Dadurch kann sich ein neues Problem entwickeln.",
    "D": "Mit Schwierigkeiten ist nicht zu rechnen, weil Hunde die Absicht hinter einer Strafe stets verstehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3151,
  "uid": "kammer-151",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "151",
  "sourcePage": 34,
  "category": "Probleme – Verständnis",
  "type": "multi",
  "prompt": "Warum fordert ein Hund möglicherweise immer wieder Zuwendung ein?",
  "answers": {
    "A": "Das ist eine Charakterfrage. Dreiste Hunde müssen in ihre Schranken gewiesen werden.",
    "B": "Verhalten, auf das Menschen reagieren, kann sich genau durch diese Reaktionen festigen.",
    "C": "Das Verhalten kann ausgeprägter sein, wenn der Hund sehr aktiv ist oder wenig passende Beschäftigung bekommt.",
    "D": "Der Hund verlangt Aufmerksamkeit, um die Kontrolle über seinen Menschen zu übernehmen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3152,
  "uid": "kammer-152",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "152",
  "sourcePage": 54,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Warum sollte die Zahngesundheit des Hundes regelmäßig überprüft werden?",
  "answers": {
    "A": "Erkrankungen an Zähnen und Zahnfleisch können schmerzhaft sein und das Wohlbefinden erheblich beeinträchtigen.",
    "B": "Eine Kontrolle ist erst nötig, sobald der Atem auffällig riecht.",
    "C": "Regelmäßiges Kauen schließt Zahnerkrankungen zuverlässig aus.",
    "D": "Schwierigkeiten beim Kauen oder Fressen und schlechter Maulgeruch können spät auffallen. Regelmäßige Kontrollen helfen, Auffälligkeiten früher zu bemerken."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3153,
  "uid": "kammer-153",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "153",
  "sourcePage": 35,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Wie kannst du das ruhige Alleinbleiben zu Hause vorbereiten?",
  "answers": {
    "A": "Innerhalb der ersten sechs Monate sollte ein Hund nie für einen Moment allein sein.",
    "B": "Wenn möglich übst du schon mit dem Welpen kurze Trennungen von Sekunden. Bei entspanntem Verlauf steigerst du erst auf Minuten und später schrittweise weiter.",
    "C": "Die Dauer wird so langsam erhöht, dass der Hund sich an die Abwesenheit gewöhnen kann.",
    "D": "Ein Hund beherrscht entspanntes Alleinbleiben ohne jede Vorbereitung."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3154,
  "uid": "kammer-154",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "154",
  "sourcePage": 54,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Welche Auffälligkeiten können dich auf Flöhe aufmerksam machen?",
  "answers": {
    "A": "Der Hund kratzt sich öfter als sonst.",
    "B": "Regelmäßiges Baden schließt Flohbefall sicher aus.",
    "C": "Ein Kamm holt kleine dunkle Partikel aus dem Fell.",
    "D": "Der Verdacht lässt sich erst mit einem aufwendigen tierärztlichen Test erkennen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3155,
  "uid": "kammer-155",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "155",
  "sourcePage": 35,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Du findest nach deiner Rückkehr Dinge in der Wohnung zerstört vor. Was kann dazu beitragen, dass der Hund bei Abwesenheit Dinge beschädigt?",
  "answers": {
    "A": "Dem Hund fehlt in der Situation Beschäftigung.",
    "B": "Der Hund möchte sich für das Alleinlassen an seiner Bezugsperson rächen.",
    "C": "Der Hund hat möglicherweise Stress oder Angst bei der Trennung.",
    "D": "Das Verhalten spricht vor allem dafür, dass der Hund hungrig war."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3156,
  "uid": "kammer-156",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "156",
  "sourcePage": 54,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Welche Risiken sind bei Geflügel im Hundefutter zu beachten?",
  "answers": {
    "A": "Geflügel als Zutat ist für Hunde grundsätzlich ungeeignet.",
    "B": "Vor allem gegarte Geflügelknochen können splittern und den Verdauungstrakt verletzen.",
    "C": "Rohes Geflügel kann Salmonellen enthalten. Einfrieren macht belastetes Fleisch nicht verlässlich keimfrei.",
    "D": "Ob das Geflügel roh ist oder Knochen enthält, spielt für die Sicherheit keine Rolle."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3157,
  "uid": "kammer-157",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "157",
  "sourcePage": 13,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Wie wird eine Körperhaltung erklärt, die beim Hund wie ein „schlechtes Gewissen“ aussieht?",
  "answers": {
    "A": "Ein schlechtes Gewissen setzt voraus, dass der Hund das Verbot vorher gelernt hat.",
    "B": "Hunde beurteilen eine Handlung nicht anhand menschlicher Vorstellungen von Gut und Böse.",
    "C": "Der Hund kann den Menschen oder die Situation mit etwas Unangenehmem verbinden. Seine ängstliche, unterwürfige Haltung kann beschwichtigend wirken.",
    "D": "Der Hund empfindet Schuld, solange sein Verhalten höchstens einen halben Tag zurückliegt. Danach erinnert er sich nicht mehr daran."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3158,
  "uid": "kammer-158",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "158",
  "sourcePage": 48,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Welche Hinweise helfen, Schmerzen beim Hund zu erkennen und darauf zu reagieren?",
  "answers": {
    "A": "Bei einem plötzlich einsetzenden Schmerz kann ein Hund laut reagieren. Länger andauernde Schmerzen zeigen sich oft erst an veränderter Aktivität oder am Verhalten.",
    "B": "Bei Schmerzverdacht soll die Ursache tierärztlich abgeklärt und der Hund fachgerecht versorgt werden.",
    "C": "Mögliche Ursachen länger andauernder Schmerzen liegen etwa an Zähnen, Ohren, im Verdauungstrakt oder im Bewegungsapparat.",
    "D": "Werden Angst oder Abwehr auffälliger, kommen Schmerzen als Auslöser oder Verstärker in Betracht."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "note": "Die Kammerfassung ist unter ihrer eigenen Nummer und mit ihrem eigenen Lösungsschlüssel hinterlegt.",
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3159,
  "uid": "kammer-159",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "159",
  "sourcePage": 13,
  "category": "Umgang und Verständnis",
  "type": "multi",
  "prompt": "Ein Hund hat in die Wohnung gekotet. Bei deiner Rückkehr nähert er sich mit geducktem Körper. Was kann diese Haltung erklären?",
  "answers": {
    "A": "Die Körperhaltung kann darauf hinweisen, dass sich der Hund in dieser Situation unwohl fühlt.",
    "B": "Der Hund kann in ähnlichen Situationen schon eine angespannte Reaktion erlebt haben und sich vorsichtig nähern.",
    "C": "Der Hund zeigt damit eindeutig, dass er seine Ausscheidung in der Wohnung rückblickend als Regelverstoß bewertet.",
    "D": "Die geduckte Haltung belegt für sich, dass der Hund Reue empfindet."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3160,
  "uid": "kammer-160",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "160",
  "sourcePage": 39,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Wie kannst du vorbeugen, dass sich unerwünschtes Verhalten weiter festigt?",
  "answers": {
    "A": "Einmal laut schimpfen. Dann weiß der Hund dauerhaft, welche Handlung unerwünscht war.",
    "B": "Wenn klar ist, was der Hund in dieser Situation erreichen möchte, kann der Zugang daran geknüpft werden, dass er zuvor ein passendes Verhalten zeigt.",
    "C": "Bei Angst oder Stress die Auslöser in verträglichen Schritten bearbeiten. In einem akuten Konflikt lässt sich die emotionale Reaktion nicht einfach abschalten.",
    "D": "Die Umgebung und den Zeitpunkt vorher so wählen, dass der Hund eine passende Alternative überhaupt zeigen kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3161,
  "uid": "kammer-161",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "161",
  "sourcePage": 5,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Bei welchen Merkmalen sind größere Unterschiede zwischen Hunderassen möglich?",
  "answers": {
    "A": "Bei der Motivation zu laufen und sich zu beschäftigen.",
    "B": "Bei der Neigung, das eigene Gebiet zu verteidigen.",
    "C": "Beim Interesse am Jagen.",
    "D": "Bei der Neigung, ängstlich zu reagieren."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3162,
  "uid": "kammer-162",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "162",
  "sourcePage": 15,
  "category": "Training",
  "type": "multi",
  "prompt": "Welche Folgen kann es haben, wenn ein Hund eine Übung ausschließlich an demselben Ort lernt?",
  "answers": {
    "A": "An anderen Orten gelingt ihm die Übung womöglich schlechter oder gar nicht.",
    "B": "Sobald die Übung an diesem Ort oft genug gelungen ist, führt der Hund sie überall zuverlässig aus.",
    "C": "Der Übungsort spielt keine Rolle. Entscheidend ist eine gleichbleibende Uhrzeit.",
    "D": "Der Hund kann schon beim Erreichen des Ortes mit der Übung beginnen, auch ohne Signal."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3163,
  "uid": "kammer-163",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "163",
  "sourcePage": 39,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Du entdeckst nach deiner Rückkehr, dass der Hund sich in der Wohnung gelöst hat. Wie gehst du damit um?",
  "answers": {
    "A": "Ich führe ihn zur Stelle und zeige ihm durch Schimpfen, was mich stört.",
    "B": "Ich drücke die Schnauze des Hundes an die Stelle, damit er den Zusammenhang lernt.",
    "C": "Ich begrüße ihn wie gewohnt und überlege, ob die Zeit allein zu lang war.",
    "D": "Ich mache die Stelle sauber, ohne die Reaktion an den Hund zu richten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3164,
  "uid": "kammer-164",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "164",
  "sourcePage": 15,
  "category": "Training",
  "type": "multi",
  "prompt": "Wie setzt du Belohnungen so ein, dass der Hund sie im Training gut zuordnen kann?",
  "answers": {
    "A": "Bestätige die gewünschte Handlung möglichst sofort, als Orientierung innerhalb von etwa zwei Sekunden.",
    "B": "Die Belohnung soll für diesen Hund attraktiv sein und ihn dabei nicht so stark ablenken, dass er nicht weiter üben kann.",
    "C": "Futter ist als Belohnung ungeeignet, weil es zwangsläufig Betteln fördert.",
    "D": "Beim Aufbau bestätigst du das Verhalten zunächst zuverlässig, später richtest du die Verstärkung nach dem Übungsstand und der Schwierigkeit aus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3165,
  "uid": "kammer-165",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "165",
  "sourcePage": 16,
  "category": "Training",
  "type": "multi",
  "prompt": "Wie kann sich Futter als Belohnung auf ein bestimmtes Verhalten auswirken?",
  "answers": {
    "A": "Weil sich das Verhalten für den Hund lohnt, zeigt er es künftig eher wieder.",
    "B": "Der Hund führt die Handlung grundsätzlich nur noch aus, wenn er das Futter sieht.",
    "C": "Die Belohnung verweichlicht den Hund. Er sollte aus Treue gehorchen und sich nicht bestechen lassen.",
    "D": "Sobald der Hund bei mir Futter bekommt, erkennt er mich nicht mehr als „Rudelführer“ an."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3166,
  "uid": "kammer-166",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "166",
  "sourcePage": 16,
  "category": "Training",
  "type": "multi",
  "prompt": "Wie kannst du deinen Hund dazu einladen, auf deinen Rückruf zu dir zu kommen?",
  "answers": {
    "A": "Geh in die Hocke und locke ihn zu dir.",
    "B": "Beug dich nach vorn und ruf bedrohlich, um deine Überlegenheit zu zeigen.",
    "C": "Wende dich ab, lauf vom Hund weg und ruf ihn dabei.",
    "D": "Ruf möglichst, wenn der Hund zu dir schaut, und lauf zügig von ihm weg. Ist er abgelenkt, bekommt er den Ruf womöglich nicht mit."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3167,
  "uid": "kammer-167",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "167",
  "sourcePage": 4,
  "category": "Ausdrucksverhalten Fragen",
  "type": "multi",
  "prompt": "Woran kann sich Stress bei einem Hund unter anderem zeigen?",
  "answers": {
    "A": "Er hechelt.",
    "B": "Er kommt schlecht zur Ruhe.",
    "C": "Bei dauerhaftem Stress kann er stark haaren oder stumpfes Fell entwickeln.",
    "D": "Er richtet die Ohren nach vorn und verfolgt interessiert das Geschehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3168,
  "uid": "kammer-168",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "168",
  "sourcePage": 31,
  "category": "Hilfsmittel",
  "type": "multi",
  "prompt": "Was kann passieren, wenn Ausrüstung beim Führen die Luft abschnürt oder schmerzhaft einschneidet?",
  "answers": {
    "A": "Der Hund kann aus den unangenehmen Erfahrungen Furcht vor seiner Bezugsperson entwickeln.",
    "B": "Richtig angewendet ist solches Material risikofrei und die beste Möglichkeit gegen Leinenziehen.",
    "C": "Druck und Schmerz können Stress hervorrufen.",
    "D": "Der Hund kann andere Auslöser mit dem Schmerz verbinden und später ängstlicher oder abwehrend reagieren."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3169,
  "uid": "kammer-169",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "169",
  "sourcePage": 36,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Warum lohnt es sich, schon früh eine Begrüßung ohne Anspringen zu üben?",
  "answers": {
    "A": "Menschen können sich erschrecken oder durch das Anspringen verletzt werden.",
    "B": "Dabei kann Kleidung schmutzig oder beschädigt werden.",
    "C": "Wer angesprungen wird, muss das als reine Freude des Hundes hinnehmen.",
    "D": "Eine im Welpenalter gefestigte Gewohnheit ist später schwerer zu verändern."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3170,
  "uid": "kammer-170",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "170",
  "sourcePage": 40,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Dein Hund ist bei mehreren Begegnungen mit Artgenossen aufgefallen. An wen oder was kannst du dich wenden?",
  "answers": {
    "A": "An eine erfahrene Trainingsfachperson mit positiver Verstärkung oder an eine tierärztliche Praxis mit Schwerpunkt Verhaltenstherapie.",
    "B": "An niemanden. Beißereien bei Spaziergängen sind ein normaler Teil des Kontakts.",
    "C": "An ein Tierheim oder eine Praxis zur Einschläferung, weil Probleme bei Begegnungen grundsätzlich eine weitere Haltung ausschließen.",
    "D": "Ausschließlich an jemanden, der einen Maulkorb anpasst. Auf das Verhalten selbst lässt sich nicht mehr einwirken."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3171,
  "uid": "kammer-171",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "171",
  "sourcePage": 5,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Welche Beeinträchtigungen können bei extrem kurzköpfig gezüchteten Hunden wie Französischen Bulldoggen gehäuft auftreten?",
  "answers": {
    "A": "Verengte Atemwege können die Atmung erschweren und auffällige Atemgeräusche verursachen.",
    "B": "In betroffenen Zuchtlinien können Wirbelfehlbildungen zusätzlich zu Rückenbeschwerden führen.",
    "C": "Hervorstehende Augen und unzureichender Lidschluss können die Augenoberfläche schädigen.",
    "D": "Die eingeschränkte Atmung kann Bewegung und Belastbarkeit erheblich begrenzen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3172,
  "uid": "kammer-172",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "172",
  "sourcePage": 36,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Was kann dazu beitragen, dass ein Hund beim Alleinbleiben Trennungsangst entwickelt?",
  "answers": {
    "A": "Ein zweiter Hund verhindert solche Angst in jedem Fall.",
    "B": "Der Hund konnte das ruhige Alleinbleiben zuvor nicht in seinem eigenen Tempo lernen.",
    "C": "Wie ein Hund auf Trennung reagiert, ist allein angeboren.",
    "D": "Die Bezugsperson war lange viel zu Hause und bleibt dann unvermittelt wieder für längere Zeit weg."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3173,
  "uid": "kammer-173",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "173",
  "sourcePage": 22,
  "category": "Hundewahl",
  "type": "multi",
  "prompt": "Was sollte man bei der Übernahme eines Hundes aus einem ausländischen Tierschutzprojekt klären?",
  "answers": {
    "A": "Wann Untersuchungen auf die in der Herkunftsregion vorkommenden Erreger sinnvoll sind. Ein früher Test kann je nach Infektion eine erneute Untersuchung nach der Einreise erforderlich machen.",
    "B": "Die Aufnahme reicht aus, damit der Hund mit etwas Zeit an jedem neuen Wohnort und in jeder Alltagssituation zurechtkommt.",
    "C": "Bei unbekannter Vorgeschichte sollte man prüfen, wie der Hund mit Menschen und Umweltreizen umgeht und ob die konkrete Wohnumgebung dazu passt.",
    "D": "Ein vollständiger Impfpass und eine Entwurmung machen weitere Abklärungen entbehrlich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "note": "Die Kammerfassung ist unter ihrer eigenen Nummer und mit ihrem eigenen Lösungsschlüssel hinterlegt.",
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3174,
  "uid": "kammer-174",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "174",
  "sourcePage": 42,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Welche Vorgaben setzen dem Hundetraining rechtliche Grenzen?",
  "answers": {
    "A": "Wie trainiert wird, entscheidet sich allein daran, ob die Maßnahme für den Menschen funktioniert.",
    "B": "Das Tierschutzgesetz untersagt Schmerzen, Leiden und Schäden ohne vernünftigen Grund. Fehlendes Trainingswissen begründet solche Einwirkungen nicht.",
    "C": "Die Tierschutz-Hundeverordnung schließt Stachelhalsbänder und andere für den Hund schmerzhafte Mittel beim Training aus.",
    "D": "Die Verordnung spricht für die Ausbildung lediglich rechtlich unverbindliche Empfehlungen aus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3175,
  "uid": "kammer-175",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "175",
  "sourcePage": 46,
  "category": "Haltung",
  "type": "multi",
  "prompt": "Welche Anforderungen und Aufgaben gehören zur Aufzucht bei einer Hündin mit Wurf?",
  "answers": {
    "A": "Zu beachten sind unter anderem die Vorschriften für Platz und Wurfkiste sowie eine Möglichkeit für die Hündin, sich zurückzuziehen.",
    "B": "Die Betreuungsperson ermöglicht den Welpen verträgliche Umwelterfahrungen und angenehme Begegnungen mit verschiedenen Menschen.",
    "C": "Sobald es einen Liegeplatz für alle gibt, kann man die Versorgung und Entwicklung vollständig der Hündin überlassen.",
    "D": "Bei Aufzucht in Innenräumen sind Welpen ab fünf Wochen mindestens täglich für angemessene Dauer ins Freie zu lassen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3176,
  "uid": "kammer-176",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "176",
  "sourcePage": 54,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Welche Infektionen können Zecken auf Hunde in Deutschland übertragen, auch wenn manche Überträger nur örtlich oder in Innenräumen vorkommen?",
  "answers": {
    "A": "Je nach Zeckenart und Region kommen Borreliose und Infektionen mit FSME-Viren vor.",
    "B": "Mit Speichel übertragene Erreger spielen bei Zecken beim Hund keine Rolle.",
    "C": "Eine Infektion mit Spulwürmern nach einem Zeckenstich ist das typische Risiko.",
    "D": "Anaplasmen und Babesien können durch in Deutschland vorkommende Zecken übertragen werden. Geeignete Überträger können auch Ehrlichien weitergeben."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3177,
  "uid": "kammer-177",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "177",
  "sourcePage": 51,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Unter welchen Umständen ist eine Trächtigkeit nach Kontakt mit einem Rüden möglich?",
  "answers": {
    "A": "Während der empfängnisfähigen Phase. Nachlassender oder heller werdender Ausfluss kann ein Hinweis sein.",
    "B": "Bei einer ersten Läufigkeit kann noch keine Befruchtung stattfinden.",
    "C": "Eine Befruchtung ist auf den Tag beschränkt, an dem die Blutung einsetzt.",
    "D": "Auch wenn die Hunde nach dem Eindringen eine Zeit lang körperlich verbunden bleiben, ist eine Befruchtung möglich."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3178,
  "uid": "kammer-178",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "178",
  "sourcePage": 48,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Welche Gesundheitsrisiken bestehen, wenn ein Hund allein im Auto warten muss?",
  "answers": {
    "A": "Ein geparkter Wagen kann sich bei Wärme rasch so aufheizen, dass der Kreislauf des Hundes in Gefahr gerät.",
    "B": "Die geschlossene Fahrzeugkabine schützt den Hund bei jeder Außentemperatur.",
    "C": "Bei großer Kälte kann ein Hund im Fahrzeug stark auskühlen.",
    "D": "Der Hund gibt überschüssige Wärme vor allem durch Hecheln ab. In einem heißen Fahrzeug kann ihm das schnell nicht mehr genügen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3179,
  "uid": "kammer-179",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "179",
  "sourcePage": 49,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Welche Fragen zur Gesundheitsvorsorge kannst du in der Tierarztpraxis klären?",
  "answers": {
    "A": "Ob und in welchen Abständen eine Behandlung gegen Würmer angezeigt ist.",
    "B": "Welche Impfungen für den Hund in seiner Lebenssituation infrage kommen.",
    "C": "Beratung ist nur bei sichtbaren Beschwerden möglich.",
    "D": "Wie ein zum Risiko passender Floh- und Zeckenschutz aussehen kann."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3180,
  "uid": "kammer-180",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "180",
  "sourcePage": 55,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Was gehört zu einem sinnvollen Impfschutz beim Hund?",
  "answers": {
    "A": "Die Grundimmunisierung beginnt im Welpenalter. Zeitpunkte und Wiederholungen richten sich nach Impfstoff und tierärztlichem Impfplan.",
    "B": "Ein in Deutschland gehaltener Hund braucht Impfungen erst für eine Auslandsreise.",
    "C": "Je nach Erreger, Impfstatus und Risiko gehören Auffrischungen zum Impfplan.",
    "D": "Geht der Impfschutz in einer Population zurück, können sich impfpräventable Infektionen leichter ausbreiten."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3181,
  "uid": "kammer-181",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "181",
  "sourcePage": 55,
  "category": "Krankheiten",
  "type": "multi",
  "prompt": "Welche vektorübertragenen Infektionen können je nach Herkunftsregion und Vorgeschichte bei Hunden aus Süd- oder Osteuropa eine Rolle spielen?",
  "answers": {
    "A": "Eine Leishmanieninfektion nach einer Exposition gegenüber Sandmücken.",
    "B": "Durch Zecken übertragene Infektionen mit Ehrlichien, Anaplasmen oder Babesien.",
    "C": "Eine Infektion mit bestimmten Rickettsien, die auch ohne deutliche Beschwerden verlaufen kann.",
    "D": "Eine Infektion mit Herzwürmern, deren Larven durch Stechmücken übertragen werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3182,
  "uid": "kammer-182",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "182",
  "sourcePage": 43,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Was solltest du vor einer Auslandsreise mit deinem Hund für die gesamte Strecke klären?",
  "answers": {
    "A": "Welche Infektionsrisiken es im Zielland und in den Transitländern gibt und welcher Schutz dort sinnvoll ist.",
    "B": "Welche Nachweise, Kennzeichnungen und Ausrüstung für Hinreise, Durchreise und Rückkehr nötig sind.",
    "C": "Die deutsche Anmeldung des Hundes genügt an jeder Grenze als Nachweis.",
    "D": "Für einen Hund sind beim Grenzübertritt grundsätzlich keine Papiere vorgesehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3183,
  "uid": "kammer-183",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "183",
  "sourcePage": 49,
  "category": "Gesundheit",
  "type": "multi",
  "prompt": "Welche Anliegen kannst du auch mit einem gesund wirkenden Hund in einer Tierarztpraxis besprechen?",
  "answers": {
    "A": "Ob im Einzelfall Gründe für eine Kastration bestehen.",
    "B": "Eine allgemeine Untersuchung des Gesundheitszustands.",
    "C": "Eine ruhige, positive Gewöhnung eines jungen Hundes an Praxis und Untersuchung.",
    "D": "Fragen zu Impfungen und zur Vorsorge gegen Würmer, Zecken und Flöhe."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3184,
  "uid": "kammer-184",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "184",
  "sourcePage": 6,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Was kann einem bisher herrenlosen Hund aus Süd- oder Osteuropa nach der Übernahme die Umstellung erschweren?",
  "answers": {
    "A": "In Deutschland ist sein Leben unabhängig von den Umständen immer besser als vorher.",
    "B": "Er lebt als einziger Hund, obwohl er bisher ständig Gesellschaft von Artgenossen hatte.",
    "C": "Er hält sich überwiegend drinnen auf und geht angeleint hinaus, obwohl er zuvor frei draußen lebte.",
    "D": "Menschen kommen ihm näher und er trifft auf viele bisher unbekannte Umweltreize."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3185,
  "uid": "kammer-185",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "185",
  "sourcePage": 6,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Welche Schwierigkeiten im Verhalten können bei einem aus Süd- oder Osteuropa übernommenen Hund anhalten?",
  "answers": {
    "A": "Fehlende Gewöhnung an Menschen, Tiere oder Reize im neuen Umfeld kann bleibende, schwer behandelbare Ängste und Leiden mit sich bringen.",
    "B": "Belastende Erfahrungen vor oder während des Transports können den Hund sein Leben lang ängstlich machen.",
    "C": "Mit freundlichem Umgang und fachkundigem Training wird jeder Hund aus dem Tierschutz zu einem unkomplizierten Begleithund.",
    "D": "Rassetypische Verhaltensweisen können zum geplanten Alltag schlecht passen, etwa starkes territoriales Verhalten bei Herdenschutzhunden oder Mischlingen daraus."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten"
  ],
  "reworded": true
}, {
  "id": 3186,
  "uid": "kammer-186",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "186",
  "sourcePage": 6,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Welche Gesundheitsprobleme sind bei sehr klein gezüchteten Hunden wie Chihuahuas beschrieben?",
  "answers": {
    "A": "Bei Chihuahuas sind unter anderem angeborener Hydrozephalus und eine Neigung zur Patellaluxation beschrieben.",
    "B": "Ein sehr kleiner Kiefer und Veränderungen am Schädel können zu Zahnfehlstellungen und bei betroffenen Tieren zu weiteren Beschwerden beitragen.",
    "C": "Außer der geringen Körpergröße sind keine besonderen gesundheitlichen Beeinträchtigungen beschrieben.",
    "D": "Eine sehr kleine, zierliche Statur kann mit erhöhter Anfälligkeit für Knochenbrüche einhergehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3187,
  "uid": "kammer-187",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "187",
  "sourcePage": 6,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Was ist bei Begegnungen zu beachten, wenn dein Hund deutlich unter fünf oder deutlich über fünfzig Kilogramm wiegt?",
  "answers": {
    "A": "Lass jeden Kontakt zu. Hunde regeln alle Situationen selbst, und Menschen sollten sich dabei immer heraushalten.",
    "B": "Ein sehr kleiner Hund kann bei Kontakt mit einem viel größeren Hund unbeabsichtigt verletzt werden.",
    "C": "Ein sehr kräftiger Hund sollte schon im jungen Alter im passenden Spiel lernen, seine Kraft rücksichtsvoll einzusetzen.",
    "D": "Für sehr leichte wie sehr schwere Hunde kann es schwierig sein, passende Spielpartner zu finden. Wenig geeigneter Kontakt kann ihre Lebensqualität beeinträchtigen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3188,
  "uid": "kammer-188",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "188",
  "sourcePage": 40,
  "category": "Probleme - Maßnahmen",
  "type": "multi",
  "prompt": "Welche Grundsätze helfen beim Umgang mit einem Hund, der Angst zeigt?",
  "answers": {
    "A": "Ein kleinschrittiger Einstieg gelingt besser, wenn der Hund ansprechbar und entspannt ist.",
    "B": "Solange den Menschen die Angst im Alltag nicht einschränkt, kann man sie unbeachtet lassen.",
    "C": "Man sollte volle Konfrontation wiederholen, bis der Hund sie von selbst toleriert.",
    "D": "Ausgeprägte Angst kann für den Hund erheblich belastend sein. Fachliche Unterstützung kann dabei helfen, einen passenden Umgang zu finden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3189,
  "uid": "kammer-189",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "189",
  "sourcePage": 52,
  "category": "Geschlechter",
  "type": "multi",
  "prompt": "Welche Verhaltensweisen können bei einem Rüden nach der Kastration abnehmen, wenn sie hormonell mitbedingt sind?",
  "answers": {
    "A": "Das Weglaufen auf der Suche nach läufigen Hündinnen.",
    "B": "Sexuell motiviertes Setzen von Harnmarken.",
    "C": "Konkurrenzverhalten gegenüber anderen Rüden in einem sexuellen Kontext.",
    "D": "Das Verfolgen von Wild als typisches Ergebnis des Eingriffs."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3190,
  "uid": "kammer-190",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "190",
  "sourcePage": 36,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Worauf kannst du bei der Wahl einer Hundeschule achten?",
  "answers": {
    "A": "Schnauzengriff, Nackenstoß und Umdrehen auf den Rücken sind dort feste Mittel zur Korrektur.",
    "B": "Der Hund erlebt den Besuch so, dass er gern wiederkommt.",
    "C": "Die Übungen sind kleinschrittig. Der Hund erhält für erwünschtes Verhalten eine Bestärkung.",
    "D": "Die Fachperson achtet darauf, dass Aufmerksamkeit oder andere angenehme Folgen nicht versehentlich das Gegenteil des Trainingsziels verstärken."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3191,
  "uid": "kammer-191",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "191",
  "sourcePage": 58,
  "category": "Öffentlichkeit",
  "type": "multi",
  "prompt": "Welche Schwierigkeiten sind bei der Vermittlung aus dem Ausland zu berücksichtigen?",
  "answers": {
    "A": "Mit der Vermittlung durch einen Verein sind gesundheitliche und praktische Probleme ausgeschlossen.",
    "B": "Mitgebrachte Erreger können für andere Tiere am Zielort ein Infektionsrisiko darstellen.",
    "C": "Fehlen risikogerechte Untersuchungen und Vorsorge, können Parasiten und Infektionen unerkannt eingeführt werden.",
    "D": "Passt die Haltung nicht zu den Bedürfnissen des vermittelten Hundes und muss er abgegeben werden, kann eine weitere Unterbringung nötig werden."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Haltung und Pflege",
    "Gesundheit"
  ],
  "reworded": true
}, {
  "id": 3192,
  "uid": "kammer-192",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "192",
  "sourcePage": 19,
  "category": "Strafen",
  "type": "multi",
  "prompt": "Was kann beim Trainieren mit Schreck und Strafe zusätzlich zum gewünschten Effekt passieren?",
  "answers": {
    "A": "Wird sofort reagiert, kann es keine Nebenwirkungen geben.",
    "B": "Die Bindung und das Vertrauen zur Bezugsperson können leiden.",
    "C": "Der Hund kann den Reiz mit etwas zeitgleich Erlebtem verknüpfen, etwa den Ruck mit dem gerade sichtbaren Artgenossen.",
    "D": "Die Angst kann sich auf ähnliche Reize ausweiten, etwa vom Sprühstoß auf andere zischende Geräusche."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3193,
  "uid": "kammer-193",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "193",
  "sourcePage": 36,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Wie bringst du deinem Hund bei, Menschen bei der Begrüßung mit den Pfoten am Boden zu lassen?",
  "answers": {
    "A": "Ich strafe das Anspringen, weil der Hund damit seine höhere Stellung zeigen will.",
    "B": "Ich gestalte Begrüßungen ruhig, damit sie den Hund nicht zusätzlich aufdrehen.",
    "C": "Ich gebe ihm Aufmerksamkeit, solange alle vier Pfoten auf dem Boden stehen.",
    "D": "Bevor er zum ersten Mal springt, frage ich eine bekannte Alternative wie Sitz ab und belohne sie."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3194,
  "uid": "kammer-194",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "194",
  "sourcePage": 43,
  "category": "Rechtliches",
  "type": "multi",
  "prompt": "Welche Aussagen geben den Grundsatz und Anforderungen des Tierschutzgesetzes sinngemäß wieder?",
  "answers": {
    "A": "Der Schutz von Leben und Wohlbefinden des Tieres als Mitgeschöpf liegt in der Verantwortung des Menschen.",
    "B": "Schmerzen, Leiden oder Schäden an einem Tier brauchen einen vernünftigen Grund.",
    "C": "Die für die Haltung nötigen Kenntnisse und Fähigkeiten sind nach dem Gesetz entbehrlich.",
    "D": "Die artgemäße Bewegung darf nicht so stark begrenzt werden, dass Schmerzen oder vermeidbare Belastungen oder Schäden entstehen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "A",
    "B",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Recht"
  ],
  "reworded": true
}, {
  "id": 3195,
  "uid": "kammer-195",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "195",
  "sourcePage": 37,
  "category": "Probleme - Ursachen und Vorbeugen",
  "type": "multi",
  "prompt": "Bei Hundebegegnungen an der Leine bleibt dein Hund mit ausreichend Abstand noch ansprechbar. Welche Übungen können einem späteren Bellen oder Vorpreschen vorbeugen?",
  "answers": {
    "A": "Bei jeder Begegnung dränge ich ihn körperlich hinter mich.",
    "B": "Wenn er ruhig mit mir vorbeigeht, bestätige ich das Verhalten.",
    "C": "Ich kann ihn beim Vorbeigehen so belohnen, dass er seinen Blick vom anderen Hund löst.",
    "D": "Wenn der Abstand groß genug bleibt, kann ich ihn mit Futter zum ruhigen Mitgehen einladen."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Erziehung"
  ],
  "reworded": true
}, {
  "id": 3196,
  "uid": "kammer-196",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "196",
  "sourcePage": 7,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Wovon hängt ab, ob jemand einen Hund an der Leine sicher führen kann?",
  "answers": {
    "A": "Allein vom Trainingsstand des Hundes. Kraft und Untergrund spielen keine Rolle.",
    "B": "Körperkraft der führenden Person sowie Masse und Kraft des Hundes spielen eine Rolle. Eine feste Gewichtsquote ersetzt die Einschätzung nicht.",
    "C": "Unter Ablenkung locker im Tempo eines Menschen zu gehen, kann längeres Training erfordern.",
    "D": "Bei glattem Untergrund, Angst oder starker Erregung kann auch ein sonst leinenführiger Hund kurzfristig schwer zu halten sein."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C",
    "D"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Verhalten",
    "Haltung und Pflege"
  ],
  "reworded": true
}, {
  "id": 3197,
  "uid": "kammer-197",
  "source": "Tierärztekammern 2025",
  "sourceKey": "kammer197",
  "sourceId": "197",
  "sourcePage": 7,
  "category": "Rassen",
  "type": "multi",
  "prompt": "Was ist bei der Auswahl eines Hundes an möglichen erblichen Gesundheitsrisiken zu berücksichtigen?",
  "answers": {
    "A": "Jede Hunderasse ist so belastet, dass nur ein gemischtrassiger Hund gesund sein kann.",
    "B": "Erbliche Risiken können sich zwischen Rassen unterscheiden. Es lohnt sich, vor der Auswahl nach typischen Erkrankungen und Untersuchungen zu fragen.",
    "C": "Auch ein Mischling kann Veranlagungen der beteiligten Linien geerbt haben.",
    "D": "Wenn den Elterntieren keine Erkrankung anzusehen ist, werden alle Welpen gesund."
  },
  "options": [
    "A",
    "B",
    "C",
    "D"
  ],
  "correct": [
    "B",
    "C"
  ],
  "requiresVisual": false,
  "images": [],
  "topics": [
    "Gesundheit"
  ],
  "reworded": true
}];

/** @type {Record<string, number[]>} Kataloge referenzieren IDs statt Fragekopien. */
// Pools speichern ausschließlich stabile Frage-IDs und vervielfachen keine vollständigen Frageobjekte.
window.LHUNDG_POOLS = {
  "legacy203": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    132,
    133,
    134,
    135,
    136,
    137,
    138,
    139,
    140,
    141,
    142,
    143,
    144,
    145,
    146,
    147,
    148,
    149,
    150,
    151,
    152,
    153,
    154,
    155,
    156,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    166,
    167,
    168,
    169,
    170,
    171,
    172,
    173,
    174,
    175,
    176,
    177,
    178,
    179,
    180,
    181,
    182,
    183,
    184,
    185,
    186,
    187,
    188,
    189,
    190,
    191,
    192,
    193,
    194,
    195,
    196,
    197,
    198,
    199,
    200,
    201,
    202,
    203
  ],
  "rhein97": [
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050,
    1051,
    1052,
    1053,
    1054,
    1055,
    1056,
    1057,
    1058,
    1059,
    1060,
    1061,
    1062,
    1063,
    1064,
    1065,
    1066,
    1067,
    1068,
    1069,
    1070,
    1071,
    1072,
    1073,
    1074,
    1075,
    1076,
    1077,
    1078,
    1079,
    1080,
    1081,
    1082,
    1083,
    1084,
    1085,
    1086,
    1087,
    1088,
    1089,
    1090,
    1091,
    1092,
    1093,
    1094,
    1095,
    1096,
    1097
  ],
  "koeln": [
    2001,
    2002,
    2003,
    2004,
    2005,
    2006,
    2007,
    2008,
    2009,
    2010,
    2011,
    2012,
    2013,
    2014,
    2015,
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025,
    2026,
    2027,
    2028,
    2029,
    2030,
    2031,
    2032,
    2033,
    2034,
    2035,
    2036,
    2037,
    2038,
    2039,
    2040,
    2041,
    2042,
    2043,
    2044,
    2045,
    2046,
    2047,
    2048,
    2049,
    2050,
    2051,
    2052,
    2053,
    2054,
    2055,
    2056,
    2057,
    2058,
    2059,
    2060,
    2061,
    2062,
    2063,
    2064,
    2065,
    2066,
    2067,
    2068,
    2069,
    2070,
    2071,
    2072,
    2073,
    2074,
    2075,
    2076,
    2077,
    2078,
    2079,
    2080,
    2081,
    2082,
    2083,
    2084,
    2085,
    2086,
    2087,
    2088,
    2089,
    2090,
    2091,
    2092,
    2093,
    2094,
    2095,
    2096,
    2097,
    2098,
    2099,
    2100,
    2101,
    2102,
    2103,
    2104,
    2105,
    2106,
    2107,
    2108,
    2109,
    2110,
    2111,
    2112,
    2113,
    2114,
    2115
  ],
  "mgPool": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    132,
    133,
    134,
    135,
    136,
    137,
    138,
    139,
    140,
    141,
    142,
    143,
    144,
    145,
    146,
    147,
    148,
    149,
    150,
    151,
    152,
    153,
    154,
    155,
    156,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    166,
    167,
    168,
    169,
    170,
    171,
    172,
    173,
    174,
    175,
    176,
    177,
    178,
    179,
    180,
    181,
    182,
    183,
    184,
    185,
    186,
    187,
    188,
    189,
    190,
    191,
    192,
    193,
    194,
    195,
    196,
    197,
    198,
    199,
    200,
    201,
    202,
    203,
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050,
    1051,
    1052,
    1053,
    1054,
    1055,
    1056,
    1057,
    1058,
    1059,
    1060,
    1061,
    1062,
    1063,
    1064,
    1065,
    1066,
    1067,
    1068,
    1069,
    1070,
    1071,
    1072,
    1073,
    1074,
    1075,
    1076,
    1077,
    1078,
    1079,
    1080,
    1081,
    1082,
    1083,
    1084,
    1085,
    1086,
    1087,
    1088,
    1089,
    1090,
    1091,
    1092,
    1093,
    1094,
    1095,
    1096,
    1097,
    2001,
    2002,
    2003,
    2004,
    2006,
    2007,
    2008,
    2009,
    2010,
    2011,
    2012,
    2013,
    2015,
    2016,
    2019,
    2021,
    2022,
    2023,
    2025,
    2026,
    2027,
    2029,
    2030,
    2031,
    2032,
    2033,
    2034,
    2035,
    2036,
    2037,
    2039,
    2040,
    2041,
    2044,
    2045,
    2046,
    2047,
    2048,
    2051,
    2052,
    2053,
    2054,
    2055,
    2056,
    2057,
    2058,
    2059,
    2060,
    2061,
    2063,
    2065,
    2066,
    2067,
    2068,
    2069,
    2070,
    2071,
    2072,
    2073,
    2074,
    2076,
    2077,
    2078,
    2079,
    2081,
    2082,
    2083,
    2084,
    2085,
    2086,
    2087,
    2088,
    2090,
    2091,
    2092,
    2093,
    2094,
    2095,
    2096,
    2097,
    2098,
    2099,
    2100,
    2101,
    2102,
    2103,
    2104,
    2105,
    2106,
    2107,
    2108,
    2109,
    2110,
    2111,
    2112,
    2113,
    2114,
    2115
  ],
  "allPool": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    132,
    133,
    134,
    135,
    136,
    137,
    138,
    139,
    140,
    141,
    142,
    143,
    144,
    145,
    146,
    147,
    148,
    149,
    150,
    151,
    152,
    153,
    154,
    155,
    156,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    166,
    167,
    168,
    169,
    170,
    171,
    172,
    173,
    174,
    175,
    176,
    177,
    178,
    179,
    180,
    181,
    182,
    183,
    184,
    185,
    186,
    187,
    188,
    189,
    190,
    191,
    192,
    193,
    194,
    195,
    196,
    197,
    198,
    199,
    200,
    201,
    202,
    203,
    1001,
    1002,
    1003,
    1004,
    1005,
    1006,
    1007,
    1008,
    1009,
    1010,
    1011,
    1012,
    1013,
    1014,
    1015,
    1016,
    1017,
    1018,
    1019,
    1020,
    1021,
    1022,
    1023,
    1024,
    1025,
    1026,
    1027,
    1028,
    1029,
    1030,
    1031,
    1032,
    1033,
    1034,
    1035,
    1036,
    1037,
    1038,
    1039,
    1040,
    1041,
    1042,
    1043,
    1044,
    1045,
    1046,
    1047,
    1048,
    1049,
    1050,
    1051,
    1052,
    1053,
    1054,
    1055,
    1056,
    1057,
    1058,
    1059,
    1060,
    1061,
    1062,
    1063,
    1064,
    1065,
    1066,
    1067,
    1068,
    1069,
    1070,
    1071,
    1072,
    1073,
    1074,
    1075,
    1076,
    1077,
    1078,
    1079,
    1080,
    1081,
    1082,
    1083,
    1084,
    1085,
    1086,
    1087,
    1088,
    1089,
    1090,
    1091,
    1092,
    1093,
    1094,
    1095,
    1096,
    1097,
    2001,
    2002,
    2003,
    2004,
    2006,
    2007,
    2008,
    2009,
    2010,
    2011,
    2012,
    2013,
    2015,
    2016,
    2019,
    2021,
    2022,
    2023,
    2025,
    2026,
    2027,
    2029,
    2030,
    2031,
    2032,
    2033,
    2034,
    2035,
    2036,
    2037,
    2039,
    2040,
    2041,
    2044,
    2045,
    2046,
    2047,
    2048,
    2051,
    2052,
    2053,
    2054,
    2055,
    2056,
    2057,
    2058,
    2059,
    2060,
    2061,
    2063,
    2065,
    2066,
    2067,
    2068,
    2069,
    2070,
    2071,
    2072,
    2073,
    2074,
    2076,
    2077,
    2078,
    2079,
    2081,
    2082,
    2083,
    2084,
    2085,
    2086,
    2087,
    2088,
    2090,
    2091,
    2092,
    2093,
    2094,
    2095,
    2096,
    2097,
    2098,
    2099,
    2100,
    2101,
    2102,
    2103,
    2104,
    2105,
    2106,
    2107,
    2108,
    2109,
    2110,
    2111,
    2112,
    2113,
    2114,
    2115
  ],
  "kammer197": [
    3001,
    3002,
    3003,
    3004,
    3005,
    3006,
    3007,
    3008,
    3009,
    3010,
    3011,
    3012,
    3013,
    3014,
    3015,
    3016,
    3017,
    3018,
    3019,
    3020,
    3021,
    3022,
    3023,
    3024,
    3025,
    3026,
    3027,
    3028,
    3029,
    3030,
    3031,
    3032,
    3033,
    3034,
    3035,
    3036,
    3037,
    3038,
    3039,
    3040,
    3041,
    3042,
    3043,
    3044,
    3045,
    3046,
    3047,
    3048,
    3049,
    3050,
    3051,
    3052,
    3053,
    3054,
    3055,
    3056,
    3057,
    3058,
    3059,
    3060,
    3061,
    3062,
    3063,
    3064,
    3065,
    3066,
    3067,
    3068,
    3069,
    3070,
    3071,
    3072,
    3073,
    3074,
    3075,
    3076,
    3077,
    3078,
    3079,
    3080,
    3081,
    3082,
    3083,
    3084,
    3085,
    3086,
    3087,
    3088,
    3089,
    3090,
    3091,
    3092,
    3093,
    3094,
    3095,
    3096,
    3097,
    3098,
    3099,
    3100,
    3101,
    3102,
    3103,
    3104,
    3105,
    3106,
    3107,
    3108,
    3109,
    3110,
    3111,
    3112,
    3113,
    3114,
    3115,
    3116,
    3117,
    3118,
    3119,
    3120,
    3121,
    3122,
    3123,
    3124,
    3125,
    3126,
    3127,
    3128,
    3129,
    3130,
    3131,
    3132,
    3133,
    3134,
    3135,
    3136,
    3137,
    3138,
    3139,
    3140,
    3141,
    3142,
    3143,
    3144,
    3145,
    3146,
    3147,
    3148,
    3149,
    3150,
    3151,
    3152,
    3153,
    3154,
    3155,
    3156,
    3157,
    3158,
    3159,
    3160,
    3161,
    3162,
    3163,
    3164,
    3165,
    3166,
    3167,
    3168,
    3169,
    3170,
    3171,
    3172,
    3173,
    3174,
    3175,
    3176,
    3177,
    3178,
    3179,
    3180,
    3181,
    3182,
    3183,
    3184,
    3185,
    3186,
    3187,
    3188,
    3189,
    3190,
    3191,
    3192,
    3193,
    3194,
    3195,
    3196,
    3197
  ]
};

/** @type {Record<string, SachkundeQuestion[]>} Zur Laufzeit aufgelöste Kataloge. */
// Löst die Pool-IDs für die bisherige synchrone Datenladung in Referenzen auf dieselben Frageobjekte auf.
window.LHUNDG_DATA = Object.fromEntries(
  Object.entries(window.LHUNDG_POOLS)
    .map(([key, ids]) => {
      const byId = new Map(window.LHUNDG_QUESTIONS.map(question => [question.id, question]));  // Ordnet stabile Frage-IDs den Originalobjekten für die Poolreferenzen zu.
      return [key, ids.map(id => byId.get(id))];
    })
);

/** @type {Record<string, number[]>} Bildbreite und -höhe zur Vermeidung von Layoutsprüngen. */
// Bekannte Bildmaße reservieren den benötigten Platz vor dem Laden der Aufgabenabbildungen.
window.LHUNDG_IMAGE_SIZES = {
  "assets/sources/rhein97/13-wide.svg": [800, 165],
  "assets/sources/koeln/a5-wide.svg": [878, 135],
  "assets/sources/koeln/a2-wide.svg": [1010, 159],
  "assets/questions/regional/aufgabe-030f940fed1344203feb.svg": [782, 336],
  "assets/questions/regional/aufgabe-3fef1c19dc1ed3e7c16a.svg": [510, 286],
  "assets/questions/q006.svg": [
    509,
    310
  ],
  "assets/questions/q026.svg": [
    420,
    281
  ],
  "assets/questions/q056.svg": [
    368,
    347
  ],
  "assets/questions/q016-1.svg": [
    510,
    262
  ],
  "assets/questions/q075.svg": [
    515,
    185
  ],
  "assets/questions/q046.svg": [
    493,
    250
  ],
  "assets/questions/q065.svg": [
    407,
    340
  ],
  "assets/sources/koeln/a7-v2.svg": [
    162,
    128
  ],
  "assets/sources/koeln/a5-v2.svg": [
    527,
    270
  ],
  "assets/sources/koeln/a2-v2.svg": [
    505,
    318
  ],
  "assets/sources/koeln/a8-v2.svg": [
    200,
    181
  ],
  "assets/sources/koeln/a3-v2.svg": [
    556,
    156
  ],
  "assets/sources/rhein97/88-v2.svg": [
    695,
    175
  ],
  "assets/sources/rhein97/92-v2.svg": [
    655,
    188
  ],
  "assets/sources/rhein97/13-v2.svg": [
    480,
    330
  ],
  "assets/sources/rhein97/21-v2.svg": [
    168,
    160
  ]
};

/** Alternative einreihige Darstellungen derselben nummerierten Zeichnungen. */
window.LHUNDG_IMAGE_WIDE = {
  "assets/sources/koeln/a2-v2.svg": "assets/sources/koeln/a2-wide.svg",
  "assets/sources/koeln/a5-v2.svg": "assets/sources/koeln/a5-wide.svg",
  "assets/sources/rhein97/13-v2.svg": "assets/sources/rhein97/13-wide.svg"
};

/** Gemeinsame Beschreibungen der sechs Körperhaltungen in beiden Bildformaten. */
const postureFeatureDescriptions = [
  "Bild 1 – Ohren: aufgerichtet und nach vorne gerichtet. Maul: geschlossen. Körper: aufrechter Stand, der Kopf ist angehoben. Rute: hängt locker nach unten.",
  "Bild 2 – Ohren: nach hinten gelegt. Maul: geöffnet, die Zähne sind sichtbar. Körper: nach vorne gestreckt und angespannt, die Beine sind gebeugt. Rute: etwa waagerecht nach hinten gestreckt.",
  "Bild 3 – Ohren: aufgerichtet. Maul: geöffnet. Körper: die Vorderbeine liegen tief am Boden, das Hinterteil bleibt oben. Rute: hängt am Hinterteil nach unten.",
  "Bild 4 – Ohren: aufgerichtet. Maul: geschlossen. Körper: aufrechter, ruhiger Sitz. Rute: liegt locker auf dem Boden.",
  "Bild 5 – Ohren: seitlich am Boden. Maul: geschlossen, die Schnauze zeigt nach oben. Körper: Rückenlage mit angewinkelten und angehobenen Beinen. Rute: liegt seitlich am Boden.",
  "Bild 6 – Ohren: nach hinten gelegt. Maul: geschlossen, der Kopf ist tief gesenkt. Körper: stark gekrümmt, die Beine sind gebeugt. Rute: eng nach unten und zwischen die Hinterbeine gezogen; sie ist teilweise vom Körper verdeckt."
];

/** Gemeinsame Erläuterungen zur Rutenhaltung, unabhängig von Quelle und Bildformat. */
const tailFeatureDescriptions = [
  'Aufmerksamkeit: Die Rute ist aufrecht und deutlich über Rückenhöhe gerichtet.',
  'Drohend (Zuordnung in dieser Aufgabe): Die Rute liegt etwa auf Rückenhöhe oder bildet eine Linie mit dem Rücken.',
  'Normalhaltung: Die Rute hängt bei entspannter Haltung locker nach unten.',
  'Demut (Beschwichtigung oder Unsicherheit): Die Rute hängt nach unten und wird nah am Körper getragen.',
  'Angst: Die Rute ist deutlich zwischen die Hinterbeine gezogen. Das ist ein starkes Anzeichen für Angst.'
];

/** Bildmerkmale in Prozent der Abbildungsfläche: Mitte, Radien und sichtbare Beobachtung. */
window.LHUNDG_IMAGE_FEATURES = {
  'assets/questions/q006.svg': [
    [83, 13, 8, 11, 'Ohren: hoch und nach vorn gerichtet.'],
    [92, 29, 7, 9, 'Lefzen: angehoben, die Zähne werden sichtbar.'],
    [13, 29, 12, 12, 'Rute: nahezu waagerecht nach hinten gestreckt.']
  ],
  'assets/questions/q016-1.svg': [
    [81, 19, 9, 8, 'Ohren: weit nach hinten gelegt.'],
    [93, 34, 6, 12, 'Lefzen: Maul geöffnet, Zähne sichtbar.'],
    [14, 14, 13, 7, 'Rute: gerade und etwa auf Rückenhöhe.']
  ],
  'assets/questions/q026.svg': [
    [79, 45, 10, 10, 'Ohren: rückwärts eng an den Kopf gelegt.'],
    [91, 67, 8, 12, 'Kopf und Fang: tief unterhalb der Schulter.'],
    [13, 62, 12, 16, 'Rute: eng nach unten geführt und an die Hinterhand gezogen.']
  ],
  'assets/questions/q046.svg': [
    [74, 31, 10, 9, 'Ohren: nach hinten angelegt.'],
    [91, 27, 8, 10, 'Maul: geschlossen; der Kopf ist nach vorne und leicht nach oben gestreckt.'],
    [7, 51, 6, 22, 'Rute: hängt locker neben dem Hinterteil nach unten.'],
    [51, 55, 22, 24, 'Körperhaltung: Die Vorderbeine sind tief gebeugt und der Brustkorb ist nah am Boden. Das Hinterteil bleibt höher.']
  ],
  'assets/questions/q056.svg': [
    [77, 29, 8, 14, 'Ohren: deutlich aufgerichtet.'],
    [91, 43, 7, 9, 'Lefzen: am Fang hochgezogen.'],
    [14, 21, 12, 18, 'Rute: steil aufgerichtet und gebogen. Eine hohe Rute kann auf Erregung oder Anspannung hindeuten, beweist aber weder Unsicherheit noch Selbstsicherheit.']
  ],
  'assets/questions/q065.svg': [
    [80, 14, 8, 11, 'Ohren: aufgerichtet, ohne enges Anlegen.'],
    [91, 26, 7, 7, 'Fang: geschlossen, ohne sichtbares Zähnefletschen.'],
    [10, 63, 8, 15, 'Rute: locker nach unten getragen.']
  ],
  'assets/questions/q075.svg': [
    [90, 50, 8, 18, 'Ohren: seitlich nach hinten gelegt.'],
    [84, 28, 8, 12, 'Fang: geschlossen, Kopf nach oben und hinten gedreht.'],
    [8, 82, 7, 12, 'Rute: flach am Boden. Beurteile sie zusammen mit der Rückenlage und den angewinkelten Läufen.']
  ],
  'assets/sources/koeln/a2-v2.svg': [
    [16.83, 25.94, 7.23, 11.16, postureFeatureDescriptions[0], [[8.71, 6.76, 1.98, 3.77], [6.14, 11.32, 1.88, 2.2], [26.63, 30.5, 2.18, 6.6]]],
    [49.7, 20.75, 8.12, 10.69, postureFeatureDescriptions[1], [[41.09, 13.52, 2.57, 2.36], [37.52, 16.98, 1.98, 2.36], [60.0, 15.09, 4.36, 2.04]]],
    [85.84, 21.23, 6.63, 11.79, postureFeatureDescriptions[2], [[77.13, 19.65, 2.08, 3.77], [75.05, 25.47, 2.18, 3.3], [96.24, 23.11, 1.49, 5.82]]],
    [17.52, 75.79, 5.45, 11.32, postureFeatureDescriptions[3], [[20.89, 56.76, 1.78, 3.62], [24.46, 59.91, 1.58, 2.2], [10.5, 86.32, 3.27, 1.89]]],
    [52.57, 71.38, 8.81, 8.18, postureFeatureDescriptions[4], [[38.32, 79.25, 2.48, 2.36], [38.71, 73.74, 1.78, 3.14], [62.67, 79.09, 1.78, 1.89]]],
    [84.85, 69.97, 8.12, 14.31, postureFeatureDescriptions[5], [[76.24, 68.4, 2.77, 2.67], [70.89, 76.57, 2.18, 2.67], [92.77, 77.04, 2.97, 5.82]]]
  ],
  'assets/sources/koeln/a2-wide.svg': [
    [8.42, 51.89, 3.61, 22.33, postureFeatureDescriptions[0], [[4.36, 13.52, 0.99, 7.55], [3.07, 22.64, 0.94, 4.4], [13.32, 61.01, 1.09, 13.21]]],
    [24.85, 41.51, 4.06, 21.38, postureFeatureDescriptions[1], [[20.54, 27.04, 1.29, 4.72], [18.76, 33.96, 0.99, 4.72], [30.0, 30.19, 2.18, 4.09]]],
    [42.92, 42.45, 3.32, 23.58, postureFeatureDescriptions[2], [[38.56, 39.31, 1.04, 7.55], [37.52, 50.94, 1.09, 6.6], [48.12, 46.23, 0.74, 11.64]]],
    [58.76, 51.57, 2.72, 22.64, postureFeatureDescriptions[3], [[60.45, 13.52, 0.89, 7.23], [62.23, 19.81, 0.79, 4.4], [55.25, 72.64, 1.63, 3.77]]],
    [76.29, 42.77, 4.41, 16.35, postureFeatureDescriptions[4], [[69.16, 58.49, 1.24, 4.72], [69.36, 47.48, 0.89, 6.29], [81.34, 58.18, 0.89, 3.77]]],
    [92.43, 39.94, 4.06, 28.62, postureFeatureDescriptions[5], [[88.12, 36.79, 1.39, 5.35], [85.45, 53.14, 1.09, 5.35], [96.39, 54.09, 1.49, 11.64]]]
  ],
  'assets/sources/koeln/a3-v2.svg': [
    [16, 23, 7, 18, 'Bild 1: Die Ohren ragen deutlich nach oben.'],
    [45, 51, 9, 21, 'Bild 2: Der Fang ist weit geöffnet und die Ohren weisen nach hinten.'],
    [88, 30, 9, 14, 'Bild 3: Die Ohren liegen eng am Kopf an. Der Fang bleibt geschlossen.']
  ],
  'assets/sources/koeln/a5-v2.svg': [
    [25.05, 12.59, 3.98, 8.89, tailFeatureDescriptions[0]],
    [55.79, 7.78, 6.64, 4.44, tailFeatureDescriptions[1]],
    [88.24, 19.26, 5.12, 16.67, tailFeatureDescriptions[2]],
    [21.06, 68.89, 3.23, 14.81, tailFeatureDescriptions[3]],
    [53.89, 73.33, 3.8, 7.04, tailFeatureDescriptions[4]]
  ],
  'assets/sources/koeln/a5-wide.svg': [
    [15.03, 25.19, 2.39, 17.78, tailFeatureDescriptions[0]],
    [33.49, 15.56, 3.99, 8.89, tailFeatureDescriptions[1]],
    [52.96, 38.52, 3.08, 33.33, tailFeatureDescriptions[2]],
    [72.67, 37.78, 1.94, 29.63, tailFeatureDescriptions[3]],
    [92.37, 46.67, 2.28, 14.07, tailFeatureDescriptions[4]]
  ],
  'assets/sources/koeln/a7-v2.svg': [
    [66, 27, 19, 12, 'Ohren: deutlich nach hinten ausgerichtet.'],
    [28, 59, 19, 23, 'Fang: weit geöffnet, mit sichtbaren Zähnen.']
  ],
  'assets/sources/koeln/a8-v2.svg': [
    [47, 23, 14, 18, 'Ohren: Sie stehen deutlich nach oben und sind nach vorne gerichtet.'],
    [30, 58, 18, 16, 'Lefzen: angehoben, die Zähne werden sichtbar.']
  ],
  'assets/sources/rhein97/13-v2.svg': [
    [28.54, 13.03, 4.17, 8.79, tailFeatureDescriptions[0]],
    [55.42, 9.09, 9.17, 4.24, tailFeatureDescriptions[1]],
    [91.46, 20.0, 6.04, 16.06, tailFeatureDescriptions[2]],
    [23.54, 69.09, 3.96, 14.85, tailFeatureDescriptions[3]],
    [55.42, 73.03, 5.0, 7.27, tailFeatureDescriptions[4]]
  ],
  'assets/sources/rhein97/13-wide.svg': [
    [17.12, 26.06, 2.5, 17.58, tailFeatureDescriptions[0]],
    [33.25, 18.18, 5.5, 8.48, tailFeatureDescriptions[1]],
    [54.87, 40.0, 3.62, 32.12, tailFeatureDescriptions[2]],
    [74.12, 38.18, 2.38, 29.7, tailFeatureDescriptions[3]],
    [93.25, 46.06, 3.0, 14.55, tailFeatureDescriptions[4]]
  ],
  'assets/sources/rhein97/21-v2.svg': [
    [66, 27, 19, 12, 'Ohren: deutlich nach hinten ausgerichtet.'],
    [28, 59, 19, 23, 'Fang: weit geöffnet, mit sichtbaren Zähnen.']
  ],
  'assets/sources/rhein97/88-v2.svg': [
    [12, 29, 8, 22, 'Bild A: Die Ohren sind aufgerichtet und nach vorne gerichtet. Der Hund steht aufrecht auf allen vier Beinen, die Rute hängt nach unten.'],
    [56, 25, 11, 17, 'Bild B: Die Ohren sind zurückgelegt, der Fang ist geöffnet und die Zähne sind sichtbar. Der Körper ist abgesenkt, die Beine sind gebeugt und die Rute wird waagerecht getragen. Zusammen sprechen diese Signale für defensives Drohen aus Unsicherheit oder Angst.'],
    [80, 55, 11, 20, 'Bild C: Die Ohren stehen aufrecht, der Fang ist geöffnet. Der Hund senkt den vorderen Teil seines Körpers ab, das Hinterteil bleibt oben. Diese Körperhaltung ist typisch für eine Spielaufforderung.']
  ],
  'assets/sources/rhein97/92-v2.svg': [
    [16.5, 47, 8.5, 19, 'Bild A: Der Hund liegt auf dem Rücken und zeigt den Bauch. Die Beine sind angewinkelt, die Ohren liegen seitlich bzw. am Boden, das Maul ist leicht geöffnet und die Rute liegt neben dem Körper.', [[4.5, 58, 2.8, 7], [5.2, 48, 2.6, 8], [28.8, 60, 3.4, 5]]],
    [51.8, 51, 5, 25, 'Bild B: Der Hund sitzt aufrecht, der Kopf ist erhoben. Die Ohren stehen nach oben, das Maul ist geschlossen und die Rute liegt locker am Boden.', [[53.7, 12, 1.8, 7], [56.6, 21, 2.2, 5], [44.8, 73, 3.4, 5]]],
    [86, 38, 9.5, 28, 'Bild C: Der Hund macht sich klein. Der Rücken ist rund, die Beine sind gebeugt und der Kopf ist gesenkt. Die Ohren sind nach hinten gelegt, am Maul werden Zähne sichtbar. Die Rute wird eng unter dem Körper getragen.', [[72.6, 35, 3.2, 10], [72.1, 53, 3.3, 7], [91, 61, 4.2, 12]]]
  ],
  'assets/questions/regional/aufgabe-030f940fed1344203feb.svg': [
    [49, 24, 48, 21, 'Vergleiche oben Ohren, Fang und Rutenrichtung.'],
    [33, 74, 31, 22, 'Vergleiche unten die Höhe des Kopfes und die Rundung des Rückens.']
  ],
  'assets/questions/regional/aufgabe-3fef1c19dc1ed3e7c16a.svg': [
    [38, 16, 7, 12, 'Bild 1: Die Rute reicht deutlich über den Rücken.'],
    [85, 11, 10, 7, 'Bild 2: Die Rute verläuft etwa auf Rückenhöhe.'],
    [50, 70, 37, 21, 'Vergleiche unten die frei abgesenkte und die eingezogene Rute.']
  ]
};
