<template>
    <div>

    </div>
</template>

<script>
export default {
    name: 'N5Data',

    data() {
        return {
            N5KanjiDictionary: [
                {
                    kanji: "日",
                    onyomi: "ニチ",
                    onyomiRomaji: "nichi, jitsu",
                    kunyomi: "ひ",
                    kunyomiRomaji: "hi, -bi, -ka",
                    meaning: "day, sun, Japan, counter for days"
                },
                {
                    kanji: "一",
                    onyomi: "イチ",
                    onyomiRomaji: "ichi",
                    kunyomi: "ひと",
                    kunyomiRomaji: "hito(tsu)",
                    meaning: "one, 1"
                },
                {
                    kanji: "国",
                    onyomi: "コク",
                    onyomiRomaji: "koku",
                    kunyomi: "くに",
                    kunyomiRomaji: "kuni",
                    meaning: "country"
                },
                {
                    kanji: "人",
                    onyomi: "ジン",
                    onyomiRomaji: "jin, nin",
                    kunyomi: "ひと",
                    kunyomiRomaji: "hito",
                    meaning: "person"
                },
                {
                    kanji: "年",
                    onyomi: "ネン",
                    onyomiRomaji: "nen",
                    kunyomi: "とし",
                    kunyomiRomaji: "toshi",
                    meaning: "year, counter for years"
                },
                {
                    kanji: "大",
                    onyomi: "ダイ",
                    onyomiRomaji: "dai, tai",
                    kunyomi: "おお",
                    kunyomiRomaji: "oo(kii)",
                    meaning: "large, big"
                },
                {
                    kanji: "十",
                    onyomi: "ジュウ",
                    onyomiRomaji: "juu",
                    kunyomi: "とお",
                    kunyomiRomaji: "tou, to",
                    meaning: "ten, 10"
                },
                {
                    kanji: "二",
                    onyomi: "ニ",
                    onyomiRomaji: "ni, ji",
                    kunyomi: "ふた",
                    kunyomiRomaji: "futa(tsu)",
                    meaning: "two, 2"
                },
                {
                    kanji: "本",
                    onyomi: "ホン",
                    onyomiRomaji: "hon",
                    kunyomi: "もと",
                    kunyomiRomaji: "moto",
                    meaning: "book, present, true, counter for long cylindrical things"
                },
                {
                    kanji: "中",
                    onyomi: "チュウ",
                    onyomiRomaji: "chuu",
                    kunyomi: "なか",
                    kunyomiRomaji: "naka, uchi, ata(ru)",
                    meaning: "in, inside, middle, mean, center"
                },
                {
                    kanji: "長",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "なが",
                    kunyomiRomaji: "naga(i), osa",
                    meaning: "long, leader, superior, senior"
                },
                {
                    kanji: "出",
                    onyomi: "シュツ",
                    onyomiRomaji: "shutsu, sui",
                    kunyomi: "で",
                    kunyomiRomaji: "de(ru), da(su), i(deru)",
                    meaning: "exit, leave, go out"
                },
                {
                    kanji: "三",
                    onyomi: "サン",
                    onyomiRomaji: "san",
                    kunyomi: "み",
                    kunyomiRomaji: "mi(tsu)",
                    meaning: "three, 3"
                },
                {
                    kanji: "時",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "とき",
                    kunyomiRomaji: "toki, doki",
                    meaning: "time, hour"
                },
                {
                    kanji: "行",
                    onyomi: "コウ",
                    onyomiRomaji: "kou, gyou, an",
                    kunyomi: "い",
                    kunyomiRomaji: "i(ku), yu(ku), okona(u)",
                    meaning: "going, journey, carry out, line, row"
                },
                {
                    kanji: "見",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "み",
                    kunyomiRomaji: "mi(ru), mi(seru)",
                    meaning: "see, hopes, chances, idea, opinion, look at, visible"
                },
                {
                    kanji: "月",
                    onyomi: "ゲツ",
                    onyomiRomaji: "getsu, gatsu",
                    kunyomi: "つき",
                    kunyomiRomaji: "tsuki",
                    meaning: "month, moon"
                },
                {
                    kanji: "分",
                    onyomi: "ブン",
                    onyomiRomaji: "bun, fun, bu",
                    kunyomi: "わ",
                    kunyomiRomaji: "wa(keru)",
                    meaning: "part, minute of time, understand"
                },
                {
                    kanji: "後",
                    onyomi: "ゴ",
                    onyomiRomaji: "go, kou",
                    kunyomi: "のち",
                    kunyomiRomaji: "nochi, ushi(ro), ato",
                    meaning: "behind, back, later"
                },
                {
                    kanji: "前",
                    onyomi: "ゼン",
                    onyomiRomaji: "zen",
                    kunyomi: "まえ",
                    kunyomiRomaji: "mae",
                    meaning: "in front, before"
                },
                {
                    kanji: "生",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "い",
                    kunyomiRomaji: "i(kiru), u(mu), o(u), ha(eru), nama",
                    meaning: "life, genuine, birth"
                },
                {
                    kanji: "五",
                    onyomi: "ゴ",
                    onyomiRomaji: "go",
                    kunyomi: "いつ",
                    kunyomiRomaji: "itsu(tsu)",
                    meaning: "five, 5"
                },
                {
                    kanji: "間",
                    onyomi: "カン",
                    onyomiRomaji: "kan, ken",
                    kunyomi: "あいだ",
                    kunyomiRomaji: "aida, ma, ai",
                    meaning: "interval, space"
                },
                {
                    kanji: "上",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou, shou, shan",
                    kunyomi: "うえ",
                    kunyomiRomaji: "ue, uwa, kami, a(geru), nobo(ru), tatematsu(ru)",
                    meaning: "above, up"
                },
                {
                    kanji: "東",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "ひがし",
                    kunyomiRomaji: "higashi",
                    meaning: "east"
                },
                {
                    kanji: "四",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(tsu), yon",
                    meaning: "four, 4"
                },
                {
                    kanji: "今",
                    onyomi: "コン",
                    onyomiRomaji: "kon, kin",
                    kunyomi: "いま",
                    kunyomiRomaji: "ima",
                    meaning: "now; the present"
                },
                {
                    kanji: "金",
                    onyomi: "キン",
                    onyomiRomaji: "kin, kon, gon",
                    kunyomi: "かね",
                    kunyomiRomaji: "kane, kana, gane",
                    meaning: "gold"
                },
                {
                    kanji: "九",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu, ku",
                    kunyomi: "ここの",
                    kunyomiRomaji: "kokono(tsu)",
                    meaning: "nine, 9"
                },
                {
                    kanji: "入",
                    onyomi: "ニュウ",
                    onyomiRomaji: "nyuu",
                    kunyomi: "い",
                    kunyomiRomaji: "i(ru), hai(ru)",
                    meaning: "enter, insert"
                },
                {
                    kanji: "学",
                    onyomi: "ガク",
                    onyomiRomaji: "gaku",
                    kunyomi: "まな",
                    kunyomiRomaji: "mana(bu)",
                    meaning: "study, learning, science"
                },
                {
                    kanji: "高",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "たか",
                    kunyomiRomaji: "taka(i)",
                    meaning: "tall, high, expensive"
                },
                {
                    kanji: "円",
                    onyomi: "エン",
                    onyomiRomaji: "en",
                    kunyomi: "まる",
                    kunyomiRomaji: "maru(i)",
                    meaning: "circle, yen, round"
                },
                {
                    kanji: "子",
                    onyomi: "シ",
                    onyomiRomaji: "shi, su, tsu",
                    kunyomi: "こ",
                    kunyomiRomaji: "ko, ne",
                    meaning: "child"
                },
                {
                    kanji: "外",
                    onyomi: "ガイ",
                    onyomiRomaji: "gai, ge",
                    kunyomi: "そと",
                    kunyomiRomaji: "soto, hoka, hazu-, to-",
                    meaning: "outside"
                },
                {
                    kanji: "八",
                    onyomi: "ハチ",
                    onyomiRomaji: "hachi",
                    kunyomi: "や",
                    kunyomiRomaji: "ya(tsu), you",
                    meaning: "eight, 8"
                },
                {
                    kanji: "六",
                    onyomi: "ロク",
                    onyomiRomaji: "roku",
                    kunyomi: "む",
                    kunyomiRomaji: "mu(tsu), mui",
                    meaning: "six, 6"
                },
                {
                    kanji: "下",
                    onyomi: "カ",
                    onyomiRomaji: "ka, ge",
                    kunyomi: "した",
                    kunyomiRomaji: "shita, shimo, moto, sa(geru), kuda(ru), o(rosu)",
                    meaning: "below, down, descend, give, low, inferior"
                },
                {
                    kanji: "来",
                    onyomi: "ライ",
                    onyomiRomaji: "rai, tai",
                    kunyomi: "く",
                    kunyomiRomaji: "kuru, kitaru, ki, ko",
                    meaning: "come, due, next, cause, become"
                },
                {
                    kanji: "気",
                    onyomi: "キ",
                    onyomiRomaji: "ki, ke",
                    kunyomi: "いき",
                    kunyomiRomaji: "iki",
                    meaning: "spirit, mind, air, atmosphere, mood"
                },
                {
                    kanji: "小",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "ちい",
                    kunyomiRomaji: "chii(sai), ko-, o-, sa-",
                    meaning: "little, small"
                },
                {
                    kanji: "七",
                    onyomi: "シチ",
                    onyomiRomaji: "shichi",
                    kunyomi: "なな",
                    kunyomiRomaji: "nana(tsu), nano",
                    meaning: "seven, 7"
                },
                {
                    kanji: "山",
                    onyomi: "サン",
                    onyomiRomaji: "san, sen",
                    kunyomi: "やま",
                    kunyomiRomaji: "yama",
                    meaning: "mountain"
                },
                {
                    kanji: "話",
                    onyomi: "ワ",
                    onyomiRomaji: "wa",
                    kunyomi: "はな",
                    kunyomiRomaji: "hana(su), hanashi",
                    meaning: "tale, talk"
                },
                {
                    kanji: "女",
                    onyomi: "ジョ",
                    onyomiRomaji: "jo",
                    kunyomi: "おんな",
                    kunyomiRomaji: "onnna, me",
                    meaning: "woman, female"
                },
                {
                    kanji: "北",
                    onyomi: "ホク",
                    onyomiRomaji: "hoku",
                    kunyomi: "きた",
                    kunyomiRomaji: "kita",
                    meaning: "north"
                },
                {
                    kanji: "午",
                    onyomi: "ゴ",
                    onyomiRomaji: "go",
                    kunyomi: "うま",
                    kunyomiRomaji: "uma",
                    meaning: "noon, sign of the horse"
                },
                {
                    kanji: "百",
                    onyomi: "ヒャク",
                    onyomiRomaji: "hyaku, byaku",
                    kunyomi: "もも",
                    kunyomiRomaji: "momo",
                    meaning: "hundred"
                },
                {
                    kanji: "書",
                    onyomi: "ショ",
                    onyomiRomaji: "sho",
                    kunyomi: "か",
                    kunyomiRomaji: "kaku",
                    meaning: "write"
                },
                {
                    kanji: "先",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "さき",
                    kunyomiRomaji: "saki, ma(zu)",
                    meaning: "before, ahead, previous, future, precedence"
                },
                {
                    kanji: "名",
                    onyomi: "メイ",
                    onyomiRomaji: "mei, myou",
                    kunyomi: "な",
                    kunyomiRomaji: "na",
                    meaning: "name, noted, distinguished, reputation"
                },
                {
                    kanji: "川",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "かわ",
                    kunyomiRomaji: "kawa",
                    meaning: "river, stream"
                },
                {
                    kanji: "千",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "ち",
                    kunyomiRomaji: "chi",
                    meaning: "thousand, 1000"
                },
                {
                    kanji: "水",
                    onyomi: "スイ",
                    onyomiRomaji: "sui",
                    kunyomi: "みず",
                    kunyomiRomaji: "mizu",
                    meaning: "water"
                },
                {
                    kanji: "半",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "なか",
                    kunyomiRomaji: "naka(ba)",
                    meaning: "half, middle, odd number, semi-"
                },
                {
                    kanji: "男",
                    onyomi: "ダン",
                    onyomiRomaji: "dan, nan",
                    kunyomi: "おとこ",
                    kunyomiRomaji: "otoko, o",
                    meaning: "male, man"
                },
                {
                    kanji: "西",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, sai",
                    kunyomi: "にし",
                    kunyomiRomaji: "nishi",
                    meaning: "west"
                },
                {
                    kanji: "電",
                    onyomi: "デン",
                    onyomiRomaji: "den",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "electricity; electric powered"
                },
                {
                    kanji: "校",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "school, exam"
                },
                {
                    kanji: "語",
                    onyomi: "ゴ",
                    onyomiRomaji: "go",
                    kunyomi: "かた",
                    kunyomiRomaji: "kata(ru)",
                    meaning: "word, speech, language"
                },
                {
                    kanji: "土",
                    onyomi: "ド",
                    onyomiRomaji: "do, to",
                    kunyomi: "つち",
                    kunyomiRomaji: "tsuchi",
                    meaning: "soil, earth, ground"
                },
                {
                    kanji: "木",
                    onyomi: "ボク",
                    onyomiRomaji: "boku, moku",
                    kunyomi: "き",
                    kunyomiRomaji: "ki, ko",
                    meaning: "tree, wood"
                },
                {
                    kanji: "聞",
                    onyomi: "ブン",
                    onyomiRomaji: "bun, mon",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(ku)",
                    meaning: "to hear; to listen; to ask"
                },
                {
                    kanji: "食",
                    onyomi: "ショク",
                    onyomiRomaji: "shoku, jiki",
                    kunyomi: "く",
                    kunyomiRomaji: "k(u), ta(beru), ha(mu)",
                    meaning: "eat, food"
                },
                {
                    kanji: "車",
                    onyomi: "シャ",
                    onyomiRomaji: "sha",
                    kunyomi: "くるま",
                    kunyomiRomaji: "kuruma",
                    meaning: "car, wheel"
                },
                {
                    kanji: "何",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "なに",
                    kunyomiRomaji: "nani, nan",
                    meaning: "what"
                },
                {
                    kanji: "南",
                    onyomi: "ナン",
                    onyomiRomaji: "nan, na",
                    kunyomi: "みなみ",
                    kunyomiRomaji: "minami",
                    meaning: "south"
                },
                {
                    kanji: "万",
                    onyomi: "マン",
                    onyomiRomaji: "man, ban",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "ten thousand, 10000"
                },
                {
                    kanji: "毎",
                    onyomi: "マイ",
                    onyomiRomaji: "mai",
                    kunyomi: "ごと",
                    kunyomiRomaji: "goto(ni)",
                    meaning: "every"
                },
                {
                    kanji: "白",
                    onyomi: "ハク",
                    onyomiRomaji: "haku, byaku",
                    kunyomi: "しろ",
                    kunyomiRomaji: "shiro(i)",
                    meaning: "white"
                },
                {
                    kanji: "天",
                    onyomi: "テン",
                    onyomiRomaji: "ten",
                    kunyomi: "あまつ",
                    kunyomiRomaji: "amatsu",
                    meaning: "heavens, sky, imperial"
                },
                {
                    kanji: "母",
                    onyomi: "ボ",
                    onyomiRomaji: "bo",
                    kunyomi: "はは",
                    kunyomiRomaji: "haha, kaa",
                    meaning: "mother"
                },
                {
                    kanji: "火",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "ひ",
                    kunyomiRomaji: "hi, bi, ho",
                    meaning: "fire"
                },
                {
                    kanji: "右",
                    onyomi: "ウ",
                    onyomiRomaji: "u, yuu",
                    kunyomi: "みぎ",
                    kunyomiRomaji: "migi",
                    meaning: "right (direction)"
                },
                {
                    kanji: "読",
                    onyomi: "ドク",
                    onyomiRomaji: "doku, toku, tou",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(mu)",
                    meaning: "to read"
                },
                {
                    kanji: "友",
                    onyomi: "ユウ",
                    onyomiRomaji: "yuu",
                    kunyomi: "とも",
                    kunyomiRomaji: "tomo",
                    meaning: "friend"
                },
                {
                    kanji: "左",
                    onyomi: "サ",
                    onyomiRomaji: "sa, sha",
                    kunyomi: "ひだり",
                    kunyomiRomaji: "hidari",
                    meaning: "left"
                },
                {
                    kanji: "休",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "やす",
                    kunyomiRomaji: "yasu(mu)",
                    meaning: "rest, day off, retire, sleep"
                },
                {
                    kanji: "父",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "ちち",
                    kunyomiRomaji: "chichi, tou",
                    meaning: "father"
                },
                {
                    kanji: "雨",
                    onyomi: "ウ",
                    onyomiRomaji: "u",
                    kunyomi: "あめ",
                    kunyomiRomaji: "ame, ama",
                    meaning: "rain"
                }
            ],

            //----------------------------------------------------------------------------------------------------//
            N5VocabDictionary: [
                {
                    word: "浴びる",
                    vocabJp: "あびる",
                    vocab: "abiru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to bathe, to shower"
                },
                {
                    word: "危ない",
                    vocabJp: "あぶない",
                    vocab: "abunai",
                    type: "Adjective, い-adjective",
                    meaning: "dangerous"
                },
                {
                    word: "あっち",
                    vocabJp: "",
                    vocab: "acchi",
                    type: "Pronoun",
                    meaning: "over there"
                },
                {
                    word: "あちら",
                    vocabJp: "",
                    vocab: "achira",
                    type: "Pronoun",
                    meaning: "there"
                },
                {
                    word: "上げる",
                    vocabJp: "あげる",
                    vocab: "ageru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to raise; to elevate; to give"
                },
                {
                    word: "赤",
                    vocabJp: "あか",
                    vocab: "aka",
                    type: "Noun",
                    meaning: "red; crimson; scarlet​"
                },
                {
                    word: "赤い",
                    vocabJp: "あかい",
                    vocab: "akai",
                    type: "Adjective, い-adjective",
                    meaning: "red; crimson; scarlet​"
                },
                {
                    word: "明るい",
                    vocabJp: "あかるい",
                    vocab: "akarui",
                    type: "Adjective, い-adjective",
                    meaning: "bright; light"
                },
                {
                    word: "開ける",
                    vocabJp: "あける",
                    vocab: "akeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to open (a door, etc.); to unwrap (e.g. parcel, package); to unlock"
                },
                {
                    word: "秋",
                    vocabJp: "あき",
                    vocab: "aki",
                    type: "Noun",
                    meaning: "autumn; fall"
                },
                {
                    word: "開く",
                    vocabJp: "あく",
                    vocab: "aku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to open (e.g. doors, business, etc)"
                },
                {
                    word: "甘い",
                    vocabJp: "あまい",
                    vocab: "amai",
                    type: "Adjective, い-adjective",
                    meaning: "sweet; sweet-tasting; sugary; naive; indulgent"
                },
                {
                    word: "雨",
                    vocabJp: "あめ",
                    vocab: "ame",
                    type: "Noun",
                    meaning: "rain"
                },
                {
                    word: "飴",
                    vocabJp: "あめ",
                    vocab: "ame",
                    type: "Noun",
                    meaning: "candy"
                },
                {
                    word: "あなた",
                    vocabJp: "",
                    vocab: "anata",
                    type: "Pronoun",
                    meaning: "you"
                },
                {
                    word: "姉",
                    vocabJp: "あね",
                    vocab: "ane",
                    type: "Noun",
                    meaning: "older sister; elder sister​"
                },
                {
                    word: "兄",
                    vocabJp: "あに",
                    vocab: "ani",
                    type: "Noun",
                    meaning: "elder brother; older brother​"
                },
                {
                    word: "あの",
                    vocabJp: "",
                    vocab: "ano",
                    type: "Pre-noun adjectival",
                    meaning: "that"
                },
                {
                    word: "青",
                    vocabJp: "あお",
                    vocab: "ao",
                    type: "Noun",
                    meaning: "blue; azure"
                },
                {
                    word: "青い",
                    vocabJp: "あおい",
                    vocab: "aoi",
                    type: "Adjective, い-adjective",
                    meaning: "blue; azure"
                },
                {
                    word: "アパート",
                    vocabJp: "",
                    vocab: "apaato",
                    type: "Noun, Katakana",
                    meaning: "apartment"
                },
                {
                    word: "洗う",
                    vocabJp: "あらう",
                    vocab: "arau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to wash"
                },
                {
                    word: "あれ",
                    vocabJp: "",
                    vocab: "are",
                    type: "Pronoun",
                    meaning: "that"
                },
                {
                    word: "ある",
                    vocabJp: "",
                    vocab: "aru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be, to have"
                },
                {
                    word: "歩く",
                    vocabJp: "あるく",
                    vocab: "aruku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to walk"
                },
                {
                    word: "朝",
                    vocabJp: "あさ",
                    vocab: "asa",
                    type: "Noun",
                    meaning: "morning"
                },
                {
                    word: "朝ご飯",
                    vocabJp: "あさごはん",
                    vocab: "asagohan",
                    type: "Noun",
                    meaning: "breakfast"
                },
                {
                    word: "明後日",
                    vocabJp: "あさって",
                    vocab: "asatte",
                    type: "Noun",
                    meaning: "day after tomorrow"
                },
                {
                    word: "足",
                    vocabJp: "あし",
                    vocab: "ashi",
                    type: "Noun",
                    meaning: "foot; leg; paw; arm"
                },
                {
                    word: "明日",
                    vocabJp: "あした",
                    vocab: "ashita",
                    type: "Noun, Temporal noun",
                    meaning: "tomorrow"
                },
                {
                    word: "遊ぶ",
                    vocabJp: "あそぶ",
                    vocab: "asobu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to play; to enjoy oneself"
                },
                {
                    word: "あそこ",
                    vocabJp: "",
                    vocab: "asoko",
                    type: "Pronoun",
                    meaning: "over there"
                },
                {
                    word: "頭",
                    vocabJp: "あたま",
                    vocab: "atama",
                    type: "Noun",
                    meaning: "head"
                },
                {
                    word: "新しい",
                    vocabJp: "あたらしい",
                    vocab: "atarashii",
                    type: "Adjective, い-adjective",
                    meaning: "new; novel; fresh; recent; latest"
                },
                {
                    word: "暖かい",
                    vocabJp: "あたたかい",
                    vocab: "atatakai",
                    type: "Adjective, い-adjective",
                    meaning: "warm"
                },
                {
                    word: "後",
                    vocabJp: "あと",
                    vocab: "ato",
                    type: "Noun",
                    meaning: "behind; after; remainder; left; also"
                },
                {
                    word: "暑い",
                    vocabJp: "あつい",
                    vocab: "atsui",
                    type: "Adjective, い-adjective",
                    meaning: "hot; sultry"
                },
                {
                    word: "厚い",
                    vocabJp: "あつい",
                    vocab: "atsui",
                    type: "Adjective, い-adjective",
                    meaning: "thick"
                },
                {
                    word: "熱い",
                    vocabJp: "あつい",
                    vocab: "atsui",
                    type: "Adjective, い-adjective",
                    meaning: "hot"
                },
                {
                    word: "会う",
                    vocabJp: "あう",
                    vocab: "au",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to meet; to encounter; to see"
                },
                {
                    word: "晩ご飯",
                    vocabJp: "ばんごはん",
                    vocab: "bangohan",
                    type: "Noun",
                    meaning: "dinner; evening meal"
                },
                {
                    word: "番号",
                    vocabJp: "ばんごう",
                    vocab: "bangou",
                    type: "Noun",
                    meaning: "number"
                },
                {
                    word: "バス",
                    vocabJp: "",
                    vocab: "basu",
                    type: "Noun, Katakana",
                    meaning: "bus"
                },
                {
                    word: "バター",
                    vocabJp: "",
                    vocab: "bataa",
                    type: "Noun, Katakana",
                    meaning: "butter​"
                },
                {
                    word: "ベッド",
                    vocabJp: "",
                    vocab: "beddo",
                    type: "Noun, Katakana",
                    meaning: "bed"
                },
                {
                    word: "勉強",
                    vocabJp: "べんきょう",
                    vocab: "benkyou",
                    type: "Noun, Suru verb",
                    meaning: "to study"
                },
                {
                    word: "便利",
                    vocabJp: "べんり",
                    vocab: "benri",
                    type: "な-adjective",
                    meaning: "convenient; handy; useful"
                },
                {
                    word: "ボールペン",
                    vocabJp: "",
                    vocab: "boorupen",
                    type: "Noun, Katakana",
                    meaning: "ball-point pen"
                },
                {
                    word: "ボタン",
                    vocabJp: "",
                    vocab: "botan",
                    type: "Noun, Katakana",
                    meaning: "button"
                },
                {
                    word: "帽子",
                    vocabJp: "ぼうし",
                    vocab: "boushi",
                    type: "Noun",
                    meaning: "hat; cap"
                },
                {
                    word: "文章",
                    vocabJp: "ぶんしょう",
                    vocab: "bunshou",
                    type: "Noun",
                    meaning: "sentence"
                },
                {
                    word: "豚肉",
                    vocabJp: "ぶたにく",
                    vocab: "butaniku",
                    type: "Noun",
                    meaning: "pork"
                },
                {
                    word: "病院",
                    vocabJp: "びょういん",
                    vocab: "byouin",
                    type: "Noun",
                    meaning: "hospital"
                },
                {
                    word: "病気",
                    vocabJp: "びょうき",
                    vocab: "byouki",
                    type: "Noun",
                    meaning: "illness; disease; sickness"
                },
                {
                    word: "茶色",
                    vocabJp: "ちゃいろ",
                    vocab: "chairo",
                    type: "Noun",
                    meaning: "brown"
                },
                {
                    word: "茶碗",
                    vocabJp: "ちゃわん",
                    vocab: "chawan",
                    type: "Noun",
                    meaning: "rice bowl; tea cup; teacup"
                },
                {
                    word: "父",
                    vocabJp: "ちち",
                    vocab: "chichi",
                    type: "Noun",
                    meaning: "father"
                },
                {
                    word: "違う",
                    vocabJp: "ちがう",
                    vocab: "chigau",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to differ"
                },
                {
                    word: "小さい",
                    vocabJp: "ちいさい",
                    vocab: "chiisai",
                    type: "Adjective, い-adjective",
                    meaning: "small; little; tiny"
                },
                {
                    word: "小さな",
                    vocabJp: "ちいさな",
                    vocab: "chiisana",
                    type: "Pre-noun adjectival",
                    meaning: "small; little; tiny​"
                },
                {
                    word: "近い",
                    vocabJp: "ちかい",
                    vocab: "chikai",
                    type: "い-adjective",
                    meaning: "near; close"
                },
                {
                    word: "地下鉄",
                    vocabJp: "ちかてつ",
                    vocab: "chikatetsu",
                    type: "Noun",
                    meaning: "subway; underground train"
                },
                {
                    word: "地図",
                    vocabJp: "ちず",
                    vocab: "chizu",
                    type: "Noun",
                    meaning: "map"
                },
                {
                    word: "ちょっと",
                    vocabJp: "",
                    vocab: "chotto",
                    type: "Adverb",
                    meaning: "a little"
                },
                {
                    word: "丁度",
                    vocabJp: "ちょうど",
                    vocab: "choudo",
                    type: "Adverb",
                    meaning: "exactly"
                },
                {
                    word: "台所",
                    vocabJp: "だいどころ",
                    vocab: "daidokoro",
                    type: "Noun",
                    meaning: "kitchen"
                },
                {
                    word: "大学",
                    vocabJp: "だいがく",
                    vocab: "daigaku",
                    type: "Noun",
                    meaning: "university; college"
                },
                {
                    word: "大丈夫",
                    vocabJp: "だいじょうぶ",
                    vocab: "daijoubu",
                    type: "Adjective, な-adjective, Adverb",
                    meaning: "OK; okay; alright; problem free"
                },
                {
                    word: "大好き",
                    vocabJp: "だいすき",
                    vocab: "daisuki",
                    type: "Adjective, な-adjective",
                    meaning: "love; like; like very much"
                },
                {
                    word: "だんだん",
                    vocabJp: "",
                    vocab: "dandan",
                    type: "Adverb",
                    meaning: "gradually"
                },
                {
                    word: "誰",
                    vocabJp: "だれ",
                    vocab: "dare",
                    type: "Pronoun",
                    meaning: "who"
                },
                {
                    word: "誰か",
                    vocabJp: "だれか",
                    vocab: "dareka",
                    type: "Pronoun",
                    meaning: "someone; somebody"
                },
                {
                    word: "出す",
                    vocabJp: "だす",
                    vocab: "dasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to take out; to get out; to put out; to reveal"
                },
                {
                    word: "出口",
                    vocabJp: "でぐち",
                    vocab: "deguchi",
                    type: "Noun",
                    meaning: "exit; gateway; way out"
                },
                {
                    word: "出かける",
                    vocabJp: "でかける",
                    vocab: "dekakeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to go out; to leave; to depart"
                },
                {
                    word: "電気",
                    vocabJp: "でんき",
                    vocab: "denki",
                    type: "Noun",
                    meaning: "electricity"
                },
                {
                    word: "電車",
                    vocabJp: "でんしゃ",
                    vocab: "densha",
                    type: "Noun",
                    meaning: "train; electric train"
                },
                {
                    word: "電話",
                    vocabJp: "でんわ",
                    vocab: "denwa",
                    type: "Noun, Verb, Suru verb",
                    meaning: "telephone (call / device)l; phone call"
                },
                {
                    word: "デパート",
                    vocabJp: "",
                    vocab: "depaato",
                    type: "Noun, Katakana",
                    meaning: "department store"
                },
                {
                    word: "出る",
                    vocabJp: "でる",
                    vocab: "deru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to leave; to exit; to appear; to go out"
                },
                {
                    word: "ドア",
                    vocabJp: "",
                    vocab: "doa",
                    type: "Noun, Katakana",
                    meaning: "door"
                },
                {
                    word: "どっち",
                    vocabJp: "",
                    vocab: "docchi",
                    type: "Pronoun",
                    meaning: "which; which one"
                },
                {
                    word: "どちら",
                    vocabJp: "",
                    vocab: "dochira",
                    type: "Pronoun",
                    meaning: "which of two"
                },
                {
                    word: "どこ",
                    vocabJp: "",
                    vocab: "doko",
                    type: "Pronoun",
                    meaning: "where; what place​"
                },
                {
                    word: "どなた",
                    vocabJp: "",
                    vocab: "donata",
                    type: "Noun",
                    meaning: "who"
                },
                {
                    word: "どの",
                    vocabJp: "",
                    vocab: "dono",
                    type: "Pre-noun adjectival",
                    meaning: "which"
                },
                {
                    word: "どれ",
                    vocabJp: "",
                    vocab: "dore",
                    type: "Pronoun",
                    meaning: "which (of three or more)​"
                },
                {
                    word: "どう",
                    vocabJp: "",
                    vocab: "dou",
                    type: "Adverb",
                    meaning: "how; in what way; how about​"
                },
                {
                    word: "動物",
                    vocabJp: "どうぶつ",
                    vocab: "doubutsu",
                    type: "Noun",
                    meaning: "animal"
                },
                {
                    word: "どうも",
                    vocabJp: "",
                    vocab: "doumo",
                    type: "Adverb",
                    meaning: "thank you; thanks"
                },
                {
                    word: "どうぞ",
                    vocabJp: "",
                    vocab: "douzo",
                    type: "Adverb",
                    meaning: "please"
                },
                {
                    word: "土曜日",
                    vocabJp: "どようび",
                    vocab: "doyoubi",
                    type: "Noun",
                    meaning: "Saturday"
                },
                {
                    word: "絵",
                    vocabJp: "え",
                    vocab: "e",
                    type: "Noun",
                    meaning: "picture"
                },
                {
                    word: "ええ",
                    vocabJp: "",
                    vocab: "ee",
                    type: "Noun",
                    meaning: "yes; that is correct; right"
                },
                {
                    word: "映画",
                    vocabJp: "えいが",
                    vocab: "eiga",
                    type: "Noun",
                    meaning: "movie; film"
                },
                {
                    word: "映画館",
                    vocabJp: "えいがかん",
                    vocab: "eigakan",
                    type: "Noun",
                    meaning: "movie theater; cinema"
                },
                {
                    word: "英語",
                    vocabJp: "えいご",
                    vocab: "eigo",
                    type: "Noun",
                    meaning: "English language"
                },
                {
                    word: "駅",
                    vocabJp: "えき",
                    vocab: "eki",
                    type: "Noun",
                    meaning: "station"
                },
                {
                    word: "鉛筆",
                    vocabJp: "えんぴつ",
                    vocab: "enpitsu",
                    type: "Noun",
                    meaning: "pencil"
                },
                {
                    word: "エレベーター",
                    vocabJp: "",
                    vocab: "erebeetaa",
                    type: "Noun, Katakana",
                    meaning: "elevator"
                },
                {
                    word: "フィルム",
                    vocabJp: "",
                    vocab: "firumu",
                    type: "Noun, Katakana",
                    meaning: "film"
                },
                {
                    word: "フォーク",
                    vocabJp: "",
                    vocab: "fooku",
                    type: "Noun, Katakana",
                    meaning: "fork"
                },
                {
                    word: "服",
                    vocabJp: "ふく",
                    vocab: "fuku",
                    type: "Noun",
                    meaning: "clothes"
                },
                {
                    word: "吹く",
                    vocabJp: "ふく",
                    vocab: "fuku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to blow (of the wind)"
                },
                {
                    word: "降る",
                    vocabJp: "ふる",
                    vocab: "furu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to fall"
                },
                {
                    word: "古い",
                    vocabJp: "ふるい",
                    vocab: "furui",
                    type: "い-adjective",
                    meaning: "old (not used for people)"
                },
                {
                    word: "二人",
                    vocabJp: "ふたり",
                    vocab: "futari",
                    type: "Noun",
                    meaning: "two people; pair; couple"
                },
                {
                    word: "二つ",
                    vocabJp: "ふたつ",
                    vocab: "futatsu",
                    type: "Noun, Numeric",
                    meaning: "two; 2"
                },
                {
                    word: "太い",
                    vocabJp: "ふとい",
                    vocab: "futoi",
                    type: "Adjective, い-adjective",
                    meaning: "fat; thick"
                },
                {
                    word: "二日",
                    vocabJp: "ふつか",
                    vocab: "futsuka",
                    type: "Noun",
                    meaning: "the second day of the month / 2 days"
                },
                {
                    word: "封筒",
                    vocabJp: "ふうとう",
                    vocab: "fuutou",
                    type: "Noun",
                    meaning: "envelope"
                },
                {
                    word: "冬",
                    vocabJp: "ふゆ",
                    vocab: "fuyu",
                    type: "Noun",
                    meaning: "winter"
                },
                {
                    word: "外国",
                    vocabJp: "がいこく",
                    vocab: "gaikoku",
                    type: "Noun",
                    meaning: "foreign country"
                },
                {
                    word: "外国人",
                    vocabJp: "がいこくじん",
                    vocab: "gaikokujin",
                    type: "Noun",
                    meaning: "foreigner; foreign citizen; foreign national; alien; non-Japanese"
                },
                {
                    word: "学校",
                    vocabJp: "がっこう",
                    vocab: "gakkou",
                    type: "Noun",
                    meaning: "school"
                },
                {
                    word: "学生",
                    vocabJp: "がくせい",
                    vocab: "gakusei",
                    type: "Noun",
                    meaning: "student"
                },
                {
                    word: "玄関",
                    vocabJp: "げんかん",
                    vocab: "genkan",
                    type: "Noun",
                    meaning: "entrance"
                },
                {
                    word: "元気",
                    vocabJp: "げんき",
                    vocab: "genki",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "lively; full of spirit; energetic; healthy"
                },
                {
                    word: "月曜日",
                    vocabJp: "げつようび",
                    vocab: "getsuyoubi",
                    type: "Noun",
                    meaning: "Monday"
                },
                {
                    word: "銀行",
                    vocabJp: "ぎんこう",
                    vocab: "ginkou",
                    type: "Noun",
                    meaning: "bank"
                },
                {
                    word: "ギター",
                    vocabJp: "",
                    vocab: "gitaa",
                    type: "Noun, Katakana",
                    meaning: "guitar"
                },
                {
                    word: "五",
                    vocabJp: "ご",
                    vocab: "go",
                    type: "Noun, Numeric",
                    meaning: "five; 5"
                },
                {
                    word: "午後",
                    vocabJp: "ごご",
                    vocab: "gogo",
                    type: "Noun",
                    meaning: "afternoon; p.m."
                },
                {
                    word: "ご飯",
                    vocabJp: "ごはん",
                    vocab: "gohan",
                    type: "Noun",
                    meaning: "cooked rice, meal"
                },
                {
                    word: "午前",
                    vocabJp: "ごぜん",
                    vocab: "gozen",
                    type: "Noun",
                    meaning: "morning; a.m."
                },
                {
                    word: "グラム",
                    vocabJp: "",
                    vocab: "guramu",
                    type: "Noun, Katakana",
                    meaning: "gram"
                },
                {
                    word: "牛肉",
                    vocabJp: "ぎゅうにく",
                    vocab: "gyuuniku",
                    type: "Noun",
                    meaning: "beef"
                },
                {
                    word: "牛乳",
                    vocabJp: "ぎゅうにゅう",
                    vocab: "gyuunyuu",
                    type: "Noun",
                    meaning: "(cow's) milk"
                },
                {
                    word: "歯",
                    vocabJp: "は",
                    vocab: "ha",
                    type: "Noun",
                    meaning: "tooth"
                },
                {
                    word: "八",
                    vocabJp: "はち",
                    vocab: "hachi",
                    type: "Noun, Numeric",
                    meaning: "eight: 8"
                },
                {
                    word: "葉書",
                    vocabJp: "はがき",
                    vocab: "hagaki",
                    type: "Noun",
                    meaning: "postcard"
                },
                {
                    word: "母",
                    vocabJp: "はは",
                    vocab: "haha",
                    type: "Noun",
                    meaning: "mother"
                },
                {
                    word: "はい",
                    vocabJp: "",
                    vocab: "hai",
                    type: "Noun",
                    meaning: "yes; that is correct​"
                },
                {
                    word: "入る",
                    vocabJp: "はいる",
                    vocab: "hairu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to enter; to go into"
                },
                {
                    word: "灰皿",
                    vocabJp: "はいざら",
                    vocab: "haizara",
                    type: "Noun",
                    meaning: "ashtray"
                },
                {
                    word: "始まる",
                    vocabJp: "はじまる",
                    vocab: "hajimaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to begin"
                },
                {
                    word: "初めて",
                    vocabJp: "はじめて",
                    vocab: "hajimete",
                    type: "Adverb",
                    meaning: "for the first time"
                },
                {
                    word: "箱",
                    vocabJp: "はこ",
                    vocab: "hako",
                    type: "Noun",
                    meaning: "box; crate"
                },
                {
                    word: "履く",
                    vocabJp: "はく",
                    vocab: "haku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to wear, to put on trousers"
                },
                {
                    word: "半",
                    vocabJp: "はん",
                    vocab: "han",
                    type: "Noun",
                    meaning: "half; semi-; half-past"
                },
                {
                    word: "花",
                    vocabJp: "はな",
                    vocab: "hana",
                    type: "Noun",
                    meaning: "flower"
                },
                {
                    word: "鼻",
                    vocabJp: "はな",
                    vocab: "hana",
                    type: "Noun",
                    meaning: "nose"
                },
                {
                    word: "話",
                    vocabJp: "はなし",
                    vocab: "hanashi",
                    type: "Noun",
                    meaning: "talk; speech; chat; conversation​"
                },
                {
                    word: "話す",
                    vocabJp: "はなす",
                    vocab: "hanasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to speak; to talk; to converse"
                },
                {
                    word: "半分",
                    vocabJp: "はんぶん",
                    vocab: "hanbun",
                    type: "Noun",
                    meaning: "half"
                },
                {
                    word: "ハンカチ",
                    vocabJp: "",
                    vocab: "hankachi",
                    type: "Noun, Katakana",
                    meaning: "handkerchief​"
                },
                {
                    word: "晴れ",
                    vocabJp: "はれ",
                    vocab: "hare",
                    type: "Noun",
                    meaning: "clear weather"
                },
                {
                    word: "晴れる",
                    vocabJp: "はれる",
                    vocab: "hareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be sunny"
                },
                {
                    word: "春",
                    vocabJp: "はる",
                    vocab: "haru",
                    type: "Noun",
                    meaning: "spring; springtime"
                },
                {
                    word: "貼る",
                    vocabJp: "はる",
                    vocab: "haru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to stick; to paste"
                },
                {
                    word: "箸",
                    vocabJp: "はし",
                    vocab: "hashi",
                    type: "Noun",
                    meaning: "chopsticks"
                },
                {
                    word: "橋",
                    vocabJp: "はし",
                    vocab: "hashi",
                    type: "Noun",
                    meaning: "bridge"
                },
                {
                    word: "走る",
                    vocabJp: "はしる",
                    vocab: "hashiru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to run"
                },
                {
                    word: "二十歳",
                    vocabJp: "はたち",
                    vocab: "hatachi",
                    type: "Noun",
                    meaning: "20 years old; twenty years old"
                },
                {
                    word: "働く",
                    vocabJp: "はたらく",
                    vocab: "hataraku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to work"
                },
                {
                    word: "二十日",
                    vocabJp: "はつか",
                    vocab: "hatsuka",
                    type: "Noun",
                    meaning: "twentieth day of the month / 20 days"
                },
                {
                    word: "速い",
                    vocabJp: "はやい",
                    vocab: "hayai",
                    type: "Adjective, い-adjective",
                    meaning: "fast; quick; hasty; brisk"
                },
                {
                    word: "早い",
                    vocabJp: "はやい",
                    vocab: "hayai",
                    type: "Adjective, い-adjective",
                    meaning: "fast; early"
                },
                {
                    word: "辺",
                    vocabJp: "へん",
                    vocab: "hen",
                    type: "Noun",
                    meaning: "area"
                },
                {
                    word: "下手",
                    vocabJp: "へた",
                    vocab: "heta",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "unskillful; poor; awkward​"
                },
                {
                    word: "部屋",
                    vocabJp: "へや",
                    vocab: "heya",
                    type: "Noun",
                    meaning: "room"
                },
                {
                    word: "左",
                    vocabJp: "ひだり",
                    vocab: "hidari",
                    type: "Noun",
                    meaning: "left; left hand side"
                },
                {
                    word: "東",
                    vocabJp: "ひがし",
                    vocab: "higashi",
                    type: "Noun",
                    meaning: "east"
                },
                {
                    word: "飛行機",
                    vocabJp: "ひこうき",
                    vocab: "hikouki",
                    type: "Noun",
                    meaning: "airplane; aircraft"
                },
                {
                    word: "引く",
                    vocabJp: "ひく",
                    vocab: "hiku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to pull"
                },
                {
                    word: "弾く",
                    vocabJp: "ひく",
                    vocab: "hiku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to play"
                },
                {
                    word: "低い",
                    vocabJp: "ひくい",
                    vocab: "hikui",
                    type: "い-adjective",
                    meaning: "short,low"
                },
                {
                    word: "暇",
                    vocabJp: "ひま",
                    vocab: "hima",
                    type: "Noun, な-adjective",
                    meaning: "free time"
                },
                {
                    word: "広い",
                    vocabJp: "ひろい",
                    vocab: "hiroi",
                    type: "い-adjective",
                    meaning: "spacious; vast; wide"
                },
                {
                    word: "昼",
                    vocabJp: "ひる",
                    vocab: "hiru",
                    type: "Noun",
                    meaning: "noon; midday; daytime; lunch"
                },
                {
                    word: "昼ご飯",
                    vocabJp: "ひるごはん",
                    vocab: "hirugohan",
                    type: "Noun",
                    meaning: "lunch"
                },
                {
                    word: "人",
                    vocabJp: "ひと",
                    vocab: "hito",
                    type: "Noun",
                    meaning: "person; human"
                },
                {
                    word: "一人",
                    vocabJp: "ひとり",
                    vocab: "hitori",
                    type: "Noun, Adverb",
                    meaning: "one person​; alone; single"
                },
                {
                    word: "一つ",
                    vocabJp: "ひとつ",
                    vocab: "hitotsu",
                    type: "Noun, Numeric",
                    meaning: "one thing; only"
                },
                {
                    word: "ほか",
                    vocabJp: "",
                    vocab: "hoka",
                    type: "Noun",
                    meaning: "other (place, thing, person); the rest"
                },
                {
                    word: "本",
                    vocabJp: "ほん",
                    vocab: "hon",
                    type: "Noun",
                    meaning: "book; volume; script"
                },
                {
                    word: "本棚",
                    vocabJp: "ほんだな",
                    vocab: "hondana",
                    type: "Noun",
                    meaning: "bookshelf; bookcase"
                },
                {
                    word: "本当",
                    vocabJp: "ほんとう",
                    vocab: "hontou",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "truth; reality; actuality; fact"
                },
                {
                    word: "欲しい",
                    vocabJp: "ほしい",
                    vocab: "hoshii",
                    type: "Adjective, い-adjective",
                    meaning: "want"
                },
                {
                    word: "細い",
                    vocabJp: "ほそい",
                    vocab: "hosoi",
                    type: "Adjective, い-adjective",
                    meaning: "thin; slender"
                },
                {
                    word: "ホテル",
                    vocabJp: "",
                    vocab: "hoteru",
                    type: "Noun, Katakana",
                    meaning: "hotel"
                },
                {
                    word: "百",
                    vocabJp: "ひゃく",
                    vocab: "hyaku",
                    type: "Noun, Numeric",
                    meaning: "100; hundred"
                },
                {
                    word: "一",
                    vocabJp: "いち",
                    vocab: "ichi",
                    type: "Noun, Prefix, Suffix, Numeric",
                    meaning: "one; best; first; foremost; start"
                },
                {
                    word: "一番",
                    vocabJp: "いちばん",
                    vocab: "ichiban",
                    type: "Noun, Adverb",
                    meaning: "number one; first; 1st, first place​; best; most​"
                },
                {
                    word: "一日",
                    vocabJp: "いちにち",
                    vocab: "ichinichi",
                    type: "Noun, Adverbial Noun",
                    meaning: "one day, all day"
                },
                {
                    word: "家",
                    vocabJp: "いえ",
                    vocab: "ie",
                    type: "Noun",
                    meaning: "house, residence, family"
                },
                {
                    word: "いかが",
                    vocabJp: "",
                    vocab: "ikaga",
                    type: "Adverb",
                    meaning: "how; in what way; how about​"
                },
                {
                    word: "池",
                    vocabJp: "いけ",
                    vocab: "ike",
                    type: "Noun",
                    meaning: "pond"
                },
                {
                    word: "行く",
                    vocabJp: "いく",
                    vocab: "iku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to go; to move"
                },
                {
                    word: "いくら",
                    vocabJp: "",
                    vocab: "ikura",
                    type: "Noun, Adverb",
                    meaning: "how much?; how many?​"
                },
                {
                    word: "いくつ",
                    vocabJp: "",
                    vocab: "ikutsu",
                    type: "Adverb",
                    meaning: "how many?; how old?"
                },
                {
                    word: "今",
                    vocabJp: "いま",
                    vocab: "ima",
                    type: "Noun, Adverbial Noun",
                    meaning: "now; the present time; soon"
                },
                {
                    word: "意味",
                    vocabJp: "いみ",
                    vocab: "imi",
                    type: "Noun",
                    meaning: "meaning; significance; sense"
                },
                {
                    word: "妹",
                    vocabJp: "いもうと",
                    vocab: "imouto",
                    type: "Noun",
                    meaning: "younger sister"
                },
                {
                    word: "犬",
                    vocabJp: "いぬ",
                    vocab: "inu",
                    type: "Noun",
                    meaning: "dog"
                },
                {
                    word: "入れる",
                    vocabJp: "いれる",
                    vocab: "ireru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to put in; to let in; to take in; to bring in; to insert; to install"
                },
                {
                    word: "入口",
                    vocabJp: "いりぐち",
                    vocab: "iriguchi",
                    type: "Noun",
                    meaning: "entrance; entry; gate"
                },
                {
                    word: "色",
                    vocabJp: "いろ",
                    vocab: "iro",
                    type: "Noun",
                    meaning: "colour; color"
                },
                {
                    word: "色々",
                    vocabJp: "いろいろ",
                    vocab: "iroiro",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "various"
                },
                {
                    word: "要る",
                    vocabJp: "いる",
                    vocab: "iru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be needed"
                },
                {
                    word: "居る",
                    vocabJp: "いる",
                    vocab: "iru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be; to have"
                },
                {
                    word: "医者",
                    vocabJp: "いしゃ",
                    vocab: "isha",
                    type: "Noun",
                    meaning: "(medical) doctor; physician"
                },
                {
                    word: "忙しい",
                    vocabJp: "いそがしい",
                    vocab: "isogashii",
                    type: "Adjective, い-adjective",
                    meaning: "busy"
                },
                {
                    word: "一緒",
                    vocabJp: "いっしょ",
                    vocab: "issho",
                    type: "Noun",
                    meaning: "together; at the same time; same; identical"
                },
                {
                    word: "椅子",
                    vocabJp: "いす",
                    vocab: "isu",
                    type: "Noun",
                    meaning: "chair"
                },
                {
                    word: "痛い",
                    vocabJp: "いたい",
                    vocab: "itai",
                    type: "Adjective, い-adjective",
                    meaning: "painful; sore​"
                },
                {
                    word: "いつ",
                    vocabJp: "",
                    vocab: "itsu",
                    type: "Pronoun",
                    meaning: "when"
                },
                {
                    word: "五日",
                    vocabJp: "いつか",
                    vocab: "itsuka",
                    type: "Noun",
                    meaning: "the fifth day of the month / 5 days"
                },
                {
                    word: "五つ",
                    vocabJp: "いつつ",
                    vocab: "itsutsu",
                    type: "Noun, Numeric",
                    meaning: "five; 5"
                },
                {
                    word: "言う",
                    vocabJp: "いう",
                    vocab: "iu",
                    type: "Verb, Godan verb",
                    meaning: "to say; to call"
                },
                {
                    word: "嫌",
                    vocabJp: "いや",
                    vocab: "iya",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "unpleasant"
                },
                {
                    word: "じゃあ",
                    vocabJp: "",
                    vocab: "jaa",
                    type: "Conjunction",
                    meaning: "then; well; so; well then"
                },
                {
                    word: "字引",
                    vocabJp: "じびき",
                    vocab: "jibiki",
                    type: "Noun",
                    meaning: "dictionary"
                },
                {
                    word: "自分",
                    vocabJp: "じぶん",
                    vocab: "jibun",
                    type: "Pronoun",
                    meaning: "myself; yourself; oneself; himself; herself; i; me"
                },
                {
                    word: "自動車",
                    vocabJp: "じどうしゃ",
                    vocab: "jidousha",
                    type: "Noun",
                    meaning: "automobile; motorcar; motor vehicle; car"
                },
                {
                    word: "時間",
                    vocabJp: "じかん",
                    vocab: "jikan",
                    type: "Noun",
                    meaning: "time; hour(s)"
                },
                {
                    word: "辞書",
                    vocabJp: "じしょ",
                    vocab: "jisho",
                    type: "Noun",
                    meaning: "dictionary"
                },
                {
                    word: "自転車",
                    vocabJp: "じてんしゃ",
                    vocab: "jitensha",
                    type: "Noun",
                    meaning: "bicycle"
                },
                {
                    word: "丈夫",
                    vocabJp: "じょうぶ",
                    vocab: "joubu",
                    type: "Adjective, な-adjective",
                    meaning: "strong, durable"
                },
                {
                    word: "上手",
                    vocabJp: "じょうず",
                    vocab: "jouzu",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "skillful; skilled; proficient; good (at)"
                },
                {
                    word: "授業",
                    vocabJp: "じゅぎょう",
                    vocab: "jugyou",
                    type: "Noun, Suru verb",
                    meaning: "lesson; class work"
                },
                {
                    word: "十",
                    vocabJp: "じゅう",
                    vocab: "juu",
                    type: "Noun, Numeric",
                    meaning: "ten; 10"
                },
                {
                    word: "かばん",
                    vocabJp: "",
                    vocab: "kaban",
                    type: "Noun",
                    meaning: "bag; basket​"
                },
                {
                    word: "花瓶",
                    vocabJp: "かびん",
                    vocab: "kabin",
                    type: "Noun",
                    meaning: "a vase"
                },
                {
                    word: "角",
                    vocabJp: "かど",
                    vocab: "kado",
                    type: "Noun",
                    meaning: "a corner; angle​"
                },
                {
                    word: "帰る",
                    vocabJp: "かえる",
                    vocab: "kaeru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to go back​"
                },
                {
                    word: "返す",
                    vocabJp: "かえす",
                    vocab: "kaesu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to return something"
                },
                {
                    word: "鍵",
                    vocabJp: "かぎ",
                    vocab: "kagi",
                    type: "Noun",
                    meaning: "key"
                },
                {
                    word: "階段",
                    vocabJp: "かいだん",
                    vocab: "kaidan",
                    type: "Noun",
                    meaning: "stairs; stairway; staircase"
                },
                {
                    word: "買い物",
                    vocabJp: "かいもの",
                    vocab: "kaimono",
                    type: "Noun",
                    meaning: "shopping; purchased goods"
                },
                {
                    word: "会社",
                    vocabJp: "かいしゃ",
                    vocab: "kaisha",
                    type: "Noun",
                    meaning: "company; corporation"
                },
                {
                    word: "掛かる",
                    vocabJp: "かかる",
                    vocab: "kakaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to take (a resource, e.g. time or money)"
                },
                {
                    word: "掛ける",
                    vocabJp: "かける",
                    vocab: "kakeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to hang up; to make (a call)​;"
                },
                {
                    word: "書く",
                    vocabJp: "かく",
                    vocab: "kaku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to write; to compose; to pen; to draw"
                },
                {
                    word: "カメラ",
                    vocabJp: "",
                    vocab: "kamera",
                    type: "Noun, Katakana",
                    meaning: "camera"
                },
                {
                    word: "紙",
                    vocabJp: "かみ",
                    vocab: "kami",
                    type: "Noun",
                    meaning: "paper"
                },
                {
                    word: "漢字",
                    vocabJp: "かんじ",
                    vocab: "kanji",
                    type: "Noun",
                    meaning: "kanji"
                },
                {
                    word: "カップ",
                    vocabJp: "",
                    vocab: "kappu",
                    type: "Noun, Katakana",
                    meaning: "cup"
                },
                {
                    word: "体",
                    vocabJp: "からだ",
                    vocab: "karada",
                    type: "Noun",
                    meaning: "body"
                },
                {
                    word: "辛い",
                    vocabJp: "からい",
                    vocab: "karai",
                    type: "い-adjective",
                    meaning: "spicy"
                },
                {
                    word: "カレー",
                    vocabJp: "",
                    vocab: "karee",
                    type: "Noun, Katakana",
                    meaning: "curry"
                },
                {
                    word: "カレンダー",
                    vocabJp: "",
                    vocab: "karendaa",
                    type: "Noun, Katakana",
                    meaning: "calendar"
                },
                {
                    word: "借りる",
                    vocabJp: "かりる",
                    vocab: "kariru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to borrow"
                },
                {
                    word: "軽い",
                    vocabJp: "かるい",
                    vocab: "karui",
                    type: "Adjective, い-adjective",
                    meaning: "light"
                },
                {
                    word: "傘",
                    vocabJp: "かさ",
                    vocab: "kasa",
                    type: "Noun",
                    meaning: "umbrella"
                },
                {
                    word: "貸す",
                    vocabJp: "かす",
                    vocab: "kasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to lend; to loan"
                },
                {
                    word: "方",
                    vocabJp: "かた",
                    vocab: "kata",
                    type: "Noun",
                    meaning: "way of doing something"
                },
                {
                    word: "家庭",
                    vocabJp: "かてい",
                    vocab: "katei",
                    type: "Noun",
                    meaning: "household"
                },
                {
                    word: "買う",
                    vocabJp: "かう",
                    vocab: "kau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to buy; to purchase"
                },
                {
                    word: "川",
                    vocabJp: "かわ",
                    vocab: "kawa",
                    type: "Noun, Suffix",
                    meaning: "river; stream​"
                },
                {
                    word: "可愛い",
                    vocabJp: "かわいい",
                    vocab: "kawaii",
                    type: "Adjective, い-adjective",
                    meaning: "cute"
                },
                {
                    word: "火曜日",
                    vocabJp: "かようび",
                    vocab: "kayoubi",
                    type: "Noun",
                    meaning: "Tuesday"
                },
                {
                    word: "風",
                    vocabJp: "かぜ",
                    vocab: "kaze",
                    type: "Noun",
                    meaning: "wind"
                },
                {
                    word: "風邪",
                    vocabJp: "かぜ",
                    vocab: "kaze",
                    type: "Noun",
                    meaning: "a cold"
                },
                {
                    word: "家族",
                    vocabJp: "かぞく",
                    vocab: "kazoku",
                    type: "Noun",
                    meaning: "family; members of a family"
                },
                {
                    word: "警官",
                    vocabJp: "けいかん",
                    vocab: "keikan",
                    type: "Noun",
                    meaning: "policeman; police officer"
                },
                {
                    word: "結婚",
                    vocabJp: "けっこん",
                    vocab: "kekkon",
                    type: "Noun, Suru verb",
                    meaning: "marriage"
                },
                {
                    word: "結構",
                    vocabJp: "けっこう",
                    vocab: "kekkou",
                    type: "Noun, Adverbial Noun, Adjective, な-adjective, Adverb",
                    meaning: "splendid, enough"
                },
                {
                    word: "今朝",
                    vocabJp: "けさ",
                    vocab: "kesa",
                    type: "Noun, Temporal noun",
                    meaning: "this morning"
                },
                {
                    word: "消す",
                    vocabJp: "けす",
                    vocab: "kesu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to erase, to turn off power"
                },
                {
                    word: "木",
                    vocabJp: "き",
                    vocab: "ki",
                    type: "Noun",
                    meaning: "tree; shrub; bush; wood; timber"
                },
                {
                    word: "消える",
                    vocabJp: "きえる",
                    vocab: "kieru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to disappear"
                },
                {
                    word: "黄色い",
                    vocabJp: "きいろい",
                    vocab: "kiiroi",
                    type: "Adjective, い-adjective",
                    meaning: "yellow"
                },
                {
                    word: "聞く",
                    vocabJp: "きく",
                    vocab: "kiku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to hear; to listen (to music); to ask; to learn of"
                },
                {
                    word: "昨日",
                    vocabJp: "きのう",
                    vocab: "kinou",
                    type: "Noun",
                    meaning: "yesterday"
                },
                {
                    word: "金曜日",
                    vocabJp: "きんようび",
                    vocab: "kinyoubi",
                    type: "Noun",
                    meaning: "Friday"
                },
                {
                    word: "切符",
                    vocabJp: "きっぷ",
                    vocab: "kippu",
                    type: "Noun",
                    meaning: "ticket"
                },
                {
                    word: "嫌い",
                    vocabJp: "きらい",
                    vocab: "kirai",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "hate"
                },
                {
                    word: "綺麗",
                    vocabJp: "きれい",
                    vocab: "kirei",
                    type: "Adjective, な-adjective",
                    meaning: "pretty; lovely; beautiful"
                },
                {
                    word: "キログラム",
                    vocabJp: "",
                    vocab: "kiro guramu",
                    type: "Noun, Katakana",
                    meaning: "kilogram"
                },
                {
                    word: "キロメートル",
                    vocabJp: "",
                    vocab: "kiro meetoru",
                    type: "Noun, Katakana",
                    meaning: "kilometer"
                },
                {
                    word: "切る",
                    vocabJp: "きる",
                    vocab: "kiru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to cut"
                },
                {
                    word: "着る",
                    vocabJp: "きる",
                    vocab: "kiru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to wear"
                },
                {
                    word: "喫茶店",
                    vocabJp: "きっさてん",
                    vocab: "kissaten",
                    type: "Noun",
                    meaning: "coffee shop; tearoom; cafe"
                },
                {
                    word: "北",
                    vocabJp: "きた",
                    vocab: "kita",
                    type: "Noun",
                    meaning: "north"
                },
                {
                    word: "汚い",
                    vocabJp: "きたない",
                    vocab: "kitanai",
                    type: "Adjective, い-adjective",
                    meaning: "dirty"
                },
                {
                    word: "切手",
                    vocabJp: "きって",
                    vocab: "kitte",
                    type: "Noun",
                    meaning: "stamp (postage)"
                },
                {
                    word: "こっち",
                    vocabJp: "",
                    vocab: "kocchi",
                    type: "Noun",
                    meaning: "this person or way"
                },
                {
                    word: "こちら",
                    vocabJp: "",
                    vocab: "kochira",
                    type: "Noun",
                    meaning: "this way; this direction​"
                },
                {
                    word: "子供",
                    vocabJp: "こども",
                    vocab: "kodomo",
                    type: "Noun",
                    meaning: "child"
                },
                {
                    word: "声",
                    vocabJp: "こえ",
                    vocab: "koe",
                    type: "Noun",
                    meaning: "voice"
                },
                {
                    word: "ここ",
                    vocabJp: "",
                    vocab: "koko",
                    type: "Pronoun",
                    meaning: "here; this place"
                },
                {
                    word: "九日",
                    vocabJp: "ここのか",
                    vocab: "kokonoka",
                    type: "Noun",
                    meaning: "ninth day of the month / 9 days"
                },
                {
                    word: "九つ",
                    vocabJp: "ここのつ",
                    vocab: "kokonotsu",
                    type: "Noun, Numeric",
                    meaning: "nine; 9"
                },
                {
                    word: "困る",
                    vocabJp: "こまる",
                    vocab: "komaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be troubled"
                },
                {
                    word: "今晩",
                    vocabJp: "こんばん",
                    vocab: "konban",
                    type: "Noun",
                    meaning: "tonight; this evening"
                },
                {
                    word: "今月",
                    vocabJp: "こんげつ",
                    vocab: "kongetsu",
                    type: "Noun",
                    meaning: "this month"
                },
                {
                    word: "こんな",
                    vocabJp: "",
                    vocab: "konna",
                    type: "Pre-noun adjectival",
                    meaning: "such; like this​"
                },
                {
                    word: "この",
                    vocabJp: "",
                    vocab: "kono",
                    type: "Pre-noun adjectival",
                    meaning: "this​"
                },
                {
                    word: "今週",
                    vocabJp: "こんしゅう",
                    vocab: "konshuu",
                    type: "Noun",
                    meaning: "this week"
                },
                {
                    word: "コーヒー",
                    vocabJp: "",
                    vocab: "koohii",
                    type: "Noun, Katakana",
                    meaning: "Coffee"
                },
                {
                    word: "コート",
                    vocabJp: "",
                    vocab: "kooto",
                    type: "Noun, Katakana",
                    meaning: "coat"
                },
                {
                    word: "コピー",
                    vocabJp: "",
                    vocab: "kopii",
                    type: "Noun, Suru verb, Katakana",
                    meaning: "copy; photocopy"
                },
                {
                    word: "コップ",
                    vocabJp: "",
                    vocab: "koppu",
                    type: "Noun, Katakana",
                    meaning: "glass (drinking vessel); tumbler​"
                },
                {
                    word: "これ",
                    vocabJp: "",
                    vocab: "kore",
                    type: "Pronoun",
                    meaning: "this"
                },
                {
                    word: "答える",
                    vocabJp: "こたえる",
                    vocab: "kotaeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to answer"
                },
                {
                    word: "言葉",
                    vocabJp: "ことば",
                    vocab: "kotoba",
                    type: "Noun",
                    meaning: "word; words"
                },
                {
                    word: "今年",
                    vocabJp: "ことし",
                    vocab: "kotoshi",
                    type: "Noun",
                    meaning: "this year"
                },
                {
                    word: "交番",
                    vocabJp: "こうばん",
                    vocab: "kouban",
                    type: "Noun",
                    meaning: "police box"
                },
                {
                    word: "紅茶",
                    vocabJp: "こうちゃ",
                    vocab: "koucha",
                    type: "Noun",
                    meaning: "black tea"
                },
                {
                    word: "公園",
                    vocabJp: "こうえん",
                    vocab: "kouen",
                    type: "Noun",
                    meaning: "park"
                },
                {
                    word: "交差点",
                    vocabJp: "こうさてん",
                    vocab: "kousaten",
                    type: "Noun",
                    meaning: "intersection"
                },
                {
                    word: "口",
                    vocabJp: "くち",
                    vocab: "kuchi",
                    type: "Noun",
                    meaning: "mouth, opening"
                },
                {
                    word: "果物",
                    vocabJp: "くだもの",
                    vocab: "kudamono",
                    type: "Noun",
                    meaning: "fruit"
                },
                {
                    word: "下さい",
                    vocabJp: "ください",
                    vocab: "kudasai",
                    type: "Expression",
                    meaning: "please"
                },
                {
                    word: "曇り",
                    vocabJp: "くもり",
                    vocab: "kumori",
                    type: "Noun",
                    meaning: "cloudiness; cloudy weather"
                },
                {
                    word: "曇る",
                    vocabJp: "くもる",
                    vocab: "kumoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to become cloudy, to become dim"
                },
                {
                    word: "国",
                    vocabJp: "くに",
                    vocab: "kuni",
                    type: "Noun",
                    meaning: "country; state; region"
                },
                {
                    word: "暗い",
                    vocabJp: "くらい",
                    vocab: "kurai",
                    type: "Adjective, い-adjective",
                    meaning: "dark; gloomy; murky"
                },
                {
                    word: "クラス",
                    vocabJp: "",
                    vocab: "kurasu",
                    type: "Noun, Katakana",
                    meaning: "class"
                },
                {
                    word: "黒",
                    vocabJp: "くろ",
                    vocab: "kuro",
                    type: "Noun",
                    meaning: "black"
                },
                {
                    word: "黒い",
                    vocabJp: "くろい",
                    vocab: "kuroi",
                    type: "い-adjective",
                    meaning: "black"
                },
                {
                    word: "来る",
                    vocabJp: "くる",
                    vocab: "kuru",
                    type: "Verb, Intransitive verb",
                    meaning: "to come"
                },
                {
                    word: "車",
                    vocabJp: "くるま",
                    vocab: "kuruma",
                    type: "Noun",
                    meaning: "car; automobile; vehicle"
                },
                {
                    word: "薬",
                    vocabJp: "くすり",
                    vocab: "kusuri",
                    type: "Noun",
                    meaning: "medicine"
                },
                {
                    word: "靴",
                    vocabJp: "くつ",
                    vocab: "kutsu",
                    type: "Noun",
                    meaning: "shoes"
                },
                {
                    word: "靴下",
                    vocabJp: "くつした",
                    vocab: "kutsushita",
                    type: "Noun",
                    meaning: "socks"
                },
                {
                    word: "去年",
                    vocabJp: "きょねん",
                    vocab: "kyonen",
                    type: "Noun",
                    meaning: "last year"
                },
                {
                    word: "今日",
                    vocabJp: "きょう",
                    vocab: "kyou",
                    type: "Noun, Temporal noun",
                    meaning: "today; this day"
                },
                {
                    word: "兄弟",
                    vocabJp: "きょうだい",
                    vocab: "kyoudai",
                    type: "Noun",
                    meaning: "siblings; brothers and sisters​; mate"
                },
                {
                    word: "教室",
                    vocabJp: "きょうしつ",
                    vocab: "kyoushitsu",
                    type: "Noun",
                    meaning: "classroom"
                },
                {
                    word: "九",
                    vocabJp: "きゅう",
                    vocab: "kyuu",
                    type: "Noun, Numeric",
                    meaning: "nine; 9"
                },
                {
                    word: "マッチ",
                    vocabJp: "",
                    vocab: "macchi",
                    type: "Noun, Katakana",
                    meaning: "match"
                },
                {
                    word: "町",
                    vocabJp: "まち",
                    vocab: "machi",
                    type: "Noun",
                    meaning: "town; block; neighborhood"
                },
                {
                    word: "窓",
                    vocabJp: "まど",
                    vocab: "mado",
                    type: "Noun",
                    meaning: "window"
                },
                {
                    word: "前",
                    vocabJp: "まえ",
                    vocab: "mae",
                    type: "Noun, Suffix",
                    meaning: "previous; before; in front; ago"
                },
                {
                    word: "曲がる",
                    vocabJp: "まがる",
                    vocab: "magaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to turn, to bend"
                },
                {
                    word: "毎朝",
                    vocabJp: "まいあさ",
                    vocab: "maiasa",
                    type: "Noun",
                    meaning: "every morning"
                },
                {
                    word: "毎晩",
                    vocabJp: "まいばん",
                    vocab: "maiban",
                    type: "Noun",
                    meaning: "every night"
                },
                {
                    word: "毎日",
                    vocabJp: "まいにち",
                    vocab: "mainichi",
                    type: "Noun",
                    meaning: "every day"
                },
                {
                    word: "毎週",
                    vocabJp: "まいしゅう",
                    vocab: "maishuu",
                    type: "Noun",
                    meaning: "every week"
                },
                {
                    word: "毎年",
                    vocabJp: "まいとし",
                    vocab: "maitoshi / mainen",
                    type: "Noun",
                    meaning: "every year; yearly; annually"
                },
                {
                    word: "毎月",
                    vocabJp: "まいつき",
                    vocab: "maitsuki",
                    type: "Noun",
                    meaning: "every month; monthly"
                },
                {
                    word: "万",
                    vocabJp: "まん",
                    vocab: "man",
                    type: "Noun, Numeric",
                    meaning: "10,000; ten thousand"
                },
                {
                    word: "万年筆",
                    vocabJp: "まんねんひつ",
                    vocab: "mannenhitsu",
                    type: "Noun",
                    meaning: "fountain pen"
                },
                {
                    word: "丸い",
                    vocabJp: "まるい",
                    vocab: "marui",
                    type: "Adjective, い-adjective",
                    meaning: "round,circular"
                },
                {
                    word: "真っ直ぐ",
                    vocabJp: "まっすぐ",
                    vocab: "massugu",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "straight ahead,direct"
                },
                {
                    word: "待つ",
                    vocabJp: "まつ",
                    vocab: "matsu",
                    type: "Verb, Godan verb, Intransitive verb, Transitive verb",
                    meaning: "to wait​"
                },
                {
                    word: "不味い",
                    vocabJp: "まずい",
                    vocab: "mazui",
                    type: "Adjective, い-adjective",
                    meaning: "unpleasant"
                },
                {
                    word: "目",
                    vocabJp: "め",
                    vocab: "me",
                    type: "Noun",
                    meaning: "eye"
                },
                {
                    word: "メートル",
                    vocabJp: "",
                    vocab: "meetoru",
                    type: "Noun, Katakana",
                    meaning: "metre; meter"
                },
                {
                    word: "眼鏡",
                    vocabJp: "めがね",
                    vocab: "megane",
                    type: "Noun",
                    meaning: "glasses"
                },
                {
                    word: "道",
                    vocabJp: "みち",
                    vocab: "michi",
                    type: "Noun",
                    meaning: "road; street"
                },
                {
                    word: "緑",
                    vocabJp: "みどり",
                    vocab: "midori",
                    type: "Noun",
                    meaning: "green"
                },
                {
                    word: "磨く",
                    vocabJp: "みがく",
                    vocab: "migaku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to polish; to shine; to brush (e.g. teeth)"
                },
                {
                    word: "右",
                    vocabJp: "みぎ",
                    vocab: "migi",
                    type: "Noun",
                    meaning: "right; right hand side"
                },
                {
                    word: "短い",
                    vocabJp: "みじかい",
                    vocab: "mijikai",
                    type: "Adjective, い-adjective",
                    meaning: "short"
                },
                {
                    word: "三日",
                    vocabJp: "みっか",
                    vocab: "mikka",
                    type: "Noun",
                    meaning: "the third day of the month / 3 days"
                },
                {
                    word: "耳",
                    vocabJp: "みみ",
                    vocab: "mimi",
                    type: "Noun",
                    meaning: "ear; hearing"
                },
                {
                    word: "南",
                    vocabJp: "みなみ",
                    vocab: "minami",
                    type: "Noun",
                    meaning: "south"
                },
                {
                    word: "皆さん",
                    vocabJp: "みなさん",
                    vocab: "minasan",
                    type: "Noun",
                    meaning: "everyone"
                },
                {
                    word: "みんな",
                    vocabJp: "",
                    vocab: "minna",
                    type: "Noun, Adverb",
                    meaning: "all; everyone; everybody"
                },
                {
                    word: "見る",
                    vocabJp: "みる",
                    vocab: "miru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to see; to look; to watch; to view; to observe"
                },
                {
                    word: "店",
                    vocabJp: "みせ",
                    vocab: "mise",
                    type: "Noun",
                    meaning: "store; shop; establishment; restaurant"
                },
                {
                    word: "見せる",
                    vocabJp: "みせる",
                    vocab: "miseru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to show; to display"
                },
                {
                    word: "三つ",
                    vocabJp: "みっつ",
                    vocab: "mittsu",
                    type: "Noun, Numeric",
                    meaning: "three; 3"
                },
                {
                    word: "水",
                    vocabJp: "みず",
                    vocab: "mizu",
                    type: "Noun",
                    meaning: "water; fluid; liquid​"
                },
                {
                    word: "木曜日",
                    vocabJp: "もくようび",
                    vocab: "mokuyoubi",
                    type: "Noun",
                    meaning: "Thursday"
                },
                {
                    word: "門",
                    vocabJp: "もん",
                    vocab: "mon",
                    type: "Noun",
                    meaning: "gate"
                },
                {
                    word: "問題",
                    vocabJp: "もんだい",
                    vocab: "mondai",
                    type: "Noun",
                    meaning: "problem; question (e.g. on a test)"
                },
                {
                    word: "物",
                    vocabJp: "もの",
                    vocab: "mono",
                    type: "Noun",
                    meaning: "thing"
                },
                {
                    word: "持つ",
                    vocabJp: "もつ",
                    vocab: "motsu",
                    type: "Verb, Godan verb",
                    meaning: "to hold"
                },
                {
                    word: "もっと",
                    vocabJp: "",
                    vocab: "motto",
                    type: "Adverb",
                    meaning: "more; longer; further"
                },
                {
                    word: "もう一度",
                    vocabJp: "もういちど",
                    vocab: "mouichido",
                    type: "Expression",
                    meaning: "once more; again"
                },
                {
                    word: "六日",
                    vocabJp: "むいか",
                    vocab: "muika",
                    type: "Noun",
                    meaning: "sixth day of the month / 6 days"
                },
                {
                    word: "向こう",
                    vocabJp: "むこう",
                    vocab: "mukou",
                    type: "Noun",
                    meaning: "over there"
                },
                {
                    word: "村",
                    vocabJp: "むら",
                    vocab: "mura",
                    type: "Noun",
                    meaning: "village"
                },
                {
                    word: "六つ",
                    vocabJp: "むっつ",
                    vocab: "muttsu",
                    type: "Noun, Numeric",
                    meaning: "six; 6"
                },
                {
                    word: "難しい",
                    vocabJp: "むずかしい",
                    vocab: "muzukashii",
                    type: "Adjective, い-adjective",
                    meaning: "difficult"
                },
                {
                    word: "長い",
                    vocabJp: "ながい",
                    vocab: "nagai",
                    type: "Adjective, い-adjective",
                    meaning: "long (distance)​; long (time); lengthy."
                },
                {
                    word: "ナイフ",
                    vocabJp: "",
                    vocab: "naifu",
                    type: "Noun, Katakana",
                    meaning: "knife"
                },
                {
                    word: "中",
                    vocabJp: "なか",
                    vocab: "naka",
                    type: "Noun",
                    meaning: "inside; in; within; center"
                },
                {
                    word: "鳴く",
                    vocabJp: "なく",
                    vocab: "naku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "animal noise. to chirp"
                },
                {
                    word: "無くす",
                    vocabJp: "なくす",
                    vocab: "nakusu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to lose (something)"
                },
                {
                    word: "名前",
                    vocabJp: "なまえ",
                    vocab: "namae",
                    type: "Noun",
                    meaning: "name; full name; given name"
                },
                {
                    word: "七つ",
                    vocabJp: "ななつ",
                    vocab: "nanatsu",
                    type: "Noun, Numeric",
                    meaning: "seven; 7"
                },
                {
                    word: "何",
                    vocabJp: "なに",
                    vocab: "nani",
                    type: "Noun, Pronoun, Prefix",
                    meaning: "what"
                },
                {
                    word: "七日",
                    vocabJp: "なのか",
                    vocab: "nanoka",
                    type: "Noun",
                    meaning: "seventh day of the month / 7 days"
                },
                {
                    word: "並べる",
                    vocabJp: "ならべる",
                    vocab: "naraberu",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to line up,to set up"
                },
                {
                    word: "並ぶ",
                    vocabJp: "ならぶ",
                    vocab: "narabu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to line up,to stand in a line"
                },
                {
                    word: "習う",
                    vocabJp: "ならう",
                    vocab: "narau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to be taught; to learn (from a teacher)"
                },
                {
                    word: "夏",
                    vocabJp: "なつ",
                    vocab: "natsu",
                    type: "Noun",
                    meaning: "summer"
                },
                {
                    word: "夏休み",
                    vocabJp: "なつやすみ",
                    vocab: "natsuyasumi",
                    type: "Noun",
                    meaning: "summer vacation; summer holiday"
                },
                {
                    word: "何故",
                    vocabJp: "なぜ",
                    vocab: "naze",
                    type: "Adverb",
                    meaning: "why; how"
                },
                {
                    word: "猫",
                    vocabJp: "ねこ",
                    vocab: "neko",
                    type: "Noun",
                    meaning: "cat"
                },
                {
                    word: "ネクタイ",
                    vocabJp: "",
                    vocab: "nekutai",
                    type: "Noun, Katakana",
                    meaning: "tie; necktie"
                },
                {
                    word: "寝る",
                    vocabJp: "ねる",
                    vocab: "neru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to sleep; to go to bed; to lie down"
                },
                {
                    word: "二",
                    vocabJp: "に",
                    vocab: "ni",
                    type: "Noun, Numeric",
                    meaning: "two; 2"
                },
                {
                    word: "日曜日",
                    vocabJp: "にちようび",
                    vocab: "nichiyoubi",
                    type: "Noun",
                    meaning: "Sunday"
                },
                {
                    word: "賑やか",
                    vocabJp: "にぎやか",
                    vocab: "nigiyaka",
                    type: "Adjective, な-adjective",
                    meaning: "bustling,busy"
                },
                {
                    word: "日記",
                    vocabJp: "にっき",
                    vocab: "nikki",
                    type: "Noun",
                    meaning: "diary; journal"
                },
                {
                    word: "肉",
                    vocabJp: "にく",
                    vocab: "niku",
                    type: "Noun",
                    meaning: "meat"
                },
                {
                    word: "荷物",
                    vocabJp: "にもつ",
                    vocab: "nimotsu",
                    type: "Noun",
                    meaning: "luggage; baggage"
                },
                {
                    word: "西",
                    vocabJp: "にし",
                    vocab: "nishi",
                    type: "Noun",
                    meaning: "west"
                },
                {
                    word: "庭",
                    vocabJp: "にわ",
                    vocab: "niwa",
                    type: "Noun",
                    meaning: "garden"
                },
                {
                    word: "登る",
                    vocabJp: "のぼる",
                    vocab: "noboru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to climb"
                },
                {
                    word: "飲み物",
                    vocabJp: "のみもの",
                    vocab: "nomimono",
                    type: "Noun",
                    meaning: "drink; beverage"
                },
                {
                    word: "飲む",
                    vocabJp: "のむ",
                    vocab: "nomu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to drink"
                },
                {
                    word: "ノート",
                    vocabJp: "",
                    vocab: "nooto",
                    type: "Noun, Katakana",
                    meaning: "notebook"
                },
                {
                    word: "乗る",
                    vocabJp: "のる",
                    vocab: "noru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to get on (train, plane, bus, ship, etc.)"
                },
                {
                    word: "脱ぐ",
                    vocabJp: "ぬぐ",
                    vocab: "nugu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to take off clothes"
                },
                {
                    word: "温い",
                    vocabJp: "ぬるい",
                    vocab: "nurui",
                    type: "Adjective, い-adjective",
                    meaning: "luke warm"
                },
                {
                    word: "ニュース",
                    vocabJp: "",
                    vocab: "nyuusu",
                    type: "Noun, Katakana",
                    meaning: "news"
                },
                {
                    word: "おばあさん",
                    vocabJp: "",
                    vocab: "obaasan",
                    type: "Noun",
                    meaning: "grandmother"
                },
                {
                    word: "伯母さん",
                    vocabJp: "おばさん",
                    vocab: "obasan",
                    type: "Noun",
                    meaning: "aunt; old lady"
                },
                {
                    word: "お弁当",
                    vocabJp: "おべんとう",
                    vocab: "obentou",
                    type: "Noun",
                    meaning: "lunch box; Japanese box lunch"
                },
                {
                    word: "覚える",
                    vocabJp: "おぼえる",
                    vocab: "oboeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to remember"
                },
                {
                    word: "お茶",
                    vocabJp: "おちゃ",
                    vocab: "ocha",
                    type: "Noun",
                    meaning: "tea"
                },
                {
                    word: "お風呂",
                    vocabJp: "おふろ",
                    vocab: "ofuro",
                    type: "Noun",
                    meaning: "bath"
                },
                {
                    word: "美味しい",
                    vocabJp: "おいしい",
                    vocab: "oishii",
                    type: "い-adjective",
                    meaning: "delicious"
                },
                {
                    word: "伯父さん",
                    vocabJp: "おじさん",
                    vocab: "ojisan",
                    type: "Noun",
                    meaning: "uncle; old man; mister"
                },
                {
                    word: "お母さん",
                    vocabJp: "おかあさん",
                    vocab: "okaasan",
                    type: "Noun",
                    meaning: "mother; mom; mum; ma"
                },
                {
                    word: "お金",
                    vocabJp: "おかね",
                    vocab: "okane",
                    type: "Noun",
                    meaning: "money"
                },
                {
                    word: "お菓子",
                    vocabJp: "おかし",
                    vocab: "okashi",
                    type: "Noun",
                    meaning: "confections; sweets; candy"
                },
                {
                    word: "起きる",
                    vocabJp: "おきる",
                    vocab: "okiru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get up; to wake up"
                },
                {
                    word: "置く",
                    vocabJp: "おく",
                    vocab: "oku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to put; to place​"
                },
                {
                    word: "奥さん",
                    vocabJp: "おくさん",
                    vocab: "okusan",
                    type: "Noun",
                    meaning: "wife; your wife; his wife"
                },
                {
                    word: "お巡りさん",
                    vocabJp: "おまわりさん",
                    vocab: "omawari san",
                    type: "Noun",
                    meaning: "police officer (friendly term for policeman)"
                },
                {
                    word: "重い",
                    vocabJp: "おもい",
                    vocab: "omoi",
                    type: "い-adjective",
                    meaning: "heavy"
                },
                {
                    word: "面白い",
                    vocabJp: "おもしろい",
                    vocab: "omoshiroi",
                    type: "Adjective, い-adjective",
                    meaning: "interesting"
                },
                {
                    word: "同じ",
                    vocabJp: "おなじ",
                    vocab: "onaji",
                    type: "Noun, Adverb",
                    meaning: "same"
                },
                {
                    word: "お腹",
                    vocabJp: "おなか",
                    vocab: "onaka",
                    type: "Noun",
                    meaning: "stomach"
                },
                {
                    word: "お姉さん",
                    vocabJp: "おねえさん",
                    vocab: "oneesan",
                    type: "Noun",
                    meaning: "elder sister; young lady; miss; ma'am"
                },
                {
                    word: "音楽",
                    vocabJp: "おんがく",
                    vocab: "ongaku",
                    type: "Noun",
                    meaning: "music"
                },
                {
                    word: "お兄さん",
                    vocabJp: "おにいさん",
                    vocab: "oniisan",
                    type: "Noun",
                    meaning: "older brother; elder brother; young man; buddy"
                },
                {
                    word: "女",
                    vocabJp: "おんな",
                    vocab: "onna",
                    type: "Noun, Prefix",
                    meaning: "woman; female sex"
                },
                {
                    word: "女の子",
                    vocabJp: "おんなのこ",
                    vocab: "onnanoko",
                    type: "Noun, Expression",
                    meaning: "girl; daughter; young women"
                },
                {
                    word: "多い",
                    vocabJp: "おおい",
                    vocab: "ooi",
                    type: "Adjective, い-adjective",
                    meaning: "many; numerous; a lot; large quantity; frequent"
                },
                {
                    word: "大きい",
                    vocabJp: "おおきい",
                    vocab: "ookii",
                    type: "Adjective, い-adjective",
                    meaning: "big; large; great; important"
                },
                {
                    word: "大きな",
                    vocabJp: "おおきな",
                    vocab: "ookina",
                    type: "Pre-noun adjectival",
                    meaning: "big; large; great​"
                },
                {
                    word: "大勢",
                    vocabJp: "おおぜい",
                    vocab: "oozei",
                    type: "Noun",
                    meaning: "crowd of people; great number of people"
                },
                {
                    word: "降りる",
                    vocabJp: "おりる",
                    vocab: "oriru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get off"
                },
                {
                    word: "お酒",
                    vocabJp: "おさけ",
                    vocab: "osake",
                    type: "Noun",
                    meaning: "alcohol"
                },
                {
                    word: "お皿",
                    vocabJp: "おさら",
                    vocab: "osara",
                    type: "Noun",
                    meaning: "plate, dish"
                },
                {
                    word: "教える",
                    vocabJp: "おしえる",
                    vocab: "oshieru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to teach"
                },
                {
                    word: "遅い",
                    vocabJp: "おそい",
                    vocab: "osoi",
                    type: "Adjective, い-adjective",
                    meaning: "slow; time-consuming; late"
                },
                {
                    word: "押す",
                    vocabJp: "おす",
                    vocab: "osu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to push; to press​"
                },
                {
                    word: "お手洗い",
                    vocabJp: "おてあらい",
                    vocab: "otearai",
                    type: "Noun",
                    meaning: "toilet; restroom; lavatory; bathroom"
                },
                {
                    word: "男",
                    vocabJp: "おとこ",
                    vocab: "otoko",
                    type: "Noun",
                    meaning: "man; male"
                },
                {
                    word: "男の子",
                    vocabJp: "おとこのこ",
                    vocab: "otokonoko",
                    type: "Noun, Expression",
                    meaning: "boy; male child; baby boy"
                },
                {
                    word: "大人",
                    vocabJp: "おとな",
                    vocab: "otona",
                    type: "Noun",
                    meaning: "adult"
                },
                {
                    word: "一昨日",
                    vocabJp: "おととい",
                    vocab: "ototoi",
                    type: "Noun",
                    meaning: "day before yesterday"
                },
                {
                    word: "一昨年",
                    vocabJp: "おととし",
                    vocab: "ototoshi",
                    type: "Noun",
                    meaning: "year before last"
                },
                {
                    word: "お父さん",
                    vocabJp: "おとうさん",
                    vocab: "otousan",
                    type: "Noun",
                    meaning: "father; dad; papa; pa; pop; daddy"
                },
                {
                    word: "弟",
                    vocabJp: "おとうと",
                    vocab: "otouto",
                    type: "Noun",
                    meaning: "younger brother"
                },
                {
                    word: "終わる",
                    vocabJp: "おわる",
                    vocab: "owaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to finish; to end"
                },
                {
                    word: "泳ぐ",
                    vocabJp: "およぐ",
                    vocab: "oyogu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to swim"
                },
                {
                    word: "パーティー",
                    vocabJp: "",
                    vocab: "paatii",
                    type: "Noun, Katakana",
                    meaning: "party"
                },
                {
                    word: "パン",
                    vocabJp: "",
                    vocab: "pan",
                    type: "Noun, Katakana",
                    meaning: "bread"
                },
                {
                    word: "ページ",
                    vocabJp: "",
                    vocab: "peeji",
                    type: "Noun, Katakana",
                    meaning: "page"
                },
                {
                    word: "ペン",
                    vocabJp: "",
                    vocab: "pen",
                    type: "Noun, Katakana",
                    meaning: "pen"
                },
                {
                    word: "ペット",
                    vocabJp: "",
                    vocab: "petto",
                    type: "Noun, Katakana",
                    meaning: "pet"
                },
                {
                    word: "ポケット",
                    vocabJp: "",
                    vocab: "poketto",
                    type: "Noun",
                    meaning: "pocket"
                },
                {
                    word: "ポスト",
                    vocabJp: "",
                    vocab: "posuto",
                    type: "Noun, Katakana",
                    meaning: "post"
                },
                {
                    word: "プール",
                    vocabJp: "",
                    vocab: "puuru",
                    type: "Noun, Katakana",
                    meaning: "swimming pool"
                },
                {
                    word: "来月",
                    vocabJp: "らいげつ",
                    vocab: "raigetsu",
                    type: "Noun",
                    meaning: "next month"
                },
                {
                    word: "来年",
                    vocabJp: "らいねん",
                    vocab: "rainen",
                    type: "Noun",
                    meaning: "next year"
                },
                {
                    word: "来週",
                    vocabJp: "らいしゅう",
                    vocab: "raishuu",
                    type: "Noun",
                    meaning: "next week"
                },
                {
                    word: "ラジオ",
                    vocabJp: "",
                    vocab: "rajiio",
                    type: "Noun, Katakana",
                    meaning: "radio"
                },
                {
                    word: "零",
                    vocabJp: "れい",
                    vocab: "rei",
                    type: "Noun",
                    meaning: "zero"
                },
                {
                    word: "冷蔵庫",
                    vocabJp: "れいぞうこ",
                    vocab: "reizouko",
                    type: "Noun",
                    meaning: "refrigerator"
                },
                {
                    word: "レコード",
                    vocabJp: "",
                    vocab: "rekoodo",
                    type: "Noun, Katakana",
                    meaning: "record"
                },
                {
                    word: "練習",
                    vocabJp: "れんしゅう",
                    vocab: "renshuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "practice; practicing"
                },
                {
                    word: "レストラン",
                    vocabJp: "",
                    vocab: "resutoran",
                    type: "Noun, Katakana",
                    meaning: "restaurant"
                },
                {
                    word: "立派",
                    vocabJp: "りっぱ",
                    vocab: "rippa",
                    type: "Adjective, な-adjective",
                    meaning: "splendid"
                },
                {
                    word: "六",
                    vocabJp: "ろく",
                    vocab: "roku",
                    type: "Noun, Numeric",
                    meaning: "six; 6"
                },
                {
                    word: "廊下",
                    vocabJp: "ろうか",
                    vocab: "rouka",
                    type: "Noun",
                    meaning: "corridor; hallway; passageway"
                },
                {
                    word: "旅行",
                    vocabJp: "りょこう",
                    vocab: "ryokou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "travel; trip; journey; excursion; tour"
                },
                {
                    word: "料理",
                    vocabJp: "りょうり",
                    vocab: "ryouri",
                    type: "Noun, Suru verb",
                    meaning: "cuisine"
                },
                {
                    word: "両親",
                    vocabJp: "りょうしん",
                    vocab: "ryoushin",
                    type: "Noun",
                    meaning: "parents; both parents"
                },
                {
                    word: "留学生",
                    vocabJp: "りゅうがくせい",
                    vocab: "ryuugakusei",
                    type: "Noun",
                    meaning: "overseas student; exchange student"
                },
                {
                    word: "さあ",
                    vocabJp: "",
                    vocab: "saa",
                    type: "Conjunction",
                    meaning: "well…"
                },
                {
                    word: "財布",
                    vocabJp: "さいふ",
                    vocab: "saifu",
                    type: "Noun",
                    meaning: "purse; wallet"
                },
                {
                    word: "魚",
                    vocabJp: "さかな",
                    vocab: "sakana",
                    type: "Noun",
                    meaning: "fish"
                },
                {
                    word: "先",
                    vocabJp: "さき",
                    vocab: "saki",
                    type: "Noun, Prefix, Suffix",
                    meaning: "previous; prior; first; earlier"
                },
                {
                    word: "咲く",
                    vocabJp: "さく",
                    vocab: "saku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to bloom"
                },
                {
                    word: "作文",
                    vocabJp: "さくぶん",
                    vocab: "sakubun",
                    type: "Noun",
                    meaning: "writing; composition"
                },
                {
                    word: "寒い",
                    vocabJp: "さむい",
                    vocab: "samui",
                    type: "Adjective, い-adjective",
                    meaning: "cold"
                },
                {
                    word: "三",
                    vocabJp: "さん",
                    vocab: "san",
                    type: "Noun, Numeric",
                    meaning: "three; 3"
                },
                {
                    word: "散歩",
                    vocabJp: "さんぽ",
                    vocab: "sanpo",
                    type: "Noun, Verb, Suru verb",
                    meaning: "walk; stroll"
                },
                {
                    word: "再来年",
                    vocabJp: "さらいねん",
                    vocab: "sarainen",
                    type: "Noun",
                    meaning: "year after next"
                },
                {
                    word: "差す",
                    vocabJp: "さす",
                    vocab: "sasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to stretch out hands, to raise an umbrella"
                },
                {
                    word: "砂糖",
                    vocabJp: "さとう",
                    vocab: "satou",
                    type: "Noun",
                    meaning: "sugar"
                },
                {
                    word: "背",
                    vocabJp: "せ",
                    vocab: "se",
                    type: "Noun",
                    meaning: "height; stature; back; spine"
                },
                {
                    word: "背広",
                    vocabJp: "せびろ",
                    vocab: "sebiro",
                    type: "Noun",
                    meaning: "business suit"
                },
                {
                    word: "セーター",
                    vocabJp: "",
                    vocab: "seetaa",
                    type: "Noun, Katakana",
                    meaning: "sweater; jumper"
                },
                {
                    word: "生徒",
                    vocabJp: "せいと",
                    vocab: "seito",
                    type: "Noun",
                    meaning: "pupil; student"
                },
                {
                    word: "石鹼",
                    vocabJp: "せっけん",
                    vocab: "sekken",
                    type: "Noun",
                    meaning: "soap"
                },
                {
                    word: "狭い",
                    vocabJp: "せまい",
                    vocab: "semai",
                    type: "い-adjective",
                    meaning: "narrow"
                },
                {
                    word: "千",
                    vocabJp: "せん",
                    vocab: "sen",
                    type: "Noun, Numeric",
                    meaning: "1,000; thousand"
                },
                {
                    word: "先月",
                    vocabJp: "せんげつ",
                    vocab: "sengetsu",
                    type: "Noun",
                    meaning: "last month"
                },
                {
                    word: "先生",
                    vocabJp: "せんせい",
                    vocab: "sensei",
                    type: "Noun, Suffix",
                    meaning: "teacher; instructor; master"
                },
                {
                    word: "先週",
                    vocabJp: "せんしゅう",
                    vocab: "senshuu",
                    type: "Noun",
                    meaning: "last week"
                },
                {
                    word: "洗濯",
                    vocabJp: "せんたく",
                    vocab: "sentaku",
                    type: "Noun, Suru verb",
                    meaning: "washing; laundry"
                },
                {
                    word: "写真",
                    vocabJp: "しゃしん",
                    vocab: "shashin",
                    type: "Noun",
                    meaning: "photograph; photo"
                },
                {
                    word: "シャツ",
                    vocabJp: "",
                    vocab: "shatsu",
                    type: "Noun, Katakana",
                    meaning: "shirt"
                },
                {
                    word: "シャワー",
                    vocabJp: "",
                    vocab: "shawaa",
                    type: "Noun, Katakana",
                    meaning: "shower"
                },
                {
                    word: "四",
                    vocabJp: "し",
                    vocab: "shi",
                    type: "Noun, Numeric",
                    meaning: "four; 4"
                },
                {
                    word: "七",
                    vocabJp: "しち",
                    vocab: "shichi",
                    type: "Noun, Numeric",
                    meaning: "seven; 7"
                },
                {
                    word: "仕事",
                    vocabJp: "しごと",
                    vocab: "shigoto",
                    type: "Noun, Verb, Suru verb",
                    meaning: "work; job; business"
                },
                {
                    word: "閉まる",
                    vocabJp: "しまる",
                    vocab: "shimaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to close, to be closed"
                },
                {
                    word: "閉める",
                    vocabJp: "しめる",
                    vocab: "shimeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to close; to shut"
                },
                {
                    word: "締める",
                    vocabJp: "しめる",
                    vocab: "shimeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to tie; to fasten; to tighten​"
                },
                {
                    word: "新聞",
                    vocabJp: "しんぶん",
                    vocab: "shinbun",
                    type: "Noun",
                    meaning: "newspaper"
                },
                {
                    word: "死ぬ",
                    vocabJp: "しぬ",
                    vocab: "shinu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to die"
                },
                {
                    word: "塩",
                    vocabJp: "しお",
                    vocab: "shio",
                    type: "Noun",
                    meaning: "salt"
                },
                {
                    word: "白",
                    vocabJp: "しろ",
                    vocab: "shiro",
                    type: "Noun",
                    meaning: "white; innocence; innocent person"
                },
                {
                    word: "白い",
                    vocabJp: "しろい",
                    vocab: "shiroi",
                    type: "Adjective, い-adjective",
                    meaning: "white"
                },
                {
                    word: "知る",
                    vocabJp: "しる",
                    vocab: "shiru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to know"
                },
                {
                    word: "下",
                    vocabJp: "した",
                    vocab: "shita",
                    type: "Noun",
                    meaning: "below; down; under; bottom"
                },
                {
                    word: "質問",
                    vocabJp: "しつもん",
                    vocab: "shitsumon",
                    type: "Noun, Verb, Suru verb",
                    meaning: "question; inquiry"
                },
                {
                    word: "静か",
                    vocabJp: "しずか",
                    vocab: "shizuka",
                    type: "Adjective, な-adjective",
                    meaning: "quiet"
                },
                {
                    word: "食堂",
                    vocabJp: "しょくどう",
                    vocab: "shokudou",
                    type: "Noun",
                    meaning: "cafeteria; dining room"
                },
                {
                    word: "醬油",
                    vocabJp: "しょうゆ",
                    vocab: "shouyu",
                    type: "Noun",
                    meaning: "soy sauce"
                },
                {
                    word: "宿題",
                    vocabJp: "しゅくだい",
                    vocab: "shukudai",
                    type: "Noun",
                    meaning: "homework; assignment; pending issue"
                },
                {
                    word: "そば",
                    vocabJp: "",
                    vocab: "soba",
                    type: "Noun",
                    meaning: "near; beside"
                },
                {
                    word: "そっち",
                    vocabJp: "",
                    vocab: "socchi",
                    type: "Pronoun",
                    meaning: "that way; ​over there"
                },
                {
                    word: "そちら",
                    vocabJp: "",
                    vocab: "sochira",
                    type: "Pronoun",
                    meaning: "that way (distant from speaker, close to listener); you; your family"
                },
                {
                    word: "そこ",
                    vocabJp: "",
                    vocab: "soko",
                    type: "Pronoun",
                    meaning: "that place​; there"
                },
                {
                    word: "その",
                    vocabJp: "",
                    vocab: "sono",
                    type: "Pre-noun adjectival",
                    meaning: "that"
                },
                {
                    word: "空",
                    vocabJp: "そら",
                    vocab: "sora",
                    type: "Noun",
                    meaning: "sky; the air"
                },
                {
                    word: "それ",
                    vocabJp: "",
                    vocab: "sore",
                    type: "Pronoun",
                    meaning: "that"
                },
                {
                    word: "それでは",
                    vocabJp: "",
                    vocab: "sore dewa",
                    type: "Expression",
                    meaning: "in that situation"
                },
                {
                    word: "外",
                    vocabJp: "そと",
                    vocab: "soto",
                    type: "Noun",
                    meaning: "outside; exterior;"
                },
                {
                    word: "掃除",
                    vocabJp: "そうじ",
                    vocab: "souji",
                    type: "Noun, Suru verb",
                    meaning: "to clean, to sweep"
                },
                {
                    word: "直ぐに",
                    vocabJp: "すぐに",
                    vocab: "sugu ni",
                    type: "Adverb",
                    meaning: "immediately; right away; instantly​"
                },
                {
                    word: "水曜日",
                    vocabJp: "すいようび",
                    vocab: "suiyoubi",
                    type: "Noun",
                    meaning: "Wednesday"
                },
                {
                    word: "スカート",
                    vocabJp: "",
                    vocab: "sukaato",
                    type: "Noun, Katakana",
                    meaning: "skirt"
                },
                {
                    word: "好き",
                    vocabJp: "すき",
                    vocab: "suki",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "like"
                },
                {
                    word: "少し",
                    vocabJp: "すこし",
                    vocab: "sukoshi",
                    type: "Noun, Adverb",
                    meaning: "a little (bit); small quantity; few; short distance"
                },
                {
                    word: "少ない",
                    vocabJp: "すくない",
                    vocab: "sukunai",
                    type: "い-adjective",
                    meaning: "few; a little; scarce; insufficient; seldom"
                },
                {
                    word: "住む",
                    vocabJp: "すむ",
                    vocab: "sumu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to live in; to reside; to inhabit; to dwell; to abide"
                },
                {
                    word: "スポーツ",
                    vocabJp: "",
                    vocab: "supootsu",
                    type: "Noun, Katakana",
                    meaning: "sport; sports"
                },
                {
                    word: "スプーン",
                    vocabJp: "",
                    vocab: "supuun",
                    type: "Noun, Katakana",
                    meaning: "spoon"
                },
                {
                    word: "スリッパ",
                    vocabJp: "",
                    vocab: "surippa",
                    type: "Noun, Katakana",
                    meaning: "slipper; slippers"
                },
                {
                    word: "ストーブ",
                    vocabJp: "",
                    vocab: "sutoobu",
                    type: "Noun, Katakana",
                    meaning: "heater; stove"
                },
                {
                    word: "吸う",
                    vocabJp: "すう",
                    vocab: "suu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to smoke, to suck"
                },
                {
                    word: "座る",
                    vocabJp: "すわる",
                    vocab: "suwaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to sit"
                },
                {
                    word: "涼しい",
                    vocabJp: "すずしい",
                    vocab: "suzushii",
                    type: "Adjective, い-adjective",
                    meaning: "refreshing, cool"
                },
                {
                    word: "たばこ",
                    vocabJp: "",
                    vocab: "tabako",
                    type: "Noun",
                    meaning: "tobacco; cigarette"
                },
                {
                    word: "食べ物",
                    vocabJp: "たべもの",
                    vocab: "tabemono",
                    type: "Noun",
                    meaning: "food"
                },
                {
                    word: "食べる",
                    vocabJp: "たべる",
                    vocab: "taberu",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to eat"
                },
                {
                    word: "多分",
                    vocabJp: "たぶん",
                    vocab: "tabun",
                    type: "Adjective, な-adjective, Adverb",
                    meaning: "perhaps; probably"
                },
                {
                    word: "大変",
                    vocabJp: "たいへん",
                    vocab: "taihen",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "very; greatly; terribly; serious; difficult"
                },
                {
                    word: "大切",
                    vocabJp: "たいせつ",
                    vocab: "taisetsu",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "important; necessary; indispensable; beloved"
                },
                {
                    word: "大使館",
                    vocabJp: "たいしかん",
                    vocab: "taishikan",
                    type: "Noun",
                    meaning: "embassy"
                },
                {
                    word: "高い",
                    vocabJp: "たかい",
                    vocab: "takai",
                    type: "Adjective, い-adjective",
                    meaning: "high; tall; expensive; above average"
                },
                {
                    word: "沢山",
                    vocabJp: "たくさん",
                    vocab: "takusan",
                    type: "Noun, Adverbial Noun, Adjective, な-adjective",
                    meaning: "many"
                },
                {
                    word: "タクシー",
                    vocabJp: "",
                    vocab: "takushii",
                    type: "Noun, Katakana",
                    meaning: "taxi"
                },
                {
                    word: "卵",
                    vocabJp: "たまご",
                    vocab: "tamago",
                    type: "Noun",
                    meaning: "eggs; egg"
                },
                {
                    word: "誕生日",
                    vocabJp: "たんじょうび",
                    vocab: "tanjoubi",
                    type: "Noun",
                    meaning: "birthday"
                },
                {
                    word: "頼む",
                    vocabJp: "たのむ",
                    vocab: "tanomu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to ask"
                },
                {
                    word: "楽しい",
                    vocabJp: "たのしい",
                    vocab: "tanoshii",
                    type: "Adjective, い-adjective",
                    meaning: "enjoyable; fun"
                },
                {
                    word: "縦",
                    vocabJp: "たて",
                    vocab: "tate",
                    type: "Noun",
                    meaning: "length; height"
                },
                {
                    word: "建物",
                    vocabJp: "たてもの",
                    vocab: "tatemono",
                    type: "Noun",
                    meaning: "building"
                },
                {
                    word: "立つ",
                    vocabJp: "たつ",
                    vocab: "tatsu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to stand; to stand up​"
                },
                {
                    word: "手",
                    vocabJp: "て",
                    vocab: "te",
                    type: "Noun",
                    meaning: "hand; arm"
                },
                {
                    word: "テーブル",
                    vocabJp: "",
                    vocab: "teeburu",
                    type: "Noun, Katakana",
                    meaning: "table"
                },
                {
                    word: "テープ",
                    vocabJp: "",
                    vocab: "teepu",
                    type: "Noun, Katakana",
                    meaning: "tape"
                },
                {
                    word: "テープレコーダー",
                    vocabJp: "",
                    vocab: "teepu rekoodaa",
                    type: "Noun, Katakana",
                    meaning: "tape recorder"
                },
                {
                    word: "手紙",
                    vocabJp: "てがみ",
                    vocab: "tegami",
                    type: "Noun",
                    meaning: "Letter​"
                },
                {
                    word: "天気",
                    vocabJp: "てんき",
                    vocab: "tenki",
                    type: "Noun",
                    meaning: "weather; the elements"
                },
                {
                    word: "テレビ",
                    vocabJp: "",
                    vocab: "terebi",
                    type: "Noun, Katakana",
                    meaning: "television; TV​"
                },
                {
                    word: "テスト",
                    vocabJp: "",
                    vocab: "tesuto",
                    type: "Noun, Suru verb, Katakana",
                    meaning: "examination; quiz; test"
                },
                {
                    word: "戸",
                    vocabJp: "と",
                    vocab: "to",
                    type: "Noun",
                    meaning: "Japanese style door"
                },
                {
                    word: "飛ぶ",
                    vocabJp: "とぶ",
                    vocab: "tobu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to fly; to hop"
                },
                {
                    word: "トイレ",
                    vocabJp: "",
                    vocab: "toire",
                    type: "Noun, Katakana",
                    meaning: "toilet"
                },
                {
                    word: "時計",
                    vocabJp: "とけい",
                    vocab: "tokei",
                    type: "Noun",
                    meaning: "watch; clock; timepiece"
                },
                {
                    word: "時",
                    vocabJp: "とき",
                    vocab: "toki",
                    type: "Noun",
                    meaning: "time; moment; occasion; chance"
                },
                {
                    word: "時々",
                    vocabJp: "ときどき",
                    vocab: "tokidoki",
                    type: "Noun, Adverb",
                    meaning: "sometimes; at times"
                },
                {
                    word: "所",
                    vocabJp: "ところ",
                    vocab: "tokoro",
                    type: "Noun, Suffix",
                    meaning: "place"
                },
                {
                    word: "止まる",
                    vocabJp: "とまる",
                    vocab: "tomaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to stop; to come to a halt"
                },
                {
                    word: "友達",
                    vocabJp: "ともだち",
                    vocab: "tomodachi",
                    type: "Noun",
                    meaning: "friend; companion"
                },
                {
                    word: "隣",
                    vocabJp: "となり",
                    vocab: "tonari",
                    type: "Noun",
                    meaning: "next door to"
                },
                {
                    word: "遠い",
                    vocabJp: "とおい",
                    vocab: "tooi",
                    type: "Adjective, い-adjective",
                    meaning: "far"
                },
                {
                    word: "十日",
                    vocabJp: "とおか",
                    vocab: "tooka",
                    type: "Noun",
                    meaning: "tenth day of the month / 10 days"
                },
                {
                    word: "鳥",
                    vocabJp: "とり",
                    vocab: "tori",
                    type: "Noun",
                    meaning: "bird"
                },
                {
                    word: "鶏肉",
                    vocabJp: "とりにく",
                    vocab: "toriniku",
                    type: "Noun",
                    meaning: "chicken meat"
                },
                {
                    word: "取る",
                    vocabJp: "とる",
                    vocab: "toru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to take; to pick up; to harvest; to earn; to win; to choose"
                },
                {
                    word: "撮る",
                    vocabJp: "とる",
                    vocab: "toru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to take a photo or record a film"
                },
                {
                    word: "年",
                    vocabJp: "とし",
                    vocab: "toshi",
                    type: "Noun",
                    meaning: "year; age"
                },
                {
                    word: "図書館",
                    vocabJp: "としょかん",
                    vocab: "toshokan",
                    type: "Noun",
                    meaning: "library"
                },
                {
                    word: "次",
                    vocabJp: "つぎ",
                    vocab: "tsugi",
                    type: "Noun",
                    meaning: "next"
                },
                {
                    word: "一日",
                    vocabJp: "ついたち",
                    vocab: "tsuitachi",
                    type: "Noun",
                    meaning: "first day of the month"
                },
                {
                    word: "疲れる",
                    vocabJp: "つかれる",
                    vocab: "tsukareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get tired"
                },
                {
                    word: "使う",
                    vocabJp: "つかう",
                    vocab: "tsukau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to use"
                },
                {
                    word: "つける",
                    vocabJp: "",
                    vocab: "tsukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to turn on"
                },
                {
                    word: "付ける",
                    vocabJp: "つける",
                    vocab: "tsukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to attach; affix; add; apply"
                },
                {
                    word: "着く",
                    vocabJp: "つく",
                    vocab: "tsuku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to arrive at"
                },
                {
                    word: "机",
                    vocabJp: "つくえ",
                    vocab: "tsukue",
                    type: "Noun",
                    meaning: "desk"
                },
                {
                    word: "作る",
                    vocabJp: "つくる",
                    vocab: "tsukuru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to make"
                },
                {
                    word: "詰まらない",
                    vocabJp: "つまらない",
                    vocab: "tsumaranai",
                    type: "Adjective, い-adjective",
                    meaning: "boring"
                },
                {
                    word: "冷たい",
                    vocabJp: "つめたい",
                    vocab: "tsumetai",
                    type: "い-adjective",
                    meaning: "cold to the touch"
                },
                {
                    word: "勤める",
                    vocabJp: "つとめる",
                    vocab: "tsutomeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to work for someone"
                },
                {
                    word: "強い",
                    vocabJp: "つよい",
                    vocab: "tsuyoi",
                    type: "Adjective, い-adjective",
                    meaning: "powerful"
                },
                {
                    word: "上",
                    vocabJp: "うえ",
                    vocab: "ue",
                    type: "Noun, Suffix",
                    meaning: "above; up; over; top; surface"
                },
                {
                    word: "生まれる",
                    vocabJp: "うまれる",
                    vocab: "umareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be born"
                },
                {
                    word: "海",
                    vocabJp: "うみ",
                    vocab: "umi",
                    type: "Noun",
                    meaning: "sea"
                },
                {
                    word: "売る",
                    vocabJp: "うる",
                    vocab: "uru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to sell"
                },
                {
                    word: "煩い",
                    vocabJp: "うるさい",
                    vocab: "urusai",
                    type: "い-adjective",
                    meaning: "noisy, annoying"
                },
                {
                    word: "後ろ",
                    vocabJp: "うしろ",
                    vocab: "ushiro",
                    type: "Noun",
                    meaning: "back; behind; rear"
                },
                {
                    word: "薄い",
                    vocabJp: "うすい",
                    vocab: "usui",
                    type: "Adjective, い-adjective",
                    meaning: "thin; weak"
                },
                {
                    word: "歌",
                    vocabJp: "うた",
                    vocab: "uta",
                    type: "Noun",
                    meaning: "song"
                },
                {
                    word: "歌う",
                    vocabJp: "うたう",
                    vocab: "utau",
                    type: "Verb, Godan verb, Intransitive verb, Transitive verb",
                    meaning: "to sing"
                },
                {
                    word: "上着",
                    vocabJp: "うわぎ",
                    vocab: "uwagi",
                    type: "Noun",
                    meaning: "coat; tunic; jacket; outer garment"
                },
                {
                    word: "ワイシャツ",
                    vocabJp: "",
                    vocab: "wai shatsu",
                    type: "Noun, Katakana, Wasei",
                    meaning: "shirt"
                },
                {
                    word: "若い",
                    vocabJp: "わかい",
                    vocab: "wakai",
                    type: "Adjective, い-adjective",
                    meaning: "young"
                },
                {
                    word: "分かる",
                    vocabJp: "わかる",
                    vocab: "wakaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to understand; to comprehend; to grasp; to see; to get; to follow"
                },
                {
                    word: "悪い",
                    vocabJp: "わるい",
                    vocab: "warui",
                    type: "Adjective, い-adjective",
                    meaning: "bad; poor; undesirable"
                },
                {
                    word: "忘れる",
                    vocabJp: "わすれる",
                    vocab: "wasureru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to forget"
                },
                {
                    word: "渡る",
                    vocabJp: "わたる",
                    vocab: "wataru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to go across"
                },
                {
                    word: "私",
                    vocabJp: "わたし",
                    vocab: "watashi",
                    type: "Pronoun",
                    meaning: "I; myself"
                },
                {
                    word: "渡す",
                    vocabJp: "わたす",
                    vocab: "watasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to hand over"
                },
                {
                    word: "山",
                    vocabJp: "やま",
                    vocab: "yama",
                    type: "Noun",
                    meaning: "mountain; hill"
                },
                {
                    word: "八百屋",
                    vocabJp: "やおや",
                    vocab: "yaoya",
                    type: "Noun",
                    meaning: "greengrocer; fruit and vegetable shop; versatile"
                },
                {
                    word: "やる",
                    vocabJp: "",
                    vocab: "yaru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to do"
                },
                {
                    word: "野菜",
                    vocabJp: "やさい",
                    vocab: "yasai",
                    type: "Noun",
                    meaning: "vegetable"
                },
                {
                    word: "易しい",
                    vocabJp: "やさしい",
                    vocab: "yasashii",
                    type: "Adjective, い-adjective",
                    meaning: "easy, simple"
                },
                {
                    word: "安い",
                    vocabJp: "やすい",
                    vocab: "yasui",
                    type: "Adjective, い-adjective",
                    meaning: "cheap; inexpensive"
                },
                {
                    word: "休み",
                    vocabJp: "やすみ",
                    vocab: "yasumi",
                    type: "Noun",
                    meaning: "rest; vacation; holiday"
                },
                {
                    word: "休む",
                    vocabJp: "やすむ",
                    vocab: "yasumu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be absent; to take a day off; to rest"
                },
                {
                    word: "八つ",
                    vocabJp: "やっつ",
                    vocab: "yattsu",
                    type: "Noun, Numeric",
                    meaning: "eight: 8"
                },
                {
                    word: "呼ぶ",
                    vocabJp: "よぶ",
                    vocab: "yobu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to call out, to invite"
                },
                {
                    word: "良い",
                    vocabJp: "よい",
                    vocab: "yoi/ii",
                    type: "Adjective, い-adjective",
                    meaning: "good"
                },
                {
                    word: "四日",
                    vocabJp: "よっか",
                    vocab: "yokka",
                    type: "Noun",
                    meaning: "fourth day of the month / 4 days"
                },
                {
                    word: "横",
                    vocabJp: "よこ",
                    vocab: "yoko",
                    type: "Noun",
                    meaning: "beside,side,width"
                },
                {
                    word: "よく",
                    vocabJp: "",
                    vocab: "yoku",
                    type: "Adverb",
                    meaning: "often, well"
                },
                {
                    word: "読む",
                    vocabJp: "よむ",
                    vocab: "yomu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to read; to guess; to predict; to read (someone's thoughts)"
                },
                {
                    word: "夜",
                    vocabJp: "よる",
                    vocab: "yoru",
                    type: "Noun",
                    meaning: "evening; night"
                },
                {
                },
                {
                    word: "四つ",
                    vocabJp: "よつ",
                    vocab: "yotsu",
                    type: "Noun, Numeric",
                    meaning: "four; 4"
                },
                {
                    word: "洋服",
                    vocabJp: "ようふく",
                    vocab: "youfuku",
                    type: "Noun",
                    meaning: "western clothes"
                },
                {
                    word: "八日",
                    vocabJp: "ようか",
                    vocab: "youka",
                    type: "Noun",
                    meaning: "eighth day of the month / 8 days"
                },
                {
                    word: "弱い",
                    vocabJp: "よわい",
                    vocab: "yowai",
                    type: "Adjective, い-adjective",
                    meaning: "weak"
                },
                {
                    word: "雪",
                    vocabJp: "ゆき",
                    vocab: "yuki",
                    type: "Noun",
                    meaning: "snow"
                },
                {
                    word: "ゆっくり",
                    vocabJp: "",
                    vocab: "yukkuri",
                    type: "Adverb",
                    meaning: "slowly"
                },
                {
                    word: "昨夜",
                    vocabJp: "ゆうべ",
                    vocab: "yuube",
                    type: "Noun",
                    meaning: "last night"
                },
                {
                    word: "郵便局",
                    vocabJp: "ゆうびんきょく",
                    vocab: "yuubinkyoku",
                    type: "Noun",
                    meaning: "post office"
                },
                {
                    word: "夕方",
                    vocabJp: "ゆうがた",
                    vocab: "yuugata",
                    type: "Noun",
                    meaning: "evening; dusk"
                },
                {
                    word: "夕飯",
                    vocabJp: "ゆうはん",
                    vocab: "yuuhan",
                    type: "Noun",
                    meaning: "evening meal"
                },
                {
                    word: "有名",
                    vocabJp: "ゆうめい",
                    vocab: "yuumei",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "famous"
                },
                {
                    word: "雑誌",
                    vocabJp: "ざっし",
                    vocab: "zasshi",
                    type: "Noun",
                    meaning: "magazine"
                },
                {
                    word: "全部",
                    vocabJp: "ぜんぶ",
                    vocab: "zenbu",
                    type: "Noun, Adverbial Noun",
                    meaning: "all"
                },
                {
                    word: "ゼロ",
                    vocabJp: "",
                    vocab: "zero",
                    type: "Noun",
                    meaning: "zero"
                },
                {
                    word: "ズボン",
                    vocabJp: "",
                    vocab: "zubon",
                    type: "Noun, Katakana",
                    meaning: "trousers; pants"
                }
            ],
            //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
            N5GrammarDictionary: [
                {
                    grammar: "cha ikenai / ja ikenai",
                    grammarJp: "ちゃいけない・じゃいけない",
                    meaning: "must not do (spoken Japanese)"
                },
                {
                    grammar: "da / desu",
                    grammarJp: "だ / です",
                    meaning: "to be (am, is, are, were, used to)"
                },
                {
                    grammar: "dake",
                    grammarJp: "だけ",
                    meaning: "only; just; as much as ~"
                },
                {
                    grammar: "darou",
                    grammarJp: "だろう",
                    meaning: "I think; it seems; probably; right?"
                },
                {
                    grammar: "de",
                    grammarJp: "で",
                    meaning: "in; at; on; by; with; via ~"
                },
                {
                    grammar: "demo",
                    grammarJp: "でも",
                    meaning: "but; however; though ~"
                },
                {
                    grammar: "deshou",
                    grammarJp: "でしょう",
                    meaning: "I think; it seems; probably; right?"
                },
                {
                    grammar: "donna",
                    grammarJp: "どんな",
                    meaning: "what kind of; what sort of"
                },
                {
                    grammar: "doushite",
                    grammarJp: "どうして",
                    meaning: "why; for what reason; how"
                },
                {
                    grammar: "douyatte",
                    grammarJp: "どうやって",
                    meaning: "how; in what way; by what means​"
                },
                {
                    grammar: "ga",
                    grammarJp: "が",
                    meaning: "subject marker; however; but ~"
                },
                {
                    grammar: "ga arimasu",
                    grammarJp: "があります",
                    meaning: "there is; is (non-living things)"
                },
                {
                    grammar: "ga hoshii",
                    grammarJp: "がほしい",
                    meaning: "to want something"
                },
                {
                    grammar: "ga imasu",
                    grammarJp: "がいます",
                    meaning: "there is; to be; is (living things)"
                },
                {
                    grammar: "hou ga ii",
                    grammarJp: "ほうがいい",
                    meaning: "had better; it'd be better to; should ~"
                },
                {
                    grammar: "ichiban",
                    grammarJp: "一番（いちばん）",
                    meaning: "the most; the best"
                },
                {
                    grammar: "issho ni",
                    grammarJp: "一緒に（いっしょに）",
                    meaning: "together"
                },
                {
                    grammar: "itsumo",
                    grammarJp: "いつも",
                    meaning: "always; usually; habitually"
                },
                {
                    grammar: "janai / dewa nai",
                    grammarJp: "じゃない・ではない",
                    meaning: "to not be (am not; is not; are not)"
                },
                {
                    grammar: "ka",
                    grammarJp: "か",
                    meaning: "question particle"
                },
                {
                    grammar: "ka~ka",
                    grammarJp: "か～か",
                    meaning: "or"
                },
                {
                    grammar: "kara",
                    grammarJp: "から",
                    meaning: "because; since; from"
                },
                {
                    grammar: "kata",
                    grammarJp: "方（かた）",
                    meaning: "the way of doing something; how to do ~"
                },
                {
                    grammar: "kedo",
                    grammarJp: "けど",
                    meaning: "but; however; although ~"
                },
                {
                    grammar: "keredo mo",
                    grammarJp: "けれども",
                    meaning: "but; however; although ~"
                },
                {
                    grammar: "mada",
                    grammarJp: "まだ",
                    meaning: "still; not yet"
                },
                {
                    grammar: "mada ~te imasen",
                    grammarJp: "まだ～ていません",
                    meaning: "have not yet ~"
                },
                {
                    grammar: "made",
                    grammarJp: "まで",
                    meaning: "until; as far as; to (an extent); even ~"
                },
                {
                    grammar: "mae ni",
                    grammarJp: "前に（まえに）",
                    meaning: "before; in front of ~"
                },
                {
                    grammar: "masen ka",
                    grammarJp: "ませんか",
                    meaning: "would you; do you want to; shall we ~"
                },
                {
                    grammar: "mashou",
                    grammarJp: "ましょう",
                    meaning: "let's ~; shall we ~"
                },
                {
                    grammar: "mashouka",
                    grammarJp: "ましょうか",
                    meaning: "shall I ~; used to offer help to the listener"
                },
                {
                    grammar: "mo",
                    grammarJp: "も",
                    meaning: "too; also; as well"
                },
                {
                    grammar: "mou",
                    grammarJp: "もう",
                    meaning: "already; anymore; again; other"
                },
                {
                    grammar: "naa",
                    grammarJp: "なあ",
                    meaning: "sentence ending particle; confirmation; admiration, etc"
                },
                {
                    grammar: "naide",
                    grammarJp: "ないで",
                    meaning: "without doing ~; to do [B] without doing [A]"
                },
                {
                    grammar: "naide kudasai",
                    grammarJp: "ないでください",
                    meaning: "please don't do ~"
                },
                {
                    grammar: "naito ikenai",
                    grammarJp: "ないといけない",
                    meaning: "must do; have an obligation to do ~"
                },
                {
                    grammar: "naku temo ii",
                    grammarJp: "なくてもいい",
                    meaning: "don't have to"
                },
                {
                    grammar: "nakucha",
                    grammarJp: "なくちゃ",
                    meaning: "must do; need to; gotta do ~"
                },
                {
                    grammar: "nakute wa ikenai",
                    grammarJp: "なくてはいけない",
                    meaning: "must do; need to do"
                },
                {
                    grammar: "nakute wa naranai",
                    grammarJp: "なくてはならない",
                    meaning: "must do; need to do ~"
                },
                {
                    grammar: "naru",
                    grammarJp: "なる",
                    meaning: "to become"
                },
                {
                    grammar: "ndesu",
                    grammarJp: "んです",
                    meaning: "to explain something; show emphasis"
                },
                {
                    grammar: "ne",
                    grammarJp: "ね",
                    meaning: "isn't it? right? eh?"
                },
                {
                    grammar: "ni",
                    grammarJp: "に",
                    meaning: "destination particle; in; at; on; to"
                },
                {
                    grammar: "ni iku",
                    grammarJp: "に行く（にいく）",
                    meaning: "go to do ~"
                },
                {
                    grammar: "ni suru",
                    grammarJp: "にする",
                    meaning: "to decide on"
                },
                {
                    grammar: "ni/e",
                    grammarJp: "に/へ",
                    meaning: "to (indicates direction / destination)"
                },
                {
                    grammar: "no",
                    grammarJp: "の",
                    meaning: "possessive particle"
                },
                {
                    grammar: "no desu",
                    grammarJp: "のです",
                    meaning: "to explain something; show emphasis"
                },
                {
                    grammar: "no ga heta",
                    grammarJp: "のが下手（のがへた）",
                    meaning: "to be bad at doing something"
                },
                {
                    grammar: "no ga jouzu",
                    grammarJp: "のが上手（のがじょうず）",
                    meaning: "to be good at"
                },
                {
                    grammar: "no ga suki",
                    grammarJp: "のが好き（のがすき）",
                    meaning: "to like doing something"
                },
                {
                    grammar: "no naka de [A] ga ichiban",
                    grammarJp: "の中で[A]が一番（のなかで[A]がいちばん）",
                    meaning: "out of this group, [A] is best"
                },
                {
                    grammar: "node",
                    grammarJp: "ので",
                    meaning: "because of; given that; since ~"
                },
                {
                    grammar: "o / go",
                    grammarJp: "お / ご",
                    meaning: "polite marker; honorific prefix particle"
                },
                {
                    grammar: "o / wo",
                    grammarJp: "を",
                    meaning: "object marker particle"
                },
                {
                    grammar: "o kudasai",
                    grammarJp: "をください",
                    meaning: "please give me ~"
                },
                {
                    grammar: "shikashi",
                    grammarJp: "しかし",
                    meaning: "but; however ~"
                },
                {
                    grammar: "sore kara",
                    grammarJp: "それから",
                    meaning: "and; and then; after that; since then"
                },
                {
                    grammar: "soshite",
                    grammarJp: "そして",
                    meaning: "and; and then; thus; and now ~"
                },
                {
                    grammar: "sugiru",
                    grammarJp: "すぎる",
                    meaning: "too much"
                },
                {
                    grammar: "ta koto ga aru",
                    grammarJp: "たことがある",
                    meaning: "to have done something before"
                },
                {
                    grammar: "tai",
                    grammarJp: "たい",
                    meaning: "want to do something"
                },
                {
                    grammar: "tari~tari",
                    grammarJp: "たり～たり",
                    meaning: "do such things as A and B"
                },
                {
                    grammar: "te aru",
                    grammarJp: "てある",
                    meaning: "is/has been done (resulting state)"
                },
                {
                    grammar: "te iru",
                    grammarJp: "ている",
                    meaning: "ongoing action or current state"
                },
                {
                    grammar: "te kara",
                    grammarJp: "てから",
                    meaning: "after doing ~"
                },
                {
                    grammar: "te kudasai",
                    grammarJp: "てください",
                    meaning: "please do"
                },
                {
                    grammar: "te wa ikenai",
                    grammarJp: "てはいけない",
                    meaning: "must not; may not; cannot"
                },
                {
                    grammar: "temo ii desu",
                    grammarJp: "てもいいです",
                    meaning: "is OK to ~; is alright to ~; may I ~?"
                },
                {
                    grammar: "to",
                    grammarJp: "と",
                    meaning: "and; with; as; connecting particle"
                },
                {
                    grammar: "toki",
                    grammarJp: "とき",
                    meaning: "when; at this time"
                },
                {
                    grammar: "totemo",
                    grammarJp: "とても",
                    meaning: "very; awfully; exceedingly​"
                },
                {
                    grammar: "tsumori",
                    grammarJp: "つもり",
                    meaning: "plan to ~; intend to ~"
                },
                {
                    grammar: "wa - topic marker",
                    grammarJp: "は",
                    meaning: "topic marker"
                },
                {
                    grammar: "wa ~yori... desu",
                    grammarJp: "は〜より・・・です",
                    meaning: "[Noun-1] is more ~ than [Noun-2]"
                },
                {
                    grammar: "wa dou desu ka",
                    grammarJp: "はどうですか",
                    meaning: "how about; how is"
                },
                {
                    grammar: "ya",
                    grammarJp: "や",
                    meaning: "and; or; connecting particle"
                },
                {
                    grammar: "yo",
                    grammarJp: "よ",
                    meaning: "you know; emphasis (ending particle)"
                },
                {
                    grammar: "yori ~hou ga",
                    grammarJp: "より～ほうが",
                    meaning: "[2] is more than [1]"
                }

            ]


        };
    }
};

</script>

<style></style>