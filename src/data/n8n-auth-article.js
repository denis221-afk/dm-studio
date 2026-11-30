export const n8nAuthArticle = {
  "slug": "n8n-api-auth-401-403",
  "date": "2026-11-30",
  "image": "images/n8n-auth.svg",
  "serviceSlug": "business-automation",
  "authGuide": true,
  "ua": {
    "title": "n8n: помилки 401 і 403 під час запиту до API",
    "description": "Як перевірити credentials, Bearer token, API key і права доступу в HTTP Request, не розкриваючи секрети та не приховуючи помилку.",
    "category": "Автоматизація",
    "coverCaption": "Схема перевірки автентифікації та прав доступу до API",
    "serviceLabel": "Обговорити інтеграцію API та автоматизацію",
    "relatedLabel": "Як обмежити частоту запитів API в n8n",
    "paginationLabel": "Як налаштувати пагінацію API в n8n",
    "sourceLabel": "Офіційна документація та стандарт HTTP",
    "intro": "HTTP Request у n8n повертає 401 Unauthorized або 403 Forbidden, і workflow зупиняється. Не змінюйте токен навмання та не запускайте повтори: спочатку зафіксуйте точний статус, відповідь сервера й тип автентифікації. Зазвичай 401 вказує, що облікові дані не прийняті, а 403 — що запит зрозумілий, але доступ заборонено. Водночас конкретний API може мати власні правила, тому перевіряйте його документацію.",
    "sections": [
      {
        "id": "capture",
        "title": "1. Зафіксуйте помилку, але не копіюйте секрет",
        "paragraphs": [
          "Відкрийте невдале виконання й виберіть саме той HTTP Request, який повернув помилку. Запишіть метод, домен і шлях endpoint, середовище (тестове чи робоче), час, тип credential та код відповіді. Якщо API повертає request ID, WWW-Authenticate або зрозуміле повідомлення про помилку, збережіть ці несекретні деталі.",
          "Щоб побачити більше, у HTTP Request можна ввімкнути Add Option → Response → Include Response Headers and Status. За замовчуванням вузол повертає лише body. Перед передаванням діагностики приберіть Authorization, Cookie, API key, query-параметри з ключами та персональні дані. Не публікуйте скриншот із токеном або повний експорт workflow, якщо він містить credentials."
        ]
      },
      {
        "id": "status",
        "title": "2. Відрізніть 401 від 403",
        "paragraphs": [
          "За RFC 9110 статус 401 означає, що запит не має дійсних облікових даних для захищеного ресурсу. Сервер, який повертає 401, має надіслати заголовок WWW-Authenticate з відповідним challenge. На практиці спершу перевірте, чи credential узагалі доданий до запиту, чи правильний його тип і чи не завершився строк дії токена.",
          "403 означає, що сервер зрозумів запит, але відмовляється його виконати. Облікові дані можуть бути прийняті, але не мати потрібних прав. Водночас причина може бути не в самому токені: запит може блокувати IP allowlist, WAF, правило безпеки або політика облікового запису. Якщо замість JSON приходить HTML-сторінка Cloudflare чи іншого захисного шару, перевіряйте цей шар, а не безкінечно міняйте API key."
        ]
      },
      {
        "id": "credential-type",
        "title": "3. Виберіть тип автентифікації, який очікує API",
        "paragraphs": [
          "У документації n8n рекомендується спочатку перевірити, чи є для сервісу Predefined Credential Type. Якщо готового типу немає, HTTP Request підтримує Generic credentials: Basic, Header, Bearer, OAuth1, OAuth2, Query та Custom auth. Це не взаємозамінні режими: потрібний варіант визначає документація саме того API, до якого ви звертаєтеся.",
          "Наприклад, один сервіс очікує заголовок Authorization: Bearer <token>, інший — X-API-Key: <key>. Для Bearer Auth у n8n вводять саме значення токена: вузол формує заголовок із префіксом Bearer. Для Header Auth потрібно вказати точну назву заголовка та його значення. Якщо додати Bearer вручну й одночасно використати режим, який додає його сам, запит може отримати неправильний заголовок.",
          "Не вмикайте одразу кілька способів авторизації. Не дублюйте Authorization у звичайних Headers, якщо той самий заголовок уже формує credential. Передавайте ключ у query лише тоді, коли цього прямо вимагає API: URL частіше потрапляє до журналів, історії та систем проксі."
        ]
      },
      {
        "id": "permissions",
        "title": "4. Перевірте середовище, обліковий запис і права",
        "paragraphs": [
          "Зіставте адресу API з тим середовищем, для якого створено ключ: sandbox і production можуть мати різні host, користувачів і credentials. Перевірте, чи ключ активний, чи не відкликаний, чи належить потрібному проєкту або tenant і чи має доступ саме до цього endpoint та ресурсу. Для OAuth2 перевірте строк дії access token, налаштування оновлення та scopes, які дозволені застосунку.",
          "Якщо credential правильний, але повертається 403, перевірте роль користувача, scopes, доступ до конкретного ресурсу, IP allowlist та правила WAF. Не просіть провайдера вимикати захист цілком і не намагайтеся маскувати автоматизацію під браузер. Краще з'ясувати, яке правило блокує запит, і погодити мінімально потрібний доступ."
        ]
      },
      {
        "id": "compare",
        "title": "5. Зробіть одну безпечну перевірку",
        "paragraphs": [
          "Якщо API має read-only endpoint на кшталт профілю поточного користувача або перевірки доступу, використайте його для контрольного запиту. Звірте метод, повну адресу, заголовки, query-параметри та потрібний scope з документацією. Не перевіряйте авторизацію через POST, який створює замовлення, надсилає повідомлення або змінює робочі дані.",
          "Якщо той самий запит із тими самими правами не працює і поза n8n, причина, ймовірно, у ключі, акаунті, endpoint або політиці провайдера. Якщо контрольний запит працює в іншому клієнті, порівняйте спосіб додавання credential у n8n, вибраний credential у вузлі, версію вузла та фактичний host. Порівнюйте конфігурацію, а не копіюйте секрети між інструментами чи в чат."
        ]
      },
      {
        "id": "retries",
        "title": "6. Не маскуйте 401/403 автоматичними повторами",
        "paragraphs": [
          "Повтор із тим самим неправильним ключем не додасть прав і не виправить заголовок. Спершу усуньте причину, а тоді повторіть один контрольний запит. Не вмикайте Never Error як спосіб «виправити» помилку: ця опція дозволяє вузлу повертати успішний результат незалежно від HTTP-коду. Якщо вона потрібна для окремої гілки діагностики, наступний крок має явно перевіряти status code, а не трактувати будь-яку відповідь як успіх.",
          "401/403 також не слід плутати з 429. Для 429 сервіс обмежує частоту запитів, тому потрібен окремий контроль темпу; це інша задача, ніж автентифікація. Не налаштовуйте довгі цикли Retry On Fail, доки не зрозуміло, чи повторення взагалі може змінити результат."
        ]
      },
      {
        "id": "acceptance",
        "title": "7. Критерії готовності інтеграції",
        "paragraphs": [
          "Перед прийманням перевірте: endpoint і середовище записані; тип credential відповідає документації; тестовий read-only запит проходить; права та scopes обмежені потрібним ресурсом; секрети не потрапляють у журнали й скриншоти; помилкова відповідь не запускає наступні записи або повідомлення. Для робочих операцій окремо погодьте безпечний тест і спосіб відновлення після помилки.",
          "Якщо API не має зрозумілого read-only endpoint або помилка приходить від WAF чи проксі, зафіксуйте це як окремий блокер. Не обіцяйте, що заміна ключа вирішить будь-який 403. Для інтеграції важливі не лише зелені виконання, а й контроль доступів, зрозуміла діагностика та безпечна поведінка при відмові."
        ]
      }
    ]
  },
  "en": {
    "title": "n8n 401 and 403 errors: check API authentication and permissions",
    "description": "Troubleshoot credentials, Bearer tokens, API keys and access rights in HTTP Request without exposing secrets or hiding failed responses.",
    "category": "Automation",
    "coverCaption": "A neutral diagram of API authentication and access checks",
    "serviceLabel": "Discuss API integration and workflow automation",
    "relatedLabel": "How to control API request rates in n8n",
    "paginationLabel": "How to configure API pagination in n8n",
    "sourceLabel": "Official documentation and the HTTP standard",
    "intro": "Your n8n HTTP Request node returns 401 Unauthorized or 403 Forbidden, and the workflow stops. Do not replace tokens at random or add automatic retries first. Capture the exact status, server response and authentication type. A 401 usually means the credentials were not accepted; a 403 means the request was understood but access was refused. Individual APIs can apply their own rules, so check the provider's documentation.",
    "sections": [
      {
        "id": "capture",
        "title": "1. Capture the error without copying secrets",
        "paragraphs": [
          "Open the failed execution and select the HTTP Request node that returned the error. Record the method, endpoint host and path, environment (test or production), timestamp, credential type and response code. If the API returns a request ID, WWW-Authenticate header or a useful error message, keep those non-secret details.",
          "To inspect more data, enable Add Option → Response → Include Response Headers and Status in HTTP Request. By default, the node returns only the body. Before sharing diagnostics, remove Authorization, Cookie, API keys, query parameters containing secrets and personal data. Do not publish screenshots with tokens or a full workflow export that contains credentials."
        ]
      },
      {
        "id": "status",
        "title": "2. Tell 401 and 403 apart",
        "paragraphs": [
          "Under RFC 9110, 401 means the request lacks valid authentication credentials for a protected resource. A server returning 401 is required to send a WWW-Authenticate challenge. In practice, first check whether the credential was attached, whether its type is correct and whether the token has expired.",
          "A 403 response means the server understood the request but refuses to fulfil it. The credentials may be recognised but lack the required permissions. The cause may also be outside the token itself: an IP allowlist, WAF, security rule or account policy can block the request. If the response is an HTML Cloudflare or other security challenge rather than the API's JSON, investigate that layer instead of replacing API keys repeatedly."
        ]
      },
      {
        "id": "credential-type",
        "title": "3. Choose the authentication type the API expects",
        "paragraphs": [
          "n8n recommends checking for a Predefined Credential Type for the service first. If no predefined type is available, HTTP Request supports generic credentials such as Basic, Header, Bearer, OAuth1, OAuth2, Query and Custom auth. These methods are not interchangeable: the API documentation determines which one to use.",
          "For example, one service expects Authorization: Bearer <token>, while another expects X-API-Key: <key>. For Bearer Auth in n8n, enter the token value itself: the node builds the header with the Bearer prefix. For Header Auth, provide the exact header name and value. If you type the prefix manually while the selected mode adds it too, the resulting header may be malformed.",
          "Do not enable several authentication methods at once. Avoid adding a second Authorization header in regular Headers when the credential already creates it. Put a key in the query string only when the API explicitly requires it: URLs are more likely to appear in logs, history and proxy systems."
        ]
      },
      {
        "id": "permissions",
        "title": "4. Check the environment, account and permissions",
        "paragraphs": [
          "Match the API address to the environment for which the key was created: sandbox and production may use different hosts, users and credentials. Check that the key is active, has not been revoked, belongs to the right project or tenant, and can access the specific endpoint and resource. For OAuth2, verify the access-token lifetime, refresh configuration and scopes granted to the application.",
          "If the credential is correct but the API returns 403, check the user's role, scopes, resource access, IP allowlist and WAF rules. Do not ask the provider to disable security wholesale or try to disguise automation as a browser. Find the rule that blocks the request and agree on the minimum access required."
        ]
      },
      {
        "id": "compare",
        "title": "5. Run one safe comparison",
        "paragraphs": [
          "If the API provides a read-only endpoint such as the current-user profile or an access check, use it for a control request. Compare the method, full address, headers, query parameters and required scope with the documentation. Do not test authentication with a POST that creates an order, sends a message or changes production data.",
          "If the same request with the same permissions also fails outside n8n, the issue is likely with the key, account, endpoint or provider policy. If the control request works in another client, compare how n8n applies the credential, which credential is selected in the node, the node version and the actual host. Compare configuration, not secret values, and do not paste tokens into a chat."
        ]
      },
      {
        "id": "retries",
        "title": "6. Do not hide 401/403 with automatic retries",
        "paragraphs": [
          "Repeating a request with the same invalid key does not grant permissions or fix a malformed header. Resolve the cause first, then make one control request. Do not enable Never Error to 'fix' the problem: this option lets the node return successfully regardless of the HTTP status. If you use it for a diagnostic branch, the next step must explicitly inspect the status code rather than treating every response as success.",
          "Do not confuse 401/403 with 429. A 429 response means the service is limiting request frequency and needs separate pacing controls. That is a different problem from authentication. Avoid long Retry On Fail loops until you know whether a retry can change the outcome."
        ]
      },
      {
        "id": "acceptance",
        "title": "7. Integration acceptance checklist",
        "paragraphs": [
          "Before acceptance, check that the endpoint and environment are documented; the credential type matches the API documentation; a read-only test request succeeds; permissions and scopes are limited to the required resource; secrets are absent from logs and screenshots; and a failed response cannot trigger downstream writes or messages. Agree on a safe test and a recovery procedure for production operations separately.",
          "If the API has no clear read-only endpoint, or the response comes from a WAF or proxy, record that as a separate blocker. Do not promise that replacing a key will solve every 403. A reliable integration needs more than green executions: it needs controlled access, useful diagnostics and safe failure behaviour."
        ]
      }
    ]
  },
  "pl": {
    "title": "Błędy 401 i 403 w n8n: sprawdź uwierzytelnianie API i uprawnienia",
    "description": "Jak diagnozować credentials, Bearer token, klucz API i uprawnienia w HTTP Request bez ujawniania sekretów i ukrywania błędów.",
    "category": "Automatyzacja",
    "coverCaption": "Neutralny schemat sprawdzania uwierzytelniania i dostępu do API",
    "serviceLabel": "Omów integrację API i automatyzację procesu",
    "relatedLabel": "Jak kontrolować tempo zapytań API w n8n",
    "paginationLabel": "Jak skonfigurować paginację API w n8n",
    "sourceLabel": "Oficjalna dokumentacja i standard HTTP",
    "intro": "Węzeł HTTP Request w n8n zwraca 401 Unauthorized lub 403 Forbidden, a workflow zostaje zatrzymany. Nie wymieniaj tokenów na chybił trafił i nie dodawaj od razu ponowień. Najpierw zapisz dokładny status, odpowiedź serwera i typ uwierzytelniania. Zwykle 401 oznacza, że dane uwierzytelniające nie zostały zaakceptowane, a 403 — że żądanie zostało zrozumiane, ale dostęp jest zabroniony. Konkretne API może jednak stosować własne zasady, dlatego sprawdź dokumentację dostawcy.",
    "sections": [
      {
        "id": "capture",
        "title": "1. Zapisz błąd, ale nie kopiuj sekretów",
        "paragraphs": [
          "Otwórz nieudane wykonanie i wybierz węzeł HTTP Request, który zwrócił błąd. Zapisz metodę, host i ścieżkę endpointu, środowisko (testowe lub produkcyjne), czas, typ credential oraz kod odpowiedzi. Jeśli API zwraca request ID, nagłówek WWW-Authenticate lub czytelny komunikat błędu, zachowaj te niesekretne informacje.",
          "Aby zobaczyć więcej danych, w HTTP Request włącz Add Option → Response → Include Response Headers and Status. Domyślnie węzeł zwraca tylko body. Przed udostępnieniem diagnostyki usuń Authorization, Cookie, klucze API, parametry query zawierające sekrety i dane osobowe. Nie publikuj zrzutów ekranu z tokenem ani eksportu workflow zawierającego credentials."
        ]
      },
      {
        "id": "status",
        "title": "2. Odróżnij 401 od 403",
        "paragraphs": [
          "Zgodnie z RFC 9110 status 401 oznacza, że żądanie nie zawiera prawidłowych danych uwierzytelniających do chronionego zasobu. Serwer zwracający 401 musi wysłać wyzwanie WWW-Authenticate. W praktyce najpierw sprawdź, czy credential został dołączony do żądania, czy wybrano właściwy typ i czy token nie wygasł.",
          "Status 403 oznacza, że serwer zrozumiał żądanie, ale odmawia jego wykonania. Dane uwierzytelniające mogą być rozpoznane, lecz nie mieć wymaganych uprawnień. Przyczyna może też leżeć poza samym tokenem: lista dozwolonych adresów IP, WAF, reguła bezpieczeństwa lub polityka konta mogą blokować żądanie. Jeśli zamiast JSON API otrzymujesz stronę HTML z wyzwaniem Cloudflare lub innej warstwy ochronnej, sprawdź tę warstwę, zamiast wielokrotnie wymieniać klucz API."
        ]
      },
      {
        "id": "credential-type",
        "title": "3. Wybierz metodę uwierzytelniania wymaganą przez API",
        "paragraphs": [
          "Dokumentacja n8n zaleca najpierw sprawdzić, czy dla danej usługi istnieje Predefined Credential Type. Jeśli nie ma gotowego typu, HTTP Request obsługuje ogólne credentials, między innymi Basic, Header, Bearer, OAuth1, OAuth2, Query i Custom auth. Nie są one zamienne: właściwy wariant określa dokumentacja konkretnego API.",
          "Przykładowo jedna usługa oczekuje nagłówka Authorization: Bearer <token>, a inna X-API-Key: <key>. W Bearer Auth w n8n wpisz samą wartość tokenu: węzeł tworzy nagłówek z prefiksem Bearer. W Header Auth podaj dokładną nazwę i wartość nagłówka. Jeśli ręcznie dodasz prefiks, a wybrany tryb doda go ponownie, nagłówek może być nieprawidłowy.",
          "Nie włączaj kilku metod uwierzytelniania jednocześnie. Nie dodawaj drugiego Authorization w zwykłych Headers, jeśli ten sam nagłówek tworzy już credential. Przekazuj klucz w query tylko wtedy, gdy API wyraźnie tego wymaga: adresy URL częściej trafiają do logów, historii i systemów proxy."
        ]
      },
      {
        "id": "permissions",
        "title": "4. Sprawdź środowisko, konto i uprawnienia",
        "paragraphs": [
          "Porównaj adres API ze środowiskiem, dla którego utworzono klucz: sandbox i production mogą mieć różne hosty, użytkowników i credentials. Sprawdź, czy klucz jest aktywny, nie został unieważniony, należy do właściwego projektu lub tenant i ma dostęp do danego endpointu oraz zasobu. W OAuth2 sprawdź czas życia access tokenu, konfigurację odświeżania i zakresy scopes przyznane aplikacji.",
          "Jeśli credential jest prawidłowy, ale API zwraca 403, sprawdź rolę użytkownika, scopes, dostęp do zasobu, listę dozwolonych adresów IP i reguły WAF. Nie proś dostawcy o całkowite wyłączenie zabezpieczeń i nie próbuj podszywać automatyzacji pod przeglądarkę. Ustal, która reguła blokuje żądanie, i uzgodnij minimalny potrzebny dostęp."
        ]
      },
      {
        "id": "compare",
        "title": "5. Wykonaj jedno bezpieczne porównanie",
        "paragraphs": [
          "Jeśli API udostępnia endpoint tylko do odczytu, na przykład profil bieżącego użytkownika lub sprawdzenie dostępu, użyj go do żądania kontrolnego. Porównaj metodę, pełny adres, nagłówki, parametry query i wymagany scope z dokumentacją. Nie testuj uwierzytelniania przez POST, który tworzy zamówienie, wysyła wiadomość lub zmienia dane produkcyjne.",
          "Jeżeli to samo żądanie z tymi samymi uprawnieniami nie działa także poza n8n, przyczyna prawdopodobnie leży w kluczu, koncie, endpoincie lub polityce dostawcy. Jeśli żądanie kontrolne działa w innym kliencie, porównaj sposób użycia credential w n8n, credential wybrany w węźle, wersję węzła i faktyczny host. Porównuj konfigurację, a nie wartości sekretów, i nie wklejaj tokenów na czacie."
        ]
      },
      {
        "id": "retries",
        "title": "6. Nie ukrywaj 401/403 automatycznymi ponowieniami",
        "paragraphs": [
          "Ponowienie żądania z tym samym nieprawidłowym kluczem nie nada nowych uprawnień ani nie poprawi błędnego nagłówka. Najpierw usuń przyczynę, a dopiero potem wykonaj jedno żądanie kontrolne. Nie włączaj Never Error jako sposobu na „naprawę” błędu: ta opcja pozwala węzłowi zwrócić sukces niezależnie od kodu HTTP. Jeśli używasz jej w osobnej gałęzi diagnostycznej, następny krok musi jawnie sprawdzać status code, zamiast traktować każdą odpowiedź jako sukces.",
          "Nie myl też 401/403 z 429. Odpowiedź 429 oznacza ograniczenie częstotliwości żądań i wymaga osobnej kontroli tempa. To inny problem niż uwierzytelnianie. Nie konfiguruj długich pętli Retry On Fail, dopóki nie wiadomo, czy ponowienie może zmienić wynik."
        ]
      },
      {
        "id": "acceptance",
        "title": "7. Kryteria odbioru integracji",
        "paragraphs": [
          "Przed odbiorem sprawdź, czy endpoint i środowisko są opisane; typ credential jest zgodny z dokumentacją API; testowe żądanie read-only działa; uprawnienia i scopes ograniczono do potrzebnego zasobu; sekrety nie trafiają do logów ani zrzutów ekranu; a błędna odpowiedź nie uruchamia kolejnych zapisów lub wiadomości. Osobno uzgodnij bezpieczny test i sposób odzyskiwania po błędzie dla operacji produkcyjnych.",
          "Jeśli API nie ma czytelnego endpointu read-only albo odpowiedź pochodzi z WAF lub proxy, zapisz to jako osobną blokadę. Nie obiecuj, że wymiana klucza rozwiąże każdy błąd 403. Dobra integracja wymaga nie tylko zielonych wykonań, lecz także kontroli dostępu, użytecznej diagnostyki i bezpiecznego zachowania w razie odmowy."
        ]
      }
    ]
  }
};
