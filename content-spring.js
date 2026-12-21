/* Teil 3: Spring Boot 4 – für Entwickler:innen mit Java-EE- und Hibernate-Erfahrung */
window.COURSE.sessions.push(
  /* ------------------------------------------------------------------ */
  {
    id: 'spring-mental-model',
    group: 'spring',
    title: 'Spring Boot vs. Application Server: das mentale Modell',
    minutes: 20,
    tags: ['spring boot', 'spring framework', 'auto-configuration', 'starter', 'embedded tomcat', 'fat jar', 'start.spring.io', 'ioc', 'container', 'spring boot 4'],
    tldr: `In Java EE liefert der <strong>Server</strong> die Implementierungen (CDI, JPA, JTA, REST) und deine App ist ein WAR. Bei Spring Boot ist es umgekehrt: Die <strong>App bringt alles mit</strong> (inkl. eingebettetem Tomcat) und startet als normales <code>java -jar</code>. <strong>Auto-Configuration</strong> konfiguriert Beans anhand dessen, was auf dem Classpath liegt – z. B. Hibernate + DataSource, sobald <code>spring-boot-starter-data-jpa</code> und ein JDBC-Treiber da sind.`,
    points: [
      `<strong>Versionen (Dez. 2026):</strong> Spring Boot <strong>4.2</strong> (aktuell), 4.x basiert auf Spring Framework 7, Jakarta EE 11 (Servlet 6.1, Persistence 3.2), <strong>Hibernate 7</strong>, Jackson 3. Mindestens Java 17, empfohlen 25. Boot 3.x ist aus dem OSS-Support.`,
      `<strong>Spring Framework</strong> = IoC-Container + Module (MVC, Transaktionen, Data Access …). <strong>Spring Boot</strong> = Meinungsstarke Defaults + Auto-Configuration + Starter + Produktionsfeatures (Actuator). Du schreibst fast nie XML.`,
      `<strong>Starter</strong> sind kuratierte Abhängigkeitsbündel (<code>spring-boot-starter-webmvc</code>, <code>-data-jpa</code>, <code>-validation</code>, <code>-security</code>, <code>-actuator</code>). Versionen kommen aus dem Spring-Boot-BOM – keine Versionsnummern pflegen.`,
      `<strong>Auto-Configuration</strong> ist bedingt (<code>@ConditionalOnClass</code>, <code>@ConditionalOnMissingBean</code>): Definierst du eine eigene Bean (z. B. <code>DataSource</code>), tritt die automatische zurück. Report: <code>--debug</code> bzw. Actuator <code>/actuator/conditions</code>.`,
      `<strong>Projekt anlegen:</strong> <a href="https://start.spring.io" target="_blank" rel="noopener">start.spring.io</a> (oder in IntelliJ/VS Code). Ergebnis: Maven/Gradle-Projekt mit einer <code>@SpringBootApplication</code>-Klasse.`,
      `<strong>Betrieb:</strong> Executable JAR (<code>java -jar app.jar</code>), Container-Image per <code>mvn spring-boot:build-image</code> (Buildpacks), optional GraalVM Native Image oder AOT-Cache/CDS für schnellen Start. WAR-Deployment in externen Tomcat ist möglich, aber selten.`,
      `<strong>Ökosystem:</strong> Spring Data, Spring Security, Spring Batch, Spring Integration, Spring Cloud, Spring AI, Spring Modulith – alle über Boot-Starter integrierbar.`
    ],
    table: {
      head: ['Java EE / Jakarta EE', 'Spring Boot'],
      rows: [
        ['Application Server (WildFly, Liberty …)', 'Embedded Tomcat/Jetty im JAR'],
        ['WAR/EAR-Deployment', '<code>java -jar app.jar</code> / Container-Image'],
        ['<code>persistence.xml</code>, <code>beans.xml</code>, <code>web.xml</code>', '<code>application.yml</code> + Auto-Configuration'],
        ['DataSource per JNDI im Server', '<code>spring.datasource.*</code> (HikariCP als Pool)'],
        ['JTA-Transaktionsmanager des Servers', '<code>JpaTransactionManager</code> (lokal), JTA optional'],
        ['Hibernate vom Server (WildFly)', 'Hibernate als Abhängigkeit der App'],
        ['MicroProfile Config/Health/Metrics', 'Spring Config + Actuator + Micrometer'],
        ['Arquillian', '<code>@SpringBootTest</code>, Test-Slices, Testcontainers'],
        ['Server-Admin-Konsole', 'Actuator-Endpunkte, Spring Boot Admin, Observability-Stack']
      ]
    },
    compare: [
      {
        title: 'Minimale Anwendung',
        left: { label: 'Jakarta EE', lang: 'java', code: `@ApplicationPath("/api")
public class RestConfig extends Application {}

@Path("/hello")
public class HelloResource {
    @GET
    public String hello() { return "Hallo"; }
}

// + WAR bauen, auf Server deployen` },
        right: { label: 'Spring Boot 4', lang: 'java', code: `@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}

@RestController
@RequestMapping("/api/hello")
class HelloController {
    @GetMapping
    String hello() { return "Hallo"; }
}

// ./mvnw spring-boot:run   oder   java -jar target/demo.jar` }
      }
    ],
    examples: [
      { title: 'pom.xml-Ausschnitt (von start.spring.io)', label: 'pom.xml', lang: 'xml', code: `<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>4.2.0</version>
</parent>

<properties>
  <java.version>25</java.version>
</properties>

<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
  </dependency>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>   <!-- bringt Hibernate 7 -->
  </dependency>
  <dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
  </dependency>
</dependencies>`, note: `Boot 4 hat die Auto-Configuration in kleinere Module zerlegt; einige Starter heißen deshalb anders als in Boot 3 (z. B. <code>spring-boot-starter-webmvc</code> statt <code>-web</code>). start.spring.io erzeugt immer die passenden Namen – Versionsnummer dort prüfen.` }
    ],
    pitfalls: [
      `Kein Server, der „Dinge bereitstellt“: Was nicht als Abhängigkeit im POM steht, gibt es nicht (z. B. kein JTA, kein JMS, keine Bean Validation ohne <code>-validation</code>-Starter).`,
      `Versionen von Hibernate, Jackson &amp; Co. nicht selbst festlegen – das BOM ist aufeinander abgestimmt. Überschreiben nur gezielt via Property (<code>&lt;hibernate.version&gt;</code>).`,
      `Package-Struktur: <code>@SpringBootApplication</code> scannt nur ihr eigenes Package und Unterpackages. Klassen außerhalb werden nicht gefunden.`
    ],
    quiz: [
      { q: 'Wer liefert in Spring Boot die Hibernate-Implementierung?', options: ['Der Application Server', 'Die Anwendung selbst als Abhängigkeit (über <code>spring-boot-starter-data-jpa</code>)', 'Die JVM'], answer: 1, explain: 'Spring-Boot-Apps sind self-contained: Hibernate, HikariCP und Tomcat sind normale Abhängigkeiten.' },
      { q: 'Was passiert, wenn du eine eigene <code>DataSource</code>-Bean definierst?', options: ['Konflikt-Fehler beim Start', 'Die Auto-Configuration für die DataSource tritt zurück', 'Beide werden genutzt'], answer: 1, explain: 'Auto-Configuration nutzt <code>@ConditionalOnMissingBean</code> – eigene Beans haben Vorrang.' },
      { q: 'Auf welcher Jakarta-EE-Version basiert Spring Boot 4?', options: ['Java EE 8', 'Jakarta EE 9', 'Jakarta EE 11'], answer: 2, explain: 'Spring Framework 7 / Boot 4 haben die Baseline auf Jakarta EE 11 angehoben (Servlet 6.1, Persistence 3.2, Validation 3.1).' }
    ],
    links: [
      { label: 'Spring Boot Reference Documentation', url: 'https://docs.spring.io/spring-boot/index.html', lang: 'EN' },
      { label: 'Spring Guides (kurze Hands-on-Tutorials)', url: 'https://spring.io/guides', lang: 'EN' },
      { label: 'Spring Initializr', url: 'https://start.spring.io', lang: 'EN' },
      { label: 'Spring Boot 4.0 Migration Guide', url: 'https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide', lang: 'EN' }
    ],
    deeper: [
      { label: 'Creating your own Auto-configuration', url: 'https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html' },
      { label: 'Spring Boot Release Notes (Wiki)', url: 'https://github.com/spring-projects/spring-boot/wiki' },
      { label: 'Spring Boot Support-Zeiträume', url: 'https://spring.io/projects/spring-boot#support' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'spring-di-config',
    group: 'spring',
    title: 'Dependency Injection & Konfiguration – CDI-Wissen übertragen',
    minutes: 20,
    tags: ['di', 'ioc', 'component', 'service', 'bean', 'configuration', 'profile', 'application.yml', 'configurationproperties', 'value', 'scope', 'qualifier', 'events', 'cdi'],
    tldr: `Spring-DI fühlt sich an wie CDI: Beans per Annotation, Injection per Konstruktor, Qualifier, Events, Interceptoren (dort: AOP-Proxies). Der wichtigste Unterschied: Spring-Beans sind standardmäßig <strong>Singletons</strong>, und Konfiguration kommt aus <code>application.yml</code>, typsicher gebunden an <strong>Records</strong> mit <code>@ConfigurationProperties</code>.`,
    points: [
      `<strong>Beans definieren:</strong> Stereotypen <code>@Component</code>, <code>@Service</code>, <code>@Repository</code>, <code>@Controller</code>/<code>@RestController</code> (Component-Scan) oder <code>@Bean</code>-Methoden in <code>@Configuration</code>-Klassen (≈ CDI-Producer).`,
      `<strong>Konstruktor-Injection</strong> ist Standard: Bei genau einem Konstruktor ist kein <code>@Autowired</code> nötig. Felder <code>final</code> → unveränderlich und testbar ohne Container.`,
      `<strong>Scopes:</strong> <code>singleton</code> (Default, ≈ <code>@ApplicationScoped</code>), <code>prototype</code> (≈ <code>@Dependent</code>), <code>request</code>, <code>session</code>. Mehrere Kandidaten: <code>@Qualifier</code>, <code>@Primary</code> oder <code>List&lt;Interface&gt;</code> injizieren.`,
      `<strong>Konfiguration:</strong> <code>application.yml</code>/<code>.properties</code>, überschreibbar per Env-Variable (<code>SPRING_DATASOURCE_URL</code>), Kommandozeile, Config-Server. Profile: <code>application-dev.yml</code> + <code>spring.profiles.active=dev</code>, <code>@Profile("dev")</code> an Beans.`,
      `<strong>Typsichere Properties:</strong> <code>@ConfigurationProperties("app.mail") record MailProps(String host, int port, Duration timeout) {}</code> + <code>@ConfigurationPropertiesScan</code>. Validierbar mit <code>@Validated</code>.`,
      `<strong>Events:</strong> <code>ApplicationEventPublisher.publishEvent(obj)</code> + <code>@EventListener</code> (≈ CDI <code>Event.fire</code>/<code>@Observes</code>), <code>@TransactionalEventListener</code> (≈ <code>@Observes(during = AFTER_SUCCESS)</code>).`,
      `<strong>Lifecycle:</strong> <code>@PostConstruct</code>/<code>@PreDestroy</code> (jakarta.annotation) funktionieren; Startlogik oft per <code>ApplicationRunner</code> oder <code>@EventListener(ApplicationReadyEvent.class)</code>.`,
      `<strong>Interceptoren:</strong> Spring AOP-Proxies statt CDI-Interceptoren. Für eigene Querschnittslogik <code>@Aspect</code>; meist reichen eingebaute Annotationen (<code>@Transactional</code>, <code>@Cacheable</code>, <code>@Async</code>, <code>@Retryable</code> (Framework 7), <code>@PreAuthorize</code>).`
    ],
    table: {
      head: ['CDI / Jakarta EE', 'Spring'],
      rows: [
        ['<code>@Inject</code>', 'Konstruktor-Injection (optional <code>@Autowired</code>; <code>@Inject</code> wird auch unterstützt)'],
        ['<code>@ApplicationScoped</code>', '<code>@Service</code>/<code>@Component</code> (Singleton)'],
        ['<code>@Dependent</code>', '<code>@Scope("prototype")</code>'],
        ['<code>@RequestScoped</code>/<code>@SessionScoped</code>', '<code>@RequestScope</code>/<code>@SessionScope</code>'],
        ['<code>@Produces</code>-Methode', '<code>@Bean</code>-Methode in <code>@Configuration</code>'],
        ['Qualifier-Annotation', '<code>@Qualifier("name")</code> / eigene Qualifier / <code>@Primary</code>'],
        ['<code>Instance&lt;T&gt;</code>', '<code>ObjectProvider&lt;T&gt;</code> / <code>List&lt;T&gt;</code>'],
        ['<code>@Alternative</code> + beans.xml', '<code>@Profile</code>, <code>@ConditionalOnProperty</code>'],
        ['<code>Event&lt;T&gt;.fire()</code> / <code>@Observes</code>', '<code>publishEvent()</code> / <code>@EventListener</code>'],
        ['<code>@Observes(during = AFTER_SUCCESS)</code>', '<code>@TransactionalEventListener</code>'],
        ['<code>@ConfigProperty</code> (MicroProfile)', '<code>@Value("\${…}")</code> / <code>@ConfigurationProperties</code>'],
        ['Interceptor + <code>@InterceptorBinding</code>', '<code>@Aspect</code> (Spring AOP)']
      ]
    },
    compare: [
      {
        title: 'Service mit Konfiguration und Event',
        left: { label: 'Jakarta EE + MicroProfile', lang: 'java', code: `@ApplicationScoped
public class MailService {

    @Inject @ConfigProperty(name = "app.mail.host")
    String host;

    @Inject @ConfigProperty(name = "app.mail.timeout",
                            defaultValue = "PT5S")
    Duration timeout;

    @Inject Event<MailSent> sent;

    public void send(Mail m) {
        // ...
        sent.fire(new MailSent(m.to()));
    }
}

void onSent(@Observes MailSent e) { ... }` },
        right: { label: 'Spring Boot', lang: 'java', code: `@ConfigurationProperties("app.mail")
public record MailProperties(
        String host,
        @DefaultValue("5s") Duration timeout) {}

@Service
public class MailService {

    private final MailProperties props;
    private final ApplicationEventPublisher events;

    MailService(MailProperties props, ApplicationEventPublisher events) {
        this.props = props;
        this.events = events;
    }

    public void send(Mail m) {
        // ... props.host(), props.timeout()
        events.publishEvent(new MailSent(m.to()));
    }
}

@Component
class MailAudit {
    @EventListener
    void onSent(MailSent e) { ... }
}` }
      }
    ],
    examples: [
      { title: 'application.yml mit Profilen', label: 'application.yml', lang: 'yaml', code: `spring:
  application:
    name: library
  datasource:
    url: jdbc:postgresql://localhost:5432/library
    username: app
    password: \${DB_PASSWORD}          # aus Umgebungsvariable
app:
  mail:
    host: smtp.example.com
    timeout: 10s
---
spring:
  config:
    activate:
      on-profile: dev
app:
  mail:
    host: localhost`, note: `Hauptklasse mit <code>@ConfigurationPropertiesScan</code> annotieren, damit Records wie <code>MailProperties</code> automatisch registriert werden.` }
    ],
    pitfalls: [
      `Singleton-Beans werden von allen Threads geteilt – keinen veränderlichen Zustand in Feldern halten (wie bei <code>@ApplicationScoped</code>).`,
      `Feld-Injection (<code>@Autowired private Foo foo;</code>) funktioniert, gilt aber als schlechter Stil – nicht testbar ohne Reflection.`,
      `Proxy-basierte Annotationen (<code>@Transactional</code>, <code>@Async</code>, <code>@Cacheable</code>) greifen nicht bei Selbstaufruf und nicht auf <code>private</code>-Methoden.`,
      `Zirkuläre Abhängigkeiten sind seit Boot 2.6 standardmäßig verboten – Design überdenken statt <code>allow-circular-references</code>.`
    ],
    quiz: [
      { q: 'Welcher Spring-Scope entspricht am ehesten <code>@ApplicationScoped</code>?', options: ['prototype', 'singleton (Default)', 'request'], answer: 1, explain: 'Spring-Beans sind standardmäßig Singletons pro ApplicationContext.' },
      { q: 'Was ist das Spring-Pendant zu einer CDI-<code>@Produces</code>-Methode?', options: ['<code>@Bean</code>-Methode in einer <code>@Configuration</code>-Klasse', '<code>@Component</code>', '<code>@Value</code>'], answer: 0, explain: '<code>@Bean</code>-Methoden erzeugen Beans programmatisch, z. B. für Fremdklassen.' },
      { q: 'Wie bindest du <code>app.mail.*</code> typsicher an eine Klasse?', options: ['<code>@Value</code> an jedem Feld', '<code>@ConfigurationProperties("app.mail")</code> auf einem Record', 'Gar nicht, nur per <code>Environment.getProperty</code>'], answer: 1, explain: 'Records mit <code>@ConfigurationProperties</code> sind der empfohlene Weg – inkl. Duration-/DataSize-Konvertierung und Validierung.' }
    ],
    links: [
      { label: 'Spring Framework: The IoC Container', url: 'https://docs.spring.io/spring-framework/reference/core/beans.html', lang: 'EN' },
      { label: 'Spring Boot: Externalized Configuration', url: 'https://docs.spring.io/spring-boot/reference/features/external-config.html', lang: 'EN' },
      { label: 'Spring Boot: Profiles', url: 'https://docs.spring.io/spring-boot/reference/features/profiles.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'Spring AOP & Proxies verstehen', url: 'https://docs.spring.io/spring-framework/reference/core/aop/proxying.html' },
      { label: 'Spring Framework 7: Resilience (@Retryable, @ConcurrencyLimit)', url: 'https://docs.spring.io/spring-framework/reference/core/resilience.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'spring-web',
    group: 'spring',
    title: 'REST mit Spring MVC – JAX-RS-Wissen übertragen',
    minutes: 20,
    tags: ['restcontroller', 'getmapping', 'requestbody', 'responseentity', 'problemdetail', 'validation', 'exception handler', 'restclient', 'http interface', 'api versioning', 'jackson', 'openapi'],
    tldr: `<code>@RestController</code> + <code>@GetMapping</code> ist Springs Antwort auf <code>@Path</code> + <code>@GET</code>. Fehler werden zentral per <code>@RestControllerAdvice</code> in <strong>RFC-9457 ProblemDetail</strong> übersetzt. Für ausgehende Calls gibt es <strong><code>RestClient</code></strong> und deklarative <strong>HTTP-Interfaces</strong> (Pendant zum MicroProfile Rest Client); Framework 7 bringt eingebaute <strong>API-Versionierung</strong>.`,
    points: [
      `<strong>Mapping:</strong> <code>@RequestMapping("/api/books")</code> auf Klasse, <code>@GetMapping("/{id}")</code>, <code>@PostMapping</code> … Parameter: <code>@PathVariable</code>, <code>@RequestParam</code>, <code>@RequestHeader</code>, <code>@RequestBody</code>.`,
      `<strong>Rückgabe:</strong> Objekt/Record (wird zu JSON via Jackson 3) oder <code>ResponseEntity&lt;T&gt;</code> für Status &amp; Header (≈ JAX-RS <code>Response</code>).`,
      `<strong>Validierung:</strong> <code>@Valid @RequestBody CreateBook cmd</code> mit Jakarta-Validation-Annotationen am Record (Starter <code>spring-boot-starter-validation</code>).`,
      `<strong>Fehlerbehandlung:</strong> <code>@RestControllerAdvice</code> + <code>@ExceptionHandler</code> (≈ JAX-RS <code>ExceptionMapper</code>). <code>spring.mvc.problemdetails.enabled=true</code> liefert Standard-Fehler als <code>application/problem+json</code>.`,
      `<strong>HTTP-Clients:</strong> <code>RestClient</code> (synchron, fluent – ersetzt <code>RestTemplate</code>, das in Boot 4.2 deprecated ist), <code>WebClient</code> (reaktiv), <strong>HTTP-Interfaces</strong> mit <code>@GetExchange</code> + <code>@ImportHttpServices</code> (Framework 7).`,
      `<strong>API-Versionierung</strong> (Framework 7): <code>@GetMapping(path = "/books", version = "2")</code>, Strategie (Header, Pfad, Query, Media-Type) per Konfiguration.`,
      `<strong>Virtual Threads:</strong> <code>spring.threads.virtual.enabled=true</code> – Tomcat bearbeitet Requests auf Virtual Threads. Blockierender MVC-Code skaliert damit ähnlich gut wie WebFlux.`,
      `<strong>OpenAPI:</strong> springdoc-openapi erzeugt <code>/v3/api-docs</code> + Swagger UI (≈ MicroProfile OpenAPI).`
    ],
    table: {
      head: ['JAX-RS / Jakarta REST', 'Spring MVC'],
      rows: [
        ['<code>@Path</code> (Klasse)', '<code>@RestController</code> + <code>@RequestMapping</code>'],
        ['<code>@GET @Path("{id}")</code>', '<code>@GetMapping("/{id}")</code>'],
        ['<code>@PathParam</code> / <code>@QueryParam</code>', '<code>@PathVariable</code> / <code>@RequestParam</code>'],
        ['Entity-Parameter (implizit Body)', '<code>@RequestBody</code> (explizit!)'],
        ['<code>@Produces</code>/<code>@Consumes</code>', '<code>produces</code>/<code>consumes</code> am Mapping (meist unnötig)'],
        ['<code>Response</code>', '<code>ResponseEntity&lt;T&gt;</code>'],
        ['<code>ExceptionMapper</code>', '<code>@RestControllerAdvice</code> + <code>@ExceptionHandler</code>'],
        ['<code>ContainerRequestFilter</code>', '<code>HandlerInterceptor</code> / Servlet-<code>Filter</code>'],
        ['MicroProfile Rest Client', 'HTTP-Interface (<code>@HttpExchange</code>) / <code>RestClient</code>'],
        ['JSON-B (Yasson)', 'Jackson 3 (<code>tools.jackson</code>)']
      ]
    },
    compare: [
      {
        title: 'Ressource / Controller',
        left: { label: 'Jakarta REST', lang: 'java', code: `@Path("/books")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@RequestScoped
public class BookResource {

    @Inject BookService service;

    @GET @Path("{isbn}")
    public BookView get(@PathParam("isbn") String isbn) {
        return service.find(isbn)
            .orElseThrow(NotFoundException::new);
    }

    @POST
    public Response create(@Valid CreateBook cmd,
                           @Context UriInfo uri) {
        var b = service.create(cmd);
        return Response.created(uri.getAbsolutePathBuilder()
            .path(b.isbn()).build()).entity(b).build();
    }
}` },
        right: { label: 'Spring MVC', lang: 'java', code: `@RestController
@RequestMapping("/api/books")
class BookController {

    private final BookService service;
    BookController(BookService service) { this.service = service; }

    @GetMapping("/{isbn}")
    BookView get(@PathVariable String isbn) {
        return service.find(isbn)
            .orElseThrow(() -> new BookNotFound(isbn));
    }

    @PostMapping
    ResponseEntity<BookView> create(@Valid @RequestBody CreateBook cmd,
                                    UriComponentsBuilder uri) {
        var b = service.create(cmd);
        return ResponseEntity
            .created(uri.path("/api/books/{isbn}").build(b.isbn()))
            .body(b);
    }
}

@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler
    ProblemDetail notFound(BookNotFound e) {
        var pd = ProblemDetail.forStatusAndDetail(
            HttpStatus.NOT_FOUND, e.getMessage());
        pd.setTitle("Buch nicht gefunden");
        return pd;
    }
}` }
      }
    ],
    examples: [
      { title: 'Ausgehende Calls: RestClient & HTTP-Interface', label: 'Spring Framework 7', lang: 'java', code: `// 1) Fluent RestClient
var price = restClient.get()
    .uri("https://pricing/api/prices/{sku}", sku)
    .retrieve()
    .body(Price.class);

// 2) Deklaratives HTTP-Interface (≈ MicroProfile Rest Client)
@HttpExchange("/api/prices")
public interface PricingClient {
    @GetExchange("/{sku}")
    Price get(@PathVariable String sku);
}

@Configuration
@ImportHttpServices(group = "pricing", types = PricingClient.class)
class HttpClientsConfig {}

# application.yml
spring.http.serviceclient.pricing.base-url: https://pricing.internal`, note: `Die Property für die Basis-URL von HTTP-Service-Gruppen hat sich in den 4.x-Versionen weiterentwickelt – im Zweifel in der Referenzdoku „HTTP Service Interface Clients“ nachsehen.` }
    ],
    pitfalls: [
      `<code>@RequestBody</code> vergessen → Spring versucht, das DTO aus Query-Parametern zu befüllen; Felder bleiben <code>null</code>.`,
      `Jackson 3 (Boot 4) hat das Package <code>tools.jackson</code> statt <code>com.fasterxml.jackson</code> (Annotationen in <code>com.fasterxml.jackson.annotation</code> bleiben). Eigene <code>ObjectMapper</code>-Konfiguration ggf. anpassen.`,
      `Entities direkt als JSON zurückgeben → Lazy-Loading-Fehler, Endlosrekursion bei bidirektionalen Beziehungen, ungewollte Datenpreisgabe. Records als DTOs verwenden.`
    ],
    quiz: [
      { q: 'Was entspricht einem JAX-RS-<code>ExceptionMapper</code>?', options: ['<code>@RestControllerAdvice</code> mit <code>@ExceptionHandler</code>', '<code>@ControllerAdvice</code> gibt es nicht mehr', 'Ein Servlet-Filter'], answer: 0, explain: 'Zentrale Fehlerbehandlung über Advice-Klassen, Rückgabe idealerweise als <code>ProblemDetail</code>.' },
      { q: 'Welcher HTTP-Client wird für neuen synchronen Code empfohlen?', options: ['<code>RestTemplate</code>', '<code>RestClient</code> bzw. HTTP-Interfaces', '<code>HttpURLConnection</code>'], answer: 1, explain: '<code>RestTemplate</code> ist im Wartungsmodus (Boot 4.2: deprecated). <code>RestClient</code> hat eine moderne fluent API.' },
      { q: 'Wie aktivierst du Virtual Threads für Spring MVC?', options: ['Gar nicht möglich', '<code>spring.threads.virtual.enabled=true</code>', 'Nur mit WebFlux'], answer: 1, explain: 'Seit Boot 3.2 – Tomcat, <code>@Async</code>, Scheduler usw. nutzen dann Virtual Threads.' }
    ],
    links: [
      { label: 'Spring Guide: Building a RESTful Web Service', url: 'https://spring.io/guides/gs/rest-service', lang: 'EN' },
      { label: 'Spring MVC: Annotated Controllers', url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller.html', lang: 'EN' },
      { label: 'REST Clients (RestClient, HTTP Interfaces)', url: 'https://docs.spring.io/spring-framework/reference/integration/rest-clients.html', lang: 'EN' },
      { label: 'springdoc-openapi', url: 'https://springdoc.org/', lang: 'EN' }
    ],
    deeper: [
      { label: 'API Versioning in Spring Framework 7', url: 'https://docs.spring.io/spring-framework/reference/web/webmvc-versioning.html' },
      { label: 'Error Responses / ProblemDetail', url: 'https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-ann-rest-exceptions.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'spring-data-jpa',
    group: 'spring',
    title: 'Spring Data JPA – mit deinem Hibernate-Wissen',
    minutes: 25,
    tags: ['spring data', 'jparepository', 'derived query', 'query', 'projection', 'entitygraph', 'specification', 'paging', 'pageable', 'scroll', 'keyset', 'save', 'persistable', 'naming strategy', 'flyway', 'ddl-auto'],
    tldr: `Spring Data JPA ist eine <strong>dünne Schicht über JPA/Hibernate</strong>: Repository-Interfaces werden zur Laufzeit implementiert und rufen intern den <code>EntityManager</code> auf. Alles, was du über Persistence Context, Dirty Checking, Fetching und N+1 weißt, gilt <strong>1:1 weiter</strong> – Spring Data versteckt es nur. Genau dieses Wissen unterscheidet dich von vielen Spring-Entwickler:innen.`,
    points: [
      `<strong>Repository:</strong> <code>interface BookRepository extends JpaRepository&lt;Book, Long&gt;</code> liefert <code>findById</code>, <code>findAll(Pageable)</code>, <code>save</code>, <code>deleteById</code> … ohne Implementierung.`,
      `<strong>Abfragen:</strong> abgeleitet aus Methodennamen (<code>findByTitleContainingIgnoreCase</code>), <code>@Query("select b from Book b …")</code> (JPQL/HQL) oder <code>nativeQuery = true</code>; dynamisch per <code>Specification</code>, Query-by-Example oder Querydsl.`,
      `<strong>Projektionen:</strong> Records als Rückgabetyp (<code>List&lt;BookSummary&gt; findByAuthorId(Long id)</code>) – Spring Data erzeugt <code>select new …</code> bzw. passende Abfragen. Ideal gegen Over-Fetching.`,
      `<strong>Fetching:</strong> <code>@EntityGraph(attributePaths = {"author", "tags"})</code> an Repository-Methoden oder <code>join fetch</code> in <code>@Query</code> – dein Werkzeug gegen N+1.`,
      `<strong>Paging:</strong> <code>Pageable</code>/<code>Page</code> (mit Count-Query), <code>Slice</code> (ohne Count), <strong>Scroll-API</strong> mit <code>ScrollPosition.keyset()</code> für performante Keyset-Pagination.`,
      `<strong><code>save()</code> verstehen:</strong> ruft <code>persist</code> auf, wenn die Entity „neu“ ist (ID <code>null</code> bzw. Version <code>null</code>), sonst <code>merge</code>. Für <strong>managed</strong> Entities in einer Transaktion ist <code>save()</code> überflüssig – Dirty Checking erledigt das Update.`,
      `<strong>Schema:</strong> <code>spring.jpa.hibernate.ddl-auto</code> (Default <code>none</code>, bei Embedded-DB <code>create-drop</code>). In echten Projekten <strong>Flyway</strong> oder <strong>Liquibase</strong> (Starter hinzufügen, Skripte in <code>db/migration</code>) + <code>ddl-auto=validate</code>.`,
      `<strong>Hibernate-Properties durchreichen:</strong> <code>spring.jpa.properties.hibernate.*</code> (z. B. <code>jdbc.batch_size</code>, <code>default_batch_fetch_size</code>). Native Hibernate-API: <code>entityManager.unwrap(Session.class)</code>.`
    ],
    compare: [
      {
        title: 'DAO mit EntityManager vs. Spring-Data-Repository',
        left: { label: 'Hibernate / JPA (klassisch)', lang: 'java', code: `@Stateless
public class BookDao {
    @PersistenceContext EntityManager em;

    public List<Book> byAuthor(String name) {
        return em.createQuery("""
            select b from Book b
            join fetch b.author a
            where a.name = :name
            order by b.title""", Book.class)
          .setParameter("name", name)
          .getResultList();
    }

    public List<BookSummary> summaries(int year) {
        return em.createQuery("""
            select new com.example.BookSummary(b.isbn, b.title)
            from Book b where b.year = :y""", BookSummary.class)
          .setParameter("y", year)
          .getResultList();
    }

    public Page<Book> page(int page, int size) { ... count + query ... }
}` },
        right: { label: 'Spring Data JPA', lang: 'java', code: `public interface BookRepository extends JpaRepository<Book, Long> {

    @EntityGraph(attributePaths = "author")
    List<Book> findByAuthorNameOrderByTitle(String name);

    List<BookSummary> findByYear(int year);       // Record-Projektion

    @Query("""
        select b from Book b
        where lower(b.title) like lower(concat('%', :q, '%'))
        """)
    Page<Book> search(String q, Pageable pageable);

    Optional<Book> findByIsbn(String isbn);

    @Modifying
    @Query("update Book b set b.price = b.price * :f where b.year < :y")
    int reprice(BigDecimal f, int y);
}

public record BookSummary(String isbn, String title) {}

// Nutzung
repo.search("java", PageRequest.of(0, 20, Sort.by("title")));` },
        note: `Parameternamen in <code>@Query</code> funktionieren ohne <code>@Param</code>, wenn mit <code>-parameters</code> kompiliert wird (bei Spring Boot Standard).`
      },
      {
        title: 'Update einer Entity – der klassische Spring-Data-Fehler',
        left: { label: 'Unnötig (aber verbreitet)', lang: 'java', code: `@Transactional
public void rename(Long id, String title) {
    Book b = repo.findById(id).orElseThrow();
    b.setTitle(title);
    repo.save(b);      // -> merge() auf managed Entity: unnötig
}` },
        right: { label: 'Mit Hibernate-Verständnis', lang: 'java', code: `@Transactional
public void rename(Long id, String title) {
    Book b = repo.findById(id).orElseThrow();
    b.setTitle(title);
    // kein save(): Dirty Checking erzeugt das UPDATE beim Commit
}` }
      }
    ],
    examples: [
      { title: 'Konfiguration für Hibernate-Kenner:innen', label: 'application.yml', lang: 'yaml', code: `spring:
  jpa:
    open-in-view: false              # unbedingt! (siehe nächste Session)
    hibernate:
      ddl-auto: validate             # Schema via Flyway
    properties:
      hibernate:
        jdbc.batch_size: 50
        order_inserts: true
        order_updates: true
        default_batch_fetch_size: 32
        generate_statistics: false
  flyway:
    enabled: true

logging:
  level:
    org.hibernate.SQL: debug                    # SQL-Ausgabe (besser als show-sql)
    org.hibernate.orm.jdbc.bind: trace          # Parameterwerte` }
    ],
    pitfalls: [
      `<strong>Naming-Strategy:</strong> Spring Boot setzt <code>CamelCaseToUnderscoresNamingStrategy</code> – <code>firstName</code> wird zu Spalte <code>first_name</code>, Entity <code>OrderItem</code> zu Tabelle <code>order_item</code>. Reines Hibernate nutzt den Namen unverändert. Bei bestehenden Schemas entscheidend!`,
      `<code>findAll()</code> ohne Paging und Entities mit <code>FetchType.EAGER</code> sind in Spring-Data-Projekten die häufigsten Performance-Killer – genau wie ohne Spring.`,
      `Assigned IDs (z. B. UUID im Konstruktor gesetzt) → <code>save()</code> hält die Entity für „nicht neu“ und macht <code>merge</code> = zusätzliches SELECT. Lösung: <code>Persistable&lt;ID&gt;</code> implementieren oder <code>@Version</code>-Feld nutzen.`,
      `Abgeleitete Methodennamen werden schnell unlesbar (<code>findByAAndBOrCIgnoreCaseOrderByD</code>) – dann <code>@Query</code> nehmen.`,
      `<code>deleteBy…</code>-Methoden laden erst alle Entities und löschen einzeln (Cascades/Callbacks). Für Massenlöschungen <code>@Modifying @Query("delete …")</code>.`
    ],
    quiz: [
      { q: 'Was macht <code>repo.save(entity)</code> bei einer Entity mit gesetzter ID?', options: ['Immer <code>persist</code>', '<code>merge</code> (sofern nicht als neu erkannt)', 'Ein natives INSERT'], answer: 1, explain: '<code>SimpleJpaRepository.save</code> prüft <code>isNew()</code>: neu → persist, sonst merge.' },
      { q: 'Wie heißt die Spalte zu Feld <code>firstName</code> standardmäßig in Spring Boot?', options: ['<code>firstName</code>', '<code>first_name</code>', '<code>FIRSTNAME</code>'], answer: 1, explain: 'Spring Boot konfiguriert <code>CamelCaseToUnderscoresNamingStrategy</code> als Physical Naming Strategy.' },
      { q: 'Wie vermeidest du N+1 bei <code>findByAuthorName</code> mit Zugriff auf <code>book.getAuthor()</code>?', options: ['<code>FetchType.EAGER</code> an der Beziehung', '<code>@EntityGraph(attributePaths = "author")</code> oder <code>join fetch</code>', 'Mehr Connections im Pool'], answer: 1, explain: 'Fetch-Plan pro Use Case statt globalem EAGER – wie in reinem Hibernate.' }
    ],
    links: [
      { label: 'Spring Data JPA Reference', url: 'https://docs.spring.io/spring-data/jpa/reference/', lang: 'EN' },
      { label: 'Spring Guide: Accessing Data with JPA', url: 'https://spring.io/guides/gs/accessing-data-jpa', lang: 'EN' },
      { label: 'Spring Boot: SQL Databases & JPA', url: 'https://docs.spring.io/spring-boot/reference/data/sql.html', lang: 'EN' },
      { label: 'Flyway mit Spring Boot', url: 'https://docs.spring.io/spring-boot/how-to/data-initialization.html#howto.data-initialization.migration-tool.flyway', lang: 'EN' }
    ],
    deeper: [
      { label: 'Spring Data JPA: Projections', url: 'https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html' },
      { label: 'Spring Data: Scrolling (Keyset)', url: 'https://docs.spring.io/spring-data/jpa/reference/repositories/query-methods-details.html#repositories.scrolling' },
      { label: 'Vlad Mihalcea: Spring Data JPA Best Practices', url: 'https://vladmihalcea.com/spring-data-jpa-best-practices/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'spring-tx',
    group: 'spring',
    title: 'Transaktionen, Persistence Context & Open Session in View',
    minutes: 20,
    tags: ['transactional', 'propagation', 'rollback', 'readonly', 'persistence context', 'osiv', 'open-in-view', 'lazyinitializationexception', 'proxy', 'self invocation', 'entitymanager', 'session', 'jta'],
    tldr: `<code>@Transactional</code> in Spring funktioniert wie im EJB/CDI-Container: Proxy um die Bean, Transaktion bindet einen <strong>Persistence Context</strong> an den Thread. Zwei Spring-Besonderheiten musst du kennen: <strong>Open Session in View ist standardmäßig an</strong> (versteckt N+1 und Lazy-Probleme), und <strong>Checked Exceptions lösen standardmäßig keinen Rollback aus</strong>.`,
    points: [
      `<strong>Annotation:</strong> <code>org.springframework.transaction.annotation.Transactional</code> (Spring unterstützt auch <code>jakarta.transaction.Transactional</code>). Typisch auf Service-Ebene; Repositories sind von sich aus transaktional (readOnly für Lesemethoden).`,
      `<strong>Propagation</strong> wie bei EJB: <code>REQUIRED</code> (Default), <code>REQUIRES_NEW</code>, <code>MANDATORY</code>, <code>SUPPORTS</code>, <code>NOT_SUPPORTED</code>, <code>NEVER</code>, plus <code>NESTED</code> (Savepoints, nur JDBC/JPA-Dialekt).`,
      `<strong>Rollback:</strong> nur bei <code>RuntimeException</code>/<code>Error</code>. Für Checked Exceptions <code>@Transactional(rollbackFor = Exception.class)</code> – oder seit Framework 6.2 global per <code>@EnableTransactionManagement(rollbackOn = RollbackOn.ALL_EXCEPTIONS)</code>.`,
      `<strong><code>readOnly = true</code>:</strong> Spring setzt Hibernate-Session auf <code>FlushMode.MANUAL</code> und read-only → kein Dirty Checking, weniger Speicher. Ideal für Abfrage-Services.`,
      `<strong>Persistence Context:</strong> <code>@PersistenceContext EntityManager em</code> (oder Konstruktor-Injection) liefert einen threadsicheren <em>Shared-Proxy</em>, der an die aktuelle Transaktion gebunden ist – wie ein container-managed EM in Java EE.`,
      `<strong>Open Session in View (OSIV):</strong> <code>spring.jpa.open-in-view=true</code> (Default, mit Warnung im Log) hält den EntityManager bis zum Ende des HTTP-Requests offen → Lazy Loading im Controller/Jackson „funktioniert“, erzeugt aber unbemerkt Queries außerhalb von Transaktionen und hält Connections länger. <strong>Abschalten</strong> und Daten im Service gezielt laden.`,
      `<strong>Transaktionsmanager:</strong> Standard ist <code>JpaTransactionManager</code> (lokale Transaktion, eine DataSource). Verteilte XA-Transaktionen sind möglich (z. B. Atomikos/Narayana), werden aber meist durch Outbox-Pattern/Messaging ersetzt.`,
      `<strong>Programmatisch:</strong> <code>TransactionTemplate.execute(status -&gt; …)</code> – ähnlich zu <code>emf.runInTransaction</code> aus Persistence 3.2.`
    ],
    compare: [
      {
        title: 'Transaktionsattribute: EJB vs. Spring',
        left: { label: 'EJB', lang: 'java', code: `@Stateless
public class TransferService {

    @TransactionAttribute(TransactionAttributeType.REQUIRED)
    public void transfer(long from, long to, BigDecimal amount)
            throws InsufficientFundsException {   // @ApplicationException(rollback=true)
        ...
    }

    @TransactionAttribute(TransactionAttributeType.REQUIRES_NEW)
    public void audit(String msg) { ... }
}` },
        right: { label: 'Spring', lang: 'java', code: `@Service
public class TransferService {

    private final AuditService audit;   // eigene Bean -> Proxy greift!

    @Transactional(rollbackFor = InsufficientFundsException.class)
    public void transfer(long from, long to, BigDecimal amount)
            throws InsufficientFundsException {
        ...
        audit.log("transfer " + amount);   // REQUIRES_NEW in AuditService
    }
}

@Service
class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void log(String msg) { ... }
}

@Service
@Transactional(readOnly = true)          // Default für Leseoperationen
class ReportService { ... }` },
        note: `Hätte <code>TransferService</code> <code>this.log(…)</code> aufgerufen, wäre <code>REQUIRES_NEW</code> wirkungslos – derselbe Self-Invocation-Effekt wie bei EJB/CDI.`
      },
      {
        title: 'LazyInitializationException sauber lösen (OSIV aus)',
        left: { label: 'Versteckt durch OSIV', lang: 'java', code: `@GetMapping("/{id}")
BookView get(@PathVariable Long id) {
    Book b = repo.findById(id).orElseThrow();
    // Lazy-Load im Controller, außerhalb jeder Transaktion
    // -> funktioniert nur dank OSIV, N+1-anfällig
    return new BookView(b.getTitle(), b.getAuthor().getName(),
        b.getReviews().size());
}` },
        right: { label: 'Explizit laden', lang: 'java', code: `// application.yml: spring.jpa.open-in-view: false

@Service
@Transactional(readOnly = true)
class BookQueries {
    BookView view(Long id) {
        return repo.findView(id).orElseThrow(...);
    }
}

interface BookRepository extends JpaRepository<Book, Long> {
    @Query("""
        select new com.example.BookView(b.title, a.name, size(b.reviews))
        from Book b join b.author a where b.id = :id""")
    Optional<BookView> findView(Long id);
}` }
      }
    ],
    pitfalls: [
      `<code>@Transactional</code> auf <code>private</code>-Methoden oder bei Selbstaufruf wirkt nicht (Proxy). Spring meldet das <strong>nicht</strong>.`,
      `Checked Exception geworfen, aber Daten trotzdem committed → <code>rollbackFor</code> vergessen. (Gleiches Verhalten wie EJB ohne <code>@ApplicationException(rollback=true)</code>.)`,
      `Lange Transaktionen um externe HTTP-Calls herum halten DB-Connections fest – Calls außerhalb der Transaktion ausführen.`,
      `Die Log-Warnung <em>„spring.jpa.open-in-view is enabled by default“</em> ernst nehmen.`
    ],
    quiz: [
      { q: 'Was ist der Default von <code>spring.jpa.open-in-view</code>?', options: ['<code>false</code>', '<code>true</code> (mit Warnung)', 'Es gibt die Option nicht'], answer: 1, explain: 'OSIV ist an, Spring Boot warnt aber beim Start. Für saubere Architektur abschalten.' },
      { q: 'Wird bei <code>@Transactional</code> und einer geworfenen <code>IOException</code> standardmäßig zurückgerollt?', options: ['Ja', 'Nein – nur bei RuntimeException/Error', 'Nur bei readOnly'], answer: 1, explain: 'Checked Exceptions committen per Default; <code>rollbackFor</code> oder globale <code>rollbackOn</code>-Einstellung nutzen.' },
      { q: 'Was bewirkt <code>@Transactional(readOnly = true)</code> mit Hibernate?', options: ['Nur Dokumentation', 'Session read-only und FlushMode MANUAL – kein Dirty Checking', 'Die DB-Verbindung wird gesperrt'], answer: 1, explain: 'Spart Snapshot-Speicher und Flush-Arbeit; der JDBC-Treiber kann zusätzlich auf Replikas routen.' }
    ],
    links: [
      { label: 'Spring: Declarative Transaction Management', url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative.html', lang: 'EN' },
      { label: 'Spring: Transaction Propagation', url: 'https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html', lang: 'EN' },
      { label: 'Vlad Mihalcea: The Open Session In View Anti-Pattern', url: 'https://vladmihalcea.com/the-open-session-in-view-anti-pattern/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Spring ORM: JPA-Integration im Detail', url: 'https://docs.spring.io/spring-framework/reference/data-access/orm/jpa.html' },
      { label: 'Transactional Outbox mit Spring Modulith', url: 'https://docs.spring.io/spring-modulith/reference/events.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'spring-test-ops',
    group: 'spring',
    title: 'Testen, Security & Produktion (Actuator, Observability, Container)',
    minutes: 25,
    tags: ['test', 'springboottest', 'datajpatest', 'webmvctest', 'mockitobean', 'testcontainers', 'serviceconnection', 'docker compose', 'actuator', 'micrometer', 'observability', 'security', 'oauth2', 'native', 'graalvm', 'cds', 'buildpacks'],
    tldr: `Spring Boot bringt eine starke Test-Infrastruktur mit: <strong>Test-Slices</strong> (<code>@DataJpaTest</code>, <code>@WebMvcTest</code>) für schnelle, fokussierte Tests und <strong>Testcontainers mit <code>@ServiceConnection</code></strong> für echte Datenbanken ohne Konfiguration. In Produktion liefern <strong>Actuator</strong> und Micrometer Health, Metriken und Tracing; Spring Security schützt die App mit wenigen Zeilen.`,
    points: [
      `<strong><code>@SpringBootTest</code>:</strong> ganzer ApplicationContext (≈ Arquillian-Deployment, aber schneller und mit Context-Caching zwischen Tests).`,
      `<strong>Slices:</strong> <code>@DataJpaTest</code> (nur JPA-Schicht, Rollback nach jedem Test – Achtung: verdeckt fehlendes Flush!), <code>@WebMvcTest(BookController.class)</code> (nur MVC, Services mocken), <code>@JsonTest</code>, <code>@RestClientTest</code>.`,
      `<strong>Mocks:</strong> <code>@MockitoBean</code>/<code>@MockitoSpyBean</code> (Framework 6.2+). Das alte <code>@MockBean</code> wurde in Boot 4 entfernt.`,
      `<strong>Testcontainers:</strong> <code>@Container @ServiceConnection static PostgreSQLContainer&lt;?&gt; db</code> – Spring Boot setzt URL/User/Passwort automatisch. Gleiches für Kafka, Redis, RabbitMQ …`,
      `<strong>Dev-Services lokal:</strong> <code>spring-boot-docker-compose</code> startet beim <code>spring-boot:run</code> die Services aus <code>compose.yaml</code> und verbindet sie automatisch.`,
      `<strong>Actuator:</strong> <code>/actuator/health</code> (inkl. Liveness/Readiness für Kubernetes), <code>/metrics</code>, <code>/info</code>, <code>/env</code>, <code>/loggers</code> (Log-Level zur Laufzeit ändern). Endpunkte gezielt freigeben und absichern.`,
      `<strong>Observability:</strong> Micrometer Observation → Metriken (Prometheus) und Traces (OpenTelemetry) mit einem API; Hibernate-/JDBC-Metriken und HTTP-Timings out of the box.`,
      `<strong>Security:</strong> <code>spring-boot-starter-security</code> sichert sofort alles ab. Konfiguration über eine <code>SecurityFilterChain</code>-Bean (Lambda-DSL); OAuth2/OIDC-Login und JWT-Resource-Server per Starter und wenigen Properties.`,
      `<strong>Start &amp; Images:</strong> <code>mvn spring-boot:build-image</code>, AOT-Cache/CDS für schnellen Start, GraalVM Native Image via <code>native</code>-Profil (Startzeit ms, wenig RAM; längerer Build, Reflection-Hinweise nötig).`
    ],
    compare: [
      {
        title: 'Repository-Test mit echter Datenbank',
        left: { label: 'Jakarta EE (Arquillian)', lang: 'java', code: `@ExtendWith(ArquillianExtension.class)
class BookRepositoryIT {

    @Deployment
    static WebArchive deployment() {
        return ShrinkWrap.create(WebArchive.class)
            .addPackages(true, "com.example")
            .addAsResource("test-persistence.xml",
                           "META-INF/persistence.xml");
    }

    @Inject BookDao dao;

    @Test
    void findsByAuthor() { ... }
}
// + Server-Konfiguration, DataSource im Test-Server` },
        right: { label: 'Spring Boot', lang: 'java', code: `@DataJpaTest
@AutoConfigureTestDatabase(replace = Replace.NONE)
@Testcontainers
class BookRepositoryTest {

    @Container
    @ServiceConnection                       // setzt spring.datasource.*
    static PostgreSQLContainer<?> db =
        new PostgreSQLContainer<>("postgres:17");

    @Autowired BookRepository repo;
    @Autowired TestEntityManager em;

    @Test
    void findsByAuthor() {
        var author = em.persist(new Author("Bloch"));
        em.persist(new Book("Effective Java", author));
        em.flush(); em.clear();              // wirklich gegen DB lesen!

        assertThat(repo.findByAuthorNameOrderByTitle("Bloch"))
            .extracting(Book::getTitle)
            .containsExactly("Effective Java");
    }
}` }
      }
    ],
    examples: [
      { title: 'Security & Actuator – minimale Produktionskonfiguration', label: 'Java + YAML', lang: 'java', code: `@Configuration
@EnableMethodSecurity
class SecurityConfig {
    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
            .build();
    }
}

/* application.yml
spring:
  threads.virtual.enabled: true
  security.oauth2.resourceserver.jwt.issuer-uri: https://keycloak/realms/demo
management:
  endpoints.web.exposure.include: health,info,prometheus
  endpoint.health.probes.enabled: true
*/` }
    ],
    pitfalls: [
      `<code>@DataJpaTest</code> rollt nach jedem Test zurück und flusht evtl. nie → Constraint-Verletzungen bleiben unentdeckt. <code>em.flush()</code> im Test aufrufen.`,
      `Viele unterschiedliche <code>@MockitoBean</code>-Kombinationen verhindern Context-Caching → langsame Test-Suite.`,
      `H2 als „Test-DB“ verhält sich anders als PostgreSQL/Oracle (Dialekt, Sequenzen, JSON). Mit Testcontainers gegen die echte DB testen.`,
      `<code>management.endpoints.web.exposure.include=*</code> in Produktion legt u. a. <code>/env</code> und <code>/heapdump</code> offen.`
    ],
    quiz: [
      { q: 'Was macht <code>@ServiceConnection</code> an einem Testcontainer?', options: ['Startet den Container doppelt', 'Spring Boot leitet Verbindungsdaten (URL, User, Passwort) automatisch aus dem Container ab', 'Nichts, nur Dokumentation'], answer: 1, explain: 'Seit Boot 3.1 – keine <code>@DynamicPropertySource</code>-Boilerplate mehr nötig.' },
      { q: 'Welche Annotation ersetzt <code>@MockBean</code> in Spring Boot 4?', options: ['<code>@Mock</code>', '<code>@MockitoBean</code>', '<code>@TestBean</code> ausschließlich'], answer: 1, explain: '<code>@MockitoBean</code> kommt aus dem Spring Framework (6.2+); <code>@MockBean</code> ist in Boot 4 entfernt.' },
      { q: 'Welcher Actuator-Endpunkt dient als Kubernetes-Readiness-Probe?', options: ['<code>/actuator/health/readiness</code>', '<code>/actuator/env</code>', '<code>/actuator/beans</code>'], answer: 0, explain: 'Mit <code>management.endpoint.health.probes.enabled</code> gibt es <code>/liveness</code> und <code>/readiness</code>.' }
    ],
    links: [
      { label: 'Spring Boot: Testing', url: 'https://docs.spring.io/spring-boot/reference/testing/index.html', lang: 'EN' },
      { label: 'Spring Boot: Testcontainers', url: 'https://docs.spring.io/spring-boot/reference/testing/testcontainers.html', lang: 'EN' },
      { label: 'Spring Boot: Actuator', url: 'https://docs.spring.io/spring-boot/reference/actuator/index.html', lang: 'EN' },
      { label: 'Spring Security Reference', url: 'https://docs.spring.io/spring-security/reference/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Spring Boot: Docker Compose Support', url: 'https://docs.spring.io/spring-boot/reference/features/dev-services.html' },
      { label: 'Spring Boot: GraalVM Native Images', url: 'https://docs.spring.io/spring-boot/reference/packaging/native-image/index.html' },
      { label: 'Spring Modulith (modulare Monolithen)', url: 'https://spring.io/projects/spring-modulith' }
    ]
  }
);
