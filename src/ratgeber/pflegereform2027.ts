// Ratgeber: Pflegereform 2027 (Stand 13.12.2026)
// Quellen: Bundesregierung (Pflegeneuordnungsgesetz, FAQ), Deutscher Bundestag (Textarchiv kw50/2026),
// Barmer (Pflegereform 2027, Stand 11.12.2026), pflege.de, AOK, DAK (nur Entwurfsstand, nicht verwendet)

export interface RatgeberFaq { q: string; a: string }


const content = `
<figure style="margin:0 0 32px;border-radius:12px;overflow:hidden;box-shadow:0 4px 18px rgba(0,0,0,0.10);">
  <picture>
    <source srcset="/static/pflegereform-2027-unterlagen-kuechentisch.webp" type="image/webp">
    <img src="/static/pflegereform-2027-unterlagen-kuechentisch.jpg" alt="Pflegereform 2027: Was sich für Pflegebedürftige und Angehörige ändert" width="820" height="420" loading="lazy" style="width:100%;height:420px;object-fit:cover;display:block;">
  </picture>
  <figcaption style="font-size:0.8rem;color:var(--text-light);padding:8px 12px;background:#FBF7F2;">Bescheide, Kalender und Notizen: Wer die Änderungen kennt, kann die Pflegeleistungen für 2027 in Ruhe planen. (KI-generiertes Bild)</figcaption>
</figure>

<blockquote>
<p><strong>Stand: 13. Dezember 2026.</strong> Der Bundestag hat das Gesetz am 11. Dezember 2026 beschlossen. Der Bundesrat soll sich am 18. Dezember 2026 damit befassen, anschließend soll die Verkündung im Bundesgesetzblatt erfolgen. Dieser Ratgeber stützt sich auf bisherige Veröffentlichungen der Bundesregierung und des Bundestags sowie auf Informationen von Pflegekassen und Pflegeportalen (die Quellen werden am Ende des Artikels genannt).</p>
</blockquote>

<h2>Weshalb soll es im Jahr 2027 eine Pflegereform geben?</h2>
<p>Nach Angaben der Bundesregierung fehlt der Pflegeversicherung Geld. Im Jahr 2027 sollen es 7,6 Milliarden Euro sein, im Jahr 2028 wohl mehr als 15 Milliarden Euro. Das Ziel ist deshalb, den allgemeinen Beitragssatz der Pflegeversicherung bei 3,6 Prozent stabil zu halten, die Ausgaben zu begrenzen und die Einnahmen insgesamt zu erhöhen.</p>
<p>Der erste Regierungsentwurf war für Pflegebedürftige und ihre Angehörigen ein herber Schlag ins Gesicht. So sollte die Verhinderungspflege zur Entlastung der pflegenden Angehörigen komplett entfallen. Auch der Entlastungsbetrag sollte jeden Monat verfallen, wenn er nicht im selben Monat aufgebraucht wird. Glücklicherweise wurde im Gesetzgebungsverfahren vieles zugunsten der Pflegebedürftigen abgemildert oder gestrichen.</p>
<p>Viele Schlagwörter wie „Entlastungsbudget“, „Sozialraumbudget“ oder „Überbrückungsbudget“ waren im Umlauf und haben für viel Verwirrung gesorgt. Vom Entwurfsstand ist fast nichts übrig geblieben. Geblieben ist vor allem der Überbrückungsbetrag, der weiter unten erklärt wird.</p>

<h2>Die Änderungen im Kurz-Überblick</h2>
<p>In der folgenden Tabelle wird ersichtlich, was sich bei den wichtigsten Leistungen geändert hat:</p>
<div class="ratgeber-table-wrap">
<table class="ratgeber-table">
<thead><tr><th>Leistung</th><th>Bisher</th><th>Ab 2027 / 2028</th></tr></thead>
<tbody>
<tr><td><strong>Pflegegeld</strong> (Pflegegrad 2–5)</td><td data-label="Bisher">347 / 599 / 800 / 990 Euro im Monat</td><td data-label="Ab 2027 / 2028">Bleibt wie bisher; ab 01.01.2028 erfolgt für jeden Pflegegrad eine gleiche Steigerung um 9 €</td></tr>
<tr><td><strong>Pflegesachleistung</strong></td><td data-label="Bisher">je nach Pflegegrad</td><td data-label="Ab 2027 / 2028">Bleibt wie bisher</td></tr>
<tr><td><strong>Entlastungsbetrag</strong> (Pflegegrad 1)</td><td data-label="Bisher">131 € im Monat; die Beträge können monatlich angespart und sogar bis ins Folgejahr (30.06.) mitgenommen werden</td><td data-label="Ab 2027 / 2028">Bestandsschutz bis zum 30. Juni 2028</td></tr>
<tr><td><strong>Entlastungsbetrag</strong> (Pflegegrad 2 bis 5)</td><td data-label="Bisher">131 € im Monat; die Beträge können monatlich angespart und sogar bis ins Folgejahr (30.06.) mitgenommen werden</td><td data-label="Ab 2027 / 2028">Auszahlung pro Quartal; in Summe 393 €. Nach Ablauf des jeweiligen Quartals verfällt der Entlastungsbetrag.</td></tr>
<tr><td><strong>Verhinderungs- und Kurzzeitpflege</strong></td><td data-label="Bisher">Gemeinsamer Jahresbetrag bis 3.539 €; flexibel einsetzbar für Ersatzpflegepersonen, den ambulanten Pflegedienst oder Pflegeeinrichtungen</td><td data-label="Ab 2027 / 2028">Verhinderungspflege wird für selbstbeschaffte Ersatzpflegepersonen nach dem jeweiligen Pflegegrad gedeckelt; für akute Notlagen (Versorgung durch den ambulanten Pflegedienst) und die Kurzzeitpflege bleibt der sogenannte „Überbrückungsbetrag“ von bis zu 3.539 €</td></tr>
<tr><td><strong>Pflegehilfsmittel zum Verbrauch</strong></td><td data-label="Bisher">bis 42 Euro im Monat</td><td data-label="Ab 2027 / 2028">nur noch bis zum 25. Lebensjahr</td></tr>
<tr><td><strong>Pflegebegleitung</strong></td><td data-label="Bisher">gibt es nicht</td><td data-label="Ab 2027 / 2028">neu ab 1. Juli 2028</td></tr>
</tbody>
</table>
</div>

<h2>Erläuterung zum Entlastungsbetrag: 393 € pro Quartal statt 131 € jeden Monat</h2>
<p>Der Entlastungsbetrag bleibt bei den Pflegegraden 2 bis 5 erhalten. Ursprünglich sollte er durch das Sozialraumbudget ersetzt werden. Nach aktuellem Stand ist das Sozialraumbudget jedoch hinfällig. Ab dem 01. Januar 2027 ändert sich allerdings der Anspruch: aus den bisherigen monatlichen 131 € wird ein Quartalsbetrag in Höhe von 393 €. Rechnerisch entspricht das genau 3 x 131 € wie zuvor.</p>
<p>Im neuen Jahr verändert sich der Umgang mit dem Geld. Ab 2027 können Sie den Quartalsbetrag beliebig von Januar bis März einsetzen. Wird das Geld bis zum Ende des Quartals nicht eingesetzt, kann es nicht mehr wie bisher angespart werden, sondern verfällt.</p>
<p>Der Betrag lässt sich weiterhin für die Tages- und Nachtpflege, für die Kurzzeitpflege, für Betreuungsdienste sowie für anerkannte Angebote zur Unterstützung im Alltag einsetzen, etwa Haushaltshilfe oder Alltagsbegleitung, wie sie auch <a href="/leistungen" style="color:var(--accent);">Auxilium durch Kristina Bronner</a> anbietet. Die bis Ende 2026 geltende Monatsregel beschreibt der Ratgeber zum <a href="/ratgeber/entlastungsbetrag-131-euro-nutzen" style="color:var(--accent);">Entlastungsbetrag</a>.</p>

<h2>Erläuterung zur Verhinderungspflege, Kurzzeitpflege und dem neuen Überbrückungsbetrag</h2>
<p>Die selbst organisierte Verhinderungspflege bleibt zum Glück nach wie vor möglich. Neu ist jedoch, dass der Anspruch auf den Gesamtbetrag von 3.539 € pro Kalenderjahr in dieser Art nicht mehr besteht. Die Verhinderungspflege kann nur noch gestaffelt, je nach Pflegegrad, verwendet werden:</p>
<ul>
<li>Pflegegrad 2: bis zu 1.100 €</li>
<li>Pflegegrad 3: bis zu 1.650 €</li>
<li>Pflegegrad 4: bis zu 2.375 €</li>
<li>Pflegegrad 5: bis zu 3.000 €</li>
</ul>
<p>Aus dem bisherigen Jahresbetrag von 3.539 € wird der sogenannte Überbrückungsbetrag für die Pflegegrade 2 bis 5. Daraus soll eine gegebenenfalls nötige Kurzzeitpflege oder eine ambulante Pflegesachleistung in pflegerischen Akutsituationen bezahlt werden.</p>
<p>Wird für die selbst organisierte Verhinderungspflege bei Pflegegrad 3 beispielsweise der Höchstbetrag von 1.650 € verwendet, wird dieses Geld vom Gesamtbetrag von 3.539 € abgezogen. Es bleiben dann noch 1.889 € für eine Kurzzeitpflege oder eine Akutsituation. Wie die Verhinderungspflege bis Ende 2026 funktioniert, steht im Ratgeber <a href="/ratgeber/verhinderungspflege-richtig-nutzen" style="color:var(--accent);">Verhinderungspflege richtig nutzen</a>.</p>

<h2>Erläuterung zu den Pflegegraden ab 2027</h2>
<p>Wer bereits einen Pflegegrad hat, behält diesen. Hier gilt der sogenannte Bestandsschutz für bereits eingestufte Personen. Findet jedoch eine Neubegutachtung statt, zum Beispiel bei einer gewünschten Erhöhung des Pflegegrades oder bei einer Verbesserung des Gesundheitszustandes, wird nach den neuen, strengeren Punktekriterien bewertet. Nach den bisher vorliegenden Gesetzesfassungen verändern sich die Punktgrenzen ab 2027 wie folgt:</p>
<ul>
<li>Pflegegrad 1: von 12,5 auf 15 Punkte</li>
<li>Pflegegrad 2: von 27 auf 30 Punkte</li>
<li>Pflegegrad 3: von 47,5 auf 50 Punkte</li>
<li>Pflegegrad 4 und 5: unverändert</li>
</ul>
<p>Wie die Einstufung grundsätzlich funktioniert, erklärt der Ratgeber <a href="/ratgeber/pflegegrade-erklaert" style="color:var(--accent);">Pflegegrade einfach erklärt</a>.</p>

<h2>Was noch offen ist</h2>
<p>Der Bundesrat muss sich noch mit dem Gesetz befassen. Da es sich um ein Einspruchsgesetz handelt, könnte er den Vermittlungsausschuss anrufen und den Zeitplan verzögern. Verbindlich ist daher erst der im Bundesgesetzblatt verkündete Text. Das gilt auch für die genauen Punktgrenzen der Pflegegrade und für die Frage, ob und wie lange ungenutzte Entlastungsbeträge aus 2026 noch ins neue Jahr mitgenommen werden können. Dazu gibt es bisher unterschiedliche Angaben, fragen Sie hier am besten bei Ihrer Pflegekasse nach.</p>

<p style="font-size:0.85rem;color:var(--text-light);"><strong>Quellen:</strong> <a href="https://www.bundesregierung.de/breg-de/aktuelles/pflegeneuordnungsgesetz-2454862" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Bundesregierung: Im Bundestag beschlossen – Pflegeneuordnungsgesetz</a>; <a href="https://www.bundestag.de/dokumente/textarchiv/2026/kw50-de-pflegeneuordnung-1243524" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Deutscher Bundestag: Pflegereform mit zahlreichen Änderungen beschlossen</a>; <a href="https://www.barmer.de/unsere-leistungen/pflege/pflegereform-2027" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Barmer: Pflegereform 2027</a> (Stand 11.12.2026); <a href="https://www.pflege.de/pflegegesetz-pflegerecht/pflegeneuordnungsgesetz-pnog/" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">pflege.de: Pflegeneuordnungsgesetz (PNOG)</a>.</p>

<h2>Pflegeberatung in Bruchsal, Forst und Umgebung: Was Auxilium tun kann</h2>
<p>Das Pflegeneuordnungsgesetz soll ab 2027 bundesweit gelten. Das sorgt für viel Unsicherheit und wirft bei vielen Familien Fragen auf. Wenn Sie nicht sicher sind, was sich für Sie mit Ihrem Pflegegrad ändert, ist Auxilium auf Wunsch nach wie vor an Ihrer Seite.</p>
<p>In einer <a href="/beratung" style="color:var(--accent);">persönlichen Pflegeberatung</a> erklärt Kristina Bronner von Auxilium Ihnen, welche Veränderungen auf Sie zukommen, und unterstützt Sie bei allen weiteren Fragen. Als anerkannter Entlastungsdienstleister hilft sie Ihnen außerdem bei der Organisation der <a href="/leistungen" style="color:var(--accent);">häuslichen Versorgung</a>, etwa mit Betreuung oder hauswirtschaftlicher Hilfe.</p>
<p>Auxilium ist in <a href="/pflege/bruchsal-76646" style="color:var(--accent);">Bruchsal</a>, <a href="/pflege/forst-76694" style="color:var(--accent);">Forst</a>, <a href="/pflege/karlsdorf-neuthard-76689" style="color:var(--accent);">Karlsdorf-Neuthard</a>, <a href="/pflege/graben-neudorf-76676" style="color:var(--accent);">Graben-Neudorf</a> und Umgebung tätig. Sollten bei Ihnen noch Unklarheiten in Bezug auf die Reform bestehen, klären Sie das am besten im <a href="/kontakt" style="color:var(--accent);font-weight:700;">persönlichen Gespräch</a>. Weitere Tipps für Angehörige finden Sie im Ratgeber <a href="/ratgeber/pflegende-angehoerige-selbst-schuetzen" style="color:var(--accent);">Pflegende Angehörige entlasten</a>.</p>
`

