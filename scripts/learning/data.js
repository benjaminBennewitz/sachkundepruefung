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
  "prompt": "Welche Zeitspanne bezeichnet der Katalog als Welpenalter?",
  "answers": {
    "A": "Das gesamte erste Lebensjahr.",
    "B": "Die Zeit von der Geburt bis zum ungefähren Ende der frühen Sozialisierungsphase, hier mit zwölf bis etwa sechzehn Wochen angesetzt.",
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
  "topics": ["Haltung und Pflege"],
  "prompt": "Worauf muss man bei der Auswahl eines Maulkorbs achten?",
  "answers": {
    "A": "Ein Maulkorb muss bequem sitzen und darf nicht in die Augen rutschen. An das Tragen muss der Hund in kleinen Schritten über mehrere Wochen gewöhnt werden.",
    "B": "Für längere Tragezeiten von mehr als wenigen Minuten muss gewährleistet sein, dass der Hund problemlos mit geöffnetem Maul hecheln und bei Bedarf trinken kann.",
    "C": "Für einen kurzfristigen Gebrauch von wenigen Minuten kann eine enge Maulschlaufe aus weichem Material, mit der der Hund das Maul einfach nicht mehr aufmachen kann, akzeptabel sein.",
    "D": "Bei Hunden, bei denen wirklich eine Verletzungsgefahr von anderen besteht, muss ein Maulkorb besondere Sicherheitskriterien erfüllen. Er muss so befestigt werden können, dass der Hund ihn nicht abstreifen kann und das Material und die Verarbeitung des Maulkorbs müssen besonders stabil sein."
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
  "prompt": "Welche Veranlagungen zählen im Katalog zum Grundverhalten von Hunden?",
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
  "prompt": "Woran erkennen Sie eine empfehlenswerte Welpenspielgruppe?",
  "answers": {
    "A": "Es dürfen Hunde verschiedener Rassen teilnehmen. Die Gruppengröße beträgt in der Regel maximal 8 Welpen. Es dürfen nur gesunde Hunde bis ca. zur 16. Lebenswoche teilnehmen.",
    "B": "Der/Die Trainer/in bestraft einen Welpen sofort oder erschreckt ihn mit einer Wasserspritze oder anderem, wenn er aggressives Verhalten zeigt, denn die Hunde sollen eine gute Sozialverträglichkeit lernen.",
    "C": "Ängstlichen Welpen wird ein sicherer Rückzugsort beim Halter gewährt und „Grobiane“ liebevoll zu anderen Welpen abgelenkt. Bei sehr ängstlichen Hunden wird in ungestörter Atmosphäre Kontakt mit einem einzelnen passenden Welpen ermöglicht.",
    "D": "Den Welpen werden viele verschiedene Reizsituationen geboten, damit sie „umweltsicher“ werden. Dabei bestimmt das schwächste Glied der Gruppe das Ausmaß der Reize."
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
  "prompt": "Welche Ausrüstung empfiehlt der Katalog, um einen Hund beim Training zu führen?",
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
  "prompt": "Welche Hilfsmittel in der Hundeerziehung sind tierschutzrechtlich bedenklich?",
  "answers": {
    "A": "Stachelhalsbänder und unbegrenzte Zughalsbänder.",
    "B": "Sehr schmale, einschneidende Halsbänder, wie z. B. Ketten, zur Führung an der Leine.",
    "C": "Stromreizgeräte, Geräte mit unangenehmen bis schmerzhaften Ultraschalltönen, Halsbänder mit auslösbarem Sprüh- oder Luftstoß.",
    "D": "Clicker als Ankündigung für eine Belohnung."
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
  "topics": ["Haltung und Pflege"],
  "prompt": "Was kann man über die Pubertätsphase von Hunden sagen?",
  "answers": {
    "A": "In der Pubertätsphase entwickelt sich die Fortpflanzungsfähigkeit von Hunden, das Interesse am anderen Geschlecht nimmt stark zu und das eigene Geschlecht wird vermehrt als Konkurrent betrachtet.",
    "B": "Die Pubertät kann schon ab einem Alter von 5 Monaten einsetzen.",
    "C": "Während der Pubertät sind Hunde häufig unkonzentriert und abgelenkt.",
    "D": "Während der Pubertätsphase sollte man den Hund für unerwünschtes Verhalten und Ungehorsam strikt bestrafen, z.B. durch ein heftiges Schütteln im Nackenfell, denn der Mensch muss sich als Chef durchsetzen."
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
  "prompt": "Darf man Hunde im Wald frei laufen lassen?",
  "answers": {
    "A": "Im Wald dürfen Hunde nur auf Wegen unangeleint mitgeführt werden, sofern nicht eine spezielle Leinenpflicht für das gesamte Gebiet besteht. In Naturschutzgebieten besteht grundsätzlich Leinenpflicht.",
    "B": "Wenn der Hund nur manchmal ein paar Minuten außerhalb des Weges ist, darf man ihn frei laufen lassen, denn in so kurzer Zeit kann ein Hund im Wald keinen Schaden anrichten.",
    "C": "Einen Hund sollte man nur dann frei laufen lassen, wenn man ihn zuverlässig in allen Situationen abrufen kann. Im Wald kann allein das Aufscheuchen von Wild zu Schäden führen. Dies kann durch Stress, das Erschöpfen von Energiereserven und das Flüchten des Wildes über die nächste Straße passieren.",
    "D": "Gemäß dem Landesforstgesetz muss sich jeder, der den Wald betritt, so verhalten, dass die Lebensgemeinschaft Wald und die Bewirtschaftung des Waldes nicht gestört, der Wald nicht gefährdet, beschädigt oder verunreinigt wird. Die Erholung anderer darf nicht unzumutbar beeinträchtigt werden."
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
  "prompt": "Ist es sinnvoll, den Hund mit einem Mikrochip kennzeichnen zu lassen?",
  "answers": {
    "A": "Ja, per Mikrochip kann der Hund immer sicher seinem Besitzer zugeordnet werden. In NRW ist ein Mikrochip für Hunde über 20 kg oder 40 cm vorgeschrieben.",
    "B": "Ja, die Daten eines Mikrochips, der nach den Iso-Richtlinien gefertigt ist, sind auch im Ausland lesbar.",
    "C": "Ja, im Vergleich mit einer Tätowierung hat ein Mikrochip die Vorteile, dass eine Narkose entfällt und der Wundschmerz wesentlich geringer ist.",
    "D": "Nein, es ist nicht sinnvoll, da der Mikrochip gesundheitlich belastend ist."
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
    "C": "Der Katalog rechnet für einen gesunden Hund mit mindestens drei Spaziergängen und insgesamt ungefähr zwei Stunden Auslauf am Tag.",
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
  "prompt": "Warum ist es wichtig, seinen Hund regelmäßig gegen Tollwut impfen zu lassen?",
  "answers": {
    "A": "Die Tollwutimpfung ist gesetzlich vorgeschrieben.",
    "B": "Tollwut ist eine Infektionskrankheit, mit der sich auch Menschen infizieren können.",
    "C": "Eine Tollwutimpfung ist überflüssig. Tollwut kommt in Deutschland überhaupt nicht mehr vor.",
    "D": "Tollwutgeimpfte Hunde stehen gesetzlich besser da als ungeimpfte. Weiterhin ist sie für eine Einreise in viele Länder und Rückreise nach Deutschland vorgeschrieben."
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
  "prompt": "Ein Hund legt seinen Kopf auf den Rücken eines Artgenossen. Als welche Geste wird das hier eingeordnet?",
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
  "prompt": "Ein unbekannter Hund rennt auf dich und dein Kind zu. Welche Reaktion beschreibt der Übungsbogen?",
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
  "prompt": "Welchen ungefähren Endzeitraum nennt diese Vorlage für die frühe Sozialisierungsphase eines Welpen?",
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
  "prompt": "Ab wann sollte man mit einem Welpen eine Welpenspielgruppe besuchen?",
  "answers": {
    "A": "So früh wie möglich. Welpen brauchen nicht nur sozialkompetente Althunde, sondern auch gleichaltrige Hunde zum Spielen, um ein möglichst gutes Sozialverhalten zu lernen. Ca. 3-4 Tage nach der Übernahme kann man mit einem gesunden Welpen eine Welpenspielgruppe besuchen.",
    "B": "Ab dem vierten Lebensmonat, sofern der Welpe alle notwendigen Impfungen bekommen hat. Vorher sollte man auf keinen Fall den Welpen an andere Hunde heranlassen, um jegliches Infektionsrisiko zu vermeiden. Denn angemessenes Sozialverhalten ist Hunden angeboren, sodass ein Meiden von Kontakten in dem Alter kein Problem ist.",
    "C": "Gar nicht, weil langes oder rauhes Welpenspiel den Gelenken schadet.",
    "D": "Wenn der Welpe mit mindestens einem anderen Hund täglichen Kontakt hat, gar nicht, weil dieser Kontakt dem Hund für eine optimale Entwicklung reicht."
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
  "prompt": "Ist die Kastration in Deutschland erlaubt?",
  "answers": {
    "A": "Ja, aber nur aus medizinischen Gründen, zur Verhinderung der unkontrollierten Fortpflanzung oder wenn die Kastration zur weiteren Haltung notwendig ist.",
    "B": "Nein, die Kastration ist durch das Tierschutzgesetz grundsätzlich ohne jede Ausnahme verboten.",
    "C": "Ja, aber nur wenn im Einzelfall die Vor- und Nachteile sorgfältig abgewogen werden und die Kastration zugunsten des Wohlbefindens des Hundes vorgenommen wird.",
    "D": "Ja, aber erst ab einem Alter von einem Jahr und nur aus medizinischen Gründen."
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
  "prompt": "Führt eine Kastration des Rüden immer zur Verminderung der Aggression gegenüber anderen Rüden?",
  "answers": {
    "A": "Uneingeschränkt ja.",
    "B": "Grundsätzlich nein.",
    "C": "Nicht immer. Durch eine Kastration wirkt ein Rüde nicht mehr als Konkurrent auf andere Rüden und löst dadurch weniger aggressives Verhalten anderer Rüden aus. Zusätzlich kann ihm selbst das Streiten weniger wichtig werden. Es beeinflusst aber nicht sein erlerntes Sozialverhalten.",
    "D": "Nur wenn männliche Hormone die Ursache für das aggressive Verhalten sind."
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
  "prompt": "Was ist ein Kopfhalfter für Hunde und was muss man bei der Verwendung berücksichtigen?",
  "answers": {
    "A": "Ein Kopfhalfter ist ein spezieller Maulkorb, der dauerhaft das Maul des Hundes zusammenzieht, sodass er es nicht mehr aufmachen und beißen kann.",
    "B": "Ein Kopfhalfter ähnelt einem Pferdehalfter, aber um die Schnauze ist eine flexible Schlaufe mit einem Ring für die Leine am unteren Ende. Es wird am sichersten mit einer Doppelleine verwendet. Der kleinere Haken der Leine wird am Kopfhalfter befestigt, der größere Haken am Halsband oder Brustgeschirr. Der Hund kann über das Kopfhalfter schmerzfrei gelenkt werden.",
    "C": "An ein Kopfhalfter muss ein Hund schrittweise gewöhnt werden. Der/die Halter/in sollte mit professioneller Anleitung das sichere Führen des Hundes an einem Kopfhalfter erlernen.",
    "D": "Mit einem Kopfhalfter muss ein Hund hecheln können. Es darf sich nicht schmerzhaft zusammenziehen und nicht in die Augen rutschen. Man muss auf eine sanfte Führung achten, um die Halswirbelsäule nicht zu belasten."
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
  "prompt": "Welche Vorteile bietet die Verwendung eines Kopfhalfters zusätzlich zum Halsband oder Brustgeschirr?",
  "answers": {
    "A": "Man kann mit Hilfe des Kopfhalfters den Kopf des Hundes sanft lenken und kontrollieren.",
    "B": "Es bietet keine Vorteile. Im Gegenteil, die Verletzungsgefahr von Nase und Halswirbelsäule ist erheblich.",
    "C": "Das Kräfteverhältnis zwischen Mensch und Hund wird zugunsten des Menschen verschoben.",
    "D": "Keine, es hat den Nachteil, dass der zur Erziehung des Hundes notwendige Leinenruck nicht mehr ausgeführt werden kann."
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
  "prompt": "Gibt es Dinge, die man prophylaktisch tun kann, damit der Hund gesund bleibt?",
  "answers": {
    "A": "Ja. Der Hund sollte z.B. regelmäßig geimpft und entwurmt werden.",
    "B": "Ja, man sollte den ganzen Körper z.B. beim Streicheln täglich genau anschauen, um Veränderungen oder Parasitenbefall sofort zu erkennen.",
    "C": "Ja, man sollte den Hund regelmäßig bei dem/der Tierarzt/ärztin vorstellen, um Erkrankungen frühzeitig erkennen zu können.",
    "D": "Ja, einmal wöchentlich sollte man den Hund baden."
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
  "prompt": "Welche Hilfsmittel können bei Problemen mit der Leinenführigkeit hilfreich sein?",
  "answers": {
    "A": "unbegrenzte Zughalsbänder.",
    "B": "Kopfhalfter ohne einschnürende Zugwirkung.",
    "C": "Brustgeschirre, bei denen man die Leine vorne an der Brust des Hundes einhakt (sog. Hareness Geschirre). Dies ist nur sinnvoll bei Hunden, die daran nicht so sehr ziehen, dass das Geschirr ständig stark das Vorderbein nach vorne drückt.",
    "D": "Halsband mit einer Leine, an der man gut rucken kann."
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
  "prompt": "In welchem Bereich liegt die normale Körpertemperatur des Hundes?",
  "answers": {
    "A": "Im After gemessen ca. 38 °C.",
    "B": "Im After gemessen ca. 36 °C.",
    "C": "Solange die Nase kühl und feucht ist, hat der Hund kein Fieber. Fiebermessen ist dann nicht notwendig.",
    "D": "Ab einer Temperatur von 39,3 °C hat ein erwachsener Hund Fieber."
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
  "prompt": "Was sind sinnvolle Maßnahmen, um den Umgang von Kindern und Hunden sicherer zu gestalten?",
  "answers": {
    "A": "Man muss den Hund beobachten, ob er beim Umgang mit den Kindern wirklich entspannt und zufrieden ist und ihn im Zweifelsfall „retten“.",
    "B": "Wenn ein Hund einen Maulkorb aufhat, kann man ihn immer zwischen Kindern laufen lassen. Denn dann ist sichergestellt, dass der Hund die Kinder nicht verletzten kann.",
    "C": "Hunde, die unsicher oder ängstlich im Umgang mit Kindern sind, sollten an der Leine gehalten werden. Dabei muss Sorge dafür getragen werden, dass genügend Abstand zu den Kindern eingehalten werden kann, damit der Hund sich wohl fühlen kann. Bei Hunden mit Problemen mit Kindern kann die Gewöhnung an einen Maulkorb eine sinnvolle zusätzliche Sicherungsmaßnahme sein.",
    "D": "Solange nicht wirklich klar ist, wie gut ein Hund mit Kindern einer bestimmten Altersklasse zurechtkommt, muss der Halter immer dichter am Hund als das Kind sein, um im Notfall dazwischen zu stehen. Dabei geht es sowohl darum, dass sich der Hund in nicht freundlicher Absicht dem jeweiligen Kind nähern könnte, als auch darum, dass sich das Kind unabsichtlich bedrohlich dem Hund nähern könnte."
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
  "prompt": "Was hat es zu bedeuten, wenn ein Hund seinen Knochen oder Spielzeug nicht abgeben will?",
  "answers": {
    "A": "Es handelt sich um einen Hund, dem die Ressource Knochen oder Spielzeug besonders wichtig ist, sodass er über positive Bestärkung lernen muss, Dinge gerne abzugeben.",
    "B": "Ein Hund verteidigt nur seinen Knochen oder Spielzeug gegen Menschen, die er nicht als Rudelführer anerkennt.",
    "C": "Hunde, die Spielzeug oder Knochen gegen Menschen verteidigen, wollen damit beweisen, dass sie dem Menschen übergeordnet sind.",
    "D": "Es kann sich um einen Hund handeln, der bereits dafür bestraft wurde, wenn er etwas nicht hergeben wollte. Dies führt oft dazu, dass ein Hund sich aus Angst vor Strafen dazu genötigt sieht, noch aggressiver zu reagieren."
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
  "prompt": "Geben Sie die Dauer der Trächtigkeit einer Hündin an.",
  "answers": {
    "A": "3 Monate.",
    "B": "Je nach Rasse zwischen vier Wochen und zwei Monaten.",
    "C": "9 Monate.",
    "D": "57 – 63 Tage."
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
  "prompt": "Wann werden die meisten Hündinnen das erste Mal läufig?",
  "answers": {
    "A": "Wenn sie ausgewachsen sind.",
    "B": "Zwischen 6 und 12 Monaten.",
    "C": "Frühestens mit 18 Monaten.",
    "D": "Wenn man sie von Junghundefutter auf Erwachsenennahrung umstellt."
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
  "prompt": "Was sind sinnvolle Maßnahmen bei einem hyperaktiven Hund?",
  "answers": {
    "A": "Man überprüft das Ausmaß an Beschäftigung, das man seinem Hund täglich bietet, ob es zu wenig oder zu viel ist. Ein besonders aktiver Hund kann bis zu drei Stunden täglich Auslauf benötigen.",
    "B": "Man schickt den Hund zu Hause immer wieder strikt auf seinen Platz und zwingt ihn dort liegen zu bleiben, damit er lernt, sich ruhig zu verhalten.",
    "C": "Man schenkt dem Hund zu Hause immer dann ruhige Aufmerksamkeit, wenn er sich ruhig verhält. Zu einer gemeinsamen Beschäftigung zu Hause fordert man den Hund nur dann auf, wenn er sich gerade ruhig verhält und keine Aufmerksamkeit fordert.",
    "D": "Man findet ein Hobby im Hundesport oder einer Hundeschule, das dem Hund und einem selbst Spaß macht."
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
  "prompt": "In welcher Form sollte man dem Hund das Fressen darreichen?",
  "answers": {
    "A": "Unbedingt zweimal täglich im Napf, zwischendurch darf der Hund nichts bekommen.",
    "B": "Futter muss immer zur freien Verfügung bereitstehen, denn alle Hunde wissen selbst am besten wie viel sie brauchen.",
    "C": "Hunde brauchen weder feste Fütterungszeiten noch einen festen Fütterungsort. Man kann das gesamte Futter auch in Form von Belohnungshäppchen verfüttern, wenn man es möchte oder zum Training braucht.",
    "D": "Das Futter kann man sehr gut nutzen, um den Hund dafür Übungen machen zu lassen. Denn „Leistung wird bezahlt“."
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
  "prompt": "Was sind häufige Ursachen für die Entstehung eines Angstproblems?",
  "answers": {
    "A": "Schlechte Erfahrungen, besonders, wenn sie in der Welpenzeit stattgefunden haben oder eine einmalige besonders schockierende schlechte Erfahrung.",
    "B": "Mangelnde Erfahrungen = Sozialisations- und Habituationsdefizite.",
    "C": "Schmerzen sind die häufigste körperliche Ursache für die Entstehung oder Verschlechterung von Verhaltensproblemen.",
    "D": "Liebevoller und eindeutiger Umgang mit dem Hund, der seine Bedürfnisse und Möglichkeiten berücksichtigt."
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
  "prompt": "Man ertappt zwei Hunde beim Deckakt in der Phase des „Hängens“. Was kann man tun?",
  "answers": {
    "A": "Man sollte den Rüden so schnell wie möglich von der Hündin wegreißen, wenn kein Nachwuchs erwünscht ist.",
    "B": "Man kann in diesem Moment nichts mehr tun. Die Dinge nehmen ihren Lauf. Man sollte danach so schnell wie möglich, innerhalb der nächsten zwei Tage, mit dem/der Tierarzt /ärztin über bestehende Möglichkeiten beraten.",
    "C": "Man sollte die Hunde schnellstmöglich mit kaltem Wasser übergießen, um den Deckakt zu unterbinden und eine Trächtigkeit zu verhindern.",
    "D": "Man darf die Tiere auf keinen Fall trennen, weil sie schwere Verletzungen an den Geschlechtsorganen bekommen würden. Man muss die gesamte Dauer des Deckaktes, also auch die Zeit des „Hängens“ abwarten."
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
  "prompt": "Gibt es beim Üben mit einem ängstlichen Hund besondere Dinge zu bedenken?",
  "answers": {
    "A": "Hunde können nur lernen, wenn sie entspannt sind und keine Angst haben.",
    "B": "Man muss darauf achten, keine bedrohlichen Gesten in den Übungen zu verwenden.",
    "C": "Mit einem ängstlichen Hund sollte man lieber gar nicht trainieren, weil er aus Angst beißen könnte.",
    "D": "Mit einem ängstlichen Hund kann man trainieren, wie mit jedem anderen auch."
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
  "prompt": "Was versteht man unter dem Begriff Scheinträchtigkeit der Hündin?",
  "answers": {
    "A": "Es gibt eine normale hormonelle Scheinträchtigkeit im Anschluss an die deckbereiten Tage einer Läufigkeit, unter der eine Hündin aber nicht leidet. Sie ist unproblematisch und klingt von allein wieder ab.",
    "B": "Hündinnen leiden oft an einer krankhaften Scheinträchtigkeit, die extrem verzögert oder gar nicht abklingt. In dem Fall ist tiermedizinische Hilfe nötig.",
    "C": "Bei einer Scheinträchtigkeit sind mögliche Symptome Anschwellen des Gesäuges mit oder ohne Milchfluss, Sammeln und Behüten von Spielzeug, Lustlosigkeit und Stimmungsschwankungen. Es gibt Hündinnen, die so starke Symptome einer Scheinträchtigkeit haben, dass sie darunter leiden.",
    "D": "Eine Scheinträchtigkeit bei Hündinnen tritt nur nach einer misslungenen Bedeckung auf."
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
  "prompt": "Welche Zeitspanne setzt der Katalog als Richtwert an, damit die Belohnung unmittelbar der gerade gezeigten Handlung folgt?",
  "answers": {
    "A": "Möglichst direkt, nach dem angegebenen Maßstab innerhalb von etwa ein bis zwei Sekunden.",
    "B": "Ein Abstand von bis zu fünf Sekunden wird als gleich gut angegeben.",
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
  "prompt": "Woran erkennen Sie die Läufigkeit einer Hündin?",
  "answers": {
    "A": "Erste Anzeichen können sein, dass Hündinnen plötzlich sehr zum Streunen und Ungehorsam neigen und gereizter gegenüber anderen Hündinnen reagieren können.",
    "B": "Sie setzt häufiger als sonst Urin ab.",
    "C": "Sie hat Durchfall.",
    "D": "Sie blutet aus der Scheide."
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
  "prompt": "Wie kann man vermeiden, dass der Hund durch Strafen das Vertrauen in seinen Besitzer verliert?",
  "answers": {
    "A": "Wenn man Ignorieren in geeigneten Situationen als Methode anwendet.",
    "B": "Wenn das Unerwünschte, das der Hund gerne tun würde, für ihn erfolglos bleibt oder keinen Spaß macht, wie z. B. ein Bitterstoff auf einem Möbel, das der Hund ankauen möchte.",
    "C": "Wenn man eine Rappeldose oder Wasserspritze verwendet, verbindet der Hund diese Strafe nie mit seinem Besitzer.",
    "D": "Beim Schütteln am Nackenfell, denn eine Hündin maßregelt auf diese Art und Weise auch ihre Welpen."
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
  "topics": ["Gesundheit"],
  "prompt": "Die Magendrehung ist eine lebensgefährliche Erkrankung. Kreuzen Sie die passenden Aussagen an.",
  "answers": {
    "A": "Eine Magendrehung tritt hauptsächlich bei großen Hunderassen auf.",
    "B": "Hunde sollten direkt nach dem Fressen möglichst eine Ruhepause von zwei Stunden einhalten.",
    "C": "Hunde sollen direkt nach dem Fressen laufen, um schneller verdauen zu können.",
    "D": "Die meisten Hunde profitieren von zwei bis drei Mahlzeiten am Tag."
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
  "prompt": "Welche Nebenwirkungen kann die Kastration einer Hündin hervorrufen?",
  "answers": {
    "A": "Kastrierte Hündinnen werden immer dick.",
    "B": "Hündinnen werden in aller Regel durch die Kastration ängstlich oder aggressiv.",
    "C": "Fellveränderungen können auftreten.",
    "D": "Ein sehr kleiner Prozentsatz der kastrierten Hündinnen wird inkontinent, was im Großteil der Fälle erfolgreich medikamentell behandelt werden kann."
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
  "prompt": "Muss man auf die Zahngesundheit seines Hundes achten?",
  "answers": {
    "A": "Hunde können Probleme mit dem Zahnfleisch und den Zähnen bekommen, was zu erheblichen Leiden, Schmerzen und sogar Folgeschäden an Organen führen kann.",
    "B": "Nur, wenn der Hund beginnt aus dem Maul zu riechen, kann man sich überlegen, ob man etwas unternehmen möchte.",
    "C": "Bei Hunden sind die Zähne von Natur aus gesund, wenn man ihnen regelmäßig etwas zum Kauen gibt.",
    "D": "Häufig merkt man erst, wenn der Hund weniger kaut, schlechter frisst oder aus dem Maul riecht, dass Probleme bestehen. Daher sollte man regelmäßig Zähne und Zahnfleisch kontrollieren bzw. kontrollieren lassen, um größeren Schäden vorzubeugen."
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
  "prompt": "Was ist beim Verfüttern von Geflügel zu beachten?",
  "answers": {
    "A": "Hunde sollten generell keine Anteile von Geflügel bekommen.",
    "B": "Geflügelknochen splittern leicht und können Verletzungen im Verdauungsapparat verursachen.",
    "C": "Hunde sollten kein rohes Geflügelfleisch bekommen, da damit Salmonellen übertragen werden können. Auch Einfrieren tötet die Durchfall verursachenden Salmonellen nicht ab.",
    "D": "Beim Verfüttern von Geflügel muss nichts Besonderes beachtet werden."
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
  "prompt": "Was lässt sich über Schmerzen beim Hund sagen?",
  "answers": {
    "A": "Akute Schmerzen zeigen viele Hunde durch Aufjaulen. Chronische Schmerzen lassen sich hingegen oftmals schwer erkennen. Sie können sich durch ruhigeres Verhalten oder Auftreten oder Verschlechterung von Verhaltensproblemen zeigen.",
    "B": "Schmerzen müssen beim Hund gemäß dem Tierschutzgesetz medizinisch behandelt werden.",
    "C": "Chronische Schmerzen betreffen oft die Zähne, die Ohren, Magen und Darm und das Skelettsystem.",
    "D": "Schmerzen sind der häufigste Auslöser oder Verstärker für Verhaltensprobleme, wie Angst und Aggression."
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
  "prompt": "Wie kann man einem Hund klar machen, dass ein bestimmtes Verhalten unerwünscht ist?",
  "answers": {
    "A": "Wenn man laut schimpft, weiß der Hund, dass man mit seinem Verhalten nicht zufrieden ist und wird es nicht wieder zeigen.",
    "B": "Wenn man weiß, was der Hund gerne in dem Moment haben oder erreichen möchte, kann man es ihm vorenthalten. Nur wenn er artig ist, kann er es bekommen.",
    "C": "Unerwünschte Verhaltensweisen, die durch Angst oder Stress ausgelöst werden, lassen sich in kritischen Situationen nicht einfach beenden, weil sie emotional bedingt sind. Da Emotionen nicht einfach abgestellt werden können, müssen solche Verhaltensweisen Schritt für Schritt bearbeitet werden.",
    "D": "Da es bei unerwünschten Verhaltensweisen oft schwierig sein kann, sie sinnvoll in kritischen Situationen zu beeinflussen, ist es besonders effektiv, möglichst vorausschauend den Hund so zu lenken, dass er sich von Anfang an erwünscht verhalten kann."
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
    "A": "Die Bestätigung folgt der gewünschten Handlung möglichst unmittelbar. Der Bogen nennt hierfür etwa zwei Sekunden als Richtwert.",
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
  "prompt": "Welche gesundheitlichen Probleme haben sehr kurznasige Hunde, wie z. B. Französische Bulldoggen, sehr häufig, weswegen man diese Rassen auch als Qualzuchten bezeichnet?",
  "answers": {
    "A": "Sie bekommen in der Regel schlecht Luft und haben starke Atemgeräusche.",
    "B": "Sie haben aufgrund von Wirbeldeformationen oft Rückenprobleme.",
    "C": "Sie haben oft chronische Erkrankungen der Augen.",
    "D": "Da sie schlecht Luft bekommen, können sie in der Regel körperlich nicht so aktiv sein, wie sie gerne sein würden."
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
  "prompt": "Was sollte ich bedenken, wenn ich überlege, einen Hund aus Süd- oder Osteuropa über einen Tierschutz-Verein aufzunehmen?",
  "answers": {
    "A": "Der Hund sollte - kurz bevor er nach Deutschland gebracht wird - auf die im Herkunftsland vorkommenden Erkrankungen getestet werden. Im Herkunftsland muss eine Prophylaxe gegen solche Krankheiten übertragenden Zecken und Mücken erfolgen. In Deutschland sollte der Hund nachgetestet werden.",
    "B": "Ich kann davon ausgehen, dass der Hund dankbar dafür ist, dass ich ihn bei mir aufnehme. Mit ein wenig Zeit und Geduld wird sich ein solcher Hund in jedem Fall an sein neues Zuhause gewöhnen, sodass man mit ihm alles unternehmen kann, was einem wichtig ist.",
    "C": "Es ist zu bedenken, dass solche Hunde oft sehr ängstlich in Bezug auf Menschen und/oder Umgebungsreize, wie z. B. Straßenverkehr sind, weil sie in dieser Beziehung oft nur wenige und/oder schlechte Erfahrungen sammeln konnten. Daher können sie für die Haltung in dicht bewohnten Gegenden nicht geeignet sein.",
    "D": "Ich muss nur darauf achten, dass der Hund korrekt geimpft und entwurmt ist, bevor er nach Deutschland kommt."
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
  "prompt": "Welche Krankheiten können in Deutschland durch Erreger in Zecken übertragen werden?",
  "answers": {
    "A": "FSME und Borreliose.",
    "B": "Keine.",
    "C": "Würmer.",
    "D": "Anaplasmose, Babesiose, Ehrlichiose."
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
  "topics": ["Gesundheit"],
  "prompt": "In welchen Situationen kann eine Hündin von einem Rüden erfolgreich gedeckt und tragend werden ?",
  "answers": {
    "A": "In den sogenannten Stehtagen, wenn der blutige Ausfluss nachlässt und eher fleischwasserfarben wird.",
    "B": "Bei der ersten Läufigkeit ist eine erfolgreiche Bedeckung nicht möglich.",
    "C": "Nur direkt zu Beginn einer Läufigkeit, wenn der blutige Ausfluss beginnt.",
    "D": "Wenn es beim Deckakt zum sogenannten „Hängen“ kommt. Dabei stehen Hündin und Rüde mit dem Hinterteil aneinander, während der angeschwollene Penis des Rüden in der Hündin bleibt."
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
  "prompt": "Welche Probleme können auftreten, wenn ein Hund länger alleine im Auto warten muss?",
  "answers": {
    "A": "Im Sommer kann es innerhalb von Minuten so warm werden, dass der Hund lebensbedrohliche Kreislaufprobleme bekommt.",
    "B": "Im Auto kann nichts passieren, weil sich der Hund dort sicher aufhalten kann.",
    "C": "Bei Minusgraden kann es sein, dass der Hund stark friert und deswegen krank wird.",
    "D": "Da ein Hund seine Körpertemperatur nur über Hecheln und Schweißabsonderungen der Pfoten regulieren kann, bekommt er erheblich schneller als Menschen Probleme, wenn es im Auto zu warm wird."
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
  "prompt": "Welche Impfungen können für meinen Hund sinnvoll sein?",
  "answers": {
    "A": "Die Grundimmunisierung von Welpen (3 Impfungen im Abstand von 3-4 Wochen mit ca. 8, 12 und 16 Lebenswochen) und die darauffolgende Impfung nach einem Jahr.",
    "B": "Impfungen braucht mein Hund nur, wenn ich mit ihm ins Ausland fahren möchte.",
    "C": "Auffrischungsimpfungen gegen Parvovirose, Staupe, Hepatitis, Leptospirose, Tollwut und Zwingerhusten-Komplex.",
    "D": "Wenn Impfungen von vielen nicht vorgenommen werden, nehmen die entsprechenden Krankheiten und daraus entstehenden Todesfälle wieder zu."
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
  "prompt": "An welchen Erkrankungen leiden Hunde oft, wenn sie aus Süd- oder Osteuropa kommen?",
  "answers": {
    "A": "Leishmaniose.",
    "B": "Ehrlichiose, Anaplasmose, Babesiose.",
    "C": "Rickettsiose.",
    "D": "Herzwürmer."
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
  "prompt": "Welche gesundheitlichen Probleme haben stark verzwergte Rassen, wie z. B. der Chihuahua, sehr häufig, weswegen man diese Rassen auch als Qualzuchten bezeichnet?",
  "answers": {
    "A": "Rassetypische Krankheiten (z. B. Wasserkopf, Kniescheibenprobleme), die bereits frühzeitig im Leben zu erheblichen dauerhaften Leiden führen können.",
    "B": "Der rassetypische Schädel in Form einer kleinen Kugel führt zu Problemen mit den Augen, dem Gehirn, dem Rückenmark und den Zähnen.",
    "C": "Verzwergte Rassen sind nur klein, haben aber dadurch keine besonderen gesundheitlichen Probleme verglichen mit anderen Hunden.",
    "D": "Es besteht eine besondere Gefahr für Knochenbrüche."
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
  "prompt": "Was sind die häufigsten Verhaltensänderungen bei einem Rüden nach der Kastration?",
  "answers": {
    "A": "Abnahme von Streunen nach läufigen Hündinnen.",
    "B": "Abnahme von Markierverhalten.",
    "C": "Abnahme von Streitigkeiten mit unkastrierten Rüden.",
    "D": "Abnahme von Jagdverhalten."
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
  "prompt": "Welche Schwierigkeiten können durch Importhunde entstehen?",
  "answers": {
    "A": "Es können in keinem Fall Probleme entstehen.",
    "B": "Für heimische Hunde wird der Infektionsdruck durch mitgebrachte Krankheitserreger erhöht, wenn die Tiere sie beim Import mitbringen.",
    "C": "Unwissentliche Einschleppung von neuen Parasiten und Krankheitserregern, wenn die Hunde nicht fachlich korrekt und ausreichend oft vor und nach dem Import untersucht und behandelt wurden.",
    "D": "Zusätzliche Belastungen der Tierheime, wenn die Hunde nicht in das neue Zuhause passen und abgegeben werden müssen."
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
  "prompt": "Wie kann man vorbeugen, dass ein Hund beginnt, andere Hunde anzupöbeln, wenn er an der Leine ist?",
  "answers": {
    "A": "Man drängt den Hund immer resolut hinter sich, wenn ein anderer Hund vorbei geht.",
    "B": "Man lobt den Hund, wenn er artig an einem anderen Hund vorbei gegangen ist.",
    "C": "Während ein Hund sich nähert und an einem vorbei geht, gibt man seinem Hund die Leckerchen so, dass sich der eigene Hund immer vom anderen Hund abwenden muss, um es zu fressen.",
    "D": "Man lockt den eigenen Hund mit einem Leckerchen an dem vorbeigehenden Hund vorbei."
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
  "prompt": "Kann man Hunde jeder Größe problemlos an der Leine bei sich halten?",
  "answers": {
    "A": "Es ist grundsätzlich nur eine Frage der Erziehung, ob man einen Hund in jeder Situation gut halten kann.",
    "B": "Man kann in der Regel Hunde bis ca. zu einem Drittel des eigenen Körpergewichts gut halten.",
    "C": "Vor allem aktiven gesunden Hunden fällt es selbst bei ausreichender Auslastung häufig sehr schwer, sich der Gangart ihres Menschen immer anzupassen. Daher kann es lange dauern, bis der Hunde den gewünschten Trainingsstand erreicht hat, ohne zu Ziehen an der Leine zu gehen.",
    "D": "Bei glatter Straße oder in Situationen, in denen der Hund sehr aufgeregt oder ängstlich ist, kann es auch bei ansonsten gut leinenführigen Hunden schwer sein, sie an der Leine sicher halten zu können."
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
  "prompt": "Welche Hunde sind gemäß Landeshundegesetz NRW gefährlich?",
  "answers": {
    "A": "Chihuahuas.",
    "B": "Hunde, die einen Menschen angegriffen und gebissen haben.",
    "C": "Hunde, die einen Menschen in Gefahr drohender Weise angesprungen haben.",
    "D": "Hunde, die auf den Mittagstisch springen und Lebensmittel erbeuten.",
    "E": "Hunde, die einen anderen Hund gebissen haben, ohne selbst angegriffen worden zu sein.",
    "F": "Hunde, die unkontrolliert andere Tiere hetzen, beißen oder reißen"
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
  "prompt": "Welche der folgenden Aussagen ist falsch?",
  "answers": {
    "A": "Ob mit einem gefährlichen Hund gezüchtet werden darf hängt von der erfolgreichen Teilnahme an einer Verhaltensprüfung ab.",
    "B": "Im Rahmen des Bürokratieabbaugesetzes müssen die Abgabe oder das Versterben eines gefährlichen Hundes nur noch der für die Hundesteuer zuständigen Behörde mitgeteilt werden. Eine Weiterleitung der Information an die Ordnungsbehörde erfolgt durch die Steuerbehörde.",
    "C": "Bei einem Wechsel des Haltungsortes unterrichtet die bisher zuständige Behörde die nunmehr zuständige Behörde bezüglich der Gefährlichkeit eines Hundes sowie die Erteilung von Erlaubnissen und Befreiungen."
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
  "prompt": "In welchen Bereichen müssen Hunde gemäß Landeshundegesetz NRW angeleint werden?",
  "answers": {
    "A": "Innerorts, in bebauten Gebieten mit Publikumsverkehr, bei Menschenansammlungen.",
    "B": "in allgemeinen Parkanlagen und auf Kinderspielplätzen.",
    "C": "in ausgewiesenen Hundeauslaufbereichen.",
    "D": "Zur Sicherung des Hundes in Gärten mit Fischteichen.",
    "E": "in öffentlichen Gebäuden, Schulen und Kindergärten."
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
  "prompt": "Gegen welche Krankheiten soll der Hund mit 12 Wochen geimpft werden?",
  "answers": {
    "A": "Staupe, Hepatitis",
    "B": "Leptospirose, Parvovirose",
    "C": "Tollwut",
    "D": "Leukose",
    "E": "Salmonellose"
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
  "prompt": "Der Hund sitzt im Sessel und knurrt, wenn sich jemand dazu setzen will",
  "answers": {
    "A": "normales Verhalten",
    "B": "unterwürfiges Verhalten",
    "C": "dominierendes Verhalten"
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
  "prompt": "Wann sind Welpen/Junghunde besonders empfänglich für soziale Eindrücke und Umweltreize (Sozialisierungsphase)?",
  "answers": {
    "A": "3. – 14. Woche",
    "B": "1. - 3. Woche",
    "C": "6. – 9. Monat"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"]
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
  "prompt": "Wo müssen alle Hunde immer angeleint werden?",
  "answers": {
    "A": "in Naturschutzgebieten",
    "B": "innerhalb bebauter Gebiete",
    "C": "außerhalb bebauter Gebiete",
    "D": "in Bus und Bahn"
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
  "prompt": "Was kann nach diesem Katalog erklären, dass ein angeleinter Hund bei einer Begegnung aggressiv reagiert?",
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
    "B": "Die gewöhnliche Nähe zu Menschen wird hier als Infektionsweg gesucht.",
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
  "prompt": "Welche Hunderasse darf nicht mehr ohne Erlaubnis des Ordnungsamtes gehalten werden?",
  "answers": {
    "A": "Deutscher Schäferhund",
    "B": "Bullterrier",
    "C": "Bulldogge"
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
  "prompt": "Wodurch werden Ohrenkrankheiten verursacht?",
  "answers": {
    "A": "durch Blütenpollen",
    "B": "durch Schmutz und Fremdkörper",
    "C": "durch Milben"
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
  "prompt": "Die unerwünschten Aggressionen des Hundes",
  "answers": {
    "A": "entstehen durch falsche Erziehung",
    "B": "sind ausschließlich ererbte Eigenschaften",
    "C": "können durch gezielte Ausbildung völlig unterdrückt werden",
    "D": "können durch gezielte Ausbildung unter Kontrolle gehalten werden"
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
  "prompt": "Fertigfuttermittel bei erwachsenen, gesunden Hunden",
  "answers": {
    "A": "decken den Bedarf des Tieres",
    "B": "müssen durch spezielle Futtermittel ergänzt werden",
    "C": "dürfen in der Hundeernährung nicht ausschließlich verwendet werden."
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
  "prompt": "Wann in der Läufigkeit ist die Hündin empfängnisbereit?",
  "answers": {
    "A": "4. – 6. Tag der Läufigkeit",
    "B": "9. -14. Tag der Läufigkeit",
    "C": "Während der gesamten Dauer der Läufigkeit"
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
  "prompt": "Welche Erziehungsmethoden sind beim Hund anzuwenden",
  "answers": {
    "A": "autoritär",
    "B": "antiautoritär",
    "C": "konsequent",
    "D": "je nach eigener Lebensauffassung"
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
  "prompt": "Zecken sollten so schnell wie möglich entfernt werden. Wie geht man vor?",
  "answers": {
    "A": "Mit der Zeckenzange oder Pinzette vorsichtig herausdrehen",
    "B": "Mit Öl bestreichen, damit die Zecke erstickt und von selbst abfällt",
    "C": "Zecke mit den Fingern zusammendrücken und schnell herausreißen"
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
  "prompt": "Wie sollte ein Hund bestraft werden?",
  "answers": {
    "A": "durch einen scharf ausgesprochenes Kommando, z. B. „Pfui“, „Aus“",
    "B": "durch Schicken auf seinen Platz",
    "C": "durch Schläge mit einem Stock, bis er sich unterwirft",
    "D": "durch Wegnahme des Gegenstandes, mit dem er gerade spielt",
    "E": "durch Streichen des Spaziergangs"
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
  "prompt": "Wie häufig muss ein Hund im Rahmen der Grundimmunisierung mindestens geimpft werden um einen stabilen Impfschutz auszubilden?",
  "answers": {
    "A": "einmal",
    "B": "zweimal im Abstand von ca. 4 Wochen",
    "C": "immer wenn er zum Tierarzt geht"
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
  "prompt": "Der Hund verlässt unbeaufsichtigt ein umfriedetes Grundstück. Wer trägt die Verantwortung für Schäden, die der Hund möglicherweise verursacht?",
  "answers": {
    "A": "Der Grundstückseigentümer",
    "B": "Der, der die Tür offengelassen hat",
    "C": "Der Hundeführer bzw. –halter",
    "D": "Der Hund selbst"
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
  "prompt": "Ein gesunder American – Staffordshire – Terrier kann aus persönlichen Gründen nicht mehr gehalten werden. Wie kann ich ihn anderweitig unterbringen?",
  "answers": {
    "A": "Abgabe an geeignete Freunde oder Bekannte, die eine entsprechende Erlaubnis zur Haltung dieses Hundes beantragt haben.",
    "B": "Abgabe an ein Tierheim",
    "C": "Anbinden an einen Baum",
    "D": "Einschläferung durch den Tierarzt"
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
  "prompt": "Wann ist Anleinen nach der in dieser Aufgabe geprüften Alltagsregel die passende Maßnahme?",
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
  "prompt": "Für welche Hunderassen kann nach Landeshundegesetz NRW eine Ausnahmegenehmigung für den Maulkorbzwang und die Leinenpflicht erteilt werden?",
  "answers": {
    "A": "Anlage 1 – Hunde (z.B. American Staffordshire Terrier)",
    "B": "Anlage 2 – Hunde (z.B. Rottweiler)",
    "C": "Hunde, die vom amtlichen Tierarzt als gefährlich beurteilt werden"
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
  "prompt": "Welche Hunde müssen mit Chip gekennzeichnet werden gemäß Landeshundegesetz NRW?",
  "answers": {
    "A": "Riesenschnauzer",
    "B": "Westhighland-Terrier",
    "C": "American Staffordshire-Terrier",
    "D": "Deutscher Schäferhund",
    "E": "Golden Retriever"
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
  "prompt": "Worauf kann sehr harter Kot hindeuten?",
  "answers": {
    "A": "auf eine Fütterung mit Trockenfutter",
    "B": "auf eine zu hohe Knochenration"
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
  "prompt": "Welche Hunde haben den höchsten Nährstoffbedarf?",
  "answers": {
    "A": "Rüden",
    "B": "alte Hunde",
    "C": "junge Hunde"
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
  "prompt": "Ein Hund liegt flach und hält den Blick auf einen herankommenden Artgenossen gerichtet. Welche Deutung sieht dieser Katalog vor?",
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
  "prompt": "Wann entwickelt ein Hund Jagdverhalten?",
  "answers": {
    "A": "8. – 14. Lebenswoche",
    "B": "6. – 12. Lebensmonat",
    "C": "2 Jahre"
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
  "prompt": "Welche Möglichkeiten nennt der Katalog, erwünschtes Verhalten positiv zu bestätigen?",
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
  "prompt": "In der Familie sollte der Hund",
  "answers": {
    "A": "ein gleichberechtigtes Familienmitglied sein",
    "B": "die Chefposition einnehmen",
    "C": "die unterste Rangstellung einnehmen"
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
  "prompt": "Das Führen von zwei Hunden gleichzeitig ist",
  "answers": {
    "A": "gefahrlos, wenn beide angeleint sind",
    "B": "gefahrlos, wenn ein Hund angeleint ist",
    "C": "immer gefährlicher als das Führen eines einzelnen Hundes"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege", "Recht"]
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
  "prompt": "Bei Reisen ins Ausland muss",
  "answers": {
    "A": "die Tollwutimpfung je nach Einreisebestimmungen des Urlaubslandes erfolgen",
    "B": "der Hund gechippt sein und einen EU-Impfausweis besitzen",
    "C": "darf der Hund nicht größer als 40 cm sein"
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
  "prompt": "Wie oft sollte ein Hund entwurmt werden?",
  "answers": {
    "A": "Als Prophylaxe 1 x jährlich vor der Impfung.",
    "B": "Immer nach einer positiven Kotuntersuchung.",
    "C": "Prophylaktisch alle 3 Monate, denn ein Hund kann sich jederzeit mit Würmern infizieren.",
    "D": "Einmal nach dem Absetzen von der Mutter.",
    "E": "Ein Hund muss nicht entwurmt werden, da der Darm sich selbst reinigt."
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
  "prompt": "Gibt es beim Üben mit einem ängstlichen Hund besondere Dinge zu beachten?",
  "answers": {
    "A": "Hunde können nur etwas lernen, wenn sie entspannt sind und keine Angst haben.",
    "B": "Man muss darauf achten, keine bedrohlichen Gesten in die Übungen einzubauen.",
    "C": "Mit einem ängstlichen Hund sollte man erst gar nicht trainieren, weil er aus der Angst heraus beißen könnte.",
    "D": "Mit einem ängstlichen Hund kann man trainieren wie mit jedem anderen Hund auch"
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
  "prompt": "Welche Signale gehören laut diesem Katalog zur grundlegenden Ausbildung?",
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
  "prompt": "Der Hund ist",
  "answers": {
    "A": "Einzelgänger",
    "B": "lebt als gemischtgeschlechtliches Paar",
    "C": "Rudeltier"
  },
  "requiresVisual": false,
  "sourceKey": "rhein97",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege"]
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
  "prompt": "Welche ungefähre Trächtigkeitsdauer nennt diese Aufgabe?",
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
  "prompt": "Gegen welche Infektionskrankheiten sollen Hundewelpen im Alter von 8 Wochen geimpft werden?",
  "answers": {
    "A": "Staupe",
    "B": "Hepatitis (Infektiöse Leberentzündung)",
    "C": "Leptospirose (,,Stuttgarter Hundeseuche“)",
    "D": "Parvovirose (sog. Katzenseuche)",
    "E": "Salmonellose",
    "F": "keine Impfung, da der Hund noch zu jung ist"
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
  "prompt": "Was ist zu bedenken, wenn Sie mit ihrem Hund in einem Tollwutsperrbezirk spazieren gehen.",
  "answers": {
    "A": "alle Hunde müssen grundsätzlich an der Leine geführt werden",
    "B": "gegen Tollwut geimpfte Hunde dürfen frei laufen",
    "C": "keine Einschränkungen",
    "D": "gegen Tollwut geimpfte Hunde, die zuverlässig gehorchen, dürfen frei laufen"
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
  "prompt": "Wann darf der Jagdausübungsberechtigte (Jäger) Hunde abschießen?",
  "answers": {
    "A": "wenn Hunde den Waldweg verlassen",
    "B": "wenn Hunde ohne Leine neben dem Halter herlaufen",
    "C": "wenn Hunde unkontrolliert Wild hetzen"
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
  "prompt": "Welche Spiele mit Hunden sind auch für Kinder geeignet?",
  "answers": {
    "A": "Ballspiele.",
    "B": "Zerren am Seil.",
    "C": "Wilde Rauf- und Jagdspiele.",
    "D": "Fährtensuchspiele."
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
  "prompt": "Dein Hund kommt im Freilauf auf Zuruf nicht zurück. Welche Maßnahmen nennt dieser Übungsbogen?",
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
  "prompt": "Vergleiche die Figuren A bis C. Welches Signal ordnet die Vorlage jeder Körperhaltung zu?",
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
  "prompt": "Was sollte an Hunde nicht verfüttert werden?",
  "answers": {
    "A": "Röhrenknochen (z. B. vom Geflügel)",
    "B": "gesalzene Küchenabfälle",
    "C": "Pansen",
    "D": "rohes Schweinefleisch"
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
  "prompt": "Wieviel Futter sollte ein Hund zu fressen bekommen?",
  "answers": {
    "A": "Man kann Futter zur freien Verfügung hinstellen, Hunde fressen nur soviel wie sie auch brauchen.",
    "B": "Hunde sollten immer ein bisschen Hunger haben, denn sonst neigen sie zu Ungehorsam.",
    "C": "Hunde sollten genug zu fressen bekommen, aber die Einhaltung eines Fastentages ist wichtig für das Wohlergehen.",
    "D": "Soviel wie er braucht um eine schlanke Figur zu haben und dabei nicht ab- oder zunimmt."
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
  "prompt": "Fertigfuttermittel bei erwachsenen, gesunden Hunden",
  "answers": {
    "A": "decken den Bedarf des Tieres",
    "B": "dürfen in der Hundeernährung nicht ausschließlich verwendet werden",
    "C": "können durch geeignete Ergänzungsfuttermittel (z.B. Kauknochen, Pansen usw.) ergänzt werden"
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
  "prompt": "Welche Hunderasse darf nicht mehr ohne die vorherige Erlaubnis des Ordnungsamtes gehalten werden?",
  "answers": {
    "A": "Rottweiler",
    "B": "Mastino",
    "C": "Deutscher Schäferhund",
    "D": "Bullterrier",
    "E": "Irischer Wolfshund",
    "F": "Französische Bulldogge"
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
  "prompt": "Welche Körpermerkmale nennt dieser Bogen als rasch erkennbare Hinweise auf die Stimmung?",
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
  "prompt": "Dir kommt mit deinem kleinen Hund ein unbekannter großer Hund entgegen. Welche Möglichkeit sieht dieser Bogen für das Vorbeigehen vor?",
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
    "B": "Sein Gesichtsausdruck signalisiert hier vor allem Angst.",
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
  "prompt": "Du hast deinen frei laufenden Hund mehrfach gerufen, doch er kommt nicht. Welche Reaktion sieht diese Kölner Fassung vor?",
  "answers": {
    "A": "Lauf ihm hinterher und fang ihn ein.",
    "B": "Bleib stehen und wiederhole den Ruf, bis er kommt.",
    "C": "Ruf weiter und kündige eine Strafe an.",
    "D": "Wende dich ab und geh weg.",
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
  "prompt": "Durch die Leine wird ein aggressiver Hund",
  "answers": {
    "A": "stärker",
    "B": "schwächer",
    "C": "ist egal",
    "D": "kontrollierbarer"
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
  "prompt": "Welcher Sinn liefert dem Hund bei der Erkundung seiner Umgebung nach diesem Katalog besonders viele Informationen?",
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
  "prompt": "Welche Fähigkeiten zur Verarbeitung von Erfahrungen schreibt der Bogen Hunden zu?",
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
  "prompt": "Wie beruhigen Sie ihren ängstlichen Hund?",
  "answers": {
    "A": "durch ruhiges Zureden",
    "B": "durch striktes Kommando",
    "C": "durch an die Leine legen",
    "D": "durch Körperkontakt"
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
  "prompt": "Dein Hund knurrt ein Objekt an und hebt die Lefzen. Wie beendest du die Begegnung nach diesem Katalog?",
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
  "prompt": "Welche Bedingungen nennt dieser Katalog für gemeinsames Spiel unter Hunden?",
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
  "prompt": "Sie gehen mit Ihrem frei laufenden Hund spazieren. Es kommt ein Spaziergänger entgegen, der bei Ihrem Auftauchen seinen Hund auf den Arm nimmt.",
  "answers": {
    "A": "den Hund weiter frei laufen lassen",
    "B": "den Hund zu sich rufen und im großen Bogen vorbeigehen",
    "C": "den Hund anleinen und die andere Person darauf hinweisen, daß sie den Hund am Boden vorbeiführen kann"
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
  "prompt": "Eine Person, die euch entgegenkommt, möchte deinen Hund anfassen. Welche Reaktion sieht der Bogen vor?",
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
  "prompt": "Wann entwickelt ein Hund Jagdverhalten?",
  "answers": {
    "A": "8. – 14. Lebenswoche",
    "B": "6. – 12. Lebensmonat",
    "C": "2 Jahre"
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
  "prompt": "Wie wirkt sich die Kastration eines Rüden auf sein Aggressionsverhalten aus?",
  "answers": {
    "A": "gar nicht",
    "B": "oft mäßigend",
    "C": "steigernd"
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
  "prompt": "Die Kastration von Hündinnen beeinflußt das Aggressionsverhalten",
  "answers": {
    "A": "mäßigend",
    "B": "steigernd",
    "C": "gar nicht"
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
  "prompt": "Welche Erziehungsmethoden sind beim Hund anzuwenden",
  "answers": {
    "A": "autoritär",
    "B": "antiautoritär",
    "C": "konsequent",
    "D": "je nach eigener Lebensauffassung"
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
  "prompt": "Die mütterliche Aggression",
  "answers": {
    "A": "ist bei der Hündin unbekannt",
    "B": "tritt besonders in den ersten 3 Wochen der Welpenaufzucht auf (neonatale Phase)",
    "C": "kommt auch bei der Scheintächtigkeit vor"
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
  "prompt": "Ein Welpe schnappt im Spiel heftig nach seinem Gegenüber. Was erwartet diese Fassung als Reaktion?",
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
  "prompt": "Wie sollte ein Hund bestraft werden",
  "answers": {
    "A": "durch ein scharf ausgesprochenes Kommando, z. B. „Pfui“, „Aus“",
    "B": "durch Schicken auf seinen Platz",
    "C": "durch Schläge mit einem Stock, bis er sich unterwirft",
    "D": "durch Wegnahme des Spielzeugs",
    "E": "durch Streichen des Spaziergangs"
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
  "prompt": "Welche Signale gehören laut diesem Katalog zur grundlegenden Ausbildung?",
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
  "prompt": "Der Hund liebt es zu leben in einer",
  "answers": {
    "A": "Demokratie",
    "B": "Anarchie",
    "C": "Hierachie"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten", "Haltung und Pflege"],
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
  "prompt": "Der Hund sitzt im Sessel und knurrt, wenn sich jemand dazu setzen will",
  "answers": {
    "A": "normales Verhalten",
    "B": "unterwürfiges Verhalten",
    "C": "dominierendes Verhalten"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Verhalten"],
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
  "prompt": "Welche Möglichkeiten nennt der Katalog, wenn sich ein Hund auf den Rücken dreht?",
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
  "prompt": "Der Hund knurrt Gäste an, die die Wohnung betreten. Wie verhalten Sie sich?",
  "answers": {
    "A": "Gäste auffordern den Hund zu begrüßen",
    "B": "Hund mit deutlichem Befehl auf seinen Platz schicken",
    "C": "Hund gut zureden und mit Streicheln oder Leckerchen beruhigen"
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
  "prompt": "In welcher Größenordnung liegt die Tragezeit einer Hündin nach dem Schlüssel dieses Bogens?",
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
  "prompt": "Wann sind Welpen/ Junghunde besonders empfänglich für soziale Eindrücke und Umweltreize( Sozialisierungsphase)?",
  "answers": {
    "A": "3. – 14. Woche",
    "B": "1. - 3. Woche",
    "C": "6. – 9. Monat"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Erziehung", "Haltung und Pflege"],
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
  "prompt": "Gegen welche Infektionskrankheiten sollten Hundewelpen im Alter von 8 Wochen geimpft werden?",
  "answers": {
    "A": "Staupe",
    "B": "Hepatitis (Infektiöse Leberentzüdung)",
    "C": "Leptospirose („ Stuttgarter Hundeseuche“)",
    "D": "Parvovirose (sog. Katzenseuche)",
    "E": "Maul- und Klauenseuche",
    "F": "Salmonellose",
    "G": "Blauzungenkrankheit",
    "H": "Keine Impfung, da der Hund noch zu jung ist"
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
  "prompt": "Welche Ansteckungswege sind für die Entwurmung von Welpen in dieser Fassung wichtig?",
  "answers": {
    "A": "Ein Welpe kann Spulwürmer über die Muttermilch aufnehmen.",
    "B": "Die gewöhnliche Nähe zu Menschen wird hier als Infektionsweg gesucht.",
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
  "prompt": "Welche Angaben sind für die Einschätzung des notwendigen Auslaufs nach diesem Katalog relevant?",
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
  "prompt": "Gesunde, erwachsene Hunde, die z. B. im Haus leben und keinen Zugang zum Garten haben",
  "answers": {
    "A": "sollen mindestens 3x täglich Auslauf im Freien haben; dabei soll mindestens 1x ein 20 minütiges, kraftzehrendes Bewegungstraining durchgeführt werden.",
    "B": "brauchen 1x täglich Auslauf im Freien",
    "C": "brauchen nur 3x täglich zum Lösen aus dem Haus gelassen zu werden, z.B. auf ein Stück Brachland"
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
  "prompt": "Ein vertretbares Zuchtalter für Hündinnen",
  "answers": {
    "A": "frühestens 15 Monate",
    "B": "der Eintritt der Geschlechtsreife",
    "C": "ab der 2. Läufigkeit"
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
  "prompt": "Wann in der Läufigkeit ist die Hündin deckbereit?",
  "answers": {
    "A": "4. – 6. Tag der Läufigkeit",
    "B": "9. - 14. Tag der Läufigkeit",
    "C": "Während der gesamten Dauer der Läufigkeit"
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
  "prompt": "Welche äußeren Hinweise sprechen in diesem Bogen für einen unauffälligen Allgemeinzustand?",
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
  "prompt": "Worauf deutet ein sehr harter Kot hin?",
  "answers": {
    "A": "auf eine Fütterung mit Trockenfutter",
    "B": "auf eine zu hohe Knochenration"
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
  "prompt": "Gegen welche Krankheiten soll der Hund mit 12 Wochen geimpft werden?",
  "answers": {
    "A": "Staupe, Hepatitis",
    "B": "Leptospirose, Parvovirose",
    "C": "Tollwut",
    "D": "Leukose",
    "E": "Salmonellose"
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
  "prompt": "Wer stellt die Impfbescheinigung bzw. den Internationalen Impfpaß aus?",
  "answers": {
    "A": "der Züchter",
    "B": "der Tierarzt, der die Impfung durchgeführt hat",
    "C": "die Veterinärämter"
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
  "prompt": "In welchem Zustand sollte sich der Hund zum Zeitpunkt der Impfung befinden?",
  "answers": {
    "A": "er soll gesund sein",
    "B": "er soll frei von Würmern sein",
    "C": "er soll frei von Ungeziefer sein",
    "D": "er soll nüchtern sein"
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
  "prompt": "Wie wird die Tollwut hauptsächlich auf den Hund übertragen?",
  "answers": {
    "A": "durch den Biss des Fuchses",
    "B": "durch den Kot von Rindern",
    "C": "durch Mäuse"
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
  "prompt": "Wann erfüllt ein Zaun in dieser Aufgabe den Zweck der Ausbruchsicherung?",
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
  "prompt": "Welche Hunde haben den höchsten Nährstoffbedarf?",
  "answers": {
    "A": "Hündinnen",
    "B": "alte Hunde",
    "C": "junge Hunde"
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
  "prompt": "Die Grundnahrung des Hundes sollte bestehen aus",
  "answers": {
    "A": "Gemüse mit tierischer Beikost",
    "B": "schierem Fleisch",
    "C": "Fleisch mit pflanzlicher Beikost",
    "D": "Gemüse"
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
  "prompt": "Was sollte an einen Hund nicht verfüttert werden?",
  "answers": {
    "A": "Geflügelknochen",
    "B": "Gewürzte Speisereste",
    "C": "Rohes Schweine- und Rindfleisch",
    "D": "Fisch"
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
  "prompt": "Zecken sollten so schnell wie möglich entfernt werden. Wie geht man vor?",
  "answers": {
    "A": "Mit der Zeckenzange oder Pinzette vorsichtig herausdrehen",
    "B": "Mit Öl bestreichen, damit die Zecke erstickt und von selbst abfällt",
    "C": "Zecke mit den Fingern zusammendrücken und schnell herausreißen"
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
  "prompt": "Zecken sind durch ihren Biß auch für den Hund gefährlich. Welche Krankheiten übertragen sie?",
  "answers": {
    "A": "Toxoplasmose",
    "B": "Frühsommermeningoenzephalitis",
    "C": "Borelliose"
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
  "prompt": "Rassespezifisch können bestimmte Augenkrankheiten auftreten. Welche Rasse neigt zu „Offenen Augen“ (Ektropium).",
  "answers": {
    "A": "Mastino Napoletano",
    "B": "Bullterrier",
    "C": "Kuvasz"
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
  "prompt": "Wodurch werden Ohrenkrankheiten verursacht?",
  "answers": {
    "A": "durch Ohrenschmalz",
    "B": "durch Schmutz und Fremdkörper",
    "C": "durch Milben"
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
  "prompt": "In welchem Alter werden Hündinnen geschlechtsreif?",
  "answers": {
    "A": "mit ca. 4 Monaten",
    "B": "mit ca. 7 – 10 Monaten",
    "C": "mit ca. 18 Monaten"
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
  "prompt": "Wie lange dauert eine Läufigkeit nach dem Richtwert dieser Aufgabe ungefähr insgesamt?",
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
  "prompt": "Wie erkennt man sicher die Hitze bei einer Hündin?",
  "answers": {
    "A": "am Anschwellen der Vagina",
    "B": "am blutig-wässrigen Ausfluß",
    "C": "am Verhalten der Rüden beim Zusammentreffen",
    "D": "am besonders anhänglichen Verhalten der Hündin"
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
  "prompt": "Wie lange dauert der Deckakt bei Hunden normalerweise?",
  "answers": {
    "A": "ca. 1 Minute",
    "B": "ca. 10 Minuten",
    "C": "ca. 30 Minuten"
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
  "prompt": "Wie oft im Jahr wird eine Hündin hitzig / läufig?",
  "answers": {
    "A": "immer nur einmal",
    "B": "meist zweimal (im Frühjahr und Herbst)",
    "C": "ungefähr viermal"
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
  "prompt": "Mit dem Hundekot können Krankheiten übertragen werden",
  "answers": {
    "A": "nein",
    "B": "Würmer",
    "C": "Salmonellen",
    "D": "Toxoplasmen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit"],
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
  "prompt": "Wann darf ich meinen Hund im Auto zurücklassen?",
  "answers": {
    "A": "immer",
    "B": "nur für kurze Zeit",
    "C": "nie bei hohen Temperaturen in der prallen Sonne",
    "D": "ja, aber nur im Kofferraum"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Gesundheit", "Recht"],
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
  "prompt": "Der gesunde American-Staffordshire-Terrier kann aus persönlichen Gründen nicht mehr gehalten werden. Wie kann ich ihn anderweitig unterbringen?",
  "answers": {
    "A": "Abgabe an eine berechtigte Person, die eine entsprechende Erlaubnis zur Haltung dieses Hundes beantragt hat",
    "B": "Abgabe an ein Tierheim",
    "C": "Anbinden an einen Baum",
    "D": "Einschläferung durch den Tierarzt"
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
  "prompt": "Was tun Sie, wenn Ihre Hündin der sogenannten Kampfhunderassen versehentlich gedeckt wurde?",
  "answers": {
    "A": "Ich warte bis zur Geburt der Welpen",
    "B": "Ich suche meinen Tierarzt spätestens am nächsten Tag auf, um die Trächtigkeit zu verhindern.",
    "C": "Ich muss die Hündin dann einschläfern lassen"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Haltung und Pflege", "Recht"],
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
  "prompt": "Mit welchen Hunderassen darf in NRW seit dem 01.01.03 nicht mehr gezüchtet werden?",
  "answers": {
    "A": "Bullmastiff",
    "B": "Dogo Argentino",
    "C": "Bullterrier",
    "D": "Rottweiler"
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
  "prompt": "Was ist zu bedenken, wenn Sie mit Ihrem Hund in einem Tollwutsperrbezirk spazieren gehen?",
  "answers": {
    "A": "Alle Hunde müssen grundsätzlich an der Leine geführt werden",
    "B": "Gegen Tollwut geimpfte Hunde dürfen frei laufen",
    "C": "Keine Einschränkungen",
    "D": "Gegen Tollwut geimpfte Hunde, die zuverlässig gehorchen, dürfen frei laufen"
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
    "B": "Nein. Je nach Präparat liegt die vorgesehene Frist in dieser Auswahl zwischen einem und drei Jahren.",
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
  "prompt": "Wann darf der Jagdausübungsberechtigte ( Jäger ) Hunde abschießen?",
  "answers": {
    "A": "wenn Hunde den Waldweg verlassen",
    "B": "wenn Hunde ohne Leine neben dem Halter herlaufen",
    "C": "wenn Hunde unkontrolliert Wild hetzen"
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
  "prompt": "Welche Hunde müssen mit Chip gekennzeichnet werden gemäss Landeshundegesetz NRW?",
  "answers": {
    "A": "Riesenschnautzer",
    "B": "Westhighland-Terrier",
    "C": "Staffordshire-Terrier",
    "D": "Deutscher Schäferhund",
    "E": "Golden Retriever"
  },
  "requiresVisual": false,
  "sourceKey": "koeln",
  "category": "Weitere Themen",
  "topics": ["Recht"],
  "referenceOnly": true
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
    [91, 27, 8, 10, 'Fang: bei tiefem Vorderkörper nach vorne und leicht nach oben gestreckt.'],
    [7, 51, 6, 22, 'Rute: hängt neben der höher stehenden Hinterhand nach unten.']
  ],
  'assets/questions/q056.svg': [
    [77, 29, 8, 14, 'Ohren: deutlich aufgerichtet.'],
    [91, 43, 7, 9, 'Lefzen: am Fang hochgezogen.'],
    [14, 21, 12, 18, 'Rute: steil aufgerichtet und gebogen. Die Rute allein erklärt den Ausdruck nicht.']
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
    [49, 24, 48, 21, 'Vergleiche bei den oberen Zeichnungen Beinstellung, Kopf und Rutenhöhe.'],
    [49, 75, 47, 19, 'Vergleiche unten Sitzhaltung, Rückenlage und die gekrümmte Körperhaltung.']
  ],
  'assets/sources/koeln/a3-v2.svg': [
    [16, 23, 7, 18, 'Bild 1: Die Ohren ragen deutlich nach oben.'],
    [45, 51, 9, 21, 'Bild 2: Der Fang ist weit geöffnet und die Ohren weisen nach hinten.'],
    [88, 30, 9, 14, 'Bild 3: Die Ohren liegen eng am Kopf an. Der Fang bleibt geschlossen.']
  ],
  'assets/sources/koeln/a5-v2.svg': [
    [25, 16, 6, 12, 'Bild 1: Die Rute reicht deutlich über den Rücken.'],
    [56, 10, 9, 7, 'Bild 2: Die Rute liegt etwa auf Rückenhöhe.'],
    [65, 68, 31, 24, 'Vergleiche, wie die abgesenkten und eingezogenen Ruten in den Bildern 3 bis 5 verlaufen.']
  ],
  'assets/sources/koeln/a7-v2.svg': [
    [66, 27, 19, 12, 'Ohren: deutlich nach hinten ausgerichtet.'],
    [28, 59, 19, 23, 'Fang: weit geöffnet, mit sichtbaren Zähnen.']
  ],
  'assets/sources/koeln/a8-v2.svg': [
    [47, 23, 14, 18, 'Ohren: Zwei Ohrspitzen stehen deutlich nach oben.'],
    [30, 58, 18, 16, 'Lefzen: angehoben, die Zähne werden sichtbar.']
  ],
  'assets/sources/rhein97/13-v2.svg': [
    [25, 16, 6, 12, 'Bild 1: Die Rute reicht deutlich über den Rücken.'],
    [56, 10, 9, 7, 'Bild 2: Die Rute liegt etwa auf Rückenhöhe.'],
    [65, 68, 31, 24, 'Vergleiche, wie die abgesenkten und eingezogenen Ruten in den Bildern 3 bis 5 verlaufen.']
  ],
  'assets/sources/rhein97/21-v2.svg': [
    [66, 27, 19, 12, 'Ohren: deutlich nach hinten ausgerichtet.'],
    [28, 59, 19, 23, 'Fang: weit geöffnet, mit sichtbaren Zähnen.']
  ],
  'assets/sources/rhein97/88-v2.svg': [
    [12, 29, 8, 22, 'Bild A: Kopf und Vorderkörper im Stand. Achte auf die Ohren.'],
    [56, 25, 11, 17, 'Bild B: Die Rute steht waagerecht. Vergleiche auch die gebeugten Läufe.'],
    [80, 55, 11, 20, 'Bild C: Der Vorderkörper liegt merklich tiefer als die Hinterhand.']
  ],
  'assets/sources/rhein97/92-v2.svg': [
    [15, 49, 14, 26, 'Bild A: Der Hund liegt auf dem Rücken.'],
    [55, 24, 7, 22, 'Bild B: Der Hund sitzt mit erhobenem Kopf.'],
    [84, 44, 13, 28, 'Bild C: Der Körper ist gekrümmt, der Kopf liegt tief und die Rute eng am Körper.']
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
