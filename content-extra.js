/* Teil 4: Praxis, Spickzettel und Ressourcen */
window.COURSE.sessions.push(
  {
    id: 'praxis-spring',
    group: 'praxis',
    title: 'Projekt: Bibliotheks-API mit Spring Boot 4 & Java 25',
    minutes: 240,
    tags: ['projekt', 'praxis', 'spring boot', 'flyway', 'testcontainers', 'records', 'sealed', 'virtual threads'],
    tldr: `Du baust eine kleine REST-API „Bibliothek“ (Bücher, Autor:innen, Ausleihen) und setzt dabei die Features aus allen Teilen ein: Records &amp; sealed Types, Spring Boot 4, Spring Data JPA auf Hibernate 7, Flyway, Testcontainers, Virtual Threads und Actuator. Hake die Schritte einzeln ab – sind alle erledigt, gilt das Projekt als abgeschlossen.`,
    points: [
      `<strong>Domäne:</strong> <code>Author</code> 1:n <code>Book</code>, <code>Loan</code> (Ausleihe) mit Status. Ausleih-Ergebnis als sealed Interface (<code>LoanResult.Ok</code>, <code>AlreadyLent</code>, <code>LimitReached</code>).`,
      `<strong>Ziel-Endpunkte:</strong> <code>GET /api/books?q=&amp;page=</code>, <code>GET /api/books/{id}</code>, <code>POST /api/books</code>, <code>POST /api/books/{id}/loans</code>, <code>GET /api/authors/{id}/books</code>.`,
      `<strong>Bonus:</strong> Dieselbe Domäne als Jakarta-EE-11-App (Open Liberty oder WildFly) mit Jakarta Data – dann siehst du beide Welten im direkten Vergleich.`
    ],
    steps: [
      { text: 'JDK 25 installieren (<code>sdk install java 25-tem</code>), in jshell Records, <code>switch</code>-Patterns und <code>List.of</code> ausprobieren.', ref: 'se-releases' },
      { text: 'Projekt auf <a href="https://start.spring.io" target="_blank" rel="noopener">start.spring.io</a> erzeugen: Spring Boot 4.2, Java 25, Maven; Dependencies: Spring Web, Spring Data JPA, Validation, PostgreSQL Driver, Flyway, Docker Compose Support, Testcontainers, Actuator.', ref: 'spring-mental-model' },
      { text: '<code>compose.yaml</code> mit PostgreSQL anlegen und die App mit <code>./mvnw spring-boot:run</code> starten (Docker Compose Support startet die DB automatisch).', ref: 'spring-test-ops' },
      { text: '<code>application.yml</code>: <code>open-in-view: false</code>, <code>ddl-auto: validate</code>, SQL-Logging, <code>spring.threads.virtual.enabled: true</code>, eigene <code>@ConfigurationProperties</code> (z. B. <code>library.max-loans-per-user</code>) als Record.', ref: 'spring-di-config' },
      { text: 'Flyway-Skript <code>V1__init.sql</code> (Tabellen <code>author</code>, <code>book</code>, <code>loan</code> + Sequenzen mit <code>INCREMENT BY 50</code>) schreiben – Naming-Strategy beachten (<code>snake_case</code>).', ref: 'spring-data-jpa' },
      { text: 'Entities <code>Author</code>, <code>Book</code> (<code>@ManyToOne(fetch = LAZY)</code>), <code>Loan</code> mit <code>@Version</code>; ein <code>@Embeddable</code>-Record (z. B. <code>Isbn</code> oder <code>Address</code>); eine JSON-Spalte mit <code>@JdbcTypeCode(SqlTypes.JSON)</code> für Tags.', ref: 'ee-hibernate' },
      { text: 'Repositories mit abgeleiteten Queries, einer <code>@Query</code> mit <code>join fetch</code>/<code>@EntityGraph</code>, einer Record-Projektion und Paging.', ref: 'spring-data-jpa' },
      { text: 'Services mit <code>@Transactional</code> (Lese-Services <code>readOnly = true</code>). Ausleihe liefert ein sealed <code>LoanResult</code>; der Controller wertet es per <code>switch</code>-Pattern aus.', ref: 'se-patterns' },
      { text: 'REST-Controller mit Record-DTOs, <code>@Valid</code>, <code>ResponseEntity.created(…)</code> und <code>@RestControllerAdvice</code> → <code>ProblemDetail</code>.', ref: 'spring-web' },
      { text: '<code>@DataJpaTest</code> + Testcontainers (<code>@ServiceConnection</code>) für das Repository; mit <code>flush()</code>/<code>clear()</code> und Hibernate-Statistiken prüfen, dass kein N+1 entsteht.', ref: 'spring-test-ops' },
      { text: '<code>@WebMvcTest</code> für den Controller mit <code>@MockitoBean</code> und einem Fehlerfall (404 als ProblemDetail).', ref: 'spring-test-ops' },
      { text: 'Lasttest light: 1.000 parallele Requests mit <code>HttpClient</code> + <code>newVirtualThreadPerTaskExecutor()</code> gegen die API; Ergebnisse mit und ohne Virtual Threads vergleichen.', ref: 'se-concurrency' },
      { text: 'Actuator: Health-Probes und Prometheus-Endpunkt freigeben; Container-Image mit <code>./mvnw spring-boot:build-image</code> bauen und starten.', ref: 'spring-test-ops' },
      { text: 'Bonus: Gleiche Domäne mit Jakarta EE 11 (start.jakarta.ee, Open Liberty) + Jakarta-Data-Repository und CDI-Services umsetzen und vergleichen.', ref: 'ee-persistence' }
    ],
    examples: [
      { title: 'Startpunkt für die Domäne', label: 'Java 25', lang: 'java', code: `public sealed interface LoanResult {
    record Ok(Loan loan) implements LoanResult {}
    record AlreadyLent(LocalDate availableFrom) implements LoanResult {}
    record LimitReached(int max) implements LoanResult {}
}

@PostMapping("/{id}/loans")
ResponseEntity<?> lend(@PathVariable Long id, @AuthenticationPrincipal Jwt user) {
    return switch (loans.lend(id, user.getSubject())) {
        case LoanResult.Ok(var loan) ->
            ResponseEntity.status(HttpStatus.CREATED).body(LoanView.of(loan));
        case LoanResult.AlreadyLent(var from) ->
            ResponseEntity.status(HttpStatus.CONFLICT)
                .body(ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
                      "Verliehen bis " + from));
        case LoanResult.LimitReached(var max) ->
            ResponseEntity.unprocessableEntity()
                .body(ProblemDetail.forStatusAndDetail(
                      HttpStatus.UNPROCESSABLE_ENTITY, "Maximal " + max + " Ausleihen"));
    };
}` },
      { label: 'compose.yaml', lang: 'yaml', code: `services:
  postgres:
    image: postgres:17
    environment:
      POSTGRES_DB: library
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
    ports:
      - "5432"` }
    ],
    pitfalls: [
      `Nicht alles auf einmal: Erst ein Endpunkt Ende-zu-Ende (Flyway → Entity → Repository → Service → Controller → Test), dann erweitern.`,
      `Ohne Security-Starter funktioniert <code>@AuthenticationPrincipal Jwt</code> nicht – für den Anfang einfach eine User-ID als Header/Parameter verwenden.`
    ],
    links: [
      { label: 'Spring Guide: Accessing JPA Data with REST', url: 'https://spring.io/guides/gs/accessing-data-rest', lang: 'EN' },
      { label: 'Spring PetClinic (Referenz-App)', url: 'https://github.com/spring-projects/spring-petclinic', lang: 'EN' },
      { label: 'Jakarta EE Examples', url: 'https://github.com/jakartaee/examples', lang: 'EN' }
    ]
  }
);

