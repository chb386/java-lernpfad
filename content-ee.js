/* Teil 2: Jakarta EE 11 & Hibernate 7 – für Java-EE-8-Entwickler:innen */
window.COURSE.sessions.push(
  /* ------------------------------------------------------------------ */
  {
    id: 'ee-overview',
    group: 'ee',
    title: 'Von Java EE 8 zu Jakarta EE 11',
    minutes: 15,
    tags: ['jakarta', 'javax', 'namespace', 'profile', 'core profile', 'web profile', 'wildfly', 'open liberty', 'payara', 'glassfish', 'microprofile', 'quarkus'],
    tldr: `Java EE ging 2017 an die Eclipse Foundation und heißt seitdem <strong>Jakarta EE</strong>. Der große Bruch war Jakarta EE 9: alle Pakete von <code>javax.*</code> nach <strong><code>jakarta.*</code></strong>. Aktuell ist <strong>Jakarta EE 11</strong> (Juni 2025, Java 17+, optimiert für Java 21/25) mit dem neuen <strong>Jakarta Data</strong>. Jakarta EE 12 ist in Arbeit (Core Profile für Februar 2027 geplant).`,
    points: [
      `<strong>EE 8 (2019):</strong> technisch identisch zu Java EE 8, nur umbenannt. <strong>EE 9/9.1 (2020/21):</strong> <code>javax</code> → <code>jakarta</code>, sonst kaum Neues. <strong>EE 10 (2022):</strong> Core Profile, CDI Lite, Java 11+. <strong>EE 11 (2025):</strong> Java 17+, Records &amp; Virtual Threads, Jakarta Data, Persistence 3.2.`,
      `<strong>Drei Profile:</strong> <em>Platform</em> (alles), <em>Web Profile</em> (Servlet, CDI, REST, Persistence, Faces, …), <em>Core Profile</em> (CDI Lite, REST, JSON – für Microservices und native Images).`,
      `<strong>Spezifikationen wurden umbenannt:</strong> JAX-RS → Jakarta RESTful Web Services, JPA → Jakarta Persistence, EJB → Jakarta Enterprise Beans, JSF → Jakarta Faces, JSON-B/JSON-P → Jakarta JSON Binding/Processing, Bean Validation → Jakarta Validation.`,
      `<strong>Leitlinie:</strong> <strong>CDI ist das Zentrum.</strong> Neue Features kommen in CDI-basierten Specs (Concurrency, Security, Data, Transactions); EJB wird nicht weiterentwickelt. Managed Beans (<code>@ManagedBean</code>) und JSF-Managed-Beans sind entfernt.`,
      `<strong>Was nicht mehr (Pflicht-)Teil ist:</strong> SOAP/XML Web Services, XML Binding, CORBA, EJB-Entity-Beans/CMP, JAX-RPC, Deployment/Management-APIs. Viele Server liefern SOAP weiter optional mit.`,
      `<strong>Server (EE 11-kompatibel bzw. in Zertifizierung):</strong> WildFly / JBoss EAP, Open Liberty / WebSphere Liberty, GlassFish 8, Payara 7. TomEE für Web Profile.`,
      `<strong>MicroProfile</strong> ergänzt Jakarta EE um Cloud-Native-APIs: Config, Health, Metrics/Telemetry, OpenAPI, Fault Tolerance, REST Client, JWT. <strong>Quarkus</strong> und <strong>Helidon</strong> nutzen Jakarta-APIs (CDI, REST, Persistence) mit Build-Time-Optimierung.`
    ],
    table: {
      head: ['Java EE 8 (javax)', 'Jakarta EE 11 (jakarta)', 'Version'],
      rows: [
        ['Servlet 4.0', 'Jakarta Servlet', '6.1'],
        ['CDI 2.0', 'Jakarta Contexts and Dependency Injection', '4.1'],
        ['JAX-RS 2.1', 'Jakarta RESTful Web Services', '4.0'],
        ['JPA 2.2', 'Jakarta Persistence', '3.2'],
        ['–', '<strong>Jakarta Data (neu)</strong>', '1.0'],
        ['Bean Validation 2.0', 'Jakarta Validation', '3.1'],
        ['JSON-B 1.0 / JSON-P 1.1', 'Jakarta JSON Binding / Processing', '3.0 / 2.1'],
        ['EJB 3.2', 'Jakarta Enterprise Beans', '4.0'],
        ['JTA 1.3', 'Jakarta Transactions', '2.0'],
        ['Concurrency Utilities 1.1', 'Jakarta Concurrency', '3.1'],
        ['Java EE Security 1.0', 'Jakarta Security', '4.0'],
        ['JSF 2.3', 'Jakarta Faces', '4.1'],
        ['JMS 2.0', 'Jakarta Messaging', '3.1']
      ]
    },
    compare: [
      {
        title: 'Abhängigkeit im pom.xml',
        left: { label: 'Java EE 8', lang: 'xml', code: `<dependency>
  <groupId>javax</groupId>
  <artifactId>javaee-api</artifactId>
  <version>8.0.1</version>
  <scope>provided</scope>
</dependency>` },
        right: { label: 'Jakarta EE 11', lang: 'xml', code: `<dependency>
  <groupId>jakarta.platform</groupId>
  <artifactId>jakarta.jakartaee-api</artifactId>
  <version>11.0.0</version>
  <scope>provided</scope>
</dependency>
<!-- oder schlanker:
     jakarta.jakartaee-web-api / jakarta.jakartaee-core-api -->` }
      }
    ],
    examples: [
      { title: 'Projekt erzeugen', label: 'Terminal', lang: 'bash', code: `# Offizieller Starter (auch als Web-UI unter start.jakarta.ee)
mvn archetype:generate \\
  -DarchetypeGroupId=org.eclipse.starter \\
  -DarchetypeArtifactId=jakarta-starter \\
  -DjakartaVersion=11 -Dprofile=web-profile -Druntime=wildfly

# WildFly als "Bootable JAR" bzw. Open Liberty per Maven-Plugin im Dev-Mode:
mvn liberty:dev` }
    ],
    pitfalls: [
      `Ein EE-8-WAR (<code>javax.*</code>) läuft <strong>nicht</strong> auf einem Jakarta-EE-10/11-Server – und umgekehrt. Alle Bibliotheken müssen den gleichen Namespace nutzen.`,
      `„Jakarta EE 8“ nutzt noch <code>javax</code>! Ab 9 ist es <code>jakarta</code>.`,
      `<code>@javax.annotation.ManagedBean</code> und <code>@javax.faces.bean.ManagedBean</code> gibt es nicht mehr → <code>@Named</code> + CDI-Scope.`
    ],
    quiz: [
      { q: 'Ab welcher Version nutzt Jakarta EE den <code>jakarta.*</code>-Namespace?', options: ['Jakarta EE 8', 'Jakarta EE 9', 'Jakarta EE 11'], answer: 1, explain: 'Jakarta EE 8 ist API-identisch zu Java EE 8 (javax). Jakarta EE 9 hat den Namespace umgestellt.' },
      { q: 'Welche Spezifikation ist in Jakarta EE 11 neu?', options: ['Jakarta Data', 'Jakarta Faces', 'Jakarta Messaging'], answer: 0, explain: 'Jakarta Data 1.0 bringt standardisierte Repositories.' },
      { q: 'Welche Technologie ist heute das Zentrum des Programmiermodells?', options: ['EJB', 'CDI', 'JNDI'], answer: 1, explain: 'Neue Funktionen (Transaktionen, Async, Security, Data) basieren auf CDI.' }
    ],
    links: [
      { label: 'Jakarta EE 11 – Release & Spezifikationen', url: 'https://jakarta.ee/release/11/', lang: 'EN' },
      { label: 'Jakarta EE Tutorial', url: 'https://jakarta.ee/learn/docs/jakartaee-tutorial/current/', lang: 'EN' },
      { label: 'Jakarta EE Starter', url: 'https://start.jakarta.ee/', lang: 'EN' },
      { label: 'MicroProfile', url: 'https://microprofile.io/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Jakarta EE Kompatible Produkte', url: 'https://jakarta.ee/compatibility/' },
      { label: 'Open Liberty Guides (sehr gute Hands-on-Tutorials)', url: 'https://openliberty.io/guides/' },
      { label: 'Jakarta EE 12 Planung', url: 'https://jakarta.ee/specifications/platform/12/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ee-cdi',
    group: 'ee',
    title: 'CDI 4 statt EJB: Beans, Transaktionen, Async & Scheduling',
    minutes: 20,
    tags: ['cdi', 'ejb', 'stateless', 'transactional', 'asynchronous', 'schedule', 'timer', 'beans.xml', 'bean discovery', 'cdi lite', 'concurrency', 'virtual threads'],
    tldr: `Was du früher mit <code>@Stateless</code>-EJBs gemacht hast, geht heute mit <strong>CDI-Beans</strong>: <code>@ApplicationScoped</code> + <code>@Transactional</code> für Transaktionen, <code>@Asynchronous</code> aus <strong>Jakarta Concurrency</strong> für asynchrone Methoden und (seit EE 11) auch für zeitgesteuerte Aufgaben – optional auf Virtual Threads.`,
    points: [
      `<strong>Bean-Discovery:</strong> Seit CDI 4 ist der Default bei leerer/fehlender <code>beans.xml</code> <code>annotated</code> – nur Klassen mit Bean-defining Annotation (<code>@ApplicationScoped</code>, <code>@RequestScoped</code>, <code>@Dependent</code>, …) sind Beans. Früher war eine leere <code>beans.xml</code> = <code>all</code>.`,
      `<strong>Transaktionen:</strong> <code>@jakarta.transaction.Transactional</code> (seit Java EE 7) mit <code>TxType.REQUIRED</code> usw. – Pendant zu <code>@TransactionAttribute</code>. Rollback standardmäßig nur bei <code>RuntimeException</code> (<code>rollbackOn</code>/<code>dontRollbackOn</code> zum Anpassen).`,
      `<strong>Asynchron:</strong> <code>@jakarta.enterprise.concurrent.Asynchronous</code> (Concurrency 3.0) auf CDI-Methoden, Rückgabe <code>CompletableFuture</code> bzw. <code>CompletionStage</code>.`,
      `<strong>Scheduling:</strong> Concurrency 3.1 (EE 11): <code>@Asynchronous(runAt = @Schedule(cron = "…"))</code> statt EJB-<code>@Schedule</code>.`,
      `<strong>Virtual Threads:</strong> <code>@ManagedExecutorDefinition(name = "…", virtual = true)</code> bzw. <code>@ManagedThreadFactoryDefinition(virtual = true)</code>.`,
      `<strong>Singleton &amp; Locking:</strong> <code>@ApplicationScoped</code> ist (wie Spring-Beans) <em>nicht</em> automatisch threadsicher wie <code>@Singleton</code>-EJBs mit Container-Locking → selbst absichern (z. B. <code>ReentrantLock</code>, Concurrent-Collections) oder EJB behalten.`,
      `<strong>CDI Lite</strong> (Core Profile): Teilmenge ohne Portable Extensions, mit <em>Build Compatible Extensions</em> – Basis für Quarkus/Helidon/native Images.`,
      `<strong>EJB ist nicht tot</strong> – es läuft in allen Full-Platform-Servern weiter. Für neuen Code aber CDI bevorzugen; EJB-spezifisches (Remote-EJBs, Pooling, MDB für JMS) bleibt ein Grund für EJB.`
    ],
    table: {
      head: ['EJB (Java EE 8)', 'CDI-basiert (Jakarta EE 10/11)'],
      rows: [
        ['<code>@Stateless</code>', '<code>@ApplicationScoped</code> (+ <code>@Transactional</code>)'],
        ['<code>@Stateful</code>', '<code>@SessionScoped</code>/<code>@ConversationScoped</code> (Serializable)'],
        ['<code>@Singleton</code> + <code>@Lock</code>', '<code>@ApplicationScoped</code> + eigene Synchronisation'],
        ['<code>@EJB</code>', '<code>@Inject</code>'],
        ['<code>@TransactionAttribute(REQUIRES_NEW)</code>', '<code>@Transactional(TxType.REQUIRES_NEW)</code>'],
        ['<code>@ApplicationException(rollback = true)</code>', '<code>@Transactional(rollbackOn = MyException.class)</code>'],
        ['<code>@javax.ejb.Asynchronous</code>', '<code>@jakarta.enterprise.concurrent.Asynchronous</code>'],
        ['<code>@Schedule</code> / <code>TimerService</code>', '<code>@Asynchronous(runAt = @Schedule(…))</code> / <code>ManagedScheduledExecutorService</code>'],
        ['<code>@Startup @Singleton</code>', '<code>void init(@Observes Startup event)</code> (CDI 4)'],
        ['Interceptors via <code>@Interceptors</code>', '<code>@InterceptorBinding</code> + <code>@Interceptor @Priority</code>'],
        ['Message Driven Bean', 'bleibt MDB (oder MicroProfile Reactive Messaging)']
      ]
    },
    compare: [
      {
        title: 'Service mit Transaktion, Async und Timer',
        left: { label: 'Java EE 8 (EJB)', lang: 'java', code: `@Stateless
public class InvoiceService {

    @PersistenceContext
    EntityManager em;

    @EJB
    MailService mail;

    public void create(Invoice i) {          // implizit REQUIRED
        em.persist(i);
    }

    @Asynchronous
    public Future<Void> sendAsync(long id) {
        mail.send(em.find(Invoice.class, id));
        return new AsyncResult<>(null);
    }

    @Schedule(hour = "2", persistent = false)
    public void nightly() { ... }
}` },
        right: { label: 'Jakarta EE 11 (CDI)', lang: 'java', code: `@ApplicationScoped
public class InvoiceService {

    @PersistenceContext
    EntityManager em;

    @Inject
    MailService mail;

    @Transactional
    public void create(Invoice i) {
        em.persist(i);
    }

    @Asynchronous(executor = "java:app/concurrent/virtual")
    public CompletableFuture<Void> sendAsync(long id) {
        mail.send(em.find(Invoice.class, id));
        return Asynchronous.Result.complete(null);
    }

    @Asynchronous(runAt = @Schedule(cron = "0 0 2 * * *"))
    public void nightly() { ... }
}

@ManagedExecutorDefinition(name = "java:app/concurrent/virtual",
                           virtual = true)
@ApplicationScoped
class ExecutorConfig {}` }
      }
    ],
    examples: [
      { title: 'Startup-Logik & Konstruktor-Injection', label: 'CDI 4', lang: 'java', code: `@ApplicationScoped
public class CacheWarmer {

    private final ProductRepository products;

    @Inject                                   // Konstruktor-Injection (testbar!)
    public CacheWarmer(ProductRepository products) {
        this.products = products;
    }

    void onStart(@Observes Startup event) {   // jakarta.enterprise.event.Startup
        products.findTop100().forEach(cache::put);
    }
}`, note: `Normal-scoped Beans (<code>@ApplicationScoped</code>) brauchen für den Client-Proxy zusätzlich einen nicht-privaten No-Arg-Konstruktor (kann <code>protected</code> sein) – oder du nutzt <code>@Dependent</code>/Weld-Erweiterungen.` }
    ],
    pitfalls: [
      `Leere <code>beans.xml</code> + Klasse ohne Scope-Annotation → seit CDI 4 <strong>keine</strong> Bean mehr. Lösung: Scope annotieren oder <code>bean-discovery-mode="all"</code>.`,
      `Selbstaufruf (<code>this.method()</code>) umgeht Interceptors – <code>@Transactional</code>/<code>@Asynchronous</code> greifen dann nicht. Gilt genauso in Spring.`,
      `<code>@Transactional</code> aus <code>jakarta.transaction</code> verwenden – nicht das gleichnamige Spring- oder Quarkus-Pendant mischen.`
    ],
    quiz: [
      { q: 'Was ist der Default-Bean-Discovery-Modus bei leerer <code>beans.xml</code> seit CDI 4?', options: ['all', 'annotated', 'none'], answer: 1, explain: 'Änderung in CDI 4.0 (Jakarta EE 10) – häufige Ursache für „Unsatisfied dependencies“ nach dem Upgrade.' },
      { q: 'Was ersetzt typischerweise ein <code>@Stateless</code>-EJB?', options: ['<code>@ApplicationScoped</code> + <code>@Transactional</code>', '<code>@Singleton</code> + <code>@Lock</code>', '<code>@Named</code> allein'], answer: 0, explain: 'Stateless-Services werden zu applikationsweiten CDI-Beans mit deklarativen Transaktionen.' },
      { q: 'Woher kommt <code>@Asynchronous</code> für CDI-Beans?', options: ['<code>jakarta.ejb</code>', '<code>jakarta.enterprise.concurrent</code>', '<code>java.util.concurrent</code>'], answer: 1, explain: 'Jakarta Concurrency 3.0 brachte <code>@Asynchronous</code> für CDI; 3.1 ergänzte <code>runAt=@Schedule</code> und Virtual Threads.' }
    ],
    links: [
      { label: 'Jakarta CDI 4.1 Spezifikation', url: 'https://jakarta.ee/specifications/cdi/4.1/', lang: 'EN' },
      { label: 'Jakarta Concurrency 3.1', url: 'https://jakarta.ee/specifications/concurrency/3.1/', lang: 'EN' },
      { label: 'Weld Reference Guide (CDI-Implementierung)', url: 'https://docs.jboss.org/weld/reference/latest/en-US/html/', lang: 'EN' }
    ],
    deeper: [
      { label: 'CDI Lite & Build Compatible Extensions', url: 'https://jakarta.ee/specifications/cdi/4.1/jakarta-cdi-spec-4.1#spec_lite' },
      { label: 'Open Liberty Guide: CDI', url: 'https://openliberty.io/guides/cdi-intro.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ee-rest',
    group: 'ee',
    title: 'REST, JSON, Validation & MicroProfile',
    minutes: 20,
    tags: ['jax-rs', 'rest', 'json-b', 'json-p', 'validation', 'records', 'microprofile', 'config', 'health', 'openapi', 'fault tolerance', 'rest client', 'sebootstrap', 'multipart'],
    tldr: `JAX-RS heißt jetzt <strong>Jakarta REST</strong> – das Programmiermodell (<code>@Path</code>, <code>@GET</code>, …) ist gleich geblieben, nur der Namespace ist neu. Neu sind u. a. <strong>Records als DTOs</strong> (JSON-B 3, Validation 3.1), Multipart-Support, ein Java-SE-Bootstrap und die MicroProfile-APIs für Config, Health, OpenAPI und Resilienz.`,
    points: [
      `<strong>Jakarta REST 3.1/4.0:</strong> <code>EntityPart</code> für <code>multipart/form-data</code>, <code>SeBootstrap</code> zum Starten ohne Server, JAXB-Abhängigkeit entfernt. CDI-Injection mit <code>@Inject</code> statt <code>@Context</code> wird empfohlen.`,
      `<strong>JSON-B 3:</strong> Records funktionieren direkt (de-/serialisieren über den kanonischen Konstruktor), Polymorphie via <code>@JsonbTypeInfo</code>/<code>@JsonbSubtype</code>.`,
      `<strong>Validation 3.1:</strong> Constraints direkt an Record-Komponenten (<code>record CreateCustomer(@NotBlank String name, @Email String email)</code>), <code>@Valid</code> am Ressourcen-Parameter.`,
      `<strong>MicroProfile Config:</strong> <code>@Inject @ConfigProperty(name = "app.timeout", defaultValue = "5s") Duration timeout;</code> – Werte aus Env-Variablen, System-Properties, <code>microprofile-config.properties</code>.`,
      `<strong>MicroProfile Health / OpenAPI / Telemetry:</strong> <code>/health/ready</code>, <code>/openapi</code>, OpenTelemetry-Tracing – Pendant zu Spring Boot Actuator.`,
      `<strong>Fault Tolerance:</strong> <code>@Retry</code>, <code>@Timeout</code>, <code>@CircuitBreaker</code>, <code>@Fallback</code>, <code>@Bulkhead</code>.`,
      `<strong>Typsicherer REST-Client:</strong> MicroProfile Rest Client – Interface mit JAX-RS-Annotationen, Implementierung zur Laufzeit (wie Spring HTTP Interfaces).`
    ],
    compare: [
      {
        title: 'REST-Ressource mit DTO und Validierung',
        left: { label: 'Java EE 8', lang: 'java', code: `@Path("/customers")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class CustomerResource {

    @EJB CustomerService service;

    @POST
    public Response create(@Valid CustomerDto dto,
                           @Context UriInfo uriInfo) {
        Long id = service.create(dto.getName(), dto.getEmail());
        URI uri = uriInfo.getAbsolutePathBuilder()
                         .path(id.toString()).build();
        return Response.created(uri).build();
    }
}

public class CustomerDto {            // + Getter/Setter/No-Arg
    @NotBlank private String name;
    @Email    private String email;
    ...
}` },
        right: { label: 'Jakarta EE 11', lang: 'java', code: `@Path("/customers")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@RequestScoped
public class CustomerResource {

    @Inject CustomerService service;
    @Inject UriInfo uriInfo;

    @POST
    public Response create(@Valid CreateCustomer cmd) {
        var id = service.create(cmd);
        return Response.created(
            uriInfo.getAbsolutePathBuilder().path("" + id).build()
        ).build();
    }

    @GET @Path("{id}")
    public CustomerView get(@PathParam("id") long id) {
        return service.find(id);
    }
}

public record CreateCustomer(@NotBlank String name,
                             @Email String email) {}
public record CustomerView(long id, String name, String email) {}` }
      }
    ],
    examples: [
      { title: 'MicroProfile: Config, Fault Tolerance, Rest Client', label: 'MicroProfile 7', lang: 'java', code: `@RegisterRestClient(configKey = "pricing")
@Path("/prices")
public interface PricingClient {
    @GET @Path("{sku}")
    Price get(@PathParam("sku") String sku);
}

@ApplicationScoped
public class PriceService {
    @Inject @RestClient PricingClient client;
    @Inject @ConfigProperty(name = "pricing.fallback", defaultValue = "0")
    BigDecimal fallback;

    @Retry(maxRetries = 2)
    @Timeout(500)
    @Fallback(fallbackMethod = "defaultPrice")
    public Price price(String sku) { return client.get(sku); }

    Price defaultPrice(String sku) { return new Price(sku, fallback); }
}

# microprofile-config.properties
pricing/mp-rest/url=https://pricing.internal` }
    ],
    pitfalls: [
      `Jackson vs. JSON-B: Viele Server nutzen JSON-B (Yasson), RESTEasy/Quarkus teilweise Jackson – Annotationen (<code>@JsonbProperty</code> vs. <code>@JsonProperty</code>) nicht verwechseln.`,
      `Records sind unveränderlich – klassische PATCH-Logik mit Settern funktioniert dort nicht; PATCH lieber über <code>JsonMergePatch</code> (JSON-P) lösen.`,
      `<code>@Context</code>-Injection funktioniert weiter, wird aber zugunsten von <code>@Inject</code> zurückgedrängt.`
    ],
    quiz: [
      { q: 'Wie validierst du Felder eines Record-DTOs?', options: ['Gar nicht möglich', 'Constraint-Annotationen direkt an den Record-Komponenten + <code>@Valid</code> am Parameter', 'Nur über XML'], answer: 1, explain: 'Annotationen an Komponenten werden auf Feld/Accessor/Parameter propagiert und von Jakarta Validation ausgewertet.' },
      { q: 'Welche MicroProfile-Spezifikation liefert <code>@CircuitBreaker</code>?', options: ['Config', 'Fault Tolerance', 'Health'], answer: 1, explain: 'MicroProfile Fault Tolerance: Retry, Timeout, CircuitBreaker, Bulkhead, Fallback.' },
      { q: 'Was hat sich am JAX-RS-Programmiermodell von EE 8 zu EE 11 grundlegend geändert?', options: ['Alles, es basiert jetzt auf Servlets', 'Kaum etwas – vor allem der Namespace (<code>jakarta.ws.rs</code>) und neue Ergänzungen', 'JAX-RS wurde entfernt'], answer: 1, explain: '<code>@Path</code>, <code>@GET</code>, <code>Response</code> usw. funktionieren wie gewohnt.' }
    ],
    links: [
      { label: 'Jakarta RESTful Web Services 4.0', url: 'https://jakarta.ee/specifications/restful-ws/4.0/', lang: 'EN' },
      { label: 'Jakarta Validation 3.1', url: 'https://jakarta.ee/specifications/bean-validation/3.1/', lang: 'EN' },
      { label: 'MicroProfile Spezifikationen', url: 'https://microprofile.io/specifications/', lang: 'EN' },
      { label: 'Open Liberty Guide: REST-Services', url: 'https://openliberty.io/guides/rest-intro.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'Jakarta JSON Binding 3.0', url: 'https://jakarta.ee/specifications/jsonb/3.0/' },
      { label: 'MicroProfile Fault Tolerance Guide', url: 'https://openliberty.io/guides/retry-timeout.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ee-persistence',
    group: 'ee',
    title: 'Jakarta Persistence 3.2 & Jakarta Data 1.0',
    minutes: 25,
    tags: ['jpa', 'persistence', 'jakarta data', 'repository', 'jdql', 'find', 'query', 'records', 'java.time', 'uuid', 'runInTransaction', 'schema manager', 'pagination', 'metamodel'],
    tldr: `JPA lebt als <strong>Jakarta Persistence 3.2</strong> weiter – mit vielen kleinen Verbesserungen (Records als Embeddables, <code>java.time</code>, programmatische Konfiguration ohne <code>persistence.xml</code>, <code>runInTransaction</code>, JPQL-Erweiterungen). Ganz neu ist <strong>Jakarta Data</strong>: deklarative Repositories – ein Standard-Pendant zu Spring Data, aber <strong>stateless</strong> und typsicherer.`,
    points: [
      `<strong>Persistence 3.2 – Mapping:</strong> Records als <code>@Embeddable</code> und <code>@IdClass</code>; <code>Instant</code>, <code>Year</code>, <code>UUID</code>-Ids nativ; <code>@EnumeratedValue</code> für eigene Enum-Codes; <code>java.util.Date/Calendar</code> deprecated.`,
      `<strong>Persistence 3.2 – API:</strong> <code>emf.runInTransaction(em -&gt; …)</code> / <code>callInTransaction</code>, <code>query.getSingleResultOrNull()</code>, <code>em.find(Book.class, id, LockModeType.PESSIMISTIC_WRITE, CacheRetrieveMode.BYPASS)</code> (FindOptions), <code>emf.getSchemaManager().create(true)</code>, <code>PersistenceConfiguration</code> statt XML.`,
      `<strong>JPQL 3.2:</strong> <code>union</code>/<code>intersect</code>/<code>except</code>, <code>||</code>-Konkatenation, <code>left</code>/<code>right</code>/<code>replace</code>/<code>cast</code>, <code>id(e)</code>, <code>version(e)</code>, <code>NULLS FIRST/LAST</code>, <code>FROM</code> optional bei einfacher Entity (<code>where title like :t</code>).`,
      `<strong>Jakarta Data 1.0:</strong> <code>@Repository</code>-Interfaces mit <code>CrudRepository</code>/<code>BasicRepository</code> oder ganz ohne Supertyp. Methoden via Annotation: <code>@Find</code>, <code>@Query</code> (JDQL, eine JPQL-Teilmenge), <code>@Insert</code>, <code>@Update</code>, <code>@Delete</code>, <code>@Save</code>. Auch Spring-Data-artige Methodennamen (<code>findByTitleLike</code>) sind erlaubt.`,
      `<strong>Paging &amp; Sortierung:</strong> <code>PageRequest</code>, <code>Page</code>, <code>CursoredPage</code> (Keyset-Pagination!), <code>Order</code>, <code>Sort</code>, <code>Limit</code>; typsicher über das statische Metamodell <code>_Book.title.asc()</code>.`,
      `<strong>Stateless by design:</strong> Jakarta-Data-Repositories haben keinen Persistence Context – kein Lazy Loading, kein automatisches Dirty Checking. Änderungen explizit per <code>@Update</code>/<code>@Save</code>. Bei Hibernate über <code>StatelessSession</code> umgesetzt.`,
      `<strong>Implementierungen:</strong> Hibernate Data Repositories (via Annotation Processor <code>hibernate-processor</code> – Fehler schon beim Kompilieren!), Eclipse JNoSQL (für NoSQL), Open Liberty, WildFly, Payara, GlassFish.`
    ],
    compare: [
      {
        title: 'DAO mit EntityManager vs. Jakarta-Data-Repository',
        left: { label: 'Java EE 8 (DAO)', lang: 'java', code: `@Stateless
public class BookDao {
    @PersistenceContext EntityManager em;

    public Book find(String isbn) {
        return em.find(Book.class, isbn);
    }

    public List<Book> byTitle(String pattern, int page, int size) {
        return em.createQuery(
              "SELECT b FROM Book b WHERE b.title LIKE :p " +
              "ORDER BY b.title", Book.class)
            .setParameter("p", pattern)
            .setFirstResult(page * size)
            .setMaxResults(size)
            .getResultList();
    }

    public Book save(Book b) { return em.merge(b); }

    public void delete(String isbn) {
        em.remove(em.getReference(Book.class, isbn));
    }
}` },
        right: { label: 'Jakarta EE 11 (Jakarta Data)', lang: 'java', code: `@Repository
public interface Library extends CrudRepository<Book, String> {

    @Find
    Optional<Book> byIsbn(@By(_Book.ISBN) String isbn);

    @Query("where title like :pattern")
    @OrderBy(_Book.TITLE)
    Page<Book> byTitle(String pattern, PageRequest page);

    @Find
    List<Book> byYear(@By(_Book.PUBLICATION_YEAR) Year year,
                      Order<Book> order);

    @Query("select title, publicationYear from Book where isbn = :isbn")
    Optional<BookSummary> summary(String isbn);  // Record-Projektion

    @Delete
    void deleteByIsbn(@By(_Book.ISBN) String isbn);
}

record BookSummary(String title, Year publicationYear) {}

// Nutzung
@Inject Library library;
var page = library.byTitle("%Java%", PageRequest.ofSize(20));
library.byYear(Year.of(2018), Order.by(_Book.title.desc()));` },
        note: `<code>_Book</code> ist das statische Metamodell, das der Annotation Processor erzeugt. Tippfehler in <code>@Query</code> oder <code>@By</code> fallen damit schon beim Kompilieren auf (bei Hibernate).`
      }
    ],
    examples: [
      { title: 'Persistence 3.2: Konfiguration ohne persistence.xml & Transaktion als Lambda', label: 'Java SE / Tests', lang: 'java', code: `var emf = new PersistenceConfiguration("library")
        .managedClass(Book.class)
        .managedClass(Author.class)
        .property(PersistenceConfiguration.JDBC_URL, "jdbc:postgresql://localhost/library")
        .property(PersistenceConfiguration.JDBC_USER, "app")
        .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "drop-and-create")
        .createEntityManagerFactory();

emf.runInTransaction(em -> em.persist(new Book("978-0134685991", "Effective Java")));

Book b = emf.callInTransaction(em ->
    em.createQuery("from Book where title = :t", Book.class)
      .setParameter("t", "Effective Java")
      .getSingleResultOrNull());` }
    ],
    pitfalls: [
      `Mit Jakarta Data geladene Entities sind <strong>nicht managed</strong>: <code>book.setTitle(…)</code> wird nicht automatisch gespeichert, Lazy-Assoziationen sind nicht nachladbar. Für klassisches Persistence-Context-Verhalten weiter <code>EntityManager</code> nutzen (beides lässt sich mischen).`,
      `Jakarta Data ≠ Spring Data: ähnliche Begriffe, aber andere Pakete (<code>jakarta.data</code>) und andere Semantik (stateless). Spring Data unterstützt Jakarta Data (noch) nicht als API.`,
      `Ohne konfigurierten Annotation Processor (<code>hibernate-processor</code>) gibt es kein <code>_Book</code>-Metamodell und keine Repository-Implementierung.`
    ],
    quiz: [
      { q: 'Was passiert bei Jakarta Data, wenn du eine geladene Entity per Setter änderst?', options: ['Wird beim Commit automatisch gespeichert', 'Nichts – Repositories sind stateless; du musst <code>@Update</code>/<code>@Save</code> aufrufen', 'Es wird eine Exception geworfen'], answer: 1, explain: 'Jakarta-Data-Repositories haben keinen Persistence Context, also kein Dirty Checking.' },
      { q: 'Welche Methode ist neu in Jakarta Persistence 3.2?', options: ['<code>em.persist()</code>', '<code>emf.runInTransaction(…)</code>', '<code>em.createNamedQuery()</code>'], answer: 1, explain: 'Neu sind u. a. <code>runInTransaction</code>, <code>callInTransaction</code> und <code>getSingleResultOrNull()</code>.' },
      { q: 'Wofür steht <code>_Book.title</code>?', options: ['Ein privates Feld', 'Das statische, generierte Metamodell für typsichere Sortierung/Abfragen', 'Eine Lombok-Annotation'], answer: 1, explain: 'Der Annotation Processor erzeugt <code>_Book</code> mit Konstanten und typsicheren Sort-Attributen.' }
    ],
    links: [
      { label: 'Jakarta Persistence 3.2 – Neuerungen', url: 'https://jakarta.ee/specifications/persistence/3.2/', lang: 'EN' },
      { label: 'Jakarta Data 1.0 Spezifikation', url: 'https://jakarta.ee/specifications/data/1.0/', lang: 'EN' },
      { label: 'Hibernate Data Repositories (Guide)', url: 'https://docs.jboss.org/hibernate/orm/7.0/repositories/html_single/Hibernate_Data_Repositories.html', lang: 'EN' },
      { label: 'Gavin King: Jakarta Data and Hibernate (Blog)', url: 'https://in.relation.to/', lang: 'EN' }
    ],
    deeper: [
      { label: 'A Short Guide to Hibernate 7 (Gavin King)', url: 'https://docs.jboss.org/hibernate/orm/7.0/introduction/html_single/Hibernate_Introduction.html' },
      { label: 'Open Liberty Guide: Jakarta Data', url: 'https://openliberty.io/guides/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ee-hibernate',
    group: 'ee',
    title: 'Hibernate 5 → 6 → 7: Was sich für dich ändert',
    minutes: 25,
    tags: ['hibernate', 'hibernate 6', 'hibernate 7', 'sqm', 'hql', 'sequence', 'id generator', 'json', 'type', 'jdbctypecode', 'criteria', 'stateless session', 'hibernate processor', 'license', 'migration'],
    tldr: `Hibernate 6 war ein großer Umbau (neuer Query-Parser <strong>SQM</strong>, neues Typsystem, <code>jakarta.*</code>), Hibernate 7 setzt <strong>Jakarta Persistence 3.2</strong> um, braucht Java 17, steht unter <strong>Apache-Lizenz 2.0</strong> und räumt alte APIs ab. Neu: typsichere Abfragen zur Compile-Zeit mit <strong>Hibernate Processor</strong>, JSON/Array-Mapping und Jakarta Data. Hibernate 8 ist als RC in Vorbereitung.`,
    points: [
      `<strong>Versionen:</strong> 5.x (javax, JPA 2.2) → 6.x (jakarta, Persistence 3.1, Java 11+) → <strong>7.x</strong> (Persistence 3.2, Jakarta Data, Java 17+). Spring Boot 3 nutzt Hibernate 6, Spring Boot 4 nutzt Hibernate 7. WildFly nutzt Hibernate als JPA-Provider.`,
      `<strong>Entfernte/ersetzte APIs:</strong> Legacy-<code>org.hibernate.Criteria</code> → JPA Criteria (oder Hibernate-Erweiterungen); <code>session.save/update/saveOrUpdate/delete</code> → <code>persist/merge/remove</code> (deprecated in 6, entfernt in 7); <code>session.load</code> → <code>getReference</code>; <code>ResultTransformer</code> → <code>TupleTransformer</code>/Record-Projektion; hbm.xml → Annotationen/<code>orm.xml</code>.`,
      `<strong>ID-Generatoren:</strong> Seit 6 erzeugt <code>@GeneratedValue</code> (AUTO/SEQUENCE) standardmäßig eine Sequence <strong>pro Entity</strong> (<code>book_SEQ</code>) mit <code>allocationSize = 50</code> statt einer globalen <code>hibernate_sequence</code>. Bei Migration bestehender DBs beachten! Neu: <code>@UuidGenerator</code>, <code>GenerationType.UUID</code>.`,
      `<strong>Typsystem:</strong> <code>@Type(type = "…")</code>-Strings sind weg. Stattdessen <code>@JdbcTypeCode(SqlTypes.JSON)</code> für JSON-Spalten (Map, Record, POJO), <code>SqlTypes.ARRAY</code>, <code>@JavaType</code>, <code>@JdbcType</code>, <code>@Type(MyUserType.class)</code>. Hibernate-Types-Library (Vlad Mihalcea) wird dadurch oft überflüssig.`,
      `<strong>HQL/SQM:</strong> deutlich mächtiger – <code>WITH</code>/CTEs, Window-Funktionen, Subqueries in <code>FROM</code>, <code>LATERAL</code>-Joins, <code>insert … select</code>, Set-Operationen, viele Funktionen. Native SQL ist seltener nötig.`,
      `<strong>Hibernate Processor</strong> (früher jpamodelgen): erzeugt Metamodell <em>und</em> prüft <code>@NamedQuery</code>/<code>@HQL</code>/<code>@Find</code> beim Kompilieren. Typsichere „Query-Methoden“ direkt in Interfaces.`,
      `<strong>StatelessSession</strong> wurde stark aufgewertet (Batch-Operationen, <code>insertMultiple</code>, <code>upsert</code>, Fetch-Profile) – Basis für Jakarta Data und ideal für Batch/ETL.`,
      `<strong>Hibernate 7 Kleinigkeiten:</strong> neue <code>Restriction</code>/<code>SelectionSpecification</code>-APIs für dynamische Abfragen, <code>@SoftDelete</code> (seit 6.4), <code>@TenantId</code> für Multi-Tenancy (6.0), Unterstützung für Records als Embeddables/IdClass, strenge Prüfung von Query-Parametertypen.`
    ],
    compare: [
      {
        title: 'Typische Hibernate-5-Konstrukte und ihr moderner Ersatz',
        left: { label: 'Hibernate 5 (javax)', lang: 'java', code: `import javax.persistence.*;
import org.hibernate.annotations.Type;
import org.hibernate.criterion.Restrictions;

@Entity
@TypeDef(name = "json", typeClass = JsonType.class)
public class Product {
    @Id @GeneratedValue                 // -> hibernate_sequence
    private Long id;

    @Type(type = "json")
    @Column(columnDefinition = "jsonb")
    private Map<String, String> attributes;
}

// Legacy Criteria
List<Product> list = session.createCriteria(Product.class)
    .add(Restrictions.like("name", "Java%"))
    .list();

session.saveOrUpdate(product);
Product ref = session.load(Product.class, 1L);` },
        right: { label: 'Hibernate 7 (jakarta)', lang: 'java', code: `import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
public class Product {
    @Id @GeneratedValue                 // -> product_SEQ, allocationSize 50
    private Long id;

    @JdbcTypeCode(SqlTypes.JSON)        // ohne Zusatz-Library
    private Map<String, String> attributes;

    @JdbcTypeCode(SqlTypes.JSON)
    private Dimensions dimensions;      // Record als JSON
}
record Dimensions(int width, int height) {}

// HQL (oder JPA Criteria)
var list = session.createSelectionQuery(
        "from Product where name like :n", Product.class)
    .setParameter("n", "Java%")
    .getResultList();

session.merge(product);                 // bzw. persist()
Product ref = session.getReference(Product.class, 1L);` }
      },
      {
        title: 'Typsichere Abfragen zur Compile-Zeit',
        left: { label: 'Klassisch', lang: 'java', code: `// Tippfehler "titel" fällt erst zur Laufzeit auf
List<Book> books = em.createQuery(
        "select b from Book b where b.titel like :t", Book.class)
    .setParameter("t", pattern)
    .getResultList();` },
        right: { label: 'Hibernate Processor', lang: 'java', code: `// Interface – Implementierung wird generiert,
// HQL wird beim Kompilieren gegen das Modell geprüft
public interface BookQueries {

    @HQL("where title like :title order by title")
    List<Book> findByTitle(String title);

    @Find
    Book findByIsbn(String isbn);
}

// generiert: BookQueries_.findByTitle(session, "%Java%")` }
      }
    ],
    examples: [
      { title: 'Sequenzen nach der Migration von Hibernate 5', label: 'application.properties / persistence.xml', lang: 'properties', code: `# Variante A: altes Verhalten (eine globale hibernate_sequence) beibehalten
hibernate.id.db_structure_naming_strategy=legacy

# Variante B: neue Default-Sequenzen nutzen -> DB-Migration (Flyway/Liquibase)
#   CREATE SEQUENCE book_SEQ START WITH <max(id)+1> INCREMENT BY 50;

# Hilfreich beim Umstieg: SQL & Statistiken sehen
hibernate.show_sql=true
hibernate.format_sql=true
hibernate.generate_statistics=true`, note: `Häufigster Migrationsfehler: <code>Sequence "BOOK_SEQ" not found</code> oder doppelte IDs, weil <code>allocationSize=50</code> nicht zum <code>INCREMENT BY 1</code> der bestehenden Sequence passt. Explizit <code>@SequenceGenerator(name = …, sequenceName = …, allocationSize = …)</code> setzen schafft Klarheit.` }
    ],
    pitfalls: [
      `Hibernate 6+ ist strenger: implizite Typkonvertierungen in HQL, falsche Parametertypen oder <code>select</code> ohne Alias-Mehrdeutigkeiten führen jetzt zu Fehlern beim Query-Start.`,
      `Native Queries liefern in 6+ andere Java-Typen (z. B. <code>Long</code> statt <code>BigInteger</code>, <code>LocalDateTime</code> statt <code>Timestamp</code>) – Casts im Code prüfen.`,
      `Lizenz: Hibernate 7 ist Apache 2.0 (vorher LGPL) – für die meisten Projekte eine Vereinfachung.`,
      `Die N+1-, <code>LazyInitializationException</code>- und Fetch-Plan-Regeln bleiben unverändert – dein Hibernate-Wissen gilt weiter!`
    ],
    quiz: [
      { q: 'Welche Sequence nutzt <code>@Id @GeneratedValue Long id</code> in <code>Book</code> standardmäßig ab Hibernate 6?', options: ['<code>hibernate_sequence</code> mit Inkrement 1', '<code>book_SEQ</code> mit allocationSize 50', 'Gar keine – IDENTITY'], answer: 1, explain: 'Hibernate 6 hat die implizite Benennung auf eine Sequence pro Entity umgestellt (konfigurierbar über <code>hibernate.id.db_structure_naming_strategy</code>).' },
      { q: 'Wie mappst du eine JSON-Spalte in Hibernate 6/7 ohne Zusatzbibliothek?', options: ['<code>@Type(type = "json")</code>', '<code>@JdbcTypeCode(SqlTypes.JSON)</code>', '<code>@Lob</code>'], answer: 1, explain: 'Hibernate 6 bringt native JSON-Unterstützung (Jackson oder JSON-B als FormatMapper).' },
      { q: 'Was ersetzt <code>session.saveOrUpdate(entity)</code>?', options: ['<code>session.merge(entity)</code> bzw. <code>persist</code>', '<code>session.flush()</code>', '<code>session.upsert()</code> – immer'], answer: 0, explain: 'Die JPA-Methoden <code>persist</code>/<code>merge</code>/<code>remove</code> sind der Standardweg; die Hibernate-Legacy-Methoden sind in 7 entfernt.' }
    ],
    links: [
      { label: 'A Short Guide to Hibernate 7', url: 'https://docs.jboss.org/hibernate/orm/7.0/introduction/html_single/Hibernate_Introduction.html', lang: 'EN' },
      { label: 'Hibernate 6.0 Migration Guide', url: 'https://docs.jboss.org/hibernate/orm/6.0/migration-guide/migration-guide.html', lang: 'EN' },
      { label: 'Hibernate 7.0 Migration Guide', url: 'https://docs.jboss.org/hibernate/orm/7.0/migration-guide/migration-guide.html', lang: 'EN' },
      { label: 'Hibernate ORM – Releases', url: 'https://hibernate.org/orm/releases/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Hibernate Query Language Guide (HQL 6/7)', url: 'https://docs.jboss.org/hibernate/orm/7.0/querylanguage/html_single/Hibernate_Query_Language.html' },
      { label: 'Vlad Mihalcea – High-Performance Java Persistence (Blog)', url: 'https://vladmihalcea.com/blog/' },
      { label: 'Thorben Janssen – Hibernate Tips', url: 'https://thorben-janssen.com/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'ee-security-ops',
    group: 'ee',
    title: 'Security, Faces, Testing & Betrieb',
    minutes: 15,
    tags: ['security', 'oidc', 'openid', 'jwt', 'identity store', 'faces', 'jsf', 'arquillian', 'testcontainers', 'docker', 'bootable jar', 'liberty'],
    tldr: `Jakarta Security bringt <strong>annotation-basierte Authentifizierung inkl. OpenID Connect</strong> – ohne herstellerspezifische <code>login-config</code>-Gymnastik. Faces lebt modernisiert weiter (CDI statt Managed Beans). Getestet wird mit Arquillian bzw. Testcontainers, betrieben meist als Container-Image.`,
    points: [
      `<strong>Jakarta Security 3/4:</strong> <code>@OpenIdAuthenticationMechanismDefinition</code> (Keycloak, Entra ID, …), <code>@BasicAuthenticationMechanismDefinition</code>, <code>@FormAuthenticationMechanismDefinition</code>, <code>@DatabaseIdentityStoreDefinition</code>, <code>@InMemoryIdentityStoreDefinition</code> (4.0, für Tests). <code>SecurityContext</code> per <code>@Inject</code>.`,
      `<strong>Autorisierung:</strong> <code>@RolesAllowed</code> funktioniert auf CDI-Beans und REST-Ressourcen; MicroProfile JWT für Bearer-Tokens (<code>@Inject JsonWebToken jwt</code>).`,
      `<strong>Faces 4.x:</strong> <code>@Named</code> + CDI-Scopes, <code>@FacesConfig</code>, Facelets only (JSP-Support entfernt), Extensionless URLs, <code>@ClientWindowScoped</code>. Für neue UIs ist meist ein SPA-Frontend + REST üblicher.`,
      `<strong>Testing:</strong> Arquillian (In-Container-Tests), Testcontainers (DB + Server als Container), WildFly Glow/Bootable JAR, Open Liberty <code>liberty:dev</code> mit Hot Reload und Tests auf Tastendruck.`,
      `<strong>Betrieb:</strong> Server-Images (<code>quay.io/wildfly/wildfly</code>, <code>icr.io/appcafe/open-liberty</code>) + WAR, oder „Fat/Bootable JAR“. Konfiguration per Umgebungsvariablen (MicroProfile Config), Health-Endpunkte für Kubernetes-Probes.`
    ],
    compare: [
      {
        title: 'Login konfigurieren',
        left: { label: 'Java EE 8 (web.xml + Server-Realm)', lang: 'xml', code: `<login-config>
  <auth-method>FORM</auth-method>
  <realm-name>myRealm</realm-name>  <!-- im Server konfiguriert -->
  <form-login-config>
    <form-login-page>/login.xhtml</form-login-page>
    <form-error-page>/error.xhtml</form-error-page>
  </form-login-config>
</login-config>
<security-constraint> ... </security-constraint>` },
        right: { label: 'Jakarta EE 11 (OIDC per Annotation)', lang: 'java', code: `@OpenIdAuthenticationMechanismDefinition(
    providerURI = "\${oidc.issuer}",         // EL aus MicroProfile Config
    clientId = "\${oidc.clientId}",
    clientSecret = "\${oidc.clientSecret}",
    redirectURI = "\${baseURL}/callback")
@ApplicationScoped
public class SecurityConfig {}

@Path("/admin")
@RolesAllowed("admin")
public class AdminResource {
    @Inject SecurityContext security;

    @GET
    public String me() {
        return security.getCallerPrincipal().getName();
    }
}` }
      }
    ],
    examples: [
      { title: 'Integrationstest mit Testcontainers & Open Liberty / WildFly', label: 'JUnit 5', lang: 'java', code: `@Testcontainers
class CustomerIT {

    static Network net = Network.newNetwork();

    @Container
    static PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:17")
        .withNetwork(net).withNetworkAliases("db");

    @Container
    static GenericContainer<?> app = new GenericContainer<>("my-app:latest")
        .withNetwork(net)
        .withEnv("DB_URL", "jdbc:postgresql://db:5432/test")
        .withExposedPorts(9080)
        .waitingFor(Wait.forHttp("/health/ready"));

    @Test
    void createsCustomer() {
        var client = HttpClient.newHttpClient();
        // POST gegen http://localhost:{app.getMappedPort(9080)}/api/customers …
    }
}` }
    ],
    pitfalls: [
      `Herstellerspezifische Security-Konfiguration (JBoss-Security-Domains, <code>jboss-web.xml</code>) ist nicht portabel – Jakarta-Security-Annotationen sind es.`,
      `<code>@ManagedBean</code> (JSF) und <code>@ManagedProperty</code> der alten Art sind entfernt → CDI.`,
      `Im Java-Code bei OIDC-Annotationen auf EL-Ausdrücke achten: Platzhalter werden erst zur Laufzeit aufgelöst.`
    ],
    quiz: [
      { q: 'Wie bindest du OpenID Connect (z. B. Keycloak) in Jakarta EE 10/11 an?', options: ['Nur über herstellerspezifische Module', '<code>@OpenIdAuthenticationMechanismDefinition</code>', 'Mit <code>web.xml</code> <code>auth-method=OIDC</code>'], answer: 1, explain: 'Jakarta Security 3.0 (EE 10) hat einen standardisierten OIDC-Mechanismus eingeführt.' },
      { q: 'Was ersetzt JSF-<code>@ManagedBean</code>?', options: ['<code>@Named</code> + CDI-Scope', '<code>@Stateless</code>', '<code>@Component</code>'], answer: 0, explain: 'Faces 4.0 hat die eigenen Managed Beans entfernt – CDI ist Pflicht.' }
    ],
    links: [
      { label: 'Jakarta Security 4.0', url: 'https://jakarta.ee/specifications/security/4.0/', lang: 'EN' },
      { label: 'Jakarta Faces 4.1', url: 'https://jakarta.ee/specifications/faces/4.1/', lang: 'EN' },
      { label: 'Testcontainers for Java', url: 'https://java.testcontainers.org/', lang: 'EN' },
      { label: 'WildFly Getting Started', url: 'https://www.wildfly.org/get-started/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Arquillian', url: 'https://arquillian.org/' },
      { label: 'Open Liberty Guide: Securing with OIDC/JWT', url: 'https://openliberty.io/guides/microprofile-jwt.html' }
    ]
  }
);
