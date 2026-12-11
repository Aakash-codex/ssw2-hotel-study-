/* data.js — SSW Level 2 Accommodation study data.
 * SSW_DATA.chapters  : 6 chapters (key points, easy-Japanese sections, vocab, 20-question quiz)
 * SSW_DATA.glossary  : 109 glossary terms (t = term with <ruby>, tp = plain term for search, r = reading, d = Japanese definition, en = English, c = category)
 * Quiz: a = index of the correct option in o[].
 */
var SSW_DATA = {
 "chapters": [
  {
   "id": "ch0",
   "num": "00",
   "title": "はじめに・<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>",
   "titlePlain": "はじめに・旅館業法",
   "en": "Introduction: The Hotel Business Act",
   "intro": "<ruby>日本<rt>にほん</rt></ruby>で<ruby>旅館<rt>りょかん</rt></ruby>やホテルの<ruby>仕事<rt>しごと</rt></ruby>をするには、まず「<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>」というルールを<ruby>知<rt>し</rt></ruby>る<ruby>必要<rt>ひつよう</rt></ruby>があります。この<ruby>章<rt>しょう</rt></ruby>では、<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>なポイントを<ruby>学<rt>まな</rt></ruby>びます。",
   "points": [
    "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>は、<ruby>旅館<rt>りょかん</rt></ruby>・ホテルの<ruby>運営<rt>うんえい</rt></ruby>と<ruby>衛生管理<rt>えいせいかんり</rt></ruby>を<ruby>決<rt>き</rt></ruby>めている<ruby>法律<rt>ほうりつ</rt></ruby>です。",
    "<ruby>営業<rt>えいぎょう</rt></ruby>するには、<ruby>都道府県知事<rt>とどうふけんちじ</rt></ruby>または<ruby>保健所長<rt>ほけんじょちょう</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。<ruby>許可<rt>きょか</rt></ruby>なしの<ruby>営業<rt>えいぎょう</rt></ruby>は<ruby>違法<rt>いほう</rt></ruby>です。",
    "<ruby>営業<rt>えいぎょう</rt></ruby>の<ruby>種類<rt>しゅるい</rt></ruby>は3つ：①<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby> ②<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby> ③<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>。",
    "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>（<ruby>氏名<rt>しめい</rt></ruby>・<ruby>住所<rt>じゅうしょ</rt></ruby>・<ruby>職業<rt>しょくぎょう</rt></ruby>・<ruby>宿泊日数<rt>しゅくはくにっすう</rt></ruby>など）を<ruby>作<rt>つく</rt></ruby>り、<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>する<ruby>義務<rt>ぎむ</rt></ruby>があります。",
    "<ruby>保健所<rt>ほけんじょ</rt></ruby>や<ruby>自治体<rt>じちたい</rt></ruby>が<ruby>監督<rt>かんとく</rt></ruby>・<ruby>指導<rt>しどう</rt></ruby>します。<ruby>違反<rt>いはん</rt></ruby>すると<ruby>営業停止<rt>えいぎょうていし</rt></ruby>・<ruby>許可<rt>きょか</rt></ruby><ruby>取<rt>と</rt></ruby>り<ruby>消<rt>け</rt></ruby>し・<ruby>罰金<rt>ばっきん</rt></ruby>などがあります。"
   ],
   "sections": [
    {
     "h": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>とは？",
     "items": [
      "<ruby>日本<rt>にほん</rt></ruby>で<ruby>宿泊業<rt>しゅくはくぎょう</rt></ruby>をするためには、<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>にもとづく<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
      "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>は、<ruby>旅館<rt>りょかん</rt></ruby>やホテルの「<ruby>運営<rt>うんえい</rt></ruby>」と「<ruby>衛生管理<rt>えいせいかんり</rt></ruby>」のルールを<ruby>決<rt>き</rt></ruby>めた<ruby>法律<rt>ほうりつ</rt></ruby>です。",
      "<ruby>目的<rt>もくてき</rt></ruby>は、<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby>と<ruby>衛生<rt>えいせい</rt></ruby>を<ruby>守<rt>まも</rt></ruby>ることです。",
      "だから、<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>く<ruby>人<rt>ひと</rt></ruby>は、<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>をしっかり<ruby>学<rt>まな</rt></ruby>ぶ<ruby>必要<rt>ひつよう</rt></ruby>があります。"
     ]
    },
    {
     "h": "① <ruby>許可<rt>きょか</rt></ruby>の<ruby>取得<rt>しゅとく</rt></ruby>",
     "items": [
      "<ruby>旅館業<rt>りょかんぎょう</rt></ruby>をするには、<ruby>都道府県知事<rt>とどうふけんちじ</rt></ruby>または<ruby>保健所長<rt>ほけんじょちょう</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
      "<ruby>許可<rt>きょか</rt></ruby>なしで<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>を<ruby>運営<rt>うんえい</rt></ruby>するのは<ruby>違法<rt>いほう</rt></ruby>です。"
     ]
    },
    {
     "h": "② <ruby>施設<rt>しせつ</rt></ruby>の<ruby>基準<rt>きじゅん</rt></ruby>",
     "items": [
      "<ruby>許可<rt>きょか</rt></ruby>をもらうには、<ruby>建物<rt>たてもの</rt></ruby>や<ruby>設備<rt>せつび</rt></ruby>が<ruby>決<rt>き</rt></ruby>められた<ruby>基準<rt>きじゅん</rt></ruby>を<ruby>満<rt>み</rt></ruby>たす<ruby>必要<rt>ひつよう</rt></ruby>があります。",
      "<ruby>例<rt>れい</rt></ruby>：<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>広<rt>ひろ</rt></ruby>さ、<ruby>換気<rt>かんき</rt></ruby>、<ruby>採光<rt>さいこう</rt></ruby>（<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>を<ruby>入<rt>い</rt></ruby>れること）、トイレ、<ruby>洗面<rt>せんめん</rt></ruby><ruby>設備<rt>せつび</rt></ruby>など。"
     ]
    },
    {
     "h": "③ <ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
     "items": [
      "きれいな<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>守<rt>まも</rt></ruby>るために、<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>清掃<rt>せいそう</rt></ruby>・<ruby>消毒<rt>しょうどく</rt></ruby>・<ruby>害虫駆除<rt>がいちゅうくじょ</rt></ruby>をします。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>使<rt>つか</rt></ruby>えるように、<ruby>防火<rt>ぼうか</rt></ruby><ruby>対策<rt>たいさく</rt></ruby>と<ruby>避難経路<rt>ひなんけいろ</rt></ruby>の<ruby>確保<rt>かくほ</rt></ruby>も<ruby>必要<rt>ひつよう</rt></ruby>です。"
     ]
    },
    {
     "h": "④ <ruby>営業<rt>えいぎょう</rt></ruby>の<ruby>分類<rt>ぶんるい</rt></ruby>（3つ）",
     "items": [
      "<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>：おもに<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>。",
      "<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>：<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料<rt>りょう</rt></ruby>が<ruby>比較<rt>ひかく</rt></ruby><ruby>的<rt>てき</rt></ruby><ruby>安<rt>やす</rt></ruby>く、<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>設備<rt>せつび</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>。",
      "<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>：<ruby>長<rt>なが</rt></ruby>い<ruby>期間<rt>きかん</rt></ruby>、<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>住<rt>す</rt></ruby>む<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>。"
     ]
    },
    {
     "h": "⑤ <ruby>安全<rt>あんぜん</rt></ruby><ruby>対策<rt>たいさく</rt></ruby>",
     "items": [
      "<ruby>火災<rt>かさい</rt></ruby>や<ruby>災害<rt>さいがい</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて、<ruby>消火<rt>しょうか</rt></ruby><ruby>設備<rt>せつび</rt></ruby>や<ruby>避難経路<rt>ひなんけいろ</rt></ruby>を<ruby>整備<rt>せいび</rt></ruby>することが<ruby>求<rt>もと</rt></ruby>められます。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>逃<rt>に</rt></ruby>げられるように、<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>をすることもすすめられています。"
     ]
    },
    {
     "h": "⑥ <ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>の<ruby>作成<rt>さくせい</rt></ruby>と<ruby>保管<rt>ほかん</rt></ruby>",
     "items": [
      "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>氏名<rt>しめい</rt></ruby>、<ruby>住所<rt>じゅうしょ</rt></ruby>、<ruby>職業<rt>しょくぎょう</rt></ruby>、<ruby>宿泊日数<rt>しゅくはくにっすう</rt></ruby>などを<ruby>記録<rt>きろく</rt></ruby>した「<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>」を<ruby>作<rt>つく</rt></ruby>ります。",
      "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>は、<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>する<ruby>義務<rt>ぎむ</rt></ruby>があります。"
     ]
    },
    {
     "h": "⑦ <ruby>監督<rt>かんとく</rt></ruby>と<ruby>指導<rt>しどう</rt></ruby>",
     "items": [
      "<ruby>保健所<rt>ほけんじょ</rt></ruby>や<ruby>自治体<rt>じちたい</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby><ruby>部門<rt>ぶもん</rt></ruby>が、<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>を<ruby>監督<rt>かんとく</rt></ruby>・<ruby>指導<rt>しどう</rt></ruby>します。",
      "<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>検査<rt>けんさ</rt></ruby>や<ruby>立入調査<rt>たちいりちょうさ</rt></ruby>をして、<ruby>違反<rt>いはん</rt></ruby>があれば<ruby>是正指導<rt>ぜせいしどう</rt></ruby>や<ruby>罰則<rt>ばっそく</rt></ruby>があります。"
     ]
    },
    {
     "h": "⑧ <ruby>違反<rt>いはん</rt></ruby>に<ruby>対<rt>たい</rt></ruby>する<ruby>罰則<rt>ばっそく</rt></ruby>",
     "items": [
      "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>に<ruby>違反<rt>いはん</rt></ruby>すると、<ruby>営業停止<rt>えいぎょうていし</rt></ruby><ruby>命令<rt>めいれい</rt></ruby>、<ruby>許可<rt>きょか</rt></ruby><ruby>取<rt>と</rt></ruby>り<ruby>消<rt>け</rt></ruby>し、<ruby>罰金<rt>ばっきん</rt></ruby>などの<ruby>罰則<rt>ばっそく</rt></ruby>があります。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>",
     "r": "りょかんぎょうほう",
     "tp": "旅館業法",
     "en": "Hotel Business Act"
    },
    {
     "jp": "<ruby>許可<rt>きょか</rt></ruby>",
     "r": "きょか",
     "tp": "許可",
     "en": "permission / license"
    },
    {
     "jp": "<ruby>都道府県知事<rt>とどうふけんちじ</rt></ruby>",
     "r": "とどうふけんちじ",
     "tp": "都道府県知事",
     "en": "prefectural governor"
    },
    {
     "jp": "<ruby>保健所<rt>ほけんじょ</rt></ruby>",
     "r": "ほけんじょ",
     "tp": "保健所",
     "en": "public health center"
    },
    {
     "jp": "<ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
     "r": "えいせいかんり",
     "tp": "衛生管理",
     "en": "hygiene management"
    },
    {
     "jp": "<ruby>換気<rt>かんき</rt></ruby>",
     "r": "かんき",
     "tp": "換気",
     "en": "ventilation"
    },
    {
     "jp": "<ruby>採光<rt>さいこう</rt></ruby>",
     "r": "さいこう",
     "tp": "採光",
     "en": "natural lighting"
    },
    {
     "jp": "<ruby>害虫駆除<rt>がいちゅうくじょ</rt></ruby>",
     "r": "がいちゅうくじょ",
     "tp": "害虫駆除",
     "en": "pest control"
    },
    {
     "jp": "<ruby>避難経路<rt>ひなんけいろ</rt></ruby>",
     "r": "ひなんけいろ",
     "tp": "避難経路",
     "en": "evacuation route"
    },
    {
     "jp": "<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby>",
     "r": "かんいしゅくしょ",
     "tp": "簡易宿所",
     "en": "simple lodging (hostel type)"
    },
    {
     "jp": "<ruby>下宿<rt>げしゅく</rt></ruby>",
     "r": "げしゅく",
     "tp": "下宿",
     "en": "boarding house (long-term lodging)"
    },
    {
     "jp": "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>",
     "r": "しゅくはくしゃめいぼ",
     "tp": "宿泊者名簿",
     "en": "guest register"
    },
    {
     "jp": "<ruby>立入調査<rt>たちいりちょうさ</rt></ruby>",
     "r": "たちいりちょうさ",
     "tp": "立入調査",
     "en": "on-site inspection"
    },
    {
     "jp": "<ruby>罰則<rt>ばっそく</rt></ruby>",
     "r": "ばっそく",
     "tp": "罰則",
     "en": "penalty"
    },
    {
     "jp": "<ruby>営業停止<rt>えいぎょうていし</rt></ruby>",
     "r": "えいぎょうていし",
     "tp": "営業停止",
     "en": "suspension of business"
    },
    {
     "jp": "<ruby>違法<rt>いほう</rt></ruby>",
     "r": "いほう",
     "tp": "違法",
     "en": "illegal"
    }
   ],
   "quiz": [
    {
     "q": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>は、<ruby>何<rt>なに</rt></ruby>を<ruby>決<rt>き</rt></ruby>めている<ruby>法律<rt>ほうりつ</rt></ruby>ですか。",
     "o": [
      "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>運営<rt>うんえい</rt></ruby>と<ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
      "<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>広告<rt>こうこく</rt></ruby>",
      "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>の<ruby>給料<rt>きゅうりょう</rt></ruby>",
      "レストランの<ruby>料理<rt>りょうり</rt></ruby>の<ruby>値段<rt>ねだん</rt></ruby>"
     ],
     "a": 0,
     "e": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>は、<ruby>旅館<rt>りょかん</rt></ruby>やホテルの<ruby>運営<rt>うんえい</rt></ruby>と<ruby>衛生管理<rt>えいせいかんり</rt></ruby>を<ruby>決<rt>き</rt></ruby>めた<ruby>法律<rt>ほうりつ</rt></ruby>です。"
    },
    {
     "q": "<ruby>旅館業<rt>りょかんぎょう</rt></ruby>をするために、だれの<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>ですか。",
     "o": [
      "<ruby>都道府県知事<rt>とどうふけんちじ</rt></ruby>または<ruby>保健所長<rt>ほけんじょちょう</rt></ruby>",
      "<ruby>警察<rt>けいさつ</rt></ruby><ruby>署<rt>しょ</rt></ruby><ruby>長<rt>ちょう</rt></ruby>",
      "<ruby>観光協会<rt>かんこうきょうかい</rt></ruby>の<ruby>会長<rt>かいちょう</rt></ruby>",
      "<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>社長<rt>しゃちょう</rt></ruby>"
     ],
     "a": 0,
     "e": "<ruby>許可<rt>きょか</rt></ruby>を<ruby>出<rt>だ</rt></ruby>すのは<ruby>都道府県知事<rt>とどうふけんちじ</rt></ruby>または<ruby>保健所長<rt>ほけんじょちょう</rt></ruby>です。"
    },
    {
     "q": "<ruby>許可<rt>きょか</rt></ruby>なしで<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>を<ruby>運営<rt>うんえい</rt></ruby>すると、どうなりますか。",
     "o": [
      "<ruby>違法<rt>いほう</rt></ruby>になる",
      "OTAに<ruby>登録<rt>とうろく</rt></ruby>できる",
      "<ruby>税金<rt>ぜいきん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>くなる",
      "<ruby>問題<rt>もんだい</rt></ruby>はない"
     ],
     "a": 0,
     "e": "<ruby>許可<rt>きょか</rt></ruby>なしの<ruby>営業<rt>えいぎょう</rt></ruby>は<ruby>違法<rt>いほう</rt></ruby>です。"
    },
    {
     "q": "<ruby>施設<rt>しせつ</rt></ruby>の<ruby>基準<rt>きじゅん</rt></ruby>にふくまれないものはどれですか。",
     "o": [
      "<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>広<rt>ひろ</rt></ruby>さ",
      "<ruby>換気<rt>かんき</rt></ruby>",
      "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>味<rt>あじ</rt></ruby>",
      "<ruby>採光<rt>さいこう</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>基準<rt>きじゅん</rt></ruby>は<ruby>建物<rt>たてもの</rt></ruby>・<ruby>設備<rt>せつび</rt></ruby>のことです。<ruby>料理<rt>りょうり</rt></ruby>の<ruby>味<rt>あじ</rt></ruby>は<ruby>基準<rt>きじゅん</rt></ruby>ではありません。"
    },
    {
     "q": "「<ruby>採光<rt>さいこう</rt></ruby>」の<ruby>意味<rt>いみ</rt></ruby>はどれですか。",
     "o": [
      "<ruby>虫<rt>むし</rt></ruby>を<ruby>取<rt>と</rt></ruby>りのぞくこと",
      "<ruby>外<rt>そと</rt></ruby>から<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>を<ruby>入<rt>い</rt></ruby>れること",
      "<ruby>部屋<rt>へや</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>を<ruby>入<rt>い</rt></ruby>れかえること",
      "<ruby>火<rt>ひ</rt></ruby>を<ruby>消<rt>け</rt></ruby>すこと"
     ],
     "a": 1,
     "e": "<ruby>採光<rt>さいこう</rt></ruby>は、<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>を<ruby>部屋<rt>へや</rt></ruby>に<ruby>入<rt>い</rt></ruby>れることです。"
    },
    {
     "q": "<ruby>衛生管理<rt>えいせいかんり</rt></ruby>として<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>にすることはどれですか。",
     "o": [
      "SNSの<ruby>投稿<rt>とうこう</rt></ruby>",
      "<ruby>清掃<rt>せいそう</rt></ruby>・<ruby>消毒<rt>しょうどく</rt></ruby>・<ruby>害虫駆除<rt>がいちゅうくじょ</rt></ruby>",
      "<ruby>広告<rt>こうこく</rt></ruby>づくり",
      "<ruby>値上<rt>ねあ</rt></ruby>げ"
     ],
     "a": 1,
     "e": "きれいな<ruby>環境<rt>かんきょう</rt></ruby>のために、<ruby>清掃<rt>せいそう</rt></ruby>・<ruby>消毒<rt>しょうどく</rt></ruby>・<ruby>害虫駆除<rt>がいちゅうくじょ</rt></ruby>をします。"
    },
    {
     "q": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>の<ruby>営業<rt>えいぎょう</rt></ruby>の<ruby>分類<rt>ぶんるい</rt></ruby>はいくつありますか。",
     "o": [
      "4つ",
      "2つ",
      "3つ",
      "5つ"
     ],
     "a": 2,
     "e": "<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>、<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>、<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>の3つです。"
    },
    {
     "q": "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料<rt>りょう</rt></ruby>が<ruby>比較<rt>ひかく</rt></ruby><ruby>的<rt>てき</rt></ruby><ruby>安<rt>やす</rt></ruby>く、<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>設備<rt>せつび</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>飲食<rt>いんしょく</rt></ruby><ruby>店<rt>てん</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>安<rt>やす</rt></ruby>くて<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>設備<rt>せつび</rt></ruby>の<ruby>営業<rt>えいぎょう</rt></ruby>は<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>です。"
    },
    {
     "q": "<ruby>長<rt>なが</rt></ruby>い<ruby>期間<rt>きかん</rt></ruby>、<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>住<rt>す</rt></ruby>む<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>民泊<rt>みんぱく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>長期間<rt>ちょうきかん</rt></ruby>の<ruby>住居<rt>じゅうきょ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>するのは<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>です。"
    },
    {
     "q": "おもに<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を<ruby>対象<rt>たいしょう</rt></ruby>として<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>営業<rt>えいぎょう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>貸会議室<rt>かしかいぎしつ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>下宿<rt>げしゅく</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>",
      "<ruby>簡易宿所<rt>かんいしゅくしょ</rt></ruby><ruby>営業<rt>えいぎょう</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>向<rt>む</rt></ruby>けに<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>するのは<ruby>旅館<rt>りょかん</rt></ruby>・ホテル<ruby>営業<rt>えいぎょう</rt></ruby>です。"
    },
    {
     "q": "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>に<ruby>記録<rt>きろく</rt></ruby>する<ruby>内容<rt>ないよう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>銀行<rt>ぎんこう</rt></ruby>の<ruby>暗証番号<rt>あんしょうばんごう</rt></ruby>",
      "<ruby>好<rt>す</rt></ruby>きな<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>",
      "<ruby>家族<rt>かぞく</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>",
      "<ruby>氏名<rt>しめい</rt></ruby>・<ruby>住所<rt>じゅうしょ</rt></ruby>・<ruby>職業<rt>しょくぎょう</rt></ruby>・<ruby>宿泊日数<rt>しゅくはくにっすう</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>名簿<rt>めいぼ</rt></ruby>には<ruby>氏名<rt>しめい</rt></ruby>、<ruby>住所<rt>じゅうしょ</rt></ruby>、<ruby>職業<rt>しょくぎょう</rt></ruby>、<ruby>宿泊日数<rt>しゅくはくにっすう</rt></ruby>などを<ruby>記録<rt>きろく</rt></ruby>します。"
    },
    {
     "q": "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>はどうしなければなりませんか。",
     "o": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>返<rt>かえ</rt></ruby>す",
      "SNSで<ruby>公開<rt>こうかい</rt></ruby>する",
      "<ruby>作成<rt>さくせい</rt></ruby>して<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>する",
      "チェックアウト<ruby>後<rt>ご</rt></ruby>すぐに<ruby>捨<rt>す</rt></ruby>てる"
     ],
     "a": 2,
     "e": "<ruby>名簿<rt>めいぼ</rt></ruby>は<ruby>作成<rt>さくせい</rt></ruby>し、<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>する<ruby>義務<rt>ぎむ</rt></ruby>があります。"
    },
    {
     "q": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>を<ruby>監督<rt>かんとく</rt></ruby>・<ruby>指導<rt>しどう</rt></ruby>するのはどこですか。",
     "o": [
      "<ruby>保健所<rt>ほけんじょ</rt></ruby>や<ruby>自治体<rt>じちたい</rt></ruby>",
      "<ruby>観光<rt>かんこう</rt></ruby><ruby>客<rt>きゃく</rt></ruby>",
      "OTA",
      "<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>"
     ],
     "a": 0,
     "e": "<ruby>保健所<rt>ほけんじょ</rt></ruby>や<ruby>自治体<rt>じちたい</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby><ruby>部門<rt>ぶもん</rt></ruby>が<ruby>監督<rt>かんとく</rt></ruby>・<ruby>指導<rt>しどう</rt></ruby>します。"
    },
    {
     "q": "<ruby>違反<rt>いはん</rt></ruby>があった<ruby>場合<rt>ばあい</rt></ruby>に<ruby>行<rt>おこな</rt></ruby>われることはどれですか。",
     "o": [
      "<ruby>広告<rt>こうこく</rt></ruby>の<ruby>無料<rt>むりょう</rt></ruby><ruby>掲載<rt>けいさい</rt></ruby>",
      "<ruby>表彰<rt>ひょうしょう</rt></ruby>",
      "<ruby>補助<rt>ほじょ</rt></ruby><ruby>金<rt>きん</rt></ruby>の<ruby>支給<rt>しきゅう</rt></ruby>",
      "<ruby>是正指導<rt>ぜせいしどう</rt></ruby>や<ruby>罰則<rt>ばっそく</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>違反<rt>いはん</rt></ruby>があると<ruby>是正指導<rt>ぜせいしどう</rt></ruby>や<ruby>罰則<rt>ばっそく</rt></ruby>が<ruby>科<rt>か</rt></ruby>されます。"
    },
    {
     "q": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby><ruby>違反<rt>いはん</rt></ruby>の<ruby>罰則<rt>ばっそく</rt></ruby>にふくまれないものはどれですか。",
     "o": [
      "<ruby>罰金<rt>ばっきん</rt></ruby>",
      "<ruby>許可<rt>きょか</rt></ruby><ruby>取<rt>と</rt></ruby>り<ruby>消<rt>け</rt></ruby>し",
      "<ruby>営業停止<rt>えいぎょうていし</rt></ruby><ruby>命令<rt>めいれい</rt></ruby>",
      "ボーナスの<ruby>支給<rt>しきゅう</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>罰則<rt>ばっそく</rt></ruby>は<ruby>営業停止<rt>えいぎょうていし</rt></ruby><ruby>命令<rt>めいれい</rt></ruby>・<ruby>許可<rt>きょか</rt></ruby><ruby>取<rt>と</rt></ruby>り<ruby>消<rt>け</rt></ruby>し・<ruby>罰金<rt>ばっきん</rt></ruby>などです。"
    },
    {
     "q": "<ruby>火災<rt>かさい</rt></ruby>や<ruby>災害<rt>さいがい</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>整備<rt>せいび</rt></ruby>が<ruby>求<rt>もと</rt></ruby>められるものはどれですか。",
     "o": [
      "ゲームコーナー",
      "<ruby>駐車<rt>ちゅうしゃ</rt></ruby><ruby>場<rt>じょう</rt></ruby>の<ruby>増設<rt>ぞうせつ</rt></ruby>",
      "<ruby>消火<rt>しょうか</rt></ruby><ruby>設備<rt>せつび</rt></ruby>や<ruby>避難経路<rt>ひなんけいろ</rt></ruby>",
      "<ruby>大<rt>おお</rt></ruby>きな<ruby>看板<rt>かんばん</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>緊急<rt>きんきゅう</rt></ruby><ruby>時<rt>じ</rt></ruby>のために<ruby>消火<rt>しょうか</rt></ruby><ruby>設備<rt>せつび</rt></ruby>や<ruby>避難経路<rt>ひなんけいろ</rt></ruby>を<ruby>整備<rt>せいび</rt></ruby>します。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>できるように、すすめられていることはどれですか。",
     "o": [
      "<ruby>非常口<rt>ひじょうぐち</rt></ruby>をかくすこと",
      "エレベーターを<ruby>増<rt>ふ</rt></ruby>やすこと",
      "<ruby>夜<rt>よる</rt></ruby>は<ruby>電気<rt>でんき</rt></ruby>を<ruby>消<rt>け</rt></ruby>すこと",
      "<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>をすること"
     ],
     "a": 3,
     "e": "<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>の<ruby>実施<rt>じっし</rt></ruby>がすすめられています。"
    },
    {
     "q": "<ruby>保健所<rt>ほけんじょ</rt></ruby>などが<ruby>行<rt>おこな</rt></ruby>う「<ruby>立入調査<rt>たちいりちょうさ</rt></ruby>」とは<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "<ruby>施設<rt>しせつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>って<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>調<rt>しら</rt></ruby>べること",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>家<rt>いえ</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べること",
      "SNSを<ruby>調<rt>しら</rt></ruby>べること",
      "<ruby>電話<rt>でんわ</rt></ruby>でアンケートをすること"
     ],
     "a": 0,
     "e": "<ruby>立入調査<rt>たちいりちょうさ</rt></ruby>は、<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>が<ruby>施設<rt>しせつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>って<ruby>調<rt>しら</rt></ruby>べることです。"
    },
    {
     "q": "<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>の<ruby>目的<rt>もくてき</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>を<ruby>高<rt>たか</rt></ruby>くすること",
      "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らすこと",
      "<ruby>外国人<rt>がいこくじん</rt></ruby><ruby>客<rt>きゃく</rt></ruby>を<ruby>断<rt>ことわ</rt></ruby>ること",
      "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby>と<ruby>衛生<rt>えいせい</rt></ruby>を<ruby>確保<rt>かくほ</rt></ruby>すること"
     ],
     "a": 3,
     "e": "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby>と<ruby>衛生<rt>えいせい</rt></ruby>を<ruby>守<rt>まも</rt></ruby>ることが<ruby>目的<rt>もくてき</rt></ruby>です。"
    },
    {
     "q": "<ruby>衛生管理<rt>えいせいかんり</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>求<rt>もと</rt></ruby>められる<ruby>安全<rt>あんぜん</rt></ruby>のための<ruby>準備<rt>じゅんび</rt></ruby>はどれですか。",
     "o": [
      "<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>無料<rt>むりょう</rt></ruby>にすること",
      "<ruby>防火<rt>ぼうか</rt></ruby><ruby>対策<rt>たいさく</rt></ruby>と<ruby>避難経路<rt>ひなんけいろ</rt></ruby>の<ruby>確保<rt>かくほ</rt></ruby>",
      "ロビーに<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>流<rt>なが</rt></ruby>すこと",
      "<ruby>客室<rt>きゃくしつ</rt></ruby>のテレビを<ruby>大<rt>おお</rt></ruby>きくすること"
     ],
     "a": 1,
     "e": "<ruby>防火<rt>ぼうか</rt></ruby><ruby>対策<rt>たいさく</rt></ruby>と<ruby>避難経路<rt>ひなんけいろ</rt></ruby>の<ruby>確保<rt>かくほ</rt></ruby>も<ruby>求<rt>もと</rt></ruby>められています。"
    }
   ]
  },
  {
   "id": "ch1",
   "num": "01",
   "title": "フロントで<ruby>行<rt>おこな</rt></ruby>う<ruby>主<rt>おも</rt></ruby>な<ruby>業務<rt>ぎょうむ</rt></ruby>",
   "titlePlain": "フロントで行う主な業務",
   "en": "Front Desk Operations",
   "intro": "フロント（レセプション）は「<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>」です。お<ruby>客様<rt>きゃくさま</rt></ruby>のお<ruby>出迎<rt>でむか</rt></ruby>えからお<ruby>見送<rt>みおく</rt></ruby>りまで、さまざまな<ruby>手続<rt>てつづ</rt></ruby>きを<ruby>担当<rt>たんとう</rt></ruby>します。<ruby>正<rt>ただ</rt></ruby>しい<ruby>礼儀作法<rt>れいぎさほう</rt></ruby>（<ruby>言葉<rt>ことば</rt></ruby>づかいなど）がとても<ruby>大切<rt>たいせつ</rt></ruby>です。",
   "points": [
    "フロントの<ruby>仕事<rt>しごと</rt></ruby>の<ruby>流<rt>なが</rt></ruby>れ：①<ruby>予約管理<rt>よやくかんり</rt></ruby> → ②チェックイン → ③<ruby>館内<rt>かんない</rt></ruby>での<ruby>対応<rt>たいおう</rt></ruby>と<ruby>情報<rt>じょうほう</rt></ruby><ruby>提供<rt>ていきょう</rt></ruby> → ④チェックアウト・<ruby>会計<rt>かいけい</rt></ruby>。",
    "<ruby>空室<rt>くうしつ</rt></ruby>＝<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いている、<ruby>満室<rt>まんしつ</rt></ruby>＝<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いていない。",
    "オーバーブッキング＝<ruby>総客室数<rt>そうきゃくしつすう</rt></ruby>より<ruby>多<rt>おお</rt></ruby>く<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>ける<ruby>戦略<rt>せんりゃく</rt></ruby>。ダブルブッキング＝エラーで<ruby>同<rt>おな</rt></ruby>じ<ruby>部屋<rt>へや</rt></ruby>に<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>。→ <ruby>謝罪<rt>しゃざい</rt></ruby>して<ruby>近<rt>ちか</rt></ruby>くの<ruby>別<rt>べつ</rt></ruby>の<ruby>施設<rt>しせつ</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>する。",
    "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>（レジストレーションカード・<ruby>宿帳<rt>やどちょう</rt></ruby>）の<ruby>作成<rt>さくせい</rt></ruby>は<ruby>法律<rt>ほうりつ</rt></ruby>で<ruby>決<rt>き</rt></ruby>まっている。<ruby>外国人<rt>がいこくじん</rt></ruby><ruby>客<rt>きゃく</rt></ruby>はパスポートのコピーを<ruby>取<rt>と</rt></ruby>って<ruby>保管<rt>ほかん</rt></ruby>する。",
    "チェックインは14<ruby>時<rt>じ</rt></ruby>か15<ruby>時<rt>じ</rt></ruby>、チェックアウトは10<ruby>時<rt>じ</rt></ruby>か11<ruby>時<rt>じ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い。",
    "<ruby>電話<rt>でんわ</rt></ruby>は、お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>切<rt>き</rt></ruby>ってから<ruby>切<rt>き</rt></ruby>る。<ruby>客室<rt>きゃくしつ</rt></ruby>にはノック・<ruby>許可<rt>きょか</rt></ruby>をもらってから<ruby>入<rt>はい</rt></ruby>る。<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>は<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>了解<rt>りょうかい</rt></ruby>なしに<ruby>教<rt>おし</rt></ruby>えない。",
    "KPI：ADR（<ruby>平均<rt>へいきん</rt></ruby><ruby>単価<rt>たんか</rt></ruby>）、RevPAR、OCC（<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>）。<ruby>日本<rt>にほん</rt></ruby>にはチップの<ruby>習慣<rt>しゅうかん</rt></ruby>がない。<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>は<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby><ruby>後<rt>あと</rt></ruby>、<ruby>警察<rt>けいさつ</rt></ruby>へ<ruby>届<rt>とど</rt></ruby>ける。"
   ],
   "sections": [
    {
     "h": "フロントとは？",
     "items": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>到着<rt>とうちゃく</rt></ruby>してから<ruby>出発<rt>しゅっぱつ</rt></ruby>するまでの<ruby>対応<rt>たいおう</rt></ruby>をする<ruby>仕事<rt>しごと</rt></ruby>です。",
      "「<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>」と<ruby>言<rt>い</rt></ruby>われ、<ruby>施設<rt>しせつ</rt></ruby>の<ruby>印象<rt>いんしょう</rt></ruby>を<ruby>決<rt>き</rt></ruby>める<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>仕事<rt>しごと</rt></ruby>です。",
      "<ruby>仕事<rt>しごと</rt></ruby>は4つ：①<ruby>予約管理<rt>よやくかんり</rt></ruby> ②チェックイン<ruby>業務<rt>ぎょうむ</rt></ruby> ③<ruby>館内<rt>かんない</rt></ruby>でのお<ruby>客様<rt>きゃくさま</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>と<ruby>情報<rt>じょうほう</rt></ruby><ruby>提供<rt>ていきょう</rt></ruby> ④チェックアウト・<ruby>会計<rt>かいけい</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>。"
     ]
    },
    {
     "h": "1-A. <ruby>予約<rt>よやく</rt></ruby><ruby>問<rt>と</rt></ruby>い<ruby>合<rt>あ</rt></ruby>わせへの<ruby>対応<rt>たいおう</rt></ruby>",
     "items": [
      "<ruby>電話<rt>でんわ</rt></ruby>・メール・ウェブサイトの<ruby>問<rt>と</rt></ruby>い<ruby>合<rt>あ</rt></ruby>わせで、<ruby>希望日<rt>きぼうび</rt></ruby>に<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いているか<ruby>確認<rt>かくにん</rt></ruby>します。",
      "<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いている<ruby>状態<rt>じょうたい</rt></ruby>＝「<ruby>空室<rt>くうしつ</rt></ruby>」、<ruby>空<rt>あ</rt></ruby>いていない<ruby>状態<rt>じょうたい</rt></ruby>＝「<ruby>満室<rt>まんしつ</rt></ruby>」。<ruby>満室<rt>まんしつ</rt></ruby>のときは<ruby>予約<rt>よやく</rt></ruby>できません。",
      "オーバーブッキング：キャンセルやノーショーを<ruby>考<rt>かんが</rt></ruby>えて、<ruby>総客室数<rt>そうきゃくしつすう</rt></ruby>より<ruby>多<rt>おお</rt></ruby>く<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>ける<ruby>戦略<rt>せんりゃく</rt></ruby>です。",
      "ダブルブッキング：システムや<ruby>管理<rt>かんり</rt></ruby>のエラーで、<ruby>同<rt>おな</rt></ruby>じ<ruby>部屋<rt>へや</rt></ruby>に<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ることです。",
      "このような<ruby>場合<rt>ばあい</rt></ruby>は、できればお<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>事前<rt>じぜん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>謝罪<rt>しゃざい</rt></ruby>し、<ruby>近<rt>ちか</rt></ruby>くの<ruby>別<rt>べつ</rt></ruby>の<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>します。",
      "<ruby>電話<rt>でんわ</rt></ruby>やインターネットの<ruby>予約<rt>よやく</rt></ruby>を<ruby>担当<rt>たんとう</rt></ruby>する<ruby>係<rt>かかり</rt></ruby>を「リザベーション<ruby>係<rt>かかり</rt></ruby>」と<ruby>言<rt>い</rt></ruby>います。",
      "リザベーション<ruby>係<rt>かかり</rt></ruby>が<ruby>理解<rt>りかい</rt></ruby>すべきこと：<ruby>料金<rt>りょうきん</rt></ruby>の<ruby>詳細<rt>しょうさい</rt></ruby>（<ruby>宿泊税<rt>しゅくはくぜい</rt></ruby>・<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>・サービス<ruby>料<rt>りょう</rt></ruby>など）、チェックイン・アウトの<ruby>時間<rt>じかん</rt></ruby>、<ruby>部屋<rt>へや</rt></ruby>のタイプ（シングル・ツインなど）、プラン（<ruby>食事<rt>しょくじ</rt></ruby><ruby>付<rt>つ</rt></ruby>き・デイユースなど）、<ruby>景色<rt>けしき</rt></ruby>や<ruby>料理<rt>りょうり</rt></ruby>、<ruby>地域<rt>ちいき</rt></ruby>の<ruby>文化<rt>ぶんか</rt></ruby>や<ruby>行事<rt>ぎょうじ</rt></ruby>。",
      "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>次<rt>つ</rt></ruby>ぐときに<ruby>保留<rt>ほりゅう</rt></ruby>が<ruby>長<rt>なが</rt></ruby>くなりそうなら、<ruby>一度<rt>いちど</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>って<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えます。",
      "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>が<ruby>不在<rt>ふざい</rt></ruby>のときは、まず<ruby>謝罪<rt>しゃざい</rt></ruby>します。<ruby>自分<rt>じぶん</rt></ruby>で<ruby>対応<rt>たいおう</rt></ruby>できれば<ruby>対応<rt>たいおう</rt></ruby>し、できなければ<ruby>不在<rt>ふざい</rt></ruby>の<ruby>理由<rt>りゆう</rt></ruby>と<ruby>対応<rt>たいおう</rt></ruby>できる<ruby>時間<rt>じかん</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>え、<ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>しが<ruby>必要<rt>ひつよう</rt></ruby>か<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>と<ruby>用件<rt>ようけん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。"
     ]
    },
    {
     "h": "1-B. お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "items": [
      "<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるときは、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>個人情報<rt>こじんじょうほう</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いて、<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>します。",
      "<ruby>聞<rt>き</rt></ruby>くこと：<ruby>宿泊日<rt>しゅくはくび</rt></ruby>、<ruby>氏名<rt>しめい</rt></ruby>、<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>（<ruby>電話<rt>でんわ</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>・メールアドレス）、<ruby>宿泊人数<rt>しゅくはくにんずう</rt></ruby>、<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>・<ruby>到着<rt>とうちゃく</rt></ruby><ruby>予定<rt>よてい</rt></ruby><ruby>時間<rt>じかん</rt></ruby>、<ruby>食事<rt>しょくじ</rt></ruby>のアレルギー。",
      "<ruby>目的<rt>もくてき</rt></ruby>：ノーショーを<ruby>防<rt>ふせ</rt></ruby>ぐこと、そして<ruby>最高<rt>さいこう</rt></ruby>のおもてなしの<ruby>準備<rt>じゅんび</rt></ruby>をすることです。"
     ]
    },
    {
     "h": "1-C. <ruby>予約<rt>よやく</rt></ruby>のキャンセル・<ruby>調整<rt>ちょうせい</rt></ruby>",
     "items": [
      "キャンセルの<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>などのキャンセルポリシーにしたがってキャンセル<ruby>料<rt>りょう</rt></ruby>をいただきます。",
      "<ruby>予約<rt>よやく</rt></ruby>の<ruby>変更<rt>へんこう</rt></ruby>や<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>の<ruby>問<rt>と</rt></ruby>い<ruby>合<rt>あ</rt></ruby>わせなどでは、<ruby>必<rt>かなら</rt></ruby>ず「<ruby>宿泊日<rt>しゅくはくび</rt></ruby>」と「<ruby>予約<rt>よやく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>」を<ruby>確認<rt>かくにん</rt></ruby>して、どのお<ruby>客様<rt>きゃくさま</rt></ruby>か<ruby>特定<rt>とくてい</rt></ruby>します。"
     ]
    },
    {
     "h": "2-A. <ruby>身<rt>み</rt></ruby>だしなみ・<ruby>姿勢<rt>しせい</rt></ruby>・<ruby>言葉<rt>ことば</rt></ruby>づかい",
     "items": [
      "チェックインは、お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>施設<rt>しせつ</rt></ruby>で<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>体験<rt>たいけん</rt></ruby>する<ruby>対応<rt>たいおう</rt></ruby>です。",
      "<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>身<rt>み</rt></ruby>だしなみ、<ruby>正<rt>ただ</rt></ruby>しい<ruby>姿勢<rt>しせい</rt></ruby>、ていねいな<ruby>言葉<rt>ことば</rt></ruby>づかいで、<ruby>良<rt>よ</rt></ruby>いイメージをあたえます。"
     ]
    },
    {
     "h": "2-B. <ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "items": [
      "<ruby>確認<rt>かくにん</rt></ruby>すること：<ruby>予約<rt>よやく</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>氏名<rt>しめい</rt></ruby>、<ruby>予約人数<rt>よやくにんずう</rt></ruby>、<ruby>予約<rt>よやく</rt></ruby>プランなど。",
      "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>の<ruby>作成<rt>さくせい</rt></ruby>・<ruby>保存<rt>ほぞん</rt></ruby>は<ruby>法律<rt>ほうりつ</rt></ruby>で<ruby>決<rt>き</rt></ruby>まっています。レジストレーションカード（<ruby>宿帳<rt>やどちょう</rt></ruby>・<ruby>宿泊台帳<rt>しゅくはくだいちょう</rt></ruby>）に<ruby>書<rt>か</rt></ruby>いていただきます。",
      "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>は、<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>の<ruby>感染経路<rt>かんせんけいろ</rt></ruby>の<ruby>特定<rt>とくてい</rt></ruby>や、テロ・<ruby>犯罪<rt>はんざい</rt></ruby>の<ruby>防止<rt>ぼうし</rt></ruby>に<ruby>役立<rt>やくだ</rt></ruby>ちます。",
      "<ruby>個人情報<rt>こじんじょうほう</rt></ruby>なので、<ruby>漏洩<rt>ろうえい</rt></ruby>しないように<ruby>社内<rt>しゃない</rt></ruby>で<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>します。",
      "<ruby>外国人<rt>がいこくじん</rt></ruby>のお<ruby>客様<rt>きゃくさま</rt></ruby>は、パスポートのコピーを<ruby>取<rt>と</rt></ruby>って、<ruby>決<rt>き</rt></ruby>められた<ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>します。",
      "VIPのお<ruby>客様<rt>きゃくさま</rt></ruby>には、プライバシーを<ruby>優先<rt>ゆうせん</rt></ruby>した<ruby>個別<rt>こべつ</rt></ruby>のチェックインが<ruby>必要<rt>ひつよう</rt></ruby>なことがあります。",
      "アップグレードのリクエストには、<ruby>追加<rt>ついか</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>し、<ruby>同意<rt>どうい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>変更<rt>へんこう</rt></ruby>します（アップセル）。",
      "<ruby>予約<rt>よやく</rt></ruby>なしのお<ruby>客様<rt>きゃくさま</rt></ruby>（ウォークインゲスト）は、<ruby>空室<rt>くうしつ</rt></ruby>があればチェックインできます。",
      "<ruby>障害<rt>しょうがい</rt></ruby>があるお<ruby>客様<rt>きゃくさま</rt></ruby>には、バリアフリー<ruby>対応<rt>たいおう</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>し、ニーズに<ruby>合<rt>あ</rt></ruby>ったサポートをします。"
     ]
    },
    {
     "h": "2-C. ルームキーのお<ruby>渡<rt>わた</rt></ruby>し・<ruby>館内<rt>かんない</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>",
     "items": [
      "ルームキーを<ruby>渡<rt>わた</rt></ruby>し、<ruby>館内<rt>かんない</rt></ruby>や<ruby>設備<rt>せつび</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>します。",
      "<ruby>部屋<rt>へや</rt></ruby>への<ruby>行<rt>い</rt></ruby>き<ruby>方<rt>かた</rt></ruby>、<ruby>使<rt>つか</rt></ruby>える<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>時間<rt>じかん</rt></ruby>、<ruby>非常口<rt>ひじょうぐち</rt></ruby>と<ruby>避難経路<rt>ひなんけいろ</rt></ruby>をていねいに<ruby>説明<rt>せつめい</rt></ruby>します。",
      "チェックインは14<ruby>時<rt>じ</rt></ruby>か15<ruby>時<rt>じ</rt></ruby>、チェックアウトは10<ruby>時<rt>じ</rt></ruby>か11<ruby>時<rt>じ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いです。"
     ]
    },
    {
     "h": "3. <ruby>館内<rt>かんない</rt></ruby>でのお<ruby>客様<rt>きゃくさま</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>と<ruby>情報<rt>じょうほう</rt></ruby><ruby>提供<rt>ていきょう</rt></ruby>",
     "items": [
      "<ruby>館内<rt>かんない</rt></ruby>のことだけでなく、<ruby>近<rt>ちか</rt></ruby>くのお<ruby>店<rt>みせ</rt></ruby>など<ruby>館外<rt>かんがい</rt></ruby>のことも<ruby>聞<rt>き</rt></ruby>かれるので、<ruby>広<rt>ひろ</rt></ruby>い<ruby>知識<rt>ちしき</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
      "フロント<ruby>以外<rt>いがい</rt></ruby>の<ruby>部門<rt>ぶもん</rt></ruby>がどんな<ruby>作業<rt>さぎょう</rt></ruby>をしているかも<ruby>理解<rt>りかい</rt></ruby>しておきます。",
      "<ruby>電話<rt>でんわ</rt></ruby>では、はっきり、ゆっくり<ruby>話<rt>はな</rt></ruby>します。<ruby>電話<rt>でんわ</rt></ruby>はお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>切<rt>き</rt></ruby>ってから<ruby>切<rt>き</rt></ruby>ります。",
      "ルームサービスの<ruby>注文<rt>ちゅうもん</rt></ruby>は、<ruby>内容<rt>ないよう</rt></ruby>をくり<ruby>返<rt>かえ</rt></ruby>して<ruby>確認<rt>かくにん</rt></ruby>します。",
      "ドアマン：<ruby>玄関<rt>げんかん</rt></ruby>でお<ruby>出迎<rt>でむか</rt></ruby>え・お<ruby>見送<rt>みおく</rt></ruby>り。お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>最初<rt>さいしょ</rt></ruby>にフロントへ<ruby>案内<rt>あんない</rt></ruby>します。",
      "ハウスキーパー：<ruby>部屋<rt>へや</rt></ruby>や<ruby>館内<rt>かんない</rt></ruby>の<ruby>清掃<rt>せいそう</rt></ruby>、アメニティのセット。",
      "<ruby>仲居<rt>なかい</rt></ruby>（<ruby>旅館<rt>りょかん</rt></ruby>のみ）：<ruby>部屋<rt>へや</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>提供<rt>ていきょう</rt></ruby>など、お<ruby>世話<rt>せわ</rt></ruby><ruby>全般<rt>ぜんぱん</rt></ruby>。",
      "コンシェルジュ：<ruby>館内<rt>かんない</rt></ruby>・<ruby>館外<rt>かんがい</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby><ruby>提供<rt>ていきょう</rt></ruby>や<ruby>手配<rt>てはい</rt></ruby>の<ruby>専門<rt>せんもん</rt></ruby>。<ruby>小<rt>ちい</rt></ruby>さな<ruby>施設<rt>しせつ</rt></ruby>ではフロントが<ruby>兼務<rt>けんむ</rt></ruby>することが<ruby>多<rt>おお</rt></ruby>いです。",
      "<ruby>客室<rt>きゃくしつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>るときは、ノックか<ruby>呼<rt>よ</rt></ruby>び<ruby>鈴<rt>りん</rt></ruby>を<ruby>鳴<rt>な</rt></ruby>らし、「<ruby>入<rt>はい</rt></ruby>ってください」と<ruby>許可<rt>きょか</rt></ruby>をもらってから<ruby>入<rt>はい</rt></ruby>ります。",
      "<ruby>本人<rt>ほんにん</rt></ruby><ruby>以外<rt>いがい</rt></ruby>から<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>を<ruby>聞<rt>き</rt></ruby>かれたら、お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>して<ruby>了解<rt>りょうかい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>伝<rt>つた</rt></ruby>えます。"
     ]
    },
    {
     "h": "4. チェックアウト・<ruby>会計<rt>かいけい</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>",
     "items": [
      "<ruby>館内利用<rt>かんないりよう</rt></ruby>：<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>以外<rt>いがい</rt></ruby>に<ruby>使<rt>つか</rt></ruby>ったサービス（プランにない<ruby>飲料<rt>いんりょう</rt></ruby>、ルームサービス、マッサージなど）を<ruby>確認<rt>かくにん</rt></ruby>します。",
      "<ruby>会計<rt>かいけい</rt></ruby>（キャッシャー）：<ruby>請求明細書<rt>せいきゅうめいさいしょ</rt></ruby>を<ruby>見<rt>み</rt></ruby>せて<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>請求<rt>せいきゅう</rt></ruby>します。「<ruby>不要<rt>ふよう</rt></ruby>です」と<ruby>言<rt>い</rt></ruby>われない<ruby>限<rt>かぎ</rt></ruby>り、<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>します。",
      "<ruby>日本<rt>にほん</rt></ruby>にはチップの<ruby>文化<rt>ぶんか</rt></ruby>はありません。サービス<ruby>料<rt>りょう</rt></ruby>や<ruby>宿泊税<rt>しゅくはくぜい</rt></ruby>・<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>場合<rt>ばあい</rt></ruby>があります。",
      "マネジメント：<ruby>接客<rt>せっきゃく</rt></ruby>の<ruby>品質<rt>ひんしつ</rt></ruby><ruby>管理<rt>かんり</rt></ruby>、<ruby>会計<rt>かいけい</rt></ruby><ruby>管理<rt>かんり</rt></ruby>、お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>。KPIはADR、RevPAR、OCC（<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>）。<ruby>費用<rt>ひよう</rt></ruby>は<ruby>人件費<rt>じんけんひ</rt></ruby>、<ruby>消耗品費<rt>しょうもうひんひ</rt></ruby>、<ruby>販売手数料<rt>はんばいてすうりょう</rt></ruby>など。",
      "<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>（<ruby>遺失物<rt>いしつぶつ</rt></ruby>）は<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>し、<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>が<ruby>見<rt>み</rt></ruby>つからなければ<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>届<rt>とど</rt></ruby>けます。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>予約管理<rt>よやくかんり</rt></ruby>",
     "r": "よやくかんり",
     "tp": "予約管理",
     "en": "reservation management"
    },
    {
     "jp": "<ruby>空室<rt>くうしつ</rt></ruby>",
     "r": "くうしつ",
     "tp": "空室",
     "en": "vacant room"
    },
    {
     "jp": "<ruby>満室<rt>まんしつ</rt></ruby>",
     "r": "まんしつ",
     "tp": "満室",
     "en": "fully booked"
    },
    {
     "jp": "オーバーブッキング",
     "r": "おーばーぶっきんぐ",
     "tp": "オーバーブッキング",
     "en": "overbooking"
    },
    {
     "jp": "ダブルブッキング",
     "r": "だぶるぶっきんぐ",
     "tp": "ダブルブッキング",
     "en": "double booking"
    },
    {
     "jp": "ノーショー",
     "r": "のーしょー",
     "tp": "ノーショー",
     "en": "no-show"
    },
    {
     "jp": "<ruby>保留<rt>ほりゅう</rt></ruby>",
     "r": "ほりゅう",
     "tp": "保留",
     "en": "(phone) on hold"
    },
    {
     "jp": "<ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>し",
     "r": "おりかえし",
     "tp": "折り返し",
     "en": "calling back"
    },
    {
     "jp": "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
     "r": "しゅくはくやっかん",
     "tp": "宿泊約款",
     "en": "terms and conditions of stay"
    },
    {
     "jp": "<ruby>宿帳<rt>やどちょう</rt></ruby>",
     "r": "やどちょう",
     "tp": "宿帳",
     "en": "hotel register / registration card"
    },
    {
     "jp": "<ruby>漏洩<rt>ろうえい</rt></ruby>",
     "r": "ろうえい",
     "tp": "漏洩",
     "en": "leak (of information)"
    },
    {
     "jp": "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
     "r": "かんないりよう",
     "tp": "館内利用",
     "en": "in-house charges"
    },
    {
     "jp": "<ruby>請求明細書<rt>せいきゅうめいさいしょ</rt></ruby>",
     "r": "せいきゅうめいさいしょ",
     "tp": "請求明細書",
     "en": "itemized bill / invoice"
    },
    {
     "jp": "<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>",
     "r": "りょうしゅうしょ",
     "tp": "領収書",
     "en": "receipt"
    },
    {
     "jp": "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>",
     "r": "きゃくしつかどうりつ",
     "tp": "客室稼働率",
     "en": "occupancy rate (OCC)"
    },
    {
     "jp": "<ruby>遺失物<rt>いしつぶつ</rt></ruby>",
     "r": "いしつぶつ",
     "tp": "遺失物",
     "en": "lost property"
    },
    {
     "jp": "<ruby>呼<rt>よ</rt></ruby>び<ruby>鈴<rt>りん</rt></ruby>",
     "r": "よびりん",
     "tp": "呼び鈴",
     "en": "doorbell"
    },
    {
     "jp": "<ruby>兼務<rt>けんむ</rt></ruby>",
     "r": "けんむ",
     "tp": "兼務",
     "en": "holding two jobs at once"
    }
   ],
   "quiz": [
    {
     "q": "フロントの<ruby>仕事<rt>しごと</rt></ruby>が「<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>」と<ruby>言<rt>い</rt></ruby>われる<ruby>理由<rt>りゆう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>施設<rt>しせつ</rt></ruby>の<ruby>印象<rt>いんしょう</rt></ruby>を<ruby>決<rt>き</rt></ruby>める<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>業務<rt>ぎょうむ</rt></ruby>だから",
      "<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>るから",
      "<ruby>清掃<rt>せいそう</rt></ruby>を<ruby>担当<rt>たんとう</rt></ruby>するから",
      "いちばん<ruby>給料<rt>きゅうりょう</rt></ruby>が<ruby>高<rt>たか</rt></ruby>いから"
     ],
     "a": 0,
     "e": "フロントの<ruby>対応<rt>たいおう</rt></ruby>は<ruby>施設<rt>しせつ</rt></ruby>の<ruby>印象<rt>いんしょう</rt></ruby>を<ruby>決<rt>き</rt></ruby>めるので「<ruby>顔<rt>かお</rt></ruby>」と<ruby>言<rt>い</rt></ruby>われます。"
    },
    {
     "q": "お<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いていない<ruby>状態<rt>じょうたい</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "<ruby>空室<rt>くうしつ</rt></ruby>",
      "<ruby>満室<rt>まんしつ</rt></ruby>",
      "<ruby>連泊<rt>れんぱく</rt></ruby>",
      "<ruby>客室<rt>きゃくしつ</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>空<rt>あ</rt></ruby>いていない<ruby>状態<rt>じょうたい</rt></ruby>は「<ruby>満室<rt>まんしつ</rt></ruby>」です。"
    },
    {
     "q": "キャンセルやノーショーを<ruby>考<rt>かんが</rt></ruby>えて、<ruby>総客室数<rt>そうきゃくしつすう</rt></ruby>より<ruby>多<rt>おお</rt></ruby>くの<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>ける<ruby>戦略<rt>せんりゃく</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "ウォークイン",
      "オーバーブッキング",
      "ダブルブッキング",
      "アップセル"
     ],
     "a": 1,
     "e": "これはオーバーブッキングの<ruby>説明<rt>せつめい</rt></ruby>です。"
    },
    {
     "q": "システムのエラーで<ruby>同<rt>おな</rt></ruby>じ<ruby>部屋<rt>へや</rt></ruby>に2つの<ruby>予約<rt>よやく</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ることを<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "デイユース",
      "<ruby>連泊<rt>れんぱく</rt></ruby>",
      "オーバーブッキング",
      "ダブルブッキング"
     ],
     "a": 3,
     "e": "エラーで<ruby>同<rt>おな</rt></ruby>じ<ruby>部屋<rt>へや</rt></ruby>に<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>が<ruby>入<rt>はい</rt></ruby>るのはダブルブッキングです。"
    },
    {
     "q": "ダブルブッキングが<ruby>起<rt>お</rt></ruby>きたとき、<ruby>正<rt>ただ</rt></ruby>しい<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>謝罪<rt>しゃざい</rt></ruby>し、<ruby>近<rt>ちか</rt></ruby>くの<ruby>別<rt>べつ</rt></ruby>の<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>する",
      "ロビーで<ruby>寝<rt>ね</rt></ruby>てもらう",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>ってもらう",
      "<ruby>何<rt>なに</rt></ruby>も<ruby>言<rt>い</rt></ruby>わずに<ruby>別<rt>べつ</rt></ruby>の<ruby>客<rt>きゃく</rt></ruby>をキャンセルする"
     ],
     "a": 0,
     "e": "<ruby>事前<rt>じぜん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>謝罪<rt>しゃざい</rt></ruby>し、<ruby>近<rt>ちか</rt></ruby>くの<ruby>代<rt>か</rt></ruby>わりの<ruby>部屋<rt>へや</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>します。"
    },
    {
     "q": "<ruby>電話<rt>でんわ</rt></ruby>やインターネットの<ruby>予約<rt>よやく</rt></ruby>を<ruby>担当<rt>たんとう</rt></ruby>する<ruby>係<rt>かかり</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "リザベーション<ruby>係<rt>かかり</rt></ruby>",
      "コンシェルジュ",
      "ドアマン",
      "ハウスキーパー"
     ],
     "a": 0,
     "e": "<ruby>予約<rt>よやく</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>はリザベーション<ruby>係<rt>かかり</rt></ruby>です。"
    },
    {
     "q": "<ruby>電話<rt>でんわ</rt></ruby>の<ruby>保留<rt>ほりゅう</rt></ruby>が<ruby>長<rt>なが</rt></ruby>くなりそうなとき、どうしますか。",
     "o": [
      "<ruby>別<rt>べつ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>にかけ<ruby>直<rt>なお</rt></ruby>してもらう",
      "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切<rt>き</rt></ruby>る",
      "そのまま<ruby>待<rt>ま</rt></ruby>ってもらう",
      "<ruby>一度<rt>いちど</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>って<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>える"
     ],
     "a": 3,
     "e": "<ruby>長<rt>なが</rt></ruby>くお<ruby>待<rt>ま</rt></ruby>たせするときは、<ruby>一度<rt>いちど</rt></ruby><ruby>戻<rt>もど</rt></ruby>って<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えます。"
    },
    {
     "q": "<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるときに、お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>聞<rt>き</rt></ruby>く<ruby>目的<rt>もくてき</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "ノーショーの<ruby>防止<rt>ぼうし</rt></ruby>とおもてなしの<ruby>準備<rt>じゅんび</rt></ruby>",
      "<ruby>家族構成<rt>かぞくこうせい</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べるため",
      "<ruby>広告<rt>こうこく</rt></ruby>メールを<ruby>送<rt>おく</rt></ruby>るため",
      "<ruby>他<rt>ほか</rt></ruby>のホテルに<ruby>教<rt>おし</rt></ruby>えるため"
     ],
     "a": 0,
     "e": "ノーショーを<ruby>防<rt>ふせ</rt></ruby>ぎ、<ruby>最高<rt>さいこう</rt></ruby>のおもてなしを<ruby>準備<rt>じゅんび</rt></ruby>するためです。"
    },
    {
     "q": "<ruby>予約<rt>よやく</rt></ruby>の<ruby>変更<rt>へんこう</rt></ruby>や<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>の<ruby>問<rt>と</rt></ruby>い<ruby>合<rt>あ</rt></ruby>わせで、<ruby>必<rt>かなら</rt></ruby>ず<ruby>確認<rt>かくにん</rt></ruby>することはどれですか。",
     "o": [
      "<ruby>出身<rt>しゅっしん</rt></ruby>の<ruby>学校<rt>がっこう</rt></ruby>",
      "<ruby>好<rt>す</rt></ruby>きな<ruby>部屋<rt>へや</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>年収<rt>ねんしゅう</rt></ruby>",
      "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約<rt>よやく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約<rt>よやく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して、お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>特定<rt>とくてい</rt></ruby>します。"
    },
    {
     "q": "キャンセル<ruby>料<rt>りょう</rt></ruby>は<ruby>何<rt>なん</rt></ruby>にしたがっていただきますか。",
     "o": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>",
      "その<ruby>日<rt>ひ</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>",
      "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>などのキャンセルポリシー",
      "スタッフの<ruby>気分<rt>きぶん</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>などに<ruby>定<rt>さだ</rt></ruby>めたキャンセルポリシーにしたがいます。"
    },
    {
     "q": "<ruby>外国人<rt>がいこくじん</rt></ruby>のお<ruby>客様<rt>きゃくさま</rt></ruby>がチェックインするとき、<ruby>必要<rt>ひつよう</rt></ruby>なことはどれですか。",
     "o": [
      "<ruby>現金<rt>げんきん</rt></ruby>だけで<ruby>払<rt>はら</rt></ruby>ってもらう",
      "<ruby>日本<rt>にほん</rt></ruby><ruby>語<rt>ご</rt></ruby>のテストをする",
      "パスポートのコピーを<ruby>取<rt>と</rt></ruby>って<ruby>保管<rt>ほかん</rt></ruby>する",
      "<ruby>写真<rt>しゃしん</rt></ruby>をSNSにのせる"
     ],
     "a": 2,
     "e": "<ruby>法律<rt>ほうりつ</rt></ruby>で、パスポートのコピーを<ruby>取<rt>と</rt></ruby>り、<ruby>決<rt>き</rt></ruby>められた<ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>します。"
    },
    {
     "q": "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>が<ruby>役立<rt>やくだ</rt></ruby>つこととして<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>掃除<rt>そうじ</rt></ruby>",
      "<ruby>感染経路<rt>かんせんけいろ</rt></ruby>の<ruby>特定<rt>とくてい</rt></ruby>や<ruby>犯罪<rt>はんざい</rt></ruby>の<ruby>防止<rt>ぼうし</rt></ruby>",
      "SNSのフォロワー<ruby>増加<rt>ぞうか</rt></ruby>",
      "<ruby>料理<rt>りょうり</rt></ruby>のメニューづくり"
     ],
     "a": 1,
     "e": "<ruby>名簿<rt>めいぼ</rt></ruby>は<ruby>感染経路<rt>かんせんけいろ</rt></ruby>の<ruby>特定<rt>とくてい</rt></ruby>やテロ・<ruby>犯罪<rt>はんざい</rt></ruby>の<ruby>防止<rt>ぼうし</rt></ruby>に<ruby>役立<rt>やくだ</rt></ruby>ちます。"
    },
    {
     "q": "<ruby>予約<rt>よやく</rt></ruby>していないで<ruby>来<rt>き</rt></ruby>たお<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "リピーター",
      "VIP",
      "ノーショー",
      "ウォークインゲスト"
     ],
     "a": 3,
     "e": "<ruby>予約<rt>よやく</rt></ruby>なしで<ruby>来<rt>く</rt></ruby>るお<ruby>客様<rt>きゃくさま</rt></ruby>はウォークインゲストです。"
    },
    {
     "q": "アップグレードのリクエストがあったとき、<ruby>正<rt>ただ</rt></ruby>しい<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>断<rt>ことわ</rt></ruby>る",
      "<ruby>何<rt>なに</rt></ruby>も<ruby>言<rt>い</rt></ruby>わずに<ruby>追加<rt>ついか</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>を<ruby>請求<rt>せいきゅう</rt></ruby>する",
      "<ruby>無料<rt>むりょう</rt></ruby>ですぐに<ruby>変更<rt>へんこう</rt></ruby>する",
      "<ruby>追加<rt>ついか</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>し、<ruby>同意<rt>どうい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>変更<rt>へんこう</rt></ruby>する"
     ],
     "a": 3,
     "e": "<ruby>追加<rt>ついか</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>え、<ruby>同意<rt>どうい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>変更<rt>へんこう</rt></ruby>します（アップセル）。"
    },
    {
     "q": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>で<ruby>多<rt>おお</rt></ruby>いチェックアウトの<ruby>時間<rt>じかん</rt></ruby>はどれですか。",
     "o": [
      "6<ruby>時<rt>じ</rt></ruby>または7<ruby>時<rt>じ</rt></ruby>",
      "14<ruby>時<rt>じ</rt></ruby>または15<ruby>時<rt>じ</rt></ruby>",
      "10<ruby>時<rt>じ</rt></ruby>または11<ruby>時<rt>じ</rt></ruby>",
      "18<ruby>時<rt>じ</rt></ruby>"
     ],
     "a": 2,
     "e": "チェックアウトは10<ruby>時<rt>じ</rt></ruby>か11<ruby>時<rt>じ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いです（チェックインは14<ruby>時<rt>じ</rt></ruby>か15<ruby>時<rt>じ</rt></ruby>）。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>との<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切<rt>き</rt></ruby>るとき、<ruby>正<rt>ただ</rt></ruby>しいのはどれですか。",
     "o": [
      "<ruby>何<rt>なに</rt></ruby>も<ruby>言<rt>い</rt></ruby>わずに<ruby>切<rt>き</rt></ruby>る",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>切<rt>き</rt></ruby>ってから<ruby>切<rt>き</rt></ruby>る",
      "<ruby>保留<rt>ほりゅう</rt></ruby>にしてから<ruby>切<rt>き</rt></ruby>る",
      "<ruby>自分<rt>じぶん</rt></ruby>が<ruby>先<rt>さき</rt></ruby>に<ruby>切<rt>き</rt></ruby>る"
     ],
     "a": 1,
     "e": "<ruby>必<rt>かなら</rt></ruby>ずお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切<rt>き</rt></ruby>ってから<ruby>切<rt>き</rt></ruby>ります。"
    },
    {
     "q": "<ruby>客室<rt>きゃくしつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>るとき、<ruby>正<rt>ただ</rt></ruby>しい<ruby>行動<rt>こうどう</rt></ruby>はどれですか。",
     "o": [
      "ノックや<ruby>呼<rt>よ</rt></ruby>び<ruby>鈴<rt>りん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>、<ruby>許可<rt>きょか</rt></ruby>をもらってから<ruby>入<rt>はい</rt></ruby>る",
      "<ruby>大<rt>おお</rt></ruby>きな<ruby>声<rt>こえ</rt></ruby>で<ruby>呼<rt>よ</rt></ruby>んでから<ruby>入<rt>はい</rt></ruby>る",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>がいないときに<ruby>入<rt>はい</rt></ruby>る",
      "マスターキーですぐ<ruby>入<rt>はい</rt></ruby>る"
     ],
     "a": 0,
     "e": "<ruby>許可<rt>きょか</rt></ruby>なく<ruby>客室<rt>きゃくしつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってはいけません。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>本人<rt>ほんにん</rt></ruby><ruby>以外<rt>いがい</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>から<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>を<ruby>聞<rt>き</rt></ruby>かれたら、どうしますか。",
     "o": [
      "<ruby>知<rt>し</rt></ruby>らないと<ruby>答<rt>こた</rt></ruby>えて<ruby>終<rt>お</rt></ruby>わる",
      "すぐに<ruby>教<rt>おし</rt></ruby>える",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>了解<rt>りょうかい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>伝<rt>つた</rt></ruby>える",
      "メモに<ruby>書<rt>か</rt></ruby>いて<ruby>渡<rt>わた</rt></ruby>す"
     ],
     "a": 2,
     "e": "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>了解<rt>りょうかい</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>伝<rt>つた</rt></ruby>えます。"
    },
    {
     "q": "<ruby>旅館<rt>りょかん</rt></ruby>で、<ruby>部屋<rt>へや</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>提供<rt>ていきょう</rt></ruby>などお<ruby>世話<rt>せわ</rt></ruby><ruby>全般<rt>ぜんぱん</rt></ruby>をする<ruby>仕事<rt>しごと</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "ソムリエ",
      "キャッシャー",
      "<ruby>仲居<rt>なかい</rt></ruby>",
      "ドアマン"
     ],
     "a": 2,
     "e": "お<ruby>世話<rt>せわ</rt></ruby><ruby>全般<rt>ぜんぱん</rt></ruby>をするのは<ruby>仲居<rt>なかい</rt></ruby>（<ruby>旅館<rt>りょかん</rt></ruby>のみ）です。"
    },
    {
     "q": "チェックアウト<ruby>後<rt>ご</rt></ruby>の<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>の<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>が<ruby>見<rt>み</rt></ruby>つからない<ruby>場合<rt>ばあい</rt></ruby>、どうしますか。",
     "o": [
      "スタッフがもらう",
      "<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>した<ruby>後<rt>あと</rt></ruby>、<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>届<rt>とど</rt></ruby>ける",
      "すぐに<ruby>捨<rt>す</rt></ruby>てる",
      "フリマで<ruby>売<rt>う</rt></ruby>る"
     ],
     "a": 1,
     "e": "<ruby>一定<rt>いってい</rt></ruby><ruby>期間<rt>きかん</rt></ruby><ruby>保管<rt>ほかん</rt></ruby>し、その<ruby>後<rt>あと</rt></ruby>、<ruby>遺失物<rt>いしつぶつ</rt></ruby>として<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>届<rt>とど</rt></ruby>けます。"
    }
   ]
  },
  {
   "id": "ch2",
   "num": "02",
   "title": "<ruby>企画<rt>きかく</rt></ruby>・<ruby>広報<rt>こうほう</rt></ruby>",
   "titlePlain": "企画・広報",
   "en": "Planning & Public Relations",
   "intro": "<ruby>企画<rt>きかく</rt></ruby>は<ruby>新<rt>あたら</rt></ruby>しいプランやイベントを<ruby>考<rt>かんが</rt></ruby>える<ruby>仕事<rt>しごと</rt></ruby>、<ruby>広報<rt>こうほう</rt></ruby>は<ruby>施設<rt>しせつ</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>発信<rt>はっしん</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>です。<ruby>経営<rt>けいえい</rt></ruby>の<ruby>用語<rt>ようご</rt></ruby>（OCC・ADR・RevPARなど）も<ruby>大切<rt>たいせつ</rt></ruby>です。",
   "points": [
    "<ruby>企画<rt>きかく</rt></ruby>：ターゲットの<ruby>客層<rt>きゃくそう</rt></ruby>を<ruby>決<rt>き</rt></ruby>めて、ニーズを<ruby>理解<rt>りかい</rt></ruby>し、<ruby>新<rt>あたら</rt></ruby>しいプランを<ruby>作<rt>つく</rt></ruby>る。",
    "<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>（<ruby>飛行<rt>ひこう</rt></ruby><ruby>機<rt>き</rt></ruby>・<ruby>電車<rt>でんしゃ</rt></ruby>・バス）をセットで<ruby>売<rt>う</rt></ruby>るには、<ruby>旅行業法<rt>りょこうぎょうほう</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby><ruby>業<rt>ぎょう</rt></ruby><ruby>登録<rt>とうろく</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>。<ruby>登録<rt>とうろく</rt></ruby>なしは<ruby>違法<rt>いほう</rt></ruby>。",
    "1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>＝<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>付<rt>つ</rt></ruby>き（<ruby>旅館<rt>りょかん</rt></ruby>に<ruby>多<rt>おお</rt></ruby>い）。B&amp;B＝<ruby>朝食<rt>ちょうしょく</rt></ruby>のみ<ruby>付<rt>つ</rt></ruby>き（ホテルに<ruby>多<rt>おお</rt></ruby>い）。",
    "OTAの<ruby>送客手数料<rt>そうきゃくてすうりょう</rt></ruby>は<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>約<rt>やく</rt></ruby>8〜15％。ダイレクトブッキングなら<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らせる。",
    "OCC＝<ruby>予約室数<rt>よやくしつすう</rt></ruby>÷<ruby>総室数<rt>そうしつすう</rt></ruby>×100。ADR＝<ruby>売上<rt>うりあげ</rt></ruby><ruby>合計<rt>ごうけい</rt></ruby>÷<ruby>稼働<rt>かどう</rt></ruby><ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>。RevPAR＝OCC×ADR。",
    "<ruby>自社<rt>じしゃ</rt></ruby>サイトにのせるプラン<ruby>数<rt>すう</rt></ruby>は6〜15プランがもっとも<ruby>有効<rt>ゆうこう</rt></ruby>。",
    "SNSは<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>投稿<rt>とうこう</rt></ruby>し、<ruby>質問<rt>しつもん</rt></ruby>やコメントにすぐ<ruby>返信<rt>へんしん</rt></ruby>。<ruby>口<rt>くち</rt></ruby>コミは<ruby>集客<rt>しゅうきゃく</rt></ruby>の<ruby>大<rt>おお</rt></ruby>きな<ruby>力<rt>ちから</rt></ruby>。"
   ],
   "sections": [
    {
     "h": "1. <ruby>企画<rt>きかく</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>とは？",
     "items": [
      "<ruby>宿泊<rt>しゅくはく</rt></ruby>プラン、<ruby>日帰<rt>ひがえ</rt></ruby>りプラン、ランチビュッフェプランなど、<ruby>新<rt>あたら</rt></ruby>しいプランやイベントを<ruby>作<rt>つく</rt></ruby>る<ruby>仕事<rt>しごと</rt></ruby>です。",
      "ターゲットの<ruby>客層<rt>きゃくそう</rt></ruby>を<ruby>正<rt>ただ</rt></ruby>しく<ruby>決<rt>き</rt></ruby>めて、マーケティングでニーズを<ruby>理解<rt>りかい</rt></ruby>します。",
      "<ruby>例<rt>れい</rt></ruby>：<ruby>宿泊<rt>しゅくはく</rt></ruby>＋<ruby>日本文化<rt>にほんぶんか</rt></ruby><ruby>体験<rt>たいけん</rt></ruby> → <ruby>海外<rt>かいがい</rt></ruby>からのインバウンド<ruby>客<rt>きゃく</rt></ruby>。",
      "<ruby>例<rt>れい</rt></ruby>：<ruby>宿泊<rt>しゅくはく</rt></ruby>＋<ruby>地域<rt>ちいき</rt></ruby>の<ruby>食材<rt>しょくざい</rt></ruby>の<ruby>健康<rt>けんこう</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>食事<rt>しょくじ</rt></ruby> → ベジタリアン・ビーガン<ruby>客<rt>きゃく</rt></ruby>。",
      "<ruby>例<rt>れい</rt></ruby>：スイートルーム<ruby>宿泊<rt>しゅくはく</rt></ruby> →<ruby>富裕層<rt>ふゆうそう</rt></ruby>。",
      "<ruby>注意<rt>ちゅうい</rt></ruby>：<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>をセットにした<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>売<rt>う</rt></ruby>るには、<ruby>旅行業法<rt>りょこうぎょうほう</rt></ruby>の「<ruby>旅行<rt>りょこう</rt></ruby><ruby>業<rt>ぎょう</rt></ruby>の<ruby>登録<rt>とうろく</rt></ruby>」が<ruby>必要<rt>ひつよう</rt></ruby>です。<ruby>登録<rt>とうろく</rt></ruby>なしは<ruby>違法<rt>いほう</rt></ruby>です。"
     ]
    },
    {
     "h": "<ruby>企画<rt>きかく</rt></ruby>の<ruby>用語<rt>ようご</rt></ruby>①（プラン・<ruby>予約<rt>よやく</rt></ruby>）",
     "items": [
      "1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>：<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>が<ruby>付<rt>つ</rt></ruby>いたプラン。おもに<ruby>旅館<rt>りょかん</rt></ruby>。",
      "ベッド＆ブレックファースト（B&amp;B）：<ruby>朝食<rt>ちょうしょく</rt></ruby>だけ<ruby>付<rt>つ</rt></ruby>いたプラン。おもにホテル。",
      "<ruby>連泊<rt>れんぱく</rt></ruby>：<ruby>同<rt>おな</rt></ruby>じ<ruby>施設<rt>しせつ</rt></ruby>に2<ruby>泊<rt>はく</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>続<rt>つづ</rt></ruby>けて<ruby>泊<rt>と</rt></ruby>まること。<ruby>割引<rt>わりびき</rt></ruby>や<ruby>特典<rt>とくてん</rt></ruby>があることも。",
      "ウォークイン：<ruby>予約<rt>よやく</rt></ruby>なしで<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>来<rt>き</rt></ruby>て<ruby>利用<rt>りよう</rt></ruby>すること。",
      "<ruby>預<rt>あずか</rt></ruby>り<ruby>金<rt>きん</rt></ruby>（デポジット）：サービスの<ruby>利用<rt>りよう</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>するために<ruby>払<rt>はら</rt></ruby>うお<ruby>金<rt>かね</rt></ruby>。",
      "PMS：<ruby>予約<rt>よやく</rt></ruby>・フロント・<ruby>客室<rt>きゃくしつ</rt></ruby>・ゲスト<ruby>情報<rt>じょうほう</rt></ruby>・<ruby>会計<rt>かいけい</rt></ruby>を<ruby>管理<rt>かんり</rt></ruby>するソフトウェア。",
      "ブッキングエンジン：<ruby>自社<rt>じしゃ</rt></ruby>サイトでオンライン<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるシステム。",
      "ダイレクトブッキング：<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>やOTAを<ruby>使<rt>つか</rt></ruby>わず<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>予約<rt>よやく</rt></ruby>すること。<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らせます。",
      "OTA：オンライン<ruby>旅行<rt>りょこう</rt></ruby><ruby>代理<rt>だいり</rt></ruby><ruby>店<rt>てん</rt></ruby>。<ruby>手数料<rt>てすうりょう</rt></ruby>は<ruby>一般的<rt>いっぱんてき</rt></ruby>に<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>約<rt>やく</rt></ruby>8〜15％。"
     ]
    },
    {
     "h": "<ruby>企画<rt>きかく</rt></ruby>の<ruby>用語<rt>ようご</rt></ruby>②（お<ruby>客様<rt>きゃくさま</rt></ruby>・<ruby>戦略<rt>せんりゃく</rt></ruby>）",
     "items": [
      "インバウンド：<ruby>外国<rt>がいこく</rt></ruby>から<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>く</rt></ruby>る<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を<ruby>対象<rt>たいしょう</rt></ruby>とした<ruby>観光<rt>かんこう</rt></ruby>やビジネス。",
      "FIT：ツアーを<ruby>使<rt>つか</rt></ruby>わない<ruby>自由<rt>じゆう</rt></ruby>な<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>。",
      "VIP：<ruby>特別<rt>とくべつ</rt></ruby>な<ruby>重要<rt>じゅうよう</rt></ruby><ruby>人物<rt>じんぶつ</rt></ruby>。<ruby>特別<rt>とくべつ</rt></ruby>なサービスや<ruby>待遇<rt>たいぐう</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
      "アップセル<ruby>戦略<rt>せんりゃく</rt></ruby>：より<ruby>高<rt>たか</rt></ruby>い<ruby>商品<rt>しょうひん</rt></ruby>やサービスを<ruby>買<rt>か</rt></ruby>ってもらうマーケティング<ruby>手法<rt>しゅほう</rt></ruby>。",
      "オールインクルーシブ：<ruby>飲料<rt>いんりょう</rt></ruby>・<ruby>軽食<rt>けいしょく</rt></ruby>・アクティビティなど<ruby>全部<rt>ぜんぶ</rt></ruby>が<ruby>料金<rt>りょうきん</rt></ruby>にふくまれるプラン。",
      "リピーター：<ruby>何<rt>なん</rt></ruby><ruby>度<rt>ど</rt></ruby>もくり<ruby>返<rt>かえ</rt></ruby>し<ruby>利用<rt>りよう</rt></ruby>してくれるお<ruby>客様<rt>きゃくさま</rt></ruby>。"
     ]
    },
    {
     "h": "<ruby>企画<rt>きかく</rt></ruby>の<ruby>用語<rt>ようご</rt></ruby>③（<ruby>経営<rt>けいえい</rt></ruby>の<ruby>数字<rt>すうじ</rt></ruby>）",
     "items": [
      "OCC（<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>）＝<ruby>予約室数<rt>よやくしつすう</rt></ruby>÷<ruby>総室数<rt>そうしつすう</rt></ruby>×100。<ruby>例<rt>れい</rt></ruby>：100<ruby>室<rt>しつ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>70<ruby>室<rt>しつ</rt></ruby>が<ruby>稼働<rt>かどう</rt></ruby> → 70％。",
      "オンシーズン（<ruby>長<rt>なが</rt></ruby>い<ruby>休<rt>やす</rt></ruby>み・GW）は<ruby>稼働率<rt>かどうりつ</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がり、オフシーズンは<ruby>下<rt>さ</rt></ruby>がる<ruby>傾向<rt>けいこう</rt></ruby>があります。",
      "ADR（<ruby>客室平均単価<rt>きゃくしつへいきんたんか</rt></ruby>）＝<ruby>宿泊<rt>しゅくはく</rt></ruby>の<ruby>売上<rt>うりあげ</rt></ruby><ruby>合計<rt>ごうけい</rt></ruby>÷<ruby>稼働<rt>かどう</rt></ruby>している<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>。",
      "RevPAR（<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>客室<rt>きゃくしつ</rt></ruby>1<ruby>室<rt>しつ</rt></ruby>あたりの<ruby>収益<rt>しゅうえき</rt></ruby>）＝OCC×ADR。",
      "レベニューマネジメント：<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>をコントロールして<ruby>利益<rt>りえき</rt></ruby>を<ruby>確保<rt>かくほ</rt></ruby>すること。<ruby>過去<rt>かこ</rt></ruby>データと<ruby>市場<rt>しじょう</rt></ruby>のトレンド<ruby>分析<rt>ぶんせき</rt></ruby>が<ruby>大切<rt>たいせつ</rt></ruby>です。",
      "ダイナミックプライシング：<ruby>予約<rt>よやく</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>や<ruby>空室<rt>くうしつ</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて、<ruby>価格<rt>かかく</rt></ruby>を<ruby>高<rt>たか</rt></ruby>くしたり<ruby>安<rt>やす</rt></ruby>くしたりする<ruby>戦略<rt>せんりゃく</rt></ruby>。",
      "イールドマネジメント：<ruby>収益<rt>しゅうえき</rt></ruby>を<ruby>最大<rt>さいだい</rt></ruby><ruby>化<rt>か</rt></ruby>する<ruby>販売<rt>はんばい</rt></ruby><ruby>戦略<rt>せんりゃく</rt></ruby>。<ruby>航空<rt>こうくう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>運賃<rt>うんちん</rt></ruby>が<ruby>典型<rt>てんけい</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>例<rt>れい</rt></ruby>です。"
     ]
    },
    {
     "h": "2. <ruby>広報<rt>こうほう</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>とは？",
     "items": [
      "<ruby>自社<rt>じしゃ</rt></ruby>の<ruby>活動<rt>かつどう</rt></ruby>や<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>発信<rt>はっしん</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>です。",
      "ステークホルダー（<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>、<ruby>取引先<rt>とりひきさき</rt></ruby>、<ruby>株主<rt>かぶぬし</rt></ruby>、<ruby>従業員<rt>じゅうぎょういん</rt></ruby>、<ruby>地域住民<rt>ちいきじゅうみん</rt></ruby>など）に<ruby>良<rt>よ</rt></ruby>く<ruby>知<rt>し</rt></ruby>ってもらい、<ruby>良<rt>よ</rt></ruby>い<ruby>関係<rt>かんけい</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ります。",
      "<ruby>施設<rt>しせつ</rt></ruby>の<ruby>強<rt>つよ</rt></ruby>みを<ruby>発信<rt>はっしん</rt></ruby>すると、<ruby>他<rt>ほか</rt></ruby>の<ruby>施設<rt>しせつ</rt></ruby>との<ruby>違<rt>ちが</rt></ruby>いがはっきりします。",
      "SNS（<ruby>多<rt>おお</rt></ruby>くの<ruby>人<rt>ひと</rt></ruby>に<ruby>見<rt>み</rt></ruby>てもらえる）とホームページ（リピーターに<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>届<rt>とど</rt></ruby>ける）を<ruby>活用<rt>かつよう</rt></ruby>します。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>自分<rt>じぶん</rt></ruby>の<ruby>体験<rt>たいけん</rt></ruby>を<ruby>発信<rt>はっしん</rt></ruby>する「<ruby>口<rt>くち</rt></ruby>コミ」も<ruby>集客<rt>しゅうきゃく</rt></ruby>の<ruby>大<rt>おお</rt></ruby>きな<ruby>力<rt>りょく</rt></ruby>です。"
     ]
    },
    {
     "h": "2-A. <ruby>自社<rt>じしゃ</rt></ruby>ホームページの<ruby>運用<rt>うんよう</rt></ruby>",
     "items": [
      "いつも<ruby>最新<rt>さいしん</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>に<ruby>更新<rt>こうしん</rt></ruby>し、<ruby>料金<rt>りょうきん</rt></ruby>や<ruby>施設<rt>しせつ</rt></ruby><ruby>案内<rt>あんない</rt></ruby>などを<ruby>掲載<rt>けいさい</rt></ruby>します。",
      "わかりやすいナビゲーションやレイアウトにします。",
      "<ruby>料金<rt>りょうきん</rt></ruby>、<ruby>設備<rt>せつび</rt></ruby>、<ruby>地図<rt>ちず</rt></ruby>、アクセス、<ruby>周辺<rt>しゅうへん</rt></ruby><ruby>観光<rt>かんこう</rt></ruby>などの<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>充実<rt>じゅうじつ</rt></ruby>させます。",
      "<ruby>魅力<rt>みりょく</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>写真<rt>しゃしん</rt></ruby>や<ruby>動画<rt>どうが</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います。",
      "オンライン<ruby>予約<rt>よやく</rt></ruby>システムを<ruby>導入<rt>どうにゅう</rt></ruby>すると、OTAを<ruby>使<rt>つか</rt></ruby>わずに<ruby>予約<rt>よやく</rt></ruby>でき、<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らせます。",
      "<ruby>自社<rt>じしゃ</rt></ruby>サイトにのせるプランの<ruby>数<rt>かず</rt></ruby>は6〜15プランがもっとも<ruby>有効<rt>ゆうこう</rt></ruby>です。",
      "SEO（<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適化<rt>さいてきか</rt></ruby>）で、<ruby>検索<rt>けんさく</rt></ruby>の<ruby>表示<rt>ひょうじ</rt></ruby><ruby>順位<rt>じゅんい</rt></ruby>を<ruby>上<rt>あ</rt></ruby>げます。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>のフィードバックを<ruby>集<rt>あつ</rt></ruby>め、<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>更新<rt>こうしん</rt></ruby>とメンテナンスをします。"
     ]
    },
    {
     "h": "2-B. SNSの<ruby>運用<rt>うんよう</rt></ruby>",
     "items": [
      "コンテンツ<ruby>戦略<rt>せんりゃく</rt></ruby>：<ruby>写真<rt>しゃしん</rt></ruby>・<ruby>動画<rt>どうが</rt></ruby>、<ruby>地元<rt>じもと</rt></ruby>の<ruby>観光名所<rt>かんこうめいしょ</rt></ruby>やイベント、お<ruby>得<rt>とく</rt></ruby>な<ruby>情報<rt>じょうほう</rt></ruby>など<ruby>価値<rt>かち</rt></ruby>のある<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>計画<rt>けいかく</rt></ruby><ruby>的<rt>てき</rt></ruby>にシェアします。",
      "<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>投稿<rt>とうこう</rt></ruby>：<ruby>週<rt>しゅう</rt></ruby>に<ruby>数回<rt>すうかい</rt></ruby>から<ruby>毎日<rt>まいにち</rt></ruby>が<ruby>一般的<rt>いっぱんてき</rt></ruby>。ターゲットに<ruby>合<rt>あ</rt></ruby>ったタイミングを<ruby>理解<rt>りかい</rt></ruby>します。",
      "コミュニケーション：<ruby>質問<rt>しつもん</rt></ruby>やコメントにすぐ<ruby>返信<rt>へんしん</rt></ruby>し、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>投稿<rt>とうこう</rt></ruby>にも「いいね」をします。",
      "<ruby>地域<rt>ちいき</rt></ruby>との<ruby>連携<rt>れんけい</rt></ruby>：<ruby>観光協会<rt>かんこうきょうかい</rt></ruby>や<ruby>地元<rt>じもと</rt></ruby><ruby>企業<rt>きぎょう</rt></ruby>とタグ<ruby>付<rt>つ</rt></ruby>けや<ruby>共同<rt>きょうどう</rt></ruby>キャンペーンをします。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>生成<rt>せいせい</rt></ruby>コンテンツ：お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>やレビューを<ruby>活用<rt>かつよう</rt></ruby>。ハッシュタグも<ruby>使<rt>つか</rt></ruby>います。",
      "<ruby>分析<rt>ぶんせき</rt></ruby>と<ruby>改善<rt>かいぜん</rt></ruby>：<ruby>分析<rt>ぶんせき</rt></ruby>ツールで<ruby>投稿<rt>とうこう</rt></ruby>の<ruby>効果<rt>こうか</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べ、<ruby>戦略<rt>せんりゃく</rt></ruby>を<ruby>良<rt>よ</rt></ruby>くします。"
     ]
    },
    {
     "h": "<ruby>広報<rt>こうほう</rt></ruby>の<ruby>用語<rt>ようご</rt></ruby>",
     "items": [
      "ブランディング：<ruby>施設<rt>しせつ</rt></ruby>の<ruby>独自<rt>どくじ</rt></ruby>の<ruby>価値<rt>かち</rt></ruby>や<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>強調<rt>きょうちょう</rt></ruby>し、<ruby>一貫<rt>いっかん</rt></ruby>したメッセージを<ruby>伝<rt>つた</rt></ruby>えること。<ruby>価格競争<rt>かかくきょうそう</rt></ruby>からぬけ<ruby>出<rt>だ</rt></ruby>せます。",
      "プレスリリース：メディアを<ruby>通<rt>つう</rt></ruby>じて<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>発信<rt>はっしん</rt></ruby>する<ruby>公式<rt>こうしき</rt></ruby>の<ruby>発表<rt>はっぴょう</rt></ruby><ruby>資料<rt>しりょう</rt></ruby>。",
      "セグメンテーション：<ruby>市場<rt>しじょう</rt></ruby>をニーズや<ruby>特性<rt>とくせい</rt></ruby>ごとの<ruby>顧客<rt>こきゃく</rt></ruby>グループに<ruby>分<rt>わ</rt></ruby>けること。",
      "ターゲティング：<ruby>分<rt>わ</rt></ruby>けたセグメントから、もっとも<ruby>魅力<rt>みりょく</rt></ruby><ruby>的<rt>てき</rt></ruby>なものを<ruby>選<rt>えら</rt></ruby>んでマーケティングすること。",
      "<ruby>口<rt>くち</rt></ruby>コミ：<ruby>宿泊<rt>しゅくはく</rt></ruby>したお<ruby>客様<rt>きゃくさま</rt></ruby>がネット（OTA、<ruby>評価<rt>ひょうか</rt></ruby>サイト、SNS）で<ruby>体験<rt>たいけん</rt></ruby>を<ruby>共有<rt>きょうゆう</rt></ruby>すること。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>企画<rt>きかく</rt></ruby>",
     "r": "きかく",
     "tp": "企画",
     "en": "planning"
    },
    {
     "jp": "<ruby>広報<rt>こうほう</rt></ruby>",
     "r": "こうほう",
     "tp": "広報",
     "en": "public relations"
    },
    {
     "jp": "<ruby>客層<rt>きゃくそう</rt></ruby>",
     "r": "きゃくそう",
     "tp": "客層",
     "en": "customer segment"
    },
    {
     "jp": "<ruby>富裕層<rt>ふゆうそう</rt></ruby>",
     "r": "ふゆうそう",
     "tp": "富裕層",
     "en": "wealthy class"
    },
    {
     "jp": "<ruby>旅行業法<rt>りょこうぎょうほう</rt></ruby>",
     "r": "りょこうぎょうほう",
     "tp": "旅行業法",
     "en": "Travel Agency Act"
    },
    {
     "jp": "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "r": "れんぱく",
     "tp": "連泊",
     "en": "consecutive nights"
    },
    {
     "jp": "<ruby>預<rt>あずか</rt></ruby>り<ruby>金<rt>きん</rt></ruby>",
     "r": "あずかりきん",
     "tp": "預り金",
     "en": "deposit"
    },
    {
     "jp": "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "r": "てすうりょう",
     "tp": "手数料",
     "en": "commission / fee"
    },
    {
     "jp": "<ruby>客室平均単価<rt>きゃくしつへいきんたんか</rt></ruby>",
     "r": "きゃくしつへいきんたんか",
     "tp": "客室平均単価",
     "en": "average daily rate (ADR)"
    },
    {
     "jp": "<ruby>稼働率<rt>かどうりつ</rt></ruby>",
     "r": "かどうりつ",
     "tp": "稼働率",
     "en": "occupancy rate"
    },
    {
     "jp": "<ruby>収益<rt>しゅうえき</rt></ruby>",
     "r": "しゅうえき",
     "tp": "収益",
     "en": "revenue / earnings"
    },
    {
     "jp": "<ruby>情報発信<rt>じょうほうはっしん</rt></ruby>",
     "r": "じょうほうはっしん",
     "tp": "情報発信",
     "en": "sending out information"
    },
    {
     "jp": "<ruby>口<rt>くち</rt></ruby>コミ",
     "r": "くちこみ",
     "tp": "口コミ",
     "en": "word of mouth / reviews"
    },
    {
     "jp": "<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適化<rt>さいてきか</rt></ruby>",
     "r": "けんさくえんじんさいてきか",
     "tp": "検索エンジン最適化",
     "en": "SEO"
    },
    {
     "jp": "<ruby>投稿<rt>とうこう</rt></ruby>",
     "r": "とうこう",
     "tp": "投稿",
     "en": "post (on social media)"
    },
    {
     "jp": "<ruby>地域<rt>ちいき</rt></ruby>との<ruby>連携<rt>れんけい</rt></ruby>",
     "r": "ちいきとのれんけい",
     "tp": "地域との連携",
     "en": "cooperation with the local area"
    }
   ],
   "quiz": [
    {
     "q": "<ruby>企画<rt>きかく</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>新<rt>あたら</rt></ruby>しいプランやイベントを<ruby>作<rt>つく</rt></ruby>る",
      "<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>る",
      "<ruby>会計<rt>かいけい</rt></ruby>をする",
      "<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>清掃<rt>せいそう</rt></ruby>する"
     ],
     "a": 0,
     "e": "<ruby>企画<rt>きかく</rt></ruby>は<ruby>新<rt>あたら</rt></ruby>しいプランやイベントを<ruby>設計<rt>せっけい</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>です。"
    },
    {
     "q": "「<ruby>宿泊<rt>しゅくはく</rt></ruby>＋<ruby>日本文化<rt>にほんぶんか</rt></ruby><ruby>体験<rt>たいけん</rt></ruby>」のプランに<ruby>合<rt>あ</rt></ruby>うターゲットはどれですか。",
     "o": [
      "ビジネスの<ruby>会議<rt>かいぎ</rt></ruby>",
      "<ruby>地元<rt>じもと</rt></ruby>の<ruby>小学<rt>しょうがく</rt></ruby><ruby>生<rt>せい</rt></ruby>",
      "<ruby>長期<rt>ちょうき</rt></ruby><ruby>出張<rt>しゅっちょう</rt></ruby>の<ruby>社員<rt>しゃいん</rt></ruby>",
      "<ruby>海外<rt>かいがい</rt></ruby>からのインバウンド<ruby>客<rt>きゃく</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>日本文化<rt>にほんぶんか</rt></ruby><ruby>体験<rt>たいけん</rt></ruby>は<ruby>海外<rt>かいがい</rt></ruby>からのインバウンド<ruby>客<rt>きゃく</rt></ruby>に<ruby>人気<rt>にんき</rt></ruby>です。"
    },
    {
     "q": "<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>をセットで<ruby>販売<rt>はんばい</rt></ruby>するために<ruby>必要<rt>ひつよう</rt></ruby>なものはどれですか。",
     "o": [
      "<ruby>調理<rt>ちょうり</rt></ruby><ruby>師<rt>し</rt></ruby><ruby>免許<rt>めんきょ</rt></ruby>",
      "<ruby>旅行業法<rt>りょこうぎょうほう</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby><ruby>業<rt>ぎょう</rt></ruby><ruby>登録<rt>とうろく</rt></ruby>",
      "SNSアカウント",
      "<ruby>運転<rt>うんてん</rt></ruby><ruby>免許<rt>めんきょ</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>旅行<rt>りょこう</rt></ruby><ruby>業<rt>ぎょう</rt></ruby>の<ruby>登録<rt>とうろく</rt></ruby>なしに<ruby>販売<rt>はんばい</rt></ruby>すると<ruby>違法<rt>いほう</rt></ruby>です。"
    },
    {
     "q": "「1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>」のプランにふくまれる<ruby>食事<rt>しょくじ</rt></ruby>はどれですか。",
     "o": [
      "<ruby>昼食<rt>ちゅうしょく</rt></ruby>と<ruby>夕食<rt>ゆうしょく</rt></ruby>",
      "<ruby>朝食<rt>ちょうしょく</rt></ruby>だけ",
      "<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>",
      "<ruby>夕食<rt>ゆうしょく</rt></ruby>だけ"
     ],
     "a": 2,
     "e": "1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>は<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>付<rt>つ</rt></ruby>きです。おもに<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>販売<rt>はんばい</rt></ruby>されます。"
    },
    {
     "q": "「ベッド＆ブレックファースト（B&amp;B）」にふくまれるものはどれですか。",
     "o": [
      "<ruby>朝食<rt>ちょうしょく</rt></ruby>のみ",
      "<ruby>食事<rt>しょくじ</rt></ruby>なし",
      "<ruby>全部<rt>ぜんぶ</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>",
      "<ruby>夕食<rt>ゆうしょく</rt></ruby>のみ"
     ],
     "a": 0,
     "e": "B&amp;Bは<ruby>朝食<rt>ちょうしょく</rt></ruby>だけ<ruby>付<rt>つ</rt></ruby>いたプランです。"
    },
    {
     "q": "<ruby>同<rt>おな</rt></ruby>じ<ruby>施設<rt>しせつ</rt></ruby>に2<ruby>泊<rt>はく</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>続<rt>つづ</rt></ruby>けて<ruby>泊<rt>と</rt></ruby>まることを<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "<ruby>連泊<rt>れんぱく</rt></ruby>",
      "1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>",
      "デイユース",
      "ウォークイン"
     ],
     "a": 0,
     "e": "2<ruby>泊<rt>はく</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>の<ruby>連続<rt>れんぞく</rt></ruby>した<ruby>宿泊<rt>しゅくはく</rt></ruby>は<ruby>連泊<rt>れんぱく</rt></ruby>です。"
    },
    {
     "q": "OTAに<ruby>払<rt>はら</rt></ruby>う<ruby>送客手数料<rt>そうきゃくてすうりょう</rt></ruby>は、<ruby>一般的<rt>いっぱんてき</rt></ruby>に<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>何<rt>なん</rt></ruby>％ですか。",
     "o": [
      "<ruby>約<rt>やく</rt></ruby>30〜40％",
      "<ruby>約<rt>やく</rt></ruby>1〜2％",
      "<ruby>約<rt>やく</rt></ruby>8〜15％",
      "<ruby>約<rt>やく</rt></ruby>50％"
     ],
     "a": 2,
     "e": "OTAの<ruby>手数料<rt>てすうりょう</rt></ruby>は<ruby>一般的<rt>いっぱんてき</rt></ruby>に<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>約<rt>やく</rt></ruby>8〜15％です。"
    },
    {
     "q": "ダイレクトブッキングの<ruby>施設<rt>しせつ</rt></ruby><ruby>側<rt>がわ</rt></ruby>のメリットはどれですか。",
     "o": [
      "<ruby>客室<rt>きゃくしつ</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>える",
      "<ruby>掃除<rt>そうじ</rt></ruby>が<ruby>不要<rt>ふよう</rt></ruby>になる",
      "<ruby>手数料<rt>てすうりょう</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らせる",
      "<ruby>税金<rt>ぜいきん</rt></ruby>がなくなる"
     ],
     "a": 2,
     "e": "<ruby>代行<rt>だいこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わないので<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>減<rt>へ</rt></ruby>らせます。"
    },
    {
     "q": "ツアーを<ruby>使<rt>つか</rt></ruby>わず<ruby>自由<rt>じゆう</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>する<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "OTA",
      "FIT",
      "VIP",
      "PMS"
     ],
     "a": 1,
     "e": "FITはFree Independent Travelerの<ruby>略<rt>りゃく</rt></ruby>です。"
    },
    {
     "q": "100<ruby>室<rt>しつ</rt></ruby>の<ruby>施設<rt>しせつ</rt></ruby>で70<ruby>室<rt>しつ</rt></ruby>が<ruby>稼働<rt>かどう</rt></ruby>しているとき、OCCは<ruby>何<rt>なん</rt></ruby>％ですか。",
     "o": [
      "100％",
      "30％",
      "7％",
      "70％"
     ],
     "a": 3,
     "e": "OCC＝<ruby>予約室数<rt>よやくしつすう</rt></ruby>÷<ruby>総室数<rt>そうしつすう</rt></ruby>×100＝70÷100×100＝70％。"
    },
    {
     "q": "ADRの<ruby>計算<rt>けいさん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "OCC×ADR",
      "<ruby>宿泊<rt>しゅくはく</rt></ruby>の<ruby>売上<rt>うりあげ</rt></ruby><ruby>合計<rt>ごうけい</rt></ruby>÷<ruby>稼働<rt>かどう</rt></ruby>している<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>",
      "<ruby>売上<rt>うりあげ</rt></ruby>÷<ruby>従業員<rt>じゅうぎょういん</rt></ruby><ruby>数<rt>すう</rt></ruby>",
      "<ruby>予約室数<rt>よやくしつすう</rt></ruby>÷<ruby>総室数<rt>そうしつすう</rt></ruby>×100"
     ],
     "a": 1,
     "e": "ADR＝<ruby>売上<rt>うりあげ</rt></ruby><ruby>合計<rt>ごうけい</rt></ruby>÷<ruby>稼働<rt>かどう</rt></ruby><ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>（<ruby>客室平均単価<rt>きゃくしつへいきんたんか</rt></ruby>）です。"
    },
    {
     "q": "RevPARの<ruby>計算<rt>けいさん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>総室数<rt>そうしつすう</rt></ruby>×100",
      "ADR÷OCC",
      "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>（OCC）×<ruby>客室平均単価<rt>きゃくしつへいきんたんか</rt></ruby>（ADR）",
      "<ruby>売上<rt>うりあげ</rt></ruby>－<ruby>費用<rt>ひよう</rt></ruby>"
     ],
     "a": 2,
     "e": "RevPAR＝OCC×ADRです。"
    },
    {
     "q": "<ruby>予約<rt>よやく</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて<ruby>部屋<rt>へや</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>を<ruby>高<rt>たか</rt></ruby>くしたり<ruby>安<rt>やす</rt></ruby>くしたりする<ruby>戦略<rt>せんりゃく</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "ブランディング",
      "セグメンテーション",
      "ダイナミックプライシング",
      "プレスリリース"
     ],
     "a": 2,
     "e": "<ruby>需要<rt>じゅよう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて<ruby>価格<rt>かかく</rt></ruby>を<ruby>変<rt>か</rt></ruby>えるのはダイナミックプライシングです。"
    },
    {
     "q": "イールドマネジメントの<ruby>典型<rt>てんけい</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>例<rt>れい</rt></ruby>として<ruby>挙<rt>あ</rt></ruby>げられているのはどれですか。",
     "o": [
      "<ruby>郵便<rt>ゆうびん</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>",
      "<ruby>航空<rt>こうくう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>運賃<rt>うんちん</rt></ruby>",
      "<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>定期<rt>ていき</rt></ruby><ruby>券<rt>けん</rt></ruby>",
      "コンビニの<ruby>弁当<rt>べんとう</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>航空<rt>こうくう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>運賃<rt>うんちん</rt></ruby>がイールドマネジメントの<ruby>典型<rt>てんけい</rt></ruby>です。"
    },
    {
     "q": "<ruby>自社<rt>じしゃ</rt></ruby>ウェブサイトにのせる<ruby>宿泊<rt>しゅくはく</rt></ruby>プランの<ruby>数<rt>かず</rt></ruby>で、もっとも<ruby>有効<rt>ゆうこう</rt></ruby>なのはどれですか。",
     "o": [
      "30〜40プラン",
      "100プラン<ruby>以上<rt>いじょう</rt></ruby>",
      "1〜2プラン",
      "6〜15プラン"
     ],
     "a": 3,
     "e": "もっとも<ruby>有効<rt>ゆうこう</rt></ruby>なプラン<ruby>数<rt>すう</rt></ruby>は6〜15プランです。"
    },
    {
     "q": "SEOの<ruby>目的<rt>もくてき</rt></ruby>はどれですか。",
     "o": [
      "<ruby>食材<rt>しょくざい</rt></ruby>の<ruby>原価<rt>げんか</rt></ruby>を<ruby>下<rt>さ</rt></ruby>げる",
      "スタッフの<ruby>勤務<rt>きんむ</rt></ruby><ruby>表<rt>ひょう</rt></ruby>を<ruby>作<rt>つく</rt></ruby>る",
      "<ruby>部屋<rt>へや</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>を<ruby>管理<rt>かんり</rt></ruby>する",
      "<ruby>検索<rt>けんさく</rt></ruby>エンジンでの<ruby>表示<rt>ひょうじ</rt></ruby><ruby>順位<rt>じゅんい</rt></ruby>を<ruby>上<rt>あ</rt></ruby>げる"
     ],
     "a": 3,
     "e": "SEOは<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適化<rt>さいてきか</rt></ruby>で、<ruby>表示<rt>ひょうじ</rt></ruby><ruby>順位<rt>じゅんい</rt></ruby>を<ruby>上<rt>あ</rt></ruby>げることです。"
    },
    {
     "q": "SNS<ruby>運用<rt>うんよう</rt></ruby>で<ruby>正<rt>ただ</rt></ruby>しい<ruby>行動<rt>こうどう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>質問<rt>しつもん</rt></ruby>やコメントにすぐ<ruby>返信<rt>へんしん</rt></ruby>する",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>投稿<rt>とうこう</rt></ruby>を<ruby>批判<rt>ひはん</rt></ruby>する",
      "<ruby>年<rt>ねん</rt></ruby>に1<ruby>回<rt>かい</rt></ruby>だけ<ruby>投稿<rt>とうこう</rt></ruby>する",
      "コメントは<ruby>無視<rt>むし</rt></ruby>する"
     ],
     "a": 0,
     "e": "すぐに<ruby>返信<rt>へんしん</rt></ruby>して、コミュニケーションを<ruby>活性<rt>かっせい</rt></ruby><ruby>化<rt>か</rt></ruby>します。"
    },
    {
     "q": "<ruby>市場<rt>しじょう</rt></ruby>をニーズや<ruby>特性<rt>とくせい</rt></ruby>ごとの<ruby>顧客<rt>こきゃく</rt></ruby>グループに<ruby>分<rt>わ</rt></ruby>けることを<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "アップセル",
      "ブランディング",
      "ターゲティング",
      "セグメンテーション"
     ],
     "a": 3,
     "e": "<ruby>市場<rt>しじょう</rt></ruby>を<ruby>細分<rt>さいぶん</rt></ruby><ruby>化<rt>か</rt></ruby>するのはセグメンテーションです。"
    },
    {
     "q": "メディアを<ruby>通<rt>つう</rt></ruby>じて<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>広<rt>ひろ</rt></ruby>く<ruby>発信<rt>はっしん</rt></ruby>する<ruby>公式<rt>こうしき</rt></ruby>の<ruby>発表<rt>はっぴょう</rt></ruby><ruby>資料<rt>しりょう</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "<ruby>請求明細書<rt>せいきゅうめいさいしょ</rt></ruby>",
      "プレスリリース",
      "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
      "<ruby>口<rt>くち</rt></ruby>コミ"
     ],
     "a": 1,
     "e": "<ruby>新<rt>しん</rt></ruby><ruby>商品<rt>しょうひん</rt></ruby>やイベントの<ruby>発表<rt>はっぴょう</rt></ruby>に<ruby>使<rt>つか</rt></ruby>う<ruby>公式<rt>こうしき</rt></ruby><ruby>資料<rt>しりょう</rt></ruby>はプレスリリースです。"
    },
    {
     "q": "<ruby>効果<rt>こうか</rt></ruby><ruby>的<rt>てき</rt></ruby>なブランディングの<ruby>効果<rt>こうか</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "リピーターが<ruby>増<rt>ふ</rt></ruby>え、<ruby>価格競争<rt>かかくきょうそう</rt></ruby>からぬけ<ruby>出<rt>だ</rt></ruby>せる",
      "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>が<ruby>不要<rt>ふよう</rt></ruby>になる",
      "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>える",
      "<ruby>税金<rt>ぜいきん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>くなる"
     ],
     "a": 0,
     "e": "ブランディングは<ruby>認知<rt>にんち</rt></ruby><ruby>度<rt>ど</rt></ruby>を<ruby>高<rt>たか</rt></ruby>め、リピーターを<ruby>増<rt>ふ</rt></ruby>やし、<ruby>価格競争<rt>かかくきょうそう</rt></ruby>からの<ruby>脱却<rt>だっきゃく</rt></ruby>を<ruby>可能<rt>かのう</rt></ruby>にします。"
    }
   ]
  },
  {
   "id": "ch3",
   "num": "03",
   "title": "<ruby>接客<rt>せっきゃく</rt></ruby>",
   "titlePlain": "接客",
   "en": "Customer Service",
   "intro": "<ruby>接客<rt>せっきゃく</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>は「あいさつ」です。<ruby>正<rt>ただ</rt></ruby>しい<ruby>姿勢<rt>しせい</rt></ruby>、おじぎ、<ruby>敬語<rt>けいご</rt></ruby>、<ruby>電話<rt>でんわ</rt></ruby>やクレームの<ruby>対応<rt>たいおう</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びます。",
   "points": [
    "あいさつは、<ruby>明<rt>あか</rt></ruby>るく<ruby>元気<rt>げんき</rt></ruby>に<ruby>笑顔<rt>えがお</rt></ruby>で、<ruby>相手<rt>あいて</rt></ruby>に<ruby>届<rt>とど</rt></ruby>く<ruby>声<rt>こえ</rt></ruby>で、<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、<ruby>気持<rt>きも</rt></ruby>ちを<ruby>込<rt>こ</rt></ruby>めてする。",
    "おじぎ3<ruby>種類<rt>しゅるい</rt></ruby>：<ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）、<ruby>敬礼<rt>けいれい</rt></ruby>・<ruby>普通礼<rt>ふつうれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°・いちばんよく<ruby>使<rt>つか</rt></ruby>う）、<ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°・お<ruby>見送<rt>みおく</rt></ruby>りやお<ruby>詫<rt>わ</rt></ruby>び）。",
    "<ruby>敬語<rt>けいご</rt></ruby>3<ruby>種類<rt>しゅるい</rt></ruby>：<ruby>尊敬語<rt>そんけいご</rt></ruby>（<ruby>相手<rt>あいて</rt></ruby>を<ruby>立<rt>た</rt></ruby>てる）、<ruby>謙譲語<rt>けんじょうご</rt></ruby>（<ruby>自分<rt>じぶん</rt></ruby>がへりくだる）、<ruby>丁寧語<rt>ていねいご</rt></ruby>（です・ます・ございます、お・ご）。",
    "<ruby>案内<rt>あんない</rt></ruby>するときは、お<ruby>客様<rt>きゃくさま</rt></ruby>の2〜3<ruby>歩<rt>ぽ</rt></ruby><ruby>左前方<rt>ひだりぜんぽう</rt></ruby>を、<ruby>歩調<rt>ほちょう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて<ruby>歩<rt>ある</rt></ruby>く。",
    "ルームキーは<ruby>相手<rt>あいて</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>に<ruby>向<rt>む</rt></ruby>けて<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡<rt>わた</rt></ruby>す。<ruby>車<rt>くるま</rt></ruby>いすのお<ruby>客様<rt>きゃくさま</rt></ruby>とは<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さを<ruby>合<rt>あ</rt></ruby>わせる。",
    "<ruby>電話<rt>でんわ</rt></ruby>：メモを<ruby>用意<rt>ようい</rt></ruby>、まず<ruby>名乗<rt>なの</rt></ruby>る、<ruby>相手<rt>あいて</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>、<ruby>相手<rt>あいて</rt></ruby>が<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置<rt>お</rt></ruby>いてから<ruby>置<rt>お</rt></ruby>く。",
    "クレーム：①お<ruby>詫<rt>わ</rt></ruby>び ②<ruby>原因<rt>げんいん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby> ③<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>。<ruby>部下<rt>ぶか</rt></ruby>の<ruby>報告<rt>ほうこく</rt></ruby>で<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>するのは「<ruby>結果<rt>けっか</rt></ruby>」。"
   ],
   "sections": [
    {
     "h": "1. あいさつ",
     "items": [
      "あいさつは<ruby>接客<rt>せっきゃく</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>です。お<ruby>客様<rt>きゃくさま</rt></ruby>も<ruby>自分<rt>じぶん</rt></ruby>も<ruby>気持<rt>きも</rt></ruby>ちよくなれます。",
      "ポイント：<ruby>明<rt>あか</rt></ruby>るく<ruby>元気<rt>げんき</rt></ruby>に<ruby>笑顔<rt>えがお</rt></ruby>で／<ruby>相手<rt>あいて</rt></ruby>に<ruby>届<rt>とど</rt></ruby>く<ruby>声<rt>こえ</rt></ruby>で／<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て／<ruby>気持<rt>きも</rt></ruby>ちを<ruby>込<rt>こ</rt></ruby>めて。",
      "「いらっしゃいませ」：お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>来<rt>き</rt></ruby>たとき。",
      "「ありがとうございました」：お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>帰<rt>かえ</rt></ruby>るとき。",
      "「はい、かしこまりました」：お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>要望<rt>ようぼう</rt></ruby>に<ruby>応<rt>こた</rt></ruby>えられるとき。",
      "「<ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ございません」：お<ruby>詫<rt>わ</rt></ruby>びするとき。まずお<ruby>詫<rt>わ</rt></ruby>びして、すぐに<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。",
      "「<ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが、…」：お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>何<rt>なに</rt></ruby>かお<ruby>願<rt>ねが</rt></ruby>いするとき。",
      "「お<ruby>待<rt>ま</rt></ruby>たせいたしました」：お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>待<rt>ま</rt></ruby>たせてしまったとき。",
      "「<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待<rt>ま</rt></ruby>ちください（ませ）」：これから<ruby>待<rt>ま</rt></ruby>ってもらうとき。",
      "「<ruby>失礼<rt>しつれい</rt></ruby>します」：<ruby>部屋<rt>へや</rt></ruby>やテーブルに<ruby>行<rt>い</rt></ruby>くとき・はなれるとき。"
     ]
    },
    {
     "h": "<ruby>従業員同士<rt>じゅうぎょういんどうし</rt></ruby>のあいさつ",
     "items": [
      "<ruby>出勤<rt>しゅっきん</rt></ruby>したとき：「おはようございます」。",
      "<ruby>退勤<rt>たいきん</rt></ruby>するとき：「お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>します」。",
      "<ruby>退勤<rt>たいきん</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>へ：「お<ruby>疲<rt>つか</rt></ruby>れさまでした」。",
      "<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入<rt>はい</rt></ruby>るとき：「<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ります」。",
      "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>は、<ruby>名字<rt>みょうじ</rt></ruby>に「さん」をつけて<ruby>呼<rt>よ</rt></ruby>びます。"
     ]
    },
    {
     "h": "2. <ruby>基本<rt>きほん</rt></ruby><ruby>姿勢<rt>しせい</rt></ruby>",
     "items": [
      "<ruby>背筋<rt>せすじ</rt></ruby>を<ruby>伸<rt>の</rt></ruby>ばします。",
      "お<ruby>腹<rt>なか</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き、あごは<ruby>軽<rt>かる</rt></ruby>く<ruby>引<rt>ひ</rt></ruby>きます。",
      "かかとをつけて、つま<ruby>先<rt>さき</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し<ruby>開<rt>あ</rt></ruby>けます。",
      "<ruby>肩<rt>かた</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>をぬき、お<ruby>腹<rt>なか</rt></ruby>より<ruby>少<rt>すこ</rt></ruby>し<ruby>下<rt>した</rt></ruby>で、<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>にして<ruby>手<rt>て</rt></ruby>を<ruby>軽<rt>かる</rt></ruby>く<ruby>重<rt>かさ</rt></ruby>ねます（<ruby>男性<rt>だんせい</rt></ruby>は<ruby>横<rt>よこ</rt></ruby>に<ruby>下<rt>さ</rt></ruby>げてもよい）。",
      "<ruby>自然<rt>しぜん</rt></ruby>な<ruby>表情<rt>ひょうじょう</rt></ruby>で、<ruby>笑顔<rt>えがお</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れません。"
     ]
    },
    {
     "h": "おじぎの<ruby>種類<rt>しゅるい</rt></ruby>",
     "items": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>接客<rt>せっきゃく</rt></ruby>し、その<ruby>後<rt>あと</rt></ruby>におじぎをします。",
      "① <ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）：すれ<ruby>違<rt>ちが</rt></ruby>うとき、<ruby>食事<rt>しょくじ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>のテーブルに<ruby>行<rt>い</rt></ruby>くとき・はなれるとき。",
      "② <ruby>敬礼<rt>けいれい</rt></ruby>・<ruby>普通礼<rt>ふつうれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°）：お<ruby>客様<rt>きゃくさま</rt></ruby>をお<ruby>迎<rt>むか</rt></ruby>えするときなど、いちばんよく<ruby>使<rt>つか</rt></ruby>います。",
      "③ <ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°）：お<ruby>見送<rt>みおく</rt></ruby>りのとき、お<ruby>詫<rt>わ</rt></ruby>びするとき。"
     ]
    },
    {
     "h": "3. <ruby>接客<rt>せっきゃく</rt></ruby>の<ruby>話<rt>はな</rt></ruby>し<ruby>方<rt>かた</rt></ruby>と<ruby>敬語<rt>けいご</rt></ruby>",
     "items": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、<ruby>笑顔<rt>えがお</rt></ruby>で、<ruby>明<rt>あか</rt></ruby>るくハキハキ<ruby>話<rt>はな</rt></ruby>します。",
      "<ruby>急<rt>きゅう</rt></ruby>なリクエストもすぐに<ruby>断<rt>ことわ</rt></ruby>らず、どうすれば<ruby>応<rt>こた</rt></ruby>えられるか<ruby>考<rt>かんが</rt></ruby>えます。<ruby>判断<rt>はんだん</rt></ruby>できなければ<ruby>上司<rt>じょうし</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>します。",
      "<ruby>尊敬語<rt>そんけいご</rt></ruby>：<ruby>目上<rt>めうえ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>や<ruby>相手<rt>あいて</rt></ruby>をうやまい、<ruby>相手<rt>あいて</rt></ruby>を<ruby>立<rt>た</rt></ruby>てる<ruby>言葉<rt>ことば</rt></ruby>。",
      "<ruby>謙譲語<rt>けんじょうご</rt></ruby>：<ruby>自分<rt>じぶん</rt></ruby>がへりくだって、<ruby>相手<rt>あいて</rt></ruby>を<ruby>立<rt>た</rt></ruby>てる<ruby>言葉<rt>ことば</rt></ruby>。",
      "<ruby>丁寧語<rt>ていねいご</rt></ruby>：「です」「ます」「ございます」や、「お<ruby>料理<rt>りょうり</rt></ruby>」「ご<ruby>宿泊<rt>しゅくはく</rt></ruby>」のように「お」「ご」をつけるていねいな<ruby>言葉<rt>ことば</rt></ruby>。"
     ]
    },
    {
     "h": "4. <ruby>具体<rt>ぐたい</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>接客<rt>せっきゃく</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>",
     "items": [
      "<ruby>心<rt>こころ</rt></ruby>のこもった<ruby>接客<rt>せっきゃく</rt></ruby>（おもてなし）で、「<ruby>泊<rt>と</rt></ruby>まって<ruby>良<rt>よ</rt></ruby>かった」と<ruby>満足<rt>まんぞく</rt></ruby>していただきます。",
      "<ruby>何<rt>なに</rt></ruby>か<ruby>探<rt>さが</rt></ruby>しているお<ruby>客様<rt>きゃくさま</rt></ruby>には「<ruby>何<rt>なに</rt></ruby>かお<ruby>探<rt>さが</rt></ruby>しでしょうか」と<ruby>声<rt>こえ</rt></ruby>をかけます。",
      "<ruby>案内<rt>あんない</rt></ruby>するときは、2〜3<ruby>歩<rt>ぽ</rt></ruby><ruby>左前方<rt>ひだりぜんぽう</rt></ruby>を、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>歩調<rt>ほちょう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて<ruby>歩<rt>ある</rt></ruby>きます。",
      "すれ<ruby>違<rt>ちが</rt></ruby>うときは、<ruby>一度<rt>いちど</rt></ruby><ruby>立<rt>た</rt></ruby>ち<ruby>止<rt>ど</rt></ruby>まって<ruby>会釈<rt>えしゃく</rt></ruby>します。",
      "<ruby>呼<rt>よ</rt></ruby>び<ruby>止<rt>と</rt></ruby>められたら「お<ruby>呼<rt>よ</rt></ruby>びでございますか」と<ruby>返事<rt>へんじ</rt></ruby>をします。",
      "<ruby>手荷物<rt>てにもつ</rt></ruby>はていねいに<ruby>扱<rt>あつか</rt></ruby>い、<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>まで<ruby>運<rt>はこ</rt></ruby>びます。",
      "<ruby>地図<rt>ちず</rt></ruby>で<ruby>道<rt>みち</rt></ruby><ruby>案内<rt>あんない</rt></ruby>するときは、<ruby>手<rt>て</rt></ruby>のひらを<ruby>上<rt>うえ</rt></ruby>に<ruby>向<rt>む</rt></ruby>け、4<ruby>本<rt>ほん</rt></ruby>の<ruby>指<rt>ゆび</rt></ruby>をそろえて<ruby>示<rt>しめ</rt></ruby>します。",
      "ルームキーは、<ruby>相手<rt>あいて</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>の<ruby>向<rt>む</rt></ruby>きで、<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡<rt>わた</rt></ruby>します。",
      "エレベーターでは、いつもお<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>します。",
      "バリアフリー<ruby>対応<rt>たいおう</rt></ruby>は、だれでも<ruby>快適<rt>かいてき</rt></ruby>に<ruby>滞在<rt>たいざい</rt></ruby>できるようにするためのものです。",
      "<ruby>車<rt>くるま</rt></ruby>いすのお<ruby>客様<rt>きゃくさま</rt></ruby>とは<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さを<ruby>合<rt>あ</rt></ruby>わせます。<ruby>広<rt>ひろ</rt></ruby>くて<ruby>施設<rt>しせつ</rt></ruby>に<ruby>近<rt>ちか</rt></ruby>い<ruby>駐車<rt>ちゅうしゃ</rt></ruby>スペースを<ruby>案内<rt>あんない</rt></ruby>します。",
      "<ruby>目<rt>め</rt></ruby>の<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>には、<ruby>正面<rt>しょうめん</rt></ruby>から<ruby>声<rt>こえ</rt></ruby>をかけます。",
      "<ruby>杖<rt>つえ</rt></ruby>をついたお<ruby>客様<rt>きゃくさま</rt></ruby>には、<ruby>希望<rt>きぼう</rt></ruby>があれば<ruby>出入<rt>でい</rt></ruby>り<ruby>口<rt>くち</rt></ruby>に<ruby>近<rt>ちか</rt></ruby>い<ruby>席<rt>せき</rt></ruby>に<ruby>案内<rt>あんない</rt></ruby>します。",
      "<ruby>耳<rt>みみ</rt></ruby>の<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>には、<ruby>手話<rt>しゅわ</rt></ruby>や<ruby>筆談<rt>ひつだん</rt></ruby>も<ruby>使<rt>つか</rt></ruby>います。",
      "ルームキーを<ruby>部屋<rt>へや</rt></ruby>に<ruby>忘<rt>わす</rt></ruby>れたお<ruby>客様<rt>きゃくさま</rt></ruby>は、<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>と<ruby>名前<rt>なまえ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>してから、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行<rt>い</rt></ruby>って<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けます。",
      "<ruby>部下<rt>ぶか</rt></ruby>には「いつもお<ruby>客様<rt>きゃくさま</rt></ruby>のニーズを<ruby>考<rt>かんが</rt></ruby>えた<ruby>対応<rt>たいおう</rt></ruby>」を<ruby>指導<rt>しどう</rt></ruby>します。",
      "<ruby>文化<rt>ぶんか</rt></ruby>や<ruby>宗教<rt>しゅうきょう</rt></ruby>の<ruby>違<rt>ちが</rt></ruby>いを<ruby>理解<rt>りかい</rt></ruby>し、<ruby>配慮<rt>はいりょ</rt></ruby>します。"
     ]
    },
    {
     "h": "5. <ruby>電話<rt>でんわ</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>",
     "items": [
      "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>取<rt>と</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に、メモと<ruby>筆記用具<rt>ひっきようぐ</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>します。",
      "<ruby>電話<rt>でんわ</rt></ruby>に<ruby>出<rt>で</rt></ruby>たら、まず<ruby>名乗<rt>なの</rt></ruby>ります。",
      "<ruby>取<rt>と</rt></ruby>り<ruby>次<rt>つ</rt></ruby>ぐときは、<ruby>相手<rt>あいて</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>（<ruby>会社<rt>かいしゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>）を<ruby>確認<rt>かくにん</rt></ruby>します。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置<rt>お</rt></ruby>いたのを<ruby>確認<rt>かくにん</rt></ruby>してから、<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置<rt>お</rt></ruby>きます。"
     ]
    },
    {
     "h": "6. クレーム（<ruby>苦情<rt>くじょう</rt></ruby>）<ruby>対応<rt>たいおう</rt></ruby>",
     "items": [
      "ポイント：①まず<ruby>不快<rt>ふかい</rt></ruby>にさせたことをお<ruby>詫<rt>わ</rt></ruby>びする ②<ruby>原因<rt>げんいん</rt></ruby>をていねいに<ruby>確認<rt>かくにん</rt></ruby>する ③<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する。",
      "<ruby>自分<rt>じぶん</rt></ruby>のミスでも、<ruby>一人<rt>ひとり</rt></ruby>で<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>解決<rt>かいけつ</rt></ruby>しようとせず、<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。",
      "<ruby>自分<rt>じぶん</rt></ruby>が<ruby>責任者<rt>せきにんしゃ</rt></ruby>なら、<ruby>問題<rt>もんだい</rt></ruby>を<ruby>調査<rt>ちょうさ</rt></ruby>して<ruby>適切<rt>てきせつ</rt></ruby>な<ruby>対応<rt>たいおう</rt></ruby>をします。",
      "<ruby>夜中<rt>よなか</rt></ruby>の<ruby>騒音<rt>そうおん</rt></ruby>のクレーム：まず<ruby>原因<rt>げんいん</rt></ruby>を<ruby>調査<rt>ちょうさ</rt></ruby>して<ruby>判断<rt>はんだん</rt></ruby>します。",
      "お<ruby>客様同士<rt>きゃくさまどうし</rt></ruby>のトラブル：<ruby>両方<rt>りょうほう</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>を<ruby>冷静<rt>れいせい</rt></ruby>に<ruby>聞<rt>き</rt></ruby>きます。",
      "<ruby>貴重品<rt>きちょうひん</rt></ruby>の<ruby>紛失<rt>ふんしつ</rt></ruby>：<ruby>事情<rt>じじょう</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いてできるだけ<ruby>探<rt>さが</rt></ruby>します。<ruby>盗難<rt>とうなん</rt></ruby>の<ruby>可能<rt>かのう</rt></ruby><ruby>性<rt>せい</rt></ruby>があれば<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>します。",
      "<ruby>大怪我<rt>おおけが</rt></ruby>のとき：すぐに<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>を<ruby>手配<rt>てはい</rt></ruby>します。",
      "<ruby>悪<rt>わる</rt></ruby>いフィードバック：<ruby>部内<rt>ぶない</rt></ruby>で<ruby>共有<rt>きょうゆう</rt></ruby>して<ruby>改善<rt>かいぜん</rt></ruby><ruby>策<rt>さく</rt></ruby>を<ruby>考<rt>かんが</rt></ruby>えます。",
      "<ruby>部下<rt>ぶか</rt></ruby>の<ruby>報告<rt>ほうこく</rt></ruby>で<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>するのは「<ruby>結果<rt>けっか</rt></ruby>」です。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>接客<rt>せっきゃく</rt></ruby>",
     "r": "せっきゃく",
     "tp": "接客",
     "en": "customer service"
    },
    {
     "jp": "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "r": "えしゃく",
     "tp": "会釈",
     "en": "light bow (about 15°)"
    },
    {
     "jp": "<ruby>敬礼<rt>けいれい</rt></ruby>",
     "r": "けいれい",
     "tp": "敬礼",
     "en": "standard bow (about 30°)"
    },
    {
     "jp": "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "r": "さいけいれい",
     "tp": "最敬礼",
     "en": "deepest bow (about 45°)"
    },
    {
     "jp": "<ruby>尊敬語<rt>そんけいご</rt></ruby>",
     "r": "そんけいご",
     "tp": "尊敬語",
     "en": "honorific language"
    },
    {
     "jp": "<ruby>謙譲語<rt>けんじょうご</rt></ruby>",
     "r": "けんじょうご",
     "tp": "謙譲語",
     "en": "humble language"
    },
    {
     "jp": "<ruby>丁寧語<rt>ていねいご</rt></ruby>",
     "r": "ていねいご",
     "tp": "丁寧語",
     "en": "polite language"
    },
    {
     "jp": "<ruby>背筋<rt>せすじ</rt></ruby>",
     "r": "せすじ",
     "tp": "背筋",
     "en": "the back / spine"
    },
    {
     "jp": "<ruby>歩調<rt>ほちょう</rt></ruby>",
     "r": "ほちょう",
     "tp": "歩調",
     "en": "walking pace"
    },
    {
     "jp": "<ruby>優先<rt>ゆうせん</rt></ruby>",
     "r": "ゆうせん",
     "tp": "優先",
     "en": "priority"
    },
    {
     "jp": "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "r": "ひつだん",
     "tp": "筆談",
     "en": "written conversation"
    },
    {
     "jp": "<ruby>手話<rt>しゅわ</rt></ruby>",
     "r": "しゅわ",
     "tp": "手話",
     "en": "sign language"
    },
    {
     "jp": "<ruby>苦情<rt>くじょう</rt></ruby>",
     "r": "くじょう",
     "tp": "苦情",
     "en": "complaint"
    },
    {
     "jp": "<ruby>責任者<rt>せきにんしゃ</rt></ruby>",
     "r": "せきにんしゃ",
     "tp": "責任者",
     "en": "person in charge"
    },
    {
     "jp": "<ruby>騒音<rt>そうおん</rt></ruby>",
     "r": "そうおん",
     "tp": "騒音",
     "en": "noise"
    },
    {
     "jp": "<ruby>貴重品<rt>きちょうひん</rt></ruby>",
     "r": "きちょうひん",
     "tp": "貴重品",
     "en": "valuables"
    },
    {
     "jp": "<ruby>受話器<rt>じゅわき</rt></ruby>",
     "r": "じゅわき",
     "tp": "受話器",
     "en": "telephone receiver"
    }
   ],
   "quiz": [
    {
     "q": "あいさつのポイントとして<ruby>正<rt>ただ</rt></ruby>しくないものはどれですか。",
     "o": [
      "<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て",
      "<ruby>小<rt>ちい</rt></ruby>さな<ruby>声<rt>こえ</rt></ruby>で<ruby>下<rt>した</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>言<rt>い</rt></ruby>う",
      "<ruby>明<rt>あか</rt></ruby>るく<ruby>元気<rt>げんき</rt></ruby>に<ruby>笑顔<rt>えがお</rt></ruby>で",
      "<ruby>気持<rt>きも</rt></ruby>ちを<ruby>込<rt>こ</rt></ruby>めて"
     ],
     "a": 1,
     "e": "あいさつは<ruby>相手<rt>あいて</rt></ruby>に<ruby>届<rt>とど</rt></ruby>く<ruby>声<rt>こえ</rt></ruby>で、<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>てします。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>要望<rt>ようぼう</rt></ruby>に<ruby>応<rt>こた</rt></ruby>えられるときに<ruby>使<rt>つか</rt></ruby>う<ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "o": [
      "<ruby>失礼<rt>しつれい</rt></ruby>します",
      "<ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ございません",
      "はい、かしこまりました",
      "お<ruby>疲<rt>つか</rt></ruby>れさまでした"
     ],
     "a": 2,
     "e": "<ruby>要望<rt>ようぼう</rt></ruby>に<ruby>応<rt>こた</rt></ruby>えられるときは「はい、かしこまりました」です。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>何<rt>なに</rt></ruby>かお<ruby>願<rt>ねが</rt></ruby>いするときに<ruby>使<rt>つか</rt></ruby>う<ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "o": [
      "お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>します",
      "<ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが",
      "いらっしゃいませ",
      "<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ります"
     ],
     "a": 1,
     "e": "お<ruby>願<rt>ねが</rt></ruby>いするときは「<ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが、…」を<ruby>使<rt>つか</rt></ruby>います。"
    },
    {
     "q": "「<ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ございません」とお<ruby>詫<rt>わ</rt></ruby>びした<ruby>後<rt>あと</rt></ruby>、<ruby>大切<rt>たいせつ</rt></ruby>なことはどれですか。",
     "o": [
      "<ruby>次<rt>つぎ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<ruby>考<rt>かんが</rt></ruby>える",
      "<ruby>何<rt>なに</rt></ruby>もしない",
      "すぐにチームの<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>と<ruby>言<rt>い</rt></ruby>い<ruby>合<rt>あ</rt></ruby>う"
     ],
     "a": 2,
     "e": "お<ruby>詫<rt>わ</rt></ruby>びの<ruby>後<rt>あと</rt></ruby>、すぐに<ruby>責任者<rt>せきにんしゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。"
    },
    {
     "q": "<ruby>退勤<rt>たいきん</rt></ruby>するときのあいさつはどれですか。",
     "o": [
      "いらっしゃいませ",
      "おはようございます",
      "お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>します",
      "お<ruby>待<rt>ま</rt></ruby>たせいたしました"
     ],
     "a": 2,
     "e": "<ruby>退勤<rt>たいきん</rt></ruby><ruby>時<rt>とき</rt></ruby>は「お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>します」と<ruby>言<rt>い</rt></ruby>います。"
    },
    {
     "q": "<ruby>従業員同士<rt>じゅうぎょういんどうし</rt></ruby>で<ruby>名前<rt>なまえ</rt></ruby>を<ruby>呼<rt>よ</rt></ruby>ぶとき、<ruby>正<rt>ただ</rt></ruby>しいのはどれですか。",
     "o": [
      "あだ<ruby>名<rt>な</rt></ruby>で<ruby>呼<rt>よ</rt></ruby>ぶ",
      "「<ruby>様<rt>さま</rt></ruby>」をつける",
      "<ruby>下<rt>した</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>だけで<ruby>呼<rt>よ</rt></ruby>ぶ",
      "<ruby>名字<rt>みょうじ</rt></ruby>に「さん」をつける"
     ],
     "a": 3,
     "e": "<ruby>名字<rt>みょうじ</rt></ruby>に「さん」をつけて<ruby>呼<rt>よ</rt></ruby>びます。"
    },
    {
     "q": "<ruby>基本<rt>きほん</rt></ruby><ruby>姿勢<rt>しせい</rt></ruby>で、<ruby>手<rt>て</rt></ruby>はどう<ruby>重<rt>かさ</rt></ruby>ねますか。",
     "o": [
      "お<ruby>腹<rt>なか</rt></ruby>より<ruby>少<rt>すこ</rt></ruby>し<ruby>下<rt>した</rt></ruby>で、<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>にして<ruby>軽<rt>かる</rt></ruby>く<ruby>重<rt>かさ</rt></ruby>ねる",
      "<ruby>頭<rt>あたま</rt></ruby>の<ruby>後<rt>あと</rt></ruby>ろで<ruby>組<rt>く</rt></ruby>む",
      "<ruby>胸<rt>むね</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>腕<rt>うで</rt></ruby>を<ruby>組<rt>く</rt></ruby>む",
      "ポケットに<ruby>入<rt>い</rt></ruby>れる"
     ],
     "a": 0,
     "e": "<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>にして、お<ruby>腹<rt>なか</rt></ruby>よりやや<ruby>下<rt>した</rt></ruby>で<ruby>軽<rt>かる</rt></ruby>く<ruby>重<rt>かさ</rt></ruby>ねます。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>とすれ<ruby>違<rt>ちが</rt></ruby>うときのおじぎはどれですか。",
     "o": [
      "<ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）",
      "<ruby>敬礼<rt>けいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°）",
      "<ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°）",
      "おじぎはしない"
     ],
     "a": 0,
     "e": "すれ<ruby>違<rt>ちが</rt></ruby>うときは<ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）です。"
    },
    {
     "q": "いちばんよく<ruby>使<rt>つか</rt></ruby>うおじぎはどれですか。",
     "o": [
      "<ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）",
      "<ruby>敬礼<rt>けいれい</rt></ruby>・<ruby>普通礼<rt>ふつうれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°）",
      "<ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°）",
      "<ruby>土下座<rt>どげざ</rt></ruby>"
     ],
     "a": 1,
     "e": "お<ruby>迎<rt>むか</rt></ruby>えなど<ruby>様々<rt>さまざま</rt></ruby>な<ruby>場面<rt>ばめん</rt></ruby>でいちばん<ruby>使<rt>つか</rt></ruby>うのは<ruby>敬礼<rt>けいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°）です。"
    },
    {
     "q": "お<ruby>見送<rt>みおく</rt></ruby>りやお<ruby>詫<rt>わ</rt></ruby>びのときのおじぎはどれですか。",
     "o": [
      "<ruby>手<rt>て</rt></ruby>をふる",
      "<ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°）",
      "<ruby>敬礼<rt>けいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>30°）",
      "<ruby>会釈<rt>えしゃく</rt></ruby>（<ruby>約<rt>やく</rt></ruby>15°）"
     ],
     "a": 1,
     "e": "お<ruby>見送<rt>みおく</rt></ruby>りやお<ruby>詫<rt>わ</rt></ruby>びには<ruby>最敬礼<rt>さいけいれい</rt></ruby>（<ruby>約<rt>やく</rt></ruby>45°）を<ruby>使<rt>つか</rt></ruby>います。"
    },
    {
     "q": "<ruby>自分<rt>じぶん</rt></ruby>がへりくだって<ruby>相手<rt>あいて</rt></ruby>を<ruby>立<rt>た</rt></ruby>てる<ruby>敬語<rt>けいご</rt></ruby>はどれですか。",
     "o": [
      "<ruby>謙譲語<rt>けんじょうご</rt></ruby>",
      "<ruby>外来語<rt>がいらいご</rt></ruby>",
      "<ruby>尊敬語<rt>そんけいご</rt></ruby>",
      "<ruby>丁寧語<rt>ていねいご</rt></ruby>"
     ],
     "a": 0,
     "e": "へりくだって<ruby>敬意<rt>けいい</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>すのは<ruby>謙譲語<rt>けんじょうご</rt></ruby>です。"
    },
    {
     "q": "「ご<ruby>宿泊<rt>しゅくはく</rt></ruby>」のように「お」「ご」をつける<ruby>言葉<rt>ことば</rt></ruby>は、どの<ruby>敬語<rt>けいご</rt></ruby>ですか。",
     "o": [
      "<ruby>謙譲語<rt>けんじょうご</rt></ruby>",
      "<ruby>方言<rt>ほうげん</rt></ruby>",
      "<ruby>丁寧語<rt>ていねいご</rt></ruby>",
      "<ruby>尊敬語<rt>そんけいご</rt></ruby>"
     ],
     "a": 2,
     "e": "「です・ます・ございます」や「お・ご」は<ruby>丁寧語<rt>ていねいご</rt></ruby>です。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>するとき、どこを<ruby>歩<rt>ある</rt></ruby>きますか。",
     "o": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>右横<rt>みぎよこ</rt></ruby>",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>のすぐ<ruby>後<rt>うし</rt></ruby>ろ",
      "5<ruby>歩<rt>ほ</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>前<rt>まえ</rt></ruby>",
      "2〜3<ruby>歩<rt>ぽ</rt></ruby><ruby>左前方<rt>ひだりぜんぽう</rt></ruby>"
     ],
     "a": 3,
     "e": "2〜3<ruby>歩<rt>ぽ</rt></ruby><ruby>左前方<rt>ひだりぜんぽう</rt></ruby>を、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>歩調<rt>ほちょう</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせて<ruby>歩<rt>ある</rt></ruby>きます。"
    },
    {
     "q": "ルームキーをお<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>渡<rt>わた</rt></ruby>すとき、<ruby>正<rt>ただ</rt></ruby>しいのはどれですか。",
     "o": [
      "<ruby>相手<rt>あいて</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>の<ruby>向<rt>む</rt></ruby>きで、<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡<rt>わた</rt></ruby>す",
      "<ruby>自分<rt>じぶん</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>で<ruby>渡<rt>わた</rt></ruby>す",
      "テーブルに<ruby>置<rt>お</rt></ruby>くだけ",
      "<ruby>片手<rt>かたて</rt></ruby>で<ruby>投<rt>な</rt></ruby>げる"
     ],
     "a": 0,
     "e": "<ruby>相手<rt>あいて</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>の<ruby>方向<rt>ほうこう</rt></ruby>に<ruby>向<rt>む</rt></ruby>けて<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡<rt>わた</rt></ruby>します。"
    },
    {
     "q": "<ruby>車<rt>くるま</rt></ruby>いすのお<ruby>客様<rt>きゃくさま</rt></ruby>と<ruby>話<rt>はな</rt></ruby>すとき、<ruby>正<rt>ただ</rt></ruby>しいのはどれですか。",
     "o": [
      "<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さを<ruby>合<rt>あ</rt></ruby>わせる",
      "<ruby>大<rt>おお</rt></ruby>きな<ruby>声<rt>こえ</rt></ruby>で<ruby>話<rt>はな</rt></ruby>す",
      "<ruby>上<rt>うえ</rt></ruby>から<ruby>見下<rt>みお</rt></ruby>ろして<ruby>話<rt>はな</rt></ruby>す",
      "<ruby>付<rt>つ</rt></ruby>きそいの<ruby>人<rt>ひと</rt></ruby>とだけ<ruby>話<rt>はな</rt></ruby>す"
     ],
     "a": 0,
     "e": "お<ruby>客様<rt>きゃくさま</rt></ruby>と<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さを<ruby>合<rt>あ</rt></ruby>わせて<ruby>対応<rt>たいおう</rt></ruby>します。"
    },
    {
     "q": "<ruby>耳<rt>みみ</rt></ruby>の<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>がフロントに<ruby>来<rt>き</rt></ruby>たとき、どうしますか。",
     "o": [
      "<ruby>大声<rt>おおごえ</rt></ruby>で<ruby>話<rt>はな</rt></ruby>す",
      "<ruby>対応<rt>たいおう</rt></ruby>しない",
      "<ruby>手話<rt>しゅわ</rt></ruby>や<ruby>筆談<rt>ひつだん</rt></ruby>も<ruby>使<rt>つか</rt></ruby>って<ruby>対応<rt>たいおう</rt></ruby>する",
      "メールだけで<ruby>対応<rt>たいおう</rt></ruby>する"
     ],
     "a": 2,
     "e": "<ruby>手話<rt>しゅわ</rt></ruby>や<ruby>筆談<rt>ひつだん</rt></ruby>も<ruby>使用<rt>しよう</rt></ruby>して<ruby>対応<rt>たいおう</rt></ruby>します。"
    },
    {
     "q": "<ruby>電話<rt>でんわ</rt></ruby>に<ruby>出<rt>で</rt></ruby>たら、まず<ruby>何<rt>なに</rt></ruby>をしますか。",
     "o": [
      "<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>く",
      "<ruby>保留<rt>ほりゅう</rt></ruby>にする",
      "<ruby>相手<rt>あいて</rt></ruby>の<ruby>用件<rt>ようけん</rt></ruby>を<ruby>聞<rt>き</rt></ruby>く",
      "<ruby>名乗<rt>なの</rt></ruby>る"
     ],
     "a": 3,
     "e": "<ruby>電話<rt>でんわ</rt></ruby>に<ruby>出<rt>で</rt></ruby>たら、まず<ruby>名乗<rt>なの</rt></ruby>ります。"
    },
    {
     "q": "クレーム<ruby>対応<rt>たいおう</rt></ruby>で、<ruby>最初<rt>さいしょ</rt></ruby>にすることはどれですか。",
     "o": [
      "<ruby>責任者<rt>せきにんしゃ</rt></ruby>をかくす",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>間違<rt>まちが</rt></ruby>いを<ruby>指摘<rt>してき</rt></ruby>する",
      "<ruby>言<rt>い</rt></ruby>い<ruby>訳<rt>わけ</rt></ruby>をする",
      "<ruby>不快<rt>ふかい</rt></ruby>にさせたことをお<ruby>詫<rt>わ</rt></ruby>びする"
     ],
     "a": 3,
     "e": "まず<ruby>不快<rt>ふかい</rt></ruby>にさせたことをお<ruby>詫<rt>わ</rt></ruby>びします。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>大怪我<rt>おおけが</rt></ruby>をしたときの<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>家族<rt>かぞく</rt></ruby>に<ruby>任<rt>まか</rt></ruby>せる",
      "すぐに<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>を<ruby>手配<rt>てはい</rt></ruby>する",
      "<ruby>明日<rt>あした</rt></ruby>まで<ruby>様子<rt>ようす</rt></ruby>を<ruby>見<rt>み</rt></ruby>る",
      "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>治療<rt>ちりょう</rt></ruby>する"
     ],
     "a": 1,
     "e": "<ruby>大怪我<rt>おおけが</rt></ruby>のときは、すぐに<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>を<ruby>手配<rt>てはい</rt></ruby>します。"
    },
    {
     "q": "<ruby>部下<rt>ぶか</rt></ruby>から<ruby>業務<rt>ぎょうむ</rt></ruby><ruby>報告<rt>ほうこく</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるとき、<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>すべき<ruby>項目<rt>こうもく</rt></ruby>はどれですか。",
     "o": [
      "<ruby>言<rt>い</rt></ruby>い<ruby>訳<rt>わけ</rt></ruby>",
      "<ruby>経過<rt>けいか</rt></ruby>の<ruby>細<rt>こま</rt></ruby>かい<ruby>説明<rt>せつめい</rt></ruby>",
      "<ruby>感想<rt>かんそう</rt></ruby>",
      "<ruby>結果<rt>けっか</rt></ruby>"
     ],
     "a": 3,
     "e": "<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>するのは「<ruby>結果<rt>けっか</rt></ruby>」です。"
    }
   ]
  },
  {
   "id": "ch4",
   "num": "04",
   "title": "レストランサービス",
   "titlePlain": "レストランサービス",
   "en": "Restaurant Service",
   "intro": "「おもてなし」は<ruby>英語<rt>えいご</rt></ruby>のホスピタリティと<ruby>同<rt>おな</rt></ruby>じ<ruby>意味<rt>いみ</rt></ruby>です。レストランでは、<ruby>基本<rt>きほん</rt></ruby><ruby>動作<rt>どうさ</rt></ruby>・<ruby>身<rt>み</rt></ruby>だしなみ・<ruby>料理<rt>りょうり</rt></ruby>の<ruby>出<rt>だ</rt></ruby>し<ruby>方<rt>かた</rt></ruby>・<ruby>食<rt>しょく</rt></ruby><ruby>文化<rt>ぶんか</rt></ruby>・アレルギー・<ruby>衛生<rt>えいせい</rt></ruby>・<ruby>店舗<rt>てんぽ</rt></ruby><ruby>運営<rt>うんえい</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びます。",
   "points": [
    "<ruby>笑顔<rt>えがお</rt></ruby>は「<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうはし</rt></ruby>をあげる」「<ruby>目<rt>め</rt></ruby>じりをさげる」。お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>見<rt>み</rt></ruby>かけたら<ruby>自分<rt>じぶん</rt></ruby>から<ruby>積極<rt>せっきょく</rt></ruby><ruby>的<rt>てき</rt></ruby>にあいさつ。",
    "<ruby>身<rt>み</rt></ruby>だしなみ：<ruby>髪<rt>かみ</rt></ruby>はまとめる、つめは<ruby>短<rt>みじか</rt></ruby>く、ネイルアート・<ruby>強<rt>つよ</rt></ruby>い<ruby>香水<rt>こうすい</rt></ruby>・<ruby>装飾品<rt>そうしょくひん</rt></ruby>は<ruby>避<rt>さ</rt></ruby>ける。",
    "<ruby>洋食<rt>ようしょく</rt></ruby>：<ruby>料理<rt>りょうり</rt></ruby>は<ruby>左側<rt>ひだりがわ</rt></ruby>から、<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>は<ruby>右側<rt>みぎがわ</rt></ruby>から<ruby>提供<rt>ていきょう</rt></ruby>。グラスは<ruby>半分<rt>はんぶん</rt></ruby>より<ruby>下<rt>した</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ。",
    "<ruby>和食<rt>わしょく</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>「<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>」：<ruby>左<rt>ひだり</rt></ruby>にご<ruby>飯<rt>はん</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>汁<rt>しる</rt></ruby>、<ruby>左奥<rt>ひだりおく</rt></ruby>に<ruby>副菜<rt>ふくさい</rt></ruby>、<ruby>右奥<rt>みぎおく</rt></ruby>に<ruby>主菜<rt>しゅさい</rt></ruby>。",
    "<ruby>洋食<rt>ようしょく</rt></ruby>コース：オードブル→スープ→<ruby>魚料理<rt>さかなりょうり</rt></ruby>→<ruby>肉<rt>にく</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>→デザート→コーヒー。カトラリーは<ruby>外側<rt>そとがわ</rt></ruby>から<ruby>使<rt>つか</rt></ruby>う。",
    "<ruby>特定原材料<rt>とくていげんざいりょう</rt></ruby>8<ruby>品目<rt>ひんもく</rt></ruby>：<ruby>卵<rt>たまご</rt></ruby>・<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>・<ruby>小麦<rt>こむぎ</rt></ruby>・そば・<ruby>落花生<rt>らっかせい</rt></ruby>・えび・かに・くるみ。",
    "ノロウイルスは11〜2<ruby>月<rt>がつ</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>に<ruby>多<rt>おお</rt></ruby>い。<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>の<ruby>目標<rt>もくひょう</rt></ruby>は<ruby>約<rt>やく</rt></ruby>30％、FL<ruby>率<rt>りつ</rt></ruby>は60％<ruby>以下<rt>いか</rt></ruby>。"
   ],
   "sections": [
    {
     "h": "レストランの<ruby>責任者<rt>せきにんしゃ</rt></ruby>の<ruby>役割<rt>やくわり</rt></ruby>",
     "items": [
      "<ruby>料理<rt>りょうり</rt></ruby>、サービス、<ruby>衛生管理<rt>えいせいかんり</rt></ruby>、お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>、クレーム<ruby>対応<rt>たいおう</rt></ruby>の<ruby>全体<rt>ぜんたい</rt></ruby>の<ruby>責任者<rt>せきにんしゃ</rt></ruby>です。",
      "<ruby>従業員<rt>じゅうぎょういん</rt></ruby><ruby>教育<rt>きょういく</rt></ruby>や<ruby>顧客<rt>こきゃく</rt></ruby><ruby>管理<rt>かんり</rt></ruby>など、<ruby>部下<rt>ぶか</rt></ruby>の<ruby>指導<rt>しどう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>・<ruby>店舗<rt>てんぽ</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby><ruby>者<rt>しゃ</rt></ruby>としての<ruby>役割<rt>やくわり</rt></ruby>もあります。"
     ]
    },
    {
     "h": "1. サービスの<ruby>基本<rt>きほん</rt></ruby><ruby>動作<rt>どうさ</rt></ruby>",
     "items": [
      "あいさつは、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>第<rt>だい</rt></ruby><ruby>一<rt>いち</rt></ruby><ruby>印象<rt>いんしょう</rt></ruby>を<ruby>決<rt>き</rt></ruby>める<ruby>最初<rt>さいしょ</rt></ruby>のコミュニケーションです。",
      "<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、<ruby>元気<rt>げんき</rt></ruby>ではっきりした<ruby>声<rt>こえ</rt></ruby>であいさつします。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>見<rt>み</rt></ruby>かけたら、<ruby>自分<rt>じぶん</rt></ruby>から<ruby>積極<rt>せっきょく</rt></ruby><ruby>的<rt>てき</rt></ruby>にあいさつします。",
      "<ruby>笑顔<rt>えがお</rt></ruby>は「<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうはし</rt></ruby>をあげる」「<ruby>目<rt>め</rt></ruby>じりをさげる」ことを<ruby>意識<rt>いしき</rt></ruby>します。",
      "いつもお<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>気<rt>き</rt></ruby>を<ruby>配<rt>くば</rt></ruby>り、<ruby>小<rt>ちい</rt></ruby>さな<ruby>変化<rt>へんか</rt></ruby>からリクエストに<ruby>気<rt>き</rt></ruby>づきます。",
      "<ruby>例<rt>れい</rt></ruby>：<ruby>食<rt>た</rt></ruby>べ<ruby>終<rt>お</rt></ruby>わったお<ruby>皿<rt>さら</rt></ruby>を<ruby>下<rt>さ</rt></ruby>げる、<ruby>水<rt>みず</rt></ruby>やワインをつぎ<ruby>足<rt>た</rt></ruby>す、<ruby>追加<rt>ついか</rt></ruby><ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>聞<rt>き</rt></ruby>く、<ruby>落<rt>お</rt></ruby>としたフォークやナイフはすぐに<ruby>新<rt>あたら</rt></ruby>しいものを<ruby>用意<rt>ようい</rt></ruby>する。"
     ]
    },
    {
     "h": "2. <ruby>服装<rt>ふくそう</rt></ruby>・<ruby>身<rt>み</rt></ruby>だしなみ",
     "items": [
      "<ruby>髪<rt>かみ</rt></ruby>は<ruby>整<rt>ととの</rt></ruby>えて、<ruby>顔<rt>かお</rt></ruby>にかからないようにまとめます。<ruby>長<rt>なが</rt></ruby>い<ruby>髪<rt>かみ</rt></ruby>はヘアネットやヘアバンドを<ruby>使<rt>つか</rt></ruby>います。",
      "ひげは<ruby>毎日<rt>まいにち</rt></ruby>そり、メイクは<ruby>軽<rt>かる</rt></ruby>く<ruby>自然<rt>しぜん</rt></ruby>にします。",
      "つめは<ruby>短<rt>みじか</rt></ruby>く、<ruby>汚<rt>よご</rt></ruby>れに<ruby>注意<rt>ちゅうい</rt></ruby>します。ネイルアートや<ruby>派手<rt>はで</rt></ruby>なマニキュアは<ruby>避<rt>さ</rt></ruby>けます。",
      "<ruby>制服<rt>せいふく</rt></ruby>は<ruby>清潔<rt>せいけつ</rt></ruby>で、しわや<ruby>汚<rt>よご</rt></ruby>れがなく、ボタンは<ruby>全部<rt>ぜんぶ</rt></ruby>とめます。くつも<ruby>清潔<rt>せいけつ</rt></ruby>にします。",
      "<ruby>装飾品<rt>そうしょくひん</rt></ruby>は<ruby>原則<rt>げんそく</rt></ruby>つけません。<ruby>時計<rt>とけい</rt></ruby>も<ruby>高<rt>たか</rt></ruby>いものや<ruby>派手<rt>はで</rt></ruby>なものは<ruby>避<rt>さ</rt></ruby>けます。",
      "<ruby>香<rt>かお</rt></ruby>りが<ruby>強<rt>つよ</rt></ruby>い<ruby>香水<rt>こうすい</rt></ruby>はつけません。"
     ]
    },
    {
     "h": "3. お<ruby>客様<rt>きゃくさま</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>",
     "items": [
      "お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>理解<rt>りかい</rt></ruby>し、<ruby>意思<rt>いし</rt></ruby>やリクエストを<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>寄<rt>よ</rt></ruby>りそって<ruby>柔軟<rt>じゅうなん</rt></ruby>に<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>尊重<rt>そんちょう</rt></ruby>します。",
      "<ruby>配慮<rt>はいりょ</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>：<ruby>車<rt>くるま</rt></ruby>いす、<ruby>妊娠<rt>にんしん</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>、<ruby>高齢<rt>こうれい</rt></ruby>、<ruby>障害<rt>しょうがい</rt></ruby>がある、<ruby>宗教<rt>しゅうきょう</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>事情<rt>じじょう</rt></ruby>など。どんなサポートが<ruby>必要<rt>ひつよう</rt></ruby>か<ruby>確認<rt>かくにん</rt></ruby>してから<ruby>行動<rt>こうどう</rt></ruby>します。",
      "<ruby>予約<rt>よやく</rt></ruby><ruby>客<rt>きゃく</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>事前<rt>じぜん</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>して、テーブルアサイン（<ruby>席<rt>せき</rt></ruby>の<ruby>割<rt>わ</rt></ruby>り<ruby>当<rt>あ</rt></ruby>て）をします。",
      "<ruby>足<rt>あし</rt></ruby>が<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>には、<ruby>出入<rt>でい</rt></ruby>り<ruby>口<rt>くち</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くや<ruby>広<rt>ひろ</rt></ruby>いスペースを<ruby>案内<rt>あんない</rt></ruby>します。<ruby>椅子<rt>いす</rt></ruby>は<ruby>音<rt>おと</rt></ruby>を<ruby>立<rt>た</rt></ruby>てずにゆっくり<ruby>引<rt>ひ</rt></ruby>きます。",
      "クレーム：まずていねいにお<ruby>詫<rt>わ</rt></ruby>びし、すぐに<ruby>適切<rt>てきせつ</rt></ruby>な<ruby>処置<rt>しょち</rt></ruby>をします。<ruby>小<rt>ちい</rt></ruby>さな<ruby>問題<rt>もんだい</rt></ruby>でも<ruby>自分<rt>じぶん</rt></ruby>で<ruby>判断<rt>はんだん</rt></ruby>せず、<ruby>必<rt>かなら</rt></ruby>ず<ruby>上司<rt>じょうし</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>をしっかり<ruby>聞<rt>き</rt></ruby>きます。"
     ]
    },
    {
     "h": "4. <ruby>食事<rt>しょくじ</rt></ruby>・ドリンクの<ruby>提供<rt>ていきょう</rt></ruby>",
     "items": [
      "お<ruby>皿<rt>さら</rt></ruby>は、<ruby>親指<rt>おやゆび</rt></ruby>が<ruby>料理<rt>りょうり</rt></ruby>につかないように、<ruby>指紋<rt>しもん</rt></ruby>がつかないように<ruby>持<rt>も</rt></ruby>ちます。",
      "<ruby>料理<rt>りょうり</rt></ruby>は、お<ruby>客様<rt>きゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>正面<rt>しょうめん</rt></ruby>になる<ruby>向<rt>む</rt></ruby>きで<ruby>出<rt>だ</rt></ruby>します。",
      "<ruby>洋食<rt>ようしょく</rt></ruby>では、<ruby>料理<rt>りょうり</rt></ruby>は<ruby>左側<rt>ひだりがわ</rt></ruby>から、<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>は<ruby>右側<rt>みぎがわ</rt></ruby>から<ruby>提供<rt>ていきょう</rt></ruby>します。",
      "グラスは<ruby>半分<rt>はんぶん</rt></ruby>より<ruby>下<rt>した</rt></ruby>を<ruby>持<rt>も</rt></ruby>ちます。<ruby>置<rt>お</rt></ruby>くときは<ruby>音<rt>おと</rt></ruby>を<ruby>立<rt>た</rt></ruby>てません。",
      "<ruby>料理<rt>りょうり</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わせたドリンクを<ruby>提案<rt>ていあん</rt></ruby>すると、<ruby>満足<rt>まんぞく</rt></ruby><ruby>度<rt>ど</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がり、より<ruby>高<rt>たか</rt></ruby>いドリンクの<ruby>注文<rt>ちゅうもん</rt></ruby>も<ruby>期待<rt>きたい</rt></ruby>できます。",
      "<ruby>日本酒<rt>にほんしゅ</rt></ruby>：おもに<ruby>和食<rt>わしょく</rt></ruby>に<ruby>合<rt>あ</rt></ruby>います。<ruby>米<rt>こめ</rt></ruby>（<ruby>酒米<rt>さかまい</rt></ruby>）・<ruby>麹<rt>こうじ</rt></ruby>・<ruby>水<rt>みず</rt></ruby>が<ruby>原料<rt>げんりょう</rt></ruby>。<ruby>冷酒<rt>れいしゅ</rt></ruby>・<ruby>常温<rt>じょうおん</rt></ruby>・<ruby>燗酒<rt>かんざけ</rt></ruby>の<ruby>飲<rt>の</rt></ruby>み<ruby>方<rt>かた</rt></ruby>があります。",
      "ワイン：おもに<ruby>洋食<rt>ようしょく</rt></ruby>に<ruby>合<rt>あ</rt></ruby>います。<ruby>赤<rt>あか</rt></ruby>（メルロー、カベルネ・ソーヴィニヨン、ピノ・ノワール、シラー）、<ruby>白<rt>しろ</rt></ruby>（シャルドネ、リースリング、ソーヴィニヨン・ブラン）。<ruby>産地<rt>さんち</rt></ruby>（ボルドー、ブルゴーニュ、カリフォルニアなど）の<ruby>特徴<rt>とくちょう</rt></ruby>も<ruby>提案<rt>ていあん</rt></ruby>します。"
     ]
    },
    {
     "h": "5. <ruby>食<rt>しょく</rt></ruby>のルールとマナー：<ruby>和食<rt>わしょく</rt></ruby>",
     "items": [
      "<ruby>季節<rt>きせつ</rt></ruby>ごとの<ruby>新鮮<rt>しんせん</rt></ruby>でおいしい<ruby>食材<rt>しょくざい</rt></ruby>＝「<ruby>旬<rt>しゅん</rt></ruby>の<ruby>食材<rt>しょくざい</rt></ruby>」を<ruby>使<rt>つか</rt></ruby>います。",
      "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>：ご<ruby>飯<rt>はん</rt></ruby>・<ruby>汁<rt>しる</rt></ruby>・3つのおかずの<ruby>献立<rt>こんだて</rt></ruby>。<ruby>左<rt>ひだり</rt></ruby>にご<ruby>飯<rt>はん</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>汁<rt>しる</rt></ruby>、<ruby>左奥<rt>ひだりおく</rt></ruby>に<ruby>副菜<rt>ふくさい</rt></ruby>、<ruby>右奥<rt>みぎおく</rt></ruby>に<ruby>主菜<rt>しゅさい</rt></ruby>を<ruby>置<rt>お</rt></ruby>きます。",
      "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>：その<ruby>地域<rt>ちいき</rt></ruby>でとれた<ruby>農作<rt>のうさく</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>や<ruby>水産<rt>すいさん</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>を<ruby>使<rt>つか</rt></ruby>うこと。<ruby>四季<rt>しき</rt></ruby>が<ruby>感<rt>かん</rt></ruby>じられる<ruby>旬<rt>しゅん</rt></ruby>の<ruby>食材<rt>しょくざい</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>にします。",
      "<ruby>懐石料理<rt>かいせきりょうり</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>の<ruby>順番<rt>じゅんばん</rt></ruby>：①<ruby>前菜<rt>ぜんさい</rt></ruby> ②<ruby>椀盛<rt>わんもり</rt></ruby> ③お<ruby>造<rt>つく</rt></ruby>り ④<ruby>焼<rt>や</rt></ruby>き<ruby>物<rt>もの</rt></ruby> ⑤<ruby>煮物<rt>にもの</rt></ruby> ⑥<ruby>揚物<rt>あげもの</rt></ruby> ⑦<ruby>酢<rt>す</rt></ruby>の<ruby>物<rt>もの</rt></ruby> ⑧ごはん・<ruby>香<rt>こう</rt></ruby>の<ruby>物<rt>もの</rt></ruby> ⑨<ruby>水菓子<rt>みずがし</rt></ruby>。"
     ]
    },
    {
     "h": "<ruby>洋食<rt>ようしょく</rt></ruby>",
     "items": [
      "コースの<ruby>順番<rt>じゅんばん</rt></ruby>：①オードブル ②スープ ③<ruby>魚料理<rt>さかなりょうり</rt></ruby> ④<ruby>肉<rt>にく</rt></ruby><ruby>料理<rt>りょうり</rt></ruby> ⑤デザート ⑥コーヒー。",
      "カトラリー：<ruby>左<rt>ひだり</rt></ruby>にフォーク、<ruby>右<rt>みぎ</rt></ruby>にナイフとスプーン、<ruby>上<rt>うえ</rt></ruby>にデザート<ruby>用<rt>よう</rt></ruby>、<ruby>左上<rt>ひだりうえ</rt></ruby>にパン<ruby>皿<rt>さら</rt></ruby>。",
      "ナイフは<ruby>右手<rt>みぎて</rt></ruby>、フォークは<ruby>左手<rt>ひだりて</rt></ruby>。カトラリーは<ruby>外側<rt>そとがわ</rt></ruby>から<ruby>順番<rt>じゅんばん</rt></ruby>に<ruby>使<rt>つか</rt></ruby>います。",
      "<ruby>食事<rt>しょくじ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>はナイフとフォークを「ハの<ruby>字<rt>じ</rt></ruby>」に<ruby>置<rt>お</rt></ruby>きます。<ruby>終<rt>お</rt></ruby>わったら、そろえて<ruby>右下<rt>みぎした</rt></ruby>に<ruby>置<rt>お</rt></ruby>きます。",
      "バターはバタースプレッダーで<ruby>直接<rt>ちょくせつ</rt></ruby>パンにぬります。"
     ]
    },
    {
     "h": "その<ruby>他<rt>た</rt></ruby>（<ruby>多様<rt>たよう</rt></ruby>な<ruby>食<rt>しょく</rt></ruby><ruby>文化<rt>ぶんか</rt></ruby>）",
     "items": [
      "ハラール：イスラム<ruby>教<rt>きょう</rt></ruby>の<ruby>戒律<rt>かいりつ</rt></ruby>で「<ruby>許<rt>ゆる</rt></ruby>されたもの」。<ruby>豚肉<rt>ぶたにく</rt></ruby>や<ruby>豚由来<rt>ぶたゆらい</rt></ruby>の<ruby>原料<rt>げんりょう</rt></ruby>、<ruby>飲料<rt>いんりょう</rt></ruby><ruby>用<rt>よう</rt></ruby>アルコールを<ruby>使<rt>つか</rt></ruby>わない。<ruby>豚以外<rt>ぶたいがい</rt></ruby>の<ruby>動物<rt>どうぶつ</rt></ruby><ruby>原料<rt>げんりょう</rt></ruby>はハラール<ruby>認証<rt>にんしょう</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>（<ruby>卵<rt>たまご</rt></ruby>・<ruby>乳<rt>にゅう</rt></ruby>は<ruby>除<rt>のぞ</rt></ruby>く）。",
      "ベジタリアン：<ruby>肉<rt>にく</rt></ruby>や<ruby>魚<rt>さかな</rt></ruby>をさけ、<ruby>穀物<rt>こくもつ</rt></ruby>・<ruby>豆<rt>まめ</rt></ruby>・<ruby>野菜<rt>やさい</rt></ruby>などを<ruby>中心<rt>ちゅうしん</rt></ruby>に<ruby>食<rt>た</rt></ruby>べる<ruby>人<rt>ひと</rt></ruby>。",
      "ヴィーガン：<ruby>卵<rt>たまご</rt></ruby>や<ruby>乳製品<rt>にゅうせいひん</rt></ruby>もふくめて、<ruby>動物<rt>どうぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby><ruby>食品<rt>しょくひん</rt></ruby>を<ruby>一切<rt>いっさい</rt></ruby><ruby>食<rt>た</rt></ruby>べない<ruby>人<rt>ひと</rt></ruby>（<ruby>完全菜食主義者<rt>かんぜんさいしょくしゅぎしゃ</rt></ruby>）。"
     ]
    },
    {
     "h": "6. <ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
     "items": [
      "<ruby>特定<rt>とくてい</rt></ruby>の<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>でアレルギー<ruby>症状<rt>しょうじょう</rt></ruby>が<ruby>出<rt>で</rt></ruby>ることです。ひどいとアナフィラキシーショック（<ruby>呼吸<rt>こきゅう</rt></ruby><ruby>困難<rt>こんなん</rt></ruby>など）で<ruby>死<rt>し</rt></ruby>ぬこともあります。",
      "<ruby>特定原材料<rt>とくていげんざいりょう</rt></ruby>8<ruby>品目<rt>ひんもく</rt></ruby>：<ruby>卵<rt>たまご</rt></ruby>・<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>・<ruby>小麦<rt>こむぎ</rt></ruby>・そば・<ruby>落花生<rt>らっかせい</rt></ruby>・えび・かに・くるみ。",
      "<ruby>予約<rt>よやく</rt></ruby><ruby>時<rt>じ</rt></ruby>や<ruby>来店<rt>らいてん</rt></ruby><ruby>時<rt>じ</rt></ruby>に、<ruby>必<rt>かなら</rt></ruby>ずアレルギーの<ruby>有無<rt>うむ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>調理<rt>ちょうり</rt></ruby><ruby>場<rt>じょう</rt></ruby>とスタッフで<ruby>正確<rt>せいかく</rt></ruby>に<ruby>共有<rt>きょうゆう</rt></ruby>します。",
      "<ruby>小麦<rt>こむぎ</rt></ruby>アレルギーの<ruby>例<rt>れい</rt></ruby>：パン、パン<ruby>粉<rt>こ</rt></ruby>、うどん・パスタ・<ruby>中華麺<rt>ちゅうかめん</rt></ruby>、しょう<ruby>油<rt>ゆ</rt></ruby>・ソース・<ruby>味噌<rt>みそ</rt></ruby>などの<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>、<ruby>餃子<rt>ぎょうざ</rt></ruby>の<ruby>皮<rt>かわ</rt></ruby>、<ruby>天<rt>てん</rt></ruby>ぷらなど。"
     ]
    },
    {
     "h": "7. <ruby>安全<rt>あんぜん</rt></ruby><ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
     "items": [
      "<ruby>食品<rt>しょくひん</rt></ruby>をあつかう<ruby>前後<rt>ぜんご</rt></ruby>やトイレの<ruby>後<rt>あと</rt></ruby>に<ruby>手<rt>て</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>い、アルコールで<ruby>手指<rt>しゅし</rt></ruby><ruby>消毒<rt>しょうどく</rt></ruby>もします。",
      "<ruby>食品<rt>しょくひん</rt></ruby>は<ruby>適切<rt>てきせつ</rt></ruby>な<ruby>温度<rt>おんど</rt></ruby>で<ruby>保管<rt>ほかん</rt></ruby>し、<ruby>生<rt>なま</rt></ruby>の<ruby>肉<rt>にく</rt></ruby>や<ruby>魚<rt>さかな</rt></ruby>は<ruby>他<rt>ほか</rt></ruby>の<ruby>食品<rt>しょくひん</rt></ruby>と<ruby>分<rt>わ</rt></ruby>けて<ruby>冷蔵<rt>れいぞう</rt></ruby>・<ruby>冷凍<rt>れいとう</rt></ruby>します。",
      "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>の<ruby>原因<rt>げんいん</rt></ruby>：<ruby>細菌<rt>さいきん</rt></ruby>・ウイルス・<ruby>寄生虫<rt>きせいちゅう</rt></ruby>（ノロウイルス、カンピロバクター、サルモネラ<ruby>属菌<rt>ぞくきん</rt></ruby>など）。",
      "ノロウイルスは<ruby>感染力<rt>かんせんりょく</rt></ruby>がとても<ruby>強<rt>つよ</rt></ruby>く、<ruby>毎年<rt>まいとし</rt></ruby>11〜2<ruby>月<rt>がつ</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>に<ruby>多<rt>おお</rt></ruby>いです。",
      "<ruby>肉<rt>にく</rt></ruby>や<ruby>魚<rt>さかな</rt></ruby>はドリップ（<ruby>赤<rt>あか</rt></ruby>い<ruby>液体<rt>えきたい</rt></ruby>）が<ruby>出<rt>で</rt></ruby>ないように、<ruby>保存<rt>ほぞん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>や<ruby>解凍<rt>かいとう</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>を<ruby>工夫<rt>くふう</rt></ruby>します。",
      "<ruby>開店<rt>かいてん</rt></ruby><ruby>準備<rt>じゅんび</rt></ruby>：<ruby>清掃<rt>せいそう</rt></ruby>、<ruby>食器<rt>しょっき</rt></ruby>や<ruby>備品<rt>びひん</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>、テーブルセッティングの<ruby>確認<rt>かくにん</rt></ruby>、テーブルといすの<ruby>消毒<rt>しょうどく</rt></ruby>、<ruby>調理<rt>ちょうり</rt></ruby><ruby>場<rt>じょう</rt></ruby>と<ruby>料理<rt>りょうり</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>・ゲスト<ruby>情報<rt>じょうほう</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>。",
      "<ruby>閉店<rt>へいてん</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>：<ruby>清掃<rt>せいそう</rt></ruby>、<ruby>食器<rt>しょっき</rt></ruby>や<ruby>備品<rt>びひん</rt></ruby>の<ruby>補充<rt>ほじゅう</rt></ruby>、カスターセットの<ruby>洗浄<rt>せんじょう</rt></ruby>・<ruby>補充<rt>ほじゅう</rt></ruby>、テーブルといすの<ruby>消毒<rt>しょうどく</rt></ruby>、<ruby>廃棄<rt>はいき</rt></ruby><ruby>物<rt>ぶつ</rt></ruby><ruby>処理<rt>しょり</rt></ruby>。"
     ]
    },
    {
     "h": "8. <ruby>店舗<rt>てんぽ</rt></ruby><ruby>運営<rt>うんえい</rt></ruby><ruby>管理<rt>かんり</rt></ruby>",
     "items": [
      "<ruby>責任者<rt>せきにんしゃ</rt></ruby>は、<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>の<ruby>最大<rt>さいだい</rt></ruby><ruby>化<rt>か</rt></ruby>、<ruby>経費<rt>けいひ</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>、<ruby>営業<rt>えいぎょう</rt></ruby><ruby>利益<rt>りえき</rt></ruby>の<ruby>最大<rt>さいだい</rt></ruby><ruby>化<rt>か</rt></ruby>を<ruby>求<rt>もと</rt></ruby>められます。",
      "おもな<ruby>経費<rt>けいひ</rt></ruby>：<ruby>食材原価<rt>しょくざいげんか</rt></ruby>、<ruby>人件費<rt>じんけんひ</rt></ruby>、<ruby>販売管理費<rt>はんばいかんりひ</rt></ruby>、<ruby>水道光熱費<rt>すいどうこうねつひ</rt></ruby>。",
      "<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>：<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>に<ruby>対<rt>たい</rt></ruby>する<ruby>食材<rt>しょくざい</rt></ruby><ruby>費<rt>ひ</rt></ruby>の<ruby>割合<rt>わりあい</rt></ruby>。<ruby>目標<rt>もくひょう</rt></ruby>は<ruby>一般的<rt>いっぱんてき</rt></ruby>に30％。",
      "F&amp;Bコントロール：<ruby>食材<rt>しょくざい</rt></ruby>や<ruby>飲料<rt>いんりょう</rt></ruby>のコストを<ruby>管理<rt>かんり</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>（<ruby>品質<rt>ひんしつ</rt></ruby>、<ruby>仕入<rt>しい</rt></ruby>れ<ruby>量<rt>りょう</rt></ruby>・<ruby>価格<rt>かかく</rt></ruby>、<ruby>在庫<rt>ざいこ</rt></ruby>、<ruby>食品<rt>しょくひん</rt></ruby>ロス）。",
      "ABC<ruby>分析<rt>ぶんせき</rt></ruby>：メニューを<ruby>売上<rt>うりあげ</rt></ruby>や<ruby>利益<rt>りえき</rt></ruby><ruby>率<rt>りつ</rt></ruby>でランク<ruby>分<rt>わ</rt></ruby>けして<ruby>管理<rt>かんり</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>。",
      "FL<ruby>率<rt>りつ</rt></ruby>：<ruby>売<rt>うり</rt></ruby><ruby>上<rt>うえ</rt></ruby>に<ruby>対<rt>たい</rt></ruby>する<ruby>食材<rt>しょくざい</rt></ruby><ruby>費<rt>ひ</rt></ruby>＋<ruby>人件費<rt>じんけんひ</rt></ruby>の<ruby>割合<rt>わりあい</rt></ruby>。60％<ruby>以下<rt>いか</rt></ruby>が<ruby>目安<rt>めやす</rt></ruby>。"
     ]
    },
    {
     "h": "9. <ruby>専門<rt>せんもん</rt></ruby><ruby>用語<rt>ようご</rt></ruby>",
     "items": [
      "シルバー：ナイフやフォークなど。",
      "カスターセット：テーブル<ruby>上<rt>じょう</rt></ruby>の<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>などのセット。",
      "<ruby>配膳<rt>はいぜん</rt></ruby>：<ruby>料理<rt>りょうり</rt></ruby>や<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>をテーブルに<ruby>運<rt>はこ</rt></ruby>んで<ruby>提供<rt>ていきょう</rt></ruby>すること。",
      "ウェルカムドリンク：<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>す<ruby>歓迎<rt>かんげい</rt></ruby>の<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>。",
      "メインディッシュ：<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>中心<rt>ちゅうしん</rt></ruby>となる<ruby>料理<rt>りょうり</rt></ruby>。",
      "ブッフェ<ruby>料理<rt>りょうり</rt></ruby>：お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>料理<rt>りょうり</rt></ruby>を<ruby>選<rt>えら</rt></ruby>んで<ruby>取<rt>と</rt></ruby>り<ruby>分<rt>わ</rt></ruby>けるスタイル。ホテルの<ruby>朝食<rt>ちょうしょく</rt></ruby>に<ruby>多<rt>おお</rt></ruby>い。",
      "アラカルト：メニューから<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>選<rt>えら</rt></ruby>んで<ruby>注文<rt>ちゅうもん</rt></ruby>するスタイル。",
      "ソムリエ：ワインの<ruby>専門家<rt>せんもんか</rt></ruby>。<ruby>最適<rt>さいてき</rt></ruby>なワインを<ruby>提案<rt>ていあん</rt></ruby>します。",
      "テイクアウト：<ruby>料理<rt>りょうり</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち<ruby>帰<rt>かえ</rt></ruby>ること。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>身<rt>み</rt></ruby>だしなみ",
     "r": "みだしなみ",
     "tp": "身だしなみ",
     "en": "personal grooming"
    },
    {
     "jp": "<ruby>装飾品<rt>そうしょくひん</rt></ruby>",
     "r": "そうしょくひん",
     "tp": "装飾品",
     "en": "accessories / jewelry"
    },
    {
     "jp": "<ruby>香水<rt>こうすい</rt></ruby>",
     "r": "こうすい",
     "tp": "香水",
     "en": "perfume"
    },
    {
     "jp": "<ruby>提供<rt>ていきょう</rt></ruby>",
     "r": "ていきょう",
     "tp": "提供",
     "en": "serving / providing"
    },
    {
     "jp": "<ruby>日本酒<rt>にほんしゅ</rt></ruby>",
     "r": "にほんしゅ",
     "tp": "日本酒",
     "en": "sake"
    },
    {
     "jp": "<ruby>燗酒<rt>かんざけ</rt></ruby>",
     "r": "かんざけ",
     "tp": "燗酒",
     "en": "warmed sake"
    },
    {
     "jp": "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "r": "いちじゅうさんさい",
     "tp": "一汁三菜",
     "en": "one soup, three dishes"
    },
    {
     "jp": "<ruby>旬<rt>しゅん</rt></ruby>の<ruby>食材<rt>しょくざい</rt></ruby>",
     "r": "しゅんのしょくざい",
     "tp": "旬の食材",
     "en": "seasonal ingredients"
    },
    {
     "jp": "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "r": "ちさんちしょう",
     "tp": "地産地消",
     "en": "local production, local consumption"
    },
    {
     "jp": "<ruby>懐石料理<rt>かいせきりょうり</rt></ruby>",
     "r": "かいせきりょうり",
     "tp": "懐石料理",
     "en": "kaiseki (multi-course Japanese meal)"
    },
    {
     "jp": "<ruby>献立<rt>こんだて</rt></ruby>",
     "r": "こんだて",
     "tp": "献立",
     "en": "menu / meal plan"
    },
    {
     "jp": "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
     "r": "しょくもつあれるぎー",
     "tp": "食物アレルギー",
     "en": "food allergy"
    },
    {
     "jp": "<ruby>特定原材料<rt>とくていげんざいりょう</rt></ruby>",
     "r": "とくていげんざいりょう",
     "tp": "特定原材料",
     "en": "specified allergen ingredients"
    },
    {
     "jp": "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
     "r": "しょくちゅうどく",
     "tp": "食中毒",
     "en": "food poisoning"
    },
    {
     "jp": "<ruby>解凍<rt>かいとう</rt></ruby>",
     "r": "かいとう",
     "tp": "解凍",
     "en": "thawing"
    },
    {
     "jp": "<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>",
     "r": "しょくざいげんかりつ",
     "tp": "食材原価率",
     "en": "food cost ratio"
    },
    {
     "jp": "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "r": "はいぜん",
     "tp": "配膳",
     "en": "serving food"
    },
    {
     "jp": "<ruby>戒律<rt>かいりつ</rt></ruby>",
     "r": "かいりつ",
     "tp": "戒律",
     "en": "religious rules / precepts"
    }
   ],
   "quiz": [
    {
     "q": "「おもてなし」と<ruby>同<rt>おな</rt></ruby>じ<ruby>意味<rt>いみ</rt></ruby>の<ruby>英語<rt>えいご</rt></ruby>はどれですか。",
     "o": [
      "ブランディング",
      "セグメント",
      "マーケティング",
      "ホスピタリティ"
     ],
     "a": 3,
     "e": "おもてなしは<ruby>英語<rt>えいご</rt></ruby>のHospitalityと<ruby>同意<rt>どうい</rt></ruby><ruby>語<rt>ご</rt></ruby>です。"
    },
    {
     "q": "<ruby>自然<rt>しぜん</rt></ruby>な<ruby>笑顔<rt>えがお</rt></ruby>を<ruby>作<rt>つく</rt></ruby>るポイントはどれですか。",
     "o": [
      "<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうはし</rt></ruby>をあげ、<ruby>目<rt>め</rt></ruby>じりをさげる",
      "<ruby>下<rt>した</rt></ruby>を<ruby>向<rt>む</rt></ruby>く",
      "<ruby>歯<rt>は</rt></ruby>を<ruby>見<rt>み</rt></ruby>せないようにする",
      "<ruby>口<rt>くち</rt></ruby>を<ruby>閉<rt>と</rt></ruby>じて<ruby>目<rt>め</rt></ruby>を<ruby>大<rt>おお</rt></ruby>きく<ruby>開<rt>あ</rt></ruby>ける"
     ],
     "a": 0,
     "e": "「<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうはし</rt></ruby>をあげる」「<ruby>目<rt>め</rt></ruby>じりをさげる」を<ruby>意識<rt>いしき</rt></ruby>します。"
    },
    {
     "q": "お<ruby>客様<rt>きゃくさま</rt></ruby>がフォークを<ruby>落<rt>お</rt></ruby>としたとき、どうしますか。",
     "o": [
      "<ruby>拾<rt>ひろ</rt></ruby>ってそのまま<ruby>渡<rt>わた</rt></ruby>す",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>拾<rt>ひろ</rt></ruby>ってもらう",
      "<ruby>気<rt>き</rt></ruby>づかないふりをする",
      "すぐに<ruby>新<rt>あたら</rt></ruby>しいものを<ruby>用意<rt>ようい</rt></ruby>する"
     ],
     "a": 3,
     "e": "<ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じて、すぐに<ruby>新<rt>あたら</rt></ruby>しいものを<ruby>用意<rt>ようい</rt></ruby>します。"
    },
    {
     "q": "レストランの<ruby>身<rt>み</rt></ruby>だしなみとして<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>強<rt>つよ</rt></ruby>い<ruby>香水<rt>こうすい</rt></ruby>をつける",
      "<ruby>高価<rt>こうか</rt></ruby>な<ruby>時計<rt>とけい</rt></ruby>をつける",
      "ネイルアートをする",
      "つめは<ruby>短<rt>みじか</rt></ruby>く<ruby>整<rt>ととの</rt></ruby>える"
     ],
     "a": 3,
     "e": "つめは<ruby>短<rt>みじか</rt></ruby>く<ruby>整<rt>ととの</rt></ruby>え、ネイルアートや<ruby>強<rt>つよ</rt></ruby>い<ruby>香水<rt>こうすい</rt></ruby>は<ruby>避<rt>さ</rt></ruby>けます。"
    },
    {
     "q": "<ruby>洋食<rt>ようしょく</rt></ruby>で<ruby>料理<rt>りょうり</rt></ruby>を<ruby>提供<rt>ていきょう</rt></ruby>するのはどちら<ruby>側<rt>がわ</rt></ruby>からですか。",
     "o": [
      "<ruby>正面<rt>しょうめん</rt></ruby>",
      "<ruby>左側<rt>ひだりがわ</rt></ruby>",
      "<ruby>右側<rt>みぎがわ</rt></ruby>",
      "<ruby>後<rt>うし</rt></ruby>ろ"
     ],
     "a": 1,
     "e": "<ruby>洋食<rt>ようしょく</rt></ruby>では<ruby>料理<rt>りょうり</rt></ruby>は<ruby>左側<rt>ひだりがわ</rt></ruby>から、<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>は<ruby>右側<rt>みぎがわ</rt></ruby>から<ruby>提供<rt>ていきょう</rt></ruby>します。"
    },
    {
     "q": "グラスを<ruby>持<rt>も</rt></ruby>つとき、<ruby>正<rt>ただ</rt></ruby>しい<ruby>持<rt>も</rt></ruby>ち<ruby>方<rt>かた</rt></ruby>はどれですか。",
     "o": [
      "<ruby>半分<rt>はんぶん</rt></ruby>より<ruby>下<rt>した</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ",
      "<ruby>中<rt>なか</rt></ruby>に<ruby>指<rt>ゆび</rt></ruby>を<ruby>入<rt>い</rt></ruby>れる",
      "<ruby>飲<rt>の</rt></ruby>み<ruby>口<rt>くち</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ",
      "<ruby>上<rt>うえ</rt></ruby>の<ruby>部分<rt>ぶぶん</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ"
     ],
     "a": 0,
     "e": "グラスはコップの<ruby>半分<rt>はんぶん</rt></ruby>よりも<ruby>下<rt>した</rt></ruby>を<ruby>持<rt>も</rt></ruby>ちます。"
    },
    {
     "q": "<ruby>日本酒<rt>にほんしゅ</rt></ruby>の<ruby>原料<rt>げんりょう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "さとうきび",
      "<ruby>米<rt>こめ</rt></ruby>・<ruby>麹<rt>こうじ</rt></ruby>・<ruby>水<rt>みず</rt></ruby>",
      "ぶどう・<ruby>水<rt>みず</rt></ruby>",
      "<ruby>麦<rt>むぎ</rt></ruby>・ホップ"
     ],
     "a": 1,
     "e": "<ruby>日本酒<rt>にほんしゅ</rt></ruby>は<ruby>米<rt>こめ</rt></ruby>（<ruby>酒米<rt>さかまい</rt></ruby>）、<ruby>麹<rt>こうじ</rt></ruby>、<ruby>水<rt>みず</rt></ruby>が<ruby>原料<rt>げんりょう</rt></ruby>です。"
    },
    {
     "q": "あたたかくして<ruby>飲<rt>の</rt></ruby>む<ruby>日本酒<rt>にほんしゅ</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "<ruby>常温<rt>じょうおん</rt></ruby>",
      "ロゼ",
      "<ruby>燗酒<rt>かんざけ</rt></ruby>",
      "<ruby>冷酒<rt>れいしゅ</rt></ruby>"
     ],
     "a": 2,
     "e": "あたたかい<ruby>状態<rt>じょうたい</rt></ruby>で<ruby>飲<rt>の</rt></ruby>むのは<ruby>燗酒<rt>かんざけ</rt></ruby>です。"
    },
    {
     "q": "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>で、ご<ruby>飯<rt>はん</rt></ruby>はどこに<ruby>置<rt>お</rt></ruby>きますか。",
     "o": [
      "<ruby>右側<rt>みぎがわ</rt></ruby>",
      "<ruby>左奥<rt>ひだりおく</rt></ruby>",
      "<ruby>左側<rt>ひだりがわ</rt></ruby>",
      "<ruby>右奥<rt>みぎおく</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>左<rt>ひだり</rt></ruby>にご<ruby>飯<rt>はん</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>汁<rt>しる</rt></ruby>、<ruby>左奥<rt>ひだりおく</rt></ruby>に<ruby>副菜<rt>ふくさい</rt></ruby>、<ruby>右奥<rt>みぎおく</rt></ruby>に<ruby>主菜<rt>しゅさい</rt></ruby>です。"
    },
    {
     "q": "その<ruby>地域<rt>ちいき</rt></ruby>でとれた<ruby>食材<rt>しょくざい</rt></ruby>をその<ruby>地域<rt>ちいき</rt></ruby>で<ruby>使<rt>つか</rt></ruby>うことを<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
      "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
      "<ruby>懐石<rt>かいせき</rt></ruby>",
      "<ruby>旬<rt>しゅん</rt></ruby>"
     ],
     "a": 0,
     "e": "これを<ruby>地産地消<rt>ちさんちしょう</rt></ruby>と<ruby>言<rt>い</rt></ruby>います。"
    },
    {
     "q": "<ruby>懐石料理<rt>かいせきりょうり</rt></ruby>で、いちばん<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>出<rt>で</rt></ruby>るのはどれですか。",
     "o": [
      "ごはん・<ruby>香<rt>こう</rt></ruby>の<ruby>物<rt>もの</rt></ruby>",
      "<ruby>前菜<rt>ぜんさい</rt></ruby>",
      "<ruby>焼<rt>や</rt></ruby>き<ruby>物<rt>もの</rt></ruby>",
      "<ruby>水菓子<rt>みずがし</rt></ruby>"
     ],
     "a": 1,
     "e": "①<ruby>前菜<rt>ぜんさい</rt></ruby>から<ruby>始<rt>はじ</rt></ruby>まり、⑨<ruby>水菓子<rt>みずがし</rt></ruby>で<ruby>終<rt>お</rt></ruby>わります。"
    },
    {
     "q": "<ruby>洋食<rt>ようしょく</rt></ruby>のコースで、スープの<ruby>次<rt>つぎ</rt></ruby>に<ruby>出<rt>で</rt></ruby>るのはどれですか。",
     "o": [
      "<ruby>肉<rt>にく</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>",
      "デザート",
      "<ruby>魚料理<rt>さかなりょうり</rt></ruby>",
      "オードブル"
     ],
     "a": 2,
     "e": "オードブル→スープ→<ruby>魚料理<rt>さかなりょうり</rt></ruby>→<ruby>肉<rt>にく</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>→デザート→コーヒーの<ruby>順<rt>じゅん</rt></ruby>です。"
    },
    {
     "q": "カトラリーはどの<ruby>順番<rt>じゅんばん</rt></ruby>で<ruby>使<rt>つか</rt></ruby>いますか。",
     "o": [
      "<ruby>内側<rt>うちがわ</rt></ruby>から<ruby>順番<rt>じゅんばん</rt></ruby>に",
      "<ruby>右側<rt>みぎがわ</rt></ruby>だけ<ruby>使<rt>つか</rt></ruby>う",
      "<ruby>外側<rt>そとがわ</rt></ruby>から<ruby>順番<rt>じゅんばん</rt></ruby>に",
      "<ruby>好<rt>す</rt></ruby>きな<ruby>順番<rt>じゅんばん</rt></ruby>で"
     ],
     "a": 2,
     "e": "カトラリーは<ruby>外側<rt>そとがわ</rt></ruby>から<ruby>順番<rt>じゅんばん</rt></ruby>に<ruby>使用<rt>しよう</rt></ruby>します。"
    },
    {
     "q": "<ruby>食事<rt>しょくじ</rt></ruby>が<ruby>終<rt>お</rt></ruby>わったとき、ナイフとフォークはどう<ruby>置<rt>お</rt></ruby>きますか。",
     "o": [
      "ハの<ruby>字<rt>じ</rt></ruby>に<ruby>置<rt>お</rt></ruby>く",
      "テーブルの<ruby>外<rt>そと</rt></ruby>に<ruby>置<rt>お</rt></ruby>く",
      "<ruby>皿<rt>さら</rt></ruby>の<ruby>左上<rt>ひだりうえ</rt></ruby>に<ruby>置<rt>お</rt></ruby>く",
      "そろえて<ruby>右下<rt>みぎした</rt></ruby>に<ruby>置<rt>お</rt></ruby>く"
     ],
     "a": 3,
     "e": "<ruby>食事<rt>しょくじ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>はハの<ruby>字<rt>じ</rt></ruby>、<ruby>終<rt>お</rt></ruby>わったらそろえて<ruby>右下<rt>みぎした</rt></ruby>に<ruby>置<rt>お</rt></ruby>きます。"
    },
    {
     "q": "ハラール<ruby>食品<rt>しょくひん</rt></ruby>の<ruby>基準<rt>きじゅん</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>豚肉<rt>ぶたにく</rt></ruby>や<ruby>豚由来<rt>ぶたゆらい</rt></ruby>の<ruby>原料<rt>げんりょう</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わない",
      "<ruby>魚<rt>さかな</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わない",
      "<ruby>牛肉<rt>ぎゅうにく</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わない",
      "<ruby>野菜<rt>やさい</rt></ruby>を<ruby>使<rt>つか</rt></ruby>わない"
     ],
     "a": 0,
     "e": "<ruby>豚肉<rt>ぶたにく</rt></ruby>・<ruby>豚由来<rt>ぶたゆらい</rt></ruby>の<ruby>原料<rt>げんりょう</rt></ruby>、<ruby>飲料<rt>いんりょう</rt></ruby><ruby>用<rt>よう</rt></ruby>アルコールを<ruby>使<rt>つか</rt></ruby>いません。"
    },
    {
     "q": "<ruby>卵<rt>たまご</rt></ruby>や<ruby>乳製品<rt>にゅうせいひん</rt></ruby>もふくめ、<ruby>動物<rt>どうぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby><ruby>食品<rt>しょくひん</rt></ruby>を<ruby>一切<rt>いっさい</rt></ruby><ruby>食<rt>た</rt></ruby>べない<ruby>人<rt>ひと</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "ムスリム",
      "ソムリエ",
      "ヴィーガン",
      "ベジタリアン"
     ],
     "a": 2,
     "e": "<ruby>完全菜食主義者<rt>かんぜんさいしょくしゅぎしゃ</rt></ruby>をヴィーガンと<ruby>言<rt>い</rt></ruby>います。"
    },
    {
     "q": "<ruby>特定原材料<rt>とくていげんざいりょう</rt></ruby>8<ruby>品目<rt>ひんもく</rt></ruby>にふくまれないものはどれですか。",
     "o": [
      "<ruby>米<rt>こめ</rt></ruby>",
      "えび",
      "くるみ",
      "<ruby>卵<rt>たまご</rt></ruby>"
     ],
     "a": 0,
     "e": "8<ruby>品目<rt>ひんもく</rt></ruby>は<ruby>卵<rt>たまご</rt></ruby>・<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>・<ruby>小麦<rt>こむぎ</rt></ruby>・そば・<ruby>落花生<rt>らっかせい</rt></ruby>・えび・かに・くるみです。"
    },
    {
     "q": "ノロウイルスが<ruby>多<rt>おお</rt></ruby>く<ruby>発生<rt>はっせい</rt></ruby>するのはいつですか。",
     "o": [
      "9〜10<ruby>月<rt>がつ</rt></ruby>の<ruby>秋<rt>あき</rt></ruby>",
      "11〜2<ruby>月<rt>がつ</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>",
      "6〜8<ruby>月<rt>がつ</rt></ruby>の<ruby>夏<rt>なつ</rt></ruby>",
      "4〜5<ruby>月<rt>がつ</rt></ruby>の<ruby>春<rt>はる</rt></ruby>"
     ],
     "a": 1,
     "e": "ノロウイルスは<ruby>毎年<rt>まいとし</rt></ruby>11〜2<ruby>月<rt>がつ</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>に<ruby>多<rt>おお</rt></ruby>く<ruby>発生<rt>はっせい</rt></ruby>します。"
    },
    {
     "q": "<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>の<ruby>一般的<rt>いっぱんてき</rt></ruby>な<ruby>目標<rt>もくひょう</rt></ruby>はどれですか。",
     "o": [
      "60％",
      "5％",
      "90％",
      "30％"
     ],
     "a": 3,
     "e": "<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>は<ruby>一般的<rt>いっぱんてき</rt></ruby>に30％を<ruby>目標<rt>もくひょう</rt></ruby>にします。"
    },
    {
     "q": "FL<ruby>率<rt>りつ</rt></ruby>の<ruby>目安<rt>めやす</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "100％",
      "60％<ruby>以下<rt>いか</rt></ruby>",
      "80％<ruby>以上<rt>いじょう</rt></ruby>",
      "10％<ruby>以下<rt>いか</rt></ruby>"
     ],
     "a": 1,
     "e": "<ruby>食材<rt>しょくざい</rt></ruby><ruby>費<rt>ひ</rt></ruby>＋<ruby>人件費<rt>じんけんひ</rt></ruby>の<ruby>割合<rt>わりあい</rt></ruby>（FL<ruby>率<rt>りつ</rt></ruby>）は60％<ruby>以下<rt>いか</rt></ruby>が<ruby>目安<rt>めやす</rt></ruby>です。"
    }
   ]
  },
  {
   "id": "ch5",
   "num": "05",
   "title": "<ruby>安全<rt>あんぜん</rt></ruby><ruby>衛生管理<rt>えいせいかんり</rt></ruby>・その<ruby>他<rt>た</rt></ruby><ruby>基礎<rt>きそ</rt></ruby><ruby>知識<rt>ちしき</rt></ruby>",
   "titlePlain": "安全衛生管理・その他基礎知識",
   "en": "Safety, Hygiene & Basic Knowledge",
   "intro": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>では、いつ<ruby>火災<rt>かさい</rt></ruby>・<ruby>災害<rt>さいがい</rt></ruby>・<ruby>事故<rt>じこ</rt></ruby>が<ruby>起<rt>お</rt></ruby>きるかわかりません。リスクを<ruby>理解<rt>りかい</rt></ruby>し、ふだんから<ruby>訓練<rt>くんれん</rt></ruby>をして、<ruby>万一<rt>まんいち</rt></ruby>のときに<ruby>冷静<rt>れいせい</rt></ruby>に<ruby>早<rt>はや</rt></ruby>く<ruby>対応<rt>たいおう</rt></ruby>できるようにします。",
   "points": [
    "<ruby>急病人<rt>きゅうびょうにん</rt></ruby>・<ruby>火災<rt>かさい</rt></ruby>のときは<ruby>消防署<rt>しょうぼうしょ</rt></ruby>（119<ruby>番<rt>ばん</rt></ruby>）へ。<ruby>症状<rt>しょうじょう</rt></ruby>・<ruby>年齢<rt>ねんれい</rt></ruby>・<ruby>性別<rt>せいべつ</rt></ruby>などをくわしく<ruby>伝<rt>つた</rt></ruby>える。",
    "<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>（<ruby>消火<rt>しょうか</rt></ruby>・<ruby>避難<rt>ひなん</rt></ruby>・<ruby>通報<rt>つうほう</rt></ruby>）は<ruby>年<rt>ねん</rt></ruby>2<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>。<ruby>自動火災報知設備<rt>じどうかさいほうちせつび</rt></ruby>はすべての<ruby>旅館<rt>りょかん</rt></ruby>・ホテルに<ruby>設置<rt>せっち</rt></ruby><ruby>義務<rt>ぎむ</rt></ruby>。",
    "<ruby>非常<rt>ひじょう</rt></ruby>ドアの<ruby>近<rt>ちか</rt></ruby>くに<ruby>物<rt>もの</rt></ruby>を<ruby>置<rt>お</rt></ruby>かない。<ruby>火災<rt>かさい</rt></ruby>・<ruby>地震<rt>じしん</rt></ruby>のときはエレベーターを<ruby>使<rt>つか</rt></ruby>わない。",
    "<ruby>消火器<rt>しょうかき</rt></ruby>で<ruby>消<rt>け</rt></ruby>せる<ruby>目安<rt>めやす</rt></ruby>は「<ruby>天井<rt>てんじょう</rt></ruby>に<ruby>火<rt>ひ</rt></ruby>が<ruby>移<rt>うつ</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>」まで。",
    "<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>い（せき、のどの<ruby>痛<rt>いた</rt></ruby>み、37.5<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>の<ruby>発熱<rt>はつねつ</rt></ruby>、<ruby>下痢<rt>げり</rt></ruby>、<ruby>腹痛<rt>ふくつう</rt></ruby>）ときは<ruby>上司<rt>じょうし</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>休<rt>やす</rt></ruby>む。",
    "<ruby>吐<rt>は</rt></ruby>いた<ruby>物<rt>もの</rt></ruby>はノロウイルスを<ruby>疑<rt>うたが</rt></ruby>い、<ruby>素手<rt>すで</rt></ruby>でさわらず、<ruby>次亜塩素酸<rt>じあえんそさん</rt></ruby>ナトリウムで<ruby>消毒<rt>しょうどく</rt></ruby>。",
    "<ruby>冷蔵<rt>れいぞう</rt></ruby><ruby>庫<rt>こ</rt></ruby>は2〜5℃。<ruby>食中毒<rt>しょくちゅうどく</rt></ruby><ruby>予防<rt>よぼう</rt></ruby>の<ruby>三原則<rt>さんげんそく</rt></ruby>：つけない・<ruby>増<rt>ふ</rt></ruby>やさない・やっつける。<ruby>盲導犬<rt>もうどうけん</rt></ruby>の<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れは<ruby>断<rt>ことわ</rt></ruby>らない。"
   ],
   "sections": [
    {
     "h": "1. リスクの<ruby>理解<rt>りかい</rt></ruby>と<ruby>回避<rt>かいひ</rt></ruby>",
     "items": [
      "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>は、たくさんの<ruby>人<rt>ひと</rt></ruby>が<ruby>長<rt>なが</rt></ruby>い<ruby>時間<rt>じかん</rt></ruby>いる<ruby>場所<rt>ばしょ</rt></ruby>です。",
      "<ruby>火災<rt>かさい</rt></ruby>や<ruby>地震<rt>じしん</rt></ruby>の<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>に<ruby>参加<rt>さんか</rt></ruby>して、お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby><ruby>確保<rt>かくほ</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えます。",
      "<ruby>火災報知器<rt>かさいほうちき</rt></ruby>、<ruby>消火器<rt>しょうかき</rt></ruby>、<ruby>避難具<rt>ひなんぐ</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>を<ruby>理解<rt>りかい</rt></ruby>します。",
      "<ruby>非常口<rt>ひじょうぐち</rt></ruby>と<ruby>非常通路<rt>ひじょうつうろ</rt></ruby>が2つの<ruby>方向<rt>ほうこう</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>できる（<ruby>2方向避難<rt>にほうこうひなん</rt></ruby>）か<ruby>確認<rt>かくにん</rt></ruby>し、お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>正確<rt>せいかく</rt></ruby>に<ruby>案内<rt>あんない</rt></ruby>します。",
      "<ruby>施設<rt>しせつ</rt></ruby>の<ruby>対応<rt>たいおう</rt></ruby>マニュアルを<ruby>理解<rt>りかい</rt></ruby>して、<ruby>実行<rt>じっこう</rt></ruby>できるようにします。",
      "<ruby>急病人<rt>きゅうびょうにん</rt></ruby>が<ruby>出<rt>で</rt></ruby>たら、できるだけ<ruby>病院<rt>びょういん</rt></ruby>をすすめます。<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>なら、すぐ<ruby>消防署<rt>しょうぼうしょ</rt></ruby>（119<ruby>番<rt>ばん</rt></ruby>）に<ruby>連絡<rt>れんらく</rt></ruby>し、<ruby>症状<rt>しょうじょう</rt></ruby>・<ruby>年齢<rt>ねんれい</rt></ruby>・<ruby>性別<rt>せいべつ</rt></ruby>などをくわしく<ruby>伝<rt>つた</rt></ruby>えます。",
      "<ruby>病気<rt>びょうき</rt></ruby>や<ruby>伝染病<rt>でんせんびょう</rt></ruby>の<ruby>危険<rt>きけん</rt></ruby><ruby>性<rt>せい</rt></ruby>や<ruby>正<rt>ただ</rt></ruby>しい<ruby>対応<rt>たいおう</rt></ruby>を<ruby>知<rt>し</rt></ruby>っておきます。",
      "<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>がわからない<ruby>不審物<rt>ふしんぶつ</rt></ruby>や<ruby>不審<rt>ふしん</rt></ruby><ruby>人物<rt>じんぶつ</rt></ruby>がいないか、いつも<ruby>気<rt>き</rt></ruby>を<ruby>配<rt>くば</rt></ruby>ります。"
     ]
    },
    {
     "h": "2. お<ruby>客様<rt>きゃくさま</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby><ruby>確保<rt>かくほ</rt></ruby>（<ruby>事故<rt>じこ</rt></ruby>の<ruby>予防<rt>よぼう</rt></ruby>）",
     "items": [
      "<ruby>旅館<rt>りょかん</rt></ruby>・ホテルは<ruby>年<rt>ねん</rt></ruby>2<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>、<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>（<ruby>消火<rt>しょうか</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>・<ruby>通報訓練<rt>つうほうくんれん</rt></ruby>）をしなければなりません。",
      "<ruby>非常<rt>ひじょう</rt></ruby>ドアは<ruby>火<rt>ひ</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がるのを<ruby>止<rt>と</rt></ruby>める<ruby>役割<rt>やくわり</rt></ruby>があるので、<ruby>近<rt>ちか</rt></ruby>くに<ruby>物<rt>もの</rt></ruby>を<ruby>置<rt>お</rt></ruby>いてはいけません。",
      "<ruby>自動火災報知設備<rt>じどうかさいほうちせつび</rt></ruby>はすべての<ruby>旅館<rt>りょかん</rt></ruby>・ホテルに<ruby>設置<rt>せっち</rt></ruby><ruby>義務<rt>ぎむ</rt></ruby>があります。24<ruby>時間<rt>じかん</rt></ruby><ruby>監視<rt>かんし</rt></ruby>し、<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>にメンテナンスします。",
      "<ruby>個人情報<rt>こじんじょうほう</rt></ruby>（<ruby>氏名<rt>しめい</rt></ruby>、<ruby>住所<rt>じゅうしょ</rt></ruby>など）を<ruby>外<rt>そと</rt></ruby>にもらさないように、ネットワークセキュリティを<ruby>強化<rt>きょうか</rt></ruby>します。",
      "<ruby>顧客<rt>こきゃく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>をノートパソコンなどにコピーして<ruby>家<rt>いえ</rt></ruby>に<ruby>持<rt>も</rt></ruby>ち<ruby>帰<rt>かえ</rt></ruby>ってはいけません。",
      "リネン・<ruby>新聞<rt>しんぶん</rt></ruby>・<ruby>紙<rt>かみ</rt></ruby>ごみなど<ruby>燃<rt>も</rt></ruby>えやすい<ruby>物<rt>もの</rt></ruby>は<ruby>火<rt>ひ</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>置<rt>お</rt></ruby>かず、タバコの<ruby>吸<rt>す</rt></ruby>い<ruby>殻<rt>がら</rt></ruby>は<ruby>正<rt>ただ</rt></ruby>しく<ruby>処理<rt>しょり</rt></ruby>します。",
      "お<ruby>年寄<rt>としよ</rt></ruby>りや<ruby>障害<rt>しょうがい</rt></ruby>があるお<ruby>客様<rt>きゃくさま</rt></ruby>には<ruby>声<rt>こえ</rt></ruby>をかけてサポートを<ruby>確認<rt>かくにん</rt></ruby>します。<ruby>盲導犬<rt>もうどうけん</rt></ruby>の<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れを<ruby>断<rt>ことわ</rt></ruby>ってはいけません。"
     ]
    },
    {
     "h": "<ruby>万一<rt>まんいち</rt></ruby>のとき",
     "items": [
      "<ruby>火災<rt>かさい</rt></ruby>を<ruby>見<rt>み</rt></ruby>つけたら、すぐに<ruby>初期消火<rt>しょきしょうか</rt></ruby>をして、お<ruby>客様<rt>きゃくさま</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>させます。",
      "<ruby>消火器<rt>しょうかき</rt></ruby>で<ruby>消<rt>け</rt></ruby>せる<ruby>目安<rt>めやす</rt></ruby>は、<ruby>天井<rt>てんじょう</rt></ruby>に<ruby>火<rt>ひ</rt></ruby>が<ruby>移<rt>うつ</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>までです。それ<ruby>以降<rt>いこう</rt></ruby>は<ruby>屋内消火設備<rt>おくないしょうかせつび</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います。",
      "<ruby>火災<rt>かさい</rt></ruby>や<ruby>地震<rt>じしん</rt></ruby>のときは、<ruby>絶対<rt>ぜったい</rt></ruby>にエレベーターを<ruby>使<rt>つか</rt></ruby>わず、<ruby>非常階段<rt>ひじょうかいだん</rt></ruby>などで<ruby>避難<rt>ひなん</rt></ruby>させます。",
      "<ruby>火災<rt>かさい</rt></ruby>や<ruby>急病人<rt>きゅうびょうにん</rt></ruby>のときは119<ruby>番<rt>ばん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>し、<ruby>状況<rt>じょうきょう</rt></ruby>をできるだけくわしく<ruby>説明<rt>せつめい</rt></ruby>します。"
     ]
    },
    {
     "h": "3. <ruby>従業員<rt>じゅうぎょういん</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby><ruby>確保<rt>かくほ</rt></ruby>",
     "items": [
      "<ruby>出勤<rt>しゅっきん</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いときは、<ruby>上司<rt>じょうし</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>休<rt>やす</rt></ruby>みます。",
      "<ruby>勤務<rt>きんむ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>に<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>くなったら、<ruby>上司<rt>じょうし</rt></ruby>や<ruby>同僚<rt>どうりょう</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>えて<ruby>退勤<rt>たいきん</rt></ruby>します。",
      "<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いとは：せき、のどの<ruby>痛<rt>いた</rt></ruby>み、<ruby>発熱<rt>はつねつ</rt></ruby>（37.5<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>）、<ruby>下痢<rt>げり</rt></ruby>、<ruby>腹痛<rt>ふくつう</rt></ruby>など。「これくらい<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>」と<ruby>自己判断<rt>じこはんだん</rt></ruby>しません。",
      "<ruby>不審物<rt>ふしんぶつ</rt></ruby>や<ruby>不審<rt>ふしん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>がいたら、<ruby>一人<rt>ひとり</rt></ruby>ではなく<ruby>複数人<rt>ふくすうにん</rt></ruby>で<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>必要<rt>ひつよう</rt></ruby>なら<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>通報<rt>つうほう</rt></ruby>します。",
      "<ruby>吐瀉物<rt>としゃぶつ</rt></ruby>（<ruby>吐<rt>は</rt></ruby>いた<ruby>物<rt>もの</rt></ruby>）は、<ruby>素手<rt>すで</rt></ruby>やマスクなしで<ruby>対応<rt>たいおう</rt></ruby>せず、ノロウイルスを<ruby>疑<rt>うたが</rt></ruby>って<ruby>次亜塩素酸<rt>じあえんそさん</rt></ruby>ナトリウムで<ruby>消毒<rt>しょうどく</rt></ruby>します。できるだけ<ruby>少<rt>すく</rt></ruby>ない<ruby>人数<rt>にんずう</rt></ruby>で<ruby>行<rt>おこな</rt></ruby>います。"
     ]
    },
    {
     "h": "4. <ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
     "items": [
      "<ruby>保健所<rt>ほけんじょ</rt></ruby>の<ruby>指導<rt>しどう</rt></ruby>のもと、<ruby>調理<rt>ちょうり</rt></ruby>ではHACCPという<ruby>衛生管理<rt>えいせいかんり</rt></ruby><ruby>手法<rt>しゅほう</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います。",
      "<ruby>冷蔵<rt>れいぞう</rt></ruby><ruby>庫<rt>こ</rt></ruby>はいつも2〜5℃にします。<ruby>冷凍食品<rt>れいとうしょくひん</rt></ruby>は<ruby>室温<rt>しつおん</rt></ruby>で<ruby>解凍<rt>かいとう</rt></ruby>しません。",
      "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby><ruby>予防<rt>よぼう</rt></ruby>の<ruby>三原則<rt>さんげんそく</rt></ruby>：<ruby>細菌<rt>さいきん</rt></ruby>やウイルスを「つけない」「<ruby>増<rt>ふ</rt></ruby>やさない」「やっつける」。",
      "<ruby>多<rt>おお</rt></ruby>い<ruby>原因<rt>げんいん</rt></ruby>：カキなど<ruby>二枚貝<rt>にまいがい</rt></ruby>のノロウイルス、<ruby>卵<rt>たまご</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>のサルモネラ<ruby>菌<rt>きん</rt></ruby>、<ruby>生肉<rt>なまにく</rt></ruby>・<ruby>野菜<rt>やさい</rt></ruby>・<ruby>手洗<rt>てあら</rt></ruby>い<ruby>不足<rt>ふそく</rt></ruby>によるO157。",
      "いつも<ruby>清潔<rt>せいけつ</rt></ruby>なユニフォームを<ruby>着<rt>き</rt></ruby>て、<ruby>髪<rt>かみ</rt></ruby>やつめを<ruby>衛生<rt>えいせい</rt></ruby><ruby>的<rt>てき</rt></ruby>にします。",
      "<ruby>派手<rt>はで</rt></ruby>な<ruby>髪<rt>かみ</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>、<ruby>派手<rt>はで</rt></ruby>なマニキュア、かかとをつぶしたくつはだめです。<ruby>長<rt>なが</rt></ruby>い<ruby>髪<rt>かみ</rt></ruby>はまとめます。",
      "<ruby>身<rt>み</rt></ruby>だしなみには、<ruby>背筋<rt>せすじ</rt></ruby>を<ruby>伸<rt>の</rt></ruby>ばして<ruby>待<rt>ま</rt></ruby>つ<ruby>姿勢<rt>しせい</rt></ruby>などの<ruby>所作<rt>しょさ</rt></ruby>もふくまれます。<ruby>香<rt>かお</rt></ruby>りの<ruby>強<rt>つよ</rt></ruby>い<ruby>香水<rt>こうすい</rt></ruby>は<ruby>使<rt>つか</rt></ruby>いません。",
      "うがいと<ruby>手洗<rt>てあら</rt></ruby>いを<ruby>習慣<rt>しゅうかん</rt></ruby>にし、<ruby>食品<rt>しょくひん</rt></ruby>や<ruby>食器<rt>しょっき</rt></ruby>にさわる<ruby>前<rt>まえ</rt></ruby>は<ruby>必<rt>かなら</rt></ruby>ず<ruby>手<rt>て</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>います。",
      "<ruby>床<rt>ゆか</rt></ruby>・<ruby>壁<rt>かべ</rt></ruby>・<ruby>窓<rt>まど</rt></ruby>、テーブル・<ruby>椅子<rt>いす</rt></ruby>などの<ruby>汚<rt>よご</rt></ruby>れを<ruby>見<rt>み</rt></ruby>つけたら、すぐに<ruby>清掃<rt>せいそう</rt></ruby>します。お<ruby>客様<rt>きゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>えないバックヤードも<ruby>清潔<rt>せいけつ</rt></ruby>にします。",
      "<ruby>気温<rt>きおん</rt></ruby>・<ruby>湿度<rt>しつど</rt></ruby>に<ruby>注意<rt>ちゅうい</rt></ruby>して、カビや<ruby>害虫<rt>がいちゅう</rt></ruby>を<ruby>防<rt>ふせ</rt></ruby>ぎます。",
      "<ruby>温泉<rt>おんせん</rt></ruby>を<ruby>循環<rt>じゅんかん</rt></ruby>して<ruby>使<rt>つか</rt></ruby>う<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>塩素<rt>えんそ</rt></ruby>で<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>殺菌<rt>さっきん</rt></ruby>します。"
     ]
    },
    {
     "h": "5. <ruby>施設<rt>しせつ</rt></ruby><ruby>管理<rt>かんり</rt></ruby>",
     "items": [
      "<ruby>空調設備<rt>くうちょうせつび</rt></ruby>、<ruby>機器<rt>きき</rt></ruby>、<ruby>什器備品<rt>じゅうきびひん</rt></ruby>、<ruby>内装<rt>ないそう</rt></ruby>などに<ruby>不備<rt>ふび</rt></ruby>がないか<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>見<rt>み</rt></ruby>つけたらすぐに<ruby>施設<rt>しせつ</rt></ruby><ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>します。",
      "<ruby>手<rt>て</rt></ruby>すりやスロープなどのリクエストは<ruby>記録<rt>きろく</rt></ruby>して、<ruby>施設<rt>しせつ</rt></ruby><ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>改善<rt>かいぜん</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>します。",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>えない<ruby>場所<rt>ばしょ</rt></ruby>も<ruby>整理整頓<rt>せいりせいとん</rt></ruby>して、<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>職場<rt>しょくば</rt></ruby>にします。",
      "ユニバーサルデザイン：<ruby>年齢<rt>ねんれい</rt></ruby>・<ruby>性別<rt>せいべつ</rt></ruby>・<ruby>障害<rt>しょうがい</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>などに<ruby>関係<rt>かんけい</rt></ruby>なく、だれでも<ruby>使<rt>つか</rt></ruby>いやすい<ruby>設計<rt>せっけい</rt></ruby>です。"
     ]
    },
    {
     "h": "6. <ruby>環境<rt>かんきょう</rt></ruby><ruby>対応<rt>たいおう</rt></ruby>（SDGs）",
     "items": [
      "<ruby>節電<rt>せつでん</rt></ruby>・<ruby>節水<rt>せっすい</rt></ruby>などの<ruby>省<rt>しょう</rt></ruby>エネルギーに<ruby>努<rt>つと</rt></ruby>めます。",
      "<ruby>紙<rt>かみ</rt></ruby>のむだ<ruby>使<rt>づか</rt></ruby>いをなくし、ゴミは<ruby>分別<rt>ぶんべつ</rt></ruby>します。",
      "リサイクルや<ruby>資源<rt>しげん</rt></ruby>の<ruby>節約<rt>せつやく</rt></ruby>について、<ruby>上司<rt>じょうし</rt></ruby>や<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>提案<rt>ていあん</rt></ruby>します。"
     ]
    }
   ],
   "vocab": [
    {
     "jp": "<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>",
     "r": "ひなんくんれん",
     "tp": "避難訓練",
     "en": "evacuation drill"
    },
    {
     "jp": "<ruby>消火器<rt>しょうかき</rt></ruby>",
     "r": "しょうかき",
     "tp": "消火器",
     "en": "fire extinguisher"
    },
    {
     "jp": "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "r": "ひじょうぐち",
     "tp": "非常口",
     "en": "emergency exit"
    },
    {
     "jp": "<ruby>2方向避難<rt>にほうこうひなん</rt></ruby>",
     "r": "にほうこうひなん",
     "tp": "2方向避難",
     "en": "two-direction evacuation"
    },
    {
     "jp": "<ruby>急病人<rt>きゅうびょうにん</rt></ruby>",
     "r": "きゅうびょうにん",
     "tp": "急病人",
     "en": "suddenly ill person"
    },
    {
     "jp": "<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>",
     "r": "きゅうきゅうしゃ",
     "tp": "救急車",
     "en": "ambulance"
    },
    {
     "jp": "<ruby>不審物<rt>ふしんぶつ</rt></ruby>",
     "r": "ふしんぶつ",
     "tp": "不審物",
     "en": "suspicious object"
    },
    {
     "jp": "<ruby>自動火災報知設備<rt>じどうかさいほうちせつび</rt></ruby>",
     "r": "じどうかさいほうちせつび",
     "tp": "自動火災報知設備",
     "en": "automatic fire alarm system"
    },
    {
     "jp": "<ruby>初期消火<rt>しょきしょうか</rt></ruby>",
     "r": "しょきしょうか",
     "tp": "初期消火",
     "en": "initial fire fighting"
    },
    {
     "jp": "<ruby>盲導犬<rt>もうどうけん</rt></ruby>",
     "r": "もうどうけん",
     "tp": "盲導犬",
     "en": "guide dog"
    },
    {
     "jp": "<ruby>吐瀉物<rt>としゃぶつ</rt></ruby>",
     "r": "としゃぶつ",
     "tp": "吐瀉物",
     "en": "vomit"
    },
    {
     "jp": "<ruby>次亜塩素酸<rt>じあえんそさん</rt></ruby>ナトリウム",
     "r": "じあえんそさんなとりうむ",
     "tp": "次亜塩素酸ナトリウム",
     "en": "sodium hypochlorite (bleach)"
    },
    {
     "jp": "<ruby>衛生管理<rt>えいせいかんり</rt></ruby>",
     "r": "えいせいかんり",
     "tp": "衛生管理",
     "en": "hygiene management"
    },
    {
     "jp": "<ruby>二枚貝<rt>にまいがい</rt></ruby>",
     "r": "にまいがい",
     "tp": "二枚貝",
     "en": "bivalve shellfish (e.g. oysters)"
    },
    {
     "jp": "<ruby>殺菌<rt>さっきん</rt></ruby>",
     "r": "さっきん",
     "tp": "殺菌",
     "en": "sterilization"
    },
    {
     "jp": "<ruby>什器備品<rt>じゅうきびひん</rt></ruby>",
     "r": "じゅうきびひん",
     "tp": "什器備品",
     "en": "fixtures and equipment"
    },
    {
     "jp": "<ruby>省<rt>しょう</rt></ruby>エネルギー",
     "r": "しょうえねるぎー",
     "tp": "省エネルギー",
     "en": "energy saving"
    },
    {
     "jp": "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "r": "ぶんべつ",
     "tp": "分別",
     "en": "sorting (garbage)"
    }
   ],
   "quiz": [
    {
     "q": "<ruby>急病人<rt>きゅうびょうにん</rt></ruby>のために<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>なとき、どこに<ruby>連絡<rt>れんらく</rt></ruby>しますか。",
     "o": [
      "<ruby>警察<rt>けいさつ</rt></ruby>（110<ruby>番<rt>ばん</rt></ruby>）",
      "<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>",
      "<ruby>保健所<rt>ほけんじょ</rt></ruby>",
      "<ruby>消防署<rt>しょうぼうしょ</rt></ruby>（119<ruby>番<rt>ばん</rt></ruby>）"
     ],
     "a": 3,
     "e": "<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>は<ruby>消防署<rt>しょうぼうしょ</rt></ruby>（119<ruby>番<rt>ばん</rt></ruby>）に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>要請<rt>ようせい</rt></ruby>します。"
    },
    {
     "q": "119<ruby>番<rt>ばん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>するとき、<ruby>伝<rt>つた</rt></ruby>えることとして<ruby>大切<rt>たいせつ</rt></ruby>なのはどれですか。",
     "o": [
      "<ruby>明日<rt>あした</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>",
      "ホテルの<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>",
      "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>趣味<rt>しゅみ</rt></ruby>",
      "<ruby>急病人<rt>きゅうびょうにん</rt></ruby>の<ruby>症状<rt>しょうじょう</rt></ruby>・<ruby>年齢<rt>ねんれい</rt></ruby>・<ruby>性別<rt>せいべつ</rt></ruby>など"
     ],
     "a": 3,
     "e": "<ruby>症状<rt>しょうじょう</rt></ruby>や<ruby>年齢<rt>ねんれい</rt></ruby>、<ruby>性別<rt>せいべつ</rt></ruby>などをできるだけくわしく<ruby>伝<rt>つた</rt></ruby>えます。"
    },
    {
     "q": "「<ruby>2方向避難<rt>にほうこうひなん</rt></ruby>」とは<ruby>何<rt>なん</rt></ruby>ですか。",
     "o": [
      "2<ruby>回<rt>かい</rt></ruby><ruby>避難訓練<rt>ひなんくんれん</rt></ruby>をすること",
      "2<ruby>階<rt>かい</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>すること",
      "2つの<ruby>方向<rt>ほうこう</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>できること",
      "2<ruby>人<rt>り</rt></ruby>で<ruby>避難<rt>ひなん</rt></ruby>すること"
     ],
     "a": 2,
     "e": "<ruby>非常口<rt>ひじょうぐち</rt></ruby>と<ruby>非常通路<rt>ひじょうつうろ</rt></ruby>が2つの<ruby>方向<rt>ほうこう</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby>できるか<ruby>確認<rt>かくにん</rt></ruby>します。"
    },
    {
     "q": "<ruby>旅館<rt>りょかん</rt></ruby>・ホテルの<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>は、<ruby>年<rt>ねん</rt></ruby>に<ruby>何<rt>なん</rt></ruby><ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>必要<rt>ひつよう</rt></ruby>ですか。",
     "o": [
      "2<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "10<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "1<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "5<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>"
     ],
     "a": 0,
     "e": "<ruby>年<rt>ねん</rt></ruby>に2<ruby>回<rt>かい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>、<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>を<ruby>実施<rt>じっし</rt></ruby>しなければなりません。"
    },
    {
     "q": "<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>をつくる3つの<ruby>訓練<rt>くんれん</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しい<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせはどれですか。",
     "o": [
      "<ruby>消火<rt>しょうか</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>避難訓練<rt>ひなんくんれん</rt></ruby>・<ruby>通報訓練<rt>つうほうくんれん</rt></ruby>",
      "<ruby>運転<rt>うんてん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>水泳<rt>すいえい</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>登山<rt>とざん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>",
      "<ruby>調理<rt>ちょうり</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>清掃<rt>せいそう</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>接客<rt>せっきゃく</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>",
      "<ruby>会計<rt>かいけい</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>電話<rt>でんわ</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>・<ruby>予約<rt>よやく</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>"
     ],
     "a": 0,
     "e": "<ruby>消防訓練<rt>しょうぼうくんれん</rt></ruby>は<ruby>消火<rt>しょうか</rt></ruby>・<ruby>避難<rt>ひなん</rt></ruby>・<ruby>通報訓練<rt>つうほうくんれん</rt></ruby>から<ruby>成<rt>な</rt></ruby>り<ruby>立<rt>た</rt></ruby>ちます。"
    },
    {
     "q": "<ruby>非常<rt>ひじょう</rt></ruby>ドアの<ruby>近<rt>ちか</rt></ruby>くについて、<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>荷物<rt>にもつ</rt></ruby><ruby>置<rt>お</rt></ruby>き<ruby>場<rt>ば</rt></ruby>に<ruby>使<rt>つか</rt></ruby>ってよい",
      "カギをかけておく",
      "かくしておく",
      "<ruby>決<rt>けっ</rt></ruby>して<ruby>物<rt>もの</rt></ruby>を<ruby>置<rt>お</rt></ruby>いてはいけない"
     ],
     "a": 3,
     "e": "<ruby>非常<rt>ひじょう</rt></ruby>ドアは<ruby>延焼<rt>えんしょう</rt></ruby>を<ruby>止<rt>と</rt></ruby>めるので、<ruby>近<rt>ちか</rt></ruby>くに<ruby>物<rt>もの</rt></ruby>を<ruby>置<rt>お</rt></ruby>いてはいけません。"
    },
    {
     "q": "<ruby>自動火災報知設備<rt>じどうかさいほうちせつび</rt></ruby>について<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "<ruby>夜<rt>よる</rt></ruby>だけ<ruby>動<rt>うご</rt></ruby>かす",
      "<ruby>大<rt>おお</rt></ruby>きなホテルだけ<ruby>必要<rt>ひつよう</rt></ruby>",
      "すべての<ruby>旅館<rt>りょかん</rt></ruby>・ホテルに<ruby>設置<rt>せっち</rt></ruby><ruby>義務<rt>ぎむ</rt></ruby>がある",
      "<ruby>設置<rt>せっち</rt></ruby>は<ruby>自由<rt>じゆう</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>全<rt>すべ</rt></ruby>ての<ruby>旅館<rt>りょかん</rt></ruby>・ホテルで<ruby>設置<rt>せっち</rt></ruby><ruby>義務<rt>ぎむ</rt></ruby>があり、24<ruby>時間<rt>じかん</rt></ruby><ruby>監視<rt>かんし</rt></ruby>します。"
    },
    {
     "q": "<ruby>顧客<rt>こきゃく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>のあつかいで、してはいけないことはどれですか。",
     "o": [
      "ノートパソコンにコピーして<ruby>家<rt>いえ</rt></ruby>に<ruby>持<rt>も</rt></ruby>ち<ruby>帰<rt>かえ</rt></ruby>る",
      "<ruby>社内<rt>しゃない</rt></ruby>で<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>する",
      "<ruby>外<rt>そと</rt></ruby>にもらさない",
      "セキュリティを<ruby>強化<rt>きょうか</rt></ruby>する"
     ],
     "a": 0,
     "e": "<ruby>顧客<rt>こきゃく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>家<rt>いえ</rt></ruby>に<ruby>持<rt>も</rt></ruby>ち<ruby>帰<rt>かえ</rt></ruby>ってはいけません。"
    },
    {
     "q": "<ruby>目<rt>め</rt></ruby>の<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>なお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>盲導犬<rt>もうどうけん</rt></ruby>を<ruby>連<rt>つ</rt></ruby>れて<ruby>来<rt>き</rt></ruby>たとき、<ruby>正<rt>ただ</rt></ruby>しい<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>動物<rt>どうぶつ</rt></ruby>は<ruby>断<rt>ことわ</rt></ruby>る",
      "<ruby>別<rt>べつ</rt></ruby>のホテルを<ruby>紹介<rt>しょうかい</rt></ruby>する",
      "<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れて、<ruby>必要<rt>ひつよう</rt></ruby>なサポートを<ruby>確認<rt>かくにん</rt></ruby>する",
      "<ruby>外<rt>そと</rt></ruby>につないでもらう"
     ],
     "a": 2,
     "e": "<ruby>盲導犬<rt>もうどうけん</rt></ruby>の<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れを<ruby>断<rt>ことわ</rt></ruby>ってはいけません。"
    },
    {
     "q": "<ruby>消火器<rt>しょうかき</rt></ruby>による<ruby>初期消火<rt>しょきしょうか</rt></ruby>ができる<ruby>目安<rt>めやす</rt></ruby>はどれですか。",
     "o": [
      "<ruby>建物<rt>たてもの</rt></ruby><ruby>全体<rt>ぜんたい</rt></ruby>が<ruby>燃<rt>も</rt></ruby>えるまで",
      "<ruby>天井<rt>てんじょう</rt></ruby>に<ruby>火<rt>ひ</rt></ruby>が<ruby>移<rt>うつ</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>まで",
      "<ruby>煙<rt>けむり</rt></ruby>が<ruby>出<rt>で</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>だけ",
      "いつでも<ruby>消<rt>け</rt></ruby>せる"
     ],
     "a": 1,
     "e": "<ruby>天井<rt>てんじょう</rt></ruby>に<ruby>火<rt>ひ</rt></ruby>が<ruby>移<rt>うつ</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>までが<ruby>目安<rt>めやす</rt></ruby>です。それ<ruby>以降<rt>いこう</rt></ruby>は<ruby>屋内消火設備<rt>おくないしょうかせつび</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います。"
    },
    {
     "q": "<ruby>火災<rt>かさい</rt></ruby>や<ruby>地震<rt>じしん</rt></ruby>のときの<ruby>避難<rt>ひなん</rt></ruby>で、<ruby>正<rt>ただ</rt></ruby>しいものはどれですか。",
     "o": [
      "エレベーターで<ruby>早<rt>はや</rt></ruby>く<ruby>逃<rt>に</rt></ruby>げる",
      "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>持<rt>も</rt></ruby>って<ruby>逃<rt>に</rt></ruby>げる",
      "<ruby>部屋<rt>へや</rt></ruby>で<ruby>待<rt>ま</rt></ruby>つ",
      "エレベーターを<ruby>使<rt>つか</rt></ruby>わず<ruby>非常階段<rt>ひじょうかいだん</rt></ruby>を<ruby>使<rt>つか</rt></ruby>う"
     ],
     "a": 3,
     "e": "<ruby>絶対<rt>ぜったい</rt></ruby>にエレベーターを<ruby>使用<rt>しよう</rt></ruby>しません。"
    },
    {
     "q": "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>の「<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>い」にふくまれる<ruby>発熱<rt>はつねつ</rt></ruby>は<ruby>何<rt>なん</rt></ruby><ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>ですか。",
     "o": [
      "36<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "40<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "37.5<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>",
      "39<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>"
     ],
     "a": 2,
     "e": "<ruby>発熱<rt>はつねつ</rt></ruby>は37.5<ruby>度<rt>ど</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>を<ruby>言<rt>い</rt></ruby>います。"
    },
    {
     "q": "<ruby>出勤<rt>しゅっきん</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>体調<rt>たいちょう</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いときは、どうしますか。",
     "o": [
      "<ruby>何<rt>なに</rt></ruby>も<ruby>言<rt>い</rt></ruby>わずに<ruby>休<rt>やす</rt></ruby>む",
      "がまんして<ruby>出勤<rt>しゅっきん</rt></ruby>する",
      "<ruby>上司<rt>じょうし</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>して<ruby>休<rt>やす</rt></ruby>む",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>える"
     ],
     "a": 2,
     "e": "<ruby>上司<rt>じょうし</rt></ruby>にその<ruby>旨<rt>むね</rt></ruby>を<ruby>連絡<rt>れんらく</rt></ruby>し、<ruby>休<rt>やす</rt></ruby>みをとります。"
    },
    {
     "q": "<ruby>館内<rt>かんない</rt></ruby>に<ruby>不審物<rt>ふしんぶつ</rt></ruby>があった<ruby>場合<rt>ばあい</rt></ruby>、<ruby>正<rt>ただ</rt></ruby>しい<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "o": [
      "<ruby>一人<rt>ひとり</rt></ruby>ではなく<ruby>複数人<rt>ふくすうにん</rt></ruby>で<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>必要<rt>ひつよう</rt></ruby>なら<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>通報<rt>つうほう</rt></ruby>する",
      "お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>調<rt>しら</rt></ruby>べてもらう",
      "<ruby>無視<rt>むし</rt></ruby>する",
      "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>持<rt>も</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>げて<ruby>捨<rt>す</rt></ruby>てる"
     ],
     "a": 0,
     "e": "<ruby>複数人<rt>ふくすうにん</rt></ruby>で<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>必要<rt>ひつよう</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じて<ruby>警察<rt>けいさつ</rt></ruby>に<ruby>通報<rt>つうほう</rt></ruby>します。"
    },
    {
     "q": "<ruby>館内<rt>かんない</rt></ruby>に<ruby>吐瀉物<rt>としゃぶつ</rt></ruby>があったとき、まず<ruby>何<rt>なに</rt></ruby>を<ruby>疑<rt>うたが</rt></ruby>いますか。",
     "o": [
      "<ruby>花粉<rt>かふん</rt></ruby>",
      "ノロウイルス",
      "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
      "<ruby>熱中<rt>ねっちゅう</rt></ruby><ruby>症<rt>しょう</rt></ruby>"
     ],
     "a": 1,
     "e": "まずノロウイルスを<ruby>疑<rt>うたが</rt></ruby>い、<ruby>次亜塩素酸<rt>じあえんそさん</rt></ruby>ナトリウムで<ruby>消毒<rt>しょうどく</rt></ruby>します。"
    },
    {
     "q": "<ruby>冷蔵<rt>れいぞう</rt></ruby><ruby>庫<rt>こ</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>はいつも<ruby>何<rt>なん</rt></ruby><ruby>度<rt>ど</rt></ruby>に<ruby>保<rt>たも</rt></ruby>ちますか。",
     "o": [
      "10〜15℃",
      "2〜5℃",
      "20℃",
      "－18℃"
     ],
     "a": 1,
     "e": "<ruby>冷蔵<rt>れいぞう</rt></ruby><ruby>庫<rt>こ</rt></ruby>は<ruby>常<rt>つね</rt></ruby>に2〜5℃を<ruby>維持<rt>いじ</rt></ruby>します。"
    },
    {
     "q": "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby><ruby>予防<rt>よぼう</rt></ruby>の<ruby>三原則<rt>さんげんそく</rt></ruby>はどれですか。",
     "o": [
      "<ruby>洗<rt>あら</rt></ruby>う・<ruby>切<rt>き</rt></ruby>る・<ruby>焼<rt>や</rt></ruby>く",
      "つけない・<ruby>増<rt>ふ</rt></ruby>やさない・やっつける",
      "<ruby>見<rt>み</rt></ruby>ない・<ruby>聞<rt>き</rt></ruby>かない・<ruby>言<rt>い</rt></ruby>わない",
      "<ruby>買<rt>か</rt></ruby>う・<ruby>使<rt>つか</rt></ruby>う・<ruby>捨<rt>す</rt></ruby>てる"
     ],
     "a": 1,
     "e": "<ruby>細菌<rt>さいきん</rt></ruby>やウイルスを「つけない」「<ruby>増<rt>ふ</rt></ruby>やさない」「やっつける」です。"
    },
    {
     "q": "カキなどの<ruby>二枚貝<rt>にまいがい</rt></ruby>が<ruby>原因<rt>げんいん</rt></ruby>になりやすいものはどれですか。",
     "o": [
      "サルモネラ<ruby>菌<rt>きん</rt></ruby>",
      "ノロウイルス",
      "O157",
      "カビ"
     ],
     "a": 1,
     "e": "<ruby>二枚貝<rt>にまいがい</rt></ruby>はノロウイルス、<ruby>卵<rt>たまご</rt></ruby>はサルモネラ<ruby>菌<rt>きん</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い<ruby>原因<rt>げんいん</rt></ruby>です。"
    },
    {
     "q": "<ruby>温泉<rt>おんせん</rt></ruby>を<ruby>循環<rt>じゅんかん</rt></ruby>して<ruby>利用<rt>りよう</rt></ruby>する<ruby>場合<rt>ばあい</rt></ruby>、どうしますか。",
     "o": [
      "<ruby>塩素<rt>えんそ</rt></ruby>で<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>殺菌<rt>さっきん</rt></ruby>する",
      "<ruby>年<rt>ねん</rt></ruby>に1<ruby>回<rt>かい</rt></ruby>だけ<ruby>掃除<rt>そうじ</rt></ruby>する",
      "<ruby>水<rt>みず</rt></ruby>を<ruby>足<rt>た</rt></ruby>すだけ",
      "お<ruby>湯<rt>ゆ</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>を<ruby>下<rt>さ</rt></ruby>げる"
     ],
     "a": 0,
     "e": "<ruby>塩素<rt>えんそ</rt></ruby>を<ruby>使用<rt>しよう</rt></ruby>して<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>殺菌<rt>さっきん</rt></ruby>します。"
    },
    {
     "q": "<ruby>年齢<rt>ねんれい</rt></ruby>や<ruby>性別<rt>せいべつ</rt></ruby>、<ruby>障害<rt>しょうがい</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>に<ruby>関係<rt>かんけい</rt></ruby>なく、だれでも<ruby>使<rt>つか</rt></ruby>いやすい<ruby>設計<rt>せっけい</rt></ruby>を<ruby>何<rt>なん</rt></ruby>と<ruby>言<rt>い</rt></ruby>いますか。",
     "o": [
      "ブランディング",
      "レベニューマネジメント",
      "ダイナミックプライシング",
      "ユニバーサルデザイン"
     ],
     "a": 3,
     "e": "<ruby>誰<rt>だれ</rt></ruby>でも<ruby>利用<rt>りよう</rt></ruby>しやすい<ruby>設計<rt>せっけい</rt></ruby>はユニバーサルデザインです。"
    }
   ]
  }
 ],
 "glossary": [
  {
   "id": "g97",
   "t": "ADR",
   "tp": "ADR",
   "r": "ADR",
   "d": "Average Daily Rateの<ruby>略語<rt>りゃくご</rt></ruby>で、<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>一室<rt>いっしつ</rt></ruby>あたりの<ruby>平均<rt>へいきん</rt></ruby><ruby>販売<rt>はんばい</rt></ruby><ruby>単価<rt>たんか</rt></ruby>のこと。<ruby>宿泊<rt>しゅくはく</rt></ruby>による<ruby>売<rt>う</rt></ruby>り<ruby>上<rt>あ</rt></ruby>げ<ruby>合計<rt>ごうけい</rt></ruby><ruby>額<rt>がく</rt></ruby>÷<ruby>稼働<rt>かどう</rt></ruby>している<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>で<ruby>算出<rt>さんしゅつ</rt></ruby>。",
   "dp": "Average Daily Rateの略語で、客室一室あたりの平均販売単価のこと。宿泊による売り上げ合計額÷稼働している客室数で算出。",
   "en": "ADR (Average Daily Rate) — average revenue per occupied room = room sales ÷ rooms sold.",
   "c": "marketing"
  },
  {
   "id": "g99",
   "t": "FIT",
   "tp": "FIT",
   "r": "FIT",
   "d": "Free Independent Travelerの<ruby>略語<rt>りゃくご</rt></ruby>であり、<ruby>自由<rt>じゆう</rt></ruby>な<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>のこと。",
   "dp": "Free Independent Travelerの略語であり、自由な個人旅行者のこと。",
   "en": "FIT (Free Independent Traveler) — a person who travels independently, not in a tour group.",
   "c": "marketing"
  },
  {
   "id": "g102",
   "t": "KPI",
   "tp": "KPI",
   "r": "KPI",
   "d": "Key Performance Indicatorの<ruby>略語<rt>りゃくご</rt></ruby>であり、<ruby>組織<rt>そしき</rt></ruby>の<ruby>目標<rt>もくひょう</rt></ruby>を<ruby>達成<rt>たっせい</rt></ruby>するための<ruby>重要<rt>じゅうよう</rt></ruby>な<ruby>業績<rt>ぎょうせき</rt></ruby><ruby>評価<rt>ひょうか</rt></ruby>の<ruby>指標<rt>しひょう</rt></ruby>のこと。",
   "dp": "Key Performance Indicatorの略語であり、組織の目標を達成するための重要な業績評価の指標のこと。",
   "en": "KPI (Key Performance Indicator) — an important number used to measure performance toward goals.",
   "c": "marketing"
  },
  {
   "id": "g103",
   "t": "OCC",
   "tp": "OCC",
   "r": "OCC",
   "d": "Occupancy Rateの<ruby>略語<rt>りゃくご</rt></ruby>で、<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>の<ruby>稼働<rt>かどう</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>す<ruby>値<rt>あたい</rt></ruby>のこと。<ruby>予約室数<rt>よやくしつすう</rt></ruby>÷<ruby>総室数<rt>そうしつすう</rt></ruby>×100で<ruby>算出<rt>さんしゅつ</rt></ruby>。",
   "dp": "Occupancy Rateの略語で、宿泊施設の部屋の稼働状況を表す値のこと。予約室数÷総室数×100で算出。",
   "en": "OCC (Occupancy Rate) — rooms sold ÷ total rooms × 100.",
   "c": "marketing"
  },
  {
   "id": "g104",
   "t": "OTA",
   "tp": "OTA",
   "r": "OTA",
   "d": "Online Travel Agentの<ruby>略語<rt>りゃくご</rt></ruby>で、インターネットを<ruby>介<rt>かい</rt></ruby>して<ruby>旅行<rt>りょこう</rt></ruby><ruby>商品<rt>しょうひん</rt></ruby>やサービスを<ruby>提供<rt>ていきょう</rt></ruby>するオンライン<ruby>旅行<rt>りょこう</rt></ruby><ruby>代理<rt>だいり</rt></ruby><ruby>店<rt>てん</rt></ruby>のこと。",
   "dp": "Online Travel Agentの略語で、インターネットを介して旅行商品やサービスを提供するオンライン旅行代理店のこと。",
   "en": "OTA (Online Travel Agent) — an online travel agency for booking hotels, flights, tours, etc.",
   "c": "marketing"
  },
  {
   "id": "g105",
   "t": "PMS",
   "tp": "PMS",
   "r": "PMS",
   "d": "Property Management Systemの<ruby>略<rt>りゃく</rt></ruby>で、<ruby>予約管理<rt>よやくかんり</rt></ruby>、フロント<ruby>管理<rt>かんり</rt></ruby>、<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>管理<rt>かんり</rt></ruby>、ゲスト<ruby>情報<rt>じょうほう</rt></ruby>、<ruby>会計<rt>かいけい</rt></ruby><ruby>管理<rt>かんり</rt></ruby>などホテル<ruby>運営<rt>うんえい</rt></ruby>を<ruby>効率<rt>こうりつ</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>するためのソフトウェアのこと。",
   "dp": "Property Management Systemの略で、予約管理、フロント管理、客室管理、ゲスト情報、会計管理などホテル運営を効率的に管理するためのソフトウェアのこと。",
   "en": "PMS (Property Management System) — hotel software for reservations, front desk, rooms, guest data and accounting.",
   "c": "front"
  },
  {
   "id": "g106",
   "t": "RevPAR",
   "tp": "RevPAR",
   "r": "RevPAR",
   "d": "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>客室<rt>きゃくしつ</rt></ruby>1<ruby>室<rt>しつ</rt></ruby>あたりの<ruby>収益<rt>しゅうえき</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>す<ruby>値<rt>あたい</rt></ruby>のこと。<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>（OCC）×<ruby>客室平均単価<rt>きゃくしつへいきんたんか</rt></ruby>（ADR）で<ruby>算出<rt>さんしゅつ</rt></ruby>。",
   "dp": "販売可能な客室1室あたりの収益を表す値のこと。客室稼働率（OCC）×客室平均単価（ADR）で算出。",
   "en": "RevPAR (Revenue Per Available Room) — OCC × ADR.",
   "c": "marketing"
  },
  {
   "id": "g107",
   "t": "SEO",
   "tp": "SEO",
   "r": "SEO",
   "d": "<ruby>検索<rt>けんさく</rt></ruby>エンジンの<ruby>検索<rt>けんさく</rt></ruby><ruby>結果<rt>けっか</rt></ruby>において、<ruby>特定<rt>とくてい</rt></ruby>のウェブサイトが<ruby>上位<rt>じょうい</rt></ruby>に<ruby>表示<rt>ひょうじ</rt></ruby>されるよう、ウェブサイトの<ruby>構成<rt>こうせい</rt></ruby>や<ruby>記述<rt>きじゅつ</rt></ruby>などを<ruby>調整<rt>ちょうせい</rt></ruby>すること。",
   "dp": "検索エンジンの検索結果において、特定のウェブサイトが上位に表示されるよう、ウェブサイトの構成や記述などを調整すること。",
   "en": "SEO (Search Engine Optimization) — improving a website so it ranks higher in search engines.",
   "c": "marketing"
  },
  {
   "id": "g108",
   "t": "VIP",
   "tp": "VIP",
   "r": "VIP",
   "d": "Very Important Personの<ruby>略語<rt>りゃくご</rt></ruby>であり、<ruby>特別<rt>とくべつ</rt></ruby>な<ruby>重要<rt>じゅうよう</rt></ruby><ruby>人物<rt>じんぶつ</rt></ruby>や<ruby>顧客<rt>こきゃく</rt></ruby>のこと。",
   "dp": "Very Important Personの略語であり、特別な重要人物や顧客のこと。",
   "en": "VIP (Very Important Person) — a specially important guest who gets special treatment.",
   "c": "front"
  },
  {
   "id": "g0",
   "t": "<ruby>預<rt>あずか</rt></ruby>り<ruby>金<rt>きん</rt></ruby>",
   "tp": "預り金",
   "r": "あずかりきん",
   "d": "サービスの<ruby>利用<rt>りよう</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>するために<ruby>支払<rt>しはら</rt></ruby>われる<ruby>金額<rt>きんがく</rt></ruby>のこと。デポジットのこと。",
   "dp": "サービスの利用を保証するために支払われる金額のこと。デポジットのこと。",
   "en": "Deposit — an upfront payment made by a guest to secure a reservation and cover possible damages or extra charges.",
   "c": "front"
  },
  {
   "id": "g1",
   "t": "アップセル<ruby>戦略<rt>せんりゃく</rt></ruby>",
   "tp": "アップセル戦略",
   "r": "あっぷせるせんりゃく",
   "d": "<ruby>既存<rt>きそん</rt></ruby>の<ruby>顧客<rt>こきゃく</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して、より<ruby>高価<rt>こうか</rt></ruby>な<ruby>商品<rt>しょうひん</rt></ruby>やサービスを<ruby>購入<rt>こうにゅう</rt></ruby>してもらうことを<ruby>目指<rt>めざ</rt></ruby>すマーケティング<ruby>手法<rt>しゅほう</rt></ruby>のこと。",
   "dp": "既存の顧客に対して、より高価な商品やサービスを購入してもらうことを目指すマーケティング手法のこと。",
   "en": "Upselling strategy — encouraging a customer to buy a more premium version of the product or service.",
   "c": "marketing"
  },
  {
   "id": "g2",
   "t": "アラカルト",
   "tp": "アラカルト",
   "r": "あらかると",
   "d": "メニューから<ruby>個々<rt>ここ</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>を<ruby>選<rt>えら</rt></ruby>んで<ruby>注文<rt>ちゅうもん</rt></ruby>するスタイルのこと。",
   "dp": "メニューから個々の料理を選んで注文するスタイルのこと。",
   "en": "À la carte — ordering individual dishes from the menu instead of a set meal.",
   "c": "restaurant"
  },
  {
   "id": "g4",
   "t": "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
   "tp": "一汁三菜",
   "r": "いちじゅうさんさい",
   "d": "ご<ruby>飯<rt>はん</rt></ruby>、<ruby>汁<rt>しる</rt></ruby>、3つの<ruby>菜<rt>さい</rt></ruby>（おかず）を<ruby>組<rt>く</rt></ruby>み<ruby>合<rt>あ</rt></ruby>わせたメニューのこと。",
   "dp": "ご飯、汁、3つの菜（おかず）を組み合わせたメニューのこと。",
   "en": "Ichiju-sansai — 'one soup, three dishes': rice, soup and three side dishes, the basic Japanese meal style.",
   "c": "restaurant"
  },
  {
   "id": "g3",
   "t": "1<ruby>泊<rt>ぱく</rt></ruby>2<ruby>食<rt>しょく</rt></ruby>",
   "tp": "1泊2食",
   "r": "いっぱくにしょく",
   "d": "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>が<ruby>含<rt>ふく</rt></ruby>まれている<ruby>宿泊<rt>しゅくはく</rt></ruby>プランのこと。",
   "dp": "宿泊料金の中に夕食と朝食が含まれている宿泊プランのこと。",
   "en": "One night with two meals — a plan that includes dinner and breakfast.",
   "c": "marketing"
  },
  {
   "id": "g6",
   "t": "インバウンド",
   "tp": "インバウンド",
   "r": "いんばうんど",
   "d": "<ruby>外国<rt>がいこく</rt></ruby>から<ruby>訪<rt>おとず</rt></ruby>れる<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>（<ruby>訪日<rt>ほうにち</rt></ruby><ruby>外国人<rt>がいこくじん</rt></ruby><ruby>観光<rt>かんこう</rt></ruby><ruby>客<rt>きゃく</rt></ruby>）を<ruby>対象<rt>たいしょう</rt></ruby>とした<ruby>観光<rt>かんこう</rt></ruby>やビジネス<ruby>活動<rt>かつどう</rt></ruby>のこと。",
   "dp": "外国から訪れる旅行者（訪日外国人観光客）を対象とした観光やビジネス活動のこと。",
   "en": "Inbound — tourism and business aimed at travelers visiting Japan from abroad.",
   "c": "marketing"
  },
  {
   "id": "g5",
   "t": "イールドマネジメント",
   "tp": "イールドマネジメント",
   "r": "いーるどまねじめんと",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>収益<rt>しゅうえき</rt></ruby>を<ruby>最大<rt>さいだい</rt></ruby><ruby>化<rt>か</rt></ruby>する<ruby>販売<rt>はんばい</rt></ruby><ruby>戦略<rt>せんりゃく</rt></ruby>のこと。",
   "dp": "宿泊施設の収益を最大化する販売戦略のこと。",
   "en": "Yield management — a sales strategy to maximize revenue (right room, right guest, right price, right time).",
   "c": "marketing"
  },
  {
   "id": "g8",
   "t": "ウェルカムドリンク",
   "tp": "ウェルカムドリンク",
   "r": "うぇるかむどりんく",
   "d": "レストランのコースの<ruby>最初<rt>さいしょ</rt></ruby>などに<ruby>提供<rt>ていきょう</rt></ruby>する<ruby>歓迎<rt>かんげい</rt></ruby>の<ruby>意<rt>い</rt></ruby>を<ruby>示<rt>しめ</rt></ruby>す<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>のこと。",
   "dp": "レストランのコースの最初などに提供する歓迎の意を示す飲み物のこと。",
   "en": "Welcome drink — a complimentary drink served to show hospitality, often at the start of a meal or stay.",
   "c": "restaurant"
  },
  {
   "id": "g9",
   "t": "ウォークイン",
   "tp": "ウォークイン",
   "r": "うぉーくいん",
   "d": "<ruby>事前<rt>じぜん</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>なしに<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>に<ruby>訪<rt>おとず</rt></ruby>れてサービスを<ruby>利用<rt>りよう</rt></ruby>すること。",
   "dp": "事前の予約なしに直接宿泊施設に訪れてサービスを利用すること。",
   "en": "Walk-in — arriving at a hotel and asking to stay without a prior reservation.",
   "c": "front"
  },
  {
   "id": "g10",
   "t": "<ruby>営業許可<rt>えいぎょうきょか</rt></ruby>",
   "tp": "営業許可",
   "r": "えいぎょうきょか",
   "d": "<ruby>旅館<rt>りょかん</rt></ruby>、ホテルを<ruby>営業<rt>えいぎょう</rt></ruby>するために<ruby>旅館業法<rt>りょかんぎょうほう</rt></ruby>に<ruby>基<rt>もと</rt></ruby>づき<ruby>保健所<rt>ほけんじょ</rt></ruby>から<ruby>取得<rt>しゅとく</rt></ruby>する<ruby>必要<rt>ひつよう</rt></ruby>があるもの。",
   "dp": "旅館、ホテルを営業するために旅館業法に基づき保健所から取得する必要があるもの。",
   "en": "Business permit — required under the Hotel Business Act, obtained from the Public Health Center; the facility must meet hygiene, fire and evacuation standards.",
   "c": "general"
  },
  {
   "id": "g11",
   "t": "<ruby>衛生<rt>えいせい</rt></ruby>",
   "tp": "衛生",
   "r": "えいせい",
   "d": "<ruby>清潔<rt>せいけつ</rt></ruby>（きれいな<ruby>状態<rt>じょうたい</rt></ruby>）を<ruby>保<rt>たも</rt></ruby>つこと。",
   "dp": "清潔（きれいな状態）を保つこと。",
   "en": "Hygiene / sanitation — keeping things clean.",
   "c": "safety"
  },
  {
   "id": "g98",
   "t": "F&amp;Bコントロール",
   "tp": "F&Bコントロール",
   "r": "えふあんどびーこんとろーる",
   "d": "<ruby>食材<rt>しょくざい</rt></ruby>や<ruby>飲料<rt>いんりょう</rt></ruby>のコストを<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>のこと。<ruby>品質<rt>ひんしつ</rt></ruby>、<ruby>仕入<rt>しい</rt></ruby>れの<ruby>量<rt>りょう</rt></ruby>や<ruby>価格<rt>かかく</rt></ruby>、<ruby>在庫<rt>ざいこ</rt></ruby>、<ruby>食品<rt>しょくひん</rt></ruby>ロスを<ruby>管理<rt>かんり</rt></ruby>する。",
   "dp": "食材や飲料のコストを適切に管理する方法のこと。品質、仕入れの量や価格、在庫、食品ロスを管理する。",
   "en": "F&B control — managing food and beverage costs (quality, purchasing, stock, food loss).",
   "c": "restaurant"
  },
  {
   "id": "g100",
   "t": "FL<ruby>率<rt>りつ</rt></ruby>",
   "tp": "FL率",
   "r": "えふえるりつ",
   "d": "<ruby>売上<rt>うりあげ</rt></ruby><ruby>高<rt>だか</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して、<ruby>食材<rt>しょくざい</rt></ruby><ruby>費<rt>ひ</rt></ruby>＋<ruby>人件費<rt>じんけんひ</rt></ruby>が<ruby>占<rt>し</rt></ruby>める<ruby>割合<rt>わりあい</rt></ruby>のこと。",
   "dp": "売上高に対して、食材費＋人件費が占める割合のこと。",
   "en": "FL ratio — (food cost + labor cost) ÷ sales; usually kept at 60% or less.",
   "c": "restaurant"
  },
  {
   "id": "g96",
   "t": "ABC<ruby>分析<rt>ぶんせき</rt></ruby>",
   "tp": "ABC分析",
   "r": "えーびーしーぶんせき",
   "d": "メニューごとに<ruby>売上<rt>うりあげ</rt></ruby>や<ruby>利益<rt>りえき</rt></ruby><ruby>率<rt>りつ</rt></ruby>を<ruby>基<rt>もと</rt></ruby>にランク<ruby>分<rt>わ</rt></ruby>けして<ruby>管理<rt>かんり</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>のこと。どのメニューが<ruby>利益<rt>りえき</rt></ruby>を<ruby>多<rt>おお</rt></ruby>く<ruby>生<rt>う</rt></ruby>み<ruby>出<rt>だ</rt></ruby>しているかを<ruby>明確<rt>めいかく</rt></ruby>にする。",
   "dp": "メニューごとに売上や利益率を基にランク分けして管理する方法のこと。どのメニューが利益を多く生み出しているかを明確にする。",
   "en": "ABC analysis — ranking menu items by sales and profit to see which ones make the most money.",
   "c": "restaurant"
  },
  {
   "id": "g13",
   "t": "おもてなし",
   "tp": "おもてなし",
   "r": "おもてなし",
   "d": "お<ruby>客<rt>きゃく</rt></ruby>さんに<ruby>対<rt>たい</rt></ruby>して<ruby>心<rt>こころ</rt></ruby>をこめてサービスをすること。",
   "dp": "お客さんに対して心をこめてサービスをすること。",
   "en": "Omotenashi — the Japanese approach to wholehearted, attentive hospitality.",
   "c": "general"
  },
  {
   "id": "g12",
   "t": "オーバーブッキング",
   "tp": "オーバーブッキング",
   "r": "おーばーぶっきんぐ",
   "d": "<ruby>一定<rt>いってい</rt></ruby><ruby>程度<rt>ていど</rt></ruby>のキャンセルやノーショーが<ruby>生<rt>しょう</rt></ruby>じることを<ruby>考<rt>かんが</rt></ruby>えて、<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>総<rt>そう</rt></ruby><ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>超<rt>こ</rt></ruby>える<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>け<ruby>入<rt>い</rt></ruby>れる<ruby>戦略<rt>せんりゃく</rt></ruby>のこと。",
   "dp": "一定程度のキャンセルやノーショーが生じることを考えて、宿泊施設の総客室を超える予約を受け入れる戦略のこと。",
   "en": "Overbooking — accepting more reservations than rooms available, to offset expected cancellations and no-shows.",
   "c": "front"
  },
  {
   "id": "g14",
   "t": "オールインクルーシブ",
   "tp": "オールインクルーシブ",
   "r": "おーるいんくるーしぶ",
   "d": "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>全<rt>すべ</rt></ruby>てのサービス<ruby>費用<rt>ひよう</rt></ruby>が<ruby>含<rt>ふく</rt></ruby>まれているプランのこと。",
   "dp": "宿泊料金の中に全てのサービス費用が含まれているプランのこと。",
   "en": "All-inclusive — a plan where the room price includes all services (food, drinks, activities, etc.).",
   "c": "marketing"
  },
  {
   "id": "g16",
   "t": "カスターセット",
   "tp": "カスターセット",
   "r": "かすたーせっと",
   "d": "テーブル<ruby>上<rt>じょう</rt></ruby>の<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>などのセットのこと。",
   "dp": "テーブル上の調味料などのセットのこと。",
   "en": "Caster set / cruet set — the set of condiments placed on a restaurant table.",
   "c": "restaurant"
  },
  {
   "id": "g17",
   "t": "<ruby>換気<rt>かんき</rt></ruby>",
   "tp": "換気",
   "r": "かんき",
   "d": "<ruby>外<rt>そと</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>入<rt>い</rt></ruby>れて<ruby>内部<rt>ないぶ</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>を<ruby>外<rt>そと</rt></ruby>に<ruby>出<rt>だ</rt></ruby>す（<ruby>入<rt>い</rt></ruby>れかえる）こと。",
   "dp": "外の空気を取り入れて内部の空気を外に出す（入れかえる）こと。",
   "en": "Ventilation — replacing stale indoor air with fresh outdoor air.",
   "c": "house"
  },
  {
   "id": "g18",
   "t": "<ruby>観光協会<rt>かんこうきょうかい</rt></ruby>",
   "tp": "観光協会",
   "r": "かんこうきょうかい",
   "d": "<ruby>地域<rt>ちいき</rt></ruby><ruby>内<rt>ない</rt></ruby>の<ruby>観光<rt>かんこう</rt></ruby><ruby>振興<rt>しんこう</rt></ruby>を<ruby>目的<rt>もくてき</rt></ruby>とした<ruby>観光<rt>かんこう</rt></ruby><ruby>事業<rt>じぎょう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>のこと。<ruby>公的<rt>こうてき</rt></ruby>な<ruby>組織<rt>そしき</rt></ruby>である<ruby>場合<rt>ばあい</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い。",
   "dp": "地域内の観光振興を目的とした観光事業者のこと。公的な組織である場合が多い。",
   "en": "Tourism association — a regional (often public) organization that promotes tourism in the area.",
   "c": "marketing"
  },
  {
   "id": "g19",
   "t": "<ruby>館内<rt>かんない</rt></ruby>",
   "tp": "館内",
   "r": "かんない",
   "d": "<ruby>旅館<rt>りょかん</rt></ruby>やホテルの<ruby>施設<rt>しせつ</rt></ruby><ruby>内<rt>ない</rt></ruby>のこと。",
   "dp": "旅館やホテルの施設内のこと。",
   "en": "Inside the building — inside the facilities of an inn or hotel.",
   "c": "general"
  },
  {
   "id": "g20",
   "t": "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
   "tp": "館内利用",
   "r": "かんないりよう",
   "d": "お<ruby>客様<rt>きゃくさま</rt></ruby>がご<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>以外<rt>いがい</rt></ruby>の<ruby>館内<rt>かんない</rt></ruby>で<ruby>利用<rt>りよう</rt></ruby>したサービス（プランに<ruby>含<rt>ふく</rt></ruby>まれていない<ruby>飲料<rt>いんりょう</rt></ruby>、ルームサービス、マッサージなど）のこと。",
   "dp": "お客様がご宿泊以外の館内で利用したサービス（プランに含まれていない飲料、ルームサービス、マッサージなど）のこと。",
   "en": "In-house charges — services used besides the stay itself (non-included drinks, room service, massage, etc.).",
   "c": "front"
  },
  {
   "id": "g15",
   "t": "<ruby>害虫駆除<rt>がいちゅうくじょ</rt></ruby>",
   "tp": "害虫駆除",
   "r": "がいちゅうくじょ",
   "d": "<ruby>有害<rt>ゆうがい</rt></ruby>な<ruby>虫<rt>むし</rt></ruby>を<ruby>防除<rt>ぼうじょ</rt></ruby>する（<ruby>取<rt>と</rt></ruby>りのぞく）こと。",
   "dp": "有害な虫を防除する（取りのぞく）こと。",
   "en": "Pest control — preventing and removing harmful insects.",
   "c": "house"
  },
  {
   "id": "g21",
   "t": "<ruby>休憩<rt>きゅうけい</rt></ruby>",
   "tp": "休憩",
   "r": "きゅうけい",
   "d": "<ruby>仕事<rt>しごと</rt></ruby>をやめて、<ruby>一時<rt>いちじ</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>休<rt>やす</rt></ruby>むこと。",
   "dp": "仕事をやめて、一時的に休むこと。",
   "en": "Break — to stop working and rest for a short time.",
   "c": "general"
  },
  {
   "id": "g22",
   "t": "<ruby>空室<rt>くうしつ</rt></ruby>",
   "tp": "空室",
   "r": "くうしつ",
   "d": "お<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いている<ruby>状態<rt>じょうたい</rt></ruby>のこと。",
   "dp": "お部屋が空いている状態のこと。",
   "en": "Vacancy — a room that is empty/available.",
   "c": "front"
  },
  {
   "id": "g23",
   "t": "<ruby>口<rt>くち</rt></ruby>コミ",
   "tp": "口コミ",
   "r": "くちこみ",
   "d": "<ruby>実際<rt>じっさい</rt></ruby>に<ruby>宿泊<rt>しゅくはく</rt></ruby>したお<ruby>客様<rt>きゃくさま</rt></ruby>がインターネット<ruby>上<rt>じょう</rt></ruby>で<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>での<ruby>体験<rt>たいけん</rt></ruby>を<ruby>共有<rt>きょうゆう</rt></ruby>することで<ruby>形成<rt>けいせい</rt></ruby>されるもの。",
   "dp": "実際に宿泊したお客様がインターネット上で宿泊施設での体験を共有することで形成されるもの。",
   "en": "Word of mouth / online reviews — guests sharing their experiences on OTA sites, review sites or social media.",
   "c": "marketing"
  },
  {
   "id": "g24",
   "t": "<ruby>敬意<rt>けいい</rt></ruby>",
   "tp": "敬意",
   "r": "けいい",
   "d": "<ruby>尊敬<rt>そんけい</rt></ruby>（リスペクト）する<ruby>気持<rt>きも</rt></ruby>ちのこと。",
   "dp": "尊敬（リスペクト）する気持ちのこと。",
   "en": "Respect.",
   "c": "general"
  },
  {
   "id": "g25",
   "t": "<ruby>敬語<rt>けいご</rt></ruby>",
   "tp": "敬語",
   "r": "けいご",
   "d": "<ruby>相手<rt>あいて</rt></ruby>や<ruby>話題<rt>わだい</rt></ruby>の<ruby>人物<rt>じんぶつ</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して<ruby>敬意<rt>けいい</rt></ruby>を<ruby>表<rt>あらわ</rt></ruby>す<ruby>言語<rt>げんご</rt></ruby><ruby>表現<rt>ひょうげん</rt></ruby>のこと。",
   "dp": "相手や話題の人物に対して敬意を表す言語表現のこと。",
   "en": "Keigo — polite Japanese used to show respect or humility.",
   "c": "general"
  },
  {
   "id": "g26",
   "t": "<ruby>軽食<rt>けいしょく</rt></ruby>",
   "tp": "軽食",
   "r": "けいしょく",
   "d": "<ruby>朝<rt>あさ</rt></ruby>、<ruby>昼<rt>ひる</rt></ruby>、<ruby>晩<rt>ばん</rt></ruby>の<ruby>定時<rt>ていじ</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby><ruby>以外<rt>いがい</rt></ruby>の<ruby>軽<rt>かる</rt></ruby>い<ruby>食事<rt>しょくじ</rt></ruby>のこと。",
   "dp": "朝、昼、晩の定時の食事以外の軽い食事のこと。",
   "en": "Light meal / snack — food eaten between regular meals.",
   "c": "restaurant"
  },
  {
   "id": "g27",
   "t": "<ruby>個人情報<rt>こじんじょうほう</rt></ruby>",
   "tp": "個人情報",
   "r": "こじんじょうほう",
   "d": "<ruby>名前<rt>なまえ</rt></ruby>、<ruby>生年月日<rt>せいねんがっぴ</rt></ruby>、<ruby>年齢<rt>ねんれい</rt></ruby>、<ruby>性別<rt>せいべつ</rt></ruby>、<ruby>住所<rt>じゅうしょ</rt></ruby>、<ruby>電話<rt>でんわ</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>、メールアドレスなどの<ruby>個人<rt>こじん</rt></ruby>に<ruby>関連<rt>かんれん</rt></ruby>するあらゆる<ruby>情報<rt>じょうほう</rt></ruby>のこと。",
   "dp": "名前、生年月日、年齢、性別、住所、電話番号、メールアドレスなどの個人に関連するあらゆる情報のこと。",
   "en": "Personal information — any data about an identifiable person (name, birthday, address, phone, email, card number, etc.).",
   "c": "safety"
  },
  {
   "id": "g28",
   "t": "<ruby>採光<rt>さいこう</rt></ruby>",
   "tp": "採光",
   "r": "さいこう",
   "d": "<ruby>室内<rt>しつない</rt></ruby>の<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>調整<rt>ちょうせい</rt></ruby>するため、<ruby>外部<rt>がいぶ</rt></ruby>から<ruby>太陽<rt>たいよう</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>入<rt>い</rt></ruby>れること。",
   "dp": "室内の環境を調整するため、外部から太陽の光を取り入れること。",
   "en": "Natural lighting — letting sunlight into a room through windows or skylights.",
   "c": "house"
  },
  {
   "id": "g29",
   "t": "<ruby>自然災害<rt>しぜんさいがい</rt></ruby>",
   "tp": "自然災害",
   "r": "しぜんさいがい",
   "d": "<ruby>地震<rt>じしん</rt></ruby>、<ruby>台風<rt>たいふう</rt></ruby>などによる<ruby>暴風<rt>ぼうふう</rt></ruby>や<ruby>豪雨<rt>ごうう</rt></ruby>、<ruby>洪水<rt>こうずい</rt></ruby>など、<ruby>異常<rt>いじょう</rt></ruby>な<ruby>自然<rt>しぜん</rt></ruby><ruby>現象<rt>げんしょう</rt></ruby>により<ruby>生<rt>しょう</rt></ruby>じる<ruby>被害<rt>ひがい</rt></ruby>のこと。",
   "dp": "地震、台風などによる暴風や豪雨、洪水など、異常な自然現象により生じる被害のこと。",
   "en": "Natural disaster — damage caused by earthquakes, typhoons, floods, etc.",
   "c": "safety"
  },
  {
   "id": "g31",
   "t": "<ruby>市町村<rt>しちょうそん</rt></ruby>",
   "tp": "市町村",
   "r": "しちょうそん",
   "d": "「<ruby>市<rt>し</rt></ruby>」「<ruby>町<rt>まち</rt></ruby>」「<ruby>村<rt>むら</rt></ruby>」のこと。",
   "dp": "「市」「町」「村」のこと。",
   "en": "Municipalities — city, town and village.",
   "c": "general"
  },
  {
   "id": "g34",
   "t": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>",
   "tp": "宿泊施設",
   "r": "しゅくはくしせつ",
   "d": "<ruby>旅館<rt>りょかん</rt></ruby>、ホテルなどのこと。",
   "dp": "旅館、ホテルなどのこと。",
   "en": "Accommodation facility — hotels, inns, etc.",
   "c": "general"
  },
  {
   "id": "g35",
   "t": "<ruby>宿泊者名簿<rt>しゅくはくしゃめいぼ</rt></ruby>",
   "tp": "宿泊者名簿",
   "r": "しゅくはくしゃめいぼ",
   "d": "<ruby>法律<rt>ほうりつ</rt></ruby>で<ruby>作成<rt>さくせい</rt></ruby>・<ruby>保管<rt>ほかん</rt></ruby>が<ruby>義務<rt>ぎむ</rt></ruby>づけられている<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>客<rt>きゃく</rt></ruby>の<ruby>氏名<rt>しめい</rt></ruby>・<ruby>住所<rt>じゅうしょ</rt></ruby>・<ruby>電話<rt>でんわ</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>などの<ruby>情報<rt>じょうほう</rt></ruby>のリストのこと。",
   "dp": "法律で作成・保管が義務づけられている宿泊客の氏名・住所・電話番号などの情報のリストのこと。",
   "en": "Guest register — a legally required list of guests' names, addresses and phone numbers (filled in on the registration card at check-in).",
   "c": "front"
  },
  {
   "id": "g36",
   "t": "<ruby>宿泊税<rt>しゅくはくぜい</rt></ruby>",
   "tp": "宿泊税",
   "r": "しゅくはくぜい",
   "d": "<ruby>旅館<rt>りょかん</rt></ruby>、ホテルなどに<ruby>宿泊<rt>しゅくはく</rt></ruby>することに<ruby>対<rt>たい</rt></ruby>して<ruby>自治体<rt>じちたい</rt></ruby>が<ruby>課<rt>か</rt></ruby>す<ruby>税金<rt>ぜいきん</rt></ruby>。<ruby>一人一人<rt>ひとりひとり</rt></ruby>のお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>払<rt>はら</rt></ruby>う<ruby>必要<rt>ひつよう</rt></ruby>がある。<ruby>導入<rt>どうにゅう</rt></ruby>していない<ruby>自治体<rt>じちたい</rt></ruby>もある。",
   "dp": "旅館、ホテルなどに宿泊することに対して自治体が課す税金。一人一人のお客様が払う必要がある。導入していない自治体もある。",
   "en": "Accommodation tax — a tax set by some local governments, paid per guest for staying at a hotel or inn.",
   "c": "front"
  },
  {
   "id": "g37",
   "t": "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
   "tp": "宿泊約款",
   "r": "しゅくはくやっかん",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>が、<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>客<rt>きゃく</rt></ruby>との<ruby>間<rt>あいだ</rt></ruby>で<ruby>締結<rt>ていけつ</rt></ruby>する<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>契約<rt>けいやく</rt></ruby><ruby>及<rt>およ</rt></ruby>びこれに<ruby>関連<rt>かんれん</rt></ruby>する<ruby>契約<rt>けいやく</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>を<ruby>定<rt>さだ</rt></ruby>めたもの。",
   "dp": "宿泊施設が、宿泊客との間で締結する宿泊契約及びこれに関連する契約の内容を定めたもの。",
   "en": "Terms and conditions of accommodation — the contract rules agreed between the hotel and the guest.",
   "c": "front"
  },
  {
   "id": "g38",
   "t": "<ruby>出勤<rt>しゅっきん</rt></ruby>",
   "tp": "出勤",
   "r": "しゅっきん",
   "d": "<ruby>仕事場<rt>しごとば</rt></ruby>（<ruby>旅館<rt>りょかん</rt></ruby>、ホテルなど）へ<ruby>出<rt>で</rt></ruby>かけること。また、<ruby>仕事場<rt>しごとば</rt></ruby>に<ruby>出<rt>で</rt></ruby>ていること。",
   "dp": "仕事場（旅館、ホテルなど）へ出かけること。また、仕事場に出ていること。",
   "en": "Going to work / being at work.",
   "c": "general"
  },
  {
   "id": "g39",
   "t": "<ruby>手話<rt>しゅわ</rt></ruby>",
   "tp": "手話",
   "r": "しゅわ",
   "d": "<ruby>耳<rt>みみ</rt></ruby>や<ruby>口<rt>くち</rt></ruby>の<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>な<ruby>方<rt>かた</rt></ruby>が、<ruby>手<rt>て</rt></ruby>を<ruby>用<rt>もち</rt></ruby>いて<ruby>表現<rt>ひょうげん</rt></ruby>する<ruby>伝<rt>つた</rt></ruby>え<ruby>方<rt>かた</rt></ruby>のこと。",
   "dp": "耳や口の不自由な方が、手を用いて表現する伝え方のこと。",
   "en": "Sign language — communication with hand signs, used by deaf people.",
   "c": "general"
  },
  {
   "id": "g40",
   "t": "<ruby>旬<rt>しゅん</rt></ruby>の<ruby>食材<rt>しょくざい</rt></ruby>",
   "tp": "旬の食材",
   "r": "しゅんのしょくざい",
   "d": "<ruby>新鮮<rt>しんせん</rt></ruby>で<ruby>味<rt>あじ</rt></ruby>が<ruby>良<rt>よ</rt></ruby>い<ruby>季節<rt>きせつ</rt></ruby>ごとの<ruby>食材<rt>しょくざい</rt></ruby>のこと。",
   "dp": "新鮮で味が良い季節ごとの食材のこと。",
   "en": "Seasonal ingredients — fresh, tasty food that is in season.",
   "c": "restaurant"
  },
  {
   "id": "g42",
   "t": "<ruby>消毒<rt>しょうどく</rt></ruby>",
   "tp": "消毒",
   "r": "しょうどく",
   "d": "<ruby>人体<rt>じんたい</rt></ruby>に<ruby>害<rt>がい</rt></ruby>のある<ruby>物質<rt>ぶっしつ</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>除<rt>のぞ</rt></ruby>いたり、<ruby>無害<rt>むがい</rt></ruby>なものにすること。",
   "dp": "人体に害のある物質を取り除いたり、無害なものにすること。",
   "en": "Disinfection — removing or neutralizing substances harmful to people.",
   "c": "safety"
  },
  {
   "id": "g43",
   "t": "<ruby>消耗品費<rt>しょうもうひんひ</rt></ruby>",
   "tp": "消耗品費",
   "r": "しょうもうひんひ",
   "d": "<ruby>洗剤<rt>せんざい</rt></ruby>、トイレットペーパーなど、<ruby>日常<rt>にちじょう</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>使用<rt>しよう</rt></ruby>し<ruby>使<rt>つか</rt></ruby>い<ruby>捨<rt>す</rt></ruby>てが<ruby>前提<rt>ぜんてい</rt></ruby>とされる<ruby>物品<rt>ぶっぴん</rt></ruby>にかかる<ruby>費用<rt>ひよう</rt></ruby>のこと。",
   "dp": "洗剤、トイレットペーパーなど、日常的に使用し使い捨てが前提とされる物品にかかる費用のこと。",
   "en": "Consumables expense — cost of detergent, toilet paper and other single-use items.",
   "c": "house"
  },
  {
   "id": "g44",
   "t": "<ruby>食材原価<rt>しょくざいげんか</rt></ruby>",
   "tp": "食材原価",
   "r": "しょくざいげんか",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>において<ruby>提供<rt>ていきょう</rt></ruby>される<ruby>料理<rt>りょうり</rt></ruby>や<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>の<ruby>原<rt>げん</rt></ruby><ruby>材料<rt>ざいりょう</rt></ruby>にかかる<ruby>費用<rt>ひよう</rt></ruby>のこと。",
   "dp": "宿泊施設において提供される料理や飲み物の原材料にかかる費用のこと。",
   "en": "Food cost — cost of the ingredients for the food and drinks served.",
   "c": "restaurant"
  },
  {
   "id": "g45",
   "t": "<ruby>食材原価率<rt>しょくざいげんかりつ</rt></ruby>",
   "tp": "食材原価率",
   "r": "しょくざいげんかりつ",
   "d": "<ruby>売上<rt>うりあげ</rt></ruby><ruby>高<rt>だか</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して、<ruby>食材<rt>しょくざい</rt></ruby><ruby>費<rt>ひ</rt></ruby>が<ruby>占<rt>し</rt></ruby>める<ruby>割合<rt>わりあい</rt></ruby>のこと。",
   "dp": "売上高に対して、食材費が占める割合のこと。",
   "en": "Food cost ratio — food cost as a percentage of sales (target is usually about 30%).",
   "c": "restaurant"
  },
  {
   "id": "g46",
   "t": "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
   "tp": "食中毒",
   "r": "しょくちゅうどく",
   "d": "<ruby>細菌<rt>さいきん</rt></ruby>やウイルスなどが<ruby>含<rt>ふく</rt></ruby>まれる<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>や<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>を<ruby>口<rt>くち</rt></ruby>にすることで、<ruby>発熱<rt>はつねつ</rt></ruby>、<ruby>腹痛<rt>ふくつう</rt></ruby>、<ruby>下痢<rt>げり</rt></ruby>、<ruby>嘔吐<rt>おうと</rt></ruby>などの<ruby>症状<rt>しょうじょう</rt></ruby>が<ruby>現<rt>あらわ</rt></ruby>れる<ruby>病気<rt>びょうき</rt></ruby>のこと。",
   "dp": "細菌やウイルスなどが含まれる食べ物や飲み物を口にすることで、発熱、腹痛、下痢、嘔吐などの症状が現れる病気のこと。",
   "en": "Food poisoning — illness from bacteria, viruses or toxins in food, with fever, stomach pain, diarrhea or vomiting.",
   "c": "safety"
  },
  {
   "id": "g47",
   "t": "シルバー",
   "tp": "シルバー",
   "r": "しるばー",
   "d": "ナイフやフォークなどのこと。",
   "dp": "ナイフやフォークなどのこと。",
   "en": "Silver / silverware — knives, forks and spoons.",
   "c": "restaurant"
  },
  {
   "id": "g30",
   "t": "<ruby>自治体<rt>じちたい</rt></ruby>",
   "tp": "自治体",
   "r": "じちたい",
   "d": "<ruby>都道府県<rt>とどうふけん</rt></ruby>や<ruby>市町村<rt>しちょうそん</rt></ruby>のこと。",
   "dp": "都道府県や市町村のこと。",
   "en": "Local government — prefectures, cities, towns and villages.",
   "c": "general"
  },
  {
   "id": "g32",
   "t": "<ruby>自動火災報知設備<rt>じどうかさいほうちせつび</rt></ruby>",
   "tp": "自動火災報知設備",
   "r": "じどうかさいほうちせつび",
   "d": "<ruby>火災<rt>かさい</rt></ruby>による<ruby>煙<rt>けむり</rt></ruby>や<ruby>熱<rt>ねつ</rt></ruby>を<ruby>感知<rt>かんち</rt></ruby><ruby>器<rt>き</rt></ruby>が<ruby>早期<rt>そうき</rt></ruby>に<ruby>自動<rt>じどう</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>感知<rt>かんち</rt></ruby>して、<ruby>警報<rt>けいほう</rt></ruby>ベルなどで<ruby>建物<rt>たてもの</rt></ruby><ruby>内<rt>ない</rt></ruby>の<ruby>人達<rt>ひとたち</rt></ruby>に<ruby>火災<rt>かさい</rt></ruby>を<ruby>知<rt>し</rt></ruby>らせる<ruby>設備<rt>せつび</rt></ruby>のこと。",
   "dp": "火災による煙や熱を感知器が早期に自動的に感知して、警報ベルなどで建物内の人達に火災を知らせる設備のこと。",
   "en": "Automatic fire alarm system — detects smoke/heat early and alerts everyone in the building.",
   "c": "safety"
  },
  {
   "id": "g33",
   "t": "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>",
   "tp": "従業員",
   "r": "じゅうぎょういん",
   "d": "<ruby>組織<rt>そしき</rt></ruby>（<ruby>旅館<rt>りょかん</rt></ruby>、ホテルなど）で<ruby>働<rt>はたら</rt></ruby>いている<ruby>人<rt>ひと</rt></ruby>のこと。",
   "dp": "組織（旅館、ホテルなど）で働いている人のこと。",
   "en": "Employee — a person working for a hotel or inn.",
   "c": "general"
  },
  {
   "id": "g41",
   "t": "<ruby>上司<rt>じょうし</rt></ruby>",
   "tp": "上司",
   "r": "じょうし",
   "d": "<ruby>自分<rt>じぶん</rt></ruby>より<ruby>役職<rt>やくしょく</rt></ruby>（ポジション）が<ruby>上<rt>うえ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>のこと。",
   "dp": "自分より役職（ポジション）が上の人のこと。",
   "en": "Superior / boss — a co-worker in a higher position (supervisor, manager).",
   "c": "general"
  },
  {
   "id": "g48",
   "t": "<ruby>人件費<rt>じんけんひ</rt></ruby>",
   "tp": "人件費",
   "r": "じんけんひ",
   "d": "<ruby>従業員<rt>じゅうぎょういん</rt></ruby>に<ruby>支払<rt>しはら</rt></ruby>われる<ruby>給与<rt>きゅうよ</rt></ruby>、および<ruby>通勤<rt>つうきん</rt></ruby><ruby>手当<rt>てあて</rt></ruby>、<ruby>福利<rt>ふくり</rt></ruby><ruby>厚生<rt>こうせい</rt></ruby><ruby>費<rt>ひ</rt></ruby>、<ruby>社会<rt>しゃかい</rt></ruby><ruby>保険<rt>ほけん</rt></ruby><ruby>料<rt>りょう</rt></ruby>などの<ruby>関連<rt>かんれん</rt></ruby>する<ruby>費用<rt>ひよう</rt></ruby>のこと。",
   "dp": "従業員に支払われる給与、および通勤手当、福利厚生費、社会保険料などの関連する費用のこと。",
   "en": "Labor cost — wages, commuting allowance, welfare and social insurance for employees.",
   "c": "marketing"
  },
  {
   "id": "g49",
   "t": "<ruby>水道光熱費<rt>すいどうこうねつひ</rt></ruby>",
   "tp": "水道光熱費",
   "r": "すいどうこうねつひ",
   "d": "<ruby>照明<rt>しょうめい</rt></ruby>、<ruby>冷暖房<rt>れいだんぼう</rt></ruby>、<ruby>給湯<rt>きゅうとう</rt></ruby>などの<ruby>運営<rt>うんえい</rt></ruby>に<ruby>必要<rt>ひつよう</rt></ruby>な、<ruby>水道<rt>すいどう</rt></ruby>、<ruby>電気<rt>でんき</rt></ruby>、ガスなどにかかる<ruby>費用<rt>ひよう</rt></ruby>のこと。",
   "dp": "照明、冷暖房、給湯などの運営に必要な、水道、電気、ガスなどにかかる費用のこと。",
   "en": "Utility costs — water, electricity and gas for lights, air-conditioning and hot water.",
   "c": "house"
  },
  {
   "id": "g50",
   "t": "<ruby>清潔<rt>せいけつ</rt></ruby>",
   "tp": "清潔",
   "r": "せいけつ",
   "d": "よごれがなくきれいなこと。",
   "dp": "よごれがなくきれいなこと。",
   "en": "Cleanliness — being clean, with no dirt.",
   "c": "house"
  },
  {
   "id": "g51",
   "t": "<ruby>清掃<rt>せいそう</rt></ruby>",
   "tp": "清掃",
   "r": "せいそう",
   "d": "<ruby>掃<rt>は</rt></ruby>いたり<ruby>拭<rt>ふ</rt></ruby>いたりすることによってゴミやシミなどの<ruby>汚<rt>よご</rt></ruby>れを<ruby>取<rt>と</rt></ruby>りのぞくこと。",
   "dp": "掃いたり拭いたりすることによってゴミやシミなどの汚れを取りのぞくこと。",
   "en": "Cleaning — sweeping and wiping to remove dirt and stains.",
   "c": "house"
  },
  {
   "id": "g52",
   "t": "セグメンテーション",
   "tp": "セグメンテーション",
   "r": "せぐめんてーしょん",
   "d": "<ruby>市場<rt>しじょう</rt></ruby>を<ruby>特定<rt>とくてい</rt></ruby>の<ruby>基準<rt>きじゅん</rt></ruby>に<ruby>基<rt>もと</rt></ruby>づいて<ruby>細分<rt>さいぶん</rt></ruby><ruby>化<rt>か</rt></ruby>し、<ruby>異<rt>こと</rt></ruby>なるニーズや<ruby>特性<rt>とくせい</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ<ruby>顧客<rt>こきゃく</rt></ruby>グループ（セグメント）に<ruby>分<rt>わ</rt></ruby>けるプロセスのこと。",
   "dp": "市場を特定の基準に基づいて細分化し、異なるニーズや特性を持つ顧客グループ（セグメント）に分けるプロセスのこと。",
   "en": "Segmentation — dividing a market into customer groups with similar needs or characteristics.",
   "c": "marketing"
  },
  {
   "id": "g53",
   "t": "<ruby>接客<rt>せっきゃく</rt></ruby>",
   "tp": "接客",
   "r": "せっきゃく",
   "d": "お<ruby>客様<rt>きゃくさま</rt></ruby>にサービスを<ruby>提供<rt>ていきょう</rt></ruby>すること。おもてなしをすること。",
   "dp": "お客様にサービスを提供すること。おもてなしをすること。",
   "en": "Customer service — attending to and serving guests.",
   "c": "general"
  },
  {
   "id": "g54",
   "t": "<ruby>騒音<rt>そうおん</rt></ruby>",
   "tp": "騒音",
   "r": "そうおん",
   "d": "きこえてくる<ruby>不快<rt>ふかい</rt></ruby>な<ruby>音<rt>おと</rt></ruby>のこと。",
   "dp": "きこえてくる不快な音のこと。",
   "en": "Noise — a loud, unpleasant sound.",
   "c": "house"
  },
  {
   "id": "g55",
   "t": "<ruby>装飾品<rt>そうしょくひん</rt></ruby>",
   "tp": "装飾品",
   "r": "そうしょくひん",
   "d": "かざりのために<ruby>身体<rt>からだ</rt></ruby>や<ruby>衣服<rt>いふく</rt></ruby>につけるもの。",
   "dp": "かざりのために身体や衣服につけるもの。",
   "en": "Accessories / ornaments — things worn on the body or clothes for decoration.",
   "c": "restaurant"
  },
  {
   "id": "g56",
   "t": "ソムリエ",
   "tp": "ソムリエ",
   "r": "そむりえ",
   "d": "ワインに<ruby>関<rt>かん</rt></ruby>する<ruby>専門<rt>せんもん</rt></ruby><ruby>的<rt>てき</rt></ruby><ruby>知識<rt>ちしき</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち、お<ruby>客様<rt>きゃくさま</rt></ruby>に<ruby>最適<rt>さいてき</rt></ruby>なワインの<ruby>選択<rt>せんたく</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する<ruby>専門<rt>せんもん</rt></ruby><ruby>職<rt>しょく</rt></ruby>のこと。",
   "dp": "ワインに関する専門的知識を持ち、お客様に最適なワインの選択を提案する専門職のこと。",
   "en": "Sommelier — a wine expert who recommends the best wine to guests.",
   "c": "restaurant"
  },
  {
   "id": "g57",
   "t": "<ruby>退勤<rt>たいきん</rt></ruby>",
   "tp": "退勤",
   "r": "たいきん",
   "d": "<ruby>仕事場<rt>しごとば</rt></ruby>（<ruby>旅館<rt>りょかん</rt></ruby>、ホテルなど）から<ruby>帰<rt>かえ</rt></ruby>ること。",
   "dp": "仕事場（旅館、ホテルなど）から帰ること。",
   "en": "Leaving work — finishing work for the day and going home.",
   "c": "general"
  },
  {
   "id": "g60",
   "t": "ターゲティング",
   "tp": "ターゲティング",
   "r": "たーげてぃんぐ",
   "d": "<ruby>分<rt>わ</rt></ruby>けられた<ruby>市場<rt>しじょう</rt></ruby>セグメントの<ruby>中<rt>なか</rt></ruby>から、<ruby>最<rt>もっと</rt></ruby>も<ruby>魅力<rt>みりょく</rt></ruby><ruby>的<rt>てき</rt></ruby>で<ruby>利益<rt>りえき</rt></ruby>を<ruby>見込<rt>みこ</rt></ruby>めるセグメントを<ruby>選<rt>えら</rt></ruby>び、マーケティング<ruby>活動<rt>かつどう</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>うプロセスのこと。",
   "dp": "分けられた市場セグメントの中から、最も魅力的で利益を見込めるセグメントを選び、マーケティング活動を行うプロセスのこと。",
   "en": "Targeting — choosing the most attractive segment and focusing marketing on it.",
   "c": "marketing"
  },
  {
   "id": "g58",
   "t": "ダイナミックプライシング",
   "tp": "ダイナミックプライシング",
   "r": "だいなみっくぷらいしんぐ",
   "d": "<ruby>予約<rt>よやく</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>や<ruby>空室<rt>くうしつ</rt></ruby><ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じて、<ruby>部屋<rt>へや</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>を<ruby>高<rt>たか</rt></ruby>くしたり<ruby>安<rt>やす</rt></ruby>くしたりして、<ruby>収益<rt>しゅうえき</rt></ruby>、<ruby>利益<rt>りえき</rt></ruby>を<ruby>最<rt>もっと</rt></ruby>も<ruby>大<rt>おお</rt></ruby>きくするための<ruby>価格<rt>かかく</rt></ruby><ruby>戦略<rt>せんりゃく</rt></ruby>のこと。",
   "dp": "予約状況や空室状況に応じて、部屋の価格を高くしたり安くしたりして、収益、利益を最も大きくするための価格戦略のこと。",
   "en": "Dynamic pricing — changing room prices up or down depending on demand to maximize revenue.",
   "c": "marketing"
  },
  {
   "id": "g59",
   "t": "ダイレクトブッキング",
   "tp": "ダイレクトブッキング",
   "r": "だいれくとぶっきんぐ",
   "d": "<ruby>旅行<rt>りょこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>、OTAなどの<ruby>代行<rt>だいこう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>利用<rt>りよう</rt></ruby>せずに<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>交渉<rt>こうしょう</rt></ruby>や<ruby>予約<rt>よやく</rt></ruby>、<ruby>契約<rt>けいやく</rt></ruby>まで<ruby>行<rt>おこな</rt></ruby>うこと。",
   "dp": "旅行会社、OTAなどの代行会社を利用せずに直接交渉や予約、契約まで行うこと。",
   "en": "Direct booking — a reservation made directly with the hotel, without a travel agency or OTA.",
   "c": "marketing"
  },
  {
   "id": "g61",
   "t": "ダブルブッキング",
   "tp": "ダブルブッキング",
   "r": "だぶるぶっきんぐ",
   "d": "<ruby>予約<rt>よやく</rt></ruby>システムや<ruby>予約管理<rt>よやくかんり</rt></ruby>のエラーにより<ruby>同<rt>おな</rt></ruby>じ<ruby>部屋<rt>へや</rt></ruby>に<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ってしまうこと。",
   "dp": "予約システムや予約管理のエラーにより同じ部屋に複数の予約が入ってしまうこと。",
   "en": "Double booking — the same room is booked for more than one guest because of an error.",
   "c": "front"
  },
  {
   "id": "g62",
   "t": "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
   "tp": "地産地消",
   "r": "ちさんちしょう",
   "d": "その<ruby>地域<rt>ちいき</rt></ruby>で<ruby>生産<rt>せいさん</rt></ruby>された<ruby>農作<rt>のうさく</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>や<ruby>水産<rt>すいさん</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>を<ruby>食材<rt>しょくざい</rt></ruby>として<ruby>中心<rt>ちゅうしん</rt></ruby>に<ruby>使用<rt>しよう</rt></ruby>すること。",
   "dp": "その地域で生産された農作物や水産物を食材として中心に使用すること。",
   "en": "Local production for local consumption — using food produced in the same region.",
   "c": "restaurant"
  },
  {
   "id": "g63",
   "t": "<ruby>知事<rt>ちじ</rt></ruby>",
   "tp": "知事",
   "r": "ちじ",
   "d": "<ruby>都道府県<rt>とどうふけん</rt></ruby>の<ruby>長<rt>ちょう</rt></ruby>。<ruby>住民<rt>じゅうみん</rt></ruby>の<ruby>選挙<rt>せんきょ</rt></ruby>によって<ruby>選<rt>えら</rt></ruby>ばれる。",
   "dp": "都道府県の長。住民の選挙によって選ばれる。",
   "en": "Governor — the elected head of a prefecture.",
   "c": "general"
  },
  {
   "id": "g64",
   "t": "テイクアウト",
   "tp": "テイクアウト",
   "r": "ていくあうと",
   "d": "<ruby>店内<rt>てんない</rt></ruby>で<ruby>食事<rt>しょくじ</rt></ruby>をせずに<ruby>料理<rt>りょうり</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち<ruby>帰<rt>かえ</rt></ruby>ること。",
   "dp": "店内で食事をせずに料理を持ち帰ること。",
   "en": "Takeout — taking food home instead of eating in the restaurant.",
   "c": "restaurant"
  },
  {
   "id": "g65",
   "t": "デイユース",
   "tp": "デイユース",
   "r": "でいゆーす",
   "d": "<ruby>宿泊<rt>しゅくはく</rt></ruby>はせず<ruby>施設<rt>しせつ</rt></ruby>を<ruby>日帰<rt>ひがえ</rt></ruby>りで<ruby>利用<rt>りよう</rt></ruby>すること。",
   "dp": "宿泊はせず施設を日帰りで利用すること。",
   "en": "Day use — using a room or facility during the day without staying the night.",
   "c": "marketing"
  },
  {
   "id": "g66",
   "t": "<ruby>都道府県<rt>とどうふけん</rt></ruby>",
   "tp": "都道府県",
   "r": "とどうふけん",
   "d": "「<ruby>都<rt>と</rt></ruby>」「<ruby>道<rt>どう</rt></ruby>」「<ruby>府<rt>ふ</rt></ruby>」「<ruby>県<rt>けん</rt></ruby>」のこと。<ruby>現在<rt>げんざい</rt></ruby>は47<ruby>都道府県<rt>とどうふけん</rt></ruby>があり、1<ruby>都<rt>と</rt></ruby>（<ruby>東京<rt>とうきょう</rt></ruby><ruby>都<rt>と</rt></ruby>）1<ruby>道<rt>どう</rt></ruby>（<ruby>北海道<rt>ほっかいどう</rt></ruby>）2<ruby>府<rt>ふ</rt></ruby>（<ruby>大阪<rt>おおさか</rt></ruby><ruby>府<rt>ふ</rt></ruby>、<ruby>京都<rt>きょうと</rt></ruby><ruby>府<rt>ふ</rt></ruby>）43<ruby>県<rt>けん</rt></ruby>。",
   "dp": "「都」「道」「府」「県」のこと。現在は47都道府県があり、1都（東京都）1道（北海道）2府（大阪府、京都府）43県。",
   "en": "Prefectures — Japan's 47 local government areas (1 to, 1 do, 2 fu, 43 ken).",
   "c": "general"
  },
  {
   "id": "g67",
   "t": "<ruby>仲居<rt>なかい</rt></ruby>",
   "tp": "仲居",
   "r": "なかい",
   "d": "<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>接客<rt>せっきゃく</rt></ruby>をする<ruby>女性<rt>じょせい</rt></ruby>のこと。",
   "dp": "旅館で接客をする女性のこと。",
   "en": "Nakai — a staff member (traditionally female) who attends to guests at a ryokan.",
   "c": "house"
  },
  {
   "id": "g68",
   "t": "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
   "tp": "入湯税",
   "r": "にゅうとうぜい",
   "d": "<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ることに<ruby>対<rt>たい</rt></ruby>して<ruby>市町村<rt>しちょうそん</rt></ruby>が<ruby>課<rt>か</rt></ruby>す<ruby>税金<rt>ぜいきん</rt></ruby>であり、<ruby>一人一人<rt>ひとりひとり</rt></ruby>のお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>払<rt>はら</rt></ruby>う<ruby>必要<rt>ひつよう</rt></ruby>がある。<ruby>温泉<rt>おんせん</rt></ruby>ではないお<ruby>風呂<rt>ふろ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>る<ruby>場合<rt>ばあい</rt></ruby>にはかからない。",
   "dp": "温泉に入ることに対して市町村が課す税金であり、一人一人のお客様が払う必要がある。温泉ではないお風呂に入る場合にはかからない。",
   "en": "Bathing tax — a municipal tax each guest pays for using hot-spring (onsen) baths.",
   "c": "front"
  },
  {
   "id": "g69",
   "t": "ノーショー",
   "tp": "ノーショー",
   "r": "のーしょー",
   "d": "<ruby>予約<rt>よやく</rt></ruby>があったにもかかわらず、そのお<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>来<rt>こ</rt></ruby>ないこと。",
   "dp": "予約があったにもかかわらず、そのお客様が来ないこと。",
   "en": "No-show — a guest who booked but does not arrive.",
   "c": "front"
  },
  {
   "id": "g70",
   "t": "<ruby>配膳<rt>はいぜん</rt></ruby>",
   "tp": "配膳",
   "r": "はいぜん",
   "d": "<ruby>料理<rt>りょうり</rt></ruby>や<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>をテーブルに<ruby>運<rt>はこ</rt></ruby>び<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>提供<rt>ていきょう</rt></ruby>すること。",
   "dp": "料理や飲み物をテーブルに運び適切に提供すること。",
   "en": "Serving — carrying food and drinks to the table and serving them properly.",
   "c": "restaurant"
  },
  {
   "id": "g101",
   "t": "HACCP",
   "tp": "HACCP",
   "r": "はさっぷ",
   "d": "<ruby>食品<rt>しょくひん</rt></ruby>の<ruby>製造<rt>せいぞう</rt></ruby>・<ruby>加工<rt>かこう</rt></ruby><ruby>過程<rt>かてい</rt></ruby>における<ruby>危害<rt>きがい</rt></ruby>を<ruby>予防<rt>よぼう</rt></ruby>・<ruby>監視<rt>かんし</rt></ruby>・<ruby>管理<rt>かんり</rt></ruby>する<ruby>食品<rt>しょくひん</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby><ruby>管理<rt>かんり</rt></ruby>システムのこと。",
   "dp": "食品の製造・加工過程における危害を予防・監視・管理する食品の安全管理システムのこと。",
   "en": "HACCP (Hazard Analysis and Critical Control Point) — a food-safety management system.",
   "c": "safety"
  },
  {
   "id": "g71",
   "t": "ハラール",
   "tp": "ハラール",
   "r": "はらーる",
   "d": "イスラム<ruby>教<rt>きょう</rt></ruby>（ムスリム）の<ruby>戒律<rt>かいりつ</rt></ruby>によって「<ruby>許<rt>ゆる</rt></ruby>されたもの」を<ruby>意味<rt>いみ</rt></ruby>する<ruby>言葉<rt>ことば</rt></ruby>であり、ハラール<ruby>食品<rt>しょくひん</rt></ruby>は、イスラム<ruby>教<rt>きょう</rt></ruby><ruby>徒<rt>と</rt></ruby>の<ruby>方<rt>かた</rt></ruby>が<ruby>安心<rt>あんしん</rt></ruby>して<ruby>食<rt>た</rt></ruby>べられるもののこと。",
   "dp": "イスラム教（ムスリム）の戒律によって「許されたもの」を意味する言葉であり、ハラール食品は、イスラム教徒の方が安心して食べられるもののこと。",
   "en": "Halal — 'permitted' under Islamic law; food Muslims can eat safely.",
   "c": "restaurant"
  },
  {
   "id": "g72",
   "t": "<ruby>販売管理費<rt>はんばいかんりひ</rt></ruby>",
   "tp": "販売管理費",
   "r": "はんばいかんりひ",
   "d": "<ruby>客室<rt>きゃくしつ</rt></ruby>、<ruby>宴会<rt>えんかい</rt></ruby><ruby>等<rt>とう</rt></ruby>を<ruby>販売<rt>はんばい</rt></ruby>する<ruby>際<rt>さい</rt></ruby>にかかる<ruby>広告<rt>こうこく</rt></ruby>・<ruby>宣伝<rt>せんでん</rt></ruby>、<ruby>営業<rt>えいぎょう</rt></ruby>、<ruby>事務<rt>じむ</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>などにかかる<ruby>費用<rt>ひよう</rt></ruby>のこと。",
   "dp": "客室、宴会等を販売する際にかかる広告・宣伝、営業、事務作業などにかかる費用のこと。",
   "en": "Selling and administrative expenses — costs of advertising, sales and office work.",
   "c": "marketing"
  },
  {
   "id": "g73",
   "t": "<ruby>販売手数料<rt>はんばいてすうりょう</rt></ruby>",
   "tp": "販売手数料",
   "r": "はんばいてすうりょう",
   "d": "<ruby>部屋<rt>へや</rt></ruby>を<ruby>販売<rt>はんばい</rt></ruby>した<ruby>旅行<rt>りょこう</rt></ruby><ruby>代理<rt>だいり</rt></ruby><ruby>店<rt>てん</rt></ruby>やOTAなどに<ruby>対<rt>たい</rt></ruby>し、<ruby>販売<rt>はんばい</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じて<ruby>支払<rt>しはら</rt></ruby>う<ruby>手数料<rt>てすうりょう</rt></ruby>のこと。",
   "dp": "部屋を販売した旅行代理店やOTAなどに対し、販売金額に応じて支払う手数料のこと。",
   "en": "Sales commission — a fee paid to travel agencies or OTAs based on the amount they sold.",
   "c": "marketing"
  },
  {
   "id": "g74",
   "t": "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
   "tp": "非常口",
   "r": "ひじょうぐち",
   "d": "<ruby>火災<rt>かさい</rt></ruby>などの<ruby>非常<rt>ひじょう</rt></ruby><ruby>事態<rt>じたい</rt></ruby>が<ruby>発生<rt>はっせい</rt></ruby>した<ruby>場合<rt>ばあい</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>設置<rt>せっち</rt></ruby>されている<ruby>出口<rt>でぐち</rt></ruby>のこと。",
   "dp": "火災などの非常事態が発生した場合に備えて設置されている出口のこと。",
   "en": "Emergency exit — a door for escaping in an emergency such as fire.",
   "c": "safety"
  },
  {
   "id": "g75",
   "t": "<ruby>筆談<rt>ひつだん</rt></ruby>",
   "tp": "筆談",
   "r": "ひつだん",
   "d": "<ruby>耳<rt>みみ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえない<ruby>人<rt>ひと</rt></ruby>や、<ruby>言語<rt>げんご</rt></ruby>が<ruby>話<rt>はな</rt></ruby>せない<ruby>人同士<rt>ひとどうし</rt></ruby>で、<ruby>口<rt>くち</rt></ruby>で<ruby>話<rt>はな</rt></ruby>す<ruby>代<rt>か</rt></ruby>わりに<ruby>紙<rt>かみ</rt></ruby>などに<ruby>書<rt>か</rt></ruby>いてコミュニケーションをとること。",
   "dp": "耳が聞こえない人や、言語が話せない人同士で、口で話す代わりに紙などに書いてコミュニケーションをとること。",
   "en": "Written conversation — communicating by writing, e.g. with a deaf person or someone who speaks another language.",
   "c": "general"
  },
  {
   "id": "g76",
   "t": "<ruby>避難<rt>ひなん</rt></ruby>",
   "tp": "避難",
   "r": "ひなん",
   "d": "<ruby>自然災害<rt>しぜんさいがい</rt></ruby>や<ruby>火災<rt>かさい</rt></ruby>などから<ruby>逃<rt>のが</rt></ruby>れるために<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>場所<rt>ばしょ</rt></ruby>へ<ruby>立<rt>た</rt></ruby>ちのくこと。",
   "dp": "自然災害や火災などから逃れるために安全な場所へ立ちのくこと。",
   "en": "Evacuation — moving from a dangerous place to a safe place.",
   "c": "safety"
  },
  {
   "id": "g77",
   "t": "<ruby>避難経路<rt>ひなんけいろ</rt></ruby>",
   "tp": "避難経路",
   "r": "ひなんけいろ",
   "d": "<ruby>避難<rt>ひなん</rt></ruby>に<ruby>際<rt>さい</rt></ruby>して<ruby>使用<rt>しよう</rt></ruby>される<ruby>道<rt>みち</rt></ruby>すじのこと。",
   "dp": "避難に際して使用される道すじのこと。",
   "en": "Evacuation route — the way out of a building in an emergency.",
   "c": "safety"
  },
  {
   "id": "g80",
   "t": "<ruby>富裕層<rt>ふゆうそう</rt></ruby>",
   "tp": "富裕層",
   "r": "ふゆうそう",
   "d": "<ruby>一般的<rt>いっぱんてき</rt></ruby>には、<ruby>一定<rt>いってい</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>のたくさんのお<ruby>金<rt>かね</rt></ruby>を<ruby>持<rt>も</rt></ruby>っている<ruby>人<rt>ひと</rt></ruby>のこと。",
   "dp": "一般的には、一定以上のたくさんのお金を持っている人のこと。",
   "en": "Wealthy class — rich people.",
   "c": "marketing"
  },
  {
   "id": "g78",
   "t": "ブッキングエンジン",
   "tp": "ブッキングエンジン",
   "r": "ぶっきんぐえんじん",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>が<ruby>自社<rt>じしゃ</rt></ruby>のウェブサイト<ruby>上<rt>じょう</rt></ruby>でオンライン<ruby>予約<rt>よやく</rt></ruby>を<ruby>受<rt>う</rt></ruby>け<ruby>付<rt>つ</rt></ruby>けるためのシステムのこと。",
   "dp": "宿泊施設が自社のウェブサイト上でオンライン予約を受け付けるためのシステムのこと。",
   "en": "Booking engine — software on the hotel's own website for taking online reservations.",
   "c": "marketing"
  },
  {
   "id": "g79",
   "t": "ブッフェ<ruby>料理<rt>りょうり</rt></ruby>",
   "tp": "ブッフェ料理",
   "r": "ぶっふぇりょうり",
   "d": "<ruby>多種<rt>たしゅ</rt></ruby><ruby>多様<rt>たよう</rt></ruby>な<ruby>料理<rt>りょうり</rt></ruby>が<ruby>並<rt>なら</rt></ruby>び、お<ruby>客様<rt>きゃくさま</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>料理<rt>りょうり</rt></ruby>を<ruby>選<rt>えら</rt></ruby>んで<ruby>取<rt>と</rt></ruby>り<ruby>分<rt>わ</rt></ruby>ける<ruby>食事<rt>しょくじ</rt></ruby>スタイルのこと。",
   "dp": "多種多様な料理が並び、お客様が好きな料理を選んで取り分ける食事スタイルのこと。",
   "en": "Buffet — many dishes laid out; guests serve themselves.",
   "c": "restaurant"
  },
  {
   "id": "g81",
   "t": "ブランディング",
   "tp": "ブランディング",
   "r": "ぶらんでぃんぐ",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>の<ruby>独自<rt>どくじ</rt></ruby>の<ruby>価値<rt>かち</rt></ruby>や<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>強調<rt>きょうちょう</rt></ruby>し、ターゲット<ruby>市場<rt>しじょう</rt></ruby>に<ruby>対<rt>たい</rt></ruby>して<ruby>一貫<rt>いっかん</rt></ruby>したメッセージを<ruby>伝<rt>つた</rt></ruby>えること。",
   "dp": "宿泊施設の独自の価値や魅力を強調し、ターゲット市場に対して一貫したメッセージを伝えること。",
   "en": "Branding — stressing the hotel's unique value and sending one consistent message to its target market.",
   "c": "marketing"
  },
  {
   "id": "g82",
   "t": "プレスリリース",
   "tp": "プレスリリース",
   "r": "ぷれすりりーす",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>がメディアを<ruby>通<rt>つう</rt></ruby>じて<ruby>広<rt>ひろ</rt></ruby>く<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>発信<rt>はっしん</rt></ruby>するための<ruby>公式<rt>こうしき</rt></ruby><ruby>声明<rt>せいめい</rt></ruby><ruby>文<rt>ぶん</rt></ruby>や<ruby>発表<rt>はっぴょう</rt></ruby><ruby>資料<rt>しりょう</rt></ruby>のこと。",
   "dp": "宿泊施設がメディアを通じて広く情報を発信するための公式声明文や発表資料のこと。",
   "en": "Press release — an official statement sent to the media to share news.",
   "c": "marketing"
  },
  {
   "id": "g84",
   "t": "ベジタリアン",
   "tp": "ベジタリアン",
   "r": "べじたりあん",
   "d": "<ruby>肉<rt>にく</rt></ruby>や<ruby>魚<rt>さかな</rt></ruby>などの<ruby>動物<rt>どうぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby><ruby>食品<rt>しょくひん</rt></ruby>をさけ、<ruby>穀物<rt>こくもつ</rt></ruby>や<ruby>豆<rt>まめ</rt></ruby><ruby>類<rt>るい</rt></ruby>、<ruby>野菜<rt>やさい</rt></ruby>などの<ruby>植物<rt>しょくぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby><ruby>食品<rt>しょくひん</rt></ruby>を<ruby>中心<rt>ちゅうしん</rt></ruby>とした<ruby>食<rt>しょく</rt></ruby><ruby>生活<rt>せいかつ</rt></ruby>をする<ruby>人<rt>ひと</rt></ruby>のこと。",
   "dp": "肉や魚などの動物性食品をさけ、穀物や豆類、野菜などの植物性食品を中心とした食生活をする人のこと。",
   "en": "Vegetarian — a person who avoids meat and fish and eats mainly plant foods.",
   "c": "restaurant"
  },
  {
   "id": "g83",
   "t": "ベッド＆ブレックファースト",
   "tp": "ベッド＆ブレックファースト",
   "r": "べっどあんどぶれっくふぁーすと",
   "d": "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>朝食<rt>ちょうしょく</rt></ruby>のみ<ruby>含<rt>ふく</rt></ruby>まれている<ruby>宿泊<rt>しゅくはく</rt></ruby>プランのこと。",
   "dp": "宿泊料金の中に朝食のみ含まれている宿泊プランのこと。",
   "en": "Bed & Breakfast (B&B) — a plan where only breakfast is included.",
   "c": "marketing"
  },
  {
   "id": "g86",
   "t": "<ruby>保健所<rt>ほけんじょ</rt></ruby>",
   "tp": "保健所",
   "r": "ほけんじょ",
   "d": "<ruby>地域住民<rt>ちいきじゅうみん</rt></ruby>の<ruby>健康<rt>けんこう</rt></ruby>や<ruby>衛生<rt>えいせい</rt></ruby>を<ruby>支<rt>ささ</rt></ruby>える<ruby>公的<rt>こうてき</rt></ruby>な<ruby>組織<rt>そしき</rt></ruby>のこと。",
   "dp": "地域住民の健康や衛生を支える公的な組織のこと。",
   "en": "Public Health Center — the public office for local health and hygiene (supervises hotels and inns).",
   "c": "general"
  },
  {
   "id": "g85",
   "t": "<ruby>防火<rt>ぼうか</rt></ruby>",
   "tp": "防火",
   "r": "ぼうか",
   "d": "<ruby>火災<rt>かさい</rt></ruby>を<ruby>防<rt>ふせ</rt></ruby>ぐこと。",
   "dp": "火災を防ぐこと。",
   "en": "Fire prevention — preventing fires and protecting from fire.",
   "c": "safety"
  },
  {
   "id": "g87",
   "t": "<ruby>満室<rt>まんしつ</rt></ruby>",
   "tp": "満室",
   "r": "まんしつ",
   "d": "お<ruby>部屋<rt>へや</rt></ruby>が<ruby>空<rt>あ</rt></ruby>いていない<ruby>状態<rt>じょうたい</rt></ruby>のこと。",
   "dp": "お部屋が空いていない状態のこと。",
   "en": "Fully booked — no rooms available.",
   "c": "front"
  },
  {
   "id": "g88",
   "t": "<ruby>身<rt>み</rt></ruby>だしなみ",
   "tp": "身だしなみ",
   "r": "みだしなみ",
   "d": "<ruby>人<rt>ひと</rt></ruby>に<ruby>不快<rt>ふかい</rt></ruby>と<ruby>感<rt>かん</rt></ruby>じさせないように、<ruby>服装<rt>ふくそう</rt></ruby>や<ruby>言葉<rt>ことば</rt></ruby>づかいなどを<ruby>整<rt>ととの</rt></ruby>えること。",
   "dp": "人に不快と感じさせないように、服装や言葉づかいなどを整えること。",
   "en": "Personal grooming / appearance — keeping clothes, words, etc. neat so others feel comfortable.",
   "c": "general"
  },
  {
   "id": "g89",
   "t": "メインディッシュ",
   "tp": "メインディッシュ",
   "r": "めいんでぃっしゅ",
   "d": "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>中心<rt>ちゅうしん</rt></ruby>となる<ruby>主要<rt>しゅよう</rt></ruby>な<ruby>料理<rt>りょうり</rt></ruby>のこと。",
   "dp": "食事の中心となる主要な料理のこと。",
   "en": "Main dish — the central dish of a meal.",
   "c": "restaurant"
  },
  {
   "id": "g90",
   "t": "ユニバーサルデザイン",
   "tp": "ユニバーサルデザイン",
   "r": "ゆにばーさるでざいん",
   "d": "<ruby>文化<rt>ぶんか</rt></ruby>、<ruby>言語<rt>げんご</rt></ruby>、<ruby>国籍<rt>こくせき</rt></ruby>、<ruby>年齢<rt>ねんれい</rt></ruby>、<ruby>性別<rt>せいべつ</rt></ruby>、<ruby>障害<rt>しょうがい</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>などにかかわらず、<ruby>出来<rt>でき</rt></ruby>るだけ<ruby>多<rt>おお</rt></ruby>くの<ruby>人々<rt>ひとびと</rt></ruby>が<ruby>利用<rt>りよう</rt></ruby>できることを<ruby>目指<rt>めざ</rt></ruby>した<ruby>設計<rt>せっけい</rt></ruby>のこと。",
   "dp": "文化、言語、国籍、年齢、性別、障害の有無などにかかわらず、出来るだけ多くの人々が利用できることを目指した設計のこと。",
   "en": "Universal design — design that as many people as possible can use, regardless of age, ability, language, etc.",
   "c": "house"
  },
  {
   "id": "g91",
   "t": "リネン",
   "tp": "リネン",
   "r": "りねん",
   "d": "シーツやタオルのこと。",
   "dp": "シーツやタオルのこと。",
   "en": "Linen — sheets, towels and other cloth items.",
   "c": "house"
  },
  {
   "id": "g92",
   "t": "リピーター",
   "tp": "リピーター",
   "r": "りぴーたー",
   "d": "<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>を<ruby>過去<rt>かこ</rt></ruby>に<ruby>利用<rt>りよう</rt></ruby>したことがあり、その<ruby>後<rt>あと</rt></ruby>も<ruby>何<rt>なん</rt></ruby><ruby>度<rt>ど</rt></ruby>か<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>しご<ruby>利用<rt>りよう</rt></ruby>いただいているお<ruby>客様<rt>きゃくさま</rt></ruby>のこと。",
   "dp": "宿泊施設を過去に利用したことがあり、その後も何度か繰り返しご利用いただいているお客様のこと。",
   "en": "Repeater — a regular guest who comes back again and again.",
   "c": "marketing"
  },
  {
   "id": "g93",
   "t": "<ruby>礼儀作法<rt>れいぎさほう</rt></ruby>",
   "tp": "礼儀作法",
   "r": "れいぎさほう",
   "d": "その<ruby>場面<rt>ばめん</rt></ruby>でとらなければいけない<ruby>作法<rt>さほう</rt></ruby>（マナー）のこと。",
   "dp": "その場面でとらなければいけない作法（マナー）のこと。",
   "en": "Etiquette — the proper manners for each situation.",
   "c": "general"
  },
  {
   "id": "g94",
   "t": "レベニューマネジメント",
   "tp": "レベニューマネジメント",
   "r": "れべにゅーまねじめんと",
   "d": "<ruby>戦略<rt>せんりゃく</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>施設<rt>しせつ</rt></ruby>の<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>販売<rt>はんばい</rt></ruby>し、より<ruby>効率<rt>こうりつ</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>利益<rt>りえき</rt></ruby>を<ruby>確保<rt>かくほ</rt></ruby>するべく、<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>をコントロールすること。",
   "dp": "戦略的に施設の客室を販売し、より効率的に利益を確保するべく、客室の価格をコントロールすること。",
   "en": "Revenue management — controlling room prices strategically to maximize profit (ADR × OCC = RevPAR).",
   "c": "marketing"
  },
  {
   "id": "g95",
   "t": "<ruby>連泊<rt>れんぱく</rt></ruby>",
   "tp": "連泊",
   "r": "れんぱく",
   "d": "<ruby>同<rt>おな</rt></ruby>じ<ruby>宿泊施設<rt>しゅくはくしせつ</rt></ruby>で2<ruby>泊<rt>はく</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>の<ruby>連続<rt>れんぞく</rt></ruby>した<ruby>宿泊<rt>しゅくはく</rt></ruby>のこと。",
   "dp": "同じ宿泊施設で2泊以上の連続した宿泊のこと。",
   "en": "Consecutive stay — staying two or more nights in a row at the same hotel.",
   "c": "front"
  },
  {
   "id": "g7",
   "t": "ヴィーガン",
   "tp": "ヴィーガン",
   "r": "ゔぃーがん",
   "d": "ベジタリアンの<ruby>中<rt>なか</rt></ruby>で、<ruby>卵製品<rt>らんせいひん</rt></ruby>と<ruby>乳製品<rt>にゅうせいひん</rt></ruby>などを<ruby>含<rt>ふく</rt></ruby>んだ<ruby>一切<rt>いっさい</rt></ruby>の<ruby>動物<rt>どうぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby><ruby>食品<rt>しょくひん</rt></ruby>を<ruby>口<rt>くち</rt></ruby>にしない<ruby>人<rt>ひと</rt></ruby>のこと。",
   "dp": "ベジタリアンの中で、卵製品と乳製品などを含んだ一切の動物性食品を口にしない人のこと。",
   "en": "Vegan — a vegetarian who eats no animal products at all, including eggs and dairy.",
   "c": "restaurant"
  }
 ],
 "categories": [
  {
   "id": "front",
   "jp": "フロント",
   "en": "Front Desk"
  },
  {
   "id": "house",
   "jp": "<ruby>客室<rt>きゃくしつ</rt></ruby>・<ruby>施設<rt>しせつ</rt></ruby>",
   "en": "Housekeeping & Facility"
  },
  {
   "id": "restaurant",
   "jp": "レストラン・<ruby>宴会<rt>えんかい</rt></ruby>",
   "en": "Restaurant & Banquet"
  },
  {
   "id": "safety",
   "jp": "<ruby>安全<rt>あんぜん</rt></ruby>・<ruby>衛生<rt>えいせい</rt></ruby>",
   "en": "Safety & Hygiene"
  },
  {
   "id": "marketing",
   "jp": "<ruby>企画<rt>きかく</rt></ruby>・<ruby>経営<rt>けいえい</rt></ruby>",
   "en": "Planning & Management"
  },
  {
   "id": "general",
   "jp": "<ruby>基本<rt>きほん</rt></ruby>・<ruby>法律<rt>ほうりつ</rt></ruby>",
   "en": "General & Law"
  }
 ]
};

/* ---------- Shared helpers (used by index.html and vocabulary.html) ---------- */
var SSW = (function () {
  var P = 'ssw2_';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) {} }
  function del(k) { try { localStorage.removeItem(P + k); } catch (e) {} }
  var root = document.documentElement;

  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function applyTheme() {
    var t = get('theme', null);
    if (t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    var b = document.getElementById('themeBtn');
    if (b) { var d = isDark(); b.textContent = d ? '☀ ライト' : '☾ ダーク'; b.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode'); }
  }
  function applyFuri() {
    var on = get('furi', true);
    document.body.classList.toggle('no-furi', !on);
    var b = document.getElementById('furiBtn');
    if (b) { b.textContent = 'ふりがな ' + (on ? 'ON' : 'OFF'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  }
  function headH() {
    var h = document.querySelector('.site-head');
    if (h) root.style.setProperty('--head-h', h.offsetHeight + 'px');
  }
  function initHeader() {
    applyTheme(); applyFuri(); headH();
    var tb = document.getElementById('themeBtn');
    if (tb) tb.addEventListener('click', function () { set('theme', isDark() ? 'light' : 'dark'); applyTheme(); });
    var fb = document.getElementById('furiBtn');
    if (fb) fb.addEventListener('click', function () { set('furi', !get('furi', true)); applyFuri(); headH(); });
    window.addEventListener('resize', headH);
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', applyTheme);
    }
  }
  /* learned vocabulary is shared between both pages (keyed by the plain term) */
  function learned() { return get('learned', {}); }
  function isLearned(k) { return !!learned()[k]; }
  function toggleLearned(k) { var l = learned(); if (l[k]) delete l[k]; else l[k] = 1; set('learned', l); return !!l[k]; }
  function kata2hira(s) { return String(s).replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  function learnBtnHTML(k) {
    var on = isLearned(k);
    return '<button type="button" class="learn" data-learn="' + encodeURIComponent(k) + '" aria-pressed="' + on + '">' + (on ? '✓ <ruby>覚<rt>おぼ</rt></ruby>えた' : '<ruby>覚<rt>おぼ</rt></ruby>えた？') + '</button>';
  }
  function bindLearn(container, onChange) {
    container.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-learn]');
      if (!b) return;
      ev.stopPropagation();
      var k = decodeURIComponent(b.getAttribute('data-learn'));
      var on = toggleLearned(k);
      document.querySelectorAll('[data-learn="' + b.getAttribute('data-learn') + '"]').forEach(function (x) {
        x.setAttribute('aria-pressed', on); x.innerHTML = on ? '✓ <ruby>覚<rt>おぼ</rt></ruby>えた' : '<ruby>覚<rt>おぼ</rt></ruby>えた？';
      });
      if (onChange) onChange(k, on);
    });
  }
  return { get: get, set: set, del: del, initHeader: initHeader, isLearned: isLearned, learnBtnHTML: learnBtnHTML, bindLearn: bindLearn, kata2hira: kata2hira, learned: learned };
})();
