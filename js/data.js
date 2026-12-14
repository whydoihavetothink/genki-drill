// Vocabulary from vocab_genki.pdf (Genki I: Greetings, Lessons 1-3) + words that appear in the 2023 exam.
// Row format: [kana, kanji|"" , czech, english]
window.DECKS = [
  { id: 'greet', name: 'Greetings', sub: 'あいさつ', rows: [
    ['おはよう', '', 'Dobré ráno. (neformálně)', 'Good morning.'],
    ['おはよう ございます', '', 'Dobré ráno. (zdvořile)', 'Good morning. (polite)'],
    ['こんにちは', '', 'Dobrý den.', 'Good afternoon.'],
    ['こんばんは', '', 'Dobrý večer.', 'Good evening.'],
    ['さようなら', '', 'Na shledanou.', 'Good-bye.'],
    ['おやすみなさい', '', 'Dobrou noc.', 'Good night.'],
    ['ありがとう', '', 'Děkuji. (neformálně)', 'Thank you.'],
    ['ありがとう ございます', '', 'Děkuji. (zdvořile)', 'Thank you. (polite)'],
    ['すみません', '', 'Promiňte.; Omlouvám se.', 'Excuse me.; I\'m sorry.'],
    ['いいえ', '', 'Ne.; Není zač.', 'No.; Not at all.'],
    ['いってきます', '', 'Odcházím (a vrátím se).', 'I\'ll go and come back.'],
    ['いってらっしゃい', '', 'Šťastnou cestu (a vrať se).', 'Please go and come back.'],
    ['ただいま', '', 'Už jsem doma.', 'I\'m home.'],
    ['おかえりなさい', '', 'Vítej doma.', 'Welcome home.'],
    ['いただきます', '', 'Dobrou chuť. (před jídlem)', 'Thank you for the meal. (before eating)'],
    ['ごちそうさまでした', '', 'Děkuji za jídlo. (po jídle)', 'Thank you for the meal. (after eating)'],
    ['はじめまして', '', 'Těší mě. (při seznámení)', 'How do you do?'],
    ['よろしく おねがいします', '', 'Rád vás poznávám.', 'Nice to meet you.'],
  ]},
  { id: 'l1', name: 'Lesson 1 · Vocabulary', sub: 'たんご', rows: [
    ['あの', '', 'ehm…', 'um…'],
    ['いま', '今', 'teď', 'now'],
    ['えいご', '英語', 'angličtina', 'English (language)'],
    ['ええ', '', 'ano (hovorově)', 'yes'],
    ['がくせい', '学生', 'student', 'student'],
    ['〜ご', '〜語', '…ština (jazyk)', '…language'],
    ['にほんご', '日本語', 'japonština', 'Japanese language'],
    ['こうこう', '高校', 'střední škola', 'high school'],
    ['ごご', '午後', 'odpoledne (p.m.)', 'P.M.'],
    ['ごぜん', '午前', 'dopoledne (a.m.)', 'A.M.'],
    ['〜さい', '〜歳', '…let (věk)', '…years old'],
    ['〜さん', '', 'pan / paní / slečna …', 'Mr./Ms. …'],
    ['〜じ', '〜時', '…hodin', '…o\'clock'],
    ['〜じん', '〜人', '…-ec (národnost)', '…people'],
    ['にほんじん', '日本人', 'Japonec', 'Japanese person'],
    ['せんこう', '専攻', 'studijní obor', 'major'],
    ['せんせい', '先生', 'učitel; profesor', 'teacher; Professor'],
    ['そうです', '', 'Je to tak.', 'That\'s right.'],
    ['そうですか', '', 'Aha.; Opravdu?', 'I see.; Is that so?'],
    ['だいがく', '大学', 'univerzita', 'college; university'],
    ['でんわ', '電話', 'telefon', 'telephone'],
    ['ともだち', '友だち', 'kamarád', 'friend'],
    ['なまえ', '名前', 'jméno', 'name'],
    ['なん／なに', '何', 'co', 'what'],
    ['にほん', '日本', 'Japonsko', 'Japan'],
    ['〜ねんせい', '〜年生', 'student …. ročníku', '…year student'],
    ['いちねんせい', '一年生', 'student prvního ročníku', 'first-year student'],
    ['はい', '', 'ano', 'yes'],
    ['はん', '半', 'půl', 'half'],
    ['ばんごう', '番号', 'číslo', 'number'],
    ['りゅうがくせい', '留学生', 'zahraniční student', 'international student'],
    ['わたし', '私', 'já', 'I'],
  ]},
  { id: 'l1x', name: 'Lesson 1 · Countries, majors, jobs, family', sub: 'くに・せんこう・しごと・かぞく', rows: [
    ['アメリカ', '', 'USA; Amerika', 'U.S.A.'],
    ['イギリス', '', 'Británie; Anglie', 'Britain'],
    ['オーストラリア', '', 'Austrálie', 'Australia'],
    ['かんこく', '韓国', 'Korea', 'Korea'],
    ['スウェーデン', '', 'Švédsko', 'Sweden'],
    ['ちゅうごく', '中国', 'Čína', 'China'],
    ['かがく', '科学', 'přírodní vědy', 'science'],
    ['アジアけんきゅう', '', 'asijská studia', 'Asian studies'],
    ['けいざい', '経済', 'ekonomie', 'economics'],
    ['こくさいかんけい', '国際関係', 'mezinárodní vztahy', 'international relations'],
    ['コンピューター', '', 'počítač; informatika', 'computer'],
    ['じんるいがく', '人類学', 'antropologie', 'anthropology'],
    ['せいじ', '政治', 'politika; politologie', 'politics'],
    ['ビジネス', '', 'byznys; obchod', 'business'],
    ['ぶんがく', '文学', 'literatura', 'literature'],
    ['れきし', '歴史', 'historie; dějiny', 'history'],
    ['しごと', '仕事', 'práce; zaměstnání', 'job; work; occupation'],
    ['いしゃ', '医者', 'lékař', 'doctor'],
    ['かいしゃいん', '会社員', 'zaměstnanec firmy', 'office worker'],
    ['こうこうせい', '高校生', 'středoškolák', 'high school student'],
    ['しゅふ', '主婦', 'žena v domácnosti', 'housewife'],
    ['だいがくいんせい', '大学院生', 'postgraduální student', 'graduate student'],
    ['だいがくせい', '大学生', 'vysokoškolák', 'college student'],
    ['べんごし', '弁護士', 'právník; advokát', 'lawyer'],
    ['おかあさん', 'お母さん', 'matka; maminka', 'mother'],
    ['おとうさん', 'お父さん', 'otec; tatínek', 'father'],
    ['おねえさん', 'お姉さん', 'starší sestra', 'older sister'],
    ['おにいさん', 'お兄さん', 'starší bratr', 'older brother'],
    ['いもうと', '妹', 'mladší sestra', 'younger sister'],
    ['おとうと', '弟', 'mladší bratr', 'younger brother'],
  ]},
  { id: 'l2', name: 'Lesson 2 · Vocabulary', sub: 'たんご', rows: [
    ['これ', '', 'toto (u mě)', 'this one'],
    ['それ', '', 'to (u tebe)', 'that one'],
    ['あれ', '', 'tamto (daleko od obou)', 'that one (over there)'],
    ['どれ', '', 'které (z nich)', 'which one'],
    ['この', '', 'tento … (+ podst. jméno)', 'this …'],
    ['その', '', 'ten … (+ podst. jméno)', 'that …'],
    ['あの', '', 'tamten … (+ podst. jméno)', 'that … (over there)'],
    ['どの', '', 'který … (+ podst. jméno)', 'which …'],
    ['ここ', '', 'tady', 'here'],
    ['そこ', '', 'tam (u tebe)', 'there'],
    ['あそこ', '', 'tamhle', 'over there'],
    ['どこ', '', 'kde', 'where'],
    ['だれ', '', 'kdo', 'who'],
    ['おいしい', '', 'chutný; dobrý (o jídle)', 'delicious'],
    ['さかな', '魚', 'ryba', 'fish'],
    ['とんかつ', '', 'vepřový řízek', 'pork cutlet'],
    ['にく', '肉', 'maso', 'meat'],
    ['メニュー', '', 'jídelní lístek', 'menu'],
    ['やさい', '野菜', 'zelenina', 'vegetable'],
    ['えんぴつ', '鉛筆', 'tužka', 'pencil'],
    ['かさ', '傘', 'deštník', 'umbrella'],
    ['かばん', '', 'taška', 'bag'],
    ['くつ', '靴', 'boty', 'shoes'],
    ['さいふ', '財布', 'peněženka', 'wallet'],
    ['ジーンズ', '', 'džíny', 'jeans'],
    ['じしょ', '辞書', 'slovník', 'dictionary'],
    ['じてんしゃ', '自転車', 'jízdní kolo', 'bicycle'],
    ['しんぶん', '新聞', 'noviny', 'newspaper'],
    ['ティーシャツ', 'Tシャツ', 'tričko', 'T-shirt'],
    ['とけい', '時計', 'hodinky; hodiny', 'watch; clock'],
    ['ノート', '', 'sešit', 'notebook'],
    ['ペン', '', 'pero', 'pen'],
    ['ぼうし', '帽子', 'čepice; klobouk', 'hat; cap'],
    ['ほん', '本', 'kniha', 'book'],
    ['きっさてん', '喫茶店', 'kavárna', 'cafe'],
    ['ぎんこう', '銀行', 'banka', 'bank'],
    ['トイレ', '', 'toaleta; záchod', 'toilet; restroom'],
    ['としょかん', '図書館', 'knihovna', 'library'],
    ['ゆうびんきょく', '郵便局', 'pošta', 'post office'],
    ['いくら', '', 'kolik (stojí)', 'how much'],
    ['〜えん', '〜円', '…jenů', '…yen'],
    ['たかい', '高い', 'drahý; vysoký', 'expensive; high'],
    ['いらっしゃいませ', '', 'Vítejte (v obchodě).', 'Welcome (to our store).'],
    ['おねがいします', '', '…, prosím.', '…, please.'],
    ['ください', '', 'Dejte mi, prosím …', 'Please give me…'],
    ['じゃあ', '', 'tak tedy…', 'then…; if that is the case…'],
    ['どうぞ', '', 'Prosím.; Tady máte.', 'Please.; Here it is.'],
    ['どうも', '', 'Díky.', 'Thank you.'],
  ]},
  { id: 'l2x', name: 'Lesson 2 · Menu & classroom', sub: 'メニュー・きょうしつ', rows: [
    ['ていしょく', '定食', 'menu; hotové jídlo', 'set meal'],
    ['スパゲッティ', '', 'špagety', 'spaghetti'],
    ['カレー', '', 'kari', 'curry'],
    ['そば', '', 'soba (pohankové nudle)', 'soba noodles'],
    ['うどん', '', 'udon (pšeničné nudle)', 'udon noodles'],
    ['サンドイッチ', '', 'sendvič', 'sandwich'],
    ['アイスクリーム', '', 'zmrzlina', 'ice cream'],
    ['ラーメン', '', 'rámen', 'ramen'],
    ['ハンバーガー', '', 'hamburger', 'hamburger'],
    ['コーヒー', '', 'káva', 'coffee'],
    ['コーラ', '', 'kola', 'cola'],
    ['サラダ', '', 'salát', 'salad'],
    ['こうちゃ', '紅茶', 'černý čaj', 'black tea'],
    ['ジュース', '', 'džus', 'juice'],
    ['ミルク', '', 'mléko', 'milk'],
    ['こくばん', '黒板', 'tabule', 'blackboard'],
    ['でんき', '電気', 'světlo; elektřina', 'light; electricity'],
    ['カーテン', '', 'závěs', 'curtain'],
    ['ドア', '', 'dveře', 'door'],
    ['まど', '窓', 'okno', 'window'],
    ['けしゴム', '消しゴム', 'guma (na gumování)', 'eraser'],
    ['つくえ', '机', 'stůl (psací)', 'desk'],
    ['いす', '', 'židle', 'chair'],
    ['わかりましたか', '', 'Rozumíte?', 'Do you understand?'],
    ['わかりました', '', 'Rozumím.', 'I understand.'],
    ['わかりません', '', 'Nerozumím.; Nevím.', 'I don\'t understand.; I don\'t know.'],
    ['ゆっくり いってください', '', 'Řekněte to pomalu, prosím.', 'Please say it slowly.'],
    ['もういちど いってください', '', 'Řekněte to ještě jednou, prosím.', 'Please say it again.'],
    ['ちょっと まってください', '', 'Počkejte chvilku, prosím.', 'Please wait.'],
    ['きいてください', '', 'Poslouchejte, prosím.', 'Please listen.'],
  ]},
  { id: 'l3', name: 'Lesson 3 · Nouns', sub: 'めいし', rows: [
    ['えいが', '映画', 'film', 'movie'],
    ['おんがく', '音楽', 'hudba', 'music'],
    ['ざっし', '雑誌', 'časopis', 'magazine'],
    ['スポーツ', '', 'sport', 'sports'],
    ['デート', '', 'rande', 'date (romantic)'],
    ['テニス', '', 'tenis', 'tennis'],
    ['テレビ', '', 'televize', 'TV'],
    ['あさごはん', '朝ご飯', 'snídaně', 'breakfast'],
    ['おさけ', 'お酒', 'saké; alkohol', 'sake; alcohol'],
    ['おちゃ', 'お茶', 'zelený čaj', 'green tea'],
    ['ばんごはん', '晩ご飯', 'večeře', 'dinner'],
    ['ひるごはん', '昼ご飯', 'oběd', 'lunch'],
    ['みず', '水', 'voda', 'water'],
    ['いえ', '家', 'dům; domov', 'home; house'],
    ['うち', '', 'domov; u mě doma', 'home; house; my place'],
    ['がっこう', '学校', 'škola', 'school'],
    ['あさ', '朝', 'ráno', 'morning'],
    ['あした', '明日', 'zítra', 'tomorrow'],
    ['いつ', '', 'kdy', 'when'],
    ['きょう', '今日', 'dnes', 'today'],
    ['〜ごろ', '', 'kolem … (o čase)', 'at about…'],
    ['こんばん', '今晩', 'dnes večer', 'tonight'],
    ['しゅうまつ', '週末', 'víkend', 'weekend'],
    ['どようび', '土曜日', 'sobota', 'Saturday'],
    ['にちようび', '日曜日', 'neděle', 'Sunday'],
    ['まいにち', '毎日', 'každý den', 'every day'],
    ['まいばん', '毎晩', 'každý večer', 'every night'],
  ]},
  { id: 'l3v', name: 'Lesson 3 · Verbs, adjectives, adverbs', sub: 'どうし・けいようし・ふくし', rows: [
    ['いく', '行く', 'jít; jet (kam に/へ)', 'to go'],
    ['かえる', '帰る', 'vrátit se (domů)', 'to go back; to return'],
    ['きく', '聞く', 'poslouchat; slyšet (〜を)', 'to listen; to hear'],
    ['のむ', '飲む', 'pít (〜を)', 'to drink'],
    ['はなす', '話す', 'mluvit (jazyk を/で)', 'to speak; to talk'],
    ['よむ', '読む', 'číst (〜を)', 'to read'],
    ['おきる', '起きる', 'vstávat', 'to get up'],
    ['たべる', '食べる', 'jíst (〜を)', 'to eat'],
    ['ねる', '寝る', 'spát; jít spát', 'to sleep; to go to sleep'],
    ['みる', '見る', 'dívat se; vidět (〜を)', 'to see; to look at; to watch'],
    ['くる', '来る', 'přijít (kam に/へ)', 'to come'],
    ['する', '', 'dělat (〜を)', 'to do'],
    ['べんきょうする', '勉強する', 'učit se; studovat (〜を)', 'to study'],
    ['いい', '', 'dobrý', 'good'],
    ['はやい', '早い', 'brzký; časný', 'early'],
    ['あまり', '', 'moc ne (+ zápor)', 'not much (+ negative)'],
    ['ぜんぜん', '全然', 'vůbec ne (+ zápor)', 'not at all (+ negative)'],
    ['たいてい', '', 'obvykle', 'usually'],
    ['ちょっと', '', 'trochu', 'a little'],
    ['ときどき', '時々', 'občas', 'sometimes'],
    ['よく', '', 'často; hodně', 'often; much'],
    ['そうですね', '', 'To je pravda.; Hm, tak…', 'That\'s right.; Let me see.'],
    ['でも', '', 'ale', 'but'],
    ['どうですか', '', 'Co třeba…?; Jaké je…?', 'How about…?; How is…?'],
  ]},
  { id: 'exam', name: 'Exam extras', sub: 'words from the 2023 exam that are not in the PDF', rows: [
    ['しゅくだい', '宿題', 'domácí úkol', 'homework'],
    ['くるま', '車', 'auto', 'car'],
    ['まいあさ', '毎朝', 'každé ráno', 'every morning'],
    ['げつようび', '月曜日', 'pondělí', 'Monday'],
    ['かようび', '火曜日', 'úterý', 'Tuesday'],
    ['すいようび', '水曜日', 'středa', 'Wednesday'],
    ['もくようび', '木曜日', 'čtvrtek', 'Thursday'],
    ['きんようび', '金曜日', 'pátek', 'Friday'],
    ['なんじ', '何時', 'kolik hodin', 'what time'],
    ['なんさい', '何歳', 'kolik let', 'how old'],
    ['はたち', '二十歳', 'dvacet let', '20 years old'],
    ['カナダ', '', 'Kanada', 'Canada'],
    ['ドイツ', '', 'Německo', 'Germany'],
    ['ドイツじん', 'ドイツ人', 'Němec', 'German person'],
    ['フィンランド', '', 'Finsko', 'Finland'],
    ['チェコ', '', 'Česko', 'Czechia'],
    ['チェコじん', 'チェコ人', 'Čech', 'Czech person'],
    ['チェコご', 'チェコ語', 'čeština', 'Czech language'],
    ['ホストファミリー', '', 'hostitelská rodina', 'host family'],
    ['バーベキュー', '', 'grilování', 'barbecue'],
    ['マクドナルド', '', 'McDonald\'s', 'McDonald\'s'],
    ['パソコン', '', 'počítač (PC)', 'personal computer'],
    ['スーパー', '', 'supermarket', 'supermarket'],
    ['ホテル', '', 'hotel', 'hotel'],
    ['ケータイ', '', 'mobil', 'mobile phone'],
    ['カフェ', '', 'kavárna (moderní)', 'cafe'],
    ['ひとり', '一人', 'jeden člověk', 'one person'],
    ['ふたり', '二人', 'dva lidé', 'two people'],
    ['いきましょう', '行きましょう', 'Pojďme.', 'Let\'s go.'],
  ]},
];

