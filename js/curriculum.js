// Course content. Each unit teaches phrases for talking with people you meet.
// Item fields: id, jp (as written), kana (reading, if jp has kanji), ro (romaji),
// en (meaning), note (optional tip), parts (optional word tiles for sentence building).

window.CURRICULUM = {
  units: [
    {
      id: "greet",
      title: "First words",
      goal: "Say hello, thank people, and say goodbye.",
      items: [
        { id: "g1", jp: "こんにちは", ro: "konnichiwa", en: "Hello", note: "The all-purpose daytime greeting." },
        { id: "g2", jp: "おはようございます", ro: "ohayou gozaimasu", en: "Good morning", note: "Polite. With friends, just おはよう." },
        { id: "g3", jp: "こんばんは", ro: "konbanwa", en: "Good evening" },
        { id: "g4", jp: "ありがとうございます", ro: "arigatou gozaimasu", en: "Thank you", note: "Polite. With friends, just ありがとう." },
        { id: "g5", jp: "すみません", ro: "sumimasen", en: "Excuse me / Sorry", note: "Use it to get attention, to apologize, and even to say thanks when someone goes out of their way." },
        { id: "g6", jp: "はい", ro: "hai", en: "Yes" },
        { id: "g7", jp: "いいえ", ro: "iie", en: "No", note: "A bit direct. Also used to brush off a compliment, like \"oh, not at all\"." },
        { id: "g8", jp: "お願いします", kana: "おねがいします", ro: "onegai shimasu", en: "Please (when asking for something)" },
        { id: "g9", jp: "どうぞ", ro: "douzo", en: "Go ahead / Here you go" },
        { id: "g10", jp: "じゃあ、また", ro: "jaa, mata", en: "See you later", note: "Casual and friendly." },
        { id: "g11", jp: "さようなら", ro: "sayounara", en: "Goodbye", note: "Sounds final, like you may not meet again. じゃあ、また is more common." }
      ]
    },
    {
      id: "intro",
      title: "Introduce yourself",
      goal: "Give your name, where you're from, and ask theirs.",
      items: [
        { id: "i1", jp: "はじめまして", ro: "hajimemashite", en: "Nice to meet you (first meeting)", note: "Say it first thing when you meet someone new." },
        { id: "i2", jp: "ザックです", ro: "Zakku desu", en: "I'm Zach", note: "Your name in katakana + です. Japanese usually leaves out わたしは (\"I\")." , parts: ["ザック", "です"] },
        { id: "i3", jp: "お名前は？", kana: "おなまえは？", ro: "onamae wa?", en: "What's your name?", parts: ["お名前", "は？"] },
        { id: "i4", jp: "どこから来ましたか？", kana: "どこからきましたか？", ro: "doko kara kimashita ka?", en: "Where are you from?", parts: ["どこ", "から", "来ました", "か？"] },
        { id: "i5", jp: "アメリカから来ました", kana: "アメリカからきました", ro: "amerika kara kimashita", en: "I'm from America", note: "Swap in your country: イギリス (UK), カナダ (Canada), オーストラリア (Australia).", parts: ["アメリカ", "から", "来ました"] },
        { id: "i6", jp: "よろしくお願いします", kana: "よろしくおねがいします", ro: "yoroshiku onegai shimasu", en: "Nice to meet you (please treat me well)", note: "Ends almost every introduction." },
        { id: "i7", jp: "こちらこそ", ro: "kochira koso", en: "Likewise / Same here", note: "The natural reply to よろしくお願いします." },
        { id: "i8", jp: "日本語を勉強しています", kana: "にほんごをべんきょうしています", ro: "nihongo o benkyou shite imasu", en: "I'm studying Japanese", parts: ["日本語", "を", "勉強しています"] },
        { id: "i9", jp: "日本語は少しだけです", kana: "にほんごはすこしだけです", ro: "nihongo wa sukoshi dake desu", en: "I only speak a little Japanese", note: "A modest reply when someone praises your Japanese.", parts: ["日本語", "は", "少しだけ", "です"] },
        { id: "i10", jp: "日本語、上手ですね", kana: "にほんご、じょうずですね", ro: "nihongo, jouzu desu ne", en: "Your Japanese is good!", note: "You'll hear this a lot, even after one word. Reply modestly." }
      ]
    },
    {
      id: "help",
      title: "When you don't understand",
      goal: "Keep a conversation going when you get lost.",
      items: [
        { id: "u1", jp: "わかりません", ro: "wakarimasen", en: "I don't understand" },
        { id: "u2", jp: "わかりました", ro: "wakarimashita", en: "Got it / Understood" },
        { id: "u3", jp: "もう一度お願いします", kana: "もういちどおねがいします", ro: "mou ichido onegai shimasu", en: "One more time, please", parts: ["もう一度", "お願いします"] },
        { id: "u4", jp: "ゆっくりお願いします", kana: "ゆっくりおねがいします", ro: "yukkuri onegai shimasu", en: "Slowly, please", parts: ["ゆっくり", "お願いします"] },
        { id: "u5", jp: "英語を話せますか？", kana: "えいごをはなせますか？", ro: "eigo o hanasemasu ka?", en: "Can you speak English?", parts: ["英語", "を", "話せます", "か？"] },
        { id: "u6", jp: "これは日本語で何ですか？", kana: "これはにほんごでなんですか？", ro: "kore wa nihongo de nan desu ka?", en: "What's this called in Japanese?", parts: ["これは", "日本語で", "何", "ですか？"] },
        { id: "u7", jp: "どういう意味ですか？", kana: "どういういみですか？", ro: "dou iu imi desu ka?", en: "What does that mean?" },
        { id: "u8", jp: "ちょっと待ってください", kana: "ちょっとまってください", ro: "chotto matte kudasai", en: "Wait a moment, please", parts: ["ちょっと", "待って", "ください"] },
        { id: "u9", jp: "そうです", ro: "sou desu", en: "That's right" },
        { id: "u10", jp: "ちがいます", ro: "chigaimasu", en: "That's not right", note: "Softer than いいえ for correcting a misunderstanding." }
      ]
    },
    {
      id: "small",
      title: "Small talk",
      goal: "Talk about your trip, where people live, and work.",
      items: [
        { id: "s1", jp: "日本は初めてです", kana: "にほんははじめてです", ro: "nihon wa hajimete desu", en: "It's my first time in Japan", parts: ["日本", "は", "初めて", "です"] },
        { id: "s2", jp: "旅行で来ました", kana: "りょこうできました", ro: "ryokou de kimashita", en: "I'm here on a trip", parts: ["旅行", "で", "来ました"] },
        { id: "s3", jp: "一週間ぐらいいます", kana: "いっしゅうかんぐらいいます", ro: "isshuukan gurai imasu", en: "I'm here for about a week", note: "二週間 (nishuukan) is two weeks.", parts: ["一週間", "ぐらい", "います"] },
        { id: "s4", jp: "日本が大好きです", kana: "にほんがだいすきです", ro: "nihon ga daisuki desu", en: "I love Japan", parts: ["日本", "が", "大好き", "です"] },
        { id: "s5", jp: "どこに住んでいますか？", kana: "どこにすんでいますか？", ro: "doko ni sunde imasu ka?", en: "Where do you live?", parts: ["どこ", "に", "住んでいます", "か？"] },
        { id: "s6", jp: "東京に住んでいます", kana: "とうきょうにすんでいます", ro: "toukyou ni sunde imasu", en: "I live in Tokyo", parts: ["東京", "に", "住んでいます"] },
        { id: "s7", jp: "お仕事は何ですか？", kana: "おしごとはなんですか？", ro: "oshigoto wa nan desu ka?", en: "What do you do for work?", parts: ["お仕事", "は", "何", "ですか？"] },
        { id: "s8", jp: "エンジニアです", ro: "enjinia desu", en: "I'm an engineer", note: "Swap in: 学生 (gakusei, student), 会社員 (kaishain, office worker), デザイナー (dezainaa, designer)." },
        { id: "s9", jp: "いいですね", ro: "ii desu ne", en: "That's nice! / Sounds good" },
        { id: "s10", jp: "本当ですか？", kana: "ほんとうですか？", ro: "hontou desu ka?", en: "Really?" }
      ]
    },
    {
      id: "likes",
      title: "Likes and hobbies",
      goal: "Share what you like and ask about them.",
      items: [
        { id: "h1", jp: "趣味は何ですか？", kana: "しゅみはなんですか？", ro: "shumi wa nan desu ka?", en: "What are your hobbies?", parts: ["趣味", "は", "何", "ですか？"] },
        { id: "h2", jp: "ゲームが好きです", kana: "ゲームがすきです", ro: "geemu ga suki desu", en: "I like video games", parts: ["ゲーム", "が", "好き", "です"] },
        { id: "h3", jp: "音楽が好きです", kana: "おんがくがすきです", ro: "ongaku ga suki desu", en: "I like music", parts: ["音楽", "が", "好き", "です"] },
        { id: "h4", jp: "何が好きですか？", kana: "なにがすきですか？", ro: "nani ga suki desu ka?", en: "What do you like?", parts: ["何", "が", "好き", "ですか？"] },
        { id: "h5", jp: "アニメを見ますか？", kana: "アニメをみますか？", ro: "anime o mimasu ka?", en: "Do you watch anime?", parts: ["アニメ", "を", "見ます", "か？"] },
        { id: "h6", jp: "わたしも", ro: "watashi mo", en: "Me too" },
        { id: "h7", jp: "あまり好きじゃないです", kana: "あまりすきじゃないです", ro: "amari suki ja nai desu", en: "I don't really like it", parts: ["あまり", "好きじゃない", "です"] },
        { id: "h8", jp: "週末は何をしますか？", kana: "しゅうまつはなにをしますか？", ro: "shuumatsu wa nani o shimasu ka?", en: "What do you do on weekends?", parts: ["週末", "は", "何", "を", "します", "か？"] },
        { id: "h9", jp: "すごいですね", ro: "sugoi desu ne", en: "That's amazing!" },
        { id: "h10", jp: "なるほど", ro: "naruhodo", en: "I see / That makes sense" }
      ]
    },
    {
      id: "nums",
      title: "Numbers and prices",
      goal: "Count, understand prices, and ask how much.",
      items: [
        { id: "n1", jp: "一", kana: "いち", ro: "ichi", en: "1" },
        { id: "n2", jp: "二", kana: "に", ro: "ni", en: "2" },
        { id: "n3", jp: "三", kana: "さん", ro: "san", en: "3" },
        { id: "n4", jp: "四", kana: "よん", ro: "yon", en: "4", note: "Also read し (shi), but よん is safer since し sounds like \"death\"." },
        { id: "n5", jp: "五", kana: "ご", ro: "go", en: "5" },
        { id: "n6", jp: "六", kana: "ろく", ro: "roku", en: "6" },
        { id: "n7", jp: "七", kana: "なな", ro: "nana", en: "7", note: "Also read しち (shichi)." },
        { id: "n8", jp: "八", kana: "はち", ro: "hachi", en: "8" },
        { id: "n9", jp: "九", kana: "きゅう", ro: "kyuu", en: "9" },
        { id: "n10", jp: "十", kana: "じゅう", ro: "juu", en: "10", note: "Build bigger numbers: 十一 = 11, 二十 = 20, 二十五 = 25." },
        { id: "n11", jp: "百", kana: "ひゃく", ro: "hyaku", en: "100" },
        { id: "n12", jp: "千円", kana: "せんえん", ro: "sen en", en: "1,000 yen" },
        { id: "n13", jp: "いくらですか？", ro: "ikura desu ka?", en: "How much is it?" }
      ]
    },
    {
      id: "time",
      title: "Bigger numbers, counting and time",
      goal: "Read prices, count people and things, and tell the time.",
      items: [
        { id: "t1", jp: "二十", kana: "にじゅう", ro: "nijuu", en: "20", note: "Two tens. 三十 is 30, 九十九 is 99." },
        { id: "t2", jp: "五百円", kana: "ごひゃくえん", ro: "gohyaku en", en: "500 yen", note: "Three hundreds are irregular: 三百 sanbyaku (300), 六百 roppyaku (600), 八百 happyaku (800)." },
        { id: "t3", jp: "一万円", kana: "いちまんえん", ro: "ichiman en", en: "10,000 yen", note: "Japanese counts in 万 (10,000s). 三万円 is 30,000 yen." },
        { id: "t4", jp: "一つ", kana: "ひとつ", ro: "hitotsu", en: "One (thing)", note: "For counting things you order: 二つ futatsu, 三つ mittsu, 四つ yottsu." },
        { id: "t5", jp: "二つください", kana: "ふたつください", ro: "futatsu kudasai", en: "Two, please", parts: ["二つ", "ください"] },
        { id: "t6", jp: "何人ですか？", kana: "なんにんですか？", ro: "nannin desu ka?", en: "How many people?", note: "The first thing restaurant staff ask.", parts: ["何人", "ですか？"] },
        { id: "t7", jp: "二人です", kana: "ふたりです", ro: "futari desu", en: "Two people", note: "一人 hitori is one person. From three on it's regular: 三人 sannin, 四人 yonin.", parts: ["二人", "です"] },
        { id: "t8", jp: "今、何時ですか？", kana: "いま、なんじですか？", ro: "ima, nanji desu ka?", en: "What time is it now?", parts: ["今、", "何時", "ですか？"] },
        { id: "t9", jp: "三時です", kana: "さんじです", ro: "sanji desu", en: "It's 3 o'clock", note: "Number + 時 (ji). Watch out for 四時 yoji (4), 七時 shichiji (7), 九時 kuji (9).", parts: ["三時", "です"] },
        { id: "t10", jp: "七時半", kana: "しちじはん", ro: "shichiji han", en: "7:30", note: "半 (han) means half past." },
        { id: "t11", jp: "今日", kana: "きょう", ro: "kyou", en: "Today" },
        { id: "t12", jp: "明日", kana: "あした", ro: "ashita", en: "Tomorrow" },
        { id: "t13", jp: "何歳ですか？", kana: "なんさいですか？", ro: "nansai desu ka?", en: "How old are you?", note: "Answer with number + 歳 (sai): 二十五歳です nijuugo sai desu, I'm 25.", parts: ["何歳", "ですか？"] }
      ]
    },
    {
      id: "food",
      title: "Food and drinks",
      goal: "Order, eat, and drink with new friends.",
      items: [
        { id: "f1", jp: "いただきます", ro: "itadakimasu", en: "(said before eating)", note: "Like \"let's eat\" with thanks built in." },
        { id: "f2", jp: "ごちそうさまでした", ro: "gochisousama deshita", en: "Thanks for the meal (after eating)", note: "Say it to the staff on your way out too." },
        { id: "f3", jp: "おいしい", ro: "oishii", en: "Delicious!" },
        { id: "f4", jp: "乾杯", kana: "かんぱい", ro: "kanpai", en: "Cheers!" },
        { id: "f5", jp: "これをください", ro: "kore o kudasai", en: "This one, please", note: "Point at the menu and say it.", parts: ["これ", "を", "ください"] },
        { id: "f6", jp: "おすすめは何ですか？", kana: "おすすめはなんですか？", ro: "osusume wa nan desu ka?", en: "What do you recommend?", parts: ["おすすめ", "は", "何", "ですか？"] },
        { id: "f7", jp: "何を飲みますか？", kana: "なにをのみますか？", ro: "nani o nomimasu ka?", en: "What will you drink?", parts: ["何", "を", "飲みます", "か？"] },
        { id: "f8", jp: "ビールをお願いします", kana: "ビールをおねがいします", ro: "biiru o onegai shimasu", en: "A beer, please", parts: ["ビール", "を", "お願いします"] },
        { id: "f9", jp: "お会計お願いします", kana: "おかいけいおねがいします", ro: "okaikei onegai shimasu", en: "The check, please", parts: ["お会計", "お願いします"] },
        { id: "f10", jp: "一緒に飲みませんか？", kana: "いっしょにのみませんか？", ro: "issho ni nomimasen ka?", en: "Want to grab a drink together?", note: "〜ませんか is a friendly way to invite someone.", parts: ["一緒に", "飲みません", "か？"] }
      ]
    },
    {
      id: "around",
      title: "Getting around",
      goal: "Ask for directions and follow the answer.",
      items: [
        { id: "d1", jp: "駅はどこですか？", kana: "えきはどこですか？", ro: "eki wa doko desu ka?", en: "Where is the station?", parts: ["駅", "は", "どこ", "ですか？"] },
        { id: "d2", jp: "トイレはどこですか？", ro: "toire wa doko desu ka?", en: "Where is the bathroom?", parts: ["トイレ", "は", "どこ", "ですか？"] },
        { id: "d3", jp: "まっすぐ", ro: "massugu", en: "Straight ahead" },
        { id: "d4", jp: "右", kana: "みぎ", ro: "migi", en: "Right" },
        { id: "d5", jp: "左", kana: "ひだり", ro: "hidari", en: "Left" },
        { id: "d6", jp: "近いですか？", kana: "ちかいですか？", ro: "chikai desu ka?", en: "Is it close?" },
        { id: "d7", jp: "遠い", kana: "とおい", ro: "tooi", en: "Far" },
        { id: "d8", jp: "ここ", ro: "koko", en: "Here" },
        { id: "d9", jp: "あそこ", ro: "asoko", en: "Over there" },
        { id: "d10", jp: "道に迷いました", kana: "みちにまよいました", ro: "michi ni mayoimashita", en: "I'm lost", parts: ["道", "に", "迷いました"] },
        { id: "d11", jp: "渋谷に行きたいです", kana: "しぶやにいきたいです", ro: "shibuya ni ikitai desu", en: "I want to go to Shibuya", note: "Swap in any place: 〜に行きたいです.", parts: ["渋谷", "に", "行きたい", "です"] }
      ]
    },
    {
      id: "react",
      title: "Reactions and feelings",
      goal: "React naturally and say how you feel.",
      items: [
        { id: "r1", jp: "楽しいです", kana: "たのしいです", ro: "tanoshii desu", en: "This is fun / I'm having fun" },
        { id: "r2", jp: "大丈夫です", kana: "だいじょうぶです", ro: "daijoubu desu", en: "I'm OK / No thanks, I'm good", note: "Also a polite \"no thanks\" when offered something." },
        { id: "r3", jp: "疲れました", kana: "つかれました", ro: "tsukaremashita", en: "I'm tired" },
        { id: "r4", jp: "かわいい", ro: "kawaii", en: "Cute!" },
        { id: "r5", jp: "きれい", ro: "kirei", en: "Pretty / Beautiful", note: "Also means \"clean\"." },
        { id: "r6", jp: "そうですね", ro: "sou desu ne", en: "That's true / Hmm, let me think" },
        { id: "r7", jp: "えー！", ro: "ee!", en: "What?! (surprise)" },
        { id: "r8", jp: "おもしろい", ro: "omoshiroi", en: "Interesting / Funny" },
        { id: "r9", jp: "うれしいです", ro: "ureshii desu", en: "I'm happy / I'm glad" },
        { id: "r10", jp: "ちょっと…", ro: "chotto…", en: "It's a bit… (polite no)", note: "Trailing off with ちょっと is the classic soft way to decline." }
      ]
    },
    {
      id: "bye",
      title: "Goodbyes and keeping in touch",
      goal: "Take photos, swap contacts, and part warmly.",
      items: [
        { id: "b1", jp: "会えてうれしかったです", kana: "あえてうれしかったです", ro: "aete ureshikatta desu", en: "It was great meeting you", parts: ["会えて", "うれしかった", "です"] },
        { id: "b2", jp: "写真を撮ってもいいですか？", kana: "しゃしんをとってもいいですか？", ro: "shashin o totte mo ii desu ka?", en: "May I take a photo?", parts: ["写真", "を", "撮っても", "いいですか？"] },
        { id: "b3", jp: "一緒に写真を撮りませんか？", kana: "いっしょにしゃしんをとりませんか？", ro: "issho ni shashin o torimasen ka?", en: "Want to take a photo together?", parts: ["一緒に", "写真", "を", "撮りません", "か？"] },
        { id: "b4", jp: "インスタやってますか？", ro: "insuta yattemasu ka?", en: "Are you on Instagram?" },
        { id: "b5", jp: "LINEを交換しませんか？", kana: "ラインをこうかんしませんか？", ro: "rain o koukan shimasen ka?", en: "Shall we swap LINE?", note: "LINE is the chat app nearly everyone in Japan uses.", parts: ["LINE", "を", "交換しません", "か？"] },
        { id: "b6", jp: "また会いましょう", kana: "またあいましょう", ro: "mata aimashou", en: "Let's meet again", parts: ["また", "会いましょう"] },
        { id: "b7", jp: "気をつけて", kana: "きをつけて", ro: "ki o tsukete", en: "Take care / Get home safe" },
        { id: "b8", jp: "楽しかったです", kana: "たのしかったです", ro: "tanoshikatta desu", en: "I had a great time" },
        { id: "b9", jp: "お元気で", kana: "おげんきで", ro: "ogenki de", en: "All the best (for a long goodbye)" }
      ]
    }
  ],

  // Practice conversations. "them" lines are spoken to you; "you" lines are a choice.
  // Exactly one option per choice is correct; wrong options carry a short "why".
  dialogues: [
    {
      id: "dl-greet", unit: "greet", title: "Morning at the hostel",
      scene: "You come down for breakfast. The owner greets you.",
      lines: [
        { who: "them", jp: "おはようございます！", ro: "ohayou gozaimasu!", en: "Good morning!" },
        { who: "you", options: [
          { jp: "おはようございます！", ro: "ohayou gozaimasu!", en: "Good morning!", ok: true },
          { jp: "こんばんは！", ro: "konbanwa!", en: "Good evening!", why: "It's morning." },
          { jp: "さようなら！", ro: "sayounara!", en: "Goodbye!", why: "You just arrived." }
        ] },
        { who: "them", jp: "どうぞ、コーヒーです。", ro: "douzo, koohii desu.", en: "Here you go, it's coffee." },
        { who: "you", options: [
          { jp: "ありがとうございます！", ro: "arigatou gozaimasu!", en: "Thank you!", ok: true },
          { jp: "いいえ。", ro: "iie.", en: "No.", why: "That turns down the coffee rather bluntly." },
          { jp: "どうぞ。", ro: "douzo.", en: "Here you go.", why: "That's what they just said to you." }
        ] },
        { who: "them", jp: "じゃあ、また！", ro: "jaa, mata!", en: "See you later!" },
        { who: "you", options: [
          { jp: "じゃあ、また！", ro: "jaa, mata!", en: "See you later!", ok: true },
          { jp: "こんにちは！", ro: "konnichiwa!", en: "Hello!", why: "They're leaving, not arriving." },
          { jp: "お願いします。", ro: "onegai shimasu.", en: "Please.", why: "You're not asking for anything." }
        ] }
      ]
    },
    {
      id: "dl-intro", unit: "intro", title: "Meeting someone at a bar",
      scene: "The person next to you at the counter turns and smiles.",
      lines: [
        { who: "them", jp: "こんばんは！はじめまして。ユキです。", ro: "konbanwa! hajimemashite. yuki desu.", en: "Good evening! Nice to meet you. I'm Yuki." },
        { who: "you", options: [
          { jp: "はじめまして。ザックです。", ro: "hajimemashite. zakku desu.", en: "Nice to meet you. I'm Zach.", ok: true },
          { jp: "こちらこそ。", ro: "kochira koso.", en: "Likewise.", why: "Save that for after よろしくお願いします." },
          { jp: "お名前は？", ro: "onamae wa?", en: "What's your name?", why: "Yuki just told you." }
        ] },
        { who: "them", jp: "どこから来ましたか？", ro: "doko kara kimashita ka?", en: "Where are you from?" },
        { who: "you", options: [
          { jp: "アメリカから来ました。", ro: "amerika kara kimashita.", en: "I'm from America.", ok: true },
          { jp: "ザックです。", ro: "zakku desu.", en: "I'm Zach.", why: "That's your name, not where you're from." },
          { jp: "どこから来ましたか？", ro: "doko kara kimashita ka?", en: "Where are you from?", why: "Answer first, then you can ask back." }
        ] },
        { who: "them", jp: "そうですか！よろしくお願いします。", ro: "sou desu ka! yoroshiku onegai shimasu.", en: "Oh really! Nice to meet you." },
        { who: "you", options: [
          { jp: "こちらこそ、よろしくお願いします。", ro: "kochira koso, yoroshiku onegai shimasu.", en: "Likewise, nice to meet you.", ok: true },
          { jp: "さようなら。", ro: "sayounara.", en: "Goodbye.", why: "The conversation just started." },
          { jp: "おはようございます。", ro: "ohayou gozaimasu.", en: "Good morning.", why: "It's evening, and you've already greeted each other." }
        ] },
        { who: "them", jp: "日本語、上手ですね！", ro: "nihongo, jouzu desu ne!", en: "Your Japanese is good!" },
        { who: "you", options: [
          { jp: "いいえ、日本語は少しだけです。", ro: "iie, nihongo wa sukoshi dake desu.", en: "Oh no, I only speak a little.", ok: true },
          { jp: "はい、上手です。", ro: "hai, jouzu desu.", en: "Yes, I'm good.", why: "Agreeing with a compliment sounds boastful in Japanese." },
          { jp: "アメリカから来ました。", ro: "amerika kara kimashita.", en: "I'm from America.", why: "Doesn't answer the compliment." }
        ] }
      ]
    },
    {
      id: "dl-help", unit: "help", title: "You dropped something",
      scene: "A stranger taps your shoulder and says something quickly.",
      lines: [
        { who: "them", jp: "あの、これ、落としましたよ。", ro: "ano, kore, otoshimashita yo.", en: "Um, you dropped this." , fast: true },
        { who: "you", prompt: "You didn't catch it.", options: [
          { jp: "すみません、もう一度お願いします。", ro: "sumimasen, mou ichido onegai shimasu.", en: "Sorry, one more time please.", ok: true },
          { jp: "そうです。", ro: "sou desu.", en: "That's right.", why: "You don't know what they said yet." },
          { jp: "じゃあ、また。", ro: "jaa, mata.", en: "See you later.", why: "Walking off isn't the move here." }
        ] },
        { who: "them", jp: "これ、落としましたよ。", ro: "kore, otoshimashita yo.", en: "You dropped this." },
        { who: "you", options: [
          { jp: "あ、わかりました！ありがとうございます！", ro: "a, wakarimashita! arigatou gozaimasu!", en: "Oh, got it! Thank you!", ok: true },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "It really is yours." },
          { jp: "はじめまして。", ro: "hajimemashite.", en: "Nice to meet you.", why: "Thank them first!" }
        ] },
        { who: "them", jp: "英語を話せますか？", ro: "eigo o hanasemasu ka?", en: "Can you speak English?" },
        { who: "you", prompt: "Say yes, but that you're studying Japanese.", options: [
          { jp: "はい。でも、日本語を勉強しています。", ro: "hai. demo, nihongo o benkyou shite imasu.", en: "Yes. But I'm studying Japanese.", ok: true },
          { jp: "どういう意味ですか？", ro: "dou iu imi desu ka?", en: "What does that mean?", why: "You understood the question." },
          { jp: "ちょっと待ってください。", ro: "chotto matte kudasai.", en: "Wait a moment, please.", why: "No need to stall here." }
        ] },
        { who: "them", jp: "すごい！がんばってください！", ro: "sugoi! ganbatte kudasai!", en: "Amazing! Good luck with it!" },
        { who: "you", options: [
          { jp: "ありがとうございます！", ro: "arigatou gozaimasu!", en: "Thank you!", ok: true },
          { jp: "わかりません。", ro: "wakarimasen.", en: "I don't understand.", why: "They're just cheering you on." },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "Take the encouragement!" }
        ] }
      ]
    },
    {
      id: "dl-small", unit: "small", title: "Chat on the train",
      scene: "An older passenger notices your map and starts chatting.",
      lines: [
        { who: "them", jp: "旅行ですか？", ro: "ryokou desu ka?", en: "Are you traveling?" },
        { who: "you", options: [
          { jp: "はい、旅行で来ました。", ro: "hai, ryokou de kimashita.", en: "Yes, I'm here on a trip.", ok: true },
          { jp: "東京に住んでいます。", ro: "toukyou ni sunde imasu.", en: "I live in Tokyo.", why: "You're visiting, not living here." },
          { jp: "本当ですか？", ro: "hontou desu ka?", en: "Really?", why: "They asked you a question." }
        ] },
        { who: "them", jp: "日本は初めてですか？", ro: "nihon wa hajimete desu ka?", en: "Is this your first time in Japan?" },
        { who: "you", options: [
          { jp: "はい、日本は初めてです！", ro: "hai, nihon wa hajimete desu!", en: "Yes, it's my first time!", ok: true },
          { jp: "エンジニアです。", ro: "enjinia desu.", en: "I'm an engineer.", why: "They didn't ask about work yet." },
          { jp: "いいですね。", ro: "ii desu ne.", en: "That's nice.", why: "Doesn't answer the question." }
        ] },
        { who: "them", jp: "いいですね！どのくらいいますか？", ro: "ii desu ne! dono kurai imasu ka?", en: "How nice! How long are you staying?" },
        { who: "you", options: [
          { jp: "一週間ぐらいいます。", ro: "isshuukan gurai imasu.", en: "About a week.", ok: true },
          { jp: "日本が大好きです。", ro: "nihon ga daisuki desu.", en: "I love Japan.", why: "Sweet, but they asked how long." },
          { jp: "どこに住んでいますか？", ro: "doko ni sunde imasu ka?", en: "Where do you live?", why: "Answer their question first." }
        ] },
        { who: "them", jp: "お仕事は何ですか？", ro: "oshigoto wa nan desu ka?", en: "What do you do for work?" },
        { who: "you", options: [
          { jp: "エンジニアです。", ro: "enjinia desu.", en: "I'm an engineer.", ok: true },
          { jp: "旅行で来ました。", ro: "ryokou de kimashita.", en: "I'm here on a trip.", why: "That's why you're here, not your job." },
          { jp: "一週間ぐらいいます。", ro: "isshuukan gurai imasu.", en: "About a week.", why: "They asked about work." }
        ] },
        { who: "them", jp: "へえ、すごいですね！", ro: "hee, sugoi desu ne!", en: "Wow, that's impressive!" },
        { who: "you", prompt: "Thank them and ask about their work.", options: [
          { jp: "ありがとうございます。お仕事は何ですか？", ro: "arigatou gozaimasu. oshigoto wa nan desu ka?", en: "Thanks. What do you do?", ok: true },
          { jp: "はじめまして。", ro: "hajimemashite.", en: "Nice to meet you.", why: "Too late for that, you've been chatting a while." },
          { jp: "さようなら。", ro: "sayounara.", en: "Goodbye.", why: "Keep the conversation going!" }
        ] }
      ]
    },
    {
      id: "dl-likes", unit: "likes", title: "Talking hobbies",
      scene: "You're sharing a table at a crowded ramen shop.",
      lines: [
        { who: "them", jp: "趣味は何ですか？", ro: "shumi wa nan desu ka?", en: "What are your hobbies?" },
        { who: "you", options: [
          { jp: "ゲームが好きです。", ro: "geemu ga suki desu.", en: "I like video games.", ok: true },
          { jp: "なるほど。", ro: "naruhodo.", en: "I see.", why: "They asked you something." },
          { jp: "趣味は何ですか？", ro: "shumi wa nan desu ka?", en: "What are your hobbies?", why: "Answer before asking back." }
        ] },
        { who: "them", jp: "本当ですか？わたしも！", ro: "hontou desu ka? watashi mo!", en: "Really? Me too!" },
        { who: "you", options: [
          { jp: "すごい！何が好きですか？", ro: "sugoi! nani ga suki desu ka?", en: "Awesome! What do you like?", ok: true },
          { jp: "あまり好きじゃないです。", ro: "amari suki ja nai desu.", en: "I don't really like it.", why: "You just said you like games!" },
          { jp: "わかりません。", ro: "wakarimasen.", en: "I don't understand.", why: "You understood fine." }
        ] },
        { who: "them", jp: "マリオが大好きです！アニメも見ますか？", ro: "mario ga daisuki desu! anime mo mimasu ka?", en: "I love Mario! Do you watch anime too?" },
        { who: "you", options: [
          { jp: "はい、見ます！", ro: "hai, mimasu!", en: "Yes, I do!", ok: true },
          { jp: "ゲームが好きです。", ro: "geemu ga suki desu.", en: "I like video games.", why: "They asked about anime." },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "It's a question, not a claim." }
        ] },
        { who: "them", jp: "週末は何をしますか？", ro: "shuumatsu wa nani o shimasu ka?", en: "What do you do on weekends?" },
        { who: "you", options: [
          { jp: "そうですね…ゲームと音楽です！", ro: "sou desu ne… geemu to ongaku desu!", en: "Hmm… games and music!", ok: true },
          { jp: "いいえ。", ro: "iie.", en: "No.", why: "It isn't a yes/no question." },
          { jp: "お名前は？", ro: "onamae wa?", en: "What's your name?", why: "Off topic." }
        ] },
        { who: "them", jp: "なるほど！いいですね！", ro: "naruhodo! ii desu ne!", en: "I see! Sounds great!" }
      ]
    },
    {
      id: "dl-nums", unit: "nums", title: "At a market stall",
      scene: "You spot a cool keychain at a street market.",
      lines: [
        { who: "you", prompt: "Ask how much it is.", options: [
          { jp: "すみません、これはいくらですか？", ro: "sumimasen, kore wa ikura desu ka?", en: "Excuse me, how much is this?", ok: true },
          { jp: "これは日本語で何ですか？", ro: "kore wa nihongo de nan desu ka?", en: "What's this called in Japanese?", why: "Good question, but you want the price." },
          { jp: "千円。", ro: "sen en.", en: "1,000 yen.", why: "That's an answer, not a question." }
        ] },
        { who: "them", jp: "五百円です。", ro: "gohyaku en desu.", en: "It's 500 yen." },
        { who: "you", prompt: "How much did they say?", options: [
          { jp: "五百円", ro: "gohyaku en", en: "500 yen", ok: true },
          { jp: "五十円", ro: "gojuu en", en: "50 yen", why: "五十 is 50. They said 五百 (5 × 100)." },
          { jp: "千円", ro: "sen en", en: "1,000 yen", why: "Listen again: 五百 is 5 × 100." }
        ] },
        { who: "you", prompt: "Buy it.", options: [
          { jp: "じゃあ、これをください。", ro: "jaa, kore o kudasai.", en: "Then I'll take this one.", ok: true },
          { jp: "いくらですか？", ro: "ikura desu ka?", en: "How much is it?", why: "You already know the price." },
          { jp: "ごちそうさまでした。", ro: "gochisousama deshita.", en: "Thanks for the meal.", why: "That's for after eating." }
        ] },
        { who: "them", jp: "ありがとうございます！", ro: "arigatou gozaimasu!", en: "Thank you very much!" }
      ]
    },
    {
      id: "dl-time", unit: "time", title: "Getting a table",
      scene: "You and a friend walk up to a popular restaurant.",
      lines: [
        { who: "them", jp: "いらっしゃいませ！何人ですか？", ro: "irasshaimase! nannin desu ka?", en: "Welcome! How many people?" },
        { who: "you", options: [
          { jp: "二人です。", ro: "futari desu.", en: "Two people.", ok: true },
          { jp: "二つください。", ro: "futatsu kudasai.", en: "Two, please.", why: "二つ counts things. For people it's 二人." },
          { jp: "三時です。", ro: "sanji desu.", en: "It's 3 o'clock.", why: "They asked how many people." }
        ] },
        { who: "them", jp: "すみません、今いっぱいです。七時半はどうですか？", ro: "sumimasen, ima ippai desu. shichiji han wa dou desu ka?", en: "Sorry, we're full right now. How about 7:30?" },
        { who: "you", prompt: "Check what time it is now.", options: [
          { jp: "今、何時ですか？", ro: "ima, nanji desu ka?", en: "What time is it now?", ok: true },
          { jp: "何人ですか？", ro: "nannin desu ka?", en: "How many people?", why: "That's their question to you." },
          { jp: "いくらですか？", ro: "ikura desu ka?", en: "How much is it?", why: "You want the time, not a price." }
        ] },
        { who: "them", jp: "今、七時です。", ro: "ima, shichiji desu.", en: "It's 7 o'clock now." },
        { who: "you", prompt: "Take the 7:30 table.", options: [
          { jp: "わかりました。七時半、お願いします。", ro: "wakarimashita. shichiji han, onegai shimasu.", en: "Got it. 7:30, please.", ok: true },
          { jp: "明日、お願いします。", ro: "ashita, onegai shimasu.", en: "Tomorrow, please.", why: "You want to eat today!" },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "Nothing to correct." }
        ] },
        { who: "them", jp: "お待たせしました。ご注文は？", ro: "omatase shimashita. gochuumon wa?", en: "Thanks for waiting. What would you like to order?" },
        { who: "you", prompt: "Order two beers.", options: [
          { jp: "ビールを二つください。", ro: "biiru o futatsu kudasai.", en: "Two beers, please.", ok: true },
          { jp: "ビールを二人ください。", ro: "biiru o futari kudasai.", en: "Two people of beer, please.", why: "二人 counts people. For things it's 二つ." },
          { jp: "一万円です。", ro: "ichiman en desu.", en: "It's 10,000 yen.", why: "That's a price, not an order." }
        ] },
        { who: "them", jp: "はい！全部で千円です。", ro: "hai! zenbu de sen en desu.", en: "Sure! That's 1,000 yen in total." },
        { who: "you", prompt: "How much was that?", options: [
          { jp: "千円", ro: "sen en", en: "1,000 yen", ok: true },
          { jp: "百円", ro: "hyaku en", en: "100 yen", why: "百 is 100. They said 千 (1,000)." },
          { jp: "一万円", ro: "ichiman en", en: "10,000 yen", why: "万 is 10,000. They said 千 (1,000)." }
        ] }
      ]
    },
    {
      id: "dl-food", unit: "food", title: "Izakaya night",
      scene: "You walk into a busy izakaya (Japanese pub).",
      lines: [
        { who: "them", jp: "いらっしゃいませ！何を飲みますか？", ro: "irasshaimase! nani o nomimasu ka?", en: "Welcome! What would you like to drink?" },
        { who: "you", options: [
          { jp: "ビールをお願いします。", ro: "biiru o onegai shimasu.", en: "A beer, please.", ok: true },
          { jp: "ごちそうさまでした。", ro: "gochisousama deshita.", en: "Thanks for the meal.", why: "You haven't eaten yet." },
          { jp: "お会計お願いします。", ro: "okaikei onegai shimasu.", en: "The check, please.", why: "You just sat down!" }
        ] },
        { who: "them", jp: "乾杯！", ro: "kanpai!", en: "Cheers!", note: "The group at the next table raises their glasses to you." },
        { who: "you", options: [
          { jp: "乾杯！", ro: "kanpai!", en: "Cheers!", ok: true },
          { jp: "いただきます。", ro: "itadakimasu.", en: "(before eating)", why: "Close, but glasses are up: it's a toast." },
          { jp: "すみません。", ro: "sumimasen.", en: "Excuse me.", why: "Join the toast!" }
        ] },
        { who: "them", jp: "これ、どうぞ。おいしいですよ！", ro: "kore, douzo. oishii desu yo!", en: "Here, try this. It's tasty!" },
        { who: "you", options: [
          { jp: "いただきます！…おいしい！", ro: "itadakimasu! … oishii!", en: "Thanks! … Delicious!", ok: true },
          { jp: "これをください。", ro: "kore o kudasai.", en: "This one, please.", why: "They're already giving it to you." },
          { jp: "わたしも。", ro: "watashi mo.", en: "Me too.", why: "Doesn't fit here." }
        ] },
        { who: "them", jp: "一緒に飲みませんか？", ro: "issho ni nomimasen ka?", en: "Want to drink with us?" },
        { who: "you", options: [
          { jp: "いいですね！ぜひ！", ro: "ii desu ne! zehi!", en: "Sounds great! Definitely!", ok: true },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "It's an invitation, not a claim." },
          { jp: "どこから来ましたか？", ro: "doko kara kimashita ka?", en: "Where are you from?", why: "Answer the invite first." }
        ] },
        { who: "you", prompt: "Later: get the bill from the staff.", options: [
          { jp: "すみません、お会計お願いします。", ro: "sumimasen, okaikei onegai shimasu.", en: "Excuse me, the check please.", ok: true },
          { jp: "乾杯！", ro: "kanpai!", en: "Cheers!", why: "That won't get you the bill." },
          { jp: "おすすめは何ですか？", ro: "osusume wa nan desu ka?", en: "What do you recommend?", why: "You're done ordering." }
        ] },
        { who: "them", jp: "ありがとうございました！", ro: "arigatou gozaimashita!", en: "Thank you very much!" },
        { who: "you", prompt: "Thank them for the meal as you leave.", options: [
          { jp: "ごちそうさまでした！", ro: "gochisousama deshita!", en: "Thanks for the meal!", ok: true },
          { jp: "いただきます！", ro: "itadakimasu!", en: "(before eating)", why: "That's for the start of a meal." },
          { jp: "はじめまして！", ro: "hajimemashite!", en: "Nice to meet you!", why: "You're leaving." }
        ] }
      ]
    },
    {
      id: "dl-around", unit: "around", title: "Finding the station",
      scene: "You're turned around in a side street. You stop someone.",
      lines: [
        { who: "you", options: [
          { jp: "すみません、駅はどこですか？", ro: "sumimasen, eki wa doko desu ka?", en: "Excuse me, where is the station?", ok: true },
          { jp: "乾杯！", ro: "kanpai!", en: "Cheers!", why: "Wrong situation entirely." },
          { jp: "まっすぐ。", ro: "massugu.", en: "Straight ahead.", why: "That's a direction, not a question." }
        ] },
        { who: "them", jp: "駅ですか？あそこです。まっすぐ行って、右です。", ro: "eki desu ka? asoko desu. massugu itte, migi desu.", en: "The station? It's over there. Go straight, then right." },
        { who: "you", prompt: "Check the directions.", options: [
          { jp: "まっすぐ、右ですね？", ro: "massugu, migi desu ne?", en: "Straight, then right?", ok: true },
          { jp: "まっすぐ、左ですね？", ro: "massugu, hidari desu ne?", en: "Straight, then left?", why: "They said 右 (right)." },
          { jp: "トイレはどこですか？", ro: "toire wa doko desu ka?", en: "Where's the bathroom?", why: "Focus on the station!" }
        ] },
        { who: "them", jp: "はい、そうです。", ro: "hai, sou desu.", en: "Yes, that's right." },
        { who: "you", prompt: "Ask if it's close.", options: [
          { jp: "近いですか？", ro: "chikai desu ka?", en: "Is it close?", ok: true },
          { jp: "遠い。", ro: "tooi.", en: "Far.", why: "That's a statement, and you don't know yet." },
          { jp: "いくらですか？", ro: "ikura desu ka?", en: "How much is it?", why: "Directions are free!" }
        ] },
        { who: "them", jp: "はい、五分ぐらいです。", ro: "hai, gofun gurai desu.", en: "Yes, about five minutes." },
        { who: "you", options: [
          { jp: "ありがとうございます！", ro: "arigatou gozaimasu!", en: "Thank you!", ok: true },
          { jp: "道に迷いました。", ro: "michi ni mayoimashita.", en: "I'm lost.", why: "Not anymore!" },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "They helped you." }
        ] }
      ]
    },
    {
      id: "dl-react", unit: "react", title: "A day out with a new friend",
      scene: "You're walking around a temple with someone you met yesterday.",
      lines: [
        { who: "them", jp: "見て！あの猫、かわいい！", ro: "mite! ano neko, kawaii!", en: "Look! That cat is so cute!" },
        { who: "you", options: [
          { jp: "かわいい！", ro: "kawaii!", en: "So cute!", ok: true },
          { jp: "疲れました。", ro: "tsukaremashita.", en: "I'm tired.", why: "Look at the cat first!" },
          { jp: "ちょっと…", ro: "chotto…", en: "It's a bit…", why: "Who doesn't like cats?" }
        ] },
        { who: "them", jp: "このお寺、きれいですね。", ro: "kono otera, kirei desu ne.", en: "This temple is beautiful, isn't it?" },
        { who: "you", options: [
          { jp: "そうですね。楽しいです！", ro: "sou desu ne. tanoshii desu!", en: "It really is. I'm having fun!", ok: true },
          { jp: "えー！", ro: "ee!", en: "What?!", why: "Nothing surprising was said." },
          { jp: "大丈夫です。", ro: "daijoubu desu.", en: "I'm OK / No thanks.", why: "They weren't offering anything." }
        ] },
        { who: "them", jp: "疲れましたか？", ro: "tsukaremashita ka?", en: "Are you tired?" },
        { who: "you", options: [
          { jp: "はい、ちょっと疲れました。", ro: "hai, chotto tsukaremashita.", en: "Yeah, a little tired.", ok: true },
          { jp: "おもしろい！", ro: "omoshiroi!", en: "Interesting!", why: "They asked how you feel." },
          { jp: "かわいい！", ro: "kawaii!", en: "Cute!", why: "The cat has left." }
        ] },
        { who: "them", jp: "じゃあ、カラオケはどう？", ro: "jaa, karaoke wa dou?", en: "Then how about karaoke?" },
        { who: "you", prompt: "You don't want to sing. Decline politely.", options: [
          { jp: "カラオケは、ちょっと…", ro: "karaoke wa, chotto…", en: "Karaoke's a bit…", ok: true },
          { jp: "いいですね！", ro: "ii desu ne!", en: "Sounds good!", why: "That's a yes." },
          { jp: "いいえ！", ro: "iie!", en: "No!", why: "Too blunt. Trail off with ちょっと instead." }
        ] },
        { who: "them", jp: "大丈夫！じゃあ、ラーメンは？", ro: "daijoubu! jaa, raamen wa?", en: "No problem! How about ramen, then?" },
        { who: "you", options: [
          { jp: "いいですね！うれしいです！", ro: "ii desu ne! ureshii desu!", en: "Sounds great! I'd love that!", ok: true },
          { jp: "ちょっと…", ro: "chotto…", en: "It's a bit…", why: "Ramen is a great idea!" },
          { jp: "わかりません。", ro: "wakarimasen.", en: "I don't understand.", why: "You understood ラーメン!" }
        ] }
      ]
    },
    {
      id: "dl-bye", unit: "bye", title: "End of the night",
      scene: "It's getting late after a great evening with new friends.",
      lines: [
        { who: "them", jp: "そろそろ帰ります。", ro: "sorosoro kaerimasu.", en: "I should head home soon." },
        { who: "you", options: [
          { jp: "今日は楽しかったです！", ro: "kyou wa tanoshikatta desu!", en: "I had a great time today!", ok: true },
          { jp: "はじめまして。", ro: "hajimemashite.", en: "Nice to meet you.", why: "That's for the start." },
          { jp: "いただきます。", ro: "itadakimasu.", en: "(before eating)", why: "Dinner's over." }
        ] },
        { who: "them", jp: "わたしも！一緒に写真を撮りませんか？", ro: "watashi mo! issho ni shashin o torimasen ka?", en: "Me too! Want to take a photo together?" },
        { who: "you", options: [
          { jp: "いいですね！", ro: "ii desu ne!", en: "Sounds good!", ok: true },
          { jp: "道に迷いました。", ro: "michi ni mayoimashita.", en: "I'm lost.", why: "Not the time." },
          { jp: "ちがいます。", ro: "chigaimasu.", en: "That's not right.", why: "It's an invitation." }
        ] },
        { who: "them", jp: "インスタやってますか？", ro: "insuta yattemasu ka?", en: "Are you on Instagram?" },
        { who: "you", options: [
          { jp: "はい！LINEも交換しませんか？", ro: "hai! rain mo koukan shimasen ka?", en: "Yes! Want to swap LINE too?", ok: true },
          { jp: "写真を撮ってもいいですか？", ro: "shashin o totte mo ii desu ka?", en: "May I take a photo?", why: "You just took one." },
          { jp: "お会計お願いします。", ro: "okaikei onegai shimasu.", en: "The check, please.", why: "They asked about Instagram." }
        ] },
        { who: "them", jp: "もちろん！また会いましょう！", ro: "mochiron! mata aimashou!", en: "Of course! Let's meet again!" },
        { who: "you", options: [
          { jp: "はい、また会いましょう！気をつけて！", ro: "hai, mata aimashou! ki o tsukete!", en: "Yes, let's! Get home safe!", ok: true },
          { jp: "いらっしゃいませ！", ro: "irasshaimase!", en: "Welcome!", why: "That's what shop staff say." },
          { jp: "疲れました。", ro: "tsukaremashita.", en: "I'm tired.", why: "True, but say goodbye properly!" }
        ] }
      ]
    }
  ]
};
