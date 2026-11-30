export const elementorCacheGuide = {
  "slug": "elementor-changes-not-showing",
  "date": "2026-11-30",
  "image": "images/elementor-cache-guide.svg",
  "serviceSlug": "wordpress-elementor",
  "cacheGuide": true,
  "ua": {
    "title": "Elementor: зміни не видно на сайті. Перевірка кешу й CSS",
    "description": "Що перевірити, якщо після Update редактор Elementor показує нову версію, а відвідувачі бачать стару: публікацію, CSS-файли, кеш і конфлікти.",
    "category": "WordPress та Elementor",
    "coverCaption": "Схема перевірки змін між редактором Elementor та публічною сторінкою",
    "serviceLabel": "Доопрацювання WordPress та Elementor",
    "relatedLabel": "Як підібрати розмір зображення в Elementor",
    "briefLabel": "Як підготувати список правок для WordPress",
    "sourceLabel": "Офіційні інструкції Elementor",
    "intro": "Натиснули Update в Elementor, у редакторі бачите новий текст або дизайн, а на публічній сторінці лишилася стара версія? Не перевстановлюйте конструктор і не вимикайте всі плагіни навмання. Перевірте послідовно: чи опублікована саме та сторінка, чи оновилися згенеровані CSS-файли Elementor і який шар кешу віддає старий вміст. Почніть із безпечної перевірки, а очищуйте кеш по одному шару.",
    "sections": [
      {
        "id": "page",
        "title": "1. Переконайтеся, що редагуєте правильну сторінку",
        "paragraphs": [
          "Спершу звірте адресу в редакторі з URL, який відкривають відвідувачі. На сайті можуть бути staging і production, кілька мовних версій, дубльована сторінка або шаблон, який застосовується лише до певного типу записів. Перевірте, що натиснули Update або Publish, а не залишили зміни в чернетці чи попередньому перегляді.",
          "Відкрийте саме публічну адресу в приватному вікні без авторизації. Якщо нова версія є лише в редакторі або після входу в WordPress, це ще не доводить, що її бачать звичайні відвідувачі. Для header, footer чи archive template додатково перевірте умови відображення: правильний шаблон може бути збережений, але не призначений потрібній сторінці."
        ]
      },
      {
        "id": "symptom",
        "title": "2. Визначте, що саме залишилося старим",
        "paragraphs": [
          "Якщо текст або блоки не змінилися взагалі, перевіряйте правильність URL, статус публікації та кеш HTML-сторінки. Якщо текст уже новий, але кольори, відступи чи шрифти старі, імовірніше, проблема у CSS: браузер або сервер може віддавати попередній файл стилів.",
          "Порівняйте одну й ту саму адресу в звичайному та приватному вікні. За потреби відкрийте інструменти розробника браузера, вкладку Network, і подивіться, чи завантажується CSS Elementor без помилок 404 або 403. Заголовки на кшталт Age, X-Cache чи CF-Cache-Status можуть підказати, чи відповідь прийшла з кешу. Це діагностика, а не доказ, що проблема саме в одному плагіні."
        ]
      },
      {
        "id": "elementor-files",
        "title": "3. Очистьте згенеровані файли Elementor",
        "paragraphs": [
          "Якщо сторінка опублікована, але її стилі не оновилися, перевірте інструмент Elementor. Перед очищенням зробіть резервну копію сайту або переконайтеся, що хостинг має актуальний backup: Elementor прямо рекомендує це перед операцією Clear Files & Data.",
          "У панелі WordPress відкрийте Elementor → Editor → Home → Tools, знайдіть Clear Files & Data, натисніть кнопку й збережіть зміни. У деяких версіях пункт може бути в Elementor → Tools або в меню Edit with Elementor на самій сторінці. Після очищення відкрийте публічну сторінку ще раз, щоб перевірити, чи стилі згенерувалися заново. Не видаляйте вручну файли з uploads/elementor/css і не запускайте SQL-команди без розуміння наслідків."
        ]
      },
      {
        "id": "cache-layers",
        "title": "4. Очищуйте інші кеші окремо",
        "paragraphs": [
          "Якщо Elementor уже перегенерував файли, але відвідувачі все одно бачать стару версію, перевірте решту шарів у такому порядку: кеш браузера, кеш-плагін WordPress, серверний кеш хостингу, CDN або reverse proxy. Очищуйте по одному шару й після кожного кроку перевіряйте ту саму публічну адресу. Так легше зрозуміти, де саме зберігається стара копія.",
          "Якщо сайт використовує WP Rocket, LiteSpeed Cache, W3 Total Cache, Autoptimize чи інший оптимізатор, назви кнопок і порядок очищення залежать від конкретного плагіна. Не встановлюйте ще один кеш-плагін поверх наявного й не вимикайте всі оптимізації на робочому сайті без плану відкату. Якщо заголовки відповіді показують HIT або великий Age, зверніться до налаштувань відповідного кешу чи хостингу."
        ]
      },
      {
        "id": "css",
        "title": "5. Якщо не працює лише CSS, перевірте його джерело",
        "paragraphs": [
          "Коли проблема лишається після очищення кешу, перевірте Custom CSS: чи закриті фігурні дужки, чи немає пропущеної крапки з комою, чи правильний селектор і чи не перекриває його тема або інший stylesheet. Для Custom CSS у Elementor Pro може бути потрібен префікс selector, який обмежує правило поточним віджетом.",
          "Якщо стилі підключаються окремими файлами, перевірте в Network їхній статус і шлях. Відповідь 404 може означати відсутній файл, а 403 — заборону доступу з боку сервера або захисного правила. Якщо файл не створюється, попросіть хостинг перевірити права запису для wp-content/uploads/elementor/css відповідно до рекомендованого власника та групи. Не встановлюйте права 777.",
          "Elementor також пропонує перевірити CSS Print Method: для діагностики можна тимчасово перемкнути External File та Internal File і порівняти результат. Запишіть початкове значення, робіть це на staging або в узгоджене вікно й поверніть налаштування, якщо тест нічого не змінив."
        ]
      },
      {
        "id": "conflicts",
        "title": "6. Шукайте конфлікт на копії сайту",
        "paragraphs": [
          "Якщо одна сторінка поводиться інакше за решту, можливий конфлікт теми, віджета, оптимізатора або стороннього плагіна. Безпечніше відтворити проблему на staging: тимчасово вимикати по одному необов'язковому плагіну, перевіряти результат і повертати його перед наступним тестом. Так можна локалізувати причину, не залишаючи робочий сайт без важливої функції.",
          "Не вимикайте структурні можливості, на яких побудована сторінка, наприклад Containers або Grid, лише заради експерименту: фронтенд може стати порожнім, хоча в редакторі контент залишиться. Якщо проблема з'явилася після оновлення, зафіксуйте версії WordPress, Elementor, теми та плагінів і порівняйте їх із резервною копією до оновлення."
        ]
      },
      {
        "id": "checklist",
        "title": "7. Короткий чек-лист перед завершенням",
        "paragraphs": [
          "Перевірте одну й ту саму публічну адресу без входу в адмінку; переконайтеся, що сторінка опублікована й шаблон призначений правильно; визначте, застарів HTML чи CSS; очистьте Elementor Files & Data та кеші окремо; перевірте, що CSS-файли завантажуються без 403/404; після зміни протестуйте desktop, tablet і mobile. Збережіть короткий запис: що було причиною, який шар очищено й яке налаштування змінено.",
          "Якщо після цих кроків проблема повертається, не варто щоразу просто натискати Update. Потрібно знайти, хто перезаписує або блокує згенеровані стилі: оптимізатор, тема, сервер, CDN чи права на файли. Для таких перевірок важливі backup, staging і можливість повернути зміну без простою."
        ]
      }
    ]
  },
  "en": {
    "title": "Elementor changes not showing live: check CSS and cache",
    "description": "What to check when the Elementor editor shows new content but visitors see the old version: publishing, generated CSS, cache layers and conflicts.",
    "category": "WordPress & Elementor",
    "coverCaption": "A diagram for checking changes between the Elementor editor and the public page",
    "serviceLabel": "WordPress and Elementor improvements",
    "relatedLabel": "How to choose image sizes in Elementor",
    "briefLabel": "How to prepare a WordPress change brief",
    "sourceLabel": "Official Elementor guidance",
    "intro": "You click Update in Elementor, see the new text or design in the editor, but the public page still shows the old version. Do not reinstall the builder or disable every plugin at random. Check the sequence: whether the correct page is published, whether Elementor's generated CSS has been refreshed, and which cache layer is serving the old content. Start with a safe check and clear one cache layer at a time.",
    "sections": [
      {
        "id": "page",
        "title": "1. Make sure you edited the correct page",
        "paragraphs": [
          "First, compare the address in the editor with the URL visitors open. A site may have staging and production environments, several language versions, duplicate pages or a template that applies only to a certain content type. Confirm that you clicked Update or Publish and did not leave the changes in a draft or preview.",
          "Open the exact public URL in a private window while logged out of WordPress. Seeing the new version only in the editor or after signing in does not prove that ordinary visitors can see it. For a header, footer or archive template, also check its display conditions: the template may be saved but not assigned to the page you are testing."
        ]
      },
      {
        "id": "symptom",
        "title": "2. Identify what is still outdated",
        "paragraphs": [
          "If the text or blocks have not changed at all, check the URL, publication status and page HTML cache. If the text is new but colours, spacing or fonts are old, the issue is more likely to involve CSS: the browser or server may still be serving an earlier stylesheet.",
          "Compare the same URL in a regular and private window. If needed, open browser developer tools, go to Network and check whether Elementor CSS loads without 404 or 403 errors. Response headers such as Age, X-Cache or CF-Cache-Status can help identify a cached response. This is a diagnostic clue, not proof that one particular plugin is responsible."
        ]
      },
      {
        "id": "elementor-files",
        "title": "3. Clear Elementor's generated files",
        "paragraphs": [
          "If the page is published but its styles have not updated, check Elementor's maintenance tool. Before clearing files, make a site backup or confirm that your host has a recent backup: Elementor explicitly recommends this before using Clear Files & Data.",
          "In WordPress, open Elementor → Editor → Home → Tools, find Clear Files & Data, run it and save the changes. Depending on the version, the item may appear under Elementor → Tools or in the Edit with Elementor toolbar on the page. Reopen the public page and check whether the styles are generated again. Do not manually delete files from uploads/elementor/css or run SQL commands unless you understand the consequences."
        ]
      },
      {
        "id": "cache-layers",
        "title": "4. Clear other cache layers separately",
        "paragraphs": [
          "If Elementor has refreshed its files but visitors still see the old version, check the remaining layers in order: browser cache, WordPress cache plugin, hosting or server cache, then CDN or reverse proxy. Clear one layer at a time and retest the same public URL after each step. This makes it easier to identify where the stale copy is stored.",
          "If the site uses WP Rocket, LiteSpeed Cache, W3 Total Cache, Autoptimize or another optimizer, the button names and purge order depend on that plugin. Do not install a second full-page cache on top of the existing one or disable every optimization on a live site without a rollback plan. If response headers show HIT or a large Age value, inspect the corresponding cache or ask the hosting provider."
        ]
      },
      {
        "id": "css",
        "title": "5. If only CSS is wrong, inspect its source",
        "paragraphs": [
          "If the issue remains after clearing caches, check Custom CSS: closing braces, semicolons, selector names and whether the theme or another stylesheet overrides the rule. Elementor Pro Custom CSS may require the selector prefix to scope a rule to the current widget.",
          "If styles are loaded from separate files, inspect their status and path in Network. A 404 may mean the file is missing; a 403 may indicate that the server or a security rule blocks access. If the file is not generated, ask your host to check write permissions for wp-content/uploads/elementor/css using the recommended owner and group. Do not set permissions to 777.",
          "Elementor also suggests checking CSS Print Method. As a diagnostic, you can temporarily compare External File and Internal File. Record the original setting, do this on staging or in an agreed maintenance window, and restore it if the test makes no difference."
        ]
      },
      {
        "id": "conflicts",
        "title": "6. Look for conflicts on a staging copy",
        "paragraphs": [
          "If only one page behaves differently, a theme, widget, optimizer or third-party plugin may be involved. It is safer to reproduce the issue on staging: disable one non-essential plugin at a time, test the result and restore it before the next test. This helps isolate the cause without leaving the production site without an important feature.",
          "Do not disable structural features that the page relies on, such as Containers or Grid, just to experiment: the front end may become blank even though the content remains in the editor. If the problem began after an update, record the WordPress, Elementor, theme and plugin versions and compare them with a backup from before the update."
        ]
      },
      {
        "id": "checklist",
        "title": "7. A short checklist before closing the issue",
        "paragraphs": [
          "Check the same public URL while logged out; confirm that the page is published and the template is assigned correctly; identify whether HTML or CSS is outdated; clear Elementor Files & Data and other caches separately; verify that CSS files load without 403/404 errors; then test desktop, tablet and mobile layouts. Keep a short note of the cause, the cache layer cleared and the setting changed.",
          "If the problem returns, repeatedly clicking Update is not a fix. Find what is replacing or blocking the generated styles: an optimizer, theme, server, CDN or file permissions. These checks need a backup, a staging copy and a way to roll back without downtime."
        ]
      }
    ]
  },
  "pl": {
    "title": "Zmiany w Elementorze nie są widoczne: sprawdź CSS i cache",
    "description": "Co sprawdzić, gdy edytor Elementor pokazuje nową wersję, a odwiedzający widzą starą: publikację, wygenerowane CSS, warstwy cache i konflikty.",
    "category": "WordPress i Elementor",
    "coverCaption": "Schemat sprawdzania zmian między edytorem Elementor a publiczną stroną",
    "serviceLabel": "Poprawki WordPress i Elementor",
    "relatedLabel": "Jak dobrać rozmiar obrazów w Elementorze",
    "briefLabel": "Jak przygotować listę poprawek WordPress",
    "sourceLabel": "Oficjalne wskazówki Elementora",
    "intro": "Klikasz Update w Elementorze, widzisz nowy tekst lub projekt w edytorze, ale publiczna strona nadal pokazuje starą wersję. Nie instaluj ponownie kreatora i nie wyłączaj wszystkich wtyczek na chybił trafił. Sprawdź kolejno: czy opublikowano właściwą stronę, czy odświeżono wygenerowane pliki CSS Elementora i która warstwa cache podaje starą treść. Zacznij od bezpiecznej kontroli i czyść jedną warstwę naraz.",
    "sections": [
      {
        "id": "page",
        "title": "1. Upewnij się, że edytujesz właściwą stronę",
        "paragraphs": [
          "Najpierw porównaj adres w edytorze z URL otwieranym przez odwiedzających. Witryna może mieć środowisko staging i production, kilka wersji językowych, zduplikowane strony albo szablon przypisany tylko do określonego typu treści. Sprawdź, czy kliknięto Update lub Publish, a zmiany nie pozostały w wersji roboczej albo podglądzie.",
          "Otwórz dokładny publiczny adres w prywatnym oknie, bez logowania do WordPressa. Nowa wersja widoczna tylko w edytorze lub po zalogowaniu nie oznacza, że widzą ją zwykli odwiedzający. W przypadku nagłówka, stopki lub szablonu archiwum sprawdź też warunki wyświetlania: szablon może być zapisany, ale nieprzypisany do testowanej strony."
        ]
      },
      {
        "id": "symptom",
        "title": "2. Ustal, co dokładnie pozostało nieaktualne",
        "paragraphs": [
          "Jeśli tekst lub bloki w ogóle się nie zmieniły, sprawdź URL, status publikacji i cache HTML strony. Jeśli tekst jest nowy, ale kolory, odstępy lub fonty są stare, problem prawdopodobnie dotyczy CSS: przeglądarka albo serwer może nadal podawać wcześniejszy arkusz stylów.",
          "Porównaj ten sam adres w zwykłym i prywatnym oknie. W razie potrzeby otwórz narzędzia deweloperskie przeglądarki, kartę Network i sprawdź, czy CSS Elementora ładuje się bez błędów 404 lub 403. Nagłówki odpowiedzi, takie jak Age, X-Cache lub CF-Cache-Status, mogą pomóc wykryć odpowiedź z cache. To wskazówka diagnostyczna, a nie dowód winy konkretnej wtyczki."
        ]
      },
      {
        "id": "elementor-files",
        "title": "3. Wyczyść wygenerowane pliki Elementora",
        "paragraphs": [
          "Jeśli strona jest opublikowana, ale jej style się nie odświeżyły, sprawdź narzędzie Elementora. Przed czyszczeniem plików wykonaj kopię zapasową witryny albo upewnij się, że hosting ma aktualny backup: Elementor wyraźnie zaleca to przed użyciem Clear Files & Data.",
          "W panelu WordPress otwórz Elementor → Editor → Home → Tools, znajdź Clear Files & Data, uruchom tę operację i zapisz zmiany. Zależnie od wersji pozycja może znajdować się w Elementor → Tools albo w pasku Edit with Elementor na stronie. Otwórz ponownie publiczny adres i sprawdź, czy style zostały wygenerowane ponownie. Nie usuwaj ręcznie plików z uploads/elementor/css ani nie uruchamiaj zapytań SQL bez znajomości skutków."
        ]
      },
      {
        "id": "cache-layers",
        "title": "4. Czyść pozostałe warstwy cache osobno",
        "paragraphs": [
          "Jeśli Elementor odświeżył pliki, ale odwiedzający nadal widzą starą wersję, sprawdź kolejne warstwy w tej kolejności: cache przeglądarki, wtyczka cache WordPress, cache hostingu lub serwera, a na końcu CDN albo reverse proxy. Czyść jedną warstwę naraz i po każdym kroku sprawdzaj ten sam publiczny adres. Dzięki temu łatwiej ustalić, gdzie przechowywana jest stara kopia.",
          "Jeśli witryna korzysta z WP Rocket, LiteSpeed Cache, W3 Total Cache, Autoptimize lub innego optymalizatora, nazwy przycisków i kolejność czyszczenia zależą od danej wtyczki. Nie instaluj drugiej wtyczki pełnego cache na istniejącej i nie wyłączaj wszystkich optymalizacji na działającej stronie bez planu wycofania zmian. Jeśli nagłówki odpowiedzi pokazują HIT lub dużą wartość Age, sprawdź odpowiedni cache albo skontaktuj się z hostingiem."
        ]
      },
      {
        "id": "css",
        "title": "5. Jeśli problem dotyczy tylko CSS, sprawdź jego źródło",
        "paragraphs": [
          "Jeśli problem pozostaje po wyczyszczeniu cache, sprawdź Custom CSS: zamknięcie nawiasów klamrowych, średniki, nazwy selektorów i to, czy motyw albo inny arkusz stylów nie nadpisuje reguły. Custom CSS w Elementor Pro może wymagać prefiksu selector, który ogranicza regułę do bieżącego widgetu.",
          "Jeśli style są ładowane z osobnych plików, sprawdź ich status i ścieżkę w Network. Odpowiedź 404 może oznaczać brak pliku, a 403 — blokadę po stronie serwera lub reguły bezpieczeństwa. Jeśli plik nie jest generowany, poproś hosting o sprawdzenie praw zapisu do wp-content/uploads/elementor/css zgodnie z zalecanym właścicielem i grupą. Nie ustawiaj uprawnień 777.",
          "Elementor zaleca również sprawdzenie CSS Print Method. W ramach diagnostyki możesz tymczasowo porównać External File i Internal File. Zapisz pierwotne ustawienie, wykonaj test na staging lub w uzgodnionym oknie serwisowym i przywróć je, jeśli niczego nie zmieni."
        ]
      },
      {
        "id": "conflicts",
        "title": "6. Szukaj konfliktów na kopii staging",
        "paragraphs": [
          "Jeśli inaczej zachowuje się tylko jedna strona, problem może powodować motyw, widget, optymalizator lub zewnętrzna wtyczka. Bezpieczniej odtworzyć problem na staging: wyłączać po jednej nieistotnej wtyczce, sprawdzać wynik i przywracać ją przed następnym testem. Dzięki temu można znaleźć przyczynę bez pozbawiania działającej witryny ważnej funkcji.",
          "Nie wyłączaj funkcji strukturalnych, na których opiera się strona, takich jak Containers lub Grid, tylko po to, by poeksperymentować: frontend może stać się pusty, mimo że treść nadal będzie widoczna w edytorze. Jeśli problem pojawił się po aktualizacji, zapisz wersje WordPressa, Elementora, motywu i wtyczek oraz porównaj je z kopią sprzed aktualizacji."
        ]
      },
      {
        "id": "checklist",
        "title": "7. Krótka lista kontrolna przed zamknięciem problemu",
        "paragraphs": [
          "Sprawdź ten sam publiczny adres bez logowania; upewnij się, że strona jest opublikowana, a szablon prawidłowo przypisany; ustal, czy nieaktualny jest HTML czy CSS; wyczyść Elementor Files & Data i pozostałe cache osobno; sprawdź, czy pliki CSS ładują się bez błędów 403/404; na koniec przetestuj desktop, tablet i mobile. Zapisz krótko przyczynę, wyczyszczoną warstwę cache i zmienione ustawienie.",
          "Jeśli problem wraca, samo ponowne kliknięcie Update nie jest rozwiązaniem. Trzeba ustalić, co nadpisuje lub blokuje wygenerowane style: optymalizator, motyw, serwer, CDN czy uprawnienia do plików. Takie sprawdzenie wymaga kopii zapasowej, staging i możliwości wycofania zmiany bez przestoju."
        ]
      }
    ]
  }
};