// Kanji needed for the exam's kanji section (numbers, people, months, days, yen, time).
window.KANJI = [
  ['一', 'いち', '1'], ['二', 'に', '2'], ['三', 'さん', '3'], ['四', 'よん／し', '4'], ['五', 'ご', '5'],
  ['六', 'ろく', '6'], ['七', 'なな／しち', '7'], ['八', 'はち', '8'], ['九', 'きゅう／く', '9'], ['十', 'じゅう', '10'],
  ['百', 'ひゃく', '100'], ['千', 'せん', '1000'], ['万', 'まん', '10 000'],
  ['円', 'えん', 'jen (měna) · yen'], ['時', 'じ', 'hodina · o\'clock'], ['分', 'ふん／ぷん', 'minuta · minute'], ['半', 'はん', 'půl · half'],
  ['人', 'にん／じん／ひと', 'člověk · person'], ['月', 'がつ／げつ', 'měsíc · month'], ['日', 'にち／か／ひ', 'den · day'],
];

// Kanji words: [kanji, reading, czech, english]
window.KANJI_WORDS = [
  ['一人', 'ひとり', 'jeden člověk', 'one person'], ['二人', 'ふたり', 'dva lidé', 'two people'],
  ['三人', 'さんにん', 'tři lidé', 'three people'], ['四人', 'よにん', 'čtyři lidé', 'four people'],
  ['五人', 'ごにん', 'pět lidí', 'five people'], ['六人', 'ろくにん', 'šest lidí', 'six people'],
  ['七人', 'ななにん|しちにん', 'sedm lidí', 'seven people'], ['八人', 'はちにん', 'osm lidí', 'eight people'],
  ['九人', 'きゅうにん', 'devět lidí', 'nine people'], ['十人', 'じゅうにん', 'deset lidí', 'ten people'],
  ['一月', 'いちがつ', 'leden', 'January'], ['二月', 'にがつ', 'únor', 'February'], ['三月', 'さんがつ', 'březen', 'March'],
  ['四月', 'しがつ', 'duben', 'April'], ['五月', 'ごがつ', 'květen', 'May'], ['六月', 'ろくがつ', 'červen', 'June'],
  ['七月', 'しちがつ', 'červenec', 'July'], ['八月', 'はちがつ', 'srpen', 'August'], ['九月', 'くがつ', 'září', 'September'],
  ['十月', 'じゅうがつ', 'říjen', 'October'], ['十一月', 'じゅういちがつ', 'listopad', 'November'], ['十二月', 'じゅうにがつ', 'prosinec', 'December'],
  ['一日', 'ついたち', 'prvního (den v měsíci)', '1st of the month'], ['二日', 'ふつか', 'druhého', '2nd'],
  ['三日', 'みっか', 'třetího', '3rd'], ['四日', 'よっか', 'čtvrtého', '4th'], ['五日', 'いつか', 'pátého', '5th'],
  ['六日', 'むいか', 'šestého', '6th'], ['七日', 'なのか', 'sedmého', '7th'], ['八日', 'ようか', 'osmého', '8th'],
  ['九日', 'ここのか', 'devátého', '9th'], ['十日', 'とおか', 'desátého', '10th'],
  ['十四日', 'じゅうよっか', 'čtrnáctého', '14th'], ['二十日', 'はつか', 'dvacátého', '20th'], ['二十四日', 'にじゅうよっか', 'dvacátého čtvrtého', '24th'],
  ['十一', 'じゅういち', '11', '11'], ['二十', 'にじゅう', '20', '20'], ['二十六', 'にじゅうろく', '26', '26'],
  ['三十五', 'さんじゅうご', '35', '35'], ['四十八', 'よんじゅうはち', '48', '48'], ['九十九', 'きゅうじゅうきゅう', '99', '99'],
  ['三百', 'さんびゃく', '300', '300'], ['六百', 'ろっぴゃく', '600', '600'], ['八百', 'はっぴゃく', '800', '800'],
  ['三千', 'さんぜん', '3000', '3000'], ['八千', 'はっせん', '8000', '8000'], ['一万', 'いちまん', '10 000', '10,000'],
  ['百円', 'ひゃくえん', '100 jenů', '100 yen'], ['千円', 'せんえん', '1000 jenů', '1000 yen'], ['五千円', 'ごせんえん', '5000 jenů', '5000 yen'],
  ['一時', 'いちじ', 'jedna hodina', '1 o\'clock'], ['四時', 'よじ', 'čtyři hodiny', '4 o\'clock'], ['七時', 'しちじ', 'sedm hodin', '7 o\'clock'],
  ['九時', 'くじ', 'devět hodin', '9 o\'clock'], ['十二時半', 'じゅうにじはん', 'půl jedné (12:30)', 'half past twelve'],
  ['五分', 'ごふん', 'pět minut', '5 minutes'], ['十分', 'じゅっぷん|じっぷん', 'deset minut', '10 minutes'],
];