export const pflegereform2027Faq: RatgeberFaq[] = [
  { q: 'Wann tritt die Pflegereform 2027 in Kraft?',
    a: 'Das Pflegeneuordnungsgesetz soll überwiegend am 1. Januar 2027 in Kraft treten. Einzelne Teile folgen später: das höhere Pflegegeld am 1. Januar 2028, die Pflegebegleitung am 1. Juli 2028. Zuvor befasst sich der Bundesrat am 18. Dezember 2026 mit dem Gesetz, danach wird es im Bundesgesetzblatt verkündet.' },
  { q: 'Ist die Pflegereform 2027 schon beschlossen?',
    a: 'Der Bundestag hat sie am 11. Dezember 2026 beschlossen. Es fehlt noch der zweite Durchgang im Bundesrat. Da es ein Einspruchsgesetz ist, kann die Länderkammer es nicht allein stoppen, aber den Vermittlungsausschuss anrufen und die Sache so verzögern.' },
  { q: 'Wird das Pflegegeld 2027 erhöht?',
    a: 'Nein. Im Jahr 2027 bleibt das Pflegegeld gleich. Zum 1. Januar 2028 steigt es in den Pflegegraden 2 bis 5 um jeweils 9 Euro im Monat. Ab 2029 sollen die Leistungsbeträge jährlich an die Preisentwicklung angepasst werden.' },
  { q: 'Muss ich wegen der Pflegereform einen neuen Antrag stellen?',
    a: 'Für die bestehenden Leistungen nach aktuellem Stand nicht. Versicherte müssen nichts unternehmen, bei Änderungen informieren die Pflegekassen voraussichtlich schriftlich. Wie Ihre eigene Pflegekasse vorgeht, erfahren Sie am schnellsten durch eine kurze Nachfrage dort.' },
  { q: 'Kann mein Pflegegrad 2027 herabgestuft werden?',
    a: 'Nicht allein wegen der Reform. Bestehende Pflegegrade bleiben nach Angaben des Bundestags (Bestandsschutz) bestehen, bis die Pflegekasse neu begutachtet. Die strengeren Maßstäbe sollen vor allem bei Neuanträgen und Höherstufungen greifen.' },
  { q: 'Steigen 2027 die Beiträge zur Pflegeversicherung?',
    a: 'Der allgemeine Beitragssatz soll bei 3,6 Prozent bleiben. Für einzelne Gruppen wird es teurer: Kinderlose zahlen einen um 0,3 Punkte höheren Zuschlag (insgesamt 4,5 Prozent), die Beitragsbemessungsgrenze steigt zusätzlich um 300 Euro im Monat, und Minijobs werden beitragspflichtig. Für beitragsfrei mitversicherte Ehepartner kommt ab 2028 ein Zuschlag von 0,52 Prozent.' },
  { q: 'Gilt die Reform auch für Pflegeheime?',
    a: 'Die Reform zielt nach aktuellem Stand auf die ambulante Pflege. Die großen Änderungen betreffen also Menschen, die zu Hause gepflegt werden. Für Heimbewohner nennen die ausgewerteten Veröffentlichungen keine nennenswerten Änderungen, endgültig klar ist das erst mit dem verkündeten Gesetzestext.' },
  { q: 'Gibt es für Bruchsal oder Baden-Württemberg andere Regeln?',
    a: 'Nein, die Pflegereform ist ein Bundesgesetz und gilt überall gleich. Vor Ort unterscheiden sich die Angebote, zum Beispiel welche anerkannten Entlastungsdienste es gibt. Bei der Auswahl hilft eine Pflegeberatung in Ihrer Nähe.' }
]

