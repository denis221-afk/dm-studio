
import { blogPosts, readingMinutes, postTranslationKeys } from "../src/data/blog.js";
import blogLocales from "../src/i18n/blog.js";
import { caseVisual } from "./case-templates.mjs";
export const escape = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const text = (key,language) => '<span data-i18n="' + key + '">' + escape(blogLocales[language].ui[key]) + '</span>';
function dateLabel(post,language) {
  return new Intl.DateTimeFormat({ua:"uk-UA",en:"en-GB",pl:"pl-PL"}[language],{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(post.date + "T12:00:00Z"));
}
function metadata(post,language) {
  return '<div class="blog-meta"><span data-i18n="' + postTranslationKeys(post).category + '">' + escape(post[language].category) + '</span><time datetime="' + post.date + '" data-i18n="' + postTranslationKeys(post).date + '">' + escape(dateLabel(post,language)) + '</time><span data-i18n="' + postTranslationKeys(post).reading + '">' + readingMinutes(post,language) + ' ' + escape(blogLocales[language].ui.blogMinutes) + '</span></div>';
}
function cover(base,language) {
  return caseVisual({type:"nfc"},base);
}
export function blogCard(post,base,language) {
  const markup = blogCardBody(post,base,language);
  return post.serviceSlug ? markup.replace(cover(base,language), '<img src="'+base+post.image+'" alt="" width="1200" height="630" loading="lazy">') : markup;
}
function blogCardBody(post,base,language) {
  const home = base + (language === "ua" ? "" : language + "/");
  const content = post[language];
  return '<article class="blog-card"><a class="blog-card__link" href="' + home + 'blog/' + post.slug + '/" data-locale-href="blog/' + post.slug + '/"><div class="blog-card__image">' + cover(base,language) + '</div><div class="blog-card__copy">' + metadata(post,language) + '<h3 data-i18n="' + postTranslationKeys(post).title + '">' + escape(content.title) + '</h3><p data-i18n="' + postTranslationKeys(post).description + '">' + escape(content.description) + '</p><span class="blog-read">' + text("blogRead",language) + '<span aria-hidden="true">↗</span></span></div></a></article>';
}
export function blogPreview(base="%BASE_URL%",language="ua") {
  const home = base + (language === "ua" ? "" : language + "/");
  return '<section class="blog-preview container" id="blog" aria-labelledby="blog-preview-title"><header class="blog-section-header"><div><p class="eyebrow">' + text("blogEyebrow",language) + '</p><h2 id="blog-preview-title">' + text("blogTitle",language) + '<br><span>' + text("blogAccent",language) + '</span></h2><p class="blog-intro">' + text("blogIntro",language) + '</p></div><a class="button button--light" href="' + home + 'blog/" data-locale-href="blog/">' + text("blogAll",language) + ' →</a></header><div class="blog-list">' + blogPosts.slice(0,3).map(post=>blogCard(post,base,language)).join("") + '</div></section>';
}
export function blogOverview(base,language) {
  const home = base + (language === "ua" ? "" : language + "/");
  return '<div class="blog-page container" data-blog-page="index"><nav class="case-breadcrumb" aria-label="Breadcrumb"><a href="' + home + '" data-locale-href="">' + (language==="ua"?"Головна":language==="en"?"Home":"Strona główna") + '</a><span aria-hidden="true">/</span><span aria-current="page">' + text("navBlog",language) + '</span></nav><header class="blog-section-header"><div><p class="eyebrow">' + text("blogEyebrow",language) + '</p><h1>' + text("blogTitle",language) + '<br><span>' + text("blogAccent",language) + '</span></h1><p class="blog-intro">' + text("blogIntro",language) + '</p></div></header><div class="blog-list">' + blogPosts.map(post=>blogCard(post,base,language)).join("") + '</div></div>';
}
export function blogArticle(post,base,language) {
  let markup = blogArticleBody(post,base,language);
  if (!post.serviceSlug) return markup;
  const home = base + (language === 'ua' ? '' : language+'/');
  if(post.cacheGuide){
    const copy=post[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/elementor-image-sizing/">'+escape(copy.relatedLabel)+' ↗</a></p><p><a href="'+home+'blog/wordpress-change-brief/">'+escape(copy.briefLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://elementor.com/help/changes-dont-appear-online/">Elementor: changes do not appear online</a> · <a href="https://elementor.com/help/regenerate-css-data/">Elementor: Clear Files &amp; Data</a> · <a href="https://elementor.com/help/custom-css-not-working/">Elementor: Custom CSS troubleshooting</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if (post.imageGuide) {
    const copy = post[language];
    markup = markup.replace(cover(base,language), '<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption));
    const missingCaseStart = markup.indexOf('<a class="button button--dark" href="'+home+'cases/undefined/');
    if (missingCaseStart >= 0) {
      const missingCaseEnd = markup.indexOf('</a>', missingCaseStart) + 4;
      if (missingCaseEnd >= 4) markup = markup.slice(0, missingCaseStart) + markup.slice(missingCaseEnd);
    }
    const links = '<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/wordpress-change-brief/">'+escape(copy.relatedLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://developer.wordpress.org/apis/responsive-images/">WordPress: responsive images</a> · <a href="https://make.wordpress.org/core/2021/06/07/wordpress-5-8-adds-webp-support/">WordPress: WebP support</a> · <a href="https://make.wordpress.org/core/2024/02/23/wordpress-6-5-adds-avif-support/">WordPress: AVIF support</a> · <a href="https://elementor.com/help/image-loading-optimization/">Elementor: image loading</a> · <a href="https://web.dev/articles/optimize-lcp">web.dev: LCP</a> · <a href="https://web.dev/articles/optimize-cls">web.dev: CLS</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if (post.guide) {
    const copy = post[language];
    markup = markup.replace(cover(base,language), '<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links = '<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/">n8n Docs: Webhook</a> · <a href="https://docs.n8n.io/flow-logic/error-handling/">n8n Docs: Error handling</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if(post.credentialsGuide){
    const copy=post[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const labels={ua:['Створення Credentials','Ключ шифрування self-hosted','Чекліст безпеки self-hosted','Зовнішні сховища секретів'],en:['Create and edit credentials','Custom encryption key','Self-hosted security checklist','External secret stores'],pl:['Tworzenie credentials','Klucz szyfrujący self-hosted','Lista bezpieczeństwa self-hosted','Zewnętrzne sejfy sekretów']}[language];
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/n8n-api-rate-limit-429/">'+escape(copy.relatedLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://docs.n8n.io/build/understand-workflows/create-and-edit-credentials/">'+labels[0]+'</a> · <a href="https://docs.n8n.io/deploy/host-n8n/configure-n8n/basic-configuration/configuration-examples/set-a-custom-encryption-key/">'+labels[1]+'</a> · <a href="https://docs.n8n.io/deploy/host-n8n/configure-n8n/security/security-checklist/">'+labels[2]+'</a> · <a href="https://docs.n8n.io/administer/manage-credentials/use-external-secret-stores/">'+labels[3]+'</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if(post.rateLimitGuide){
    const copy=post[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/n8n-webhook-404/">'+escape(copy.relatedLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://docs.n8n.io/integrations/builtin/handle-rate-limits/">n8n Docs: Handle rate limits</a> · <a href="https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/common-issues/">n8n Docs: HTTP Request issues</a> · <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After">MDN: Retry-After</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if(post.paginationGuide){
    const copy=post[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/n8n-api-rate-limit-429/">'+escape(copy.relatedLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://docs.n8n.io/build/code-in-n8n/cookbook/http-request-node/pagination/">n8n Docs: Pagination</a> · <a href="https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/">n8n Docs: HTTP Request</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if(post.breakpointGuide){
    const copy=post[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">')
      .replace(text('blogCoverCaption',language),escape(copy.coverCaption))
      .replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(copy.serviceLabel)+' ↗</a></p><p><a href="'+home+'blog/wordpress-change-brief/#mobile-horizontal-scroll">'+escape(copy.relatedLabel)+' ↗</a></p><h2>'+escape(copy.sourceLabel)+'</h2><p><a href="https://elementor.com/help/mobile-editing/">Elementor: responsive editing</a> · <a href="https://elementor.com/help/responsive-design-using-containers/">Elementor: responsive containers</a> · <a href="https://elementor.com/help/inherited-responsive-values/">Elementor: inherited responsive values</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  if(post.editorial){
    const labels={ua:['Ілюстрація передачі даних із форми','Автоматизація заявок та інтеграції','Telegram-боти з меню та питаннями','Офіційна документація Telegram'],en:['Illustration of form data delivery','Enquiry automation and integrations','Telegram bots with menus and questions','Official Telegram documentation'],pl:['Ilustracja przekazywania danych formularza','Automatyzacja zgłoszeń i integracje','Boty Telegram z menu i pytaniami','Oficjalna dokumentacja Telegrama']}[language];
    markup=markup.replace(cover(base,language),'<img src="'+base+post.image+'" alt="" width="1200" height="630">').replace(text('blogCoverCaption',language),escape(labels[0]));
    markup=markup.replace(/<a class="button button--dark" href="[^"]*cases\/undefined\/[\s\S]*?<\/a>/,'');
    const links='<section class="blog-cta"><div><p><a href="'+home+'services/business-automation/">'+escape(labels[1])+' ↗</a></p><p><a href="'+home+'services/telegram-bots/">'+escape(labels[2])+' ↗</a></p><p><a href="https://core.telegram.org/bots/api#sendmessage">'+escape(labels[3])+'</a></p><p><a href="https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/append">Google Sheets API: append</a></p></div></section>';
    return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
  }
  const labels = {ua:['Нейтральна ілюстрація списку правок','Доопрацювання WordPress та Elementor','Офіційні джерела'],en:['Illustration of a change checklist','WordPress and Elementor improvements','Official sources'],pl:['Ilustracja listy poprawek','Poprawki WordPress i Elementor','Oficjalne źródła']}[language];
  markup = markup.replace(cover(base,language), '<img src="'+base+post.image+'" alt="" width="1200" height="630">').replace(text('blogCoverCaption',language),escape(labels[0]));
  const links = '<section class="blog-cta"><a href="'+home+'services/'+post.serviceSlug+'/">'+escape(labels[1])+' ↗</a><div><h2>'+escape(labels[2])+'</h2><p><a href="https://wordpress.org/documentation/article/updating-wordpress/">WordPress: updates</a> · <a href="https://elementor.com/help/responsive-editing/">Elementor: responsive editing</a> · <a href="https://www.w3.org/WAI/WCAG21/Understanding/reflow">W3C: Reflow</a> · <a href="https://elementor.com/help/conditions/">Elementor: display conditions</a></p></div></section>';
  return markup.replace('<section class="blog-cta"',links+'<section class="blog-cta"');
}
function blogArticleBody(post,base,language) {
  const home = base + (language === "ua" ? "" : language + "/");
  const c = post[language];
  return '<article class="blog-article container" data-blog-page="' + post.slug + '"><nav class="case-breadcrumb" aria-label="Breadcrumb"><a href="' + home + 'blog/" data-locale-href="blog/">' + text("blogBack",language) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + escape(c.category) + '</span></nav><header class="blog-article__header">' + metadata(post,language) + '<h1>' + escape(c.title) + '</h1><p class="blog-article__lead">' + escape(c.intro) + '</p><a class="blog-author" href="' + home + 'about/" data-locale-href="about/"><img src="' + base + 'images/denys.webp" alt="" width="48" height="48"><span><strong>' + text("blogAuthor",language) + '</strong><small>' + text("blogAuthorRole",language) + '</small></span></a></header><figure class="blog-cover">' + cover(base,language) + '<figcaption>' + text("blogCoverCaption",language) + '</figcaption></figure><div class="blog-reading"><nav class="blog-toc" aria-labelledby="blog-toc-title"><h2 id="blog-toc-title">' + text("blogToc",language) + '</h2><ol>' + c.sections.map(section=>'<li><a href="#' + section.id + '">' + escape(section.title) + '</a></li>').join("") + '</ol></nav><div class="blog-prose">' + c.sections.map(section=>'<section aria-labelledby="' + section.id + '"><h2 id="' + section.id + '">' + escape(section.title) + '</h2>' + section.paragraphs.map(p=>'<p>' + escape(p) + '</p>').join("") + '</section>').join("") + '<a class="button button--dark" href="' + home + 'cases/' + post.caseSlug + '/" data-locale-href="cases/' + post.caseSlug + '/">' + text("blogCase",language) + ' ↗</a></div></div><section class="blog-cta" aria-labelledby="blog-cta-title"><div><h2 id="blog-cta-title">' + text("blogCta",language) + '</h2><p>' + text("blogCtaText",language) + '</p></div><a class="button button--lime" href="' + home + '#contact" data-locale-href="#contact">' + text("blogDiscuss",language) + ' ↗</a></section></article>';
}