// Romaji <-> kana transcription items taken straight from the 2023 exams, plus more of the same kind.
window.TRANSCRIBE = [
  'そうですね', 'きゅうじゅっぷん', 'あさごはん', 'ろくせんにひゃくえん', 'オーストラリア', 'ホストファミリー', 'スパゲッティ', 'スポーツ', 'バーベキュー',
  'しゅうまつ', 'ジュース', 'カナダ', 'どようび', 'コンピューター', 'おねがいします', 'じてんしゃ', 'ドイツじん', 'フィンランド', 'いらっしゃいませ',
  'すみません', 'よんじゅっぷん', 'ごせんろっぴゃくえん', 'イギリス', 'サンドイッチ', 'ケータイ', 'おちゃ', 'くるま',
  'まいばん', 'スーパー', 'かんこく', 'きんようび', 'パソコン', 'ともだち', 'ざっし', 'ドイツ', 'いきましょう', 'ホテル',
  'りゅうがくせい', 'ゆうびんきょく', 'きっさてん', 'としょかん', 'べんきょうします', 'ちゅうごく', 'スウェーデン', 'アイスクリーム', 'ハンバーガー',
  'ティーシャツ', 'メニュー', 'ジーンズ', 'コーヒー', 'ノート', 'いってらっしゃい', 'ごちそうさまでした', 'はっぴゃくえん', 'さんぜんえん', 'じゅういちじはん',
  'にちようび', 'げつようび', 'だいがくいんせい', 'こくさいかんけい', 'じんるいがく', 'ビジネス', 'テレビ', 'デート', 'マクドナルド', 'チェコ', 'カフェ', 'ラーメン',
];