window.COURSE.cheatsheet = [
  {
    title: 'Java 8 → modernes Java',
    head: ['Java 8', 'Java 21/25+', 'seit'],
    rows: [
      ['<code>Map&lt;String, List&lt;X&gt;&gt; m = new HashMap&lt;&gt;()</code>', '<code>var m = new HashMap&lt;String, List&lt;X&gt;&gt;()</code>', '10'],
      ['<code>"a" + "\\n" + "b"</code> (mehrzeilig)', 'Text Block <code>"""</code>', '15'],
      ['<code>switch</code> mit <code>break</code>', '<code>switch</code>-Expression mit <code>-&gt;</code> und <code>yield</code>', '14'],
      ['POJO + equals/hashCode/toString (Lombok <code>@Value</code>)', '<code>record</code>', '16'],
      ['<code>if (o instanceof X) { X x = (X) o; … }</code>', '<code>if (o instanceof X x)</code>', '16'],
      ['Visitor-Pattern / instanceof-Kaskade', '<code>sealed</code> + <code>switch</code> mit Type-/Record-Patterns', '17/21'],
      ['<code>catch (Exception ignored)</code>', '<code>catch (Exception _)</code>', '22'],
      ['<code>Collections.unmodifiableList(Arrays.asList(…))</code>', '<code>List.of(…)</code>', '9'],
      ['<code>.collect(Collectors.toList())</code>', '<code>.toList()</code> (unveränderlich)', '16'],
      ['<code>list.get(list.size() - 1)</code>', '<code>list.getLast()</code>', '21'],
      ['eigener Fenster-/Batch-Code', '<code>stream.gather(Gatherers.windowFixed(n))</code>', '24'],
      ['<code>!opt.isPresent()</code>', '<code>opt.isEmpty()</code>', '11'],
      ['<code>str.trim().isEmpty()</code>', '<code>str.isBlank()</code>', '11'],
      ['<code>new String(Files.readAllBytes(p), UTF_8)</code>', '<code>Files.readString(p)</code>', '11'],
      ['<code>HttpURLConnection</code> / Apache HttpClient', '<code>java.net.http.HttpClient</code>', '11'],
      ['<code>Executors.newFixedThreadPool(200)</code> für I/O', '<code>Executors.newVirtualThreadPerTaskExecutor()</code>', '21'],
      ['<code>ThreadLocal</code> für Kontext', '<code>ScopedValue</code>', '25'],
      ['<code>CompletableFuture</code>-Ketten für Fan-out', 'Virtual Threads (+ Structured Concurrency, Preview)', '21+'],
      ['<code>public static void main(String[] args)</code>', '<code>void main()</code> + <code>IO.println</code>', '25'],
      ['<code>javac</code> + <code>java</code>', '<code>java Datei.java</code>', '11/22'],
      ['JAXB/JAX-WS im JDK', 'als <code>jakarta.*</code>-Bibliothek einbinden', '11'],
      ['<code>-source 8 -target 8</code>', '<code>--release 25</code>', '9']
    ]
  },
  {
    title: 'Java EE 8 → Jakarta EE 11',
    head: ['Java EE 8', 'Jakarta EE 11'],
    rows: [
      ['<code>javax.persistence.*</code>, <code>javax.ws.rs.*</code>, …', '<code>jakarta.persistence.*</code>, <code>jakarta.ws.rs.*</code>, … (nicht <code>javax.sql</code>!)'],
      ['<code>javax:javaee-api:8.0</code>', '<code>jakarta.platform:jakarta.jakartaee-api:11.0.0</code>'],
      ['<code>@Stateless</code>', '<code>@ApplicationScoped</code> + <code>@Transactional</code>'],
      ['<code>@EJB</code>', '<code>@Inject</code>'],
      ['<code>@javax.ejb.Asynchronous</code>', '<code>@jakarta.enterprise.concurrent.Asynchronous</code>'],
      ['<code>@Schedule</code> (EJB Timer)', '<code>@Asynchronous(runAt = @Schedule(cron = …))</code>'],
      ['<code>@Startup @Singleton</code>', '<code>@Observes Startup</code>'],
      ['leere <code>beans.xml</code> = alle Klassen', 'leere <code>beans.xml</code> = nur annotierte Beans (<code>annotated</code>)'],
      ['JSF <code>@ManagedBean</code>', '<code>@Named</code> + CDI-Scope'],
      ['DAO mit <code>EntityManager</code>', 'Jakarta-Data-<code>@Repository</code> (stateless) oder weiter EntityManager'],
      ['<code>persistence.xml</code> (Java SE)', '<code>PersistenceConfiguration</code> (programmatisch)'],
      ['manuelles <code>tx.begin()/commit()</code> (SE)', '<code>emf.runInTransaction(em -&gt; …)</code>'],
      ['<code>getSingleResult()</code> + catch <code>NoResultException</code>', '<code>getSingleResultOrNull()</code>'],
      ['<code>java.util.Date</code> + <code>@Temporal</code>', '<code>java.time.*</code> (Instant, LocalDate …)'],
      ['DTO-Klassen mit Gettern/Settern', 'Records (JSON-B 3, Validation 3.1, Persistence 3.2)'],
      ['<code>login-config</code> + Server-Realm', '<code>@OpenIdAuthenticationMechanismDefinition</code> etc.'],
      ['ManagedExecutorService (Plattform-Threads)', '<code>@ManagedExecutorDefinition(virtual = true)</code>']
    ]
  },
  {
    title: 'Hibernate 5 → Hibernate 7',
    head: ['Hibernate 5', 'Hibernate 6/7'],
    rows: [
      ['<code>session.save()/update()/saveOrUpdate()/delete()</code>', '<code>persist()/merge()/remove()</code>'],
      ['<code>session.load()</code>', '<code>session.getReference()</code>'],
      ['<code>session.createCriteria()</code> + <code>Restrictions</code>', 'JPA Criteria / HQL / <code>Restriction</code>-API (7)'],
      ['<code>@TypeDef</code> + <code>@Type(type = "json")</code>', '<code>@JdbcTypeCode(SqlTypes.JSON)</code>'],
      ['<code>hibernate_sequence</code> (global)', '<code>&lt;entity&gt;_SEQ</code>, allocationSize 50'],
      ['<code>ResultTransformer</code>', 'Record-Projektion / <code>TupleTransformer</code>'],
      ['hbm.xml', 'Annotationen / <code>orm.xml</code>'],
      ['jpamodelgen', 'Hibernate Processor (+ <code>@HQL</code>, <code>@Find</code>, Jakarta Data)'],
      ['<code>BigInteger</code>/<code>Timestamp</code> aus nativen Queries', '<code>Long</code>/<code>LocalDateTime</code>'],
      ['LGPL', 'Apache License 2.0 (ab 7)']
    ]
  },
  {
    title: 'Jakarta EE / CDI → Spring Boot',
    head: ['Jakarta EE', 'Spring Boot'],
    rows: [
      ['<code>@ApplicationScoped</code>', '<code>@Service</code> / <code>@Component</code>'],
      ['<code>@Inject</code>', 'Konstruktor-Injection'],
      ['<code>@Produces</code>', '<code>@Bean</code> in <code>@Configuration</code>'],
      ['<code>@Alternative</code>', '<code>@Profile</code> / <code>@ConditionalOnProperty</code>'],
      ['<code>Event.fire</code> / <code>@Observes</code>', '<code>publishEvent</code> / <code>@EventListener</code>'],
      ['<code>@ConfigProperty</code>', '<code>@ConfigurationProperties</code>-Record / <code>@Value</code>'],
      ['<code>@Path</code> + <code>@GET</code>', '<code>@RestController</code> + <code>@GetMapping</code>'],
      ['<code>@PathParam</code> / <code>@QueryParam</code>', '<code>@PathVariable</code> / <code>@RequestParam</code>'],
      ['<code>Response</code>', '<code>ResponseEntity</code>'],
      ['<code>ExceptionMapper</code>', '<code>@RestControllerAdvice</code> → <code>ProblemDetail</code>'],
      ['MicroProfile Rest Client', 'HTTP-Interface (<code>@GetExchange</code>) / <code>RestClient</code>'],
      ['MicroProfile Fault Tolerance', '<code>@Retryable</code>/<code>@ConcurrencyLimit</code> (Framework 7) / Resilience4j'],
      ['MicroProfile Health/Metrics', 'Actuator + Micrometer'],
      ['<code>@jakarta.transaction.Transactional</code>', '<code>@org.springframework…Transactional</code>'],
      ['<code>@TransactionAttribute(REQUIRES_NEW)</code>', '<code>@Transactional(propagation = REQUIRES_NEW)</code>'],
      ['<code>@ApplicationException(rollback = true)</code>', '<code>@Transactional(rollbackFor = …)</code>'],
      ['<code>@RolesAllowed</code>', '<code>@PreAuthorize("hasRole(\'X\')")</code> (oder <code>@RolesAllowed</code> mit <code>jsr250Enabled</code>)'],
      ['<code>@Asynchronous</code>', '<code>@Async</code> (+ <code>@EnableAsync</code>)'],
      ['<code>@Schedule</code>', '<code>@Scheduled(cron = …)</code> (+ <code>@EnableScheduling</code>)'],
      ['Arquillian', '<code>@SpringBootTest</code> / Slices + Testcontainers'],
      ['WAR auf Server', '<code>java -jar</code> / Buildpacks-Image']
    ]
  },
  {
    title: 'Hibernate/JPA → Spring Data JPA',
    head: ['JPA / Hibernate', 'Spring Data JPA'],
    rows: [
      ['DAO-Klasse mit <code>EntityManager</code>', '<code>interface XRepository extends JpaRepository&lt;X, Long&gt;</code>'],
      ['<code>em.find(X.class, id)</code>', '<code>repo.findById(id)</code> → <code>Optional</code>'],
      ['<code>em.persist(x)</code> / <code>em.merge(x)</code>', '<code>repo.save(x)</code> (entscheidet über <code>isNew()</code>)'],
      ['<code>em.getReference</code>', '<code>repo.getReferenceById(id)</code>'],
      ['JPQL-String + <code>setParameter</code>', 'Methodenname (<code>findByTitle</code>) oder <code>@Query</code>'],
      ['<code>@NamedQuery</code>', 'wird über Methodennamen <code>Entity.methode</code> gefunden, besser <code>@Query</code>'],
      ['<code>setFirstResult/setMaxResults</code>', '<code>Pageable</code> → <code>Page</code>/<code>Slice</code>/<code>Window</code>'],
      ['<code>executeUpdate()</code>', '<code>@Modifying @Query</code>'],
      ['Entity Graph / <code>join fetch</code>', '<code>@EntityGraph(attributePaths = …)</code> / <code>join fetch</code> in <code>@Query</code>'],
      ['Criteria API', '<code>Specification&lt;X&gt;</code> / Querydsl / Query by Example'],
      ['<code>hibernate.*</code> in <code>persistence.xml</code>', '<code>spring.jpa.properties.hibernate.*</code>'],
      ['<code>hbm2ddl.auto</code>', '<code>spring.jpa.hibernate.ddl-auto</code> (besser Flyway)'],
      ['Physical Naming = Feldname', '<code>CamelCaseToUnderscoresNamingStrategy</code> (snake_case)'],
      ['Session offen nur in Transaktion', 'OSIV per Default an → <code>spring.jpa.open-in-view=false</code>'],
      ['<code>session</code> direkt', '<code>em.unwrap(Session.class)</code>']
    ]
  }
];

