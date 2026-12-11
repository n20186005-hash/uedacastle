interface GoogleMapsReview {
  name: string;
  score: number;
  count: number;
  date: string;
  url: string;
}

export const nearbyGoogleReviews: Readonly<Record<string, GoogleMapsReview | undefined>> = {
  "aisome-no-yu": {
    "score": 4,
    "count": 1281,
    "name": "別所温泉 相染閣 あいそめの湯",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=881012604358032157&hl=ja"
  },
  "anrakuji": {
    "score": 4.3,
    "count": 923,
    "name": "安楽寺",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=2294870256127919983&hl=ja"
  },
  "bessho-forest-park": {
    "score": 3.7,
    "count": 62,
    "name": "別所温泉森林公園",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=1896154006805241100&hl=ja"
  },
  "bessho-oyu": {
    "score": 4.2,
    "count": 519,
    "name": "別所温泉 大湯",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=18017120493788165761&hl=ja"
  },
  "chuzenji": {
    "score": 4.1,
    "count": 161,
    "name": "龍王山中禅寺",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=14155181016681840976&hl=ja"
  },
  "fujimoto-sericulture-museum": {
    "score": 3,
    "count": 1,
    "name": "藤本蚕業歴史館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=1094560180792133269&hl=ja"
  },
  "ikushima-tarushima": {
    "score": 4.3,
    "count": 2844,
    "name": "生島足島神社",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=4247421503368231875&hl=ja"
  },
  "inagura-rice-terraces": {
    "score": 4.1,
    "count": 499,
    "name": "稲倉の棚田",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=12236307580242324318&hl=ja"
  },
  "ishikuma-shrine": {
    "score": 4.1,
    "count": 10,
    "name": "石久摩神社",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=5429877551865739859&hl=ja"
  },
  "itagaki-nobukata-grave": {
    "score": 3.8,
    "count": 17,
    "name": "板垣駿河守信方の墓",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=17000761098997986801&hl=ja"
  },
  "iwabana": {
    "score": 4.1,
    "count": 116,
    "name": "半過岩鼻",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=15224735736212114567&hl=ja"
  },
  "jorakuji": {
    "score": 4.2,
    "count": 403,
    "name": "常楽寺 北向観音本坊",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=14863579465227812126&hl=ja"
  },
  "kakeyu-monju-hall": {
    "score": 4.3,
    "count": 105,
    "name": "文殊堂",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=16268338779673546198&hl=ja"
  },
  "karasawa-falls": {
    "score": 4.3,
    "count": 356,
    "name": "唐沢の滝",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=4637073973772674092&hl=ja"
  },
  "kitamuki-kannon": {
    "score": 4.2,
    "count": 2719,
    "name": "北向観音",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=8241776050587908814&hl=ja"
  },
  "koiwai-tsumugi-workshop": {
    "score": 4.6,
    "count": 31,
    "name": "小岩井紬工房",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=977844783365586758&hl=ja"
  },
  "kokubunji-museum": {
    "score": 3.7,
    "count": 67,
    "name": "信濃国分寺資料館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=2035153519541643691&hl=ja"
  },
  "maruko-folk-museum": {
    "score": 3.5,
    "count": 42,
    "name": "丸子郷土博物館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=6693401890223891752&hl=ja"
  },
  "mugonkan": {
    "score": 4.5,
    "count": 1067,
    "name": "戦没画学生慰霊美術館 無言館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=9468596164928033426&hl=ja"
  },
  "ryukoin": {
    "score": 4,
    "count": 84,
    "name": "曹洞宗 宝珠山 龍光院.",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=15088019050192979927&hl=ja"
  },
  "sanada-chokokuji": {
    "score": 4.2,
    "count": 300,
    "name": "真田山 長谷寺",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=11323177609827137792&hl=ja"
  },
  "sanada-history-museum": {
    "score": 3.8,
    "count": 779,
    "name": "真田氏歴史館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=13341754932171299074&hl=ja"
  },
  "sanada-honjo-ruins": {
    "score": 3.9,
    "count": 450,
    "name": "真田本城跡",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=4473841966047340060&hl=ja"
  },
  "sanada-taiheiki-museum": {
    "score": 4,
    "count": 296,
    "name": "池波正太郎 真田太平記館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=9159738194478774086&hl=ja"
  },
  "santomyuze": {
    "score": 4.2,
    "count": 876,
    "name": "上田市立美術館(サントミューゼ)",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=6424358023121975892&hl=ja"
  },
  "shinano-kokubunji": {
    "score": 4.3,
    "count": 667,
    "name": "八日堂 信濃国分寺",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=14082632783393061725&hl=ja"
  },
  "shinshu-music-village": {
    "score": 4.1,
    "count": 554,
    "name": "信州国際音楽村",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=10314915148139586467&hl=ja"
  },
  "shinshu-textile-auditorium": {
    "score": 4.7,
    "count": 3,
    "name": "信州大学繊維学部講堂",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=7508252705564565076&hl=ja"
  },
  "shioda-castle-ruins": {
    "score": 3.8,
    "count": 40,
    "name": "塩田城跡",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=13179983345113978287&hl=ja"
  },
  "sugadaira-nature-center": {
    "score": 3.7,
    "count": 99,
    "name": "菅平高原自然館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=10991564769900142232&hl=ja"
  },
  "takeshi-lamp-museum": {
    "score": 4,
    "count": 81,
    "name": "上田市 武石ともしび博物館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=12754467296017074024&hl=ja"
  },
  "tokidakan-silk-mill": {
    "score": 4.1,
    "count": 69,
    "name": "常田館製糸場",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=9577154564447394151&hl=ja"
  },
  "ueda-city-museum": {
    "score": 4,
    "count": 221,
    "name": "上田市立博物館",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=7625427206590845755&hl=ja"
  },
  "ueda-domain-residence": {
    "score": 3.9,
    "count": 73,
    "name": "上田藩主居館跡",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=987771498699897384&hl=ja"
  },
  "ueda-sanshu-office": {
    "score": 4.5,
    "count": 2,
    "name": "上田蚕種（株）",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=4223189883024231198&hl=ja"
  },
  "yamaga-shrine": {
    "score": 4.3,
    "count": 475,
    "name": "山家神社",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=291887141049058862&hl=ja"
  },
  "yanagimachi": {
    "score": 3.8,
    "count": 736,
    "name": "上田城下町 柳町（北国街道上田宿）",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=436715150998416048&hl=ja"
  },
  "zensanji": {
    "score": 4.3,
    "count": 558,
    "name": "独鈷山前山寺",
    "date": "2026-12-11",
    "url": "https://www.google.com/maps?cid=6918262087277660553&hl=ja"
  }
};