// The real 2023 exam, both versions. kind: tocz | tojp | toromaji | tokana | kread | kwrite
window.EXAM2023 = [
  { title: '2023 exam · version A', parts: [
    { kind: 'tocz', title: 'Přeložte', pts: 5, items: [
      ['A: いま なんじ ですか。 B: じゅういち じ はん です。', 'A: Kolik je teď hodin? B: Je půl dvanácté (11:30).'],
      ['ともだち は まいにち マックドナルド で ハンバーガー を たべます。', 'Kamarád jí každý den v McDonaldu hamburger.'],
      ['A: その じてんしゃ は いくら です か。 B: さんまんろくせん えん です。', 'A: Kolik stojí to kolo? B: 36 000 jenů.'],
      ['おとうと は ぜんぜん おんがく を ききません。', 'Mladší bratr vůbec neposlouchá hudbu.'],
      ['やまださん の おかあさん の いもうと は しゅふ です。', 'Mladší sestra matky pana Jamady je žena v domácnosti.'],
    ]},
    { kind: 'tojp', title: 'Přeložte do japonštiny (čísla hiraganou)', pts: 5, items: [
      ['A: Promiňte, kolik je vám let? B: Je mi dvacet.', ['すみません、なんさいですか。はたちです。', 'すみません、おいくつですか。はたちです。', 'すみません、なんさいですか。にじゅっさいです。', 'すみません、おいくつですか。にじゅっさいです。']],
      ['Tamto není časopis pana Nováka, že?', ['あれはノヴァークさんのざっしじゃないですね。', 'あれはノヴァークさんのざっしじゃありませんね。', 'あれはノヴァークさんのざっしではありませんね。', 'あれはノバークさんのざっしじゃないですね。', 'あれはノバークさんのざっしじゃありませんね。']],
      ['Slečna Okamoto studuje ekonomii.', ['おかもとさんはけいざいをべんきょうします。', 'おかもとさんのせんこうはけいざいです。']],
      ['Nezahrajeme si zítra tenis?', ['あしたテニスをしませんか。']],
      ['Jana příliš nechodí do knihovny.', ['ヤナさんはあまりとしょかんにいきません。', 'ヤナさんはあまりとしょかんへいきません。', 'ヤナはあまりとしょかんにいきません。', 'ヤナはあまりとしょかんへいきません。']],
    ]},
    { kind: 'toromaji', title: 'Přepište do latinky', pts: 2, items: ['そうですね', 'きゅうじゅっぷん', 'あさごはん', 'ろくせんにひゃくえん', 'オーストラリア', 'ホストファミリー', 'スパゲッティ', 'スポーツ', 'バーベキュー'] },
    { kind: 'tokana', title: 'Přepište hiraganou/katakanou (zvolte správnou abecedu)', pts: 2, items: ['しゅうまつ', 'ジュース', 'カナダ', 'どようび', 'コンピューター', 'おねがいします', 'じてんしゃ', 'ドイツじん', 'フィンランド', 'いらっしゃいませ'] },
    { kind: 'kread', title: 'Uveďte význam slova a jeho čtení (hiraganou)', pts: 2, items: ['二人', '五月', '四日'] },
    { kind: 'kwrite', title: 'Přepište slova znaky kandži a napište význam', pts: 2, items: ['三人', '一日', '二十六'] },
  ]},
  { title: '2023 exam · version B', parts: [
    { kind: 'tocz', title: '1. Přeložte do češtiny', pts: 1, items: [
      ['いま なんじ ですか。—— しちじ はん です。', 'Kolik je teď hodin? — Je půl osmé (7:30).'],
      ['わたし は まいにち うち で テレビ を みます。', 'Každý den se doma dívám na televizi.'],
      ['A: その とけい は いくら です か。 B: いちまんにせん えん です。', 'A: Kolik stojí ty hodinky? B: 12 000 jenů.'],
      ['おとうと は あまり しゅくだい を しません。', 'Mladší bratr moc nedělá domácí úkoly.'],
      ['せんこう は にほんご です。', 'Můj obor je japonština.'],
    ]},
    { kind: 'tojp', title: '2. Přeložte do japonštiny (čísla hiraganou)', pts: 2, items: [
      ['A: Promiňte, kolik je vám let? B: Je mi osmnáct.', ['すみません、なんさいですか。じゅうはっさいです。', 'すみません、おいくつですか。じゅうはっさいです。']],
      ['Tamto není telefon pana Suzukiho, že?', ['あれはすずきさんのでんわじゃないですね。', 'あれはすずきさんのでんわじゃありませんね。', 'あれはすずきさんのでんわではありませんね。']],
      ['Slečna Tanaka pije každé ráno kávu.', ['たなかさんはまいあさコーヒーをのみます。']],
      ['Nepůjdeme zítra do kavárny?', ['あしたきっさてんにいきませんか。', 'あしたきっさてんへいきませんか。', 'あしたカフェにいきませんか。', 'あしたカフェへいきませんか。']],
      ['V neděli vůbec nečtu knihy.', ['にちようびにぜんぜんほんをよみません。', 'にちようびはぜんぜんほんをよみません。', 'わたしはにちようびにぜんぜんほんをよみません。', 'にちようびにほんをぜんぜんよみません。']],
    ]},
    { kind: 'toromaji', title: '3. Přepište do latinky', pts: 1, items: ['すみません', 'よんじゅっぷん', 'あさごはん', 'ごせんろっぴゃくえん', 'イギリス', 'サンドイッチ', 'ケータイ', 'おちゃ', 'くるま'] },
    { kind: 'tokana', title: '4. Přepište hiraganou nebo katakanou (zvolte správnou abecedu)', pts: 1, items: ['まいばん', 'スーパー', 'かんこく', 'きんようび', 'パソコン', 'ともだち', 'ざっし', 'ドイツ', 'いきましょう', 'ホテル'] },
  ]},
];

