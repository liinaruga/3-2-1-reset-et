/* =========================================================
   3-2-1-reset — Päevanipp
   Üks nõuanne kalendripäeva kohta, valitud kindlast nimekirjast.
   Kontosid, küpsiseid ega salvestamist ei ole.
   ========================================================= */

(() => {
  "use strict";

  const TIPS = [
  /* TIPS:START */
    {
      tag: "Hinga",
      title: "Neli ringi karbihingamist",
      body: "Sisse neljaks loendiks, hoia neli, välja neljaks, hoia neli. Neli ringi on tavaliselt piisav, et häirelt teravust maha võtta, enne kui sellest saab lugu.",
      action: "Tee üks ring praegu, enne kui loed edasi."
    },
    {
      tag: "Maandu",
      title: "Nimeta viis asja, mida näed",
      body: "Vaata ringi ja nimeta valjusti või endamisi viis asja, mida näed, siis neli, mida kuuled, ja kolm, mida saad puudutada. See tõmbab tähelepanu silmusest välja ja tagasi tuppa.",
      action: "Tee kogu loendus korra, aeglaselt, tormamata järgmise asja juurde."
    },
    {
      tag: "Keskendu",
      title: "Ühe asja reegel",
      body: "Vali ainus järgmine asi, mis loeb, ja kirjuta see kleebisele. Kõik muu võib oodata, ka need asjad, mis tunduvad valjult.",
      action: "Pane kleebis sinna, kuhu pilk maandub, mitte äppi."
    },
    {
      tag: "Uni",
      title: "Pargi homne paberile",
      body: "Enne magamaminekut kirjuta homse esimene ülesanne ja kõik, mida kardad unustada. Nimekiri hoiab seda, nii et sinu pea ei pea pidevalt kontrollimas käima.",
      action: "Jäta paber magamistoa ukse taha, mitte padjale."
    },
    {
      tag: "Mõtle ümber",
      title: "Nimeta tunne ühe sõnaga",
      body: "Mitte terve lugu — ainult üks sõna: pinges, tühi, üleskeeranud, kurb, rahutu. Nimetamine keerab helitugevust alla ja teeb lihtsamaks valida, mida edasi teha.",
      action: "Ütle sõna vaikselt ja hinga siis üks aeglane hingetõmme."
    },
    {
      tag: "Liigu",
      title: "Kaks minutit kõndimist",
      body: "Mitte trenn, lihtsalt kõndimine — akna juurde, koridori, välja ja tagasi. Liikumine muudab sisendit, millega sinu aju töötab.",
      action: "Sea kaheminutiline taimer ja mine, enne kui otsustad, kas viitsid."
    },
    {
      tag: "Ühendu",
      title: "Saada üks väike sõnum",
      body: "Kaherealine tekst kellelegi, kes sulle meeldib, ilma plaanita ja vabandusteta. Kontakt on kandev sein, isegi kui sul ei ole tuju rääkida.",
      action: "Vali esmalt inimene, siis kirjuta — mitte vastupidi."
    },
    {
      tag: "Hinga",
      title: "Füsioloogiline ohe",
      body: "Kaks sissehingamist läbi nina, üks pikk väljahingamine läbi suu. Korda kolm korda. See on kiireim tasandus, mida sinu keha pakub tasuta.",
      action: "Kasuta seda hetkel, kui märkad, et õlad on üles tõusnud."
    },
    {
      tag: "Maandu",
      title: "Suru jalad alla",
      body: "Tunne mõlemat jalatalda vastu põrandat ja suru viis sekundit alla, siis lõdvesta. Märka tooli, mis sind üleval hoiab.",
      action: "Tee seda praegu, kui veel loed."
    },
    {
      tag: "Keskendu",
      title: "Kümme minutit, üks asi",
      body: "Sea taimer kümneks minutiks ja tee ühte ülesannet, kõik muu suletud. Kümme ausat minutit on parem kui tund hõljumist.",
      action: "Sulge iga vaheleht, mida ei kasuta, enne kui alustad."
    },
    {
      tag: "Mõtle ümber",
      title: "Ava mureaken",
      body: "Vali hiljem täna viieteistkümneminutiline aeg ja kirjuta üles, mis ringleb. Seniks, kui mure ilmub, ütle sellele aeg ja koht.",
      action: "Pane aeg kalendrisse, et see oleks päris."
    },
    {
      tag: "Uni",
      title: "Hämarda viimane tund",
      body: "Keera tuled tund enne magamaminekut alla ja pane ere ekraan käeulatusest välja. Keha loeb valgust infona selle kohta, millal maha rahuneda.",
      action: "Kustuta laevalgusti ja lülita sisse üks väike lamp."
    },
    {
      tag: "Hinga",
      title: "Hinga välja kauem kui sisse",
      body: "Hinga sisse neli, välja kuus või seitse. Pikk väljahingamine on see osa, mis annab turvatunde.",
      action: "Tee kuus hingetõmmet, käsi kõhul."
    },
    {
      tag: "Liigu",
      title: "Õlad, lõug, käed",
      body: "Keera õlad kolm korda taha, lase lõual viis sekundit lõdvalt rippuda, siis ava ja sulge käsi aeglaselt.",
      action: "Märka, milline neist kolmest hoidis kõige rohkem pinget."
    },
    {
      tag: "Keskendu",
      title: "Kirjuta järgmine füüsiline samm",
      body: "\"Planeeri nädal\" ei ole samm. \"Ava kalender ja pane sinna kolm asja\" on. Vähenda seda, kuni sinu keha teab, mida teha.",
      action: "Ütle samm valjusti ja tee ainult seda."
    },
    {
      tag: "Maandu",
      title: "Külm vesi randmetele",
      body: "Lase külma vett randmetele ja käsivartele kakskümmend sekundit. Terav füüsiline signaal võib katkestada tõusva spiraali.",
      action: "Kuivata käed aeglaselt ja märka temperatuuri muutust."
    },
    {
      tag: "Mõtle ümber",
      title: "Kaks veergu: minu, mitte minu",
      body: "Tõmba lehele joon alla. Vasakule see, mida saad täna päriselt mõjutada. Paremale kõik muu.",
      action: "Vali vasakust veerust üks punkt ja lase ülejäänud homseks."
    },
    {
      tag: "Ühendu",
      title: "Ütle seda valjusti kellelegi",
      body: "Lause sõbrale, kolleegile, abiliinile — öeldud sõnu on raskem ringlemas hoida kui mõtteid.",
      action: "Otsusta, kellele, ja saada esimene lause täna."
    },
    {
      tag: "Hinga",
      title: "Kuus aeglast hingetõmmet, loendatud",
      body: "Loenda kuus hingetõmmet peas, üks number iga täis hingetõmbe kohta. Loendamine annab sinu mõtte hõivatud osale väikese töö.",
      action: "Kui kaotad loenduse, alusta uuesti ühest, ilma end hukka mõistmata."
    },
    {
      tag: "Keskendu",
      title: "Üks vaheleht korraga",
      body: "Sulge kõik peale lehe, mida vajad, ka need, mida \"hoidsin hilisemaks lahti\". Hiljem saab need uuesti avada.",
      action: "Sulge kohe kolm vahelehte, enne kui edasi loed."
    },
    {
      tag: "Uni",
      title: "Sama ärkamisaeg",
      body: "Pärast halba ööd on instinkt kauem magada. Ärkamisaja ühtlasena hoidmine on see, mis rütmi kõige kiiremini taastab.",
      action: "Sea alarm tavalisele ajale ka täna õhtul, isegi kui kahtled selles."
    },
    {
      tag: "Liigu",
      title: "Kümme aeglast kükki",
      body: "Aeglusta allaminekul, tõuse kontrollitult. Sellest piisab, et verd liigutada ja oma toa meeleolu muuta.",
      action: "Loenda valjusti, et sa ei saaks kiirustada."
    },
    {
      tag: "Mõtle ümber",
      title: "Mida sa ütleksid sõbrale?",
      body: "Ütle olukord valjusti, nagu juhtuks see kellelegi, kes sulle meeldib. Siis märka erinevust selle hääle ja enda oma vahel.",
      action: "Kirjuta sõbra versioon ühe lausena üles."
    },
    {
      tag: "Maandu",
      title: "5-4-3-2-1 skaneering",
      body: "Viis asja, mida näed, neli, mida kuuled, kolm, mida saad puudutada, kaks, mida tunned lõhnana, üks, mida maitsed. Mine järjekorras ja ära jäta vahele.",
      action: "Tee seda lahtiste silmadega, selles toas, kus oled."
    },
    {
      tag: "Keskendu",
      title: "Kolme minuti ajupuhastus",
      body: "Sea kolm minutit ja kirjuta kõik lahtised silmused ühele lehele, halvasti ja kiiresti. Mõte on tühjendada, mitte korrastada.",
      action: "Tee ring ümber sellele punktile, mida homme esimesena puudutad."
    },
    {
      tag: "Hinga",
      title: "Üks ohe enne rasket asja",
      body: "Enne e-kirja, kõnet, vestlust: üks pikk väljahingamine ja siis alusta. Paus on see, mis hoiab ära alustamise paanikast.",
      action: "Tee seda ukse juures või käsi hiirel."
    },
    {
      tag: "Uni",
      title: "Voodist välja kahekümne minuti järel",
      body: "Kui oled ärkvel ja ärritunud, tõuse üles, hoia tuled madalal ja tee midagi igavat, kuni uni tuleb. Voodi peaks jääma igavaks.",
      action: "Hoia raamat või tool käepärast, et plaan oleks lihtne."
    },
    {
      tag: "Ühendu",
      title: "Täna kedagi konkreetselt",
      body: "Mitte \"aitäh kõige eest\" — üks konkreetne asi, mida nad tegid, ja mida see muutis. Konkreetne tänu jõuab kohale ja püsib.",
      action: "Saada see täna, isegi kui see tundub veidi kohmakas."
    },
    {
      tag: "Liigu",
      title: "Kümme minutit päevavalgust",
      body: "Väljas, sihtkohata, taskuhäälingut pole vaja. Hommikune valgus on tugevaim signaal, mis sinu kehal on selle kohta, millal ärkvel olla.",
      action: "Mine enne, kui päev täitub, isegi kui on hall."
    },
    {
      tag: "Mõtle ümber",
      title: "\"Mõte, mitte tõde\"",
      body: "Kui mõte saabub kindlusega, lisa fraas: \"Mul on mõte, et…\". See loob väikese, kasuliku vahemaa.",
      action: "Proovi seda korra kõige valjema mõtte peal, mis sul täna oli."
    },
    {
      tag: "Keskendu",
      title: "Peatu heas kohas",
      body: "Jäta ülesanne sinna, kust on lihtne jätkata — keset lauset, keset sammu, märkmega selle kohta, mis tuleb järgmisena. Homme algab haardumisega, mitte hõõrdumisega.",
      action: "Kirjuta järgmine rida enne, kui sülearvuti sulged."
    }
  /* TIPS:END */
  ];

  const live = document.getElementById("tip-live");
  if (!live) return;

  const footnote = document.getElementById("tip-footnote");
  if (footnote) {
    footnote.textContent = `Nõuanded vahelduvad ${TIPS.length}-päevases tsüklis, arvestatuna sinu seadme kuupäevast. Midagi ei saadeta kuhugi ja midagi ei salvestata — laadi leht uuesti ja oled tagasi tänase nõuande juures.`;
  }

  const els = {
    tag: document.getElementById("tip-tag"),
    date: document.getElementById("tip-date"),
    title: document.getElementById("tip-title"),
    body: document.getElementById("tip-body"),
    action: document.getElementById("tip-action"),
    next: document.getElementById("tip-next"),
    reset: document.getElementById("tip-reset"),
    position: document.getElementById("tip-position")
  };

  const startOfYear = (d) => Date.UTC(d.getFullYear(), 0, 1);
  const dayNumber = (d) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - startOfYear(d)) / 86400000);

  const now = new Date();
  const base = dayNumber(now) % TIPS.length;
  let offset = 0;

  const dateLabel = now.toLocaleDateString("et-EE", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const render = () => {
    const tip = TIPS[(base + offset) % TIPS.length];

    els.tag.textContent = tip.tag;
    els.title.textContent = tip.title;
    els.body.textContent = tip.body;
    els.action.textContent = tip.action;
    els.date.textContent = dateLabel;

    const extra = offset !== 0;
    els.reset.hidden = !extra;
    els.position.textContent = extra ? `Lisänõuanne ${offset + 1}` : "Tänane nõuanne";
  };

  els.next.addEventListener("click", () => {
    offset += 1;
    render();
    els.title.focus({ preventScroll: true });
  });

  els.reset.addEventListener("click", () => {
    offset = 0;
    render();
    els.title.focus({ preventScroll: true });
  });

  els.title.setAttribute("tabindex", "-1");
  render();
})();
