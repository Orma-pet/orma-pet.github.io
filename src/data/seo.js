// ============================================================================
// Testi e dati per i motori di ricerca e per le anteprime dei link condivisi.
// Stanno qui, lingua per lingua, per non spargere ritocchi nei file grandi.
// ============================================================================

import { testo, urlPagina } from './site.js';

/// Il codice completo di ogni lingua: serve a og:locale (it_IT) e a
/// inLanguage nei dati strutturati (it-IT).
export const LOCALI = {
  it: 'it-IT', en: 'en-US', cs: 'cs-CZ', da: 'da-DK', de: 'de-DE',
  el: 'el-GR', es: 'es-ES', fr: 'fr-FR', hr: 'hr-HR', hu: 'hu-HU',
  nl: 'nl-NL', pl: 'pl-PL', pt: 'pt-PT', ro: 'ro-RO', sv: 'sv-SE',
};

/// L'indirizzo di una guida in una lingua. Lo slug e' quello della lingua se
/// esiste, altrimenti quello inglese. Lo usano la pagina (hreflang) e la
/// mappa del sito: se divergessero, Google scarterebbe entrambi.
export const percorsoGuida = (guida, lang) =>
  `${urlPagina('guides', lang)}${testo(guida.slug, lang)}/`;

/// Quando le guide sono state pubblicate e l'ultima volta che sono cambiate
/// (dalla cronologia di git: la build su GitHub non la vede).
export const DATE_GUIDE = { pubblicata: '2026-07-14', aggiornata: '2026-08-25' };

/// Piccole parole dell'interfaccia che esistevano solo in italiano e inglese.
export const PAROLE = {
  it: { apriMenu: 'Apri il menu', navigazione: 'Navigazione principale', titolare: 'Titolare', perTutti: 'Per tutti', inBreve: 'In breve', guide: 'Guide', fotoAnimali: 'Tanti animali domestici insieme: cane, gatto, cavallo, pappagallo, coniglio e altri' },
  en: { apriMenu: 'Open menu', navigazione: 'Main navigation', titolare: 'Owner', perTutti: 'For everyone', inBreve: 'In short', guide: 'Guides', fotoAnimali: 'Many pets together: dog, cat, horse, parrot, rabbit and more' },
  cs: { apriMenu: 'Otevřít nabídku', navigazione: 'Hlavní navigace', titolare: 'Provozovatel', perTutti: 'Pro všechny', inBreve: 'Ve zkratce', guide: 'Průvodci', fotoAnimali: 'Mnoho mazlíčků pohromadě: pes, kočka, kůň, papoušek, králík a další' },
  da: { apriMenu: 'Åbn menuen', navigazione: 'Hovednavigation', titolare: 'Indehaver', perTutti: 'For alle', inBreve: 'Kort sagt', guide: 'Guides', fotoAnimali: 'Mange kæledyr samlet: hund, kat, hest, papegøje, kanin og flere' },
  de: { apriMenu: 'Menü öffnen', navigazione: 'Hauptnavigation', titolare: 'Betreiber', perTutti: 'Für alle', inBreve: 'Kurz gesagt', guide: 'Ratgeber', fotoAnimali: 'Viele Haustiere zusammen: Hund, Katze, Pferd, Papagei, Kaninchen und mehr' },
  el: { apriMenu: 'Άνοιγμα μενού', navigazione: 'Κύρια πλοήγηση', titolare: 'Υπεύθυνος', perTutti: 'Για όλους', inBreve: 'Με λίγα λόγια', guide: 'Οδηγοί', fotoAnimali: 'Πολλά κατοικίδια μαζί: σκύλος, γάτα, άλογο, παπαγάλος, κουνέλι και άλλα' },
  es: { apriMenu: 'Abrir el menú', navigazione: 'Navegación principal', titolare: 'Titular', perTutti: 'Para todos', inBreve: 'En resumen', guide: 'Guías', fotoAnimali: 'Muchas mascotas juntas: perro, gato, caballo, loro, conejo y más' },
  fr: { apriMenu: 'Ouvrir le menu', navigazione: 'Navigation principale', titolare: 'Éditeur', perTutti: 'Pour tous', inBreve: 'En bref', guide: 'Guides', fotoAnimali: 'De nombreux animaux de compagnie réunis : chien, chat, cheval, perroquet, lapin et d’autres' },
  hr: { apriMenu: 'Otvori izbornik', navigazione: 'Glavna navigacija', titolare: 'Vlasnik', perTutti: 'Za sve', inBreve: 'Ukratko', guide: 'Vodiči', fotoAnimali: 'Mnogo ljubimaca zajedno: pas, mačka, konj, papiga, zec i drugi' },
  hu: { apriMenu: 'Menü megnyitása', navigazione: 'Fő navigáció', titolare: 'Üzemeltető', perTutti: 'Mindenkinek', inBreve: 'Röviden', guide: 'Útmutatók', fotoAnimali: 'Sok házi kedvenc együtt: kutya, macska, ló, papagáj, nyúl és mások' },
  nl: { apriMenu: 'Menu openen', navigazione: 'Hoofdnavigatie', titolare: 'Eigenaar', perTutti: 'Voor iedereen', inBreve: 'In het kort', guide: 'Gidsen', fotoAnimali: 'Veel huisdieren samen: hond, kat, paard, papegaai, konijn en meer' },
  pl: { apriMenu: 'Otwórz menu', navigazione: 'Główna nawigacja', titolare: 'Właściciel', perTutti: 'Dla wszystkich', inBreve: 'W skrócie', guide: 'Poradniki', fotoAnimali: 'Wiele zwierząt domowych razem: pies, kot, koń, papuga, królik i inne' },
  pt: { apriMenu: 'Abrir o menu', navigazione: 'Navegação principal', titolare: 'Responsável', perTutti: 'Para todos', inBreve: 'Em resumo', guide: 'Guias', fotoAnimali: 'Muitos animais de estimação juntos: cão, gato, cavalo, papagaio, coelho e mais' },
  ro: { apriMenu: 'Deschide meniul', navigazione: 'Navigare principală', titolare: 'Titular', perTutti: 'Pentru toți', inBreve: 'Pe scurt', guide: 'Ghiduri', fotoAnimali: 'Multe animale de companie împreună: câine, pisică, cal, papagal, iepure și altele' },
  sv: { apriMenu: 'Öppna menyn', navigazione: 'Huvudnavigering', titolare: 'Innehavare', perTutti: 'För alla', inBreve: 'Kort sagt', guide: 'Guider', fotoAnimali: 'Många husdjur tillsammans: hund, katt, häst, papegoja, kanin och fler' },
};