// Grammar notes (Genki I, lessons 1-3) - exactly what the exam sentences are built from.
window.GRAMMAR = [
  { id: 'desu', title: 'X は Y です', lesson: 1, body: `
<p><b>は</b> (psáno は, čteno <i>wa</i>) označuje téma věty, <b>です</b> je zdvořilé „je / jsem / jsou“. Podmět se často vynechává.</p>
<table><tr><td>わたし は がくせい です。</td><td>Jsem student.</td></tr>
<tr><td>せんこう は にほんご です。</td><td>(Můj) obor je japonština.</td></tr>
<tr><td>じゅういちじ はん です。</td><td>Je půl dvanácté.</td></tr></table>
<p class="tip">Zápor: <b>じゃないです</b> (hovorověji) = <b>じゃありません</b> = <b>ではありません</b> (formálněji).<br>あれ は ざっし じゃないです。 – Tamto není časopis.</p>` },
  { id: 'ka', title: 'Otázky: か, なん, いくら, だれ, どこ', lesson: 1, body: `
<p>Otázka vznikne přidáním <b>か</b> na konec věty. Slovosled se nemění, tázací slovo stojí tam, kde by byla odpověď.</p>
<table><tr><td>いま なんじ ですか。</td><td>Kolik je teď hodin?</td></tr>
<tr><td>なんさい ですか。／ おいくつ ですか。</td><td>Kolik je vám let?</td></tr>
<tr><td>その とけい は いくら ですか。</td><td>Kolik stojí ty hodinky?</td></tr>
<tr><td>これ は だれ の かばん ですか。</td><td>Čí je tohle taška?</td></tr>
<tr><td>トイレ は どこ ですか。</td><td>Kde je toaleta?</td></tr></table>` },
  { id: 'no', title: 'Přivlastňování: A の B', lesson: 1, body: `
<p><b>の</b> spojuje dvě podstatná jména: <b>A の B</b> = „B (patřící k) A“. Pořadí je <u>opačné</u> než v češtině – hlavní slovo je vždy poslední.</p>
<table><tr><td>たなかさん の でんわ</td><td>telefon pana Tanaky</td></tr>
<tr><td>にほんご の せんせい</td><td>učitel japonštiny</td></tr>
<tr><td>やまださん の おかあさん の いもうと</td><td>mladší sestra matky pana Jamady</td></tr></table>
<p class="tip">Čtěte řetězec od konce: いもうと ← おかあさん の ← やまださん の.</p>` },
  { id: 'kosoado', title: 'これ・それ・あれ ／ この・その・あの', lesson: 2, body: `
<p><b>これ / それ / あれ / どれ</b> stojí samostatně („toto / to / tamto / které“).<br><b>この / その / あの / どの</b> musí mít za sebou podstatné jméno („tento … / ten … / tamten … / který …“).</p>
<table><tr><td>これ は ほん です。</td><td>Toto je kniha.</td></tr>
<tr><td>その じてんしゃ は いくら ですか。</td><td>Kolik stojí to kolo?</td></tr>
<tr><td>あれ は すずきさん の でんわ じゃないです ね。</td><td>Tamto není telefon pana Suzukiho, že?</td></tr></table>
<p class="tip">こ = u mluvčího, そ = u posluchače, あ = daleko od obou, ど = otázka. Stejně: ここ・そこ・あそこ・どこ.</p>` },
  { id: 'ne', title: 'Koncové částice ね a よ, částice も', lesson: 2, body: `
<p><b>ね</b> = „že? / viď?“ (hledám souhlas). <b>よ</b> = „víš / vždyť“ (sděluji novou informaci). <b>も</b> = „také“ a nahrazuje は.</p>
<table><tr><td>あれ は ざっし じゃないです ね。</td><td>Tamto není časopis, že?</td></tr>
<tr><td>とんかつ は さかな じゃないです よ。</td><td>Tonkacu přece není ryba.</td></tr>
<tr><td>たなかさん も がくせい です。</td><td>Pan Tanaka je také student.</td></tr></table>` },
  { id: 'verbs', title: 'Slovesa: 〜ます / 〜ません', lesson: 3, body: `
<p>Zdvořilý přítomný/budoucí čas: kmen + <b>ます</b> (klad), kmen + <b>ません</b> (zápor).</p>
<table><tr><th>typ</th><th>slovník</th><th>〜ます</th><th>〜ません</th></tr>
<tr><td>ru-slovesa (odpadne る)</td><td>たべる・みる・ねる・おきる</td><td>たべます</td><td>たべません</td></tr>
<tr><td>u-slovesa (u → i)</td><td>いく・きく・のむ・よむ・はなす・かえる</td><td>いきます・のみます・はなします・かえります</td><td>いきません</td></tr>
<tr><td>nepravidelná</td><td>する・くる・べんきょうする</td><td>します・きます・べんきょうします</td><td>しません・きません</td></tr></table>
<p class="tip">Pozor: <b>かえる</b> vypadá jako ru-sloveso, ale je to u-sloveso → かえ<u>り</u>ます.</p>` },
  { id: 'particles', title: 'Částice を・で・に・へ', lesson: 3, body: `
<table><tr><td><b>を</b> (čteno <i>o</i>)</td><td>předmět děje (4. pád)</td><td>コーヒー を のみます。 Piju kávu.</td></tr>
<tr><td><b>で</b></td><td>místo, kde se děj odehrává</td><td>うち で テレビ を みます。 Doma se dívám na televizi.</td></tr>
<tr><td><b>に</b></td><td>cíl pohybu; čas (hodiny, dny v týdnu)</td><td>としょかん に いきます。 Jdu do knihovny.<br>にちようび に … V neděli …</td></tr>
<tr><td><b>へ</b> (čteno <i>e</i>)</td><td>směr pohybu (zaměnitelné s に)</td><td>がっこう へ いきます。</td></tr></table>
<p class="tip"><b>に</b> se nepíše po: あした, きょう, こんばん, まいにち, まいばん, まいあさ, いつ. U しゅうまつ je volitelné.</p>
<p>Slovosled: <b>téma は · čas · místo で · předmět を · sloveso</b>. Sloveso je vždy na konci.</p>` },
  { id: 'freq', title: 'Příslovce četnosti', lesson: 3, body: `
<table><tr><td>まいにち</td><td>každý den</td><td>+ kladné sloveso</td></tr>
<tr><td>よく</td><td>často</td><td>+ kladné sloveso</td></tr>
<tr><td>たいてい</td><td>obvykle</td><td>+ kladné sloveso</td></tr>
<tr><td>ときどき</td><td>občas</td><td>+ kladné sloveso</td></tr>
<tr><td><b>あまり</b></td><td>moc ne / příliš ne</td><td>+ <b>záporné</b> sloveso (〜ません)</td></tr>
<tr><td><b>ぜんぜん</b></td><td>vůbec ne</td><td>+ <b>záporné</b> sloveso (〜ません)</td></tr></table>
<p>おとうと は ぜんぜん おんがく を ききません。 – Mladší bratr vůbec neposlouchá hudbu.<br>ヤナさん は あまり としょかん に いきません。 – Jana moc nechodí do knihovny.</p>` },
  { id: 'invite', title: 'Pozvání: 〜ませんか / 〜ましょう', lesson: 3, body: `
<p><b>〜ませんか</b> = „Ne…-me?“ (zdvořilé pozvání). <b>〜ましょう</b> = „Pojďme …“.</p>
<table><tr><td>あした テニス を しませんか。</td><td>Nezahrajeme si zítra tenis?</td></tr>
<tr><td>あした きっさてん に いきませんか。</td><td>Nepůjdeme zítra do kavárny?</td></tr>
<tr><td>いきましょう。</td><td>Pojďme.</td></tr></table>` },
  { id: 'numbers', title: 'Čísla, ceny, čas, věk', lesson: 2, body: `
<p>Skládají se zleva: <b>まん</b> (10 000) · <b>せん</b> (1000) · <b>ひゃく</b> (100) · <b>じゅう</b> (10).</p>
<table><tr><td>36 000</td><td>さんまん ろくせん</td></tr><tr><td>6 200 jenů</td><td>ろくせん にひゃく えん</td></tr><tr><td>5 600 jenů</td><td>ごせん ろっぴゃく えん</td></tr></table>
<p class="tip">Výjimky: <b>さんびゃく</b> 300 · <b>ろっぴゃく</b> 600 · <b>はっぴゃく</b> 800 · <b>さんぜん</b> 3000 · <b>はっせん</b> 8000 · <b>いちまん</b> 10 000 (ale jen ひゃく, せん).</p>
<p><b>Hodiny:</b> よじ (4), しちじ (7), くじ (9). Půl = 〜じ はん.<br>
<b>Minuty:</b> いっぷん, にふん, さんぷん, よんぷん, ごふん, ろっぷん, ななふん, はっぷん, きゅうふん, じゅっぷん.<br>
<b>Věk:</b> いっさい, はっさい, じゅっさい, <b>はたち</b> (20).</p>
<p><b>Lidé:</b> ひとり, ふたり, さんにん, よにん, ごにん…<br>
<b>Dny v měsíci:</b> ついたち, ふつか, みっか, よっか, いつか, むいか, なのか, ようか, ここのか, とおか; はつか (20.).<br>
<b>Měsíce:</b> číslo + がつ – pozor na しがつ (4), しちがつ (7), くがつ (9).</p>` },
  { id: 'writing', title: 'Hiragana nebo katakana?', lesson: 1, body: `
<p><b>Katakana</b>: slova přejatá z cizích jazyků a cizí jména (コーヒー, テレビ, ドイツ, ヤナ, ノヴァーク). <b>Hiragana</b>: všechno ostatní – japonská slova, částice, koncovky. Pozor: かんこく a ちゅうごく jsou japonská slova → hiragana.</p>
<table><tr><td>dlouhá samohláska v katakaně</td><td>ー</td><td>スーパー, ケータイ</td></tr>
<tr><td>dlouhé ó / ú v hiraganě</td><td>おう / うう</td><td>どようび, しゅうまつ, いきましょう</td></tr>
<tr><td>dlouhé é v hiraganě</td><td>えい</td><td>がくせい, えいが</td></tr>
<tr><td>zdvojená souhláska</td><td>malé っ / ッ</td><td>ざっし, サンドイッチ</td></tr>
<tr><td>cizí zvuky</td><td>ティ, ファ, フィ, ウェ, チェ, ヴァ</td><td>スパゲッティ, フィンランド</td></tr></table>
<p class="tip">Česká transkripce: š = sh, č = ch, dž = j, c = ts, j = y, čárka = dlouhá samohláska (ó, ú). Při psaní v této aplikaci můžete používat obojí.</p>` },
];

