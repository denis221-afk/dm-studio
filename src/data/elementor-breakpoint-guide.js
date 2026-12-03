export const elementorBreakpointGuide = {
  "slug": "elementor-custom-breakpoints",
  "date": "2026-12-03",
  "image": "images/elementor-breakpoints.svg",
  "serviceSlug": "wordpress-elementor",
  "breakpointGuide": true,
  "ua": {
    "title": "Elementor: коли потрібні додаткові breakpoints",
    "description": "Як зрозуміти, чи потрібен окремий breakpoint в Elementor: перевірка макета, успадкування значень, налаштування й тестування без зайвих точок.",
    "category": "WordPress та Elementor",
    "coverCaption": "Схема адаптивних станів макета на різній ширині екрана",
    "serviceLabel": "Доопрацювання WordPress та Elementor",
    "relatedLabel": "Як перевірити горизонтальне прокручування на мобільному",
    "sourceLabel": "Офіційна документація Elementor",
    "intro": "На ширині ноутбука меню вже не поміщається, але мобільний вигляд ще зарано вмикати? Або картки ламають сітку між планшетом і телефоном? Не додавайте новий breakpoint навмання. Спочатку знайдіть точну ширину, де макет перестає працювати, перевірте успадковані responsive-значення й лише тоді вирішуйте, чи потрібен додатковий діапазон.",
    "sections": [
      {"id":"what-is-breakpoint","title":"1. Що саме змінює breakpoint","paragraphs":[
        "Breakpoint — це межа ширини viewport, на якій адаптивні правила починають діяти для іншого діапазону екранів. В Elementor стандартні орієнтири за замовчуванням — 1024 px для переходу між desktop і tablet та 767 px для tablet і mobile. Але сайт може мати змінені або додаткові точки, тому спершу перевірте фактичні налаштування проєкту.",
        "Breakpoint не робить блок адаптивним сам по собі. Він лише дає змогу змінити конкретні властивості на потрібній ширині: напрям контейнера, ширину, відступи, розмір заголовка, порядок елементів або видимість. Якщо проблема вирішується гнучкою шириною чи перенесенням елементів, окрема точка може бути зайвою."
      ]},
      {"id":"find-the-problem","title":"2. Знайдіть діапазон, де макет ламається","paragraphs":[
        "Відкрийте сторінку в responsive preview та змінюйте ширину поступово. Запишіть не назву пристрою, а конкретну ширину, за якої виникає проблема: наприклад, навігація переноситься на другий рядок, картка стає надто вузькою або кнопка перекриває текст. Перевірте сусідні значення трохи вище й нижче цієї межі.",
        "Огляньте не лише один елемент. Якщо меню не поміщається через довгий текст, додавання breakpoint може замаскувати проблему, але не вирішити її для іншої мови. Якщо контейнер має фіксовану ширину або надмірний padding, спершу перевірте ці властивості. Для зображень окремо оцініть кадрування й пропорції, а не змінюйте весь layout."
      ]},
      {"id":"inheritance","title":"3. Перевірте успадкування responsive-значень","paragraphs":[
        "В Elementor значення для менших екранів часто успадковуються від ширших, якщо ви не задали окреме значення. Наприклад, desktop-розмір заголовка може залишатися на tablet і mobile. У редакторі успадковане значення може відображатися як приглушене. Тому перед додаванням нової точки перевірте, чи не залишилася властивість успадкованою випадково.",
        "Змініть лише ті параметри, які справді потребують іншої поведінки. Для контейнера це може бути напрям Row → Column, для сітки — кількість колонок, для тексту — розмір і ширина рядка. Не копіюйте всі desktop-значення в кожен breakpoint: так зростає кількість ручних налаштувань і ризик неузгодженості."
      ]},
      {"id":"when-add","title":"4. Коли додаткова точка справді виправдана","paragraphs":[
        "Додатковий breakpoint має сенс, коли між стандартними діапазонами є окремий стійкий стан макета. Наприклад, навігація на невеликому ноутбуці ще має залишатися горизонтальною, але на вузькому планшеті вже потрібне компактне меню. Або карткова сітка потребує трьох колонок на широкому планшеті й двох на меншому.",
        "В Elementor додаткові діапазони налаштовуються в Site Settings → Layout → Breakpoints. Перед зміною перевірте, чи ця функція доступна у вашій версії та конфігурації редактора. Не додавайте точки для кожної популярної моделі телефона: ширина viewport змінюється, а список пристроїв швидко застаріває."
      ]},
      {"id":"test-and-accept","title":"5. Як перевірити зміну перед прийманням","paragraphs":[
        "Після налаштування перевірте щонайменше три діапазони: трохи вище breakpoint, трохи нижче нього та наступний менший екран. Окремо перевірте довгі заголовки, кнопки, меню, форми й зображення. Якщо сайт багатомовний, пройдіть найдовші переклади: ширина тексту може змінити момент перенесення.",
        "Критерій приймання простий: у кожному діапазоні немає накладання, обрізаного тексту, випадкового горизонтального скролу чи неочікуваного зникнення важливих елементів; порядок контенту залишається логічним, а CTA доступний. Зафіксуйте перевірені ширини й конкретні елементи, а не пишіть просто «адаптивність виправлена»."
      ]},
      {"id":"limits","title":"6. Чого не варто робити","paragraphs":[
        "Не створюйте десятки breakpoint без вимірюваної причини, не приховуйте важливий контент лише для того, щоб він не ламав макет, і не додавайте глобальний CSS із жорсткими ширинами, не перевіривши вплив на інші сторінки. Якщо проблема виникає в одному шаблоні, зміна глобальних налаштувань може зачепити весь сайт.",
        "Якщо після зміни точки окремі блоки поводяться непослідовно, перевірте їхні успадковані значення, умови відображення шаблону та локальні стилі. Складні зміни краще спочатку перевірити на staging-копії з резервною копією, а вже потім переносити на робочий сайт."
      ]}
    ]
  },
  "en": {
    "title": "Elementor breakpoints: when should you add another one?",
    "description": "Learn when an Elementor layout needs an extra breakpoint: inspect the layout, check inherited responsive values, configure the range and test it.",
    "category": "WordPress & Elementor",
    "coverCaption": "A layout shown across several viewport widths",
    "serviceLabel": "WordPress and Elementor improvements",
    "relatedLabel": "How to check horizontal scrolling on mobile",
    "sourceLabel": "Official Elementor documentation",
    "intro": "Does a menu stop fitting on a small laptop, while the mobile layout still feels too early? Or do cards break between tablet and phone widths? Do not add a breakpoint at random. Find the exact width where the layout stops working, inspect inherited responsive values, and only then decide whether another range is needed.",
    "sections": [
      {"id":"what-is-breakpoint","title":"1. What a breakpoint actually changes","paragraphs":[
        "A breakpoint is a viewport-width boundary where responsive rules start applying to another screen range. Elementor's default reference points are 1024 px between desktop and tablet, and 767 px between tablet and mobile. A site may use edited or additional values, so check the project's actual settings first.",
        "A breakpoint does not make a block responsive by itself. It lets you change specific properties at a given width: container direction, width, spacing, heading size, element order or visibility. If a flexible width or wrapping solves the issue, an extra breakpoint may not be necessary."
      ]},
      {"id":"find-the-problem","title":"2. Find the width range where the layout breaks","paragraphs":[
        "Open the page in responsive preview and change the viewport width gradually. Record the width where the issue appears, rather than naming a device: navigation wraps, a card becomes too narrow or a button overlaps text. Check values just above and below that boundary.",
        "Inspect more than one element. If a menu fails because a label is long, a breakpoint may only hide the issue in one language. If a container has a fixed width or excessive padding, inspect those properties first. For images, check cropping and proportions separately instead of changing the whole layout."
      ]},
      {"id":"inheritance","title":"3. Check inherited responsive values","paragraphs":[
        "In Elementor, settings for smaller screens are often inherited from larger screens unless you set a device-specific value. A desktop heading size, for example, may remain on tablet and mobile. Inherited values can appear muted in the editor, so check whether a property is inherited unintentionally before adding a new breakpoint.",
        "Change only the settings that need different behaviour. A container may need to switch from Row to Column, a grid may need fewer columns, and text may need a smaller size or line width. Avoid copying every desktop value into every breakpoint: it increases manual settings and the chance of inconsistency."
      ]},
      {"id":"when-add","title":"4. When an extra breakpoint is justified","paragraphs":[
        "An extra breakpoint is useful when a stable, distinct layout state exists between the default ranges. For example, navigation may remain horizontal on a small laptop but need a compact menu on a narrow tablet. A card grid may need three columns on a wide tablet and two on a smaller one.",
        "In Elementor, additional ranges are configured under Site Settings → Layout → Breakpoints. Check that the feature is available in your version and editor configuration before changing it. Do not add a breakpoint for every popular phone model: viewport widths vary and device lists quickly become outdated."
      ]},
      {"id":"test-and-accept","title":"5. How to test the change before sign-off","paragraphs":[
        "After changing a breakpoint, test at least three ranges: just above it, just below it and the next smaller screen. Check long headings, buttons, navigation, forms and images. On multilingual sites, test the longest translations because text width can change where wrapping occurs.",
        "A practical acceptance checklist is: no overlap, clipped text, accidental horizontal scrolling or unexpected hiding of important content; the content order remains logical and the CTA stays accessible. Record the tested widths and elements instead of simply saying that responsiveness is fixed."
      ]},
      {"id":"limits","title":"6. What to avoid","paragraphs":[
        "Do not create dozens of breakpoints without a measurable reason, hide important content just to prevent a layout issue, or add global CSS with fixed widths before checking its effect on other pages. A global setting can affect the whole site even when the issue appears in one template.",
        "If blocks behave inconsistently after a breakpoint change, inspect inherited values, template display conditions and local styles. Test complex changes on a staging copy with a backup before applying them to the live site."
      ]}
    ]
  },
  "pl": {
    "title": "Elementor: kiedy warto dodać kolejny breakpoint?",
    "description": "Jak ocenić, czy układ Elementor potrzebuje dodatkowego breakpointu: sprawdź dziedziczenie ustawień, zakres szerokości i testy.",
    "category": "WordPress i Elementor",
    "coverCaption": "Układ strony pokazany przy kilku szerokościach ekranu",
    "serviceLabel": "Poprawki WordPress i Elementor",
    "relatedLabel": "Jak sprawdzić poziome przewijanie na telefonie",
    "sourceLabel": "Oficjalna dokumentacja Elementor",
    "intro": "Menu przestaje mieścić się na mniejszym laptopie, ale układ mobilny jest jeszcze zbyt wczesny? A może karty rozpadają się między szerokością tabletu i telefonu? Nie dodawaj breakpointu na chybił trafił. Najpierw znajdź dokładną szerokość, przy której układ przestaje działać, sprawdź dziedziczone wartości responsywne i dopiero wtedy zdecyduj, czy potrzebny jest dodatkowy zakres.",
    "sections": [
      {"id":"what-is-breakpoint","title":"1. Co zmienia breakpoint","paragraphs":[
        "Breakpoint to granica szerokości viewportu, przy której reguły responsywne zaczynają obowiązywać w innym zakresie ekranów. Domyślne punkty odniesienia w Elementor to 1024 px między desktopem i tabletem oraz 767 px między tabletem i telefonem. Strona może mieć zmienione lub dodatkowe wartości, dlatego najpierw sprawdź jej rzeczywiste ustawienia.",
        "Breakpoint sam w sobie nie czyni elementu responsywnym. Pozwala zmienić konkretne właściwości przy określonej szerokości: kierunek kontenera, szerokość, odstępy, rozmiar nagłówka, kolejność elementów lub widoczność. Jeśli problem rozwiązuje elastyczna szerokość albo zawijanie, dodatkowy punkt może być zbędny."
      ]},
      {"id":"find-the-problem","title":"2. Znajdź zakres, w którym układ się psuje","paragraphs":[
        "Otwórz stronę w podglądzie responsywnym i stopniowo zmieniaj szerokość viewportu. Zapisz szerokość, przy której pojawia się problem, zamiast nazywać urządzenie: menu przechodzi do drugiego wiersza, karta staje się zbyt wąska albo przycisk nachodzi na tekst. Sprawdź wartości nieco powyżej i poniżej tej granicy.",
        "Sprawdź więcej niż jeden element. Jeśli menu nie mieści się przez długą etykietę, breakpoint może tylko ukryć problem w jednym języku. Jeśli kontener ma stałą szerokość lub zbyt duży padding, najpierw sprawdź te właściwości. Przy obrazach osobno oceń kadrowanie i proporcje, zamiast zmieniać cały układ."
      ]},
      {"id":"inheritance","title":"3. Sprawdź dziedziczenie wartości responsywnych","paragraphs":[
        "W Elementor ustawienia dla mniejszych ekranów często są dziedziczone z większych, jeśli nie określisz osobnej wartości dla danego urządzenia. Na przykład rozmiar nagłówka z desktopu może pozostać na tablecie i telefonie. Dziedziczone wartości mogą być w edytorze wyszarzone, dlatego przed dodaniem punktu sprawdź, czy dana właściwość nie jest przypadkowo dziedziczona.",
        "Zmieniaj tylko parametry, które naprawdę wymagają innego zachowania. Kontener może przejść z Row na Column, siatka może potrzebować mniejszej liczby kolumn, a tekst mniejszego rozmiaru lub szerokości wiersza. Nie kopiuj wszystkich wartości desktopowych do każdego breakpointu: zwiększa to liczbę ręcznych ustawień i ryzyko niespójności."
      ]},
      {"id":"when-add","title":"4. Kiedy dodatkowy breakpoint ma uzasadnienie","paragraphs":[
        "Dodatkowy breakpoint ma sens, gdy między domyślnymi zakresami istnieje stabilny, odrębny stan układu. Na przykład na małym laptopie menu może pozostać poziome, a na wąskim tablecie potrzebować kompaktowej wersji. Siatka kart może wymagać trzech kolumn na szerokim tablecie i dwóch na mniejszym.",
        "W Elementor dodatkowe zakresy ustawia się w Site Settings → Layout → Breakpoints. Przed zmianą sprawdź, czy funkcja jest dostępna w używanej wersji i konfiguracji edytora. Nie dodawaj punktu dla każdego popularnego modelu telefonu: szerokości viewportu się różnią, a lista urządzeń szybko się dezaktualizuje."
      ]},
      {"id":"test-and-accept","title":"5. Jak sprawdzić zmianę przed odbiorem","paragraphs":[
        "Po zmianie breakpointu przetestuj co najmniej trzy zakresy: tuż powyżej niego, tuż poniżej i na kolejnym mniejszym ekranie. Sprawdź długie nagłówki, przyciski, nawigację, formularze i obrazy. Na stronie wielojęzycznej przetestuj najdłuższe tłumaczenia, ponieważ szerokość tekstu może zmienić moment zawijania.",
        "Praktyczna lista odbiorowa: brak nakładania elementów, uciętego tekstu, przypadkowego poziomego przewijania i nieoczekiwanego ukrywania ważnych treści; kolejność pozostaje logiczna, a CTA jest dostępne. Zapisz sprawdzone szerokości i elementy zamiast ogólnego stwierdzenia, że responsywność została poprawiona."
      ]},
      {"id":"limits","title":"6. Czego unikać","paragraphs":[
        "Nie twórz dziesiątek breakpointów bez mierzalnego powodu, nie ukrywaj ważnych treści tylko po to, by zamaskować problem i nie dodawaj globalnego CSS ze stałymi szerokościami bez sprawdzenia wpływu na inne strony. Ustawienie globalne może oddziaływać na cały serwis, nawet gdy problem dotyczy jednego szablonu.",
        "Jeśli po zmianie punktu bloki zachowują się niespójnie, sprawdź dziedziczone wartości, warunki wyświetlania szablonu i lokalne style. Złożone zmiany najpierw przetestuj na kopii staging z kopią zapasową, a dopiero potem przenieś na działającą stronę."
      ]}
    ]
  }
};
