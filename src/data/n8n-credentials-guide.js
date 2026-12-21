export const n8nCredentialsGuide = {
  "slug": "n8n-api-credentials-security",
  "date": "2026-12-21",
  "image": "images/n8n-credentials.svg",
  "serviceSlug": "business-automation",
  "credentialsGuide": true,
  "ua": {
    "title": "n8n: де зберігати API-ключі та захистити Credentials",
    "description": "Практичний чекліст для n8n: API-ключі у Credentials, доступ команди, encryption key і розділення середовищ.",
    "category": "Автоматизація",
    "coverCaption": "Схема зберігання секретів окремо від логіки workflow",
    "serviceLabel": "API та автоматизація бізнес-процесів",
    "relatedLabel": "Як обмежити частоту API-запитів у n8n",
    "sourceLabel": "Офіційна документація n8n",
    "intro": "Workflow підключається до CRM, таблиці або зовнішнього API, тому йому потрібен токен. Звичайне поле, expression, нотатка чи файл у Git — невдале місце для секрету. У n8n для цього є окремий механізм Credentials: створіть запис потрібного типу, підключіть його до вузла й обмежте доступ. Якщо ви самостійно розміщуєте n8n, окремо захистіть ключ шифрування та резервні копії.",
    "sections": [
      {
        "id": "secret-or-setting",
        "title": "1. Відрізніть секрет від звичайного параметра",
        "paragraphs": [
          "URL API, назва таблиці або ID проєкту часто є звичайною конфігурацією. API key, пароль, OAuth refresh token чи приватний ключ дають доступ до даних або дій, тому це секрети. Не вставляйте їх у текстові expressions, назви workflow, коментарі, приклади або файли, які потрапляють у Git.",
          "Умовний приклад: workflow читає замовлення з CRM і додає рядок у таблицю. Endpoint та назва аркуша можуть бути параметрами, а токен CRM і дані авторизації Google мають надходити через відповідні Credentials. Це навчальна схема, а не опис клієнтського впровадження DM Studio."
        ]
      },
      {
        "id": "create-credential",
        "title": "2. Створіть credential під спосіб авторизації API",
        "paragraphs": [
          "У n8n відкрийте Credentials і виберіть тип, який відповідає документації сервісу: OAuth2, API key, Basic Auth або інший підтримуваний спосіб. Для HTTP Request це може бути вбудований тип авторизації або Generic Credential для заголовка чи query-параметра. Не вгадуйте назву заголовка: її визначає конкретний API.",
          "Після збереження виберіть credential у вузлі через Authentication або відповідний селектор. Переконайтеся, що вузол посилається на цей запис, а не на токен у виразі. Якщо постачальник API підтримує обмежені ключі, надайте лише потрібні права й доступ до необхідного ресурсу."
        ]
      },
      {
        "id": "access",
        "title": "3. Розділіть доступ до workflow та доступ до секрету",
        "paragraphs": [
          "Людині може бути потрібно запускати процес, але не переглядати облікові дані. Іншій потрібне редагування логіки, а керувати credentials має власник інтеграції. Визначте ці ролі заздалегідь. Можливості спільного використання credentials у n8n залежать від типу розгортання та плану, тому перевіряйте функції саме своєї інсталяції.",
          "Не використовуйте один спільний пароль для всієї команди. Окремі облікові записи полегшують контроль доступу. Для кожного credential зафіксуйте призначення, відповідального та workflow, які від нього залежать. Після завершення роботи підрядника перевірте його доступ як у n8n, так і в самому зовнішньому сервісі."
        ]
      },
      {
        "id": "encryption-key",
        "title": "4. Захистіть encryption key у self-hosted n8n",
        "paragraphs": [
          "Self-hosted n8n шифрує збережені credentials за допомогою ключа шифрування. Якщо ви задаєте власний N8N_ENCRYPTION_KEY, зберігайте його в захищеному сховищі секретів, окремо від бази даних і звичайних резервних копій. Втрата ключа може зробити збережені credentials недоступними.",
          "Якщо використовуються окремі main-процес, workers або webhook processors, однаковий ключ має бути налаштований для всіх процесів, що працюють з тією самою базою. Не змінюйте encryption key лише заради заміни API-токена: це різні операції. Для зміни ключа дотримуйтеся окремої процедури n8n і спершу зробіть повну резервну копію."
        ]
      },
      {
        "id": "environments",
        "title": "5. Не змішуйте тестові й робочі доступи",
        "paragraphs": [
          "Для development, staging і production використовуйте окремі credentials, а за можливості й різні API-ключі з різними правами. Тестовий workflow не повинен випадково записувати дані в бойову CRM або надсилати справжні повідомлення. Називайте credentials зрозуміло: сервіс, середовище та призначення, наприклад «CRM · staging · read-only».",
          "Під час перенесення workflow перевірте, чи існує потрібний credential у цільовому середовищі та чи має він правильні права. Не вставляйте секрет у JSON workflow, щоб спростити імпорт. Перед увімкненням створення або оновлення записів перевірте доступ безпечним read-only запитом."
        ]
      },
      {
        "id": "review",
        "title": "6. Що перевірити перед запуском і після витоку",
        "paragraphs": [
          "Перед публікацією переконайтеся, що токен збережений у Credentials, вузол посилається на правильний запис, ключ має мінімально потрібні права, staging не використовує production-доступ, а секрети не потрапляють у логи, скриншоти чи Git. Визначте людину, яка відповідає за доступи й заміну ключів.",
          "Якщо токен потрапив у публічний репозиторій, чат або лог, видалення рядка недостатньо. Відкличте або замініть ключ у постачальника API, оновіть credential у n8n і перевірте залежні workflow. Не вставляйте новий токен у звіт про інцидент. Ротацію плануйте з урахуванням того, чи підтримує її зовнішній API, щоб не перервати робочі процеси."
        ]
      },
      {
        "id": "limits",
        "title": "Де закінчується цей чекліст",
        "paragraphs": [
          "Credentials не замінюють HTTPS, контроль доступу до самої інсталяції n8n, оновлення програмного забезпечення, резервні копії та захист сервера. Зовнішні сховища секретів і розширене спільне використання можуть залежати від редакції або плану. Для складної self-hosted системи окремо оцініть мережу, базу даних, права користувачів і процедуру відновлення.",
          "Якщо потрібно зв’язати сайт, CRM, Google Sheets або Telegram, почніть із карти даних: які поля передаються, хто має доступ і які дії створюють записи. DM Studio розглядає такі задачі в межах послуги API та бізнес-автоматизації. Для тимчасових збоїв зовнішнього API перегляньте також матеріал про HTTP 429 у n8n."
        ]
      }
    ]
  },
  "en": {
    "title": "n8n API keys: where to store credentials and protect secrets",
    "description": "A practical n8n checklist for API keys: use Credentials, limit team access, protect the encryption key and separate environments.",
    "category": "Automation",
    "coverCaption": "A diagram showing credentials stored separately from workflow logic",
    "serviceLabel": "API integration and business automation",
    "relatedLabel": "How to control API request rates in n8n",
    "sourceLabel": "Official n8n documentation",
    "intro": "A workflow connects to a CRM, spreadsheet or external API, so it needs a token. A plain text field, expression, note or file committed to Git is the wrong place for that secret. n8n provides a dedicated Credentials mechanism: create the right credential type, attach it to the node and restrict access. If you self-host n8n, protect the encryption key and backups separately.",
    "sections": [
      {
        "id": "secret-or-setting",
        "title": "1. Separate secrets from ordinary settings",
        "paragraphs": [
          "An API URL, sheet name or project ID is often ordinary configuration. An API key, password, OAuth refresh token or private key grants access to data or actions, so it is a secret. Do not paste it into text expressions, workflow names, comments, examples or files committed to Git.",
          "For a hypothetical example, a workflow reads orders from a CRM and appends a row to a spreadsheet. The endpoint and sheet name may be settings, while the CRM token and Google authorisation data should be connected through the relevant Credentials. This is an illustrative structure, not a claim about a DM Studio client implementation."
        ]
      },
      {
        "id": "create-credential",
        "title": "2. Create a credential for the API authentication method",
        "paragraphs": [
          "Open Credentials in n8n and choose a type that matches the service documentation: OAuth2, API key, Basic Auth or another supported method. For HTTP Request, this may be a built-in authentication type or a Generic Credential for a header or query parameter. Do not guess the header name; the specific API defines it.",
          "After saving, select the credential in the node through Authentication or its credential selector. Confirm that the node references this record rather than a token in an expression. If the API provider supports scoped keys, grant only the permissions and resource access the workflow needs."
        ]
      },
      {
        "id": "access",
        "title": "3. Separate workflow access from access to secrets",
        "paragraphs": [
          "One person may need to run a process without viewing its credentials. Another may need to edit the workflow logic, while the integration owner manages authentication. Define these responsibilities in advance. n8n credential-sharing features depend on the deployment type and plan, so check what is available in your instance.",
          "Avoid one shared password for the whole team. Individual accounts make access easier to review. Record the purpose, owner and dependent workflows for each credential. When a contractor finishes, review their access both in n8n and in the external service itself."
        ]
      },
      {
        "id": "encryption-key",
        "title": "4. Protect the encryption key on self-hosted n8n",
        "paragraphs": [
          "Self-hosted n8n encrypts stored credentials using an encryption key. If you set a custom N8N_ENCRYPTION_KEY, keep it in a protected secrets store, separately from the database and ordinary backups. Losing the key can make stored credentials inaccessible.",
          "If you run separate main, worker or webhook processor processes, configure the same key for every process that uses the same database. Do not change the encryption key just to replace an API token: these are different operations. Follow n8n's dedicated key-management procedure and make a full backup first."
        ]
      },
      {
        "id": "environments",
        "title": "5. Keep test and production access separate",
        "paragraphs": [
          "Use separate credentials for development, staging and production, and different API keys with different permissions where possible. A test workflow should not accidentally write to a live CRM or send real messages. Give credentials clear names that identify the service, environment and purpose, such as “CRM · staging · read-only”.",
          "When moving a workflow, check that the required credential exists in the destination environment and has the right permissions. Do not put a secret into workflow JSON to make an import easier. Test access with a safe read-only request before enabling create or update operations."
        ]
      },
      {
        "id": "review",
        "title": "6. What to check before launch and after a leak",
        "paragraphs": [
          "Before publishing, confirm that the token is stored in Credentials, the node references the correct record, the key has only the required permissions, staging does not use production access, and secrets are absent from logs, screenshots and Git. Assign someone responsibility for access and key replacement.",
          "If a token appears in a public repository, chat or log, deleting the line is not enough. Revoke or replace the key with the API provider, update the n8n credential and review dependent workflows. Do not include the replacement token in an incident report. Plan rotation around the external API's support so you do not interrupt workflows."
        ]
      },
      {
        "id": "limits",
        "title": "Where this checklist ends",
        "paragraphs": [
          "Credentials do not replace HTTPS, access control for the n8n instance, software updates, backups or server security. External secret stores and advanced sharing may depend on the n8n edition or plan. A complex self-hosted setup also needs separate review of its network, database, user permissions and recovery process.",
          "If you need to connect a website, CRM, Google Sheets or Telegram, start with a data map: which fields move, who can access them and which actions create records. DM Studio discusses these needs within its API and business automation service. For temporary external API failures, see the guide to HTTP 429 in n8n."
        ]
      }
    ]
  },
  "pl": {
    "title": "Klucze API w n8n: gdzie przechowywać credentials i chronić sekrety",
    "description": "Praktyczna lista kontrolna n8n: klucze API w Credentials, dostęp zespołu, klucz szyfrujący i oddzielenie środowisk.",
    "category": "Automatyzacja",
    "coverCaption": "Schemat przechowywania sekretów oddzielnie od logiki workflow",
    "serviceLabel": "Integracja API i automatyzacja procesów biznesowych",
    "relatedLabel": "Jak ograniczyć tempo zapytań API w n8n",
    "sourceLabel": "Oficjalna dokumentacja n8n",
    "intro": "Workflow łączy się z CRM, arkuszem lub zewnętrznym API, więc potrzebuje tokenu. Zwykłe pole, expression, notatka czy plik trafiający do Git to złe miejsce na sekret. n8n udostępnia mechanizm Credentials: utwórz dane uwierzytelniające odpowiedniego typu, przypisz je do węzła i ogranicz dostęp. Jeśli samodzielnie hostujesz n8n, osobno zabezpiecz klucz szyfrujący i kopie zapasowe.",
    "sections": [
      {
        "id": "secret-or-setting",
        "title": "1. Oddziel sekret od zwykłego parametru",
        "paragraphs": [
          "Adres API, nazwa arkusza lub identyfikator projektu to często zwykła konfiguracja. Klucz API, hasło, token odświeżania OAuth lub klucz prywatny dają dostęp do danych albo operacji, dlatego są sekretami. Nie wklejaj ich do wyrażeń tekstowych, nazw workflow, komentarzy, przykładów ani plików trafiających do Git.",
          "Hipotetyczny przykład: workflow pobiera zamówienia z CRM i dopisuje wiersz do arkusza. Endpoint i nazwa arkusza mogą być ustawieniami, a token CRM i dane autoryzacji Google powinny być podłączone przez odpowiednie Credentials. To przykład struktury, a nie opis wdrożenia klienta DM Studio."
        ]
      },
      {
        "id": "create-credential",
        "title": "2. Utwórz credential zgodny z metodą autoryzacji API",
        "paragraphs": [
          "Otwórz Credentials w n8n i wybierz typ zgodny z dokumentacją usługi: OAuth2, API key, Basic Auth lub inną obsługiwaną metodę. Dla HTTP Request może to być wbudowany typ autoryzacji albo Generic Credential dla nagłówka lub parametru query. Nie zgaduj nazwy nagłówka: określa ją konkretne API.",
          "Po zapisaniu wybierz credential w węźle przez Authentication lub odpowiedni selektor. Upewnij się, że węzeł wskazuje ten rekord, a nie token w wyrażeniu. Jeśli dostawca API obsługuje klucze z ograniczonymi uprawnieniami, przyznaj tylko dostęp potrzebny do danego zasobu."
        ]
      },
      {
        "id": "access",
        "title": "3. Oddziel dostęp do workflow od dostępu do sekretu",
        "paragraphs": [
          "Jedna osoba może potrzebować uruchamiać proces bez wglądu w dane uwierzytelniające. Inna edytuje logikę workflow, a właściciel integracji zarządza autoryzacją. Ustal te role wcześniej. Funkcje udostępniania credentials w n8n zależą od rodzaju wdrożenia i planu, dlatego sprawdź możliwości swojej instancji.",
          "Nie używaj jednego wspólnego hasła dla całego zespołu. Osobne konta ułatwiają kontrolę dostępu. Dla każdego credential zapisz przeznaczenie, właściciela i zależne workflow. Po zakończeniu współpracy z wykonawcą sprawdź jego uprawnienia w n8n i w usłudze zewnętrznej."
        ]
      },
      {
        "id": "encryption-key",
        "title": "4. Zabezpiecz klucz szyfrujący w self-hosted n8n",
        "paragraphs": [
          "Self-hosted n8n szyfruje zapisane credentials przy użyciu klucza szyfrującego. Jeśli ustawiasz własny N8N_ENCRYPTION_KEY, przechowuj go w chronionym sejfie sekretów, osobno od bazy danych i zwykłych kopii zapasowych. Utrata klucza może uniemożliwić odczyt zapisanych danych uwierzytelniających.",
          "Jeśli korzystasz z oddzielnych procesów main, workers lub webhook processors, ustaw ten sam klucz we wszystkich procesach używających tej samej bazy danych. Nie zmieniaj klucza szyfrującego tylko po to, aby wymienić token API: to różne operacje. Postępuj zgodnie z osobną procedurą n8n i najpierw wykonaj pełną kopię zapasową."
        ]
      },
      {
        "id": "environments",
        "title": "5. Oddziel dostęp testowy od produkcyjnego",
        "paragraphs": [
          "Używaj osobnych credentials dla development, staging i production, a jeśli to możliwe także różnych kluczy API z różnymi uprawnieniami. Testowy workflow nie powinien przypadkowo zapisywać danych w produkcyjnym CRM ani wysyłać prawdziwych wiadomości. Nazwij credentials tak, aby wskazywały usługę, środowisko i cel, na przykład „CRM · staging · read-only”.",
          "Przenosząc workflow, sprawdź, czy wymagany credential istnieje w środowisku docelowym i ma odpowiednie uprawnienia. Nie umieszczaj sekretu w JSON workflow, aby ułatwić import. Przed włączeniem tworzenia lub aktualizacji rekordów sprawdź dostęp bezpiecznym zapytaniem tylko do odczytu."
        ]
      },
      {
        "id": "review",
        "title": "6. Co sprawdzić przed uruchomieniem i po wycieku",
        "paragraphs": [
          "Przed publikacją sprawdź, czy token jest zapisany w Credentials, węzeł wskazuje właściwy rekord, klucz ma tylko niezbędne uprawnienia, staging nie korzysta z dostępu produkcyjnego, a sekrety nie trafiają do logów, zrzutów ekranu ani Git. Wyznacz osobę odpowiedzialną za dostęp i wymianę kluczy.",
          "Jeśli token trafił do publicznego repozytorium, czatu lub logu, samo usunięcie tekstu nie wystarczy. Unieważnij lub wymień klucz u dostawcy API, zaktualizuj credential w n8n i sprawdź zależne workflow. Nie umieszczaj nowego tokenu w raporcie o incydencie. Planową rotację uzgodnij z obsługą zewnętrznego API, aby nie przerwać procesów."
        ]
      },
      {
        "id": "limits",
        "title": "Gdzie kończy się ta lista kontrolna",
        "paragraphs": [
          "Credentials nie zastępują HTTPS, kontroli dostępu do samej instancji n8n, aktualizacji oprogramowania, kopii zapasowych ani zabezpieczenia serwera. Zewnętrzne sejfy sekretów i zaawansowane udostępnianie mogą zależeć od edycji lub planu. Złożona instalacja self-hosted wymaga osobnej oceny sieci, bazy danych, uprawnień użytkowników i procedury odzyskiwania.",
          "Jeśli chcesz połączyć stronę, CRM, Google Sheets lub Telegram, zacznij od mapy danych: jakie pola są przekazywane, kto ma do nich dostęp i które działania tworzą rekordy. DM Studio omawia takie zadania w ramach usługi integracji API i automatyzacji biznesowej. Przy tymczasowych błędach zewnętrznego API zobacz również poradnik o HTTP 429 w n8n."
        ]
      }
    ]
  }
};