// Particle drill: sentence with a blank, answer, distractors, czech
window.PARTICLE_Q = [
  ['わたし ＿ がくせい です。', 'は', 'Jsem student.', 'desu'],
  ['たなかさん ＿ でんわ', 'の', 'telefon pana Tanaky', 'no'],
  ['コーヒー ＿ のみます。', 'を', 'Piju kávu.', 'particles'],
  ['うち ＿ テレビ を みます。', 'で', 'Doma se dívám na televizi.', 'particles'],
  ['としょかん ＿ いきます。', 'に', 'Jdu do knihovny.', 'particles'],
  ['にちようび ＿ ほん を よみます。', 'に', 'V neděli čtu knihy.', 'particles'],
  ['マクドナルド ＿ ハンバーガー を たべます。', 'で', 'V McDonaldu jím hamburger.', 'particles'],
  ['おんがく ＿ ききます。', 'を', 'Poslouchám hudbu.', 'particles'],
  ['やまださん の おかあさん ＿ いもうと', 'の', 'mladší sestra matky pana Jamady', 'no'],
  ['いま なんじ です ＿。', 'か', 'Kolik je teď hodin?', 'ka'],
  ['あれ は ざっし じゃないです ＿。', 'ね', 'Tamto není časopis, že?', 'ne'],
  ['たなかさん ＿ がくせい です。(také)', 'も', 'Pan Tanaka je také student.', 'ne'],
  ['あした テニス ＿ しませんか。', 'を', 'Nezahrajeme si zítra tenis?', 'invite'],
  ['がっこう ＿ にほんご を べんきょうします。', 'で', 'Ve škole se učím japonsky.', 'particles'],
  ['しちじ ＿ おきます。', 'に', 'Vstávám v sedm.', 'particles'],
  ['うち ＿ かえります。', 'に', 'Vracím se domů.', 'particles'],
  ['その とけい ＿ いくら ですか。', 'は', 'Kolik stojí ty hodinky?', 'ka'],
  ['これ は だれ ＿ かさ ですか。', 'の', 'Čí je tohle deštník?', 'no'],
  ['きっさてん ＿ コーヒー を のみます。', 'で', 'V kavárně piju kávu.', 'particles'],
  ['せんこう ＿ けいざい です。', 'は', 'Můj obor je ekonomie.', 'desu'],
  ['おとうと は ぜんぜん しゅくだい ＿ しません。', 'を', 'Mladší bratr vůbec nedělá úkoly.', 'freq'],
  ['どようび ＿ えいが を みます。', 'に', 'V sobotu se dívám na film.', 'particles'],
  ['だいがく ＿ いきます。', 'に', 'Jdu na univerzitu.', 'particles'],
  ['にほんご ＿ はなします。', 'を', 'Mluvím japonsky.', 'particles'],
];

