/* Teil 1: Java SE 9 → 27 – für Java-8-Entwickler:innen */
window.COURSE = window.COURSE || { groups: [], sessions: [] };

window.COURSE.groups.push(
  { id: 'se', title: 'Teil 1 · Java SE 9 → 27', short: 'Java SE' },
  { id: 'ee', title: 'Teil 2 · Jakarta EE 11 & Hibernate 7', short: 'Jakarta EE' },
  { id: 'spring', title: 'Teil 3 · Spring Boot für Hibernate/EE-Devs', short: 'Spring' },
  { id: 'praxis', title: 'Teil 4 · Praxis', short: 'Praxis' }
);

window.COURSE.sessions.push(
  /* ------------------------------------------------------------------ */
  {
    id: 'se-releases',
    group: 'se',
    title: 'Release-Modell, LTS & Werkzeuge',
    minutes: 15,
    tags: ['lts', 'release', 'jdk', 'sdkman', 'jshell', 'launcher', 'preview', 'jep', 'java 25', 'java 27'],
    tldr: `Seit Java 9 erscheint <strong>alle 6 Monate</strong> ein neues JDK (März/September), alle 2 Jahre ein <strong>LTS</strong>: 11, 17, 21, <strong>25</strong> (Sept. 2025). Aktuell ist Java 27 (Sept. 2026). Für Produktion: LTS wählen – heute <strong>Java 25</strong>, mindestens 21. Neue Features kommen schrittweise als <em>Preview</em> und werden nach 1–3 Runden final.`,
    points: [
      `<strong>LTS-Linie:</strong> 8 → 11 (2018) → 17 (2021) → 21 (2023) → 25 (2025) → nächstes LTS: 29 (Sept. 2027). Frameworks orientieren sich daran: Spring Boot 4 und Jakarta EE 11 verlangen mindestens Java 17, empfehlen 21/25.`,
      `<strong>JEPs</strong> (JDK Enhancement Proposals) beschreiben jedes Feature. Status-Stufen: <em>Incubator</em> (eigenes Modul <code>jdk.incubator.*</code>) → <em>Preview</em> (nur mit <code>--enable-preview</code>) → <em>final</em>.`,
      `<strong>Distributionen:</strong> Oracle OpenJDK-Builds (nur 6 Monate Updates), Eclipse Temurin, Amazon Corretto, Azul Zulu, Microsoft, Red Hat … – technisch identisch (OpenJDK), Unterschied ist Support-Dauer. Installation &amp; Umschalten bequem mit <code>sdk install java 25-tem</code> (SDKMAN!).`,
      `<strong>JShell</strong> (Java 9): REPL zum Ausprobieren – <code>jshell</code> starten, Code tippen, fertig. Ideal für diesen Kurs.`,
      `<strong>Quellcode direkt starten:</strong> <code>java Hello.java</code> (Java 11, ohne <code>javac</code>), seit Java 22 auch Programme aus mehreren Dateien.`,
      `<strong>Kompakte Quelldateien</strong> (Java 25, final): <code>void main() { IO.println("Hi"); }</code> – ohne Klasse, ohne <code>static</code>, ohne <code>String[] args</code>. Gut für Skripte und Lernbeispiele.`,
      `<strong>Was kam zuletzt?</strong> Java 26: HTTP/3 im <code>HttpClient</code>, Warnungen beim Ändern von <code>final</code>-Feldern per Reflection („final means final“), Applet-API entfernt, AOT-Caching mit jedem GC. Java 27: post-quanten-sichere TLS-Schlüsselaustausch, kompakte Objekt-Header (8 Byte) standardmäßig aktiv; Structured Concurrency, Lazy Constants und primitive Patterns weiterhin im Preview.`
    ],
    table: {
      head: ['Version', 'Wichtigste Features für dich'],
      rows: [
        ['9', 'Modulsystem (JPMS), JShell, <code>List.of</code>/<code>Map.of</code>, <code>Optional</code>-/Stream-Erweiterungen, private Interface-Methoden'],
        ['10', '<code>var</code> für lokale Variablen, <code>List.copyOf</code>, <code>Collectors.toUnmodifiableList</code>'],
        ['11 LTS', 'HTTP-Client, String-Methoden (<code>isBlank</code>, <code>strip</code>, <code>lines</code>, <code>repeat</code>), <code>Files.readString</code>, Single-File-Launcher; <strong>Java-EE-Module (JAXB, JAX-WS, …) entfernt</strong>'],
        ['14', 'Switch-Expressions (final), hilfreiche NullPointerExceptions'],
        ['15/16', 'Text Blocks, Records, Pattern Matching für <code>instanceof</code>, <code>Stream.toList()</code>'],
        ['17 LTS', 'Sealed Classes, starke Kapselung der JDK-Interna'],
        ['21 LTS', '<strong>Virtual Threads</strong>, Pattern Matching für <code>switch</code>, Record Patterns, Sequenced Collections, Generational ZGC'],
        ['22–24', 'Unnamed Variables <code>_</code>, Foreign Function &amp; Memory API, Stream Gatherers, Class-File API, Security Manager endgültig deaktiviert'],
        ['25 LTS', 'Kompakte Quelldateien &amp; Instance-<code>main</code>, <code>IO</code>-Klasse, flexible Konstruktor-Bodies, Module-Import-Deklarationen, Scoped Values, AOT-Profiling'],
        ['26/27', 'HTTP/3, „final means final“, kompakte Objekt-Header als Default, weitere Previews (Structured Concurrency, Lazy Constants, primitive Patterns)']
      ]
    },
    compare: [
      {
        title: 'Hello World – damals und heute',
        left: { label: 'Java 8', lang: 'java', code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hallo Welt");
    }
}
// javac Hello.java && java Hello` },
        right: { label: 'Java 25+', lang: 'java', code: `// Hello.java – kompakte Quelldatei (Java 25)
void main() {
    IO.println("Hallo Welt");
}
// direkt starten, ohne javac:
// java Hello.java` }
      }
    ],
    examples: [
      { label: 'Terminal', lang: 'bash', code: `# JDK installieren und wechseln (https://sdkman.io)
sdk install java 25-tem
sdk use java 25-tem
java -version

# REPL
jshell
jshell> var list = List.of(3, 1, 2)
jshell> list.stream().sorted().toList()
$2 ==> [1, 2, 3]

# Preview-Features ausprobieren (z. B. in Java 27)
java --enable-preview --source 27 Demo.java` }
    ],
    pitfalls: [
      `„Wir bleiben bei 8, das ist LTS“: Öffentliche Gratis-Updates für 8 gibt es nur noch über Vendoren; Frameworks (Spring Boot 3+, Jakarta EE 10+, Hibernate 6+) laufen <strong>nicht</strong> mehr auf Java 8.`,
      `Nicht-LTS-Versionen (26, 27) bekommen nur 6 Monate Updates – für Produktion meist ungeeignet, zum Lernen ideal.`,
      `Preview-Features können sich zwischen Versionen ändern (Beispiel: <code>StructuredTaskScope</code>-API hat sich mehrfach geändert). Kein Preview in Produktionscode.`
    ],
    quiz: [
      { q: 'Welche Java-Version ist (Stand Dezember 2026) das aktuelle LTS-Release?', options: ['Java 21', 'Java 25', 'Java 27'], answer: 1, explain: 'Java 25 erschien im September 2025 als LTS. Java 27 ist aktuell, aber kein LTS – das nächste LTS ist Java 29.' },
      { q: 'Wie nutzt du ein Preview-Feature?', options: ['Es ist automatisch aktiv', 'Mit <code>--enable-preview</code> beim Kompilieren und Ausführen', 'Nur über ein Maven-Plugin'], answer: 1, explain: 'Previews müssen explizit mit <code>--enable-preview</code> (und passender <code>--release</code>/<code>--source</code>-Version) aktiviert werden.' },
      { q: 'Was macht <code>java Hello.java</code> seit Java 11?', options: ['Fehler – .java-Dateien kann man nicht starten', 'Kompiliert im Speicher und führt aus', 'Erzeugt ein JAR'], answer: 1, explain: 'Der Source-Launcher kompiliert in den Speicher und startet direkt – praktisch für Skripte und Experimente.' }
    ],
    links: [
      { label: 'dev.java – offizielles Lernportal', url: 'https://dev.java/learn/', lang: 'EN' },
      { label: 'JDK-Releases & JEPs (OpenJDK)', url: 'https://openjdk.org/projects/jdk/', lang: 'EN' },
      { label: 'Java Almanac – Feature-Übersicht je Version', url: 'https://javaalmanac.io/', lang: 'EN' },
      { label: 'SDKMAN!', url: 'https://sdkman.io/', lang: 'EN' }
    ],
    deeper: [
      { label: 'JEP 512: Compact Source Files and Instance Main Methods', url: 'https://openjdk.org/jeps/512' },
      { label: 'JEP 12: Preview Features', url: 'https://openjdk.org/jeps/12' },
      { label: 'Inside Java (Blog & Podcast des Java-Teams)', url: 'https://inside.java/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-syntax',
    group: 'se',
    title: 'var, Text Blocks, Switch-Expressions & neue String-API',
    minutes: 15,
    tags: ['var', 'text block', 'switch', 'yield', 'string', 'strip', 'isBlank', 'formatted', 'npe'],
    tldr: `Vier kleine Features, die du ab dem ersten Tag überall siehst: <code>var</code> für lokale Variablen, mehrzeilige <strong>Text Blocks</strong> (<code>"""</code>), <strong>Switch als Ausdruck</strong> mit Pfeil-Syntax ohne Fall-through, und eine deutlich reichere <code>String</code>-API.`,
    points: [
      `<strong><code>var</code></strong> (10): Typinferenz für <em>lokale</em> Variablen, auch in <code>for</code> und Lambdas (<code>(var x, var y) -&gt; …</code>, nützlich für Annotationen). Nicht für Felder, Parameter oder Rückgabetypen. Java bleibt statisch typisiert.`,
      `<strong>Text Blocks</strong> (15): <code>"""</code> + Zeilenumbruch startet einen mehrzeiligen String. Gemeinsame Einrückung wird entfernt. Perfekt für SQL/JPQL, JSON, HTML in Tests.`,
      `<strong>Switch-Expressions</strong> (14): <code>case A, B -&gt; …</code> ohne <code>break</code>, liefert einen Wert, Blöcke geben mit <code>yield</code> zurück. Bei Enums prüft der Compiler <strong>Vollständigkeit</strong> (kein <code>default</code> nötig).`,
      `<strong>String-API:</strong> <code>isBlank()</code>, <code>strip()</code> (Unicode-bewusst statt <code>trim()</code>), <code>lines()</code>, <code>repeat(n)</code> (11), <code>"…%s".formatted(x)</code>, <code>indent</code>, <code>transform</code> (12/15), <code>String.join</code> kennst du schon.`,
      `<strong>Hilfreiche NPEs</strong> (14+): Meldung nennt genau, was <code>null</code> war: <em>Cannot invoke "Address.city()" because the return value of "Person.address()" is null</em>.`,
      `<strong>Flexible Konstruktor-Bodies</strong> (25): Anweisungen <em>vor</em> <code>super(…)</code>/<code>this(…)</code> sind erlaubt (z. B. Validierung), solange sie <code>this</code> nicht verwenden.`
    ],
    compare: [
      {
        title: 'Switch: Statement mit break vs. Expression',
        left: { label: 'Java 8', lang: 'java', code: `int days;
switch (month) {
    case FEBRUARY:
        days = 28;
        break;
    case APRIL: case JUNE:
    case SEPTEMBER: case NOVEMBER:
        days = 30;
        break;
    default:
        days = 31;
}` },
        right: { label: 'Java 14+', lang: 'java', code: `int days = switch (month) {
    case FEBRUARY -> 28;
    case APRIL, JUNE, SEPTEMBER, NOVEMBER -> 30;
    case JANUARY, MARCH, MAY, JULY,
         AUGUST, OCTOBER, DECEMBER -> 31;
    // kein default nötig: alle Enum-Werte abgedeckt
};

String label = switch (status) {
    case OPEN -> "offen";
    case CLOSED -> {
        log.info("closed");
        yield "geschlossen";   // Wert aus Block
    }
};` },
        note: `Kommt später ein Enum-Wert dazu, meldet der Compiler die nicht abgedeckte Switch-Expression – ein großer Vorteil gegenüber <code>default</code>.`
      },
      {
        title: 'JPQL im Code: String-Verkettung vs. Text Block',
        left: { label: 'Java 8', lang: 'java', code: `String jpql = "SELECT o FROM Order o " +
    "JOIN FETCH o.items i " +
    "WHERE o.customer.id = :customerId " +
    "AND o.status = :status " +
    "ORDER BY o.createdAt DESC";

Map<String, List<Order>> byStatus =
    new HashMap<String, List<Order>>();` },
        right: { label: 'Java 15+', lang: 'java', code: `var jpql = """
    SELECT o FROM Order o
    JOIN FETCH o.items i
    WHERE o.customer.id = :customerId
      AND o.status = :status
    ORDER BY o.createdAt DESC
    """;

var byStatus = new HashMap<String, List<Order>>();` }
      }
    ],
    examples: [
      { label: 'jshell', lang: 'java', code: `"  ".isBlank()                    // true
"\\u2003 text \\u2003".strip()      // "text"  (trim() entfernt das Em-Space nicht)
"ab".repeat(3)                    // "ababab"
"Zeile1\\nZeile2".lines().count() // 2
"Hallo %s, du bist %d".formatted("Ana", 42)

// Flexible Konstruktor-Bodies (Java 25)
class PositiveAmount extends Amount {
    PositiveAmount(long value) {
        if (value <= 0) throw new IllegalArgumentException("muss > 0 sein");
        super(value);   // früher musste super(...) die erste Anweisung sein
    }
}` }
    ],
    pitfalls: [
      `<code>var</code> nicht übertreiben: <code>var x = service.load();</code> versteckt den Typ. Gut bei <code>new</code>, Literalen und langen generischen Typen.`,
      `<code>var list = new ArrayList&lt;&gt;();</code> ergibt <code>ArrayList&lt;Object&gt;</code> – beim Diamond-Operator den Typ angeben.`,
      `Alte <code>case X:</code>-Syntax und neue <code>case X -&gt;</code> lassen sich in einem Switch nicht mischen.`,
      `Text Blocks behalten Zeilenumbrüche: Für SQL egal, für exakte String-Vergleiche in Tests beachten.`
    ],
    quiz: [
      { q: 'Wo darf <code>var</code> verwendet werden?', options: ['Für Felder und Methodenparameter', 'Nur für lokale Variablen (inkl. for-Schleifen und Lambda-Parameter)', 'Überall, Java ist jetzt dynamisch typisiert'], answer: 1, explain: '<code>var</code> ist reine lokale Typinferenz zur Compile-Zeit – Java bleibt statisch typisiert.' },
      { q: 'Wie gibt ein Block in einer Switch-Expression seinen Wert zurück?', options: ['<code>return</code>', '<code>yield</code>', '<code>break wert;</code>'], answer: 1, explain: '<code>return</code> würde die Methode verlassen. In Switch-Expressions liefert <code>yield</code> den Wert eines Blocks.' },
      { q: 'Was ist der Unterschied zwischen <code>strip()</code> und <code>trim()</code>?', options: ['Keiner', '<code>strip()</code> entfernt alle Unicode-Whitespaces, <code>trim()</code> nur Zeichen ≤ U+0020', '<code>strip()</code> entfernt auch Buchstaben'], answer: 1, explain: '<code>strip()</code> nutzt <code>Character.isWhitespace</code> und ist damit Unicode-korrekt.' }
    ],
    links: [
      { label: 'dev.java: Using var', url: 'https://dev.java/learn/language-basics/using-var/', lang: 'EN' },
      { label: 'dev.java: Text Blocks', url: 'https://dev.java/learn/text-blocks/', lang: 'EN' },
      { label: 'dev.java: Branching with Switch Expressions', url: 'https://dev.java/learn/language-basics/switch-expressions/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Programmer\'s Guide to Text Blocks (Oracle)', url: 'https://docs.oracle.com/en/java/javase/25/text-blocks/index.html' },
      { label: 'JEP 513: Flexible Constructor Bodies', url: 'https://openjdk.org/jeps/513' },
      { label: 'LVTI Style Guidelines (var richtig einsetzen)', url: 'https://openjdk.org/projects/amber/guides/lvti-style-guide' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-records',
    group: 'se',
    title: 'Records – Datenklassen ohne Boilerplate',
    minutes: 15,
    tags: ['record', 'dto', 'value object', 'lombok', 'immutable', 'compact constructor'],
    tldr: `Ein <code>record</code> ist eine unveränderliche, transparente Datenklasse: Konstruktor, Accessoren, <code>equals</code>, <code>hashCode</code> und <code>toString</code> erzeugt der Compiler. Ersetzt die meisten DTOs, Value Objects und viele Lombok-<code>@Value</code>-Klassen.`,
    points: [
      `<strong>Deklaration:</strong> <code>record Money(BigDecimal amount, Currency currency) {}</code> – Felder sind <code>private final</code>, Accessoren heißen <code>amount()</code> (ohne <code>get</code>!).`,
      `<strong>Kompakter Konstruktor</strong> für Validierung/Normalisierung: <code>Money { Objects.requireNonNull(currency); }</code> – Zuweisung an Felder passiert automatisch danach.`,
      `<strong>Erlaubt:</strong> statische Felder/Methoden, eigene Methoden, Interfaces implementieren, zusätzliche Konstruktoren (die an den kanonischen delegieren), lokale Records in Methoden.`,
      `<strong>Nicht erlaubt:</strong> von anderen Klassen erben (Records sind implizit <code>final</code> und erweitern <code>java.lang.Record</code>), zusätzliche Instanzfelder.`,
      `<strong>Shallow immutable:</strong> Die Referenzen sind final, Inhalte nicht. Listen defensiv kopieren: <code>items = List.copyOf(items);</code>.`,
      `<strong>Einsatz im Enterprise-Code:</strong> DTOs für REST (JSON-B 3 &amp; Jackson unterstützen Records), JPA-Projektionen (<code>SELECT new …</code>), <code>@Embeddable</code> in Jakarta Persistence 3.2 / Hibernate 6.2+, Spring <code>@ConfigurationProperties</code>, Query-Ergebnisse in Jakarta Data. <strong>Nicht</strong> als JPA-<code>@Entity</code> (braucht No-Arg-Konstruktor, Proxies, Mutabilität).`
    ],
    compare: [
      {
        title: 'Value Object: klassisch vs. Record',
        left: { label: 'Java 8', lang: 'java', code: `public final class Money {
    private final BigDecimal amount;
    private final Currency currency;

    public Money(BigDecimal amount, Currency currency) {
        if (amount.signum() < 0)
            throw new IllegalArgumentException("negativ");
        this.amount = amount;
        this.currency = Objects.requireNonNull(currency);
    }
    public BigDecimal getAmount() { return amount; }
    public Currency getCurrency() { return currency; }

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Money)) return false;
        Money m = (Money) o;
        return amount.equals(m.amount)
            && currency.equals(m.currency);
    }
    @Override public int hashCode() {
        return Objects.hash(amount, currency);
    }
    @Override public String toString() {
        return "Money[amount=" + amount
            + ", currency=" + currency + "]";
    }
}` },
        right: { label: 'Java 16+', lang: 'java', code: `public record Money(BigDecimal amount, Currency currency) {

    public Money {                       // kompakter Konstruktor
        if (amount.signum() < 0)
            throw new IllegalArgumentException("negativ");
        Objects.requireNonNull(currency);
    }

    public static Money euro(String value) {
        return new Money(new BigDecimal(value),
                         Currency.getInstance("EUR"));
    }

    public Money plus(Money other) {      // "wither"-Stil
        return new Money(amount.add(other.amount), currency);
    }
}

var m = Money.euro("9.99");
m.amount();      // nicht getAmount()!` }
      }
    ],
    examples: [
      { title: 'Records als JPA-Projektion und Embeddable', label: 'Jakarta Persistence 3.2 / Hibernate 6.2+', lang: 'java', code: `public record OrderSummary(Long id, String customer, BigDecimal total) {}

List<OrderSummary> list = em.createQuery("""
        SELECT new com.example.OrderSummary(o.id, o.customer.name, o.total)
        FROM Order o WHERE o.status = :s
        """, OrderSummary.class)
    .setParameter("s", Status.OPEN)
    .getResultList();

@Embeddable
public record Address(String street, String zip, String city) {}

@Entity
public class Customer {
    @Id @GeneratedValue Long id;
    @Embedded Address address;     // Record als Embeddable
}` }
    ],
    pitfalls: [
      `Accessoren heißen <code>name()</code>, nicht <code>getName()</code>. Ältere Frameworks/EL-Ausdrücke, die strikt JavaBeans erwarten, finden sie evtl. nicht (moderne Versionen schon).`,
      `Record ≠ Entity: Hibernate braucht für Entities Proxies (Lazy Loading) und Dirty Checking durch Mutation – Records sind <code>final</code> und unveränderlich.`,
      `Arrays in Records: <code>equals</code> vergleicht Array-Referenzen, nicht Inhalte. Lieber <code>List</code> verwenden.`
    ],
    quiz: [
      { q: 'Welche Methode erzeugt der Compiler für die Komponente <code>amount</code>?', options: ['<code>getAmount()</code>', '<code>amount()</code>', '<code>isAmount()</code>'], answer: 1, explain: 'Record-Accessoren tragen den Komponentennamen ohne get-Präfix.' },
      { q: 'Kann ein Record als JPA-<code>@Entity</code> verwendet werden?', options: ['Ja, problemlos', 'Nein – aber als DTO-Projektion und (seit JPA 3.2/Hibernate 6.2) als <code>@Embeddable</code>', 'Nur mit Hibernate Envers'], answer: 1, explain: 'Entities brauchen Mutabilität, No-Arg-Konstruktor und Proxies. Records eignen sich für Projektionen und Embeddables.' },
      { q: 'Wozu dient der kompakte Konstruktor <code>Money { … }</code>?', options: ['Validierung/Normalisierung der Parameter vor der automatischen Feldzuweisung', 'Er ersetzt <code>toString()</code>', 'Er macht den Record veränderlich'], answer: 0, explain: 'Im kompakten Konstruktor arbeitest du mit den Parametern; die Felder werden am Ende automatisch zugewiesen.' }
    ],
    links: [
      { label: 'dev.java: Using Records', url: 'https://dev.java/learn/records/', lang: 'EN' },
      { label: 'JEP 395: Records', url: 'https://openjdk.org/jeps/395', lang: 'EN' },
      { label: 'Thorben Janssen: Records mit JPA & Hibernate', url: 'https://thorben-janssen.com/java-records-hibernate-jpa/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Brian Goetz: Data Classes and Sealed Types for Java', url: 'https://cr.openjdk.org/~briangoetz/amber/datum.html' },
      { label: 'Hibernate: Records als Embeddables', url: 'https://docs.jboss.org/hibernate/orm/7.0/userguide/html_single/Hibernate_User_Guide.html#embeddable-instantiator' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-patterns',
    group: 'se',
    title: 'Sealed Types & Pattern Matching',
    minutes: 20,
    tags: ['sealed', 'permits', 'pattern matching', 'instanceof', 'switch', 'record pattern', 'unnamed', '_', 'data oriented'],
    tldr: `Mit <strong>sealed</strong> Klassen/Interfaces legst du fest, welche Untertypen es gibt. Zusammen mit <strong>Records</strong> und <strong>Pattern Matching in switch</strong> (Java 21) entsteht „datenorientierte Programmierung“: algebraische Datentypen, die der Compiler auf Vollständigkeit prüft – oft eleganter als das Visitor-Pattern.`,
    points: [
      `<strong><code>instanceof</code>-Pattern</strong> (16): <code>if (obj instanceof String s &amp;&amp; !s.isBlank())</code> – kein Cast mehr.`,
      `<strong>Sealed</strong> (17): <code>sealed interface Shape permits Circle, Square</code>. Untertypen müssen <code>final</code>, <code>sealed</code> oder <code>non-sealed</code> sein (Records sind automatisch final).`,
      `<strong>Switch-Patterns</strong> (21): <code>case Circle c -&gt; …</code>, mit Guards: <code>case Circle c when c.r() &gt; 10 -&gt; …</code>, <code>case null -&gt; …</code> ist möglich.`,
      `<strong>Record-Patterns</strong> (21): Destrukturieren, auch verschachtelt: <code>case Line(Point(var x1, var y1), Point p2) -&gt; …</code>.`,
      `<strong>Vollständigkeit:</strong> Bei sealed Hierarchien braucht ein Switch keinen <code>default</code>. Neuer Untertyp → Compilerfehler an allen unvollständigen Stellen.`,
      `<strong>Unnamed Variables &amp; Patterns</strong> (22): <code>_</code> für Ungenutztes: <code>case Square(_) -&gt;</code>, <code>catch (Exception _)</code>, <code>for (var _ : list)</code>.`,
      `<strong>Ausblick:</strong> Primitive Typen in Patterns (<code>case int i when i &gt; 0</code>) sind in Java 27 noch Preview.`
    ],
    compare: [
      {
        title: 'Typunterscheidung: instanceof-Kaskade / Visitor vs. sealed + switch',
        left: { label: 'Java 8', lang: 'java', code: `public abstract class Payment { }
public class CardPayment extends Payment {
    String cardNo; BigDecimal amount; ...
}
public class InvoicePayment extends Payment {
    int dueDays; BigDecimal amount; ...
}

BigDecimal fee(Payment p) {
    if (p instanceof CardPayment) {
        CardPayment c = (CardPayment) p;
        return c.getAmount().multiply(CARD_RATE);
    } else if (p instanceof InvoicePayment) {
        InvoicePayment i = (InvoicePayment) p;
        return i.getDueDays() > 30 ? FEE : BigDecimal.ZERO;
    }
    // neuer Untertyp? -> fällt hier still durch
    throw new IllegalStateException("unbekannt");
}` },
        right: { label: 'Java 21+', lang: 'java', code: `public sealed interface Payment
        permits CardPayment, InvoicePayment, Voucher {}

public record CardPayment(String cardNo, BigDecimal amount)
        implements Payment {}
public record InvoicePayment(int dueDays, BigDecimal amount)
        implements Payment {}
public record Voucher(String code) implements Payment {}

BigDecimal fee(Payment p) {
    return switch (p) {
        case CardPayment(_, var amount) -> amount.multiply(CARD_RATE);
        case InvoicePayment i when i.dueDays() > 30 -> FEE;
        case InvoicePayment _ -> BigDecimal.ZERO;
        case Voucher _ -> BigDecimal.ZERO;
        // kein default: Compiler prüft Vollständigkeit
    };
}` },
        note: `Fügst du <code>Voucher</code> zu <code>permits</code> hinzu, ohne den Switch anzupassen, kompiliert der Code nicht mehr. Bei der Java-8-Variante merkst du es erst zur Laufzeit.`
      }
    ],
    examples: [
      { title: 'Typisches Muster: Ergebnis-Typ statt Exceptions', label: 'Java 21+', lang: 'java', code: `sealed interface Result<T> {
    record Ok<T>(T value) implements Result<T> {}
    record Err<T>(String message, Throwable cause) implements Result<T> {}
}

Result<Customer> r = customerService.register(cmd);
String msg = switch (r) {
    case Result.Ok<Customer>(var c)          -> "Angelegt: " + c.id();
    case Result.Err<Customer>(var m, _)      -> "Fehler: " + m;
};

// instanceof-Pattern mit Bedingung
if (obj instanceof Map<?, ?> m && !m.isEmpty()) { ... }` }
    ],
    pitfalls: [
      `Reihenfolge zählt: <code>case InvoicePayment i</code> vor <code>case InvoicePayment i when …</code> ist ein Compilerfehler (dominiertes Pattern).`,
      `<code>switch</code> auf ein Objekt wirft ohne <code>case null</code> weiterhin eine NPE bei <code>null</code>.`,
      `Sealed Hierarchien müssen im selben Modul (bzw. ohne Module im selben Package) liegen.`,
      `JPA-Entities mit Vererbung (<code>@Inheritance</code>) <em>können</em> sealed sein, Hibernate-Proxies sind dann aber eingeschränkt – für Entities eher nicht verwenden.`
    ],
    quiz: [
      { q: 'Warum braucht ein <code>switch</code> über ein sealed Interface oft kein <code>default</code>?', options: ['Weil default verboten ist', 'Weil der Compiler alle erlaubten Untertypen kennt und Vollständigkeit prüft', 'Weil sealed Typen nie null sind'], answer: 1, explain: 'Die <code>permits</code>-Liste ist abgeschlossen – deckt der Switch alle Fälle ab, ist er exhaustive.' },
      { q: 'Was bedeutet <code>case Point(var x, _)</code>?', options: ['Destrukturiert einen Record Point, bindet x, ignoriert die zweite Komponente', 'Erzeugt einen neuen Point', 'Vergleicht mit einem Point mit x=0'], answer: 0, explain: 'Record-Pattern mit Unnamed Pattern <code>_</code> (Java 22).' },
      { q: 'Welche Modifier muss eine direkte Unterklasse einer sealed Klasse haben?', options: ['<code>abstract</code>', 'Einen von <code>final</code>, <code>sealed</code>, <code>non-sealed</code>', 'Keinen'], answer: 1, explain: 'Damit bleibt die Hierarchie kontrolliert. Records und Enums sind implizit final.' }
    ],
    links: [
      { label: 'dev.java: Pattern Matching', url: 'https://dev.java/learn/pattern-matching/', lang: 'EN' },
      { label: 'dev.java: Sealed Classes', url: 'https://dev.java/learn/inheritance/sealed-classes/', lang: 'EN' },
      { label: 'JEP 441: Pattern Matching for switch', url: 'https://openjdk.org/jeps/441', lang: 'EN' }
    ],
    deeper: [
      { label: 'Brian Goetz: Data Oriented Programming in Java (InfoQ)', url: 'https://www.infoq.com/articles/data-oriented-programming-java/' },
      { label: 'JEP 456: Unnamed Variables & Patterns', url: 'https://openjdk.org/jeps/456' },
      { label: 'Primitive Types in Patterns (Preview)', url: 'https://openjdk.org/jeps/507' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-apis',
    group: 'se',
    title: 'Collections, Streams, Optional & HTTP-Client',
    minutes: 20,
    tags: ['list.of', 'map.of', 'stream', 'toList', 'gatherers', 'optional', 'sequenced', 'httpclient', 'files', 'collectors', 'teeing'],
    tldr: `Die APIs, die du aus Java 8 kennst, sind deutlich gewachsen: unveränderliche Collection-Fabriken (<code>List.of</code>), <code>Stream.toList()</code>, <strong>Sequenced Collections</strong> (<code>getFirst()</code>/<code>reversed()</code>), <strong>Stream Gatherers</strong> für eigene Zwischenoperationen, bessere <code>Optional</code>-Methoden und ein moderner <strong>HttpClient</strong>.`,
    points: [
      `<strong>Collection-Fabriken</strong> (9/10): <code>List.of(…)</code>, <code>Set.of</code>, <code>Map.of(k, v, …)</code>, <code>Map.entry</code>, <code>List.copyOf</code> – unveränderlich und <code>null</code>-feindlich.`,
      `<strong>Streams:</strong> <code>toList()</code> (16), <code>takeWhile</code>/<code>dropWhile</code>, <code>Stream.ofNullable</code>, <code>iterate(seed, hasNext, next)</code> (9), <code>mapMulti</code> (16), <code>Collectors.teeing</code> (12), <code>Collectors.toUnmodifiableList</code>.`,
      `<strong>Gatherers</strong> (24): <code>stream.gather(Gatherers.windowFixed(3))</code>, <code>windowSliding</code>, <code>fold</code>, <code>scan</code>, <code>mapConcurrent</code> – und eigene Zwischenoperationen.`,
      `<strong>Sequenced Collections</strong> (21): <code>getFirst()</code>, <code>getLast()</code>, <code>addFirst</code>, <code>reversed()</code> einheitlich für <code>List</code>, <code>Deque</code>, <code>LinkedHashSet</code>, <code>LinkedHashMap</code> (<code>firstEntry()</code>, <code>pollLastEntry()</code>).`,
      `<strong>Optional:</strong> <code>ifPresentOrElse</code>, <code>or</code>, <code>stream()</code> (9), <code>isEmpty()</code> (11), <code>orElseThrow()</code> ohne Argument (10).`,
      `<strong>I/O &amp; Netzwerk:</strong> <code>Files.readString/writeString</code> (11), <code>InputStream.transferTo</code>, <code>readAllBytes</code> (9), <code>java.net.http.HttpClient</code> (11) mit HTTP/2, async und seit Java 26 HTTP/3.`,
      `<strong>Sonstiges:</strong> <code>Objects.requireNonNullElse</code>, <code>Math.clamp</code> (21), <code>StringBuilder.repeat</code>, <code>HexFormat</code>, <code>record</code>-freundliches <code>Comparator.comparing(Person::name)</code>, <code>java.time</code> gewohnt weiter.`
    ],
    compare: [
      {
        title: 'Collections & Streams',
        left: { label: 'Java 8', lang: 'java', code: `List<String> roles = Collections.unmodifiableList(
    Arrays.asList("ADMIN", "USER"));

Map<String, Integer> prio = new HashMap<>();
prio.put("HIGH", 1);
prio.put("LOW", 2);

List<String> names = customers.stream()
    .map(Customer::getName)
    .collect(Collectors.toList());

Order last = orders.get(orders.size() - 1);

opt.ifPresent(this::show);
if (!opt.isPresent()) showEmpty();` },
        right: { label: 'Java 21+', lang: 'java', code: `var roles = List.of("ADMIN", "USER");

var prio = Map.of("HIGH", 1, "LOW", 2);

var names = customers.stream()
    .map(Customer::name)
    .toList();                     // unveränderlich

var last = orders.getLast();       // Sequenced Collections
var newestFirst = orders.reversed();

opt.ifPresentOrElse(this::show, this::showEmpty);

// Gatherers (Java 24): 3er-Batches
orders.stream()
    .gather(Gatherers.windowFixed(3))
    .forEach(batch -> send(batch));` }
      },
      {
        title: 'HTTP-Aufruf: HttpURLConnection vs. HttpClient',
        left: { label: 'Java 8', lang: 'java', code: `URL url = new URL("https://api.example.com/items");
HttpURLConnection con = (HttpURLConnection) url.openConnection();
con.setRequestMethod("GET");
con.setRequestProperty("Accept", "application/json");
try (BufferedReader in = new BufferedReader(
        new InputStreamReader(con.getInputStream(),
                              StandardCharsets.UTF_8))) {
    String body = in.lines()
        .collect(Collectors.joining("\\n"));
}` },
        right: { label: 'Java 11+', lang: 'java', code: `var client = HttpClient.newHttpClient();
var request = HttpRequest.newBuilder(
        URI.create("https://api.example.com/items"))
    .header("Accept", "application/json")
    .GET()
    .build();

HttpResponse<String> res =
    client.send(request, HttpResponse.BodyHandlers.ofString());

// oder asynchron:
client.sendAsync(request, HttpResponse.BodyHandlers.ofString())
      .thenApply(HttpResponse::body)
      .thenAccept(System.out::println);` }
      }
    ],
    pitfalls: [
      `<code>List.of(…).add(x)</code> → <code>UnsupportedOperationException</code>. <code>List.of(null)</code> → NPE. <code>Map.of</code> mit doppelten Keys → <code>IllegalArgumentException</code>.`,
      `<code>stream.toList()</code> ist unveränderlich, <code>Collectors.toList()</code> (bisher) liefert eine <code>ArrayList</code>. Beim Umstellen auf Code achten, der die Liste danach verändert.`,
      `<code>Set.of</code>/<code>Map.of</code> haben eine <em>zufällige</em> Iterationsreihenfolge (pro JVM-Lauf) – Tests nicht darauf aufbauen.`,
      `<code>Optional</code> weiterhin nicht als Feld- oder Parametertyp (auch nicht in Entities) verwenden – nur als Rückgabetyp.`
    ],
    quiz: [
      { q: 'Was liefert <code>stream.toList()</code>?', options: ['Eine veränderliche ArrayList', 'Eine unveränderliche Liste', 'Ein Array'], answer: 1, explain: 'Seit Java 16; Versuche, die Liste zu ändern, führen zu UnsupportedOperationException.' },
      { q: 'Wie bekommst du das letzte Element einer <code>List</code> in Java 21?', options: ['<code>list.get(list.size()-1)</code> ist die einzige Möglichkeit', '<code>list.getLast()</code>', '<code>list.last()</code>'], answer: 1, explain: 'Sequenced Collections (JEP 431) bringen <code>getFirst/getLast/reversed</code>.' },
      { q: 'Wofür sind Stream Gatherers gedacht?', options: ['Eigene/zusätzliche Zwischenoperationen wie Fenster, Scan, Fold', 'Garbage Collection von Streams', 'Parallelisierung über mehrere JVMs'], answer: 0, explain: '<code>gather()</code> ist für Intermediate Operations, was <code>collect()</code> für Terminal Operations ist.' }
    ],
    links: [
      { label: 'dev.java: The Stream API', url: 'https://dev.java/learn/api/streams/', lang: 'EN' },
      { label: 'dev.java: Sequenced Collections', url: 'https://dev.java/learn/api/collections-framework/sequenced-collections/', lang: 'EN' },
      { label: 'JEP 485: Stream Gatherers', url: 'https://openjdk.org/jeps/485', lang: 'EN' },
      { label: 'Java HTTP Client (Oracle-Doku)', url: 'https://docs.oracle.com/en/java/javase/25/docs/api/java.net.http/java/net/http/HttpClient.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'JEP 431: Sequenced Collections', url: 'https://openjdk.org/jeps/431' },
      { label: 'JEP 517: HTTP/3 for the HTTP Client API', url: 'https://openjdk.org/jeps/517' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-concurrency',
    group: 'se',
    title: 'Virtual Threads, Structured Concurrency & Scoped Values',
    minutes: 25,
    tags: ['virtual threads', 'loom', 'executor', 'structured concurrency', 'scoped value', 'threadlocal', 'pinning', 'completablefuture', 'reactive'],
    tldr: `<strong>Virtual Threads</strong> (Java 21) sind extrem leichte Threads, die die JVM auf wenige Plattform-Threads verteilt. Blockierender „Thread-per-Request“-Code (JDBC, REST-Calls) skaliert damit wie reaktiver Code – ohne <code>CompletableFuture</code>-Ketten oder WebFlux. <strong>Scoped Values</strong> (final in 25) ersetzen viele <code>ThreadLocal</code>s, <strong>Structured Concurrency</strong> (Preview) strukturiert parallele Teilaufgaben.`,
    points: [
      `<strong>Erzeugen:</strong> <code>Thread.ofVirtual().start(r)</code>, <code>Thread.startVirtualThread(r)</code> oder – meist – <code>Executors.newVirtualThreadPerTaskExecutor()</code>. Millionen gleichzeitiger Threads sind möglich.`,
      `<strong>Prinzip:</strong> Blockiert ein Virtual Thread (I/O, <code>sleep</code>, <code>Lock</code>), wird er vom Träger-Thread „abgehängt“; der Träger arbeitet weiter. Bei CPU-lastiger Arbeit bringen Virtual Threads <em>nichts</em>.`,
      `<strong>Nicht poolen!</strong> Virtual Threads sind Wegwerfobjekte – pro Aufgabe ein neuer. Begrenzung von Ressourcen (z. B. DB-Verbindungen) über <code>Semaphore</code> bzw. den Connection-Pool.`,
      `<strong>Pinning:</strong> Bis Java 23 blockierte <code>synchronized</code> den Träger-Thread. Seit <strong>Java 24</strong> ist das behoben (JEP 491) – ein weiterer Grund für Java 25.`,
      `<strong>In Frameworks:</strong> Spring Boot: <code>spring.threads.virtual.enabled=true</code>. Jakarta EE 11: <code>@ManagedExecutorDefinition(virtual = true)</code> (Concurrency 3.1). Tomcat, Jetty, WildFly, Open Liberty unterstützen Virtual Threads.`,
      `<strong>Scoped Values</strong> (25): unveränderlicher, auf einen Aufruf-Bereich begrenzter Kontext (z. B. aktueller Benutzer, Tenant, Request-ID) – billiger und sicherer als <code>ThreadLocal</code> bei Millionen Threads.`,
      `<strong>Structured Concurrency</strong> (Preview bis inkl. 27): Teilaufgaben in einem <code>StructuredTaskScope</code> forken, gemeinsam joinen, bei Fehlern automatisch abbrechen. API ändert sich noch – nur zum Experimentieren.`
    ],
    compare: [
      {
        title: 'Viele blockierende Aufrufe parallel',
        left: { label: 'Java 8', lang: 'java', code: `// begrenzter Pool – sonst zu viele OS-Threads
ExecutorService pool = Executors.newFixedThreadPool(200);
try {
    List<Future<Price>> futures = new ArrayList<>();
    for (String sku : skus) {
        futures.add(pool.submit(() -> priceClient.fetch(sku)));
    }
    for (Future<Price> f : futures) {
        prices.add(f.get());
    }
} finally {
    pool.shutdown();
}

// oder reaktiv / CompletableFuture-Ketten:
CompletableFuture.supplyAsync(() -> a(), pool)
    .thenCombine(supplyAsync(() -> b(), pool), this::merge);` },
        right: { label: 'Java 21+', lang: 'java', code: `// ein Virtual Thread pro Aufgabe – auch 100.000 sind ok
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    var futures = skus.stream()
        .map(sku -> executor.submit(() -> priceClient.fetch(sku)))
        .toList();
    var prices = futures.stream()
        .map(Future::resultNow)    // Java 19
        .toList();
}   // close() wartet auf alle Tasks (ExecutorService ist AutoCloseable)

// einfacher, blockierender Code bleibt lesbar:
Thread.startVirtualThread(() -> {
    var customer = customerRepo.find(id);   // blockiert billig
    var orders = orderClient.load(id);
    render(customer, orders);
});` },
        note: `Achtung: <code>resultNow()</code> erst nach Abschluss aufrufen – hier garantiert durch das <code>try</code>-with-resources-Ende. Im echten Code eher <code>f.get()</code> innerhalb des Blocks.`
      },
      {
        title: 'Kontext weitergeben: ThreadLocal vs. ScopedValue',
        left: { label: 'Java 8', lang: 'java', code: `static final ThreadLocal<User> CURRENT = new ThreadLocal<>();

CURRENT.set(user);
try {
    handle(request);          // tief unten: CURRENT.get()
} finally {
    CURRENT.remove();         // vergessen = Leak im Pool
}` },
        right: { label: 'Java 25', lang: 'java', code: `static final ScopedValue<User> CURRENT = ScopedValue.newInstance();

ScopedValue.where(CURRENT, user)
           .run(() -> handle(request));

// tief unten:
User u = CURRENT.get();       // unveränderlich, automatisch
                              // aufgeräumt, an Kind-Threads vererbbar` }
      }
    ],
    examples: [
      { title: 'Structured Concurrency (Preview – API Stand Java 25/26)', label: 'java --enable-preview', lang: 'java', code: `Response handle(long id) throws InterruptedException {
    try (var scope = StructuredTaskScope.open()) {        // "alle oder keiner"
        Subtask<Customer> customer = scope.fork(() -> customerRepo.find(id));
        Subtask<List<Order>> orders = scope.fork(() -> orderClient.load(id));

        scope.join();          // wartet; schlägt ein Task fehl, werden andere abgebrochen
        return new Response(customer.get(), orders.get());
    }
}` , note: `In Java 27 hat <code>StructuredTaskScope</code> einen zusätzlichen Typparameter für die Exception bekommen – genau deshalb ist Preview-Code nicht für Produktion gedacht.` }
    ],
    pitfalls: [
      `Virtual Threads in einen <code>FixedThreadPool</code> stecken oder poolen – widerspricht dem Konzept.`,
      `Erwartung „alles wird schneller“: Nur <em>Durchsatz</em> bei vielen gleichzeitigen, wartenden Aufgaben steigt; Latenz einzelner Requests nicht.`,
      `Ein Connection-Pool mit 10 Verbindungen bleibt der Engpass – 10.000 Virtual Threads warten dann eben auf eine Verbindung.`,
      `Große, teure Objekte in <code>ThreadLocal</code> cachen (z. B. <code>SimpleDateFormat</code>) skaliert mit Millionen Threads nicht – <code>DateTimeFormatter</code> ist ohnehin threadsicher.`
    ],
    quiz: [
      { q: 'Für welche Art von Last bringen Virtual Threads den größten Vorteil?', options: ['CPU-intensive Berechnungen', 'Viele gleichzeitige, I/O-blockierende Aufgaben', 'GUI-Rendering'], answer: 1, explain: 'Während ein Virtual Thread auf I/O wartet, kann der Träger-Thread andere Virtual Threads ausführen.' },
      { q: 'Wie sollte man Virtual Threads verwalten?', options: ['In einem kleinen Pool wiederverwenden', 'Pro Aufgabe einen neuen erzeugen, z. B. mit <code>newVirtualThreadPerTaskExecutor()</code>', 'Gar nicht – nur über Reactive Streams'], answer: 1, explain: 'Virtual Threads sind billig; Pooling bringt nichts und begrenzt nur künstlich.' },
      { q: 'Was ist seit Java 24 bei <code>synchronized</code> und Virtual Threads besser?', options: ['Nichts', 'Virtual Threads werden in <code>synchronized</code>-Blöcken nicht mehr an den Träger-Thread „gepinnt“', '<code>synchronized</code> wurde entfernt'], answer: 1, explain: 'JEP 491 hat das Pinning-Problem bei <code>synchronized</code> beseitigt.' }
    ],
    links: [
      { label: 'dev.java: Virtual Threads', url: 'https://dev.java/learn/new-features/virtual-threads/', lang: 'EN' },
      { label: 'Oracle: Virtual Threads Guide (Java 25)', url: 'https://docs.oracle.com/en/java/javase/25/core/virtual-threads.html', lang: 'EN' },
      { label: 'JEP 506: Scoped Values', url: 'https://openjdk.org/jeps/506', lang: 'EN' },
      { label: 'heise: Virtual Threads in Java 21', url: 'https://www.heise.de/hintergrund/Java-21-Virtuelle-Threads-9316127.html', lang: 'DE' }
    ],
    deeper: [
      { label: 'JEP 491: Synchronize Virtual Threads without Pinning', url: 'https://openjdk.org/jeps/491' },
      { label: 'Structured Concurrency – aktueller JEP', url: 'https://openjdk.org/jeps/525' },
      { label: 'Ron Pressler: Virtual Threads – Talk (Inside Java)', url: 'https://inside.java/tag/loom' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-platform',
    group: 'se',
    title: 'Module, Laufzeit, GC & was entfernt wurde',
    minutes: 20,
    tags: ['jpms', 'module-info', 'jlink', 'jpackage', 'jfr', 'gc', 'zgc', 'g1', 'aot', 'leyden', 'jaxb', 'jax-ws', 'nashorn', 'security manager', 'removed', 'graalvm', 'container'],
    tldr: `Unter der Haube hat sich viel getan: Modulsystem (JPMS), starke Kapselung der JDK-Interna, neue Garbage Collectors, AOT-Caches für schnelleren Start, Container-Bewusstsein. Und: Einiges, worauf Java-EE-Code früher still gebaut hat, ist <strong>weg</strong> – vor allem JAXB, JAX-WS und <code>javax.annotation</code> seit Java 11.`,
    points: [
      `<strong>Modulsystem</strong> (9): <code>module-info.java</code> mit <code>requires</code>/<code>exports</code>. Das JDK selbst ist modularisiert. Für Anwendungen <em>optional</em> – die meisten Spring/EE-Apps laufen weiter im Classpath. Seit Java 25: <code>import module java.sql;</code> importiert alle exportierten Pakete eines Moduls.`,
      `<strong>Starke Kapselung</strong> (16/17): Zugriff per Reflection auf JDK-Interna (<code>sun.misc.*</code>, private Felder in <code>java.*</code>) ist verboten → ggf. <code>--add-opens</code>. Alte Bibliotheksversionen (Lombok, Mockito, ASM, Byte Buddy, Hibernate 5) daher aktualisieren.`,
      `<strong>Entfernt in Java 11:</strong> <code>java.xml.bind</code> (JAXB), <code>java.xml.ws</code> (JAX-WS), <code>javax.activation</code>, <code>java.corba</code>, <code>javax.annotation</code> (<code>@PostConstruct</code>) → als Jakarta-Bibliotheken einbinden (<code>jakarta.xml.bind-api</code> + <code>org.glassfish.jaxb:jaxb-runtime</code>).`,
      `<strong>Weitere Abgänge:</strong> Nashorn (JavaScript, 15), Applets (26), Security Manager deaktiviert (24), RMI-Aktivierung, 32-Bit-Ports; <code>finalize()</code> ist deprecated for removal; <code>Unsafe</code>-Speicherzugriffe werden abgebaut (Ersatz: <code>VarHandle</code>, FFM-API).`,
      `<strong>GC:</strong> G1 ist Default (seit 9). <strong>ZGC</strong> (generational seit 21) für sehr kurze Pausen bei großen Heaps; Parallel GC für Batch-Durchsatz. CMS und PermGen gibt es nicht mehr (Metaspace seit 8).`,
      `<strong>Container:</strong> Die JVM erkennt CPU-/Speicherlimits von Docker/Kubernetes. Heap per <code>-XX:MaxRAMPercentage=75</code> statt festem <code>-Xmx</code>.`,
      `<strong>Startzeit:</strong> CDS/AppCDS, seit 24/25 <strong>AOT-Cache</strong> (Projekt Leyden: <code>-XX:AOTCacheOutput=app.aot</code> trainieren, dann <code>-XX:AOTCache=app.aot</code>). Alternative: GraalVM Native Image.`,
      `<strong>Tools:</strong> <code>jlink</code> (eigene, kleine Runtime), <code>jpackage</code> (Installer), <strong>Java Flight Recorder</strong> + JDK Mission Control (frei seit 11), <code>jcmd</code>, <code>jdeps</code>, <code>jdeprscan</code>, <code>jwebserver</code> (18).`
    ],
    compare: [
      {
        title: 'JAXB in Java 8 vs. Java 11+',
        left: { label: 'Java 8 (JAXB im JDK)', lang: 'xml', code: `<!-- nichts nötig: javax.xml.bind war Teil des JDK -->

import javax.xml.bind.JAXBContext;
import javax.annotation.PostConstruct;` },
        right: { label: 'Java 11+ (pom.xml)', lang: 'xml', code: `<dependency>
  <groupId>jakarta.xml.bind</groupId>
  <artifactId>jakarta.xml.bind-api</artifactId>
  <version>4.0.4</version>
</dependency>
<dependency>
  <groupId>org.glassfish.jaxb</groupId>
  <artifactId>jaxb-runtime</artifactId>
  <version>4.0.6</version>
  <scope>runtime</scope>
</dependency>

<!-- Code: import jakarta.xml.bind.JAXBContext; -->` },
        note: `In einem Jakarta-EE-Server oder mit Spring Boot sind passende Versionen meist schon vorhanden bzw. per BOM verwaltet – Versionen dort nicht selbst festlegen.`
      }
    ],
    examples: [
      { title: 'Nützliche Kommandos', label: 'Terminal', lang: 'bash', code: `# Abhängigkeiten auf JDK-Interna und fehlende Module finden
jdeps --jdk-internals --multi-release 25 -cp 'lib/*' app.jar
jdeprscan --release 25 app.jar

# Flight Recording einer laufenden JVM
jcmd <pid> JFR.start duration=60s filename=rec.jfr

# AOT-Cache (Java 25): Training + Nutzung
java -XX:AOTCacheOutput=app.aot -jar app.jar   # Trainingslauf
java -XX:AOTCache=app.aot -jar app.jar         # schnellerer Start

# Minimale Runtime bauen
jlink --add-modules java.base,java.sql,java.net.http --output runtime

# Statischen Webserver für ein Verzeichnis starten
jwebserver -p 8000` }
    ],
    pitfalls: [
      `<code>ClassNotFoundException: javax.xml.bind.JAXBException</code> nach dem Upgrade → JAXB fehlt (siehe oben).`,
      `<code>InaccessibleObjectException … does not "opens java.lang"</code> → veraltete Bibliothek; erst Library aktualisieren, <code>--add-opens</code> nur als Notlösung.`,
      `Alte JVM-Flags (<code>-XX:+UseConcMarkSweepGC</code>, <code>-XX:MaxPermSize</code>, …) verhindern ab bestimmten Versionen den Start – Startskripte prüfen.`,
      `Du musst <strong>nicht</strong> auf Module umstellen, um von Java 25 zu profitieren.`
    ],
    quiz: [
      { q: 'Warum fehlt nach dem Upgrade von 8 auf 11+ plötzlich JAXB?', options: ['Es wurde in Java 11 aus dem JDK entfernt', 'Es ist nur in Oracle JDK enthalten', 'Es muss per <code>--enable-preview</code> aktiviert werden'], answer: 0, explain: 'JEP 320 hat die Java-EE- und CORBA-Module entfernt; sie werden heute als Jakarta-Artefakte eingebunden.' },
      { q: 'Muss eine Anwendung für Java 17+ auf das Modulsystem umgestellt werden?', options: ['Ja, sonst startet sie nicht', 'Nein, der Classpath funktioniert weiterhin', 'Nur bei Web-Anwendungen'], answer: 1, explain: 'Classpath-Anwendungen laufen im „unnamed module“ weiter. Nur Zugriffe auf JDK-Interna sind eingeschränkt.' },
      { q: 'Welcher GC ist seit Java 9 Standard?', options: ['CMS', 'G1', 'Serial'], answer: 1, explain: 'G1 ist Default; ZGC und Shenandoah sind Alternativen für geringe Pausenzeiten. CMS wurde in Java 14 entfernt.' }
    ],
    links: [
      { label: 'dev.java: Modules', url: 'https://dev.java/learn/modules/', lang: 'EN' },
      { label: 'Oracle: JDK Migration Guide', url: 'https://docs.oracle.com/en/java/javase/25/migrate/getting-started.html', lang: 'EN' },
      { label: 'JEP 320: Remove the Java EE and CORBA Modules', url: 'https://openjdk.org/jeps/320', lang: 'EN' },
      { label: 'dev.java: JDK Flight Recorder', url: 'https://dev.java/learn/jvm/jfr/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Projekt Leyden (AOT/Startzeit)', url: 'https://openjdk.org/projects/leyden/' },
      { label: 'JEP 454: Foreign Function & Memory API', url: 'https://openjdk.org/jeps/454' },
      { label: 'GraalVM Native Image', url: 'https://www.graalvm.org/latest/reference-manual/native-image/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'se-migration',
    group: 'se',
    title: 'Migration 8 → 25 in der Praxis',
    minutes: 15,
    tags: ['migration', 'upgrade', 'openrewrite', 'maven', 'gradle', 'release', 'javax', 'jakarta', 'lombok'],
    tldr: `Die Migration läuft am besten in Schritten: <strong>Build-Tooling aktualisieren → auf JDK 25 kompilieren (noch mit altem Code) → Bibliotheken anheben → <code>javax</code> → <code>jakarta</code> umstellen → neue Sprachfeatures nach und nach einsetzen</strong>. Viel davon automatisiert <strong>OpenRewrite</strong>.`,
    points: [
      `<strong>Build:</strong> Maven 3.9+ (oder 4), Compiler-Plugin mit <code>&lt;maven.compiler.release&gt;25&lt;/maven.compiler.release&gt;</code> statt <code>source/target</code>. Gradle 9 mit Toolchains: <code>java { toolchain { languageVersion = JavaLanguageVersion.of(25) } }</code>.`,
      `<strong>Bibliotheken zuerst:</strong> Lombok, Mockito, Byte Buddy, ASM, AspectJ, JaCoCo, Surefire – alte Versionen scheitern an neuem Bytecode oder starker Kapselung.`,
      `<strong>javax → jakarta:</strong> Pflicht für Jakarta EE 9+, Spring Boot 3+, Hibernate 6+. Betrifft <code>javax.persistence</code>, <code>javax.validation</code>, <code>javax.servlet</code>, <code>javax.ws.rs</code>, <code>javax.inject</code>, <code>javax.annotation</code>, … – <strong>nicht</strong> aber JDK-Pakete wie <code>javax.sql</code>, <code>javax.crypto</code>, <code>javax.naming</code>.`,
      `<strong>OpenRewrite-Rezepte:</strong> <code>UpgradeToJava25</code>, <code>JavaxMigrationToJakarta</code>, <code>UpgradeSpringBoot_4_0</code>, Hibernate-Migrationen – ändern Code, POM und Konfiguration automatisch.`,
      `<strong>Strategie:</strong> Zuerst nur Runtime wechseln (Tests grün?), dann Framework-Upgrade, erst danach Refactorings zu Records/Patterns. Nicht alles in einem Commit.`,
      `<strong>Alternative Tools:</strong> IntelliJ „Migrate Packages and Classes → Java EE to Jakarta EE“, Eclipse Transformer (für Binärartefakte), Konveyor/Windup für Analyse.`
    ],
    examples: [
      { title: 'Maven: Compiler auf 25 + OpenRewrite', label: 'pom.xml', lang: 'xml', code: `<properties>
  <maven.compiler.release>25</maven.compiler.release>
</properties>

<build>
  <plugins>
    <plugin>
      <groupId>org.openrewrite.maven</groupId>
      <artifactId>rewrite-maven-plugin</artifactId>
      <version><!-- aktuelle Version --></version>
      <configuration>
        <activeRecipes>
          <recipe>org.openrewrite.java.migrate.UpgradeToJava25</recipe>
          <recipe>org.openrewrite.java.migrate.jakarta.JavaxMigrationToJakarta</recipe>
        </activeRecipes>
      </configuration>
      <dependencies>
        <dependency>
          <groupId>org.openrewrite.recipe</groupId>
          <artifactId>rewrite-migrate-java</artifactId>
          <version><!-- aktuelle Version --></version>
        </dependency>
      </dependencies>
    </plugin>
  </plugins>
</build>`, note: `Ausführen mit <code>mvn rewrite:dryRun</code> (zeigt Diff) und <code>mvn rewrite:run</code>. Ohne POM-Änderung geht es auch per Kommandozeile: siehe OpenRewrite-Doku.` }
    ],
    pitfalls: [
      `Blindes Suchen/Ersetzen <code>javax.</code> → <code>jakarta.</code> zerstört JDK-Imports (<code>javax.sql.DataSource</code> bleibt!).`,
      `Abhängigkeiten, die noch <code>javax.*</code> nutzen, funktionieren in einem Jakarta-EE-10/11-Server bzw. Spring Boot 3+/4 nicht – für jede Lib eine jakarta-Version suchen.`,
      `<code>-source 8 -target 8</code> auf neuem JDK ≠ <code>--release 8</code>: Nur <code>--release</code> prüft auch die verwendeten APIs.`
    ],
    quiz: [
      { q: 'Welches Paket wird bei der Jakarta-Migration <strong>nicht</strong> umbenannt?', options: ['<code>javax.persistence</code>', '<code>javax.sql</code>', '<code>javax.servlet</code>'], answer: 1, explain: '<code>javax.sql</code> gehört zum JDK, nicht zu Java EE.' },
      { q: 'Welche Compiler-Einstellung ist empfohlen?', options: ['<code>source</code>/<code>target</code>', '<code>release</code>', '<code>bootclasspath</code>'], answer: 1, explain: '<code>--release N</code> setzt Sprachlevel, Bytecode-Version <em>und</em> prüft gegen die API der Version N.' },
      { q: 'Was ist eine sinnvolle Reihenfolge?', options: ['Erst alles auf Records umbauen, dann JDK wechseln', 'JDK/Build aktualisieren → Libraries → javax→jakarta → neue Sprachfeatures', 'Alles gleichzeitig'], answer: 1, explain: 'Kleine, testbare Schritte reduzieren das Risiko.' }
    ],
    links: [
      { label: 'OpenRewrite: Migrate to Java 25', url: 'https://docs.openrewrite.org/recipes/java/migrate/upgradetojava25', lang: 'EN' },
      { label: 'OpenRewrite: javax → jakarta', url: 'https://docs.openrewrite.org/recipes/java/migrate/jakarta/javaxmigrationtojakarta', lang: 'EN' },
      { label: 'dev.java: Upgrading Java', url: 'https://dev.java/learn/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Eclipse Transformer', url: 'https://github.com/eclipse/transformer' },
      { label: 'Gradle Java Toolchains', url: 'https://docs.gradle.org/current/userguide/toolchains.html' }
    ]
  }
);