export const pflegereform2027Article = {
  slug: 'pflegereform-2027',
  seoTitle: 'Pflegereform 2027: Was sich in der Pflege ändert | Auxilium',
  title: 'Was ändert sich für Pflegebedürftige im Jahr 2027',
  heroTitle: 'Pflegereform 2027: Welche Änderungen auf Pflegebedürftige und ihre Angehörigen zukommen',
  meta_desc: 'Pflegereform 2027 beschlossen: Was bei Pflegegeld, Entlastungsbetrag, Verhinderungspflege und Pflegegrad gilt – und was noch offen ist. Mit FAQ & Quellen.',
  keywords: 'Pflegereform 2027, Was ändert sich bei der Pflege ab 2027, Pflegegeld 2027, Pflegereform 2027 Pflegegrad',
  cardTitle: 'Pflegereform 2027: Was sich ändert und was noch offen ist',
  category: 'Aktuelles',
  intro: 'Die Pflegereform 2027 wurde am 11.12.2026 im Bundestag beschlossen. Welche Änderungen beim Pflegegeld, dem Entlastungsbetrag und der Verhinderungspflege neu sind, erfahren Sie im folgenden Artikel.',
  lead: 'Die Pflegereform 2027, das „Pflegeneuordnungsgesetz“ (PNOG), wurde am 11. Dezember 2026 beschlossen. Die meisten Regelungen sollen zum 1. Januar 2027 in Kraft treten. Für die meisten Menschen, die zu Hause gepflegt werden, ändert sich zum Glück weniger als ursprünglich befürchtet: Das Pflegegeld, die Pflegesachleistungen sowie die bereits bestehenden Pflegegrade bleiben im Jahr 2027 unverändert. Beim Entlastungsbetrag, bei der Verhinderungspflege und beim neu eingestuften Pflegegrad 1 gibt es ab 2027 jedoch Neuerungen. Lesen Sie in diesem Ratgeber, was beschlossen wurde, wen es betrifft und was noch offen bleibt.',
  readTime: 'ca. 6 Min. Lesezeit',
  datePublished: '2026-12-13',
  dateModified: '2026-12-13',
  image: '/static/pflegereform-2027-unterlagen-kuechentisch.jpg',
  faq: pflegereform2027Faq,
  content
}