// Adverb/negation choice
window.CHOICE_Q = [
  ['おとうと は ぜんぜん おんがく を ＿。', 'ききません', ['ききます', 'ききましょう', 'きく'], 'Mladší bratr vůbec neposlouchá hudbu.', 'freq'],
  ['わたし は まいにち コーヒー を ＿。', 'のみます', ['のみません', 'のむます', 'のます'], 'Každý den piju kávu.', 'freq'],
  ['ヤナさん は ＿ としょかん に いきません。', 'あまり', ['よく', 'まいにち', 'ときどき'], 'Jana moc nechodí do knihovny.', 'freq'],
  ['＿ じてんしゃ は いくら ですか。', 'その', ['それ', 'そこ', 'どれ'], 'Kolik stojí to kolo?', 'kosoado'],
  ['＿ は すずきさん の でんわ じゃないです。', 'あれ', ['あの', 'あそこ', 'どの'], 'Tamto není telefon pana Suzukiho.', 'kosoado'],
  ['あした テニス を ＿。 (Nezahrajeme si?)', 'しませんか', ['しますか', 'しません', 'するか'], 'Nezahrajeme si zítra tenis?', 'invite'],
  ['うち に ＿。 (vracím se)', 'かえります', ['かえます', 'かえるます', 'かえいます'], 'Vracím se domů.', 'verbs'],
  ['A: なんさい ですか。 B: ＿ です。 (20)', 'はたち', ['にじゅうにん', 'はつか', 'にじゅうじ'], 'Je mi dvacet.', 'numbers'],
  ['いま ＿ ですか。 (kolik hodin)', 'なんじ', ['なんさい', 'いくら', 'いつ'], 'Kolik je teď hodin?', 'ka'],
  ['この とけい は ＿ ですか。 (kolik stojí)', 'いくら', ['なんじ', 'どこ', 'だれ'], 'Kolik stojí tyto hodinky?', 'ka'],
  ['あれ は ざっし ＿。 (není)', 'じゃないです', ['です', 'ません', 'じゃないます'], 'Tamto není časopis.', 'desu'],
  ['600 = ＿', 'ろっぴゃく', ['ろくひゃく', 'ろっびゃく', 'ろくびゃく'], '600', 'numbers'],
  ['3000 = ＿', 'さんぜん', ['さんせん', 'さんまん', 'みっせん'], '3000', 'numbers'],
  ['800 = ＿', 'はっぴゃく', ['はちひゃく', 'はちびゃく', 'はっびゃく'], '800', 'numbers'],
  ['300 = ＿', 'さんびゃく', ['さんひゃく', 'さんぴゃく', 'みっぴゃく'], '300', 'numbers'],
  ['8000 = ＿', 'はっせん', ['はちせん', 'はちぜん', 'はっぜん'], '8000', 'numbers'],
  ['4:00 = ＿', 'よじ', ['よんじ', 'しじ', 'よっじ'], '4 hodiny', 'numbers'],
  ['9:00 = ＿', 'くじ', ['きゅうじ', 'ここのじ', 'くうじ'], '9 hodin', 'numbers'],
  ['7:00 = ＿', 'しちじ', ['ななじ', 'しっじ', 'なのじ'], '7 hodin', 'numbers'],
  ['10 minut = ＿', 'じゅっぷん', ['じゅうふん', 'じゅうぶん', 'とおふん'], '10 minut', 'numbers'],
  ['二人 = ＿', 'ふたり', ['ににん', 'ふつか', 'にじん'], 'dva lidé', 'numbers'],
  ['四日 = ＿', 'よっか', ['よんにち', 'ようか', 'しにち'], 'čtvrtého', 'numbers'],
  ['一日 (datum) = ＿', 'ついたち', ['いちにち', 'ひとか', 'いっか'], 'prvního', 'numbers'],
  ['八日 = ＿', 'ようか', ['よっか', 'はちにち', 'やっか'], 'osmého', 'numbers'],
  ['二十日 = ＿', 'はつか', ['にじゅうにち', 'はたち', 'ふつか'], 'dvacátého', 'numbers'],
  ['四月 = ＿', 'しがつ', ['よんがつ', 'よがつ', 'しげつ'], 'duben', 'numbers'],
  ['九月 = ＿', 'くがつ', ['きゅうがつ', 'ここのがつ', 'くげつ'], 'září', 'numbers'],
  ['„Německo“ se píše ＿', 'ドイツ', ['どいつ', 'ドイヅ', 'ドイシ'], 'Německo – přejaté slovo → katakana', 'writing'],
  ['„Korea“ se píše ＿', 'かんこく', ['カンコク', 'かんごく', 'カンゴク'], 'Korea – japonské slovo → hiragana', 'writing'],
];

// Verbs for conjugation drill: [dictionary, masu-stem, czech infinitive]
window.VERBS = [
  ['いく', 'いき', 'jít'], ['かえる', 'かえり', 'vrátit se'], ['きく', 'きき', 'poslouchat'], ['のむ', 'のみ', 'pít'],
  ['はなす', 'はなし', 'mluvit'], ['よむ', 'よみ', 'číst'], ['おきる', 'おき', 'vstávat'], ['たべる', 'たべ', 'jíst'],
  ['ねる', 'ね', 'spát'], ['みる', 'み', 'dívat se'], ['くる', 'き', 'přijít'], ['する', 'し', 'dělat'], ['べんきょうする', 'べんきょうし', 'učit se'],
];