/// L'anteprima di un annuncio condiviso (/pet?id=…). La stessa per smarriti,
/// trovati e adozioni: la pagina non sa quale sia finche' non gira nel browser.
export const CONDIVIDI = {
  it: { titolo: 'Un animale cerca casa: guarda la scheda', testo: 'Smarrito, trovato o in adozione: apri la scheda su Orma, guarda le foto e aiuta condividendo.' },
  en: { titolo: 'A pet is looking for home: see the report', testo: 'Lost, found or up for adoption: open it on Orma, see the photos and help by sharing.' },
  cs: { titolo: 'Zvíře hledá domov: podívejte se na inzerát', testo: 'Ztracené, nalezené nebo k adopci: otevřete ho v Ormě, prohlédněte si fotky a pomozte sdílením.' },
  da: { titolo: 'Et dyr søger hjem: se opslaget', testo: 'Forsvundet, fundet eller til adoption: åbn det på Orma, se billederne, og hjælp ved at dele.' },
  de: { titolo: 'Ein Tier sucht sein Zuhause: zum Eintrag', testo: 'Vermisst, gefunden oder zur Vermittlung: Öffne den Eintrag auf Orma, sieh dir die Fotos an und hilf, indem du teilst.' },
  el: { titolo: 'Ένα ζώο ψάχνει σπίτι: δες την αγγελία', testo: 'Χαμένο, βρεθέν ή προς υιοθεσία: άνοιξέ το στο Orma, δες τις φωτογραφίες και βοήθησε κοινοποιώντας.' },
  es: { titolo: 'Un animal busca su casa: mira el anuncio', testo: 'Perdido, encontrado o en adopción: ábrelo en Orma, mira las fotos y ayuda compartiéndolo.' },
  fr: { titolo: 'Un animal cherche sa maison : voir la fiche', testo: 'Perdu, trouvé ou à l’adoption : ouvrez la fiche sur Orma, regardez les photos et aidez en la partageant.' },
  hr: { titolo: 'Životinja traži dom: pogledaj oglas', testo: 'Izgubljena, pronađena ili za udomljavanje: otvori oglas u Ormi, pogledaj fotografije i pomozi dijeljenjem.' },
  hu: { titolo: 'Egy állat otthont keres: nézd meg az adatlapját', testo: 'Elveszett, talált vagy örökbe fogadható: nyisd meg az Ormában, nézd meg a képeket, és segíts a megosztással.' },
  nl: { titolo: 'Een dier zoekt zijn thuis: bekijk de melding', testo: 'Vermist, gevonden of ter adoptie: open het op Orma, bekijk de foto’s en help door te delen.' },
  pl: { titolo: 'Zwierzę szuka domu: zobacz ogłoszenie', testo: 'Zaginione, znalezione lub do adopcji: otwórz w Ormie, zobacz zdjęcia i pomóż, udostępniając.' },
  pt: { titolo: 'Um animal procura casa: vê a ficha', testo: 'Perdido, encontrado ou para adoção: abre no Orma, vê as fotos e ajuda partilhando.' },
  ro: { titolo: 'Un animal își caută casa: vezi anunțul', testo: 'Pierdut, găsit sau spre adopție: deschide-l în Orma, vezi fotografiile și ajută distribuindu-l.' },
  sv: { titolo: 'Ett djur söker sitt hem: se annonsen', testo: 'Borttappat, upphittat eller för adoption: öppna i Orma, titta på bilderna och hjälp till genom att dela.' },
};

