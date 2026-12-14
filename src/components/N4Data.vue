<template>
    <div>

    </div>
</template>

<script>
export default {
    name: 'N4Data',

    data() {
        return {
            N4KanjiDictionary: [
                {
                    kanji: "会",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "あ",
                    kunyomiRomaji: "a(u)",
                    meaning: "meeting; meet"
                },
                {
                    kanji: "同",
                    onyomi: "ドウ",
                    onyomiRomaji: "dou",
                    kunyomi: "おな",
                    kunyomiRomaji: "onaji",
                    meaning: "same, agree, equal"
                },
                {
                    kanji: "事",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "こと",
                    kunyomiRomaji: "koto",
                    meaning: "matter, thing, fact, business, reason, possibly"
                },
                {
                    kanji: "自",
                    onyomi: "ジ",
                    onyomiRomaji: "ji, shi",
                    kunyomi: "みずか",
                    kunyomiRomaji: "mizuka(ra)",
                    meaning: "oneself"
                },
                {
                    kanji: "社",
                    onyomi: "シャ",
                    onyomiRomaji: "sha",
                    kunyomi: "やしろ",
                    kunyomiRomaji: "yashiro",
                    meaning: "company, firm, office, association, shrine"
                },
                {
                    kanji: "発",
                    onyomi: "ハツ",
                    onyomiRomaji: "hatsu, hotsu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "departure, discharge, emit, start from"
                },
                {
                    kanji: "者",
                    onyomi: "シャ",
                    onyomiRomaji: "sha",
                    kunyomi: "もの",
                    kunyomiRomaji: "mono",
                    meaning: "someone, person"
                },
                {
                    kanji: "地",
                    onyomi: "チ",
                    onyomiRomaji: "chi, ji",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "ground, earth"
                },
                {
                    kanji: "業",
                    onyomi: "ギョウ",
                    onyomiRomaji: "gyou",
                    kunyomi: "わざ",
                    kunyomiRomaji: "waza",
                    meaning: "business, vocation, arts, performance"
                },
                {
                    kanji: "方",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "かた",
                    kunyomiRomaji: "kata",
                    meaning: "direction, person, alternative"
                },
                {
                    kanji: "新",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "あたら",
                    kunyomiRomaji: "atara(shii), ara(ta)",
                    meaning: "new"
                },
                {
                    kanji: "場",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou",
                    kunyomi: "ば",
                    kunyomiRomaji: "ba",
                    meaning: "location, place"
                },
                {
                    kanji: "員",
                    onyomi: "イン",
                    onyomiRomaji: "in",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "employee, member, number, the one in charge"
                },
                {
                    kanji: "立",
                    onyomi: "リツ",
                    onyomiRomaji: "ritsu",
                    kunyomi: "た",
                    kunyomiRomaji: "ta(tsu)",
                    meaning: "stand up, rise"
                },
                {
                    kanji: "開",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "ひら",
                    kunyomiRomaji: "hira(ku), a(keru)",
                    meaning: "open, unfold, unseal"
                },
                {
                    kanji: "手",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "て",
                    kunyomiRomaji: "te",
                    meaning: "hand"
                },
                {
                    kanji: "力",
                    onyomi: "リョク",
                    onyomiRomaji: "ryoku, riki",
                    kunyomi: "ちから",
                    kunyomiRomaji: "chikara",
                    meaning: "power, strength, strong, strain, bear up, exert"
                },
                {
                    kanji: "問",
                    onyomi: "モン",
                    onyomiRomaji: "mon",
                    kunyomi: "と",
                    kunyomiRomaji: "to(u)",
                    meaning: "question, ask, problem"
                },
                {
                    kanji: "代",
                    onyomi: "ダイ",
                    onyomiRomaji: "dai",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(wari)",
                    meaning: "substitute, change, convert, replace, period"
                },
                {
                    kanji: "明",
                    onyomi: "メイ",
                    onyomiRomaji: "mei, myou",
                    kunyomi: "あか",
                    kunyomiRomaji: "aka(rui)",
                    meaning: "bright, light"
                },
                {
                    kanji: "動",
                    onyomi: "ドウ",
                    onyomiRomaji: "dou",
                    kunyomi: "うご",
                    kunyomiRomaji: "ugo(ku)",
                    meaning: "move, motion, change"
                },
                {
                    kanji: "京",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou, kei, kin",
                    kunyomi: "みやこ",
                    kunyomiRomaji: "miyako",
                    meaning: "capital"
                },
                {
                    kanji: "目",
                    onyomi: "モク",
                    onyomiRomaji: "moku, boku",
                    kunyomi: "め",
                    kunyomiRomaji: "me",
                    meaning: "eye, class, look, insight, experience"
                },
                {
                    kanji: "通",
                    onyomi: "ツウ",
                    onyomiRomaji: "tsuu",
                    kunyomi: "とお",
                    kunyomiRomaji: "too(ru), kayo(u)",
                    meaning: "traffic, pass through, avenue, commute"
                },
                {
                    kanji: "言",
                    onyomi: "ゲン",
                    onyomiRomaji: "gen, gon",
                    kunyomi: "い",
                    kunyomiRomaji: "i(u), koto",
                    meaning: "say, word"
                },
                {
                    kanji: "理",
                    onyomi: "リ",
                    onyomiRomaji: "ri",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "logic, arrangement, reason, justice, truth"
                },
                {
                    kanji: "体",
                    onyomi: "タイ",
                    onyomiRomaji: "tai",
                    kunyomi: "からだ",
                    kunyomiRomaji: "karada",
                    meaning: "body, substance, object, reality"
                },
                {
                    kanji: "田",
                    onyomi: "デン",
                    onyomiRomaji: "den",
                    kunyomi: "た",
                    kunyomiRomaji: "ta",
                    meaning: "rice field, rice paddy"
                },
                {
                    kanji: "主",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "ぬし",
                    kunyomiRomaji: "nushi, omo",
                    meaning: "lord, chief, master, main thing, principal"
                },
                {
                    kanji: "題",
                    onyomi: "ダイ",
                    onyomiRomaji: "dai",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "topic, subject"
                },
                {
                    kanji: "意",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "idea, mind, heart, taste, thought"
                },
                {
                    kanji: "不",
                    onyomi: "フ",
                    onyomiRomaji: "fu, bu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "negative, non-, bad"
                },
                {
                    kanji: "作",
                    onyomi: "サク",
                    onyomiRomaji: "saku, sa",
                    kunyomi: "つく",
                    kunyomiRomaji: "tsuku(ru)",
                    meaning: "make, production, prepare, build"
                },
                {
                    kanji: "用",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "もち",
                    kunyomiRomaji: "mochi(iru)",
                    meaning: "utilize, business, service, use, employ"
                },
                {
                    kanji: "度",
                    onyomi: "ド",
                    onyomiRomaji: "do, taku",
                    kunyomi: "たび",
                    kunyomiRomaji: "tabi, ta(i)",
                    meaning: "degrees, occurrence, time, counter for occurrences"
                },
                {
                    kanji: "強",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou, gou",
                    kunyomi: "つよ",
                    kunyomiRomaji: "tsuyo(i)",
                    meaning: "strong"
                },
                {
                    kanji: "公",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "public, prince, official, governmental"
                },
                {
                    kanji: "持",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "も",
                    kunyomiRomaji: "mo(tsu)",
                    meaning: "hold, have"
                },
                {
                    kanji: "野",
                    onyomi: "ヤ",
                    onyomiRomaji: "ya",
                    kunyomi: "の",
                    kunyomiRomaji: "no",
                    meaning: "plains, field, rustic, civilian life"
                },
                {
                    kanji: "以",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "もっ",
                    kunyomiRomaji: "mo(tte)",
                    meaning: "by means of, because, in view of, compared with"
                },
                {
                    kanji: "思",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "おも",
                    kunyomiRomaji: "omo(u)",
                    meaning: "think"
                },
                {
                    kanji: "家",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "いえ",
                    kunyomiRomaji: "ie, ya, uchi",
                    meaning: "house, home, family, professional, expert"
                },
                {
                    kanji: "世",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, se",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo",
                    meaning: "generation, world, society, public"
                },
                {
                    kanji: "多",
                    onyomi: "タ",
                    onyomiRomaji: "ta",
                    kunyomi: "おお",
                    kunyomiRomaji: "oo(i)",
                    meaning: "many, frequent, much"
                },
                {
                    kanji: "正",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "ただ",
                    kunyomiRomaji: "tada(shii), masa(ni)",
                    meaning: "correct, justice, righteous"
                },
                {
                    kanji: "安",
                    onyomi: "アン",
                    onyomiRomaji: "an",
                    kunyomi: "やす",
                    kunyomiRomaji: "yasu(i)",
                    meaning: "safe, peaceful, cheap"
                },
                {
                    kanji: "院",
                    onyomi: "イン",
                    onyomiRomaji: "in",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "institution, temple, mansion, school"
                },
                {
                    kanji: "心",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "こころ",
                    kunyomiRomaji: "kokoro",
                    meaning: "heart, mind, spirit"
                },
                {
                    kanji: "界",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "world, boundary"
                },
                {
                    kanji: "教",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou",
                    kunyomi: "おし",
                    kunyomiRomaji: "oshi(eru), oso(waru)",
                    meaning: "teach, faith, doctrine"
                },
                {
                    kanji: "文",
                    onyomi: "ブン",
                    onyomiRomaji: "bun, mon",
                    kunyomi: "ふみ",
                    kunyomiRomaji: "fumi",
                    meaning: "sentence, literature, style, art"
                },
                {
                    kanji: "元",
                    onyomi: "ゲン",
                    onyomiRomaji: "gen, gan",
                    kunyomi: "もと",
                    kunyomiRomaji: "moto",
                    meaning: "beginning, former time, origin"
                },
                {
                    kanji: "重",
                    onyomi: "ジュウ",
                    onyomiRomaji: "juu, chou",
                    kunyomi: "おも",
                    kunyomiRomaji: "omo(i), kasa(neru)",
                    meaning: "heavy, important, esteem, respect"
                },
                {
                    kanji: "近",
                    onyomi: "キン",
                    onyomiRomaji: "kin",
                    kunyomi: "ちか",
                    kunyomiRomaji: "chika(i)",
                    meaning: "near, early, akin, tantamount"
                },
                {
                    kanji: "考",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "かんが",
                    kunyomiRomaji: "kanga(eru)",
                    meaning: "consider, think over"
                },
                {
                    kanji: "画",
                    onyomi: "ガ",
                    onyomiRomaji: "ga, kaku",
                    kunyomi: "かく",
                    kunyomiRomaji: "kaku(suru)",
                    meaning: "brush-stroke, picture"
                },
                {
                    kanji: "海",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "うみ",
                    kunyomiRomaji: "umi",
                    meaning: "sea, ocean"
                },
                {
                    kanji: "売",
                    onyomi: "バイ",
                    onyomiRomaji: "bai",
                    kunyomi: "う",
                    kunyomiRomaji: "u(ru)",
                    meaning: "sell"
                },
                {
                    kanji: "知",
                    onyomi: "チ",
                    onyomiRomaji: "chi",
                    kunyomi: "し",
                    kunyomiRomaji: "shi(ru)",
                    meaning: "know, wisdom"
                },

                {
                    kanji: "道",
                    onyomi: "ドウ",
                    onyomiRomaji: "dou",
                    kunyomi: "みち",
                    kunyomiRomaji: "michi",
                    meaning: "road-way, street, district, journey, course"
                },
                {
                    kanji: "集",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "あつ",
                    kunyomiRomaji: "atsu(meru)",
                    meaning: "gather, meet"
                },
                {
                    kanji: "別",
                    onyomi: "ベツ",
                    onyomiRomaji: "betsu",
                    kunyomi: "わか",
                    kunyomiRomaji: "waka(reru), wa(keru)",
                    meaning: "separate, branch off, diverge"
                },
                {
                    kanji: "物",
                    onyomi: "ブツ",
                    onyomiRomaji: "butsu, motsu",
                    kunyomi: "もの",
                    kunyomiRomaji: "mono",
                    meaning: "thing, object, matter"
                },
                {
                    kanji: "使",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "つか",
                    kunyomiRomaji: "tsuka(u)",
                    meaning: "use, order, messenger, ambassador"
                },
                {
                    kanji: "品",
                    onyomi: "ヒン",
                    onyomiRomaji: "hin",
                    kunyomi: "しな",
                    kunyomiRomaji: "shina",
                    meaning: "goods, refinement, dignity, article"
                },
                {
                    kanji: "計",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei",
                    kunyomi: "はか",
                    kunyomiRomaji: "haka(ru)",
                    meaning: "plot, plan, scheme, measure"
                },
                {
                    kanji: "死",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "し",
                    kunyomiRomaji: "shi(nu)",
                    meaning: "death, die"
                },
                {
                    kanji: "特",
                    onyomi: "トク",
                    onyomiRomaji: "toku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "special"
                },
                {
                    kanji: "私",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "わたくし",
                    kunyomiRomaji: "watakushi, watashi",
                    meaning: "private, I, me"
                },
                {
                    kanji: "始",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "はじ",
                    kunyomiRomaji: "haji(meru)",
                    meaning: "commence, begin"
                },
                {
                    kanji: "朝",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "あさ",
                    kunyomiRomaji: "asa",
                    meaning: "morning"
                },
                {
                    kanji: "運",
                    onyomi: "ウン",
                    onyomiRomaji: "un",
                    kunyomi: "はこ",
                    kunyomiRomaji: "hako(bu)",
                    meaning: "carry, luck, destiny, fate, transport"
                },
                {
                    kanji: "終",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "お",
                    kunyomiRomaji: "o(waru)",
                    meaning: "end, finish"
                },
                {
                    kanji: "台",
                    onyomi: "ダイ",
                    onyomiRomaji: "dai, tai",
                    kunyomi: "うてな",
                    kunyomiRomaji: "utena",
                    meaning: "pedestal, a stand, counter for machines and vehicles"
                },
                {
                    kanji: "広",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "ひろ",
                    kunyomiRomaji: "hiro(i)",
                    meaning: "wide, broad, spacious"
                },
                {
                    kanji: "住",
                    onyomi: "ジュウ",
                    onyomiRomaji: "juu, chuu",
                    kunyomi: "す",
                    kunyomiRomaji: "su(mu)",
                    meaning: "dwell, reside, live, inhabit"
                },
                {
                    kanji: "無",
                    onyomi: "ム",
                    onyomiRomaji: "mu, bu",
                    kunyomi: "な",
                    kunyomiRomaji: "na(i)",
                    meaning: "nothingness, none, ain't, nothing, nil, not"
                },
                {
                    kanji: "真",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma, makoto",
                    meaning: "true, reality, Buddhist sect"
                },
                {
                    kanji: "有",
                    onyomi: "ユウ",
                    onyomiRomaji: "yuu, u",
                    kunyomi: "あ",
                    kunyomiRomaji: "a(ru)",
                    meaning: "possess, have, exist, happen"
                },
                {
                    kanji: "口",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "くち",
                    kunyomiRomaji: "kuchi",
                    meaning: "mouth"
                },
                {
                    kanji: "少",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "すく",
                    kunyomiRomaji: "suku(nai), suko(shi)",
                    meaning: "few, little"
                },
                {
                    kanji: "町",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "まち",
                    kunyomiRomaji: "machi",
                    meaning: "town, village, block, street"
                },
                {
                    kanji: "料",
                    onyomi: "リョウ",
                    onyomiRomaji: "ryou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "fee, materials"
                },
                {
                    kanji: "工",
                    onyomi: "コウ",
                    onyomiRomaji: "kou, ku, gu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "craft, construction"
                },
                {
                    kanji: "建",
                    onyomi: "ケン",
                    onyomiRomaji: "ken, kon",
                    kunyomi: "た",
                    kunyomiRomaji: "ta(teru)",
                    meaning: "build"
                },
                {
                    kanji: "空",
                    onyomi: "クウ",
                    onyomiRomaji: "kuu",
                    kunyomi: "そら",
                    kunyomiRomaji: "sora, kara, a(ku), su(ku), muna(shii)",
                    meaning: "empty, sky, void, vacant, vacuum"
                },
                {
                    kanji: "急",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "いそ",
                    kunyomiRomaji: "iso(gu)",
                    meaning: "hurry, emergency, sudden, steep"
                },
                {
                    kanji: "止",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "と",
                    kunyomiRomaji: "to(maru), todo(maru), ya(meru), yo(su)",
                    meaning: "stop, halt"
                },
                {
                    kanji: "送",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "おく",
                    kunyomiRomaji: "oku(ru)",
                    meaning: "escort, send"
                },

                {
                    kanji: "切",
                    onyomi: "セツ",
                    onyomiRomaji: "setsu, sai",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(ru)",
                    meaning: "cut, cutoff, be sharp"
                },
                {
                    kanji: "転",
                    onyomi: "テン",
                    onyomiRomaji: "ten",
                    kunyomi: "ころ",
                    kunyomiRomaji: "koro(garu)",
                    meaning: "revolve, turn around, change"
                },
                {
                    kanji: "研",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "と",
                    kunyomiRomaji: "to(gu)",
                    meaning: "polish, study of, sharpen"
                },
                {
                    kanji: "足",
                    onyomi: "ソク",
                    onyomiRomaji: "soku",
                    kunyomi: "あし",
                    kunyomiRomaji: "ashi, ta(riru)",
                    meaning: "leg, foot, be sufficient"
                },
                {
                    kanji: "究",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "research, study"
                },
                {
                    kanji: "楽",
                    onyomi: "ガク",
                    onyomiRomaji: "gaku, raku",
                    kunyomi: "たの",
                    kunyomiRomaji: "tano(shii)",
                    meaning: "music, comfort, ease"
                },
                {
                    kanji: "起",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "お",
                    kunyomiRomaji: "o(kiru), oko(su)",
                    meaning: "wake up, get up; rouse"
                },
                {
                    kanji: "着",
                    onyomi: "チャク",
                    onyomiRomaji: "chaku",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(ru), tsu(ku)",
                    meaning: "arrive, wear, counter for suits of clothing"
                },
                {
                    kanji: "店",
                    onyomi: "テン",
                    onyomiRomaji: "ten",
                    kunyomi: "みせ",
                    kunyomiRomaji: "mise",
                    meaning: "store, shop"
                },
                {
                    kanji: "病",
                    onyomi: "ビョウ",
                    onyomiRomaji: "byou",
                    kunyomi: "や",
                    kunyomiRomaji: "ya(mu)",
                    meaning: "ill, sick"
                },
                {
                    kanji: "質",
                    onyomi: "シツ",
                    onyomiRomaji: "shitsu, shichi",
                    kunyomi: "たち",
                    kunyomiRomaji: "tachi, tada(su)",
                    meaning: "substance, quality, matter, temperament"
                },
                {
                    kanji: "待",
                    onyomi: "タイ",
                    onyomiRomaji: "tai",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma(tsu)",
                    meaning: "wait, depend on"
                },
                {
                    kanji: "試",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "こころ",
                    kunyomiRomaji: "kokoro(miru), tame(su)",
                    meaning: "test, try, attempt, experiment"
                },
                {
                    kanji: "族",
                    onyomi: "ゾク",
                    onyomiRomaji: "zoku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "tribe, family"
                },
                {
                    kanji: "銀",
                    onyomi: "ギン",
                    onyomiRomaji: "gin",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "silver"
                },
                {
                    kanji: "早",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou, sa",
                    kunyomi: "はや",
                    kunyomiRomaji: "haya(i)",
                    meaning: "early, fast"
                },
                {
                    kanji: "映",
                    onyomi: "エイ",
                    onyomiRomaji: "ei",
                    kunyomi: "うつ",
                    kunyomiRomaji: "utsu(ru), ha(eru)",
                    meaning: "reflect, reflection, projection"
                },
                {
                    kanji: "親",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "おや",
                    kunyomiRomaji: "oya, shita(shii)",
                    meaning: "parent, intimacy, relative, familiarity"
                },
                {
                    kanji: "験",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "verification, effect, testing"
                },
                {
                    kanji: "英",
                    onyomi: "エイ",
                    onyomiRomaji: "ei",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "England, English, hero, outstanding"
                },
                {
                    kanji: "医",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "doctor, medicine"
                },
                {
                    kanji: "仕",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "attend, doing, official, serve"
                },
                {
                    kanji: "去",
                    onyomi: "キョ",
                    onyomiRomaji: "kyo, ko",
                    kunyomi: "さ",
                    kunyomiRomaji: "sa(ru)",
                    meaning: "gone, past, quit, leave, elapse, eliminate"
                },
                {
                    kanji: "味",
                    onyomi: "ミ",
                    onyomiRomaji: "mi",
                    kunyomi: "あじ",
                    kunyomiRomaji: "aji",
                    meaning: "flavor, taste"
                },
                {
                    kanji: "写",
                    onyomi: "シャ",
                    onyomiRomaji: "sha",
                    kunyomi: "うつ",
                    kunyomiRomaji: "utsuru",
                    meaning: "copy, be photographed, describe"
                },
                {
                    kanji: "字",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "character, letter, word"
                },
                {
                    kanji: "答",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "こた",
                    kunyomiRomaji: "kota(eru)",
                    meaning: "solution, answer"
                },
                {
                    kanji: "夜",
                    onyomi: "ヤ",
                    onyomiRomaji: "ya",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo, yoru",
                    meaning: "night, evening"
                },
                {
                    kanji: "音",
                    onyomi: "オン",
                    onyomiRomaji: "on",
                    kunyomi: "おと",
                    kunyomiRomaji: "oto, ne",
                    meaning: "sound, noise"
                },
                {
                    kanji: "注",
                    onyomi: "チュウ",
                    onyomiRomaji: "chuu",
                    kunyomi: "そそ",
                    kunyomiRomaji: "soso(gu), sa(su), tsu(gu)",
                    meaning: "pour, irrigate, shed (tears), flow into, concentrate on"
                },
                {
                    kanji: "帰",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "かえ",
                    kunyomiRomaji: "kae(ru), kae(su)",
                    meaning: "homecoming, arrive at, lead to, result in"
                },
                {
                    kanji: "古",
                    onyomi: "コ",
                    onyomiRomaji: "ko",
                    kunyomi: "ふる",
                    kunyomiRomaji: "furu(i)",
                    meaning: "old"
                },
                {
                    kanji: "歌",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "うた",
                    kunyomiRomaji: "uta, uta(u)",
                    meaning: "song, sing"
                },
                {
                    kanji: "買",
                    onyomi: "バイ",
                    onyomiRomaji: "bai",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(u)",
                    meaning: "buy"
                },
                {
                    kanji: "悪",
                    onyomi: "アク",
                    onyomiRomaji: "aku",
                    kunyomi: "わる",
                    kunyomiRomaji: "waru(i)",
                    meaning: "bad, evil, wrong"
                },
                {
                    kanji: "図",
                    onyomi: "ズ",
                    onyomiRomaji: "zu, to",
                    kunyomi: "はか",
                    kunyomiRomaji: "haka(ru)",
                    meaning: "map, drawing, plan, extraordinary"
                },
                {
                    kanji: "週",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "week"
                },
                {
                    kanji: "室",
                    onyomi: "シツ",
                    onyomiRomaji: "shitsu",
                    kunyomi: "むろ",
                    kunyomiRomaji: "muro",
                    meaning: "room, apartment, chamber, greenhouse, cellar"
                },
                {
                    kanji: "歩",
                    onyomi: "ホ",
                    onyomiRomaji: "ho, bu",
                    kunyomi: "ある",
                    kunyomiRomaji: "aru(ku), ayu(mu)",
                    meaning: "walk, counter for steps"
                },
                {
                    kanji: "風",
                    onyomi: "フウ",
                    onyomiRomaji: "fuu, fu",
                    kunyomi: "かぜ",
                    kunyomiRomaji: "kaze, kaza-",
                    meaning: "wind, air, style, manner"
                },
                {
                    kanji: "紙",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "かみ",
                    kunyomiRomaji: "kami",
                    meaning: "paper"
                },
                {
                    kanji: "黒",
                    onyomi: "コク",
                    onyomiRomaji: "koku",
                    kunyomi: "くろ",
                    kunyomiRomaji: "kuro",
                    meaning: "black"
                },
                {
                    kanji: "花",
                    onyomi: "カ",
                    onyomiRomaji: "ka, ke",
                    kunyomi: "はな",
                    kunyomiRomaji: "hana",
                    meaning: "flower"
                },
                {
                    kanji: "春",
                    onyomi: "シュン",
                    onyomiRomaji: "shun",
                    kunyomi: "はる",
                    kunyomiRomaji: "haru",
                    meaning: "spring"
                },
                {
                    kanji: "赤",
                    onyomi: "セキ",
                    onyomiRomaji: "seki, shaku",
                    kunyomi: "あか",
                    kunyomiRomaji: "aka(i)",
                    meaning: "red"
                },
                {
                    kanji: "青",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "あお",
                    kunyomiRomaji: "ao(i)",
                    meaning: "blue"
                },
                {
                    kanji: "館",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "やかた",
                    kunyomiRomaji: "yakata",
                    meaning: "building, mansion, large building, palace"
                },
                {
                    kanji: "屋",
                    onyomi: "オク",
                    onyomiRomaji: "oku",
                    kunyomi: "や",
                    kunyomiRomaji: "ya",
                    meaning: "roof, house, shop, dealer, seller"
                },
                {
                    kanji: "色",
                    onyomi: "ショク",
                    onyomiRomaji: "shoku, shiki",
                    kunyomi: "いろ",
                    kunyomiRomaji: "iro",
                    meaning: "color"
                },
                {
                    kanji: "走",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "はし",
                    kunyomiRomaji: "hashi(ru)",
                    meaning: "run"
                },
                {
                    kanji: "秋",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "あき",
                    kunyomiRomaji: "aki",
                    meaning: "autumn, fall"
                },
                {
                    kanji: "夏",
                    onyomi: "カ",
                    onyomiRomaji: "ka, ge",
                    kunyomi: "なつ",
                    kunyomiRomaji: "natsu",
                    meaning: "summer"
                },
                {
                    kanji: "習",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "なら",
                    kunyomiRomaji: "nara(u)",
                    meaning: "learn"
                },
                {
                    kanji: "駅",
                    onyomi: "エキ",
                    onyomiRomaji: "eki",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "station"
                },
                {
                    kanji: "洋",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "ocean, sea, foreign, Western style"
                },
                {
                    kanji: "旅",
                    onyomi: "リョ",
                    onyomiRomaji: "ryo",
                    kunyomi: "たび",
                    kunyomiRomaji: "tabi",
                    meaning: "trip, travel"
                },
                {
                    kanji: "服",
                    onyomi: "フク",
                    onyomiRomaji: "fuku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "clothing, admit, obey"
                },
                {
                    kanji: "夕",
                    onyomi: "",
                    onyomiRomaji: "(none)",
                    kunyomi: "ゆう",
                    kunyomiRomaji: "yuu",
                    meaning: "evening"
                },
                {
                    kanji: "借",
                    onyomi: "シャク",
                    onyomiRomaji: "shaku",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(riru)",
                    meaning: "borrow, rent"
                },
                {
                    kanji: "曜",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "weekday"
                },
                {
                    kanji: "飲",
                    onyomi: "イン",
                    onyomiRomaji: "in",
                    kunyomi: "の",
                    kunyomiRomaji: "no(mu)",
                    meaning: "drink"
                },
                {
                    kanji: "肉",
                    onyomi: "ニク",
                    onyomiRomaji: "niku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "meat"
                },
                {
                    kanji: "貸",
                    onyomi: "タイ",
                    onyomiRomaji: "tai",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(su), kashi",
                    meaning: "lend"
                },
                {
                    kanji: "堂",
                    onyomi: "ドウ",
                    onyomiRomaji: "dou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "public chamber, hall"
                },
                {
                    kanji: "鳥",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "とり",
                    kunyomiRomaji: "tori",
                    meaning: "bird, chicken"
                },
                {
                    kanji: "飯",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "めし",
                    kunyomiRomaji: "meshi",
                    meaning: "meal, rice"
                },
                {
                    kanji: "勉",
                    onyomi: "ベン",
                    onyomiRomaji: "ben",
                    kunyomi: "つと",
                    kunyomiRomaji: "tsuto(meru)",
                    meaning: "exertion, endeavor, effort"
                },
                {
                    kanji: "冬",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "ふゆ",
                    kunyomiRomaji: "fuyu",
                    meaning: "winter"
                },
                {
                    kanji: "昼",
                    onyomi: "チュウ",
                    onyomiRomaji: "chuu",
                    kunyomi: "ひる",
                    kunyomiRomaji: "hiru",
                    meaning: "daytime, noon"
                },
                {
                    kanji: "茶",
                    onyomi: "チャ",
                    onyomiRomaji: "cha, sa",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "tea"
                },
                {
                    kanji: "弟",
                    onyomi: "テイ",
                    onyomiRomaji: "tei, dai, de",
                    kunyomi: "おとうと",
                    kunyomiRomaji: "otouto",
                    meaning: "younger brother"
                },
                {
                    kanji: "牛",
                    onyomi: "ギュウ",
                    onyomiRomaji: "gyuu",
                    kunyomi: "うし",
                    kunyomiRomaji: "ushi",
                    meaning: "cow"
                },
                {
                    kanji: "魚",
                    onyomi: "ギョ",
                    onyomiRomaji: "gyo",
                    kunyomi: "うお",
                    kunyomiRomaji: "uo, sakana",
                    meaning: "fish"
                },
                {
                    kanji: "兄",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou, kei",
                    kunyomi: "あに",
                    kunyomiRomaji: "ani",
                    meaning: "elder brother"
                },
                {
                    kanji: "犬",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "いぬ",
                    kunyomiRomaji: "inu",
                    meaning: "dog"
                },
                {
                    kanji: "妹",
                    onyomi: "マイ",
                    onyomiRomaji: "mai",
                    kunyomi: "いもうと",
                    kunyomiRomaji: "imouto",
                    meaning: "younger sister"
                },
                {
                    kanji: "姉",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "あね",
                    kunyomiRomaji: "ane",
                    meaning: "elder sister"
                },
                {
                    kanji: "漢",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "China"
                }
            ],
            N4VocabDictionary: [
                {
                    word: "あ",
                    vocabJp: "",
                    vocab: "a",
                    type: "Expression",
                    meaning: "Ah; oh"
                },
                {
                    word: "ああ",
                    vocabJp: "",
                    vocab: "aa",
                    type: "Adverb",
                    meaning: "ah; yes"
                },
                {
                    word: "アフリカ",
                    vocabJp: "",
                    vocab: "afurika",
                    type: "Noun, Katakana",
                    meaning: "Africa"
                },
                {
                    word: "上がる",
                    vocabJp: "あがる",
                    vocab: "agaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to rise"
                },
                {
                    word: "挨拶",
                    vocabJp: "あいさつ",
                    vocab: "aisatsu",
                    type: "Noun, Suru verb",
                    meaning: "to greet"
                },
                {
                    word: "味",
                    vocabJp: "あじ",
                    vocab: "aji",
                    type: "Noun",
                    meaning: "flavor; taste​; uniqueness; attractiveness; experience"
                },
                {
                    word: "アジア",
                    vocabJp: "",
                    vocab: "ajia",
                    type: "Noun, Katakana",
                    meaning: "Asia"
                },
                {
                    word: "赤ちゃん",
                    vocabJp: "あかちゃん",
                    vocab: "akachan",
                    type: "Noun",
                    meaning: "baby; infant"
                },
                {
                    word: "赤ん坊",
                    vocabJp: "あかんぼう",
                    vocab: "akanbou",
                    type: "Noun",
                    meaning: "baby; infant"
                },
                {
                    word: "アクセサリー",
                    vocabJp: "",
                    vocab: "akusesarii",
                    type: "Noun, Katakana",
                    meaning: "accessory"
                },
                {
                    word: "アメリカ",
                    vocabJp: "",
                    vocab: "amerika",
                    type: "Noun, Katakana",
                    meaning: "America"
                },
                {
                    word: "アナウンサー",
                    vocabJp: "",
                    vocab: "anaunsaa",
                    type: "Noun, Katakana",
                    meaning: "announcer"
                },
                {
                    word: "あんな",
                    vocabJp: "",
                    vocab: "anna",
                    type: "Pre-noun adjectival",
                    meaning: "such"
                },
                {
                    word: "案内",
                    vocabJp: "あんない",
                    vocab: "annai",
                    type: "Noun, Suru verb",
                    meaning: "to guide"
                },
                {
                    word: "安心",
                    vocabJp: "あんしん",
                    vocab: "anshin",
                    type: "Noun, Adjective, な-adjective, Suru verb",
                    meaning: "peace of mind"
                },
                {
                    word: "安全",
                    vocabJp: "あんぜん",
                    vocab: "anzen",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "safety; security​"
                },
                {
                    word: "アルバイト",
                    vocabJp: "",
                    vocab: "arubaito",
                    type: "Noun, Suru verb, Katakana",
                    meaning: "part-time job"
                },
                {
                    word: "アルコール",
                    vocabJp: "",
                    vocab: "arukooru",
                    type: "Noun, Katakana",
                    meaning: "alcohol"
                },
                {
                    word: "浅い",
                    vocabJp: "あさい",
                    vocab: "asai",
                    type: "Adjective, い-adjective",
                    meaning: "shallow"
                },
                {
                    word: "遊び",
                    vocabJp: "あそび",
                    vocab: "asobi",
                    type: "Noun",
                    meaning: "playing"
                },
                {
                    word: "集まる",
                    vocabJp: "あつまる",
                    vocab: "atsumaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to gather; to collect; to assemble"
                },
                {
                    word: "集める",
                    vocabJp: "あつめる",
                    vocab: "atsumeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to collect; to assemble; to gather"
                },
                {
                    word: "謝る",
                    vocabJp: "あやまる",
                    vocab: "ayamaru",
                    type: "Verb, Godan verb",
                    meaning: "to apologize"
                },
                {
                    word: "倍",
                    vocabJp: "ばい",
                    vocab: "bai",
                    type: "Noun",
                    meaning: "double"
                },
                {
                    word: "番組",
                    vocabJp: "ばんぐみ",
                    vocab: "bangumi",
                    type: "Noun",
                    meaning: "program (e.g. TV)"
                },
                {
                    word: "場所",
                    vocabJp: "ばしょ",
                    vocab: "basho",
                    type: "Noun",
                    meaning: "place"
                },
                {
                    word: "ベル",
                    vocabJp: "",
                    vocab: "beru",
                    type: "Noun, Katakana",
                    meaning: "bell"
                },
                {
                    word: "美術館",
                    vocabJp: "びじゅつかん",
                    vocab: "bijutsukan",
                    type: "Noun",
                    meaning: "art gallery; art museum"
                },
                {
                    word: "びっくり",
                    vocabJp: "",
                    vocab: "bikkuri",
                    type: "Adverb, Suru verb",
                    meaning: "to be surprised"
                },
                
                {
                    word: "ビル",
                    vocabJp: "",
                    vocab: "biru",
                    type: "Noun, Katakana",
                    meaning: "building"
                },
                {
                    word: "僕",
                    vocabJp: "ぼく",
                    vocab: "boku",
                    type: "Pronoun",
                    meaning: "I (used by males)"
                },
                {
                    word: "貿易",
                    vocabJp: "ぼうえき",
                    vocab: "boueki",
                    type: "Noun, Suru verb",
                    meaning: "trade"
                },
                {
                    word: "部長",
                    vocabJp: "ぶちょう",
                    vocab: "buchou",
                    type: "Noun",
                    meaning: "manager; head (chief, director) of a section or department"
                },
                {
                    word: "ぶどう",
                    vocabJp: "",
                    vocab: "budou",
                    type: "Noun",
                    meaning: "grapes"
                },
                {
                    word: "文学",
                    vocabJp: "ぶんがく",
                    vocab: "bungaku",
                    type: "Noun",
                    meaning: "literature"
                },
                {
                    word: "文化",
                    vocabJp: "ぶんか",
                    vocab: "bunka",
                    type: "Noun",
                    meaning: "culture"
                },
                {
                    word: "文法",
                    vocabJp: "ぶんぽう",
                    vocab: "bunpou",
                    type: "Noun",
                    meaning: "grammar"
                },
                {
                    word: "ちゃん",
                    vocabJp: "",
                    vocab: "chan",
                    type: "Suffix",
                    meaning: "suffix for familiar female person"
                },
                {
                    word: "チェック",
                    vocabJp: "",
                    vocab: "chekku",
                    type: "Noun, Suru verb, Katakana",
                    meaning: "to check"
                },
                {
                    word: "血",
                    vocabJp: "ち",
                    vocab: "chi",
                    type: "Noun",
                    meaning: "blood"
                },
                {
                    word: "力",
                    vocabJp: "ちから",
                    vocab: "chikara",
                    type: "Noun",
                    meaning: "energy; force; strength; might; power"
                },
                {
                    word: "地理",
                    vocabJp: "ちり",
                    vocab: "chiri",
                    type: "Noun",
                    meaning: "geography"
                },
                {
                    word: "中学校",
                    vocabJp: "ちゅうがっこう",
                    vocab: "chuugakkou",
                    type: "Noun",
                    meaning: "junior high school; middle school"
                },
                {
                    word: "注意",
                    vocabJp: "ちゅうい",
                    vocab: "chuui",
                    type: "Noun, Suru verb",
                    meaning: "caution"
                },
                {
                    word: "注射",
                    vocabJp: "ちゅうしゃ",
                    vocab: "chuusha",
                    type: "Noun, Suru verb",
                    meaning: "injection"
                },
                {
                    word: "駐車場",
                    vocabJp: "ちゅうしゃじょう",
                    vocab: "chuushajou",
                    type: "Noun",
                    meaning: "parking lot"
                },
                {
                    word: "大分",
                    vocabJp: "だいぶ",
                    vocab: "daibu",
                    type: "Adverb",
                    meaning: "considerably; greatly; a lot​"
                },
                {
                    word: "大学生",
                    vocabJp: "だいがくせい",
                    vocab: "daigakusei",
                    type: "Noun",
                    meaning: "university student; college student"
                },
                {
                    word: "大事",
                    vocabJp: "だいじ",
                    vocab: "daiji",
                    type: "Adjective, な-adjective",
                    meaning: "important; serious; crucial"
                },
                {
                    word: "大体",
                    vocabJp: "だいたい",
                    vocab: "daitai",
                    type: "Noun",
                    meaning: "roughly"
                },
                {
                    word: "暖房",
                    vocabJp: "だんぼう",
                    vocab: "danbou",
                    type: "Noun, Suru verb",
                    meaning: "heating"
                },
                {
                    word: "男性",
                    vocabJp: "だんせい",
                    vocab: "dansei",
                    type: "Noun",
                    meaning: "man; male"
                },
                {
                    word: "できるだけ",
                    vocabJp: "",
                    vocab: "dekiru dake",
                    type: "Adverb, Expression",
                    meaning: "as much as possible"
                },
                {
                    word: "電報",
                    vocabJp: "でんぽう",
                    vocab: "denpou",
                    type: "Noun",
                    meaning: "telegram"
                },
                {
                    word: "電灯",
                    vocabJp: "でんとう",
                    vocab: "dentou",
                    type: "Noun",
                    meaning: "electric light"
                },
                {
                    word: "どんどん",
                    vocabJp: "",
                    vocab: "dondon",
                    type: "Adverb",
                    meaning: "rapidly; more and more"
                },
                {
                    word: "泥棒",
                    vocabJp: "どろぼう",
                    vocab: "dorobou",
                    type: "Noun",
                    meaning: "thief"
                },
                {
                    word: "動物園",
                    vocabJp: "どうぶつえん",
                    vocab: "doubutsuen",
                    type: "Noun",
                    meaning: "zoo; zoological gardens"
                },
                {
                    word: "道具",
                    vocabJp: "どうぐ",
                    vocab: "dougu",
                    type: "Noun",
                    meaning: "tool"
                },
                
                {
                    word: "枝",
                    vocabJp: "えだ",
                    vocab: "eda",
                    type: "Noun",
                    meaning: "branch"
                },
                {
                    word: "遠慮",
                    vocabJp: "えんりょ",
                    vocab: "enryo",
                    type: "Noun, Suru verb",
                    meaning: "reserve; refraining"
                },
                {
                    word: "選ぶ",
                    vocabJp: "えらぶ",
                    vocab: "erabu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to choose"
                },
                {
                    word: "エスカレーター",
                    vocabJp: "",
                    vocab: "esukareetaa",
                    type: "Noun, Katakana",
                    meaning: "escalator"
                },
                {
                    word: "ファックス",
                    vocabJp: "",
                    vocab: "fakkusu",
                    type: "Noun, Suru verb, Katakana",
                    meaning: "fax"
                },
                {
                    word: "不便",
                    vocabJp: "ふべん",
                    vocab: "fuben",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "inconvenience"
                },
                {
                    word: "増える",
                    vocabJp: "ふえる",
                    vocab: "fueru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to increase"
                },
                {
                    word: "深い",
                    vocabJp: "ふかい",
                    vocab: "fukai",
                    type: "Adjective, い-adjective",
                    meaning: "deep"
                },
                {
                    word: "復習",
                    vocabJp: "ふくしゅう",
                    vocab: "fukushuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "review (of learned material); revision"
                },
                {
                    word: "複雑",
                    vocabJp: "ふくざつ",
                    vocab: "fukuzatsu",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "complexity; complication"
                },
                {
                    word: "踏む",
                    vocabJp: "ふむ",
                    vocab: "fumu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to step on"
                },
                {
                    word: "船",
                    vocabJp: "ふね",
                    vocab: "fune",
                    type: "Noun",
                    meaning: "ship"
                },
                {
                    word: "降り出す",
                    vocabJp: "ふりだす",
                    vocab: "furidasu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to start to rain"
                },
                {
                    word: "布団",
                    vocabJp: "ふとん",
                    vocab: "futon",
                    type: "Noun",
                    meaning: "Japanese bedding, futon"
                },
                {
                    word: "太る",
                    vocabJp: "ふとる",
                    vocab: "futoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to become fat"
                },
                {
                    word: "普通",
                    vocabJp: "ふつう",
                    vocab: "futsuu",
                    type: "Noun, Adverb",
                    meaning: "usually"
                },
                {
                    word: "ガラス",
                    vocabJp: "",
                    vocab: "garasu",
                    type: "Noun, Katakana",
                    meaning: "a glass"
                },
                {
                    word: "ガソリン",
                    vocabJp: "",
                    vocab: "gasorin",
                    type: "Noun, Katakana",
                    meaning: "gasoline; petrol"
                },
                {
                    word: "ガソリンスタンド",
                    vocabJp: "",
                    vocab: "gasorin sutando",
                    type: "Noun, Katakana",
                    meaning: "petrol station"
                },
                {
                    word: "ガス",
                    vocabJp: "",
                    vocab: "gasu",
                    type: "Noun, Katakana",
                    meaning: "petrol"
                },
                {
                    word: "原因",
                    vocabJp: "げんいん",
                    vocab: "genin",
                    type: "Noun, Suru verb",
                    meaning: "cause"
                },
                {
                    word: "下宿",
                    vocabJp: "げしゅく",
                    vocab: "geshuku",
                    type: "Noun, Suru verb",
                    meaning: "lodging"
                },
                {
                    word: "技術",
                    vocabJp: "ぎじゅつ",
                    vocab: "gijutsu",
                    type: "Noun",
                    meaning: "art,technology,skill"
                },
                {
                    word: "ごちそう",
                    vocabJp: "",
                    vocab: "gochisou",
                    type: "Noun, Suru verb",
                    meaning: "a feast"
                },
                {
                    word: "ごみ",
                    vocabJp: "",
                    vocab: "gomi",
                    type: "Noun",
                    meaning: "rubbish"
                },
                {
                    word: "ご覧になる",
                    vocabJp: "ごらんになる",
                    vocab: "goran ni naru",
                    type: "Verb, Godan verb, Expression",
                    meaning: "(respectful) to see"
                },
                {
                    word: "ご主人",
                    vocabJp: "ごしゅじん",
                    vocab: "goshujin",
                    type: "Noun",
                    meaning: "your husband; her husband"
                },
                {
                    word: "ご存じ",
                    vocabJp: "ごぞんじ",
                    vocab: "gozonji",
                    type: "Noun",
                    meaning: "knowing"
                },
                {
                    word: "具合",
                    vocabJp: "ぐあい",
                    vocab: "guai",
                    type: "Noun",
                    meaning: "condition; health"
                },
                {
                    word: "葉",
                    vocabJp: "は",
                    vocab: "ha",
                    type: "Noun",
                    meaning: "leaves; leaf"
                },
                
                {
                    word: "拝見",
                    vocabJp: "はいけん",
                    vocab: "haiken",
                    type: "Noun, Suru verb",
                    meaning: "seeing; looking at​"
                },
                {
                    word: "歯医者",
                    vocabJp: "はいしゃ",
                    vocab: "haisha",
                    type: "Noun",
                    meaning: "dentist"
                },
                {
                    word: "はっきり",
                    vocabJp: "",
                    vocab: "hakkiri",
                    type: "Adverb",
                    meaning: "clearly"
                },
                {
                    word: "運ぶ",
                    vocabJp: "はこぶ",
                    vocab: "hakobu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to carry"
                },
                {
                    word: "花見",
                    vocabJp: "はなみ",
                    vocab: "hanami",
                    type: "Noun, Verb, Suru verb",
                    meaning: "cherry blossom viewing; flower viewing"
                },
                {
                    word: "ハンドバッグ",
                    vocabJp: "",
                    vocab: "handobaggu",
                    type: "Noun, Katakana",
                    meaning: "handbag"
                },
                {
                    word: "反対",
                    vocabJp: "はんたい",
                    vocab: "hantai",
                    type: "Noun, Adjective, な-adjective, Suru verb",
                    meaning: "opposition"
                },
                {
                    word: "払う",
                    vocabJp: "はらう",
                    vocab: "harau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to pay"
                },
                {
                    word: "発音",
                    vocabJp: "はつおん",
                    vocab: "hatsuon",
                    type: "Noun, Suru verb",
                    meaning: "pronunciation"
                },
                {
                    word: "林",
                    vocabJp: "はやし",
                    vocab: "hayashi",
                    type: "Noun",
                    meaning: "woods; forest"
                },
                {
                    word: "恥ずかしい",
                    vocabJp: "はずかしい",
                    vocab: "hazukashii",
                    type: "Adjective, い-adjective",
                    meaning: "embarrassed"
                },
                {
                    word: "変",
                    vocabJp: "へん",
                    vocab: "hen",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "strange; peculiar; weird"
                },
                {
                    word: "返事",
                    vocabJp: "へんじ",
                    vocab: "henji",
                    type: "Noun, Suru verb",
                    meaning: "reply; answer; response"
                },
                {
                    word: "火",
                    vocabJp: "ひ",
                    vocab: "hi",
                    type: "Noun",
                    meaning: "fire"
                },
                {
                    word: "酷い",
                    vocabJp: "ひどい",
                    vocab: "hidoi",
                    type: "Adjective, い-adjective",
                    meaning: "terrible; awful​"
                },
                {
                    word: "冷える",
                    vocabJp: "ひえる",
                    vocab: "hieru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to grow cold"
                },
                {
                    word: "髭",
                    vocabJp: "ひげ",
                    vocab: "hige",
                    type: "Noun",
                    meaning: "beard"
                },
                {
                    word: "非常に",
                    vocabJp: "ひじょうに",
                    vocab: "hijou ni",
                    type: "Adverb",
                    meaning: "extremely"
                },
                {
                    word: "光",
                    vocabJp: "ひかり",
                    vocab: "hikari",
                    type: "Noun",
                    meaning: "light"
                },
                {
                    word: "光る",
                    vocabJp: "ひかる",
                    vocab: "hikaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to shine"
                },
                {
                    word: "引き出し",
                    vocabJp: "ひきだし",
                    vocab: "hikidashi",
                    type: "Noun",
                    meaning: "drawer"
                },
                {
                    word: "引き出す",
                    vocabJp: "ひきだす",
                    vocab: "hikidasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to withdraw"
                },
                {
                    word: "引っ越す",
                    vocabJp: "ひっこす",
                    vocab: "hikkosu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to move house"
                },
                {
                    word: "飛行場",
                    vocabJp: "ひこうじょう",
                    vocab: "hikoujou",
                    type: "Noun",
                    meaning: "airfield; airport"
                },
                {
                    word: "開く",
                    vocabJp: "ひらく",
                    vocab: "hiraku",
                    type: "Verb, Godan verb, Intransitive verb, Transitive verb",
                    meaning: "to open; to undo; to unseal; to unpack"
                },
                {
                    word: "拾う",
                    vocabJp: "ひろう",
                    vocab: "hirou",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to pick up"
                },
                {
                    word: "昼間",
                    vocabJp: "ひるま",
                    vocab: "hiruma",
                    type: "Noun",
                    meaning: "daytime; during the day"
                },
                {
                    word: "昼休み",
                    vocabJp: "ひるやすみ",
                    vocab: "hiruyasumi",
                    type: "Noun",
                    meaning: "lunch break; noon recess; noon rest period"
                },
                {
                    word: "久しぶり",
                    vocabJp: "ひさしぶり",
                    vocab: "hisashiburi",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "after a long time"
                },
                {
                    word: "褒める",
                    vocabJp: "ほめる",
                    vocab: "homeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to praise"
                },
                
                {
                    word: "翻訳",
                    vocabJp: "ほんやく",
                    vocab: "honyaku",
                    type: "Noun, Suru verb",
                    meaning: "translation"
                },
                {
                    word: "星",
                    vocabJp: "ほし",
                    vocab: "hoshi",
                    type: "Noun",
                    meaning: "star"
                },
                {
                    word: "ほとんど",
                    vocabJp: "",
                    vocab: "hotondo",
                    type: "Adverbial Noun",
                    meaning: "mostly"
                },
                {
                    word: "法律",
                    vocabJp: "ほうりつ",
                    vocab: "houritsu",
                    type: "Noun",
                    meaning: "law"
                },
                {
                    word: "放送",
                    vocabJp: "ほうそう",
                    vocab: "housou",
                    type: "Noun, Suru verb",
                    meaning: "to broadcast"
                },
                {
                    word: "一度",
                    vocabJp: "いちど",
                    vocab: "ichido",
                    type: "Noun",
                    meaning: "once; one time; on one occasion"
                },
                {
                    word: "以外",
                    vocabJp: "いがい",
                    vocab: "igai",
                    type: "Noun",
                    meaning: "with the exception of; excepting"
                },
                {
                    word: "医学",
                    vocabJp: "いがく",
                    vocab: "igaku",
                    type: "Noun",
                    meaning: "medical science; medicine"
                },
                {
                    word: "いじめる",
                    vocabJp: "",
                    vocab: "ijimeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to tease"
                },
                {
                    word: "以上",
                    vocabJp: "いじょう",
                    vocab: "ijou",
                    type: "Noun, Adverbial Noun",
                    meaning: "... and more; ... and upwards​"
                },
                {
                    word: "以下",
                    vocabJp: "いか",
                    vocab: "ika",
                    type: "Noun",
                    meaning: "not exceeding"
                },
                {
                    word: "意見",
                    vocabJp: "いけん",
                    vocab: "iken",
                    type: "Noun, Verb, Suru verb",
                    meaning: "opinion; view; comment"
                },
                {
                    word: "生き物",
                    vocabJp: "いきもの",
                    vocab: "ikimono",
                    type: "Noun",
                    meaning: "living thing"
                },
                {
                    word: "生きる",
                    vocabJp: "いきる",
                    vocab: "ikiru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to live"
                },
                {
                    word: "以内",
                    vocabJp: "いない",
                    vocab: "inai",
                    type: "Noun, Suffix",
                    meaning: "within"
                },
                {
                    word: "田舎",
                    vocabJp: "いなか",
                    vocab: "inaka",
                    type: "Noun",
                    meaning: "countryside"
                },
                {
                    word: "祈る",
                    vocabJp: "いのる",
                    vocab: "inoru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to pray"
                },
                {
                    word: "いっぱい",
                    vocabJp: "",
                    vocab: "ippai",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "full"
                },
                {
                    word: "色んな",
                    vocabJp: "いろんな",
                    vocab: "ironna",
                    type: "Pre-noun adjectival",
                    meaning: "various"
                },
                {
                    word: "石",
                    vocabJp: "いし",
                    vocab: "ishi",
                    type: "Noun",
                    meaning: "stone"
                },
                {
                    word: "急ぐ",
                    vocabJp: "いそぐ",
                    vocab: "isogu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to hurry; to rush; to hasten; to make something happen sooner"
                },
                {
                    word: "一生懸命",
                    vocabJp: "いっしょうけんめい",
                    vocab: "isshoukenmei",
                    type: "Noun, Adverbial Noun, Adjective, な-adjective",
                    meaning: "very hard; with utmost effort"
                },
                {
                    word: "頂く",
                    vocabJp: "いただく",
                    vocab: "itadaku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "(humble) to receive"
                },
                {
                    word: "致す",
                    vocabJp: "いたす",
                    vocab: "itasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "(humble) to do"
                },
                {
                    word: "糸",
                    vocabJp: "いと",
                    vocab: "ito",
                    type: "Noun",
                    meaning: "thread"
                },
                {
                    word: "ジャム",
                    vocabJp: "",
                    vocab: "jamu",
                    type: "Noun, Katakana",
                    meaning: "jam"
                },
                {
                    word: "字",
                    vocabJp: "じ",
                    vocab: "ji",
                    type: "Noun",
                    meaning: "character"
                },
                {
                    word: "時代",
                    vocabJp: "じだい",
                    vocab: "jidai",
                    type: "Noun",
                    meaning: "period"
                },
                {
                    word: "事故",
                    vocabJp: "じこ",
                    vocab: "jiko",
                    type: "Noun",
                    meaning: "accident"
                },
                {
                    word: "事務所",
                    vocabJp: "じむしょ",
                    vocab: "jimusho",
                    type: "Noun",
                    meaning: "office"
                },
               
                {
                    word: "神社",
                    vocabJp: "じんじゃ",
                    vocab: "jinja",
                    type: "Noun",
                    meaning: "Shinto shrine"
                },
                {
                    word: "人口",
                    vocabJp: "じんこう",
                    vocab: "jinkou",
                    type: "Noun",
                    meaning: "population"
                },
                {
                    word: "人生",
                    vocabJp: "じんせい",
                    vocab: "jinsei",
                    type: "Noun",
                    meaning: "human life"
                },
                {
                    word: "地震",
                    vocabJp: "じしん",
                    vocab: "jishin",
                    type: "Noun",
                    meaning: "earthquake"
                },
                {
                    word: "辞典",
                    vocabJp: "じてん",
                    vocab: "jiten",
                    type: "Noun",
                    meaning: "dictionary"
                },
                {
                    word: "自由",
                    vocabJp: "じゆう",
                    vocab: "jiyuu",
                    type: "Noun, Adjective, な-adjective, Expression",
                    meaning: "freedom"
                },
                {
                    word: "女性",
                    vocabJp: "じょせい",
                    vocab: "josei",
                    type: "Noun",
                    meaning: "woman; female"
                },
                {
                    word: "準備",
                    vocabJp: "じゅんび",
                    vocab: "junbi",
                    type: "Noun, Suru verb",
                    meaning: "to prepare"
                },
                {
                    word: "十分",
                    vocabJp: "じゅうぶん",
                    vocab: "juubun",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "enough; sufficient; plenty; adequate; satisfactory"
                },
                {
                    word: "柔道",
                    vocabJp: "じゅうどう",
                    vocab: "juudou",
                    type: "Noun",
                    meaning: "judo"
                },
                {
                    word: "住所",
                    vocabJp: "じゅうしょ",
                    vocab: "juusho",
                    type: "Noun",
                    meaning: "address"
                },
                {
                    word: "カーテン",
                    vocabJp: "",
                    vocab: "kaaten",
                    type: "Noun, Katakana",
                    meaning: "curtain"
                },
                {
                    word: "壁",
                    vocabJp: "かべ",
                    vocab: "kabe",
                    type: "Noun",
                    meaning: "wall"
                },
                {
                    word: "課長",
                    vocabJp: "かちょう",
                    vocab: "kachou",
                    type: "Noun",
                    meaning: "section manager; section chief"
                },
                {
                    word: "帰り",
                    vocabJp: "かえり",
                    vocab: "kaeri",
                    type: "Noun",
                    meaning: "return; coming back"
                },
                {
                    word: "変える",
                    vocabJp: "かえる",
                    vocab: "kaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to change; to transform"
                },
                {
                    word: "科学",
                    vocabJp: "かがく",
                    vocab: "kagaku",
                    type: "Noun",
                    meaning: "science"
                },
                {
                    word: "鏡",
                    vocabJp: "かがみ",
                    vocab: "kagami",
                    type: "Noun",
                    meaning: "mirror"
                },
                {
                    word: "海岸",
                    vocabJp: "かいがん",
                    vocab: "kaigan",
                    type: "Noun",
                    meaning: "coast"
                },
                {
                    word: "会議",
                    vocabJp: "かいぎ",
                    vocab: "kaigi",
                    type: "Noun, Verb, Suru verb",
                    meaning: "meeting; conference; session; assembly"
                },
                {
                    word: "会議室",
                    vocabJp: "かいぎしつ",
                    vocab: "kaigishitsu",
                    type: "Noun",
                    meaning: "conference room; conference hall; council room"
                },
                {
                    word: "会場",
                    vocabJp: "かいじょう",
                    vocab: "kaijou",
                    type: "Noun",
                    meaning: "assembly hall; meeting place; venue; grounds"
                },
                {
                    word: "会話",
                    vocabJp: "かいわ",
                    vocab: "kaiwa",
                    type: "Noun, Verb, Suru verb",
                    meaning: "conversation"
                },
                {
                    word: "火事",
                    vocabJp: "かじ",
                    vocab: "kaji",
                    type: "Noun",
                    meaning: "fire"
                },
                {
                    word: "格好",
                    vocabJp: "かっこう",
                    vocab: "kakkou",
                    type: "Noun",
                    meaning: "appearance"
                },
                {
                    word: "構う",
                    vocabJp: "かまう",
                    vocab: "kamau",
                    type: "Verb, Godan verb",
                    meaning: "to mind"
                },
                {
                    word: "髪",
                    vocabJp: "かみ",
                    vocab: "kami",
                    type: "Noun",
                    meaning: "hair"
                },
                {
                    word: "噛む",
                    vocabJp: "かむ",
                    vocab: "kamu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to bite,to chew"
                },
                {
                    word: "家内",
                    vocabJp: "かない",
                    vocab: "kanai",
                    type: "Noun",
                    meaning: "(my) wife; inside the home; one's family"
                },
                {
                    word: "必ず",
                    vocabJp: "かならず",
                    vocab: "kanarazu",
                    type: "Adverb",
                    meaning: "always; certainly"
                },
                
                {
                    word: "悲しい",
                    vocabJp: "かなしい",
                    vocab: "kanashii",
                    type: "Adjective, い-adjective",
                    meaning: "sad"
                },
                {
                    word: "考える",
                    vocabJp: "かんがえる",
                    vocab: "kangaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to think"
                },
                {
                    word: "看護婦",
                    vocabJp: "かんごふ",
                    vocab: "kangofu",
                    type: "Noun",
                    meaning: "female nurse"
                },
                {
                    word: "関係",
                    vocabJp: "かんけい",
                    vocab: "kankei",
                    type: "Noun, Suru verb",
                    meaning: "relationship"
                },
                {
                    word: "彼女",
                    vocabJp: "かのじょ",
                    vocab: "kanojo",
                    type: "Pronoun",
                    meaning: "she; her​"
                },
                {
                    word: "簡単",
                    vocabJp: "かんたん",
                    vocab: "kantan",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "simple; easy"
                },
                {
                    word: "彼",
                    vocabJp: "かれ",
                    vocab: "kare",
                    type: "Pronoun",
                    meaning: "he; him​; his"
                },
                {
                    word: "彼ら",
                    vocabJp: "かれら",
                    vocab: "karera",
                    type: "Pronoun",
                    meaning: "they; them"
                },
                {
                    word: "形",
                    vocabJp: "かたち",
                    vocab: "katachi",
                    type: "Noun",
                    meaning: "shape"
                },
                {
                    word: "片付ける",
                    vocabJp: "かたづける",
                    vocab: "katadzukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to tidy up"
                },
                {
                    word: "硬い",
                    vocabJp: "かたい",
                    vocab: "katai",
                    type: "Adjective, い-adjective",
                    meaning: "hard"
                },
                {
                    word: "勝つ",
                    vocabJp: "かつ",
                    vocab: "katsu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to win"
                },
                {
                    word: "乾く",
                    vocabJp: "かわく",
                    vocab: "kawaku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to get dry"
                },
                {
                    word: "代わり",
                    vocabJp: "かわり",
                    vocab: "kawari",
                    type: "Noun",
                    meaning: "instead; in place"
                },
                {
                    word: "変わる",
                    vocabJp: "かわる",
                    vocab: "kawaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to change"
                },
                {
                    word: "通う",
                    vocabJp: "かよう",
                    vocab: "kayou",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to commute"
                },
                {
                    word: "飾る",
                    vocabJp: "かざる",
                    vocab: "kazaru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to decorate"
                },
                {
                    word: "毛",
                    vocabJp: "け",
                    vocab: "ke",
                    type: "Noun",
                    meaning: "hair or fur"
                },
                {
                    word: "ケーキ",
                    vocabJp: "",
                    vocab: "keeki",
                    type: "Noun, Katakana",
                    meaning: "cake"
                },
                {
                    word: "怪我",
                    vocabJp: "けが",
                    vocab: "kega",
                    type: "Noun, Suru verb",
                    meaning: "to injure"
                },
                {
                    word: "計画",
                    vocabJp: "けいかく",
                    vocab: "keikaku",
                    type: "Noun, Suru verb",
                    meaning: "to plan"
                },
                {
                    word: "経験",
                    vocabJp: "けいけん",
                    vocab: "keiken",
                    type: "Noun, Suru verb",
                    meaning: "to experience"
                },
                {
                    word: "警察",
                    vocabJp: "けいさつ",
                    vocab: "keisatsu",
                    type: "Noun",
                    meaning: "police"
                },
                {
                    word: "経済",
                    vocabJp: "けいざい",
                    vocab: "keizai",
                    type: "Noun",
                    meaning: "finance, economy"
                },
                {
                    word: "見物",
                    vocabJp: "けんぶつ",
                    vocab: "kenbutsu",
                    type: "Noun, Suru verb",
                    meaning: "sightseeing; visit"
                },
                {
                    word: "喧嘩",
                    vocabJp: "けんか",
                    vocab: "kenka",
                    type: "Noun, Suru verb",
                    meaning: "to quarrel"
                },
                {
                    word: "研究",
                    vocabJp: "けんきゅう",
                    vocab: "kenkyuu",
                    type: "Noun, Suru verb",
                    meaning: "research"
                },
                {
                    word: "研究室",
                    vocabJp: "けんきゅうしつ",
                    vocab: "kenkyuushitsu",
                    type: "Noun",
                    meaning: "laboratory"
                },
                {
                    word: "消しゴム",
                    vocabJp: "",
                    vocab: "keshigomu",
                    type: "Noun",
                    meaning: "eraser"
                },
                {
                    word: "景色",
                    vocabJp: "けしき",
                    vocab: "keshiki",
                    type: "Noun",
                    meaning: "scenery"
                },
                {
                    word: "気",
                    vocabJp: "き",
                    vocab: "ki",
                    type: "Noun",
                    meaning: "spirit"
                },
                {
                    word: "厳しい",
                    vocabJp: "きびしい",
                    vocab: "kibishii",
                    type: "Adjective, い-adjective",
                    meaning: "strict"
                },
                {
                    word: "気分",
                    vocabJp: "きぶん",
                    vocab: "kibun",
                    type: "Noun",
                    meaning: "feeling; mood"
                },
                {
                    word: "機会",
                    vocabJp: "きかい",
                    vocab: "kikai",
                    type: "Noun",
                    meaning: "chance; opportunity"
                },
                {
                    word: "危険",
                    vocabJp: "きけん",
                    vocab: "kiken",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "danger"
                },
                {
                    word: "聞こえる",
                    vocabJp: "きこえる",
                    vocab: "kikoeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be heard; to be audible; to be said"
                },
                {
                    word: "決まる",
                    vocabJp: "きまる",
                    vocab: "kimaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be decided"
                },
                {
                    word: "決める",
                    vocabJp: "きめる",
                    vocab: "kimeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to decide"
                },
                {
                    word: "君",
                    vocabJp: "きみ",
                    vocab: "kimi",
                    type: "Pronoun",
                    meaning: "You"
                },
                {
                    word: "気持ち",
                    vocabJp: "きもち",
                    vocab: "kimochi",
                    type: "Noun",
                    meaning: "feeling"
                },
                {
                    word: "着物",
                    vocabJp: "きもの",
                    vocab: "kimono",
                    type: "Noun",
                    meaning: "kimono; Japanese traditional clothing"
                },
                {
                    word: "近所",
                    vocabJp: "きんじょ",
                    vocab: "kinjo",
                    type: "Noun",
                    meaning: "neighbourhood"
                },
                {
                    word: "絹",
                    vocabJp: "きぬ",
                    vocab: "kinu",
                    type: "Noun",
                    meaning: "silk"
                },
                {
                    word: "季節",
                    vocabJp: "きせつ",
                    vocab: "kisetsu",
                    type: "Noun",
                    meaning: "season"
                },
                {
                    word: "汽車",
                    vocabJp: "きしゃ",
                    vocab: "kisha",
                    type: "Noun",
                    meaning: "train"
                },
                {
                    word: "規則",
                    vocabJp: "きそく",
                    vocab: "kisoku",
                    type: "Noun",
                    meaning: "rule"
                },
                {
                    word: "子",
                    vocabJp: "こ",
                    vocab: "ko",
                    type: "Noun",
                    meaning: "child"
                },
                {
                    word: "心",
                    vocabJp: "こころ",
                    vocab: "kokoro",
                    type: "Noun",
                    meaning: "heart"
                },
                {
                    word: "国際",
                    vocabJp: "こくさい",
                    vocab: "kokusai",
                    type: "Noun",
                    meaning: "international"
                },
                {
                    word: "細かい",
                    vocabJp: "こまかい",
                    vocab: "komakai",
                    type: "Adjective, い-adjective",
                    meaning: "small, fine"
                },
                {
                    word: "米",
                    vocabJp: "こめ",
                    vocab: "kome",
                    type: "Noun",
                    meaning: "(husked grains of) rice"
                },
                {
                    word: "込む",
                    vocabJp: "こむ",
                    vocab: "komu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be crowded"
                },
                {
                    word: "今度",
                    vocabJp: "こんど",
                    vocab: "kondo",
                    type: "Noun",
                    meaning: "this time; next time"
                },
                {
                    word: "この間",
                    vocabJp: "このあいだ",
                    vocab: "kono aida",
                    type: "Adverbial Noun",
                    meaning: "the other day; recently"
                },
                {
                    word: "このごろ",
                    vocabJp: "",
                    vocab: "kono goro",
                    type: "Adverbial Noun",
                    meaning: "these days; nowadays"
                },
                {
                    word: "コンピュータ",
                    vocabJp: "",
                    vocab: "konpyuuta",
                    type: "Noun, Katakana",
                    meaning: "computer"
                },
                {
                    word: "コンサート",
                    vocabJp: "",
                    vocab: "konsaato",
                    type: "Noun, Katakana",
                    meaning: "concert"
                },
                {
                    word: "今夜",
                    vocabJp: "こんや",
                    vocab: "konya",
                    type: "Noun",
                    meaning: "this evening; tonigh"
                },
                {
                    word: "これから",
                    vocabJp: "",
                    vocab: "korekara",
                    type: "Conjunction",
                    meaning: "after this"
                },
                {
                    word: "故障",
                    vocabJp: "こしょう",
                    vocab: "koshou",
                    type: "Noun, Suru verb",
                    meaning: "to break-down"
                },
                
                {
                    word: "答え",
                    vocabJp: "こたえ",
                    vocab: "kotae",
                    type: "Noun",
                    meaning: "response"
                },
                {
                    word: "小鳥",
                    vocabJp: "ことり",
                    vocab: "kotori",
                    type: "Noun",
                    meaning: "small bird"
                },
                {
                    word: "こう",
                    vocabJp: "",
                    vocab: "kou",
                    type: "Adverb",
                    meaning: "this way"
                },
                {
                    word: "校長",
                    vocabJp: "こうちょう",
                    vocab: "kouchou",
                    type: "Noun",
                    meaning: "principal; headmaster"
                },
                {
                    word: "講堂",
                    vocabJp: "こうどう",
                    vocab: "koudou",
                    type: "Noun",
                    meaning: "auditorium"
                },
                {
                    word: "郊外",
                    vocabJp: "こうがい",
                    vocab: "kougai",
                    type: "Noun",
                    meaning: "suburb; residential area on the outskirt of a city"
                },
                {
                    word: "講義",
                    vocabJp: "こうぎ",
                    vocab: "kougi",
                    type: "Noun, Suru verb",
                    meaning: "lecture"
                },
                {
                    word: "工業",
                    vocabJp: "こうぎょう",
                    vocab: "kougyou",
                    type: "Noun",
                    meaning: "industry"
                },
                {
                    word: "工場",
                    vocabJp: "こうじょう",
                    vocab: "koujou",
                    type: "Noun",
                    meaning: "factory"
                },
                {
                    word: "高校",
                    vocabJp: "こうこう",
                    vocab: "koukou",
                    type: "Noun",
                    meaning: "senior high school; high school​"
                },
                {
                    word: "高校生",
                    vocabJp: "こうこうせい",
                    vocab: "koukousei",
                    type: "Noun",
                    meaning: "high school student"
                },
                {
                    word: "公務員",
                    vocabJp: "こうむいん",
                    vocab: "koumuin",
                    type: "Noun",
                    meaning: "government worker"
                },
                {
                    word: "高等学校",
                    vocabJp: "こうとうがっこう",
                    vocab: "koutougakkou",
                    type: "Noun",
                    meaning: "high school"
                },
                {
                    word: "交通",
                    vocabJp: "こうつう",
                    vocab: "koutsuu",
                    type: "Noun",
                    meaning: "traffic"
                },
                {
                    word: "怖い",
                    vocabJp: "こわい",
                    vocab: "kowai",
                    type: "Adjective, い-adjective",
                    meaning: "frightening"
                },
                {
                    word: "壊れる",
                    vocabJp: "こわれる",
                    vocab: "kowareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be broken"
                },
                {
                    word: "壊す",
                    vocabJp: "こわす",
                    vocab: "kowasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to break"
                },
                {
                    word: "首",
                    vocabJp: "くび",
                    vocab: "kubi",
                    type: "Noun",
                    meaning: "neck"
                },
                {
                    word: "下さる",
                    vocabJp: "くださる",
                    vocab: "kudasaru",
                    type: "Verb, Godan verb",
                    meaning: "(respectful) to give"
                },
                {
                    word: "雲",
                    vocabJp: "くも",
                    vocab: "kumo",
                    type: "Noun",
                    meaning: "cloud"
                },
                {
                    word: "君",
                    vocabJp: "くん",
                    vocab: "kun",
                    type: "Suffix",
                    meaning: "suffix for familiar young male"
                },
                {
                    word: "比べる",
                    vocabJp: "くらべる",
                    vocab: "kuraberu",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to compare"
                },
                {
                    word: "暮れる",
                    vocabJp: "くれる",
                    vocab: "kureru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get dark"
                },
                {
                    word: "草",
                    vocabJp: "くさ",
                    vocab: "kusa",
                    type: "Noun",
                    meaning: "grass"
                },
                {
                    word: "空気",
                    vocabJp: "くうき",
                    vocab: "kuuki",
                    type: "Noun",
                    meaning: "air"
                },
                {
                    word: "空港",
                    vocabJp: "くうこう",
                    vocab: "kuukou",
                    type: "Noun",
                    meaning: "airport"
                },
                {
                    word: "客",
                    vocabJp: "きゃく",
                    vocab: "kyaku",
                    type: "Noun",
                    meaning: "guest; customer"
                },
                {
                    word: "教育",
                    vocabJp: "きょういく",
                    vocab: "kyouiku",
                    type: "Noun, Suru verb",
                    meaning: "education"
                },
                {
                    word: "教会",
                    vocabJp: "きょうかい",
                    vocab: "kyoukai",
                    type: "Noun",
                    meaning: "church; congregation; Christian church"
                },
                {
                    word: "興味",
                    vocabJp: "きょうみ",
                    vocab: "kyoumi",
                    type: "Noun",
                    meaning: "interest (in something); curiosity (about something); zest (for)"
                },
                
                {
                    word: "競争",
                    vocabJp: "きょうそう",
                    vocab: "kyousou",
                    type: "Noun, Suru verb",
                    meaning: "competition"
                },
                {
                    word: "急",
                    vocabJp: "きゅう",
                    vocab: "kyuu",
                    type: "Adjective, な-adjective",
                    meaning: "sudden; abrupt; unexpected"
                },
                {
                    word: "急行",
                    vocabJp: "きゅうこう",
                    vocab: "kyuukou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "hurrying (to somewhere); rushing; hastening"
                },
                {
                    word: "間違える",
                    vocabJp: "まちがえる",
                    vocab: "machigaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to make a mistake (in)"
                },
                {
                    word: "参る",
                    vocabJp: "まいる",
                    vocab: "mairu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "(humble) to go; to come"
                },
                {
                    word: "負ける",
                    vocabJp: "まける",
                    vocab: "makeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to lose"
                },
                {
                    word: "漫画",
                    vocabJp: "まんが",
                    vocab: "manga",
                    type: "Noun",
                    meaning: "comic"
                },
                {
                    word: "間に合う",
                    vocabJp: "まにあう",
                    vocab: "maniau",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be in time (for)"
                },
                {
                    word: "真ん中",
                    vocabJp: "まんなか",
                    vocab: "mannaka",
                    type: "Noun",
                    meaning: "middle; centre; center"
                },
                {
                    word: "周り",
                    vocabJp: "まわり",
                    vocab: "mawari",
                    type: "Noun",
                    meaning: "around"
                },
                {
                    word: "回る",
                    vocabJp: "まわる",
                    vocab: "mawaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to go around"
                },
                {
                    word: "まず",
                    vocabJp: "",
                    vocab: "mazu",
                    type: "Adverb",
                    meaning: "first of all"
                },
                {
                    word: "召し上がる",
                    vocabJp: "めしあがる",
                    vocab: "meshiagaru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to eat; to drink​"
                },
                {
                    word: "珍しい",
                    vocabJp: "めずらしい",
                    vocab: "mezurashii",
                    type: "Adjective, い-adjective",
                    meaning: "unusual; rare"
                },
                {
                    word: "見える",
                    vocabJp: "みえる",
                    vocab: "mieru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be seen; to be in sight; to look; to seem"
                },
                {
                    word: "港",
                    vocabJp: "みなと",
                    vocab: "minato",
                    type: "Noun",
                    meaning: "harbour"
                },
                {
                    word: "味噌",
                    vocabJp: "みそ",
                    vocab: "miso",
                    type: "Noun",
                    meaning: "fermented condiment made from soybeans"
                },
                {
                    word: "見つかる",
                    vocabJp: "みつかる",
                    vocab: "mitsukaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be found; to be discovered"
                },
                {
                    word: "見つける",
                    vocabJp: "みつける",
                    vocab: "mitsukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to discover; to find; to come across; to detect; to spot"
                },
                {
                    word: "都",
                    vocabJp: "みやこ",
                    vocab: "miyako",
                    type: "Noun",
                    meaning: "capital"
                },
                {
                    word: "湖",
                    vocabJp: "みずうみ",
                    vocab: "mizuumi",
                    type: "Noun",
                    meaning: "lake"
                },
                {
                    word: "戻る",
                    vocabJp: "もどる",
                    vocab: "modoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to turn back"
                },
                {
                    word: "木綿",
                    vocabJp: "もめん",
                    vocab: "momen",
                    type: "Noun",
                    meaning: "cotton (material)"
                },
                {
                    word: "森",
                    vocabJp: "もり",
                    vocab: "mori",
                    type: "Noun",
                    meaning: "forest"
                },
                {
                    word: "もし",
                    vocabJp: "",
                    vocab: "moshi",
                    type: "Adverb",
                    meaning: "if; in case; supposing"
                },
                {
                    word: "申し上げる",
                    vocabJp: "もうしあげる",
                    vocab: "moushiageru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to say; to offer"
                },
                {
                    word: "申す",
                    vocabJp: "もうす",
                    vocab: "mousu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to be called; to say"
                },
                {
                    word: "もうすぐ",
                    vocabJp: "",
                    vocab: "mousugu",
                    type: "Adverb, Expression",
                    meaning: "soon"
                },
                {
                    word: "迎える",
                    vocabJp: "むかえる",
                    vocab: "mukaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to go out to meet"
                },
                {
                    word: "昔",
                    vocabJp: "むかし",
                    vocab: "mukashi",
                    type: "Noun, Adverbial noun",
                    meaning: "olden days, former"
                },
                
                {
                    word: "向かう",
                    vocabJp: "むかう",
                    vocab: "mukau",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to head towards"
                },
                {
                    word: "無理",
                    vocabJp: "むり",
                    vocab: "muri",
                    type: "Noun, Adjective, な-adjective, Suru verb",
                    meaning: "impossible"
                },
                {
                    word: "虫",
                    vocabJp: "むし",
                    vocab: "mushi",
                    type: "Noun",
                    meaning: "insect"
                },
                {
                    word: "息子",
                    vocabJp: "むすこ",
                    vocab: "musuko",
                    type: "Noun",
                    meaning: "son"
                },
                {
                    word: "娘",
                    vocabJp: "むすめ",
                    vocab: "musume",
                    type: "Noun",
                    meaning: "daughter"
                },
                {
                    word: "投げる",
                    vocabJp: "なげる",
                    vocab: "nageru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to throw or cast away"
                },
                {
                    word: "泣く",
                    vocabJp: "なく",
                    vocab: "naku",
                    type: "Verb, Godan verb",
                    meaning: "to weep"
                },
                {
                    word: "無くなる",
                    vocabJp: "なくなる",
                    vocab: "naku naru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to disappear; to get lost"
                },
                {
                    word: "亡くなる",
                    vocabJp: "なくなる",
                    vocab: "nakunaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to die"
                },
                {
                    word: "生",
                    vocabJp: "なま",
                    vocab: "nama",
                    type: "Noun, Prefix",
                    meaning: "raw"
                },
                {
                    word: "直る",
                    vocabJp: "なおる",
                    vocab: "naoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be fixed,to be repaired"
                },
                {
                    word: "治る",
                    vocabJp: "なおる",
                    vocab: "naoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be cured; to heal"
                },
                {
                    word: "慣れる",
                    vocabJp: "なれる",
                    vocab: "nareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get used to"
                },
                {
                    word: "鳴る",
                    vocabJp: "なる",
                    vocab: "naru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to sound"
                },
                {
                    word: "なるほど",
                    vocabJp: "",
                    vocab: "naruhodo",
                    type: "Adverb, Expression",
                    meaning: "now I understand"
                },
                {
                    word: "寝坊",
                    vocabJp: "ねぼう",
                    vocab: "nebou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "sleeping in late; oversleeping"
                },
                {
                    word: "値段",
                    vocabJp: "ねだん",
                    vocab: "nedan",
                    type: "Noun",
                    meaning: "price; cost"
                },
                {
                    word: "眠い",
                    vocabJp: "ねむい",
                    vocab: "nemui",
                    type: "Adjective, い-adjective",
                    meaning: "sleepy"
                },
                {
                    word: "眠る",
                    vocabJp: "ねむる",
                    vocab: "nemuru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to sleep"
                },
                {
                    word: "熱",
                    vocabJp: "ねつ",
                    vocab: "netsu",
                    type: "Noun",
                    meaning: "fever"
                },
                {
                    word: "苦い",
                    vocabJp: "にがい",
                    vocab: "nigai",
                    type: "Adjective, い-adjective",
                    meaning: "bitter"
                },
                {
                    word: "逃げる",
                    vocabJp: "にげる",
                    vocab: "nigeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to escape"
                },
                {
                    word: "二階建て",
                    vocabJp: "にかいだて",
                    vocab: "nikaidate",
                    type: "Noun",
                    meaning: "two-storied building"
                },
                {
                    word: "人形",
                    vocabJp: "にんぎょう",
                    vocab: "ningyou",
                    type: "Noun",
                    meaning: "doll"
                },
                {
                    word: "匂い",
                    vocabJp: "におい",
                    vocab: "nioi",
                    type: "Noun",
                    meaning: "a smell"
                },
                {
                    word: "似る",
                    vocabJp: "にる",
                    vocab: "niru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be similar"
                },
                {
                    word: "喉",
                    vocabJp: "のど",
                    vocab: "nodo",
                    type: "Noun",
                    meaning: "throat"
                },
                {
                    word: "残る",
                    vocabJp: "のこる",
                    vocab: "nokoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to remain"
                },
                {
                    word: "乗り換える",
                    vocabJp: "のりかえる",
                    vocab: "norikaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to change between buses or trains"
                },
                {
                    word: "乗り物",
                    vocabJp: "のりもの",
                    vocab: "norimono",
                    type: "Noun",
                    meaning: "vehicle"
                },
              
                {
                    word: "濡れる",
                    vocabJp: "ぬれる",
                    vocab: "nureru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get wet"
                },
                {
                    word: "塗る",
                    vocabJp: "ぬる",
                    vocab: "nuru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to paint; to plaster"
                },
                {
                    word: "盗む",
                    vocabJp: "ぬすむ",
                    vocab: "nusumu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to steal"
                },
                {
                    word: "入学",
                    vocabJp: "にゅうがく",
                    vocab: "nyuugaku",
                    type: "Noun, Verb, Suru verb",
                    meaning: "entry to school or university; enrollment"
                },
                {
                    word: "入院",
                    vocabJp: "にゅういん",
                    vocab: "nyuuin",
                    type: "Noun, Verb, Suru verb",
                    meaning: "hospitalization"
                },
                {
                    word: "落ちる",
                    vocabJp: "おちる",
                    vocab: "ochiru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to fall or drop"
                },
                {
                    word: "踊り",
                    vocabJp: "おどり",
                    vocab: "odori",
                    type: "Noun",
                    meaning: "a dance"
                },
                {
                    word: "驚く",
                    vocabJp: "おどろく",
                    vocab: "odoroku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be surprised"
                },
                {
                    word: "踊る",
                    vocabJp: "おどる",
                    vocab: "odoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to dance"
                },
                {
                    word: "お出でになる",
                    vocabJp: "おいでになる",
                    vocab: "oide ni naru",
                    type: "Verb, Godan verb, Expression",
                    meaning: "(respectful) to be"
                },
                {
                    word: "お祝い",
                    vocabJp: "おいわい",
                    vocab: "oiwai",
                    type: "Noun, Suru verb",
                    meaning: "congratulation"
                },
                {
                    word: "お嬢さん",
                    vocabJp: "おじょうさん",
                    vocab: "ojousan",
                    type: "Noun",
                    meaning: "(another's) daughter"
                },
                {
                    word: "可笑しい",
                    vocabJp: "おかしい",
                    vocab: "okashii",
                    type: "Adjective, い-adjective",
                    meaning: "strange or funny"
                },
                {
                    word: "行う",
                    vocabJp: "おこなう",
                    vocab: "okonau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to perform; to do; to carry out"
                },
                {
                    word: "怒る",
                    vocabJp: "おこる",
                    vocab: "okoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be angry"
                },
                {
                    word: "起こす",
                    vocabJp: "おこす",
                    vocab: "okosu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to wake"
                },
                {
                    word: "億",
                    vocabJp: "おく",
                    vocab: "oku",
                    type: "Numeric",
                    meaning: "one hundred million"
                },
                {
                    word: "屋上",
                    vocabJp: "おくじょう",
                    vocab: "okujou",
                    type: "Noun",
                    meaning: "rooftop​"
                },
                {
                    word: "遅れる",
                    vocabJp: "おくれる",
                    vocab: "okureru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be late"
                },
                {
                    word: "贈り物",
                    vocabJp: "おくりもの",
                    vocab: "okurimono",
                    type: "Noun",
                    meaning: "present; gift"
                },
                {
                    word: "送る",
                    vocabJp: "おくる",
                    vocab: "okuru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to send"
                },
                {
                    word: "お祭り",
                    vocabJp: "おまつり",
                    vocab: "omatsuri",
                    type: "Noun",
                    meaning: "festival"
                },
                {
                    word: "お見舞い",
                    vocabJp: "おみまい",
                    vocab: "omimai",
                    type: "Noun",
                    meaning: "visiting ill or distressed people"
                },
                {
                    word: "お土産",
                    vocabJp: "おみやげ",
                    vocab: "omiyage",
                    type: "Noun",
                    meaning: "souvenir"
                },
                {
                    word: "おもちゃ",
                    vocabJp: "",
                    vocab: "omocha",
                    type: "Noun",
                    meaning: "toy"
                },
                {
                    word: "思い出す",
                    vocabJp: "おもいだす",
                    vocab: "omoidasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to remember"
                },
                {
                    word: "表",
                    vocabJp: "おもて",
                    vocab: "omote",
                    type: "Noun",
                    meaning: "the front"
                },
                {
                    word: "オートバイ",
                    vocabJp: "",
                    vocab: "ootobai",
                    type: "Noun, Katakana",
                    meaning: "motorcycle"
                },
                {
                    word: "お礼",
                    vocabJp: "おれい",
                    vocab: "orei",
                    type: "Noun",
                    meaning: "thanks"
                },
                {
                    word: "折れる",
                    vocabJp: "おれる",
                    vocab: "oreru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to break; to be broken"
                },
               
                {
                    word: "下りる",
                    vocabJp: "おりる",
                    vocab: "oriru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get off"
                },
                {
                    word: "折る",
                    vocabJp: "おる",
                    vocab: "oru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to break or to fold"
                },
                {
                    word: "押し入れ",
                    vocabJp: "おしいれ",
                    vocab: "oshiire",
                    type: "Noun",
                    meaning: "closet"
                },
                {
                    word: "仰る",
                    vocabJp: "おっしゃる",
                    vocab: "ossharu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "(respectful) to say"
                },
                {
                    word: "お宅",
                    vocabJp: "おたく",
                    vocab: "otaku",
                    type: "Noun",
                    meaning: "your home"
                },
                {
                    word: "音",
                    vocabJp: "おと",
                    vocab: "oto",
                    type: "Noun",
                    meaning: "sound; note"
                },
                {
                    word: "落とす",
                    vocabJp: "おとす",
                    vocab: "otosu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to drop"
                },
                {
                    word: "お釣り",
                    vocabJp: "おつり",
                    vocab: "otsuri",
                    type: "Noun",
                    meaning: "change (for a purchase)​"
                },
                {
                    word: "夫",
                    vocabJp: "おっと",
                    vocab: "otto",
                    type: "Noun",
                    meaning: "husband"
                },
                {
                    word: "終わり",
                    vocabJp: "おわり",
                    vocab: "owari",
                    type: "Noun",
                    meaning: "the end"
                },
                {
                    word: "親",
                    vocabJp: "おや",
                    vocab: "oya",
                    type: "Noun",
                    meaning: "parents"
                },
                {
                    word: "泳ぎ方",
                    vocabJp: "およぎかた",
                    vocab: "oyogikata",
                    type: "Noun",
                    meaning: "way of swimming"
                },
                {
                    word: "パート",
                    vocabJp: "",
                    vocab: "paato",
                    type: "Noun, Katakana",
                    meaning: "part; part time"
                },
                {
                    word: "パソコン",
                    vocabJp: "",
                    vocab: "pasokon",
                    type: "Noun, Katakana",
                    meaning: "personal computer"
                },
                {
                    word: "ピアノ",
                    vocabJp: "",
                    vocab: "piano",
                    type: "Noun, Katakana",
                    meaning: "piano"
                },
                {
                    word: "プレゼント",
                    vocabJp: "",
                    vocab: "purezento",
                    type: "Noun, Katakana",
                    meaning: "present; gift"
                },
                {
                    word: "冷房",
                    vocabJp: "れいぼう",
                    vocab: "reibou",
                    type: "Noun, Suru verb",
                    meaning: "air conditioning"
                },
                {
                    word: "レジ",
                    vocabJp: "",
                    vocab: "reji",
                    type: "Noun, Katakana",
                    meaning: "cashier​"
                },
                {
                    word: "歴史",
                    vocabJp: "れきし",
                    vocab: "rekishi",
                    type: "Noun",
                    meaning: "history"
                },
                {
                    word: "連絡",
                    vocabJp: "れんらく",
                    vocab: "renraku",
                    type: "Suru verb",
                    meaning: "to contact; to get in touch​"
                },
                {
                    word: "レポート",
                    vocabJp: "",
                    vocab: "repooto",
                    type: "Noun, Katakana",
                    meaning: "report"
                },
                {
                    word: "利用",
                    vocabJp: "りよう",
                    vocab: "riyou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "use; utilization; application"
                },
                {
                    word: "理由",
                    vocabJp: "りゆう",
                    vocab: "riyuu",
                    type: "Noun",
                    meaning: "reason"
                },
                {
                    word: "留守",
                    vocabJp: "るす",
                    vocab: "rusu",
                    type: "Noun, Suru verb",
                    meaning: "absence"
                },
                {
                    word: "旅館",
                    vocabJp: "りょかん",
                    vocab: "ryokan",
                    type: "Noun",
                    meaning: "traditional inn; Japanese-style lodging"
                },
                {
                    word: "両方",
                    vocabJp: "りょうほう",
                    vocab: "ryouhou",
                    type: "Noun",
                    meaning: "both sides"
                },
                {
                    word: "寂しい",
                    vocabJp: "さびしい",
                    vocab: "sabishii",
                    type: "Adjective, い-adjective",
                    meaning: "lonely"
                },
                {
                    word: "下がる",
                    vocabJp: "さがる",
                    vocab: "sagaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to get down"
                },
                {
                    word: "探す",
                    vocabJp: "さがす",
                    vocab: "sagasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to look for"
                },
                {
                    word: "下げる",
                    vocabJp: "さげる",
                    vocab: "sageru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to lower"
                },
                
                {
                    word: "最後",
                    vocabJp: "さいご",
                    vocab: "saigo",
                    type: "Noun",
                    meaning: "end; last"
                },
                {
                    word: "最近",
                    vocabJp: "さいきん",
                    vocab: "saikin",
                    type: "Noun, Adverbial Noun",
                    meaning: "recently"
                },
                {
                    word: "最初",
                    vocabJp: "さいしょ",
                    vocab: "saisho",
                    type: "Noun, Adverbial Noun",
                    meaning: "beginning; first"
                },
                {
                    word: "坂",
                    vocabJp: "さか",
                    vocab: "saka",
                    type: "Noun",
                    meaning: "slope; hill"
                },
                {
                    word: "盛ん",
                    vocabJp: "さかん",
                    vocab: "sakan",
                    type: "Adjective, な-adjective",
                    meaning: "popularity; prosperous"
                },
                {
                    word: "昨夜",
                    vocabJp: "さくや",
                    vocab: "sakuya",
                    type: "Noun, Adverbial Noun",
                    meaning: "last night"
                },
                {
                    word: "サンダル",
                    vocabJp: "",
                    vocab: "sandaru",
                    type: "Noun, Katakana",
                    meaning: "sandal"
                },
                {
                    word: "サンドイッチ",
                    vocabJp: "",
                    vocab: "sandoicchi",
                    type: "Noun, Katakana",
                    meaning: "sandwich"
                },
                {
                    word: "産業",
                    vocabJp: "さんぎょう",
                    vocab: "sangyou",
                    type: "Noun",
                    meaning: "industry"
                },
                {
                    word: "サラダ",
                    vocabJp: "",
                    vocab: "sarada",
                    type: "Noun, Katakana",
                    meaning: "salad"
                },
                {
                    word: "再来月",
                    vocabJp: "さらいげつ",
                    vocab: "saraigetsu",
                    type: "Noun, Adverbial Noun",
                    meaning: "month after next"
                },
                {
                    word: "再来週",
                    vocabJp: "さらいしゅう",
                    vocab: "saraishuu",
                    type: "Noun, Adverbial Noun",
                    meaning: "week after next"
                },
                {
                    word: "差し上げる",
                    vocabJp: "さしあげる",
                    vocab: "sashiageru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to give"
                },
                {
                    word: "騒ぐ",
                    vocabJp: "さわぐ",
                    vocab: "sawagu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to make noise,to be excited"
                },
                {
                    word: "触る",
                    vocabJp: "さわる",
                    vocab: "sawaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to touch"
                },
                {
                    word: "生物",
                    vocabJp: "せいぶつ",
                    vocab: "seibutsu",
                    type: "Noun",
                    meaning: "living thing"
                },
                {
                    word: "政治",
                    vocabJp: "せいじ",
                    vocab: "seiji",
                    type: "Noun",
                    meaning: "politics"
                },
                {
                    word: "生活",
                    vocabJp: "せいかつ",
                    vocab: "seikatsu",
                    type: "Noun, Suru verb",
                    meaning: "to live"
                },
                {
                    word: "生命",
                    vocabJp: "せいめい",
                    vocab: "seimei",
                    type: "Noun",
                    meaning: "life"
                },
                {
                    word: "生産",
                    vocabJp: "せいさん",
                    vocab: "seisan",
                    type: "Noun, Suru verb",
                    meaning: "production"
                },
                {
                    word: "西洋",
                    vocabJp: "せいよう",
                    vocab: "seiyou",
                    type: "Noun",
                    meaning: "the west; Western countries"
                },
                {
                    word: "世界",
                    vocabJp: "せかい",
                    vocab: "sekai",
                    type: "Noun",
                    meaning: "the world"
                },
                {
                    word: "席",
                    vocabJp: "せき",
                    vocab: "seki",
                    type: "Noun",
                    meaning: "seat"
                },
                {
                    word: "線",
                    vocabJp: "せん",
                    vocab: "sen",
                    type: "Noun",
                    meaning: "line"
                },
                {
                    word: "背中",
                    vocabJp: "せなか",
                    vocab: "senaka",
                    type: "Noun",
                    meaning: "back (of body)"
                },
                {
                    word: "先輩",
                    vocabJp: "せんぱい",
                    vocab: "senpai",
                    type: "Noun",
                    meaning: "senior"
                },
                {
                    word: "戦争",
                    vocabJp: "せんそう",
                    vocab: "sensou",
                    type: "Noun, Suru verb",
                    meaning: "war"
                },
                {
                    word: "説明",
                    vocabJp: "せつめい",
                    vocab: "setsumei",
                    type: "Noun, Verb, Suru verb",
                    meaning: "explanation"
                },
                {
                    word: "社長",
                    vocabJp: "しゃちょう",
                    vocab: "shachou",
                    type: "Noun",
                    meaning: "company president; manager; director"
                },
                {
                    word: "社会",
                    vocabJp: "しゃかい",
                    vocab: "shakai",
                    type: "Noun",
                    meaning: "society; public; community; the world"
                },
                
                {
                    word: "市",
                    vocabJp: "し",
                    vocab: "shi",
                    type: "Noun",
                    meaning: "city"
                },
                {
                    word: "試合",
                    vocabJp: "しあい",
                    vocab: "shiai",
                    type: "Noun, Suru verb",
                    meaning: "match,game"
                },
                {
                    word: "叱る",
                    vocabJp: "しかる",
                    vocab: "shikaru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to scold"
                },
                {
                    word: "仕方",
                    vocabJp: "しかた",
                    vocab: "shikata",
                    type: "Noun",
                    meaning: "way; method"
                },
                {
                    word: "試験",
                    vocabJp: "しけん",
                    vocab: "shiken",
                    type: "Noun, Suru verb",
                    meaning: "examination"
                },
                {
                    word: "しっかり",
                    vocabJp: "",
                    vocab: "shikkari",
                    type: "Adverb, Suru verb",
                    meaning: "firmly; steadily"
                },
                {
                    word: "島",
                    vocabJp: "しま",
                    vocab: "shima",
                    type: "Noun",
                    meaning: "island"
                },
                {
                    word: "市民",
                    vocabJp: "",
                    vocab: "shimin市民",
                    type: "Noun",
                    meaning: "citizen"
                },
                {
                    word: "品物",
                    vocabJp: "しなもの",
                    vocab: "shinamono",
                    type: "Noun",
                    meaning: "goods; article; thing"
                },
                {
                    word: "新聞社",
                    vocabJp: "しんぶんしゃ",
                    vocab: "shinbunsha",
                    type: "Noun",
                    meaning: "newspaper company"
                },
                {
                    word: "親切",
                    vocabJp: "しんせつ",
                    vocab: "shinsetsu",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "kindness"
                },
                {
                    word: "失敗",
                    vocabJp: "しっぱい",
                    vocab: "shippai",
                    type: "Noun, Suru verb",
                    meaning: "failure"
                },
                {
                    word: "調べる",
                    vocabJp: "しらべる",
                    vocab: "shiraberu",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to investigate"
                },
                {
                    word: "知らせる",
                    vocabJp: "しらせる",
                    vocab: "shiraseru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to notify"
                },
                {
                    word: "下着",
                    vocabJp: "したぎ",
                    vocab: "shitagi",
                    type: "Noun",
                    meaning: "underwear"
                },
                {
                    word: "食料品",
                    vocabJp: "しょくりょうひん",
                    vocab: "shokuryouhin",
                    type: "Noun",
                    meaning: "food; groceries"
                },
                {
                    word: "小学校",
                    vocabJp: "しょうがっこう",
                    vocab: "shougakkou",
                    type: "Noun",
                    meaning: "elementary school"
                },
                {
                    word: "生じる",
                    vocabJp: "しょうじる",
                    vocab: "shoujiru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to produce"
                },
                {
                    word: "紹介",
                    vocabJp: "しょうかい",
                    vocab: "shoukai",
                    type: "Noun, Suru verb",
                    meaning: "introduction"
                },
                {
                    word: "将来",
                    vocabJp: "しょうらい",
                    vocab: "shourai",
                    type: "Noun, Adverbial Noun",
                    meaning: "future"
                },
                {
                    word: "小説",
                    vocabJp: "しょうせつ",
                    vocab: "shousetsu",
                    type: "Noun",
                    meaning: "novel"
                },
                {
                    word: "趣味",
                    vocabJp: "しゅみ",
                    vocab: "shumi",
                    type: "Noun",
                    meaning: "hobby; pastime; preference"
                },
                {
                    word: "習慣",
                    vocabJp: "しゅうかん",
                    vocab: "shuukan",
                    type: "Noun",
                    meaning: "habit; custom; cultural practice."
                },
                {
                    word: "祖母",
                    vocabJp: "そぼ",
                    vocab: "sobo",
                    type: "Noun",
                    meaning: "grandmother"
                },
                {
                    word: "育てる",
                    vocabJp: "そだてる",
                    vocab: "sodateru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to rear,to bring up"
                },
                {
                    word: "祖父",
                    vocabJp: "そふ",
                    vocab: "sofu",
                    type: "Noun",
                    meaning: "grandfather"
                },
                {
                    word: "ソフト",
                    vocabJp: "",
                    vocab: "sofuto",
                    type: "Noun, Katakana",
                    meaning: "soft"
                },
                {
                    word: "そんな",
                    vocabJp: "",
                    vocab: "sonna",
                    type: "Pre-noun adjectival",
                    meaning: "that sort of"
                },
                {
                    word: "それで",
                    vocabJp: "",
                    vocab: "sore de",
                    type: "Conjunction",
                    meaning: "because of that"
                },
                {
                    word: "それほど",
                    vocabJp: "",
                    vocab: "sore hodo",
                    type: "Adverb",
                    meaning: "to that extent"
                },
                
                {
                    word: "そろそろ",
                    vocabJp: "",
                    vocab: "sorosoro",
                    type: "Adverb",
                    meaning: "gradually; soon"
                },
                {
                    word: "卒業",
                    vocabJp: "そつぎょう",
                    vocab: "sotsugyou",
                    type: "Noun, Suru verb",
                    meaning: "graduation"
                },
                {
                    word: "相談",
                    vocabJp: "そうだん",
                    vocab: "soudan",
                    type: "Noun, Suru verb",
                    meaning: "to discuss"
                },
                {
                    word: "素晴らしい",
                    vocabJp: "すばらしい",
                    vocab: "subarashii",
                    type: "Adjective, い-adjective",
                    meaning: "wonderful"
                },
                {
                    word: "滑る",
                    vocabJp: "すべる",
                    vocab: "suberu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to slide; to slip"
                },
                {
                    word: "凄い",
                    vocabJp: "すごい",
                    vocab: "sugoi",
                    type: "Adjective, い-adjective",
                    meaning: "terrific"
                },
                {
                    word: "水道",
                    vocabJp: "すいどう",
                    vocab: "suidou",
                    type: "Noun",
                    meaning: "water supply"
                },
                {
                    word: "水泳",
                    vocabJp: "すいえい",
                    vocab: "suiei",
                    type: "Noun, Suru verb",
                    meaning: "swimming"
                },
                {
                    word: "すっかり",
                    vocabJp: "",
                    vocab: "sukkari",
                    type: "Adverb",
                    meaning: "completely"
                },
                {
                    word: "空く",
                    vocabJp: "すく",
                    vocab: "suku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be hungry"
                },
                {
                    word: "スクリーン",
                    vocabJp: "",
                    vocab: "sukuriin",
                    type: "Noun, Katakana",
                    meaning: "screen"
                },
                {
                    word: "隅",
                    vocabJp: "すみ",
                    vocab: "sumi",
                    type: "Noun",
                    meaning: "corner; nook"
                },
                {
                    word: "済む",
                    vocabJp: "すむ",
                    vocab: "sumu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to finish"
                },
                {
                    word: "砂",
                    vocabJp: "すな",
                    vocab: "suna",
                    type: "Noun",
                    meaning: "sand"
                },
                {
                    word: "すり",
                    vocabJp: "",
                    vocab: "suri",
                    type: "Noun",
                    meaning: "pickpocket"
                },
                {
                    word: "スーツケース",
                    vocabJp: "",
                    vocab: "sustsukeesu",
                    type: "Noun, Katakana",
                    meaning: "suitcase"
                },
                {
                    word: "進む",
                    vocabJp: "すすむ",
                    vocab: "susumu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to make progress"
                },
                {
                    word: "ステーキ",
                    vocabJp: "",
                    vocab: "suteeki",
                    type: "Noun, Katakana",
                    meaning: "steak"
                },
                {
                    word: "ステレオ",
                    vocabJp: "",
                    vocab: "sutereo",
                    type: "Noun, Katakana",
                    meaning: "stereo"
                },
                {
                    word: "捨てる",
                    vocabJp: "すてる",
                    vocab: "suteru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to throw away"
                },
                {
                    word: "数学",
                    vocabJp: "すうがく",
                    vocab: "suugaku",
                    type: "Noun",
                    meaning: "mathematics; arithmetic"
                },
                {
                    word: "スーツ",
                    vocabJp: "",
                    vocab: "suutsu",
                    type: "Noun, Katakana",
                    meaning: "suit"
                },
                {
                    word: "正しい",
                    vocabJp: "ただしい",
                    vocab: "tadashii",
                    type: "Adjective, い-adjective",
                    meaning: "right; correct"
                },
                {
                    word: "退院",
                    vocabJp: "たいいん",
                    vocab: "tai'in",
                    type: "Noun, Verb, Suru verb",
                    meaning: "leaving hospital; discharge from hospital"
                },
                {
                    word: "台風",
                    vocabJp: "たいふう",
                    vocab: "taifuu",
                    type: "Noun",
                    meaning: "typhoon"
                },
                {
                    word: "タイプ",
                    vocabJp: "",
                    vocab: "taipu",
                    type: "Noun",
                    meaning: "type,style"
                },
                {
                    word: "たいてい",
                    vocabJp: "",
                    vocab: "taitei",
                    type: "Noun, Adjective, な-adjective, Adverb",
                    meaning: "usually"
                },
                {
                    word: "たまに",
                    vocabJp: "",
                    vocab: "tamani",
                    type: "Adverb",
                    meaning: "occasionally"
                },
                {
                    word: "棚",
                    vocabJp: "たな",
                    vocab: "tana",
                    type: "Noun",
                    meaning: "shelves"
                },
                {
                    word: "誕生",
                    vocabJp: "たんじょう",
                    vocab: "tanjou",
                    type: "Noun, Suru verb",
                    meaning: "birth"
                },
                
                {
                    word: "楽しみ",
                    vocabJp: "たのしみ",
                    vocab: "tanoshimi",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "looking forward to​"
                },
                {
                    word: "倒れる",
                    vocabJp: "たおれる",
                    vocab: "taoreru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to fall (over, down)"
                },
                {
                    word: "足りる",
                    vocabJp: "たりる",
                    vocab: "tariru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be sufficient; to be enough"
                },
                {
                    word: "足す",
                    vocabJp: "たす",
                    vocab: "tasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to add (numbers / something)"
                },
                {
                    word: "畳",
                    vocabJp: "たたみ",
                    vocab: "tatami",
                    type: "Noun",
                    meaning: "Japanese straw mat"
                },
                {
                    word: "建てる",
                    vocabJp: "たてる",
                    vocab: "tateru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to build"
                },
                {
                    word: "尋ねる",
                    vocabJp: "たずねる",
                    vocab: "tazuneru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to ask"
                },
                {
                    word: "訪ねる",
                    vocabJp: "たずねる",
                    vocab: "tazuneru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to visit"
                },
                {
                    word: "手袋",
                    vocabJp: "てぶくろ",
                    vocab: "tebukuro",
                    type: "Noun",
                    meaning: "glove"
                },
                {
                    word: "丁寧",
                    vocabJp: "ていねい",
                    vocab: "teinei",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "polite"
                },
                {
                    word: "テキスト",
                    vocabJp: "",
                    vocab: "tekisuto",
                    type: "Noun, Katakana",
                    meaning: "text; textbook"
                },
                {
                    word: "適当",
                    vocabJp: "てきとう",
                    vocab: "tekitou",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "suitable"
                },
                {
                    word: "点",
                    vocabJp: "てん",
                    vocab: "ten",
                    type: "Noun",
                    meaning: "point; dot"
                },
                {
                    word: "店員",
                    vocabJp: "てんいん",
                    vocab: "ten'in",
                    type: "Noun",
                    meaning: "employee (of a store); shop assistant; clerk"
                },
                {
                    word: "テニス",
                    vocabJp: "",
                    vocab: "tenisu",
                    type: "Noun, Katakana",
                    meaning: "tennis"
                },
                {
                    word: "天気予報",
                    vocabJp: "てんきよほう",
                    vocab: "tenkiyohou",
                    type: "Noun",
                    meaning: "weather forecast"
                },
                {
                    word: "展覧会",
                    vocabJp: "てんらんかい",
                    vocab: "tenrankai",
                    type: "Noun",
                    meaning: "exhibition"
                },
                {
                    word: "寺",
                    vocabJp: "てら",
                    vocab: "tera",
                    type: "Noun",
                    meaning: "temple"
                },
                {
                    word: "手伝う",
                    vocabJp: "てつだう",
                    vocab: "tetsudau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to help; to assist; to aid​"
                },
                {
                    word: "途中",
                    vocabJp: "とちゅう",
                    vocab: "tochuu",
                    type: "Noun, Adverbial Noun",
                    meaning: "on the way"
                },
                {
                    word: "届ける",
                    vocabJp: "とどける",
                    vocab: "todokeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to send​"
                },
                {
                    word: "特急",
                    vocabJp: "とっきゅう",
                    vocab: "tokkyuu",
                    type: "Noun",
                    meaning: "limited express (train, faster than an express)"
                },
                {
                    word: "床屋",
                    vocabJp: "とこや",
                    vocab: "tokoya",
                    type: "Noun",
                    meaning: "barber"
                },
                {
                    word: "特別",
                    vocabJp: "とくべつ",
                    vocab: "tokubetsu",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "special; particular; extraordinary; exceptional"
                },
                {
                    word: "特に",
                    vocabJp: "とくに",
                    vocab: "tokuni",
                    type: "Adverb",
                    meaning: "particularly; especially; in particular; expressly"
                },
                {
                    word: "泊まる",
                    vocabJp: "とまる",
                    vocab: "tomaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to stay at"
                },
                {
                    word: "止める",
                    vocabJp: "とめる",
                    vocab: "tomeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to stop something"
                },
                {
                    word: "遠く",
                    vocabJp: "とおく",
                    vocab: "tooku",
                    type: "Noun, Adverbial Noun",
                    meaning: "distant"
                },
                {
                    word: "通る",
                    vocabJp: "とおる",
                    vocab: "tooru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to go through"
                },
                {
                    word: "取り替える",
                    vocabJp: "とりかえる",
                    vocab: "torikaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to exchange; to swap; to replace"
                },
                
                {
                    word: "到頭",
                    vocabJp: "とうとう",
                    vocab: "toutou",
                    type: "Adverb",
                    meaning: "finally, after all"
                },
                {
                    word: "続ける",
                    vocabJp: "つづける",
                    vocab: "tsudzukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to continue; to keep up; to keep on"
                },
                {
                    word: "続く",
                    vocabJp: "つづく",
                    vocab: "tsudzuku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to continue"
                },
                {
                    word: "都合",
                    vocabJp: "つごう",
                    vocab: "tsugou",
                    type: "Noun, Adverb",
                    meaning: "convenience"
                },
                {
                    word: "捕まえる",
                    vocabJp: "つかまえる",
                    vocab: "tsukamaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to catch"
                },
                {
                    word: "漬ける",
                    vocabJp: "つける",
                    vocab: "tsukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to soak; to pickle"
                },
                {
                    word: "月",
                    vocabJp: "つき",
                    vocab: "tsuki",
                    type: "Noun",
                    meaning: "moon"
                },
                {
                    word: "付く",
                    vocabJp: "つく",
                    vocab: "tsuku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be attached"
                },
                {
                    word: "妻",
                    vocabJp: "つま",
                    vocab: "tsuma",
                    type: "Noun",
                    meaning: "(humble) wife"
                },
                {
                    word: "連れる",
                    vocabJp: "つれる",
                    vocab: "tsureru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to take (someone) with one"
                },
                {
                    word: "釣る",
                    vocabJp: "つる",
                    vocab: "tsuru",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to fish"
                },
                {
                    word: "伝える",
                    vocabJp: "つたえる",
                    vocab: "tsutaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to report; to tell"
                },
                {
                    word: "包む",
                    vocabJp: "つつむ",
                    vocab: "tsutsumu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to wrap"
                },
                {
                    word: "腕",
                    vocabJp: "うで",
                    vocab: "ude",
                    type: "Noun",
                    meaning: "arm"
                },
                {
                    word: "植える",
                    vocabJp: "うえる",
                    vocab: "ueru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to plant; to grow"
                },
                {
                    word: "動く",
                    vocabJp: "うごく",
                    vocab: "ugoku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to move"
                },
                {
                    word: "伺う",
                    vocabJp: "うかがう",
                    vocab: "ukagau",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to visit"
                },
                {
                    word: "受ける",
                    vocabJp: "うける",
                    vocab: "ukeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to take a lesson or test"
                },
                {
                    word: "受付",
                    vocabJp: "うけつけ",
                    vocab: "uketsuke",
                    type: "Noun",
                    meaning: "reception (desk); information desk​"
                },
                {
                    word: "生まれ",
                    vocabJp: "うまれ",
                    vocab: "umare",
                    type: "Noun",
                    meaning: "birth"
                },
                {
                    word: "運転手",
                    vocabJp: "うんてんしゅ",
                    vocab: "untenshu",
                    type: "Noun",
                    meaning: "driver; chauffeur"
                },
                {
                    word: "裏",
                    vocabJp: "うら",
                    vocab: "ura",
                    type: "Noun",
                    meaning: "reverse side"
                },
                {
                    word: "嬉しい",
                    vocabJp: "うれしい",
                    vocab: "ureshii",
                    type: "Adjective, い-adjective",
                    meaning: "happy"
                },
                {
                    word: "売り場",
                    vocabJp: "うりば",
                    vocab: "uriba",
                    type: "Noun",
                    meaning: "selling area"
                },
                {
                    word: "嘘",
                    vocabJp: "うそ",
                    vocab: "uso",
                    type: "Noun",
                    meaning: "a lie"
                },
                {
                    word: "打つ",
                    vocabJp: "うつ",
                    vocab: "utsu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to hit"
                },
                {
                    word: "美しい",
                    vocabJp: "うつくしい",
                    vocab: "utsukushii",
                    type: "Adjective, い-adjective",
                    meaning: "beautiful"
                },
                {
                    word: "移る",
                    vocabJp: "うつる",
                    vocab: "utsuru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to move house or transfer"
                },
                {
                    word: "写す",
                    vocabJp: "うつす",
                    vocab: "utsusu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to copy or photograph"
                },
                {
                    word: "ワープロ",
                    vocabJp: "",
                    vocab: "waapuro",
                    type: "Noun, Katakana",
                    meaning: "word processor"
                },
                
                {
                    word: "別れる",
                    vocabJp: "わかれる",
                    vocab: "wakareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to separate"
                },
                {
                    word: "沸かす",
                    vocabJp: "わかす",
                    vocab: "wakasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to boil; to heat"
                },
                {
                    word: "沸く",
                    vocabJp: "わく",
                    vocab: "waku",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to boil"
                },
                {
                    word: "笑う",
                    vocabJp: "わらう",
                    vocab: "warau",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to laugh; to smile"
                },
                {
                    word: "割れる",
                    vocabJp: "われる",
                    vocab: "wareru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to break"
                },
                {
                    word: "割合",
                    vocabJp: "わりあい",
                    vocab: "wariai",
                    type: "Noun",
                    meaning: "rate; ratio"
                },
                {
                    word: "忘れ物",
                    vocabJp: "わすれもの",
                    vocab: "wasuremono",
                    type: "Noun",
                    meaning: "lost article"
                },
                {
                    word: "焼ける",
                    vocabJp: "やける",
                    vocab: "yakeru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to burn; to be roasted"
                },
                {
                    word: "焼く",
                    vocabJp: "やく",
                    vocab: "yaku",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to bake; to grill"
                },
                {
                    word: "役に立つ",
                    vocabJp: "やくにたつ",
                    vocab: "yakunitatsu",
                    type: "Verb, Godan verb, Expression",
                    meaning: "to be helpful"
                },
                {
                    word: "約束",
                    vocabJp: "やくそく",
                    vocab: "yakusoku",
                    type: "Noun, Suru verb",
                    meaning: "promise"
                },
                {
                    word: "止む",
                    vocabJp: "やむ",
                    vocab: "yamu",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to stop"
                },
                {
                    word: "やっぱり",
                    vocabJp: "",
                    vocab: "yappari",
                    type: "Adverb",
                    meaning: "as I thought"
                },
                {
                    word: "優しい",
                    vocabJp: "やさしい",
                    vocab: "yasashii",
                    type: "Adjective, い-adjective",
                    meaning: "kind"
                },
                {
                    word: "痩せる",
                    vocabJp: "やせる",
                    vocab: "yaseru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to become thin"
                },
                {
                    word: "柔らかい",
                    vocabJp: "やわらかい",
                    vocab: "yawarakai",
                    type: "Adjective, い-adjective",
                    meaning: "soft"
                },
                {
                    word: "汚れる",
                    vocabJp: "よごれる",
                    vocab: "yogoreru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to get dirty"
                },
                {
                    word: "喜ぶ",
                    vocabJp: "よろこぶ",
                    vocab: "yorokobu",
                    type: "Verb, Godan verb",
                    meaning: "to be delighted"
                },
                {
                    word: "寄る",
                    vocabJp: "よる",
                    vocab: "yoru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to visit; to drop by"
                },
                {
                    word: "予習",
                    vocabJp: "よしゅう",
                    vocab: "yoshuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "preparation for a lesson"
                },
                {
                    word: "予定",
                    vocabJp: "よてい",
                    vocab: "yotei",
                    type: "Noun, Suru verb",
                    meaning: "plan"
                },
                {
                    word: "用",
                    vocabJp: "よう",
                    vocab: "you",
                    type: "Noun, Suffix",
                    meaning: "business; task; errand; use; purpose"
                },
                {
                    word: "用意",
                    vocabJp: "ようい",
                    vocab: "youi",
                    type: "Noun, Verb, Suru verb",
                    meaning: "preparation; arrangements; provision; getting ready"
                },
                {
                    word: "用事",
                    vocabJp: "ようじ",
                    vocab: "youji",
                    type: "Noun",
                    meaning: "tasks; things to do; errand; business (to take care of)"
                },
                {
                    word: "予約",
                    vocabJp: "よやく",
                    vocab: "yoyaku",
                    type: "Noun, Suru verb",
                    meaning: "reservation"
                },
                {
                    word: "湯",
                    vocabJp: "ゆ",
                    vocab: "yu",
                    type: "Noun",
                    meaning: "hot water"
                },
                {
                    word: "指",
                    vocabJp: "ゆび",
                    vocab: "yubi",
                    type: "Noun",
                    meaning: "finger"
                },
                {
                    word: "指輪",
                    vocabJp: "ゆびわ",
                    vocab: "yubiwa",
                    type: "Noun",
                    meaning: "finger ring"
                },
                {
                    word: "夢",
                    vocabJp: "ゆめ",
                    vocab: "yume",
                    type: "Noun",
                    meaning: "dream"
                },
                {
                    word: "揺れる",
                    vocabJp: "ゆれる",
                    vocab: "yureru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to shake"
                },
                
                {
                    word: "残念",
                    vocabJp: "ざんねん",
                    vocab: "zannen",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "regrettable; unfortunate"
                },
                {
                    word: "全然",
                    vocabJp: "ぜんぜん",
                    vocab: "zenzen",
                    type: "Adverb",
                    meaning: "not entirely (used in a negative sentence)"
                }
            ],
            N4GrammarDictionary: [
            {
        grammar: "aida",
        grammarJp: "間（あいだ）",
        meaning: "while; during; between ~"
    },
    {
        grammar: "aida ni",
        grammarJp: "間に（あいだに）",
        meaning: "while; during~ something happened"
    },
    {
        grammar: "amari~nai",
        grammarJp: "あまり～ない",
        meaning: "not very, not much ~"
    },
    {
        grammar: "ato de",
        grammarJp: "後で（あとで）",
        meaning: "after~; later"
    },
    {
        grammar: "ba",
        grammarJp: "ば",
        meaning: "conditional form; If [A] then [B]"
    },
    {
        grammar: "baai wa",
        grammarJp: "場合は（ばあいは）",
        meaning: "in the event of; in the case that ~"
    },
    {
        grammar: "bakari",
        grammarJp: "ばかり",
        meaning: "only; nothing but ~"
    },
    {
        grammar: "dake de",
        grammarJp: "だけで",
        meaning: "just by; just by doing"
    },
    {
        grammar: "dasu",
        grammarJp: "出す（だす）",
        meaning: "to begin to; to start to; to burst into; ... out (e.g. to jump out, to carry out)​"
    },
    {
        grammar: "de gozaimasu",
        grammarJp: "でございます",
        meaning: "to be (honorific)"
    },
    {
        grammar: "demo",
        grammarJp: "でも",
        meaning: "... or something; how about~"
    },
    {
        grammar: "dewa nai ka",
        grammarJp: "ではないか",
        meaning: "right?; isn't it?"
    },
    {
        grammar: "ga hitsuyou",
        grammarJp: "が必要（がひつよう）",
        meaning: "need; necessary"
    },
    {
        grammar: "ga suru",
        grammarJp: "がする",
        meaning: "to smell; hear; taste"
    },
    {
        grammar: "gari",
        grammarJp: "がり",
        meaning: "personality (someone tends to; has a tendency to; has a sensitivity to ~)"
    },
    {
        grammar: "garu / gatteiru",
        grammarJp: "がる / がっている",
        meaning: "to show signs of; to appear; to feel, to think ~"
    },
    {
        grammar: "gozaimasu",
        grammarJp: "ございます",
        meaning: "to be, to exist (the polite form of いる/ある)"
    },
    {
        grammar: "hajimeru",
        grammarJp: "始める（はじめる）",
        meaning: "to start; to begin to ~"
    },
    {
        grammar: "hazu da",
        grammarJp: "はずだ",
        meaning: "it must be; it should be (expectation)"
    },
    {
        grammar: "hazu ga nai",
        grammarJp: "はずがない",
        meaning: "cannot be (impossible)"
    },
    {
        grammar: "hitsuyou ga aru",
        grammarJp: "必要がある（ひつようがある）",
        meaning: "need to; it is necessary to"
    },
    {
        grammar: "ikou kei - volitional form",
        grammarJp: "意向形 （いこうけい）",
        meaning: "volitional form​; let's do ~"
    },
    {
        grammar: "irassharu",
        grammarJp: "いらっしゃる",
        meaning: "to be; to come; to go (polite version)"
    },
    {
        grammar: "itashimasu",
        grammarJp: "いたします",
        meaning: "to do (polite form of する)"
    },
    {
        grammar: "janai ka",
        grammarJp: "じゃないか",
        meaning: "right? isn't it? let's~; confirmation"
    },
    {
        grammar: "ka dou ka",
        grammarJp: "かどうか",
        meaning: "whether or not ~"
    },
    {
        grammar: "ka shira",
        grammarJp: "かしら",
        meaning: "I wonder (feminine)"
    },
    {
        grammar: "kai",
        grammarJp: "かい",
        meaning: "turns a sentence into a yes/no question"
    },
    {
        grammar: "kamo shirenai",
        grammarJp: "かもしれない",
        meaning: "might; perhaps; indicates possibility"
    },
    {
        grammar: "kana",
        grammarJp: "かな",
        meaning: "I wonder; should I?"
    },
    {
        grammar: "kara tsukuru",
        grammarJp: "から作る（からつくる）",
        meaning: "made from; made with"
    },
    {
        grammar: "kitto",
        grammarJp: "きっと",
        meaning: "surely; undoubtedly; almost certainly; most likely"
    },
    {
        grammar: "koro / goro",
        grammarJp: "頃（ころ / ごろ）",
        meaning: "around; about; when"
    },
    {
        grammar: "koto",
        grammarJp: "こと",
        meaning: "Verb nominalizer"
    },
    {
        grammar: "koto ga aru",
        grammarJp: "ことがある",
        meaning: "there are times when"
    },
    {
        grammar: "koto ga dekiru",
        grammarJp: "ことができる",
        meaning: "can; able to"
    },
    {
        grammar: "koto ni naru",
        grammarJp: "ことになる",
        meaning: "It has been decided that..; it turns out that.."
    },
    {
        grammar: "koto ni suru",
        grammarJp: "ことにする",
        meaning: "to decide on"
    },
    {
        grammar: "ku suru",
        grammarJp: "くする",
        meaning: "to make something ~"
    },
    {
        grammar: "kyuu ni",
        grammarJp: "急に（きゅうに）",
        meaning: "quickly; immediately; hastily; suddenly; abruptly; unexpectedly ~"
    },
    {
        grammar: "made ni",
        grammarJp: "までに",
        meaning: "by; by the time; indicates time limit"
    },
    {
        grammar: "mama",
        grammarJp: "まま",
        meaning: "as it is; current state; without changing"
    },
    {
        grammar: "matawa",
        grammarJp: "または",
        meaning: "both; or; otherwise​; choice between [A] or [B]"
    },
    {
        grammar: "mitai da",
        grammarJp: "みたいだ",
        meaning: "like; similar to; resembling ~"
    },
    {
        grammar: "mitai na",
        grammarJp: "みたいな",
        meaning: "like, similar to ~"
    },
    {
        grammar: "mitai ni",
        grammarJp: "みたいに",
        meaning: "like; similar to ~"
    },
    {
        grammar: "mo",
        grammarJp: "も",
        meaning: "as many as; as much as; up to; nearly ~"
    },
    {
        grammar: "na",
        grammarJp: "な",
        meaning: "don’t ~ (order somebody to not do something)"
    },
    {
        grammar: "nado",
        grammarJp: "など",
        meaning: "such as; things like ~"
    },
    {
        grammar: "nagara",
        grammarJp: "ながら",
        meaning: "while; during; as; simultaneously"
    },
    {
        grammar: "nakanaka~nai",
        grammarJp: "なかなか～ない",
        meaning: "not easy to; struggling to; not able to ~"
    },
    {
        grammar: "nakereba ikenai",
        grammarJp: "なければいけない",
        meaning: "must do something; have to do something"
    },
    {
        grammar: "nakereba naranai",
        grammarJp: "なければならない",
        meaning: "must do something; have to do something"
    },
    {
        grammar: "nara",
        grammarJp: "なら",
        meaning: "if; in the case that ~"
    },
    {
        grammar: "nasai",
        grammarJp: "なさい",
        meaning: "do this (soft/firm command)"
    },
    {
        grammar: "nasaru",
        grammarJp: "なさる",
        meaning: "to do (honorific)"
    },
    {
        grammar: "ni ki ga tsuku",
        grammarJp: "に気がつく（にきがつく）",
        meaning: "to notice; to realize"
    },
    {
        grammar: "ni mieru",
        grammarJp: "に見える（にみえる）",
        meaning: "to look; to seem; to appear"
    },
    {
        grammar: "ni suru",
        grammarJp: "にする",
        meaning: "to make something ~"
    },
    {
        grammar: "nikui",
        grammarJp: "にくい",
        meaning: "difficult to do ~"
    },
    {
        grammar: "no naka de",
        grammarJp: "の中で（のなかで）",
        meaning: "in; among ~"
    },
    {
        grammar: "noni",
        grammarJp: "のに",
        meaning: "although, in spite of, even though ~"
    },
    {
        grammar: "noni",
        grammarJp: "のに",
        meaning: "to (do something); in order to ~"
    },
    {
        grammar: "nowa~da",
        grammarJp: "のは〜だ",
        meaning: "[A] is [B]; the reason for [A] is [B]"
    },
    {
        grammar: "o~kudasai",
        grammarJp: "お～ください",
        meaning: "please do ~ (honorific)"
    },
    {
        grammar: "o~ni naru",
        grammarJp: "お～になる",
        meaning: "to do (honorific)"
    },
    {
        grammar: "oki ni",
        grammarJp: "おきに",
        meaning: "repeated at intervals, every ~"
    },
    {
        grammar: "owaru",
        grammarJp: "終わる（おわる）",
        meaning: "to finish; to end~"
    },
    {
        grammar: "rareru",
        grammarJp: "られる",
        meaning: "potential form; ability or inability to do something"
    },
    {
        grammar: "rashii",
        grammarJp: "らしい",
        meaning: "it seems like; I heard; apparently ~"
    },
    {
        grammar: "sa",
        grammarJp: "さ",
        meaning: "-ness​ ; nominalizer for adjective"
    },
    {
        grammar: "sakki",
        grammarJp: "さっき",
        meaning: "some time ago; just now"
    },
    {
        grammar: "saserareru",
        grammarJp: "させられる",
        meaning: "causative-passive; to be made to do something"
    },
    {
        grammar: "saseru",
        grammarJp: "させる",
        meaning: "causative form; to make/let somebody do something"
    },
    {
        grammar: "sasete kudasai",
        grammarJp: "させてください",
        meaning: "please let me do"
    },
    {
        grammar: "sasuga",
        grammarJp: "さすが",
        meaning: "as one would expect; as is to be expected; even ~"
    },
    {
        grammar: "shi",
        grammarJp: "し",
        meaning: "and; and what’s more ~ (emphasis)"
    },
    {
        grammar: "sonna ni",
        grammarJp: "そんなに",
        meaning: "so much; so; like that"
    },
    {
        grammar: "sore demo",
        grammarJp: "それでも",
        meaning: "but still; and yet; even so ~"
    },
    {
        grammar: "sore ni",
        grammarJp: "それに",
        meaning: "besides; in addition; also; moreover ~"
    },
    {
        grammar: "sou da [1]",
        grammarJp: "そうだ",
        meaning: "I heard that; it is said that ~"
    },
    {
        grammar: "sou da [2]",
        grammarJp: "そうだ",
        meaning: "looks like; appears like; seeming ~"
    },
    {
        grammar: "sou ni / sou na",
        grammarJp: "そうに / そうな",
        meaning: "seems like; looks like ~"
    },
    {
        grammar: "ta bakari",
        grammarJp: "たばかり",
        meaning: "just finished; something just occurred"
    },
    {
        grammar: "ta tokoro",
        grammarJp: "たところ",
        meaning: "just finished doing, was just doing"
    },
    {
        grammar: "tadoushi & jidoushi",
        grammarJp: "他動詞 & 自動詞（たどうし & じどうし）",
        meaning: "Transitive & Intransitive Verbs"
    },
    {
        grammar: "tagaru",
        grammarJp: "たがる",
        meaning: "wants to do ~ (third person)"
    },
    {
        grammar: "tara",
        grammarJp: "たら",
        meaning: "if; after; when ~"
    },
    {
        grammar: "tara dou",
        grammarJp: "たらどう",
        meaning: "why don't you; how about ~ (used to give advice)"
    },
    {
        grammar: "tara ii desu ka",
        grammarJp: "たらいいですか",
        meaning: "what should I do?; speaker seeking instructions from listener"
    },
    {
        grammar: "te / de",
        grammarJp: "て / で",
        meaning: "conjunctive particle; so; because of [A], [B]..."
    },
    {
        grammar: "te ageru",
        grammarJp: "てあげる",
        meaning: "to do for; to do a favor"
    },
    {
        grammar: "te hoshii",
        grammarJp: "てほしい",
        meaning: "I want you to; need you to ~"
    },
    {
        grammar: "te iku",
        grammarJp: "ていく",
        meaning: "to start; to continue; to go on"
    },
    {
        grammar: "te ita",
        grammarJp: "ていた",
        meaning: "was doing something (past continuous)"
    },
    {
        grammar: "te itadakemasen ka",
        grammarJp: "ていただけませんか",
        meaning: "could you please ~"
    },
    {
        grammar: "te kureru",
        grammarJp: "てくれる",
        meaning: "to do a favor; do something for someone"
    },
    {
        grammar: "te kuru",
        grammarJp: "てくる",
        meaning: "to do… and come back; to become; to continue; to start ~"
    },
    {
        grammar: "te miru",
        grammarJp: "てみる",
        meaning: "try doing"
    },
    {
        grammar: "te morau",
        grammarJp: "てもらう",
        meaning: "to get somebody to do something"
    },
    {
        grammar: "te oku",
        grammarJp: "ておく",
        meaning: "to do something in advance"
    },
    {
        grammar: "te shimau / chau",
        grammarJp: "てしまう / ちゃう",
        meaning: "to do something by accident, to finish completely"
    },
    {
        grammar: "te sumimasen",
        grammarJp: "てすみません",
        meaning: "I’m sorry for"
    },
    {
        grammar: "te yaru",
        grammarJp: "てやる",
        meaning: "to do for; to do a favor (casual)"
    },
    {
        grammar: "te yokatta",
        grammarJp: "てよかった",
        meaning: "I’m glad that ~"
    },
    {
        grammar: "teiru tokoro",
        grammarJp: "ているところ",
        meaning: "in the process of doing"
    },
    {
        grammar: "temo",
        grammarJp: "ても",
        meaning: "even; even if; even though ~"
    },
    {
        grammar: "to",
        grammarJp: "と",
        meaning: "whenever [A] happens, [B] also happens"
    },
    {
        grammar: "to ittemo ii",
        grammarJp: "と言ってもいい（といってもいい）",
        meaning: "you could say; one might say; I'd say ~"
    },
    {
        grammar: "to iu",
        grammarJp: "という",
        meaning: "called; named; that ~"
    },
    {
        grammar: "to iu koto",
        grammarJp: "ということ",
        meaning: "convert phrase into noun"
    },
    {
        grammar: "to iwarete iru",
        grammarJp: "と言われている（といわれている）",
        meaning: "it is said that ~"
    },
    {
        grammar: "to kiita",
        grammarJp: "と聞いた（ときいた）",
        meaning: "I heard..."
    },
    {
        grammar: "to omou",
        grammarJp: "と思う（とおもう）",
        meaning: "to think…; I think…; you think…"
    },
    {
        grammar: "toka~toka",
        grammarJp: "とか～とか",
        meaning: "among other things; such as; like ~"
    },
    {
        grammar: "tokoro",
        grammarJp: "ところ",
        meaning: "just about to; on the verge of doing something"
    },
    {
        grammar: "tsuzukeru",
        grammarJp: "続ける（つづける）",
        meaning: "continue to; keen on ~"
    },
    {
        grammar: "tte",
        grammarJp: "って",
        meaning: "named; called ~"
    },
    {
        grammar: "ukemi kei",
        grammarJp: "受身形（うけみけい）",
        meaning: "passive form; passive voice"
    },
    {
        grammar: "wa~ga... wa",
        grammarJp: "は〜が… は",
        meaning: "[A] but [B]; however; comparison"
    },
    {
        grammar: "yasui",
        grammarJp: "やすい",
        meaning: "easy to; likely to; prone to; have a tendency to ~"
    },
    {
        grammar: "yatto",
        grammarJp: "やっと",
        meaning: "at last; finally; barely; narrowly ~"
    },
    {
        grammar: "yori",
        grammarJp: "より",
        meaning: "than; rather than; more than ~"
    },
    {
        grammar: "yotei da",
        grammarJp: "予定だ（よていだ）",
        meaning: "plan to, intend to"
    },
    {
        grammar: "you da",
        grammarJp: "ようだ",
        meaning: "appears; seems; looks as if ~"
    },
    {
        grammar: "you ni / you na",
        grammarJp: "ように / ような",
        meaning: "like; as; similar to ~"
    },
    {
        grammar: "you ni naru",
        grammarJp: "ようになる",
        meaning: "to reach the point that; to come to be that; to turn into ~"
    },
    {
        grammar: "you ni suru",
        grammarJp: "ようにする",
        meaning: "to try to; to make sure that ~"
    },
    {
        grammar: "you to omou",
        grammarJp: "ようと思う（ようとおもう）",
        meaning: "thinking of doing; planning to ~"
    },
    {
        grammar: "zehi",
        grammarJp: "ぜひ",
        meaning: "by all means; certainly; definitely ~"
    },
    {
        grammar: "zenzen~nai",
        grammarJp: "全然～ない（ぜんぜん～ない）",
        meaning: "(not) at all"
    },
    {
        grammar: "zurai",
        grammarJp: "づらい",
        meaning: "difficult to do ~"
    }
            ]
        };
    }
};

</script>

<style></style>