// Kana reading track: hiragana and katakana. Data only; js/app.js turns it into lessons,
// quizzes, test-outs and reviews using the same machinery as the phrase units.
//
// window.KANA = { scripts: [ { id, title, sample, blurb, units: [...], chart: [...] } ] }
// Unit:  { id, title, goal, lessonSize?, items: [...] }   (same shape as a phrase unit)
// Item:  { id, k: "hira" | "kata", jp, ro, note?, en? }   (en is only set on whole words)
// Chart: { title, cols, cells: [itemId | null] }
//
// Ids are saved in progress, so never change or reuse them: characters are "h-<key>" /
// "k-<key>", words are "hw-<romaji>" / "kw-<romaji>", units are "h-..." / "k-...".

(function () {
  "use strict";

  // [keys, hiragana, katakana]; "-" is an empty chart cell.
  const BASIC = [
    ["a i u e o", "あ い う え お", "ア イ ウ エ オ"],
    ["ka ki ku ke ko", "か き く け こ", "カ キ ク ケ コ"],
    ["sa shi su se so", "さ し す せ そ", "サ シ ス セ ソ"],
    ["ta chi tsu te to", "た ち つ て と", "タ チ ツ テ ト"],
    ["na ni nu ne no", "な に ぬ ね の", "ナ ニ ヌ ネ ノ"],
    ["ha hi fu he ho", "は ひ ふ へ ほ", "ハ ヒ フ ヘ ホ"],
    ["ma mi mu me mo", "ま み む め も", "マ ミ ム メ モ"],
    ["ya - yu - yo", "や - ゆ - よ", "ヤ - ユ - ヨ"],
    ["ra ri ru re ro", "ら り る れ ろ", "ラ リ ル レ ロ"],
    ["wa - - - wo", "わ - - - を", "ワ - - - ヲ"],
    ["n - - - -", "ん - - - -", "ン - - - -"]
  ];
  const MARKED = [
    ["ga gi gu ge go", "が ぎ ぐ げ ご", "ガ ギ グ ゲ ゴ"],
    ["za ji zu ze zo", "ざ じ ず ぜ ぞ", "ザ ジ ズ ゼ ゾ"],
    ["da di du de do", "だ ぢ づ で ど", "ダ - - デ ド"],
    ["ba bi bu be bo", "ば び ぶ べ ぼ", "バ ビ ブ ベ ボ"],
    ["pa pi pu pe po", "ぱ ぴ ぷ ぺ ぽ", "パ ピ プ ペ ポ"]
  ];
  const COMBOS = [
    ["kya kyu kyo", "きゃ きゅ きょ", "キャ キュ キョ"],
    ["sha shu sho", "しゃ しゅ しょ", "シャ シュ ショ"],
    ["cha chu cho", "ちゃ ちゅ ちょ", "チャ チュ チョ"],
    ["nya nyu nyo", "にゃ にゅ にょ", "ニャ ニュ ニョ"],
    ["hya hyu hyo", "ひゃ ひゅ ひょ", "ヒャ ヒュ ヒョ"],
    ["mya myu myo", "みゃ みゅ みょ", "ミャ ミュ ミョ"],
    ["rya ryu ryo", "りゃ りゅ りょ", "リャ リュ リョ"],
    ["gya gyu gyo", "ぎゃ ぎゅ ぎょ", "ギャ ギュ ギョ"],
    ["ja ju jo", "じゃ じゅ じょ", "ジャ ジュ ジョ"],
    ["bya byu byo", "びゃ びゅ びょ", "ビャ ビュ ビョ"],
    ["pya pyu pyo", "ぴゃ ぴゅ ぴょ", "ピャ ピュ ピョ"]
  ];
  // Sounds that only exist in katakana, for foreign words.
  const EXTRA = [
    ["fa fi fe fo", "", "ファ フィ フェ フォ"],
    ["ti di wi we", "", "ティ ディ ウィ ウェ"],
    ["she je che -", "", "シェ ジェ チェ -"]
  ];

  // Keys whose reading differs from the key.
  const READ_AS = { di: "ji", du: "zu", wo: "o" };

  // Tips shown on the teaching card. "both" applies to either script.
  const NOTES = {
    both: {
      a: "Like the a in \"father\".",
      i: "Like the ee in \"see\".",
      u: "Like the oo in \"food\", with relaxed lips.",
      e: "Like the e in \"pet\".",
      o: "Like the o in \"more\".",
      shi: "There is no \"si\" sound: the row goes sa, shi, su, se, so.",
      chi: "There is no \"ti\" sound: the row goes ta, chi, tsu, te, to.",
      tsu: "Like the ts at the end of \"cats\".",
      fu: "A soft f blown between the lips, not against the teeth.",
      ra: "The Japanese r is a quick tap of the tongue, somewhere between r, l and d.",
      n: "The only consonant that stands on its own. It never starts a word.",
      ga: "Two small dashes (゛) make a sound voiced: k becomes g, s becomes z, t becomes d, h becomes b.",
      ji: "The s row becomes z, but shi becomes ji.",
      pa: "A small circle (゜) turns h into p.",
      kya: "A small ya, yu or yo fuses with the i-sound before it into one beat: ki + ya = kya.",
      sha: "shi + small ya. Written sha, not shya.",
      cha: "chi + small ya. Written cha, not chya.",
      ja: "ji + small ya. Written ja, not jya."
    },
    hira: {
      ha: "As the topic particle (the last letter of こんにちは) it is read \"wa\".",
      he: "As the particle meaning \"to\" it is read \"e\".",
      wo: "Read \"o\". Only used as the particle that marks the object of a verb.",
      di: "Rare. Sounds the same as じ.",
      du: "Rare. Sounds the same as ず.",
      sa: "Look-alike: さ (sa) has one bar, き (ki) has two.",
      nu: "Look-alike: ぬ (nu) ends in a loop, め (me) does not.",
      ne: "Look-alikes: ね (ne) ends in a loop, れ (re) flicks outward, わ (wa) curves in.",
      ho: "Look-alike: ほ (ho) has two bars on the right, は (ha) has one.",
      ru: "Look-alike: る (ru) ends in a loop, ろ (ro) does not."
    },
    kata: {
      shi: "Look-alike: シ (shi) has strokes that sweep up from the left; ツ (tsu) has strokes that drop from the top. There is no \"si\" sound.",
      tsu: "Like the ts in \"cats\". Its short strokes drop from the top; シ (shi) lines them up on the left.",
      so: "Look-alike: ソ (so) has a steep first stroke, ン (n) has a flat one.",
      n: "Look-alike: ン (n) has a flat first stroke, ソ (so) a steep one. Never starts a word.",
      ku: "Look-alike: ク (ku) is closed at the top, ケ (ke) has a bar sticking out.",
      wo: "Read \"o\". You will almost never see it.",
      wa: "Look-alike: ワ (wa) has no stroke on top, ウ (u) does.",
      fa: "Katakana adds small vowels to write sounds that Japanese words don't have: fu + small a = fa.",
      ti: "te + small i. Used in words like パーティー (party).",
      wi: "u + small i. Used in words like ウィスキー (whisky)."
    }
  };

  function build(script, rows) {
    const prefix = script === "hira" ? "h-" : "k-";
    const col = script === "hira" ? 1 : 2;
    const items = [];
    const cells = [];
    rows.forEach((row) => {
      const keys = row[0].split(" ");
      const glyphs = row[col].split(" ");
      keys.forEach((key, i) => {
        if (key === "-" || glyphs[i] === "-") { cells.push(null); return; }
        const it = { id: prefix + key, k: script, jp: glyphs[i], ro: READ_AS[key] || key };
        const tips = [NOTES.both[key], NOTES[script][key]].filter(Boolean);
        // A script-specific tip that already covers pronunciation replaces the shared one.
        if (tips.length) it.note = (script === "kata" && NOTES.kata[key] && (key === "shi" || key === "tsu" || key === "n")) ? NOTES.kata[key] : tips.join(" ");
        items.push(it);
        cells.push(it.id);
      });
    });
    return { items, cells, cols: rows[0][0].split(" ").length };
  }

  function words(script, list) {
    return list.map((w) => {
      const it = { id: (script === "hira" ? "hw-" : "kw-") + w[1].replace(/[^a-z]/g, ""), k: script, jp: w[0], ro: w[1], en: w[2] };
      if (w[3]) it.note = w[3];
      return it;
    });
  }

  function script(id, title, sample, blurb, wordList, wordGoal) {
    const p = id === "hira" ? "h-" : "k-";
    const b = build(id, BASIC), m = build(id, MARKED), c = build(id, COMBOS);
    const pickRows = (set, from, to) => set.items.filter((it) => {
      const row = Math.floor(set.cells.indexOf(it.id) / set.cols);
      return row >= from && row <= to;
    });
    const units = [
      { id: p + "vowels", title: "The five vowels", goal: "Every Japanese sound is built on these: a, i, u, e, o.", items: pickRows(b, 0, 0) },
      { id: p + "ks", title: "K and S rows", goal: "ka ki ku ke ko and sa shi su se so.", items: pickRows(b, 1, 2) },
      { id: p + "tn", title: "T and N rows", goal: "ta chi tsu te to and na ni nu ne no.", items: pickRows(b, 3, 4) },
      { id: p + "hm", title: "H and M rows", goal: "ha hi fu he ho and ma mi mu me mo.", items: pickRows(b, 5, 6) },
      { id: p + "yrwn", title: "Y, R, W and n", goal: "The last of the 46 basic characters.", items: pickRows(b, 7, 10) },
      { id: p + "gz", title: "G and Z rows", goal: "Add two dashes to K and S characters.", items: pickRows(m, 0, 1) },
      { id: p + "dbp", title: "D, B and P rows", goal: "Dashes on T and H characters, plus the little circle for P.", items: pickRows(m, 2, 4) },
      { id: p + "combo", title: "Blended sounds", goal: "kya, sha, cho and friends: a character plus a small ya, yu or yo.", lessonSize: 6, items: c.items }
    ];
    const chart = [
      { title: "Basic 46", cols: 5, cells: b.cells },
      { title: "With marks", cols: 5, cells: m.cells },
      { title: "Blended", cols: 3, cells: c.cells }
    ];
    if (id === "kata") {
      const x = build(id, EXTRA);
      units.push({ id: p + "extra", title: "Foreign sounds", goal: "fa, ti, che and others that only show up in borrowed words.", lessonSize: 4, items: x.items });
      chart.push({ title: "Foreign sounds", cols: 4, cells: x.cells });
    }
    units.push({ id: p + "words", title: "Read real words", goal: wordGoal, items: words(id, wordList) });
    return { id, title, sample, blurb, units, chart };
  }

  const HIRA_WORDS = [
    ["すし", "sushi", "Sushi"],
    ["みず", "mizu", "Water"],
    ["えき", "eki", "Station"],
    ["ねこ", "neko", "Cat"],
    ["いぬ", "inu", "Dog"],
    ["やま", "yama", "Mountain"],
    ["さけ", "sake", "Sake / alcohol"],
    ["そば", "soba", "Soba (buckwheat noodles)"],
    ["うどん", "udon", "Udon (thick noodles)"],
    ["さくら", "sakura", "Cherry blossom"],
    ["おちゃ", "ocha", "Tea", "ち + small ゃ = cha."],
    ["おにぎり", "onigiri", "Rice ball"],
    ["おんせん", "onsen", "Hot spring"],
    ["おみやげ", "omiyage", "Souvenir"],
    ["でぐち", "deguchi", "Exit"],
    ["いりぐち", "iriguchi", "Entrance"],
    ["おてあらい", "otearai", "Restroom"],
    ["きっぷ", "kippu", "Ticket (train)", "A small っ is a tiny pause that doubles the next consonant: ki-ppu."],
    ["とうきょう", "toukyou", "Tokyo", "う after an o-sound just makes it longer: tō-kyō, four beats."],
    ["きょうと", "kyouto", "Kyoto", "Three beats: kyo-u-to."]
  ];

  const KATA_WORDS = [
    ["バス", "basu", "Bus"],
    ["パン", "pan", "Bread"],
    ["トイレ", "toire", "Toilet"],
    ["ホテル", "hoteru", "Hotel"],
    ["ワイン", "wain", "Wine"],
    ["アメリカ", "amerika", "America"],
    ["カラオケ", "karaoke", "Karaoke"],
    ["コンビニ", "konbini", "Convenience store"],
    ["スマホ", "sumaho", "Smartphone"],
    ["レストラン", "resutoran", "Restaurant"],
    ["ビール", "biiru", "Beer", "The long bar ー stretches the vowel before it: bi-i-ru."],
    ["コーヒー", "koohii", "Coffee", "Two long bars: ko-o-hi-i."],
    ["カード", "kaado", "Card (credit card)"],
    ["ラーメン", "raamen", "Ramen"],
    ["タクシー", "takushii", "Taxi"],
    ["メニュー", "menyuu", "Menu"],
    ["ジュース", "juusu", "Juice"],
    ["チケット", "chiketto", "Ticket (event)", "A small ッ doubles the next consonant: chi-ke-tto."],
    ["ワイファイ", "waifai", "Wi-Fi"],
    ["エレベーター", "erebeetaa", "Elevator"]
  ];

  window.KANA = {
    scripts: [
      script("hira", "Hiragana", "あ",
        "The everyday script for Japanese words and grammar. Learn this one first.",
        HIRA_WORDS, "Put the characters together to read words you'll see on signs and menus."),
      script("kata", "Katakana", "ア",
        "The same sounds in sharper shapes, used for foreign words and names. Menus are full of it, and it's how your own name is written.",
        KATA_WORDS, "Sound out borrowed words. Most of them you already know from English.")
    ]
  };
})();