/// Descrizioni delle pagine legali per le lingue che non le avevano.
export const DESCRIZIONI_LEGALI = {
  cs: { privacy: 'Jak Orma shromažďuje a zpracovává vaše osobní údaje: účely, právní základy, dodavatelé, doba uchování a práva podle GDPR.', terms: 'Podmínky používání aplikace Orma: účet, pravidla chování, obsah, ověřené organizace a odpovědnost.', deletion: 'Jak smazat účet Orma a související údaje: v aplikaci nebo e-mailem, co se maže nebo anonymizuje a za jak dlouho.' },
  da: { privacy: 'Sådan indsamler og behandler Orma dine personoplysninger: formål, retsgrundlag, leverandører, opbevaring og dine GDPR-rettigheder.', terms: 'Vilkårene for brug af Orma: konto, regler, indhold, verificerede organisationer og ansvar.', deletion: 'Sådan sletter du din Orma-konto og dine data: i appen eller på e-mail, hvad der slettes eller anonymiseres, og hvor hurtigt.' },
  de: { privacy: 'Wie Orma deine personenbezogenen Daten erhebt und verarbeitet: Zwecke, Rechtsgrundlagen, Anbieter, Speicherdauer und deine Rechte nach DSGVO.', terms: 'Die Nutzungsbedingungen der Orma-App: Konto, Regeln, Inhalte, geprüfte Einrichtungen und Haftung.', deletion: 'So löschst du dein Orma-Konto und die Daten dazu: in der App oder per E-Mail, was gelöscht oder anonymisiert wird und wie lange es dauert.' },
  el: { privacy: 'Πώς το Orma συλλέγει και επεξεργάζεται τα προσωπικά σου δεδομένα: σκοποί, νομικές βάσεις, πάροχοι, διατήρηση και τα δικαιώματά σου κατά τον GDPR.', terms: 'Οι όροι χρήσης της εφαρμογής Orma: λογαριασμός, κανόνες, περιεχόμενο, επαληθευμένοι φορείς και ευθύνη.', deletion: 'Πώς να διαγράψεις τον λογαριασμό σου στο Orma και τα δεδομένα του: από την εφαρμογή ή με email, τι διαγράφεται ή ανωνυμοποιείται και σε πόσο χρόνο.' },
  es: { privacy: 'Cómo Orma recoge y trata tus datos personales: finalidades, bases legales, proveedores, conservación y tus derechos según el RGPD.', terms: 'Las condiciones de uso de la app Orma: cuenta, normas, contenidos, entidades verificadas y responsabilidad.', deletion: 'Cómo eliminar tu cuenta de Orma y sus datos: desde la app o por correo, qué se borra o se anonimiza y en cuánto tiempo.' },
  fr: { privacy: 'Comment Orma collecte et traite vos données personnelles : finalités, bases légales, prestataires, conservation et vos droits RGPD.', terms: 'Les conditions d’utilisation de l’application Orma : compte, règles, contenus, structures vérifiées et responsabilité.', deletion: 'Comment supprimer votre compte Orma et ses données : depuis l’application ou par e-mail, ce qui est effacé ou anonymisé et en combien de temps.' },
  hr: { privacy: 'Kako Orma prikuplja i obrađuje tvoje osobne podatke: svrhe, pravne osnove, pružatelji usluga, rokovi čuvanja i tvoja prava prema GDPR-u.', terms: 'Uvjeti korištenja aplikacije Orma: račun, pravila, sadržaj, provjerene ustanove i odgovornost.', deletion: 'Kako izbrisati svoj Orma račun i podatke: u aplikaciji ili e-poštom, što se briše ili anonimizira i u kojem roku.' },
  hu: { privacy: 'Hogyan gyűjti és kezeli az Orma a személyes adataidat: célok, jogalapok, szolgáltatók, megőrzés és GDPR szerinti jogaid.', terms: 'Az Orma alkalmazás használati feltételei: fiók, szabályok, tartalmak, ellenőrzött szervezetek és felelősség.', deletion: 'Hogyan törölheted az Orma-fiókodat és az adataidat: az alkalmazásban vagy e-mailben, mi törlődik vagy válik névtelenné, és mennyi idő alatt.' },
  nl: { privacy: 'Hoe Orma je persoonsgegevens verzamelt en verwerkt: doeleinden, rechtsgronden, leveranciers, bewaartermijnen en je AVG-rechten.', terms: 'De gebruiksvoorwaarden van de Orma-app: account, regels, inhoud, geverifieerde organisaties en aansprakelijkheid.', deletion: 'Zo verwijder je je Orma-account en je gegevens: in de app of per e-mail, wat wordt gewist of geanonimiseerd en hoe lang dat duurt.' },
  pl: { privacy: 'Jak Orma zbiera i przetwarza twoje dane osobowe: cele, podstawy prawne, dostawcy, okres przechowywania i twoje prawa z RODO.', terms: 'Regulamin aplikacji Orma: konto, zasady, treści, zweryfikowane placówki i odpowiedzialność.', deletion: 'Jak usunąć konto Orma i powiązane dane: w aplikacji lub mailem, co jest usuwane lub anonimizowane i w jakim czasie.' },
  pt: { privacy: 'Como a Orma recolhe e trata os teus dados pessoais: finalidades, fundamentos legais, fornecedores, conservação e os teus direitos RGPD.', terms: 'Os termos de utilização da app Orma: conta, regras, conteúdos, entidades verificadas e responsabilidade.', deletion: 'Como eliminar a tua conta Orma e os dados associados: na app ou por email, o que é apagado ou anonimizado e em quanto tempo.' },
  ro: { privacy: 'Cum colectează și prelucrează Orma datele tale personale: scopuri, temeiuri legale, furnizori, păstrare și drepturile tale GDPR.', terms: 'Condițiile de utilizare a aplicației Orma: cont, reguli, conținut, organizații verificate și răspundere.', deletion: 'Cum îți ștergi contul Orma și datele asociate: din aplicație sau prin e-mail, ce se șterge sau se anonimizează și în cât timp.' },
  sv: { privacy: 'Så samlar Orma in och behandlar dina personuppgifter: ändamål, rättslig grund, leverantörer, lagringstid och dina rättigheter enligt GDPR.', terms: 'Användarvillkoren för appen Orma: konto, regler, innehåll, verifierade organisationer och ansvar.', deletion: 'Så raderar du ditt Orma-konto och dina uppgifter: i appen eller via e-post, vad som tas bort eller anonymiseras och hur lång tid det tar.' },
};
