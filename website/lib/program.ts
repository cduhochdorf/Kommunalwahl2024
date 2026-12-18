/**
 * Election program of the CDU Hochdorf for the local election 2024: the
 * review of the last term and the eight topics, each as a list of content blocks.
 *
 * @module
 */

import type { ContentBlock } from "./content";

/** A page of the election program. */
export interface Topic {
  /** URL part below /programm/, also used as stable key. */
  slug: string;
  /** Short name for navigation and overview. */
  label: string;
  /** Full headline of the page. */
  title: string;
  /** One or two sentences for search results and shared previews. */
  description: string;
  /** Content of the page in reading order. */
  blocks: ContentBlock[];
}

/** The topics before and after a topic in reading order. */
export interface TopicNeighbors {
  /** Preceding topic, missing for the first one. */
  previous?: Topic;
  /** Following topic, missing for the last one. */
  next?: Topic;
}

/** All pages of the election program in reading order. */
export const TOPICS: Topic[] = [
  {
    slug: "rueckblick",
    label: "Rückblick",
    title: "Rückblick",
    description:
      "Was der Hochdorfer Gemeinderat in den letzten fünf Jahren umgesetzt hat: vom Radwegenetz über neue Kindergärten bis zur Sanierung der Sportanlage Aspen.",
    blocks: [
      {
        type: "heading",
        text: "Umgesetzte und beauftragte Projekte des Hochdorfer Gemeinderates in den letzten 5 Jahren (Auszug)",
      },
      {
        type: "list",
        style: "check",
        items: [
          "Parkplatz Kautzbühlstraße mit E-Ladestation mit Zusatzfunktion „Martinimarkt“",
          "Dorf- und Festplatzgestaltung, Infrastruktur für Feste, Bauernmarkt etc.",
          "Verbesserung ÖPNV, Anbindung Gewerbegebiet, Roßwälder Str. und Ortsteil Ziegelhof",
          "Car-Sharing „Deere“ (Planung abgeschlossen)",
          "Einlaufbauwerk und Rechen am Tobelbach erneuert und optimiert",
          "Radwegenetz ausgebaut",
          "Amalien-Residenz mit Schulmensa",
          "Neubau Kindergärten",
          "OEK mit großer gemeinsamer Schnittmenge verabschiedet",
          "Reichenbacher Str., Hirsch Areal (Nachverdichtung/ Generierung von Wohnraum)",
          "Vereinslager",
          "Finanzielle Unterstützung Gymnasium Plochingen",
          "Modernisierung der Kläranlage und die Übergabe der Betriebsführung an Wendlingen",
          "Übergabe der Trinkwasserversorgung an die Stadtwerke Esslingen",
          "Sanierung der Sportanlage Aspen (Flutlicht, Bewässerung, Wohnung, Bouleplatz, 100m Bahn, Dach)",
          "Thema Glasfaser angestoßen",
          "Eigenkontrollverordnung umgesetzt (Schillerstraße, untere Ziegelhofstraße, Friedenstraße, Bismarckstraße)",
        ],
      },
      {
        type: "image",
        image: {
          src: "/img/program/rueckblick.jpg",
          alt: "Collage umgesetzter Projekte: neues Wohngebäude, Neubau im Gerüst, Wegebau und Glasfaserkabel",
          width: 1074,
          height: 536,
        },
      },
    ],
  },
  {
    slug: "oeffentlichkeit-und-transparenz",
    label: "TOP 1: Öffentlichkeit & Transparenz",
    title: "TOP 1: Öffentlichkeit & Transparenz",
    description:
      "Die CDU Hochdorf setzt sich für transparente Entscheidungen und umfassende Information der Bürgerinnen und Bürger ein - online und in den Printmedien.",
    blocks: [
      {
        type: "paragraph",
        text: "Der Startschuss ist gefallen, aber es gilt am Ball zu bleiben!",
      },
      {
        type: "paragraph",
        text: "Ausführliche Informationen sollen in Zukunft nicht nur über Homepage, Instagram, Facebook und Co., sondern auch über einen eigenen WhatsApp-Kanal der Gemeinde zu finden sein. Um möglichst alle Bürgerinnen und Bürger zu erreichen, müssen auch die klassischen Printmedien wie Zeitung und Gemeindeanzeiger genutzt werden. Ein sehr gutes Beispiel für mangelnde Kommunikation und Transparenz war das Thema „Vollsperrung L1201“!",
      },
      {
        type: "paragraph",
        text: "Nur durch eine transparente Entscheidungsfindung kann das Vertrauen der Bürger in die Gemeindeverwaltung gestärkt und die Akzeptanz von Entscheidungen erhöht werden. Die Bürgerinnen und Bürger haben den Anspruch und das Recht, informiert zu werden, dafür setzen wir uns weiterhin ein!",
      },
      {
        type: "image",
        image: {
          src: "/img/program/transparenz.jpg",
          alt: "Ortsschild: oben „Transparent“ mit Pfeil, unten „Undurchsichtig“ rot durchgestrichen",
          width: 600,
          height: 380,
        },
      },
    ],
  },
  {
    slug: "baugebiet-und-quartiersentwicklung",
    label: "TOP 2: Baugebiet und Quartiersentwicklung",
    title: "TOP 2: Baugebiet und Quartiersentwicklung",
    description:
      "Nachhaltigkeit, Quartiersentwicklung, Mehrgenerationenwohnen, bezahlbarer Wohnraum, Straßen und kommunale Wärmeplanung: die Positionen der CDU Hochdorf.",
    blocks: [
      {
        type: "heading",
        text: "Nachhaltigkeit - Zukunft gestalten, Zukunft erhalten",
      },
      {
        type: "paragraph",
        text: "Das Thema Nachhaltigkeit umfasst in unserer Gemeinde alle Bestrebungen und Maßnahmen, die darauf abzielen, langfristig eine lebenswerte Umgebung für die Bewohner zu schaffen, ohne dabei die Ressourcen für künftige Generationen zu erschöpfen. Das ist für uns kein Lippenbekenntnis, sondern bezieht sich auf ökologische, soziale und ökonomische Aspekte und zielt auf eine ausgewogene Entwicklung, die Umweltschutz, soziale Gerechtigkeit und wirtschaftliches Wachstum miteinander verbindet. Das ist unser Antrieb für unsere Zukunft.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/nachhaltigkeit.jpg",
          alt: "Zwei Hände formen ein schützendes Dach über einem kleinen Baum",
          width: 598,
          height: 336,
        },
      },
      {
        type: "heading",
        text: "Quartiersentwicklung, Mehrgenerationenwohnen und bezahlbarer Wohnraum - für uns Themen mit Zukunft",
      },
      {
        type: "paragraph",
        text: "Die Quartiersentwicklung ist ein wichtiger Aspekt bei der Schaffung lebenswerter und bezahlbarer Wohnräume und stellt die gesamtheitliche Planung zur Weiterentwicklung eines Wohngebietes dar. Darin lässt sich eine Vielzahl von Aspekten wie Wohnen, ärztliche Versorgung (z.B. über ein Medizinisches Versorgungszentrum (MVZ)), Arbeiten, Freizeit, Mobilität, Umwelt, soziale Integration und wirtschaftliche Entwicklung in einem integrierten Ansatz betrachten, um die Bedürfnisse der Bewohner zu berücksichtigen.",
      },
      {
        type: "paragraph",
        text: "Ein weiterer wichtiger Ansatz dabei ist das Mehrgenerationenwohnen. Dies fördert nicht nur den Austausch und die Interaktion zwischen Menschen unterschiedlichen Alters, sondern trägt auch zur Entwicklung eines vielfältigen und lebendigen Quartiers bei. Durch die Zusammenführung von Menschen verschiedener Generationen entsteht ein unterstützendes soziales Netzwerk, in dem sich Bewohner gegenseitig helfen und unterstützen können. Dies fördert maßgeblich die Steigerung der Lebensqualität und sorgt für ein respektvolles Miteinander.",
      },
      {
        type: "paragraph",
        text: "Ein weiterer Vorteil von Mehrgenerationenwohngebieten liegt in der effizienten Mehrfachnutzung von Ressourcen. Durch gemeinsam genutzte Einrichtungen wie Küchen, Waschräume und Gemeinschaftsräume können Kosten gesenkt und die Umweltbelastung reduziert werden. Dies trägt zu einer nachhaltigen Quartiersentwicklung bei, die sowohl ökologische als auch ökonomische Vorteile bietet.",
      },
      {
        type: "paragraph",
        text: "Die gegenseitige Unterstützung bei der Kinderbetreuung oder der Versorgung älterer Mitmenschen ist ein weiterer wichtiger Aspekt. Dies fördert nicht nur die Verbundenheit innerhalb der Gemeinschaft, sondern entlastet auch individuelle Haushalte und trägt zur Vereinbarkeit von Familie und Beruf bei.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/wohnen.jpg",
          alt: "Visualisierung eines Wohnquartiers mit Holz- und Backsteinhäusern, Bäumen und einem Fußweg",
          width: 701,
          height: 415,
        },
      },
      {
        type: "paragraph",
        text: "Die gegenseitige Unterstützung bei der Kinderbetreuung oder der Versorgung älterer Mitmenschen ist ein weiterer wichtiger Aspekt. Dies fördert nicht nur die Verbundenheit innerhalb der Gemeinschaft, sondern entlastet auch individuelle Haushalte und trägt zur Vereinbarkeit von Familie und Beruf bei. Die Bezahlbarkeit von Wohnraum hängt oftmals stark von den aktuell zu Verfügung stehenden staatlichen Förderprogrammen, Sozialwohnungsbauprogrammen und Steuervorteilen ab welche gezielt geprüft werden sollten, um die Rentabilität von Wohnprojekten mit niedrigeren Mieten zu erhöhen. Das Erbbaurecht kann ebenfalls eine Lösung sein, indem es beiden Parteien ermöglicht, die Nutzung und Entwicklung des Grundstücks gemeinsam zu planen und umzusetzen.",
      },
      {
        type: "paragraph",
        text: "Weitere innovative Ansätze im Wohnungsbau, wie modulare Bauweise, Nutzung kostengünstiger Baumaterialien oder alternative Bauformen wie Tiny Houses, können ebenfalls zur Schaffung von bezahlbarem Wohnraum beitragen. Eine Überprüfung und Anpassung von Bauregulierungen und Vorschriften kann zudem bürokratische Hindernisse beseitigen und den Bau bezahlbarer Wohnräume erleichtern, ohne dabei die Sicherheit und Qualität zu vernachlässigen.",
      },
      {
        type: "paragraph",
        text: "Durch die Umsetzung dieser Maßnahmen streben wir an, die Schaffung von bezahlbarem Wohnraum zu fördern und sicherzustellen, dass alle Bewohnerinnen und Bewohner Zugang zu angemessenem, lebenswertem und erschwinglichem Wohnraum haben und gleichzeitig ein lebendiges und nachhaltiges Quartier für unsere Heimat entsteht.",
      },
      {
        type: "heading",
        text: "Eigenkontrollverordnung, Straßen und Brücken",
      },
      {
        type: "paragraph",
        text: "Die Eigenkontrollverordnung regelt, dass die Verantwortung für die Kontrolle und Instandhaltung von Straßen und Brücken bei den Kommunen liegt. Diese sind verpflichtet, die Infrastruktur im Ort im Auge zu behalten und regelmäßig zu überprüfen. Bei Bedarf müssen Sanierungsmaßnahmen eingeleitet werden, um die Sicherheit und Funktionsfähigkeit der Straßen und Brücken zu gewährleisten. Es ist wichtig, dass die Verantwortlichen die Infrastruktur kontinuierlich überwachen und instandhalten, um Unfälle und Schäden zu vermeiden.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/strasse.jpg",
          alt: "Straße mit stark beschädigtem, mehrfach geflicktem Asphalt",
          width: 239,
          height: 319,
        },
      },
      {
        type: "heading",
        text: "Kommunale Wärmeplanung - was kommt da auf uns zu?",
      },
      {
        type: "paragraph",
        text: "Alle Kommunen stehen in den nächsten Jahren vor einer Reihe von Herausforderungen und Anforderungen an die kommunale Wärmeplanung, die sich aus dem zunehmenden Druck zur Reduzierung der CO2-Emissionen, der Notwendigkeit der Energiewende und den Erwartungen der Bürger an eine nachhaltige und kosteneffiziente Wärmeversorgung ergeben. Kommunale Wärmeplanung ist ein komplexer Prozess, der strategisches Denken, interdisziplinäre Zusammenarbeit und die Einbindung lokaler Akteure erfordert, um die gesetzlichen Anforderungen zu erfüllen.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/waerme.jpg",
          alt: "Hand hält eine Glaskugel mit grünen Blättern, umgeben von Symbolen für erneuerbare Energien",
          width: 640,
          height: 448,
        },
      },
      {
        type: "paragraph",
        text: "Diese Vorgaben fließen direkt in konkrete Entwicklungen der Kommune ein, um eine effiziente, nachhaltige und zukunftsfähige Wärmeversorgung zu gewährleisten. Dies erfordert eine vorausschauende Planung und Koordination sowie eine gewisse (auch technische) Flexibilität, um Synergien zu nutzen und Konflikte zu vermeiden. Da die Umsetzung dieser Maßnahmen oft mit erheblichen Investitionen verbunden ist, gilt es Finanzierungsmodelle zu entwickeln, die sowohl für die Kommune als auch für private Haushalte und Unternehmen tragbar sind.",
      },
      {
        type: "paragraph",
        text: "Dies kann die Nutzung von Fördermitteln, die Entwicklung von Betreibermodellen oder die Einbindung privater Investoren umfassen. Für uns ist eine frühzeitige Einbindung der Bürger in Verbindung mit einer transparenten Kommunikation und der Ermöglichung von Bürgerbeteiligung ist dabei ein wichtiger Erfolgsfaktor und stellt Unsere Werte dar.",
      },
      {
        type: "heading",
        text: "Umweltverträgliche Ortsplanung - wie hilft sie uns?",
      },
      {
        type: "paragraph",
        text: "Eine umweltfreundliche Ortsplanung in den Gemeinden kann verschiedene Aspekte berücksichtigen, um eine nachhaltige und lebenswerte Umgebung für die Bewohner zu schaffen.",
      },
      {
        type: "paragraph",
        text: "Im Bereich der Mobilität ist die Förderung des öffentlichen Verkehrs und der Fahrradinfrastruktur - wie sie derzeit aktiv angegangen wird - ein wichtiges Element, um den Autoverkehr zu reduzieren. Sichere Gehwege sind ein weiteres Element, um den Fußgängerverkehr zu erleichtern. Das geplante Car-Sharing-System wird auch bei uns in Zukunft an Bedeutung gewinnen.",
      },
      {
        type: "paragraph",
        text: "Bei anstehenden Bau- und Sanierungsvorhaben, auch bei gemeindeeigenen Projekten, werden wir auf die Energieeffizienz der Maßnahmen achten und die Nutzung regenerativer Ressourcen einfordern. Dazu gehören die Bereiche Energieerzeugung sowie Gebäudeeffizienz durch geringen Heizwärmebedarf, Gebäudesteuerung und z.B. Regenwassernutzung oder Dachbegrünung zur Förderung der Biodiversität und Vermeidung von Hitzeinseln.",
      },
      {
        type: "paragraph",
        text: "Das Thema Abfallvermeidung wird in Zukunft weiter an Bedeutung gewinnen. Mehrwegverpackungen und der Einkauf bei regionalen Produzenten und Anbietern sind hier bereits ein sinnvoller Schritt. Darüber hinaus können viele Produkte durch Reparatur weiter genutzt werden. So könnte der Warentauschtag durch ein Repair-Café ergänzt werden. Was dann noch übrig bleibt, wird sauber getrennt entsorgt.",
      },
    ],
  },
  {
    slug: "talbachrenaturierung",
    label: "TOP 3: Talbachrenaturierung und Hochwasserschutz",
    title: "TOP 3: Die Talbachrenaturierung",
    description:
      "Warum die Renaturierung des Talbachs für Hochwasserschutz, Artenvielfalt und Grundwasser in Hochdorf wichtig ist und wie die CDU sie unterstützt.",
    blocks: [
      {
        type: "paragraph",
        text: "Die Talbachrenaturierung ist ein wichtiger Bestandteil des Hochwasserschutzes, da natürliche Bachläufe dazu beitragen können, Hochwasser besser zu kontrollieren und abzuleiten. Durch die Renaturierung der Talbachläufe können ökologische Lebensräume verbessert und die Biodiversität gefördert werden. Darüber hinaus trägt die Renaturierung dazu bei, dass das Wasser besser versickern kann und somit das Grundwasser langfristig sichert. Zusätzlich können dadurch wertvolle Öko- bzw. Ausgleichspunkte angerechnet werden - wir sehen uns dabei als aktive Unterstützer in diesen Prozessen.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/talbach.jpg",
          alt: "Bachlauf unter dicht bewachsenen Bäumen im Sonnenlicht",
          width: 1024,
          height: 683,
        },
      },
    ],
  },
  {
    slug: "energieversorgung",
    label: "TOP 4: Energieversorgung",
    title: "TOP 4: CO2 - Neutralität und eigene dezentrale Energieversorgung auf kommunaler Ebene",
    description:
      "CO2-Neutralität und eine eigene, dezentrale Energieversorgung für Hochdorf: erneuerbare Energien vor Ort, Bürgerbeteiligung und Genossenschaften.",
    blocks: [
      {
        type: "paragraph",
        text: "Mit lokalen Energieerzeugungsanlagen aus erneuerbaren Energiequellen wie z.B. Sonne, Wind oder Biomasse können wir unseren Beitrag zur Energiewende leisten und den Bedarf an fossilen Brennstoffen reduzieren, was zu einer deutlichen Verringerung der Treibhausgasemissionen und damit zur Bekämpfung des Klimawandels beiträgt.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/energie.jpg",
          alt: "Person mit Smartphone vor einem Feld, darüber Symbole für eine vernetzte Energieversorgung",
          width: 580,
          height: 290,
        },
      },
      {
        type: "paragraph",
        text: "Dabei ermöglicht uns die lokale Energieerzeugung unabhängiger von externen Energiequellen und Versorgern zu werden und damit unsere Energieversorgungssicherheit zu verbessern. Dies wird mit Erfolg von in vielen Kommunen so praktiziert und kann wirtschaftliche Vorteile für die Gemeinde oder auch unseren Gewerbetreibenden mit sich bringen.",
      },
      {
        type: "paragraph",
        text: "Durch die Schaffung von Arbeitsplätzen in der erneuerbaren Energiewirtschaft, die Förderung von lokalen Lieferketten sowie die Reduzierung der Ausgaben für den Kauf von externer Energie können wir langfristig Kosten einsparen und die lokale Wirtschaft stärken - mit aktiver Einbeziehung der Bürgerinnen und Bürger organisiert über Genossenschaften bei gemeinschaftlichen Energieprojekte wie Solaranlagen auf Gemeindedächern oder z.B. von Bio-Gasanlagen. Damit fördern wir das Gemeinschaftsgefühl und das Engagement der Bewohnerinnen und Bewohner für eine nachhaltige Entwicklung im Ort - nehmen Sie uns beim Wort.",
      },
    ],
  },
  {
    slug: "schule-und-schulentwicklung",
    label: "TOP 5: Schule und Schulentwicklung",
    title: "TOP 5: Schule und Schulentwicklung",
    description:
      "Ganztagsbetreuung ab 2026/27, Schulkindbetreuung und die Erweiterung der Breitwiesenschule: die Ziele der CDU Hochdorf für die Schulentwicklung.",
    blocks: [
      {
        type: "paragraph",
        text: "Der Rechtsanspruch auf Ganztagsbetreuung für Kinder im Grundschulalter kommt ab dem Schuljahr 2026/27. Der Rechtsanspruch wird schrittweise, beginnend mit Klasse 1, umgesetzt.",
      },
      {
        type: "paragraph",
        text: "Ganztägige Bildungs- und Betreuungsangebote unterstützen eine bessere Vereinbarkeit von Familie und Beruf und fördern die Teilhabechancen von Schülerinnen und Schülern. Wir werden aktiv daran mitarbeiten und sämtliche Schritte unterstützen, gute Bildungs- und Betreuungsangebote für unsere Kinder zu gestalten.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/schule.jpg",
          alt: "Schulgebäude mit orangefarbener Fassade und Solaranlage auf dem Vordach",
          width: 1035,
          height: 582,
        },
      },
      {
        type: "paragraph",
        text: "Jedes Kind soll die Möglichkeit haben, ein schulisches Ganztagsangebot kostenfrei in Anspruch zu nehmen. Darüber hinaus kann die Schulkindbetreuung integriert werden.",
      },
      {
        type: "paragraph",
        text: "Dazu bedarf es unter anderem eines entsprechenden Raumkonzeptes. An unserer Breitwiesenschule stehen bauliche Veränderungen und Erweiterungen an. Gerne möchten wir Ideen für flexible Raumnutzungsmodelle, altersspezifische Freizeit- und Lernräume für eine zukunftsorientierte Schule einbringen.",
      },
    ],
  },
  {
    slug: "digitalisierung",
    label: "TOP 6: Digitalisierung",
    title: "TOP 6: Digitalisierung",
    description:
      "Online-Terminvergabe im Bürgerbüro und ein digitaler Kümmerer-Kasten: die Vorschläge der CDU Hochdorf für mehr Bürgernähe durch Digitalisierung.",
    blocks: [
      {
        type: "paragraph",
        text: "Mit der Online-Terminvergabe für das Bürgerbüro können Bürgerinnen und Bürger bequem von zu Hause aus Termine für verschiedene Anliegen vereinbaren. So können lange Wartezeiten vermieden und ein reibungsloser Ablauf im Bürgerbüro gewährleistet werden. Ein weiterer wichtiger Baustein für mehr Bürgernähe ist ein „Digitaler-Kümmerer-Kasten“, in dem auch Fotos hochgeladen werden können.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/digital.jpg",
          alt: "Bündel leuchtender Glasfaserkabel",
          width: 1024,
          height: 604,
        },
      },
    ],
  },
  {
    slug: "finanzen",
    label: "TOP 7: Finanzen der Gemeinde Hochdorf",
    title: "TOP 7: Finanzen der Gemeinde Hochdorf",
    description:
      "Anstehende Investitionen von über 20 Millionen Euro bei knappen Mitteln: Die CDU Hochdorf steht für solide Finanzen und sorgfältige Entscheidungen.",
    blocks: [
      {
        type: "paragraph",
        text: "Die Gemeinde Hochdorf steht vor großen finanziellen Herausforderungen. Es ist heute wichtiger denn je, mit soliden Finanzen wichtige Zukunftsinvestitionen tätigen zu können. Leider werden auch von der großen Politik in Berlin immer mehr Aufgaben auf die Kommunen abgewälzt, was den finanziellen Spielraum von Gemeinden wie Hochdorf erheblich einschränkt.",
      },
      {
        type: "paragraph",
        text: "Aktuell steht für Hochdorf eine lange Liste von Investitionen an:",
      },
      {
        type: "list",
        style: "bullet",
        items: [
          "Schulerweiterung (2,5-3-zügig) und auswärtige Schulinvestitionen",
          "Kindergärten",
          "Baugebiet Obeswiesen/Mittleres Feld",
          "Mobilität - Straßenbau (hoher Sanierungsbedarf), Rad- und Gehwege",
          "Brückensanierungen",
          "Zentralisierung und Modernisierung des Zweckverbandes Ho/Rei",
          "Talbachsanierung und Hochwasserschutz",
          "Park- und Festplatz Breitwiesenareal",
          "Sanierung Breitwiesenhalle",
          "Sicherstellung der medizinischen Versorgung (z.B. MVZ)",
          "Folgekosten verschiedener Investitionen",
        ],
      },
      {
        type: "image",
        image: {
          src: "/img/program/finanzen.jpg",
          alt: "Aufgefächerte Euro-Geldscheine",
          width: 454,
          height: 275,
        },
      },
      {
        type: "paragraph",
        text: "Im letzten Hochdorfer Haushaltsplan wurde bereits ein Großteil der genannten Investitionen auch für den Zeitraum 2024 bis 2027 dargestellt. Dies sind bereits über 20 Millionen Euro, wobei hier noch nicht alle genannten Aufgaben abgedeckt sind. Bereits hierfür wird laut Plan eine Kreditaufnahme von ca. 5 Mio. € erforderlich sein, um einen handlungsfähigen Zahlungsmittelbestand zu erreichen. Sollten alle Projekte realisiert werden, wären weitere Millionen € erforderlich.",
      },
      {
        type: "paragraph",
        text: "Fazit ist, dass der zukünftige Gemeinderat mit großer Sorgfalt und Vernunft über Maßnahmen mit großen finanziellen Auswirkungen entscheiden muss. Nicht unbedingt notwendige Ausgaben sind zu vermeiden.",
      },
    ],
  },
  {
    slug: "vereinsleben",
    label: "TOP 8: Bürgerschaftliches Engagement - Vereinsleben",
    title: "TOP 8: Bürgerschaftliches Engagement - Vereinsleben",
    description:
      "Vereine und Ehrenamt stärken den Zusammenhalt in Hochdorf. Die CDU will bürgerschaftliches Engagement aktiv fördern und würdigen.",
    blocks: [
      {
        type: "paragraph",
        text: "Wir sind stolz auf unser Hochdorfer Vereinsleben und dem bürgerlichen Engagement in vielen Bereichen unseres Zusammenlebens. Ein aktives Vereinsleben sind wesentliche Säulen einer lebendigen und resilienten Gemeinschaft und spielen eine zentrale Rolle für den sozialen Zusammenhalt und die Lebensqualität in einer Ortschaft. Dies stärkt die sozialen Bindungen und schafft ein unterstützendes Netzwerk, das besonders in Zeiten von Krisen als stabilisierendes Element wirkt.",
      },
      {
        type: "paragraph",
        text: "Unsere Vereine und bürgerschaftliches Engagement bieten Plattformen für die Integration verschiedener Bevölkerungsgruppen. Sie ermöglichen es Neubürgern, Anschluss zu finden, und fördern den interkulturellen Austausch und das Verständnis.",
      },
      {
        type: "paragraph",
        text: "Eine besondere Rolle spielt dabei die Bewahrung von kulturellen Traditionen und Bräuchen. Sie tragen dazu bei, unser kulturelles Erbe zu pflegen und weiterzugeben, was die Identität einer Gemeinde stärkt und den Bewohnern ein Gefühl von Zugehörigkeit gibt.",
      },
      {
        type: "paragraph",
        text: "Durch die Vielzahl an Aktivitäten und Veranstaltungen leisten die Vereine einen ökonomischen Nutzen und stärken damit die Gemeinde und Wirtschaft. Das vielfältige Angebot der Vereine in den Bereichen Sport, Kultur, Freizeit und soziales Engagement verbessert sich die Lebensqualität in unserer Gemeinde und bietet jedem die Möglichkeit zur persönlichen Entwicklung, Gesundheitsförderung und sinnvollen Freizeitgestaltung.",
      },
      {
        type: "paragraph",
        text: "Daher ist es für uns angesichts dieser vielfältigen Vorteile entscheidend, dass wir bürgerliches Engagement und Vereine aktiv fördern. Dies kann durch finanzielle Unterstützung, Bereitstellung von Räumlichkeiten (wie z.B. dem neuen Vereinslager) und Ressourcen, Anerkennung und Würdigung des Engagements sowie durch die Schaffung von Rahmenbedingungen, die das Gründen und Betreiben von Vereinen erleichtern, erfolgen.",
      },
      {
        type: "image",
        image: {
          src: "/img/program/team.jpg",
          alt: "Die Kandidatinnen und Kandidaten der CDU Hochdorf auf einer Wiese, im Hintergrund Hochdorf",
          width: 804,
          height: 536,
        },
      },
      {
        type: "paragraph",
        text: "Ihre CDU Hochdorf - Wir gehen das für Sie an!",
      },
    ],
  },
];

/**
 * Looks up a topic of the election program.
 *
 * @param slug - URL part of the topic
 * @returns the topic, undefined if there is none with this slug
 */
export function findTopic(slug: string): Topic | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}

/**
 * Finds the topics to link to before and after a topic.
 *
 * @param slug - URL part of the current topic
 * @returns the neighbors; both missing for an unknown slug
 */
export function getTopicNeighbors(slug: string): TopicNeighbors {
  const index = TOPICS.findIndex((topic) => topic.slug === slug);
  const known = index >= 0;
  return {
    previous: known ? TOPICS[index - 1] : undefined,
    next: known ? TOPICS[index + 1] : undefined,
  };
}