window.COURSE.resources = [
  {
    title: 'Java SE',
    items: [
      { label: 'dev.java – Learn', url: 'https://dev.java/learn/', lang: 'EN', note: 'Offizielle Tutorials des Java-Teams, nach Themen geordnet.' },
      { label: 'dev.java Playground', url: 'https://dev.java/playground/', lang: 'EN', note: 'Java im Browser ausprobieren.' },
      { label: 'Java Almanac', url: 'https://javaalmanac.io/', lang: 'EN', note: 'Welche API gibt es seit welcher Version? API-Diffs zwischen Versionen.' },
      { label: 'Inside Java', url: 'https://inside.java/', lang: 'EN', note: 'Blog, Podcast und „Newscast“-Videos direkt vom Oracle-Java-Team.' },
      { label: 'OpenJDK JEP-Index', url: 'https://openjdk.org/jeps/0', lang: 'EN' },
      { label: 'Modern Java in Action (Buch, Manning)', url: 'https://www.manning.com/books/modern-java-in-action', lang: 'EN' },
      { label: 'Java ist auch eine Insel (Rheinwerk, frei online/als Buch)', url: 'https://www.rheinwerk-verlag.de/java-ist-auch-eine-insel/', lang: 'DE', note: 'Deutsches Standardwerk, aktuelle Auflagen decken die neuen Features ab.' },
      { label: 'heise Developer – Java', url: 'https://www.heise.de/developer/', lang: 'DE' }
    ]
  },
  {
    title: 'Jakarta EE & MicroProfile',
    items: [
      { label: 'Jakarta EE – Learn', url: 'https://jakarta.ee/learn/', lang: 'EN' },
      { label: 'Jakarta EE Tutorial', url: 'https://jakarta.ee/learn/docs/jakartaee-tutorial/current/', lang: 'EN' },
      { label: 'Jakarta EE Starter', url: 'https://start.jakarta.ee/', lang: 'EN' },
      { label: 'Open Liberty Guides', url: 'https://openliberty.io/guides/', lang: 'EN', note: 'Viele kurze, praxisnahe Tutorials (CDI, REST, JPA, MicroProfile, Kubernetes).' },
      { label: 'WildFly Documentation', url: 'https://docs.wildfly.org/', lang: 'EN' },
      { label: 'MicroProfile', url: 'https://microprofile.io/', lang: 'EN' },
      { label: 'Quarkus Guides', url: 'https://quarkus.io/guides/', lang: 'EN', note: 'Jakarta-APIs + Build-Time-Optimierung, interessante Alternative zu Spring Boot.' }
    ]
  },
  {
    title: 'Hibernate',
    items: [
      { label: 'A Short Guide to Hibernate 7', url: 'https://docs.jboss.org/hibernate/orm/7.0/introduction/html_single/Hibernate_Introduction.html', lang: 'EN', note: 'Bester Einstieg für Umsteiger:innen – kompakt und aktuell.' },
      { label: 'Hibernate ORM Dokumentation (alle Versionen)', url: 'https://hibernate.org/orm/documentation/', lang: 'EN' },
      { label: 'Hibernate Migration Guides', url: 'https://hibernate.org/orm/releases/', lang: 'EN' },
      { label: 'Vlad Mihalcea – Blog & „High-Performance Java Persistence“', url: 'https://vladmihalcea.com/', lang: 'EN' },
      { label: 'Thorben Janssen – Persistence Hub', url: 'https://thorben-janssen.com/', lang: 'EN' }
    ]
  },
  {
    title: 'Spring Boot',
    items: [
      { label: 'Spring Guides', url: 'https://spring.io/guides', lang: 'EN', note: '15–30-Minuten-Tutorials zu fast jedem Thema.' },
      { label: 'Spring Boot Reference', url: 'https://docs.spring.io/spring-boot/index.html', lang: 'EN' },
      { label: 'Spring Data JPA Reference', url: 'https://docs.spring.io/spring-data/jpa/reference/', lang: 'EN' },
      { label: 'Spring Academy (kostenlose Kurse)', url: 'https://spring.academy/', lang: 'EN' },
      { label: 'Spring Boot Migration Guides (Wiki)', url: 'https://github.com/spring-projects/spring-boot/wiki', lang: 'EN' },
      { label: 'Baeldung – Spring Tutorials', url: 'https://www.baeldung.com/spring-tutorial', lang: 'EN' },
      { label: 'Spring PetClinic', url: 'https://github.com/spring-projects/spring-petclinic', lang: 'EN', note: 'Referenz-Anwendung zum Lesen und Ausprobieren.' }
    ]
  },
  {
    title: 'Werkzeuge',
    items: [
      { label: 'SDKMAN!', url: 'https://sdkman.io/', lang: 'EN', note: 'Mehrere JDKs, Maven, Gradle parallel installieren.' },
      { label: 'OpenRewrite – Migrationsrezepte', url: 'https://docs.openrewrite.org/', lang: 'EN' },
      { label: 'Testcontainers', url: 'https://java.testcontainers.org/', lang: 'EN' },
      { label: 'JDK Mission Control', url: 'https://www.oracle.com/java/technologies/jdk-mission-control.html', lang: 'EN' }
    ]
  }
];
