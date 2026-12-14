<template>
    <div>

    </div>
</template>

<script>
export default {
    name: 'N2Data',

    data() {
        return {
            N2KanjiDictionary: [{
                kanji: "党",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "なかま",
                kunyomiRomaji: "nakama, mura",
                meaning: "party, faction, clique"
            },
            {
                kanji: "協",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "co-, cooperation"
            },
            {
                kanji: "総",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "すべ",
                kunyomiRomaji: "sube(te), fusa",
                meaning: "general, whole, all"
            },
            {
                kanji: "区",
                onyomi: "ク",
                onyomiRomaji: "ku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ward, district"
            },
            {
                kanji: "領",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "えり",
                kunyomiRomaji: "eri",
                meaning: "jurisdiction, dominion"
            },
            {
                kanji: "県",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "か",
                kunyomiRomaji: "ka(keru)",
                meaning: "prefecture"
            },
            {
                kanji: "設",
                onyomi: "セツ",
                onyomiRomaji: "setsu",
                kunyomi: "もう",
                kunyomiRomaji: "mou(keru)",
                meaning: "establishment, provision"
            },
            {
                kanji: "保",
                onyomi: "ホ",
                onyomiRomaji: "ho, hou",
                kunyomi: "たも",
                kunyomiRomaji: "tamo(tsu)",
                meaning: "protect, guarantee, keep"
            },
            {
                kanji: "改",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "あらた",
                kunyomiRomaji: "arata(meru)",
                meaning: "reformation, change, modify"
            },
            {
                kanji: "第",
                onyomi: "ダイ",
                onyomiRomaji: "dai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "No., number"
            },
            {
                kanji: "結",
                onyomi: "ケツ",
                onyomiRomaji: "ketsu",
                kunyomi: "むす",
                kunyomiRomaji: "musu(bu), yu(u)",
                meaning: "tie, bind, contract"
            },
            {
                kanji: "派",
                onyomi: "ハ",
                onyomiRomaji: "ha",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "faction, group, party"
            },
            {
                kanji: "府",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "borough, urban prefecture, govt office"
            },
            {
                kanji: "査",
                onyomi: "サ",
                onyomiRomaji: "sa",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "investigate"
            },
            {
                kanji: "委",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "ゆだ",
                kunyomiRomaji: "yuda(neru)",
                meaning: "committee, entrust to"
            },
            {
                kanji: "軍",
                onyomi: "グン",
                onyomiRomaji: "gun",
                kunyomi: "いくさ",
                kunyomiRomaji: "ikusa",
                meaning: "army, force, troops"
            },
            {
                kanji: "案",
                onyomi: "アン",
                onyomiRomaji: "an",
                kunyomi: "つくえ",
                kunyomiRomaji: "tsukue",
                meaning: "plan, suggestion, draft"
            },
            {
                kanji: "策",
                onyomi: "サク",
                onyomiRomaji: "saku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "scheme, plan, policy"
            },
            {
                kanji: "団",
                onyomi: "ダン",
                onyomiRomaji: "dan, ton",
                kunyomi: "かたまり",
                kunyomiRomaji: "katamari, maru(i)",
                meaning: "group, association"
            },
            {
                kanji: "各",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "おのおの",
                kunyomiRomaji: "onoono",
                meaning: "each; every; either"
            },
            {
                kanji: "島",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "しま",
                kunyomiRomaji: "shima",
                meaning: "island"
            },
            {
                kanji: "革",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "かわ",
                kunyomiRomaji: "kawa",
                meaning: "leather; skin; reform; become serious"
            },
            {
                kanji: "村",
                onyomi: "ソン",
                onyomiRomaji: "son",
                kunyomi: "むら",
                kunyomiRomaji: "mura",
                meaning: "village; town"
            },
            {
                kanji: "勢",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "いきお",
                kunyomiRomaji: "ikio(i)",
                meaning: "forces; energy; military strength"
            },
            {
                kanji: "減",
                onyomi: "ゲン",
                onyomiRomaji: "gen",
                kunyomi: "へ",
                kunyomiRomaji: "he(ru)",
                meaning: "dwindle; decrease; reduce"
            },
            {
                kanji: "再",
                onyomi: "サイ",
                onyomiRomaji: "sai, sa",
                kunyomi: "ふたた",
                kunyomiRomaji: "futata(bi)",
                meaning: "again, twice, second time"
            },
            {
                kanji: "税",
                onyomi: "ゼイ",
                onyomiRomaji: "zei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "tax; duty"
            },
            {
                kanji: "営",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "いとな",
                kunyomiRomaji: "itona(mu)",
                meaning: "occupation; camp; perform; build; conduct (business)"
            },
            {
                kanji: "比",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "くら",
                kunyomiRomaji: "kura(beru)",
                meaning: "compare; race; ratio"
            },
            {
                kanji: "防",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "ふせ",
                kunyomiRomaji: "fuse(gu)",
                meaning: "ward off; defend; protect; resist"
            },
            {
                kanji: "補",
                onyomi: "ホ",
                onyomiRomaji: "ho",
                kunyomi: "おぎな",
                kunyomiRomaji: "ogina(u)",
                meaning: "supplement; supply; offset; compensate"
            },
            {
                kanji: "境",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "さかい",
                kunyomiRomaji: "sakai",
                meaning: "boundary, border, region"
            },
            {
                kanji: "導",
                onyomi: "ドウ",
                onyomiRomaji: "dou",
                kunyomi: "みちび",
                kunyomiRomaji: "michibi(ku)",
                meaning: "guidance; leading; conduct; usher"
            },
            {
                kanji: "副",
                onyomi: "フク",
                onyomiRomaji: "fuku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "vice-; assistant; aide; duplicate; copy"
            },
            {
                kanji: "算",
                onyomi: "サン",
                onyomiRomaji: "san",
                kunyomi: "そろ",
                kunyomiRomaji: "soro",
                meaning: "calculate; divining; number; probability"
            },
            {
                kanji: "輸",
                onyomi: "ユ",
                onyomiRomaji: "yu, shu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "transport, send, be inferior"
            },
            {
                kanji: "述",
                onyomi: "ジュツ",
                onyomiRomaji: "jutsu",
                kunyomi: "の",
                kunyomiRomaji: "no(beru)",
                meaning: "mention; state; speak"
            },
            {
                kanji: "線",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "すじ",
                kunyomiRomaji: "suji",
                meaning: "line; track"
            },
            {
                kanji: "農",
                onyomi: "ノウ",
                onyomiRomaji: "nou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "agriculture; farmers"
            },
            {
                kanji: "州",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "す",
                kunyomiRomaji: "su",
                meaning: "state; province"
            },
            {
                kanji: "武",
                onyomi: "ブ",
                onyomiRomaji: "bu, mu",
                kunyomi: "たけ",
                kunyomiRomaji: "take(shi)",
                meaning: "warrior; military; chivalry; arms"
            },
            {
                kanji: "象",
                onyomi: "ショウ",
                onyomiRomaji: "shou, zou",
                kunyomi: "かたど",
                kunyomiRomaji: "katado(ru)",
                meaning: "elephant; pattern after; image; shape"
            },
            {
                kanji: "域",
                onyomi: "イキ",
                onyomiRomaji: "iki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "range; region; limits; stage; level"
            },
            {
                kanji: "額",
                onyomi: "ガク",
                onyomiRomaji: "gaku",
                kunyomi: "ひたい",
                kunyomiRomaji: "hitai",
                meaning: "forehead; tablet; framed picture; sum; amount; volume"
            },
            {
                kanji: "欧",
                onyomi: "オウ",
                onyomiRomaji: "ou",
                kunyomi: "うた",
                kunyomiRomaji: "uta(u), ha(ku)",
                meaning: "Europe"
            },
            {
                kanji: "担",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "かつ",
                kunyomiRomaji: "katsu(gu), nina(u)",
                meaning: "shouldering; carry; raise; bear"
            },
            {
                kanji: "準",
                onyomi: "ジュン",
                onyomiRomaji: "jun",
                kunyomi: "じゅん",
                kunyomiRomaji: "jun(jiru), nazora(eru)",
                meaning: "semi-; correspond to; imitate"
            },
            {
                kanji: "賞",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "ほ",
                kunyomiRomaji: "ho(meru)",
                meaning: "prize; reward; praise"
            },
            {
                kanji: "辺",
                onyomi: "ヘン",
                onyomiRomaji: "hen",
                kunyomi: "あた",
                kunyomiRomaji: "ata(ri), hoto(ri)",
                meaning: "environs; boundary; border; vicinity"
            },
            {
                kanji: "造",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "つく",
                kunyomiRomaji: "tsuku(ru)",
                meaning: "create; make; structure; physique"
            },
            {
                kanji: "被",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "こうむ",
                kunyomiRomaji: "koumu(ru), kabu(ru)",
                meaning: "incur; cover; shelter; wear; put on"
            },
            {
                kanji: "技",
                onyomi: "ギ",
                onyomiRomaji: "gi",
                kunyomi: "わざ",
                kunyomiRomaji: "waza",
                meaning: "skill; art; craft; ability; vocation; arts"
            },
            {
                kanji: "低",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "ひく",
                kunyomiRomaji: "hiku(i)",
                meaning: "lower; short; humble"
            },
            {
                kanji: "復",
                onyomi: "フク",
                onyomiRomaji: "fuku",
                kunyomi: "また",
                kunyomiRomaji: "mata",
                meaning: "restore, return to, revert"
            },
            {
                kanji: "移",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "うつ",
                kunyomiRomaji: "utsu(ru)",
                meaning: "shift, move, change"
            },
            {
                kanji: "個",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "individual; counter for articles"
            },
            {
                kanji: "門",
                onyomi: "モン",
                onyomiRomaji: "mon",
                kunyomi: "かど",
                kunyomiRomaji: "kado, to",
                meaning: "gate"
            },
            {
                kanji: "課",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "chapter, lesson, section, department"
            },
            {
                kanji: "脳",
                onyomi: "ノウ",
                onyomiRomaji: "nou",
                kunyomi: "のうずる",
                kunyomiRomaji: "nouzuru",
                meaning: "brain; memory"
            },

            {
                kanji: "極",
                onyomi: "キョク",
                onyomiRomaji: "kyoku, goku",
                kunyomi: "きわ",
                kunyomiRomaji: "kiwa(meru)",
                meaning: "poles; settlement; conclusion; end"
            },
            {
                kanji: "含",
                onyomi: "ガン",
                onyomiRomaji: "gan",
                kunyomi: "ふく",
                kunyomiRomaji: "fuku(mu)",
                meaning: "contain; include"
            },
            {
                kanji: "蔵",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "くら",
                kunyomiRomaji: "kura",
                meaning: "storehouse; hide; own; have; possess"
            },
            {
                kanji: "量",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "はか",
                kunyomiRomaji: "haka(ru)",
                meaning: "quantity; measure; weight; amount"
            },
            {
                kanji: "型",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "かた",
                kunyomiRomaji: "kata",
                meaning: "type; model"
            },
            {
                kanji: "況",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "まし",
                kunyomiRomaji: "mashi(te)",
                meaning: "condition; situation"
            },
            {
                kanji: "針",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "はり",
                kunyomiRomaji: "hari",
                meaning: "needle; pin; staple; stinger"
            },
            {
                kanji: "専",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "もっぱ",
                kunyomiRomaji: "moppa(ra)",
                meaning: "specialty; exclusive; mainly; solely"
            },
            {
                kanji: "谷",
                onyomi: "コク",
                onyomiRomaji: "koku",
                kunyomi: "たに",
                kunyomiRomaji: "tani, kiwa(maru)",
                meaning: "valley"
            },
            {
                kanji: "史",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "history; chronicle"
            },
            {
                kanji: "階",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "きざはし",
                kunyomiRomaji: "kizahashi",
                meaning: "stair; counter for building story"
            },
            {
                kanji: "管",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "くだ",
                kunyomiRomaji: "kuda",
                meaning: "pipe; tube; wind instrument; control; jurisdiction"
            },
            {
                kanji: "兵",
                onyomi: "ヘイ",
                onyomiRomaji: "hei, hyou",
                kunyomi: "つわもの",
                kunyomiRomaji: "tsuwamono",
                meaning: "soldier; private; troops; army"
            },
            {
                kanji: "接",
                onyomi: "セツ",
                onyomiRomaji: "setsu",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(gu)",
                meaning: "touch; contact; adjoin; piece together"
            },
            {
                kanji: "細",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "ほそ",
                kunyomiRomaji: "hoso(i), koma(kai)",
                meaning: "slender; narrow; detailed; precise"
            },
            {
                kanji: "効",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "き",
                kunyomiRomaji: "ki(ku)",
                meaning: "merit; efficacy; efficiency; benefit"
            },
            {
                kanji: "丸",
                onyomi: "ガン",
                onyomiRomaji: "gan",
                kunyomi: "まる",
                kunyomiRomaji: "maru, maru(i)",
                meaning: "round; full (month); perfection"
            },
            {
                kanji: "湾",
                onyomi: "ワン",
                onyomiRomaji: "wan",
                kunyomi: "いりえ",
                kunyomiRomaji: "irie",
                meaning: "gulf; bay; inlet"
            },
            {
                kanji: "録",
                onyomi: "ロク",
                onyomiRomaji: "roku",
                kunyomi: "と",
                kunyomiRomaji: "to(ru)",
                meaning: "record"
            },
            {
                kanji: "省",
                onyomi: "セイ",
                onyomiRomaji: "sei, shou",
                kunyomi: "かえり",
                kunyomiRomaji: "kaeri(miru), habu(ku)",
                meaning: "focus; government ministry; conserve"
            },
            {
                kanji: "旧",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "ふる",
                kunyomiRomaji: "furu(i), moto",
                meaning: "old times; old things; former; ex-"
            },
            {
                kanji: "橋",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "はし",
                kunyomiRomaji: "hashi",
                meaning: "bridge"
            },
            {
                kanji: "岸",
                onyomi: "ガン",
                onyomiRomaji: "gan",
                kunyomi: "きし",
                kunyomiRomaji: "kishi",
                meaning: "beach"
            },
            {
                kanji: "周",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "まわ",
                kunyomiRomaji: "mawa(ri)",
                meaning: "circumference; circuit; lap"
            },
            {
                kanji: "材",
                onyomi: "ザイ",
                onyomiRomaji: "zai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "lumber, log, timber, wood"
            },
            {
                kanji: "戸",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "と",
                kunyomiRomaji: "to",
                meaning: "door; counter for houses"
            },
            {
                kanji: "央",
                onyomi: "オウ",
                onyomiRomaji: "ou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "center; middle"
            },
            {
                kanji: "券",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ticket"
            },
            {
                kanji: "編",
                onyomi: "ヘン",
                onyomiRomaji: "hen",
                kunyomi: "あ",
                kunyomiRomaji: "a(mu)",
                meaning: "compilation; knit; braid; twist; editing"
            },
            {
                kanji: "捜",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "さが",
                kunyomiRomaji: "saga(su)",
                meaning: "search; look for; locate"
            },

            {
                kanji: "竹",
                onyomi: "チク",
                onyomiRomaji: "chiku",
                kunyomi: "たけ",
                kunyomiRomaji: "take",
                meaning: "bamboo"
            },
            {
                kanji: "超",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "こ",
                kunyomiRomaji: "ko(eru)",
                meaning: "transcend; super-; ultra-"
            },
            {
                kanji: "並",
                onyomi: "ヘイ",
                onyomiRomaji: "hei",
                kunyomi: "な",
                kunyomiRomaji: "na(mi), nami, nara(beru)",
                meaning: "row, and, besides"
            },
            {
                kanji: "療",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "heal; cure"
            },
            {
                kanji: "採",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "と",
                kunyomiRomaji: "to(ru)",
                meaning: "pick; take; fetch; take up"
            },
            {
                kanji: "森",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "もり",
                kunyomiRomaji: "mori",
                meaning: "forest, woods"
            },
            {
                kanji: "競",
                onyomi: "キョウ",
                onyomiRomaji: "kyou, kei",
                kunyomi: "きそ",
                kunyomiRomaji: "kiso(u), se(ru)",
                meaning: "compete with; bid; contest; race"
            },
            {
                kanji: "介",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "jammed in; shellfish; mediate"
            },
            {
                kanji: "根",
                onyomi: "コン",
                onyomiRomaji: "kon",
                kunyomi: "ね",
                kunyomiRomaji: "ne",
                meaning: "root; radical"
            },
            {
                kanji: "販",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "marketing, sell, trade"
            },
            {
                kanji: "歴",
                onyomi: "レキ",
                onyomiRomaji: "reki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "curriculum; continuation; passage of time"
            },
            {
                kanji: "将",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "まさ",
                kunyomiRomaji: "masa(ni), hata",
                meaning: "leader; commander; general; admiral"
            },
            {
                kanji: "幅",
                onyomi: "フク",
                onyomiRomaji: "fuku",
                kunyomi: "はば",
                kunyomiRomaji: "haba",
                meaning: "hanging scroll; width"
            },
            {
                kanji: "般",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "carrier; carry; all; general; sort; kind"
            },
            {
                kanji: "貿",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "trade; exchange"
            },
            {
                kanji: "講",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "lecture; club; association"
            },
            {
                kanji: "林",
                onyomi: "リン",
                onyomiRomaji: "rin",
                kunyomi: "はやし",
                kunyomiRomaji: "hayashi",
                meaning: "grove; forest"
            },
            {
                kanji: "装",
                onyomi: "ソウ",
                onyomiRomaji: "sou, shou",
                kunyomi: "よそお",
                kunyomiRomaji: "yosoo(u)",
                meaning: "attire; dress; pretend; disguise"
            },
            {
                kanji: "諸",
                onyomi: "ショ",
                onyomiRomaji: "sho",
                kunyomi: "もろ",
                kunyomiRomaji: "moro",
                meaning: "various; many; several; together"
            },
            {
                kanji: "劇",
                onyomi: "ゲキ",
                onyomiRomaji: "geki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "drama; play"
            },
            {
                kanji: "河",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "かわ",
                kunyomiRomaji: "kawa",
                meaning: "river"
            },
            {
                kanji: "航",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "navigate; sail; cruise; fly"
            },
            {
                kanji: "鉄",
                onyomi: "テツ",
                onyomiRomaji: "tetsu",
                kunyomi: "くろがね",
                kunyomiRomaji: "kurogane",
                meaning: "iron"
            },
            {
                kanji: "児",
                onyomi: "ジ",
                onyomiRomaji: "ji",
                kunyomi: "こ",
                kunyomiRomaji: "ko",
                meaning: "newborn babe; child"
            },
            {
                kanji: "禁",
                onyomi: "キン",
                onyomiRomaji: "kin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "prohibition; ban; forbid"
            },
            {
                kanji: "印",
                onyomi: "イン",
                onyomiRomaji: "in",
                kunyomi: "しるし",
                kunyomiRomaji: "shirushi",
                meaning: "stamp; seal; mark; symbol; trademark"
            },
            {
                kanji: "逆",
                onyomi: "ギャク",
                onyomiRomaji: "gyaku",
                kunyomi: "さか",
                kunyomiRomaji: "saka(rau)",
                meaning: "inverted; reverse; opposite"
            },
            {
                kanji: "換",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "か",
                kunyomiRomaji: "ka(eru)",
                meaning: "interchange; period; change; convert; replace; renew"
            },
            {
                kanji: "久",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu, ku",
                kunyomi: "ひさ",
                kunyomiRomaji: "hisa(shii)",
                meaning: "long time; old story"
            },
            {
                kanji: "短",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "みじか",
                kunyomiRomaji: "mijika(i)",
                meaning: "short; fault; defect; weak point"
            },

            {
                kanji: "油",
                onyomi: "ユ",
                onyomiRomaji: "yu",
                kunyomi: "あぶら",
                kunyomiRomaji: "abura",
                meaning: "oil; fat"
            },
            {
                kanji: "暴",
                onyomi: "ボウ",
                onyomiRomaji: "bou, baku",
                kunyomi: "あば",
                kunyomiRomaji: "aba(ku)",
                meaning: "outburst; force; violence"
            },
            {
                kanji: "輪",
                onyomi: "リン",
                onyomiRomaji: "rin",
                kunyomi: "わ",
                kunyomiRomaji: "wa",
                meaning: "wheel; ring; circle; link; loop; counter for wheels and flowers"
            },
            {
                kanji: "占",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "し",
                kunyomiRomaji: "shi(meru), urana(u)",
                meaning: "fortune-telling; divining; forecasting"
            },
            {
                kanji: "植",
                onyomi: "ショク",
                onyomiRomaji: "shoku",
                kunyomi: "う",
                kunyomiRomaji: "u(eru)",
                meaning: "plant"
            },
            {
                kanji: "清",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "きよ",
                kunyomiRomaji: "kiyo(i)",
                meaning: "pure; purify; cleanse"
            },
            {
                kanji: "倍",
                onyomi: "バイ",
                onyomiRomaji: "bai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "double; twice; times; fold"
            },
            {
                kanji: "均",
                onyomi: "キン",
                onyomiRomaji: "kin",
                kunyomi: "なら",
                kunyomiRomaji: "nara(su)",
                meaning: "level; average"
            },
            {
                kanji: "億",
                onyomi: "オク",
                onyomiRomaji: "oku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "hundred million; 10**8"
            },
            {
                kanji: "圧",
                onyomi: "アツ",
                onyomiRomaji: "atsu",
                kunyomi: "お",
                kunyomiRomaji: "o(su)",
                meaning: "pressure; push; overwhelm; oppress"
            },
            {
                kanji: "芸",
                onyomi: "ゲイ",
                onyomiRomaji: "gei",
                kunyomi: "う",
                kunyomiRomaji: "u(eru), nori, waza",
                meaning: "technique; art; craft; performance; acting"
            },
            {
                kanji: "署",
                onyomi: "ショ",
                onyomiRomaji: "sho",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "signature; govt office; police station"
            },
            {
                kanji: "伸",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "の",
                kunyomiRomaji: "no(biru)",
                meaning: "expand; stretch; extend"
            },
            {
                kanji: "停",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "と",
                kunyomiRomaji: "to(meru)",
                meaning: "halt; stopping"
            },
            {
                kanji: "爆",
                onyomi: "バク",
                onyomiRomaji: "baku",
                kunyomi: "は",
                kunyomiRomaji: "ha(zeru)",
                meaning: "bomb; burst open"
            },
            {
                kanji: "陸",
                onyomi: "リク",
                onyomiRomaji: "riku, roku",
                kunyomi: "おか",
                kunyomiRomaji: "oka",
                meaning: "land; six"
            },
            {
                kanji: "玉",
                onyomi: "ギョク",
                onyomiRomaji: "gyoku",
                kunyomi: "たま",
                kunyomiRomaji: "tama",
                meaning: "jewel; ball"
            },
            {
                kanji: "波",
                onyomi: "ハ",
                onyomiRomaji: "ha",
                kunyomi: "なみ",
                kunyomiRomaji: "nami",
                meaning: "waves; billows"
            },
            {
                kanji: "帯",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "お",
                kunyomiRomaji: "o(biru)",
                meaning: "sash; belt; obi; zone; region"
            },
            {
                kanji: "延",
                onyomi: "エン",
                onyomiRomaji: "en",
                kunyomi: "の",
                kunyomiRomaji: "no(biru)",
                meaning: "prolong; stretching"
            },
            {
                kanji: "羽",
                onyomi: "ウ",
                onyomiRomaji: "u",
                kunyomi: "は",
                kunyomiRomaji: "ha, wa, hane",
                meaning: "feathers; counter for birds, rabbits"
            },
            {
                kanji: "固",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "かた",
                kunyomiRomaji: "kata(meru)",
                meaning: "harden; set; clot; curdle"
            },
            {
                kanji: "則",
                onyomi: "ソク",
                onyomiRomaji: "soku",
                kunyomi: "のっと",
                kunyomiRomaji: "notto(ru)",
                meaning: "rule; follow; based on"
            },
            {
                kanji: "乱",
                onyomi: "ラン",
                onyomiRomaji: "ran",
                kunyomi: "みだ",
                kunyomiRomaji: "mida(reru)",
                meaning: "riot; war; disorder; disturb"
            },
            {
                kanji: "普",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "あまね",
                kunyomiRomaji: "amane(ku)",
                meaning: "universal; generally"
            },
            {
                kanji: "測",
                onyomi: "ソク",
                onyomiRomaji: "soku",
                kunyomi: "はか",
                kunyomiRomaji: "haka(ru)",
                meaning: "fathom; plan; scheme; measure"
            },
            {
                kanji: "豊",
                onyomi: "ホウ",
                onyomiRomaji: "hou, bu",
                kunyomi: "ゆた",
                kunyomiRomaji: "yuta(ka), toyo",
                meaning: "bountiful; excellent; rich"
            },
            {
                kanji: "厚",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "あつ",
                kunyomiRomaji: "atsu(i)",
                meaning: "thick; heavy; rich"
            },
            {
                kanji: "齢",
                onyomi: "レイ",
                onyomiRomaji: "rei",
                kunyomi: "よわい",
                kunyomiRomaji: "yowai, toshi",
                meaning: "age"
            },
            {
                kanji: "囲",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "かこ",
                kunyomiRomaji: "kako(mu)",
                meaning: "surround; enclosure; preserve; keep"
            },

            {
                kanji: "卒",
                onyomi: "ソツ",
                onyomiRomaji: "sotsu",
                kunyomi: "そっ",
                kunyomiRomaji: "so(ssuru)",
                meaning: "graduate; soldier; private; die"
            },
            {
                kanji: "略",
                onyomi: "リャク",
                onyomiRomaji: "ryaku",
                kunyomi: "ほぼ",
                kunyomiRomaji: "hobo",
                meaning: "abbreviation; omission; outline; shorten"
            },
            {
                kanji: "承",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "うけたまわ",
                kunyomiRomaji: "uketamawa(ru)",
                meaning: "hear; listen to; be informed; receive"
            },
            {
                kanji: "順",
                onyomi: "ジュン",
                onyomiRomaji: "jun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "obey; order; turn; occasion"
            },
            {
                kanji: "岩",
                onyomi: "ガン",
                onyomiRomaji: "gan",
                kunyomi: "いわ",
                kunyomiRomaji: "iwa",
                meaning: "boulder; rock; cliff"
            },
            {
                kanji: "練",
                onyomi: "レン",
                onyomiRomaji: "ren",
                kunyomi: "ね",
                kunyomiRomaji: "ne(ru)",
                meaning: "practice, gloss, train, drill, polish, refine"
            },
            {
                kanji: "軽",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "かる",
                kunyomiRomaji: "karu(i)",
                meaning: "lightly; trifling; unimportant"
            },
            {
                kanji: "了",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "complete; finish"
            },
            {
                kanji: "庁",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "やくしょ",
                kunyomiRomaji: "yakusho",
                meaning: "government office"
            },
            {
                kanji: "城",
                onyomi: "ジョウ",
                onyomiRomaji: "jou, sei",
                kunyomi: "しろ",
                kunyomiRomaji: "shiro",
                meaning: "castle"
            },
            {
                kanji: "患",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "わずら",
                kunyomiRomaji: "wazura(u)",
                meaning: "afflicted; disease; suffer from; be ill"
            },
            {
                kanji: "層",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "stratum; social class; layer; story; floor"
            },
            {
                kanji: "版",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "printing block; edition; impression; label"
            },
            {
                kanji: "令",
                onyomi: "レイ",
                onyomiRomaji: "rei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "orders; command; decree"
            },
            {
                kanji: "角",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "かど",
                kunyomiRomaji: "kado, tsuno",
                meaning: "angle; corner; square"
            },
            {
                kanji: "絡",
                onyomi: "ラク",
                onyomiRomaji: "raku",
                kunyomi: "から",
                kunyomiRomaji: "kara(mu)",
                meaning: "entwine; coil around; get caught in"
            },
            {
                kanji: "損",
                onyomi: "ソン",
                onyomiRomaji: "son",
                kunyomi: "そこ",
                kunyomiRomaji: "soko(nau)",
                meaning: "damage; loss; disadvantage; hurt; injure"
            },
            {
                kanji: "募",
                onyomi: "ボ",
                onyomiRomaji: "bo",
                kunyomi: "つの",
                kunyomiRomaji: "tsuno(ru)",
                meaning: "recruit; campaign"
            },
            {
                kanji: "裏",
                onyomi: "リ",
                onyomiRomaji: "ri",
                kunyomi: "うら",
                kunyomiRomaji: "ura",
                meaning: "back; reverse; inside; rear"
            },
            {
                kanji: "仏",
                onyomi: "ブツ",
                onyomiRomaji: "butsu",
                kunyomi: "ほとけ",
                kunyomiRomaji: "hotoke",
                meaning: "Buddha, the dead, France"
            },
            {
                kanji: "績",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "exploits; achievements"
            },
            {
                kanji: "築",
                onyomi: "チク",
                onyomiRomaji: "chiku",
                kunyomi: "きず",
                kunyomiRomaji: "kizu(ku)",
                meaning: "fabricate; build; construct"
            },
            {
                kanji: "貨",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "たから",
                kunyomiRomaji: "takara",
                meaning: "freight; goods; property"
            },
            {
                kanji: "混",
                onyomi: "コン",
                onyomiRomaji: "kon",
                kunyomi: "ま",
                kunyomiRomaji: "ma(jiru)",
                meaning: "mix; blend; confuse"
            },
            {
                kanji: "昇",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "のぼ",
                kunyomiRomaji: "nobo(ru)",
                meaning: "rise up"
            },
            {
                kanji: "池",
                onyomi: "チ",
                onyomiRomaji: "chi",
                kunyomi: "いけ",
                kunyomiRomaji: "ike",
                meaning: "pond; pool; reservoir"
            },
            {
                kanji: "血",
                onyomi: "ケツ",
                onyomiRomaji: "ketsu",
                kunyomi: "ち",
                kunyomiRomaji: "chi",
                meaning: "blood"
            },
            {
                kanji: "温",
                onyomi: "オン",
                onyomiRomaji: "on",
                kunyomi: "あたた",
                kunyomiRomaji: "atata(kai), nuku",
                meaning: "warm"
            },
            {
                kanji: "季",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "seasons"
            },
            {
                kanji: "星",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "ほし",
                kunyomiRomaji: "hoshi",
                meaning: "star"
            },

            {
                kanji: "永",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "なが",
                kunyomiRomaji: "naga(i)",
                meaning: "eternity; long; lengthy"
            },
            {
                kanji: "著",
                onyomi: "チョ",
                onyomiRomaji: "cho, chaku",
                kunyomi: "あらわ",
                kunyomiRomaji: "arawa(su), ichijiru(shii)",
                meaning: "renowned; publish; write"
            },
            {
                kanji: "誌",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "document; records"
            },
            {
                kanji: "庫",
                onyomi: "コ",
                onyomiRomaji: "ko, ku",
                kunyomi: "くら",
                kunyomiRomaji: "kura",
                meaning: "warehouse; storehouse"
            },
            {
                kanji: "刊",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "publish; carve; engrave"
            },
            {
                kanji: "像",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "statue; picture; image; figure"
            },
            {
                kanji: "香",
                onyomi: "コウ",
                onyomiRomaji: "kou, kyou",
                kunyomi: "かお",
                kunyomiRomaji: "kao(ri)",
                meaning: "incense; smell; perfume"
            },
            {
                kanji: "坂",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "さか",
                kunyomiRomaji: "saka",
                meaning: "slope; incline; hill"
            },
            {
                kanji: "底",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "そこ",
                kunyomiRomaji: "soko",
                meaning: "bottom; sole; depth; bottom price"
            },
            {
                kanji: "布",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "ぬの",
                kunyomiRomaji: "nuno, shi(ku)",
                meaning: "linen; cloth; spread; distribute"
            },
            {
                kanji: "寺",
                onyomi: "ジ",
                onyomiRomaji: "ji",
                kunyomi: "てら",
                kunyomiRomaji: "tera",
                meaning: "Buddhist temple"
            },
            {
                kanji: "宇",
                onyomi: "ウ",
                onyomiRomaji: "u",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "eaves; roof; house; heaven"
            },
            {
                kanji: "巨",
                onyomi: "キョ",
                onyomiRomaji: "kyo",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "gigantic; big; large; great"
            },
            {
                kanji: "震",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "ふる",
                kunyomiRomaji: "furu(u)",
                meaning: "quake; shake; tremble; quiver"
            },
            {
                kanji: "希",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "まれ",
                kunyomiRomaji: "mare, koinega(u)",
                meaning: "hope; beg; request; pray"
            },
            {
                kanji: "触",
                onyomi: "ショク",
                onyomiRomaji: "shoku",
                kunyomi: "ふ",
                kunyomiRomaji: "fu(reru), sawa(ru)",
                meaning: "contact; touch; feel; hit; proclaim; announce"
            },
            {
                kanji: "依",
                onyomi: "イ",
                onyomiRomaji: "i, e",
                kunyomi: "よ",
                kunyomiRomaji: "yo(ru)",
                meaning: "reliant; depend on; consequently; therefore; due to"
            },
            {
                kanji: "籍",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "enroll; register; membership"
            },
            {
                kanji: "汚",
                onyomi: "オ",
                onyomiRomaji: "o",
                kunyomi: "よご",
                kunyomiRomaji: "yogo(su), kitana(i), kega(su)",
                meaning: "dirty; pollute; disgrace; defile"
            },
            {
                kanji: "枚",
                onyomi: "マイ",
                onyomiRomaji: "mai, bai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "sheet of...; counter for flat thin objects"
            },
            {
                kanji: "複",
                onyomi: "フク",
                onyomiRomaji: "fuku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "duplicate; double; compound; multiple"
            },
            {
                kanji: "郵",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "mail; stagecoach stop"
            },
            {
                kanji: "仲",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "なか",
                kunyomiRomaji: "naka",
                meaning: "go-between; relationship"
            },
            {
                kanji: "栄",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "さか",
                kunyomiRomaji: "saka(eru)",
                meaning: "flourish; prosperity; honor"
            },
            {
                kanji: "札",
                onyomi: "サツ",
                onyomiRomaji: "satsu",
                kunyomi: "ふだ",
                kunyomiRomaji: "fuda",
                meaning: "ticket; paper money; banknote; note"
            },
            {
                kanji: "板",
                onyomi: "ハン",
                onyomiRomaji: "han, ban",
                kunyomi: "いた",
                kunyomiRomaji: "ita",
                meaning: "plank; board; plate; stage"
            },
            {
                kanji: "骨",
                onyomi: "コツ",
                onyomiRomaji: "kotsu",
                kunyomi: "ほね",
                kunyomiRomaji: "hone",
                meaning: "skeleton; bone; remains; frame"
            },
            {
                kanji: "傾",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "かたむ",
                kunyomiRomaji: "katamu(ku)",
                meaning: "lean; incline; tilt; trend; bias"
            },
            {
                kanji: "届",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "とど",
                kunyomiRomaji: "todo(keru)",
                meaning: "deliver; reach; arrive; report"
            },
            {
                kanji: "巻",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "ま",
                kunyomiRomaji: "ma(ku), maki",
                meaning: "scroll; volume; book; part; roll up; wind up; coil; counter for texts (or book scrolls)"
            },

            {
                kanji: "燃",
                onyomi: "ネン",
                onyomiRomaji: "nen",
                kunyomi: "も",
                kunyomiRomaji: "mo(eru)",
                meaning: "burn; blaze; glow"
            },
            {
                kanji: "跡",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "あと",
                kunyomiRomaji: "ato",
                meaning: "tracks; mark; print; impression"
            },
            {
                kanji: "包",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "つつ",
                kunyomiRomaji: "tsutsu(mu), kuru(mu)",
                meaning: "wrap; pack up; cover; conceal"
            },
            {
                kanji: "駐",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "stop-over; reside in; resident"
            },
            {
                kanji: "弱",
                onyomi: "ジャク",
                onyomiRomaji: "jaku",
                kunyomi: "よわ",
                kunyomiRomaji: "yowa(i)",
                meaning: "weak; frail"
            },
            {
                kanji: "紹",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "introduce; inherit; help"
            },
            {
                kanji: "雇",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "やと",
                kunyomiRomaji: "yato(u)",
                meaning: "employ; hire"
            },
            {
                kanji: "替",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "か",
                kunyomiRomaji: "ka(waru)",
                meaning: "exchange, spare, substitute"
            },
            {
                kanji: "預",
                onyomi: "ヨ",
                onyomiRomaji: "yo",
                kunyomi: "あず",
                kunyomiRomaji: "azu(keru)",
                meaning: "deposit; custody; leave with; entrust to"
            },
            {
                kanji: "焼",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "や",
                kunyomiRomaji: "ya(ku)",
                meaning: "bake; burning"
            },
            {
                kanji: "簡",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "ふだ",
                kunyomiRomaji: "fuda, era(bu)",
                meaning: "simplicity; brevity"
            },
            {
                kanji: "章",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "badge; chapter; composition; poem"
            },
            {
                kanji: "臓",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "はらわた",
                kunyomiRomaji: "harawata",
                meaning: "entrails; viscera; bowels"
            },
            {
                kanji: "律",
                onyomi: "リツ",
                onyomiRomaji: "ritsu, richi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "rhythm; law; regulation; control"
            },
            {
                kanji: "贈",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "おく",
                kunyomiRomaji: "oku(ru)",
                meaning: "presents; send; give to; award to"
            },
            {
                kanji: "照",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "て",
                kunyomiRomaji: "te(ru)",
                meaning: "illuminate; shine; compare"
            },
            {
                kanji: "薄",
                onyomi: "ハク",
                onyomiRomaji: "haku",
                kunyomi: "うす",
                kunyomiRomaji: "usu(i)",
                meaning: "dilute; thin; weak (tea)"
            },
            {
                kanji: "群",
                onyomi: "グン",
                onyomiRomaji: "gun",
                kunyomi: "む",
                kunyomiRomaji: "mu(reru), mura(garu)",
                meaning: "flock; group; crowd; herd"
            },
            {
                kanji: "秒",
                onyomi: "ビョウ",
                onyomiRomaji: "byou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "second"
            },
            {
                kanji: "奥",
                onyomi: "オウ",
                onyomiRomaji: "ou",
                kunyomi: "おく",
                kunyomiRomaji: "oku",
                meaning: "heart; interior"
            },
            {
                kanji: "詰",
                onyomi: "キツ",
                onyomiRomaji: "kitsu",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(meru)",
                meaning: "packed; close; rebuke; blame"
            },
            {
                kanji: "双",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "ふた",
                kunyomiRomaji: "futa",
                meaning: "pair; set; comparison; counter for pairs"
            },
            {
                kanji: "刺",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "さ",
                kunyomiRomaji: "sa(su), toge",
                meaning: "thorn, pierce, stab, prick, sting"
            },
            {
                kanji: "純",
                onyomi: "ジュン",
                onyomiRomaji: "jun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "genuine; purity; innocence"
            },
            {
                kanji: "翌",
                onyomi: "ヨク",
                onyomiRomaji: "yoku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "the following; next"
            },
            {
                kanji: "快",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "こころよ",
                kunyomiRomaji: "kokoroyo(i)",
                meaning: "cheerful; pleasant; agreeable; comfortable"
            },
            {
                kanji: "片",
                onyomi: "ヘン",
                onyomiRomaji: "hen",
                kunyomi: "かた",
                kunyomiRomaji: "kata",
                meaning: "one-sided; piece"
            },
            {
                kanji: "敬",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "うやま",
                kunyomiRomaji: "uyama(u)",
                meaning: "awe; respect; honor; revere"
            },
            {
                kanji: "悩",
                onyomi: "ノウ",
                onyomiRomaji: "nou",
                kunyomi: "なや",
                kunyomiRomaji: "naya(mu)",
                meaning: "trouble; worry; in pain; distress; illness"
            },
            {
                kanji: "泉",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "いずみ",
                kunyomiRomaji: "izumi",
                meaning: "spring; fountain"
            },

            {
                kanji: "皮",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "かわ",
                kunyomiRomaji: "kawa",
                meaning: "skin; hide; leather"
            },
            {
                kanji: "漁",
                onyomi: "ギョ",
                onyomiRomaji: "gyo, ryou",
                kunyomi: "あさ",
                kunyomiRomaji: "asa(ru)",
                meaning: "fishing; fishery"
            },
            {
                kanji: "荒",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "あら",
                kunyomiRomaji: "ara(i), a(reru)",
                meaning: "rough; wild"
            },
            {
                kanji: "貯",
                onyomi: "チョ",
                onyomiRomaji: "cho",
                kunyomi: "た",
                kunyomiRomaji: "ta(meru)",
                meaning: "savings; store"
            },
            {
                kanji: "硬",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "かた",
                kunyomiRomaji: "kata(i)",
                meaning: "stiff; hard"
            },
            {
                kanji: "埋",
                onyomi: "マイ",
                onyomiRomaji: "mai",
                kunyomi: "う",
                kunyomiRomaji: "u(meru)",
                meaning: "bury; be filled up; embedded"
            },
            {
                kanji: "柱",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "はしら",
                kunyomiRomaji: "hashira",
                meaning: "pillar; post; cylinder; support"
            },
            {
                kanji: "祭",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "まつり",
                kunyomiRomaji: "matsuri",
                meaning: "ritual; offer prayers; celebrate"
            },
            {
                kanji: "袋",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "ふくろ",
                kunyomiRomaji: "fukuro",
                meaning: "sack; bag; pouch"
            },
            {
                kanji: "筆",
                onyomi: "ヒツ",
                onyomiRomaji: "hitsu",
                kunyomi: "ふで",
                kunyomiRomaji: "fude",
                meaning: "writing brush; writing; painting brush; handwriting"
            },
            {
                kanji: "訓",
                onyomi: "クン",
                onyomiRomaji: "kun",
                kunyomi: "よ",
                kunyomiRomaji: "yo(mu), kun(zuru)",
                meaning: "instruction, explanation, read"
            },
            {
                kanji: "浴",
                onyomi: "ヨク",
                onyomiRomaji: "yoku",
                kunyomi: "あ",
                kunyomiRomaji: "a(biru)",
                meaning: "bathe; be favored with; bask in"
            },
            {
                kanji: "童",
                onyomi: "ドウ",
                onyomiRomaji: "dou",
                kunyomi: "わらべ",
                kunyomiRomaji: "warabe",
                meaning: "juvenile; child"
            },
            {
                kanji: "宝",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "たから",
                kunyomiRomaji: "takara",
                meaning: "treasure; wealth; valuables"
            },
            {
                kanji: "封",
                onyomi: "フウ",
                onyomiRomaji: "fuu, hou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "seal; closing"
            },
            {
                kanji: "胸",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "むね",
                kunyomiRomaji: "mune",
                meaning: "bosom; breast; chest; heart; feelings"
            },
            {
                kanji: "砂",
                onyomi: "サ",
                onyomiRomaji: "sa, sha",
                kunyomi: "すな",
                kunyomiRomaji: "suna",
                meaning: "sand"
            },
            {
                kanji: "塩",
                onyomi: "エン",
                onyomiRomaji: "en",
                kunyomi: "しお",
                kunyomiRomaji: "shio",
                meaning: "salt"
            },
            {
                kanji: "賢",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "かしこ",
                kunyomiRomaji: "kashiko(i)",
                meaning: "intelligent; wise; wisdom; cleverness"
            },
            {
                kanji: "腕",
                onyomi: "ワン",
                onyomiRomaji: "wan",
                kunyomi: "うで",
                kunyomiRomaji: "ude",
                meaning: "arm; ability; talent"
            },
            {
                kanji: "兆",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "きざ",
                kunyomiRomaji: "kiza(su)",
                meaning: "trillion; sign; omen; symptoms"
            },
            {
                kanji: "床",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "とこ",
                kunyomiRomaji: "toko, yuka",
                meaning: "bed; counter for beds; floor; padding; tatami"
            },
            {
                kanji: "毛",
                onyomi: "モウ",
                onyomiRomaji: "mou",
                kunyomi: "け",
                kunyomiRomaji: "ke",
                meaning: "fur; hair; feather"
            },
            {
                kanji: "緑",
                onyomi: "リョク",
                onyomiRomaji: "ryoku, roku",
                kunyomi: "みどり",
                kunyomiRomaji: "midori",
                meaning: "green"
            },
            {
                kanji: "尊",
                onyomi: "ソン",
                onyomiRomaji: "son",
                kunyomi: "とうと",
                kunyomiRomaji: "touto(i)",
                meaning: "revered; valuable; precious; noble"
            },
            {
                kanji: "祝",
                onyomi: "シュク",
                onyomiRomaji: "shuku",
                kunyomi: "いわ",
                kunyomiRomaji: "iwa(u)",
                meaning: "celebrate; congratulate"
            },
            {
                kanji: "柔",
                onyomi: "ジュウ",
                onyomiRomaji: "juu, nyuu",
                kunyomi: "やわ",
                kunyomiRomaji: "yawa(rakai)",
                meaning: "tender; weakness; gentleness; softness"
            },
            {
                kanji: "殿",
                onyomi: "デン",
                onyomiRomaji: "den",
                kunyomi: "との",
                kunyomiRomaji: "tono, dono",
                meaning: "Mr.; hall; mansion; palace; temple; lord"
            },
            {
                kanji: "濃",
                onyomi: "ノウ",
                onyomiRomaji: "nou",
                kunyomi: "こ",
                kunyomiRomaji: "ko(i)",
                meaning: "concentrated; thick; dark; undiluted"
            },
            {
                kanji: "液",
                onyomi: "エキ",
                onyomiRomaji: "eki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "fluid; liquid; juice; sap; secretion"
            },

            {
                kanji: "衣",
                onyomi: "イ",
                onyomiRomaji: "i, e",
                kunyomi: "ころも",
                kunyomiRomaji: "koromo, kinu",
                meaning: "garment; clothes; dressing"
            },
            {
                kanji: "肩",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "かた",
                kunyomiRomaji: "kata",
                meaning: "shoulder"
            },
            {
                kanji: "零",
                onyomi: "レイ",
                onyomiRomaji: "rei",
                kunyomi: "ぜろ",
                kunyomiRomaji: "zero",
                meaning: "zero; spill; overflow; nothing"
            },
            {
                kanji: "幼",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "おさな",
                kunyomiRomaji: "osana(i)",
                meaning: "infancy; childhood"
            },
            {
                kanji: "荷",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "に",
                kunyomiRomaji: "ni",
                meaning: "baggage; load; cargo; freight"
            },
            {
                kanji: "泊",
                onyomi: "ハク",
                onyomiRomaji: "haku",
                kunyomi: "と",
                kunyomiRomaji: "to(maru)",
                meaning: "overnight stay"
            },
            {
                kanji: "黄",
                onyomi: "コウ",
                onyomiRomaji: "kou, ou",
                kunyomi: "き",
                kunyomiRomaji: "ki",
                meaning: "yellow"
            },
            {
                kanji: "甘",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "あま",
                kunyomiRomaji: "ama(i)",
                meaning: "sweet; coax; pamper; sugary"
            },
            {
                kanji: "臣",
                onyomi: "シン",
                onyomiRomaji: "shin, jin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "retainer; subject"
            },
            {
                kanji: "浅",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "あさ",
                kunyomiRomaji: "asa(i)",
                meaning: "shallow; superficial; frivolous"
            },
            {
                kanji: "掃",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "は",
                kunyomiRomaji: "ha(ku)",
                meaning: "sweep; brush"
            },
            {
                kanji: "雲",
                onyomi: "ウン",
                onyomiRomaji: "un",
                kunyomi: "くも",
                kunyomiRomaji: "kumo",
                meaning: "cloud"
            },
            {
                kanji: "掘",
                onyomi: "クツ",
                onyomiRomaji: "kutsu",
                kunyomi: "ほ",
                kunyomiRomaji: "ho(ru)",
                meaning: "dig; delve; excavate"
            },
            {
                kanji: "捨",
                onyomi: "シャ",
                onyomiRomaji: "sha",
                kunyomi: "す",
                kunyomiRomaji: "su(teru)",
                meaning: "discard; throw away; abandon"
            },
            {
                kanji: "軟",
                onyomi: "ナン",
                onyomiRomaji: "nan",
                kunyomi: "やわ",
                kunyomiRomaji: "yawa(rakai)",
                meaning: "soft"
            },
            {
                kanji: "沈",
                onyomi: "チン",
                onyomiRomaji: "chin, jin",
                kunyomi: "しず",
                kunyomiRomaji: "shizu(mu)",
                meaning: "sink; be submerged; subside; be depressed"
            },
            {
                kanji: "凍",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "こお",
                kunyomiRomaji: "koo(ru), kogo(eru)",
                meaning: "frozen; refrigerate"
            },
            {
                kanji: "乳",
                onyomi: "ニュウ",
                onyomiRomaji: "nyuu",
                kunyomi: "ちち",
                kunyomiRomaji: "chichi, chi",
                meaning: "milk, breasts"
            },
            {
                kanji: "恋",
                onyomi: "レン",
                onyomiRomaji: "ren",
                kunyomi: "こい",
                kunyomiRomaji: "koi(shii)",
                meaning: "romance; in love; yearn for; miss"
            },
            {
                kanji: "紅",
                onyomi: "コウ",
                onyomiRomaji: "kou, ku",
                kunyomi: "べに",
                kunyomiRomaji: "beni, kurenai",
                meaning: "crimson; deep red"
            },
            {
                kanji: "郊",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "outskirts, suburbs, rural area"
            },
            {
                kanji: "腰",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "こし",
                kunyomiRomaji: "koshi",
                meaning: "loins; hips; waist"
            },
            {
                kanji: "炭",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "すみ",
                kunyomiRomaji: "sumi",
                meaning: "charcoal; coal"
            },
            {
                kanji: "踊",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "おど",
                kunyomiRomaji: "odo(ru)",
                meaning: "jump; dance; leap; skip"
            },
            {
                kanji: "冊",
                onyomi: "サツ",
                onyomiRomaji: "satsu",
                kunyomi: "ふみ",
                kunyomiRomaji: "fumi",
                meaning: "counter for books; volume"
            },
            {
                kanji: "勇",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "いさ",
                kunyomiRomaji: "isa(mu)",
                meaning: "courage; cheer up; bravery; heroism"
            },
            {
                kanji: "械",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "かせ",
                kunyomiRomaji: "kase",
                meaning: "contraption; machine; instrument"
            },
            {
                kanji: "菜",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "な",
                kunyomiRomaji: "na",
                meaning: "vegetable; side dish; greens"
            },
            {
                kanji: "珍",
                onyomi: "チン",
                onyomiRomaji: "chin",
                kunyomi: "めずら",
                kunyomiRomaji: "mezura(shii)",
                meaning: "rare; curious; strange"
            },
            {
                kanji: "卵",
                onyomi: "ラン",
                onyomiRomaji: "ran",
                kunyomi: "たまご",
                kunyomiRomaji: "tamago",
                meaning: "egg"
            },

            {
                kanji: "湖",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "みずうみ",
                kunyomiRomaji: "mizuumi",
                meaning: "lake"
            },
            {
                kanji: "喫",
                onyomi: "キツ",
                onyomiRomaji: "kitsu",
                kunyomi: "の",
                kunyomiRomaji: "no(mu)",
                meaning: "consume, eat, drink, smoke, receive"
            },
            {
                kanji: "干",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "ほ",
                kunyomiRomaji: "ho(su), hi(ru)",
                meaning: "dry; parch"
            },
            {
                kanji: "虫",
                onyomi: "チュウ",
                onyomiRomaji: "chuu, ki",
                kunyomi: "むし",
                kunyomiRomaji: "mushi",
                meaning: "insect; bug"
            },
            {
                kanji: "刷",
                onyomi: "サツ",
                onyomiRomaji: "satsu",
                kunyomi: "す",
                kunyomiRomaji: "su(ru), ha(ku)",
                meaning: "printing; print; brush"
            },
            {
                kanji: "湯",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "ゆ",
                kunyomiRomaji: "yu",
                meaning: "hot water; bath; hot spring"
            },
            {
                kanji: "溶",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "と",
                kunyomiRomaji: "to(keru)",
                meaning: "melt; dissolve; thaw"
            },
            {
                kanji: "鉱",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "あらがね",
                kunyomiRomaji: "aragane",
                meaning: "mineral; ore"
            },
            {
                kanji: "涙",
                onyomi: "ルイ",
                onyomiRomaji: "rui",
                kunyomi: "なみだ",
                kunyomiRomaji: "namida",
                meaning: "tears; sympathy"
            },
            {
                kanji: "匹",
                onyomi: "ヒツ",
                onyomiRomaji: "hitsu",
                kunyomi: "ひき",
                kunyomiRomaji: "hiki",
                meaning: "counter for small animals"
            },
            {
                kanji: "孫",
                onyomi: "ソン",
                onyomiRomaji: "son",
                kunyomi: "まご",
                kunyomiRomaji: "mago",
                meaning: "grandchild; descendants"
            },
            {
                kanji: "鋭",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "するど",
                kunyomiRomaji: "surudo(i)",
                meaning: "pointed; sharpness; edge; weapon; sharp; violent"
            },
            {
                kanji: "枝",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "えだ",
                kunyomiRomaji: "eda",
                meaning: "bough; branch; twig; limb; counter for branches"
            },
            {
                kanji: "塗",
                onyomi: "ト",
                onyomiRomaji: "to",
                kunyomi: "ぬ",
                kunyomiRomaji: "nu(ru), nu(ri)",
                meaning: "paint; smear; coating"
            },
            {
                kanji: "軒",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "のき",
                kunyomiRomaji: "noki",
                meaning: "flats; counter for houses"
            },
            {
                kanji: "毒",
                onyomi: "ドク",
                onyomiRomaji: "doku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "poison; germ; harm"
            },
            {
                kanji: "叫",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "さけ",
                kunyomiRomaji: "sake(bu)",
                meaning: "shout; exclaim; yell"
            },
            {
                kanji: "拝",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "おが",
                kunyomiRomaji: "oga(mu)",
                meaning: "worship; adore; pray to"
            },
            {
                kanji: "氷",
                onyomi: "ヒョウ",
                onyomiRomaji: "hyou",
                kunyomi: "こおり",
                kunyomiRomaji: "koori, hi",
                meaning: "ice; hail; freeze"
            },
            {
                kanji: "乾",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "かわ",
                kunyomiRomaji: "kawa(ku)",
                meaning: "drought; dry; drink up; heaven"
            },
            {
                kanji: "棒",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "rod; stick; cane; pole"
            },
            {
                kanji: "祈",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "いの",
                kunyomiRomaji: "ino(ru)",
                meaning: "pray; wish"
            },
            {
                kanji: "拾",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "ひろ",
                kunyomiRomaji: "hiro(u)",
                meaning: "pick up; gather; find"
            },
            {
                kanji: "粉",
                onyomi: "フン",
                onyomiRomaji: "fun",
                kunyomi: "こ",
                kunyomiRomaji: "ko, kona",
                meaning: "flour; powder; dust"
            },
            {
                kanji: "糸",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "いと",
                kunyomiRomaji: "ito",
                meaning: "thread"
            },
            {
                kanji: "綿",
                onyomi: "メン",
                onyomiRomaji: "men",
                kunyomi: "わた",
                kunyomiRomaji: "wata",
                meaning: "cotton"
            },
            {
                kanji: "汗",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "あせ",
                kunyomiRomaji: "ase",
                meaning: "sweat; perspire"
            },
            {
                kanji: "銅",
                onyomi: "ドウ",
                onyomiRomaji: "dou",
                kunyomi: "あかがね",
                kunyomiRomaji: "akagane",
                meaning: "copper"
            },
            {
                kanji: "湿",
                onyomi: "シツ",
                onyomiRomaji: "shitsu",
                kunyomi: "しめ",
                kunyomiRomaji: "shime(ru)",
                meaning: "damp; wet; moist"
            },
            {
                kanji: "瓶",
                onyomi: "ビン",
                onyomiRomaji: "bin",
                kunyomi: "かめ",
                kunyomiRomaji: "kame, hei",
                meaning: "bottle; jar; jug; urn"
            },

            {
                kanji: "咲",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "さ",
                kunyomiRomaji: "sa(ku)",
                meaning: "blossom; bloom"
            },
            {
                kanji: "召",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "め",
                kunyomiRomaji: "me(su)",
                meaning: "call; send for; wear; buy, to eat, to drink"
            },
            {
                kanji: "缶",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "かま",
                kunyomiRomaji: "kama",
                meaning: "tin can; container"
            },
            {
                kanji: "隻",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "vessels; counter for ships; fish; one of a pair"
            },
            {
                kanji: "脂",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "あぶら",
                kunyomiRomaji: "abura",
                meaning: "fat; grease; lard"
            },
            {
                kanji: "蒸",
                onyomi: "ジョウ",
                onyomiRomaji: "jou, sei",
                kunyomi: "む",
                kunyomiRomaji: "mu(su)",
                meaning: "steam; heat; foment"
            },
            {
                kanji: "肌",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "はだ",
                kunyomiRomaji: "hada",
                meaning: "texture; skin; body; grain"
            },
            {
                kanji: "耕",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "たがや",
                kunyomiRomaji: "tagaya(su)",
                meaning: "till; plow; cultivate"
            },
            {
                kanji: "鈍",
                onyomi: "ドン",
                onyomiRomaji: "don",
                kunyomi: "にぶ",
                kunyomiRomaji: "nibu(i), namaku(ra)",
                meaning: "dull; slow; foolish; blunt"
            },
            {
                kanji: "泥",
                onyomi: "デイ",
                onyomiRomaji: "dei",
                kunyomi: "どろ",
                kunyomiRomaji: "doro",
                meaning: "mud; adhere to; be attached to"
            },
            {
                kanji: "隅",
                onyomi: "グウ",
                onyomiRomaji: "guu",
                kunyomi: "すみ",
                kunyomiRomaji: "sumi",
                meaning: "corner; nook"
            },
            {
                kanji: "灯",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "ひ",
                kunyomiRomaji: "hi, tomo(su)",
                meaning: "lamp; a light; counter for lights"
            },
            {
                kanji: "辛",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "から",
                kunyomiRomaji: "kara(i), tsura(i)",
                meaning: "spicy; hot"
            },
            {
                kanji: "磨",
                onyomi: "マ",
                onyomiRomaji: "ma",
                kunyomi: "みが",
                kunyomiRomaji: "miga(ku)",
                meaning: "grind; polish; improve; brush (teeth)"
            },
            {
                kanji: "麦",
                onyomi: "バク",
                onyomiRomaji: "baku",
                kunyomi: "むぎ",
                kunyomiRomaji: "mugi",
                meaning: "barley; wheat"
            },
            {
                kanji: "姓",
                onyomi: "セイ",
                onyomiRomaji: "sei, shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "surname"
            },
            {
                kanji: "筒",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "つつ",
                kunyomiRomaji: "tsutsu",
                meaning: "cylinder; pipe; tube"
            },
            {
                kanji: "鼻",
                onyomi: "ビ",
                onyomiRomaji: "bi",
                kunyomi: "はな",
                kunyomiRomaji: "hana",
                meaning: "nose; snout"
            },
            {
                kanji: "粒",
                onyomi: "リュウ",
                onyomiRomaji: "ryuu",
                kunyomi: "つぶ",
                kunyomiRomaji: "tsubu",
                meaning: "grains; drop; counter for tiny particles"
            },
            {
                kanji: "詞",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "ことば",
                kunyomiRomaji: "kotoba",
                meaning: "part of speech; words"
            },
            {
                kanji: "胃",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "stomach; crop"
            },
            {
                kanji: "畳",
                onyomi: "ジョウ",
                onyomiRomaji: "jou, chou",
                kunyomi: "たたみ",
                kunyomiRomaji: "tatami",
                meaning: "tatami mat; fold"
            },
            {
                kanji: "机",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "つくえ",
                kunyomiRomaji: "tsukue",
                meaning: "desk; table"
            },
            {
                kanji: "膚",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "はだ",
                kunyomiRomaji: "hada",
                meaning: "skin; body; texture"
            },
            {
                kanji: "濯",
                onyomi: "タク",
                onyomiRomaji: "taku",
                kunyomi: "すす",
                kunyomiRomaji: "susu(gu)",
                meaning: "laundry; wash; rinse"
            },
            {
                kanji: "塔",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "pagoda; tower; steeple"
            },
            {
                kanji: "沸",
                onyomi: "フツ",
                onyomiRomaji: "futsu",
                kunyomi: "わ",
                kunyomiRomaji: "wa(ku)",
                meaning: "seethe; boil; ferment"
            },
            {
                kanji: "灰",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "はい",
                kunyomiRomaji: "hai",
                meaning: "ashes; cremate"
            },
            {
                kanji: "菓",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "candy; cakes; fruit"
            },
            {
                kanji: "帽",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "ずきん",
                kunyomiRomaji: "",
                meaning: "cap; headgear"
            },

            {
                kanji: "枯",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "か",
                kunyomiRomaji: "ka(reru)",
                meaning: "wither; die; dry up; be seasoned"
            },
            {
                kanji: "涼",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "すず",
                kunyomiRomaji: "suzu(shii)",
                meaning: "refreshing; nice and cool"
            },
            {
                kanji: "舟",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "ふね",
                kunyomiRomaji: "fune",
                meaning: "boat; ship"
            },
            {
                kanji: "貝",
                onyomi: "バイ",
                onyomiRomaji: "bai",
                kunyomi: "かい",
                kunyomiRomaji: "kai",
                meaning: "shellfish"
            },
            {
                kanji: "符",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "token; sign; mark"
            },
            {
                kanji: "憎",
                onyomi: "ゾウ",
                onyomiRomaji: "zou",
                kunyomi: "にく",
                kunyomiRomaji: "niku(mu)",
                meaning: "hate; detest"
            },
            {
                kanji: "皿",
                onyomi: "ベイ",
                onyomiRomaji: "bei",
                kunyomi: "さら",
                kunyomiRomaji: "sara, zara",
                meaning: "dish; a helping; plate"
            },
            {
                kanji: "肯",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "がえんじ",
                kunyomiRomaji: "gaenji(ru)",
                meaning: "agreement; consent; comply with"
            },
            {
                kanji: "燥",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "はしゃ",
                kunyomiRomaji: "hasha(gu)",
                meaning: "parch; dry up"
            },
            {
                kanji: "畜",
                onyomi: "チク",
                onyomiRomaji: "chiku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "livestock; domestic fowl and animals"
            },
            {
                kanji: "坊",
                onyomi: "ボウ",
                onyomiRomaji: "bou, bo",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "boy, priest"
            },
            {
                kanji: "挟",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "はさ",
                kunyomiRomaji: "hasa(mu)",
                meaning: "pinch; between"
            },
            {
                kanji: "曇",
                onyomi: "ドン",
                onyomiRomaji: "don",
                kunyomi: "くも",
                kunyomiRomaji: "kumo(ru)",
                meaning: "cloudy weather"
            },
            {
                kanji: "滴",
                onyomi: "テキ",
                onyomiRomaji: "teki",
                kunyomi: "しずく",
                kunyomiRomaji: "shizuku, shitata(ru)",
                meaning: "drip; drop"
            },
            {
                kanji: "伺",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "うかが",
                kunyomiRomaji: "ukaga(u)",
                meaning: "visit; ask; inquire; question"
            }],
            N2VocabDictionary: [
                {
                    word: "明け方",
                    vocabJp: "あけがた",
                    vocab: "akegata",
                    type: "Noun, Adverbial Noun",
                    meaning: "dawn"
                },
                {
                    word: "青白い",
                    vocabJp: "あおじろい",
                    vocab: "aojiroi",
                    type: "Adjective, い-adjective",
                    meaning: "pale; bluish-white"
                },
                {
                    word: "足跡",
                    vocabJp: "あしあと",
                    vocab: "ashiato",
                    type: "Noun",
                    meaning: "footprints"
                },
                {
                    word: "売買",
                    vocabJp: "ばいばい",
                    vocab: "baibai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "trade; buying and selling"
                },
                {
                    word: "売店",
                    vocabJp: "ばいてん",
                    vocab: "baiten",
                    type: "Noun",
                    meaning: "stand; stall; booth; kiosk; store"
                },
                {
                    word: "募集",
                    vocabJp: "ぼしゅう",
                    vocab: "boshuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "recruitment; invitation; taking applications; solicitation"
                },
                {
                    word: "長男",
                    vocabJp: "ちょうなん",
                    vocab: "chounan",
                    type: "Noun",
                    meaning: "eldest son; first-born son"
                },
                {
                    word: "楕円",
                    vocabJp: "だえん",
                    vocab: "daen",
                    type: "Noun",
                    meaning: "ellipse"
                },
                {
                    word: "大学院",
                    vocabJp: "だいがくいん",
                    vocab: "daigakuin",
                    type: "Noun",
                    meaning: "graduate school"
                },
                {
                    word: "出入口",
                    vocabJp: "でいりぐち",
                    vocab: "deiriguchi",
                    type: "Noun",
                    meaning: "exit and entrance"
                },
                {
                    word: "宴会",
                    vocabJp: "えんかい",
                    vocab: "enkai",
                    type: "Noun",
                    meaning: "party; banquet; reception; feast; dinner"
                },
                {
                    word: "円周",
                    vocabJp: "えんしゅう",
                    vocab: "enshuu",
                    type: "Noun",
                    meaning: "circumference"
                },
                {
                    word: "遠足",
                    vocabJp: "えんそく",
                    vocab: "ensoku",
                    type: "Noun, Verb, Suru verb",
                    meaning: "excursion; outing; trip"
                },
                {
                    word: "父母",
                    vocabJp: "ふぼ",
                    vocab: "fubo",
                    type: "Noun",
                    meaning: "father and mother; parents"
                },
                {
                    word: "学科",
                    vocabJp: "がっか",
                    vocab: "gakka",
                    type: "Noun",
                    meaning: "study subject; course of study​; department"
                },
                {
                    word: "学会",
                    vocabJp: "がっかい",
                    vocab: "gakkai",
                    type: "Noun",
                    meaning: "scientific society; academic meeting; academic conference"
                },
                {
                    word: "学力",
                    vocabJp: "がくりょく",
                    vocab: "gakuryoku",
                    type: "Noun",
                    meaning: "scholarly ability; scholarship; knowledge; literary ability"
                },
                {
                    word: "外科",
                    vocabJp: "げか",
                    vocab: "geka",
                    type: "Noun",
                    meaning: "surgery; department of surgery"
                },
                {
                    word: "花火",
                    vocabJp: "はなび",
                    vocab: "hanabi",
                    type: "Noun",
                    meaning: "fireworks"
                },
                {
                    word: "半径",
                    vocabJp: "はんけい",
                    vocab: "hankei",
                    type: "Noun",
                    meaning: "radius"
                },
                {
                    word: "半島",
                    vocabJp: "はんとう",
                    vocab: "hantou",
                    type: "Noun",
                    meaning: "peninsula"
                },
                {
                    word: "発売",
                    vocabJp: "はつばい",
                    vocab: "hatsubai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "sale; release (for sale); launch (product)"
                },
                {
                    word: "早口",
                    vocabJp: "はやぐち",
                    vocab: "hayaguchi",
                    type: "Noun",
                    meaning: "fast-talking; rapid talking"
                },
                {
                    word: "外れる",
                    vocabJp: "はずれる",
                    vocab: "hazureru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be disconnected; to be off; to miss the mark"
                },
                {
                    word: "閉会",
                    vocabJp: "へいかい",
                    vocab: "heikai",
                    type: "Verb, Suru verb",
                    meaning: "closure (of a ceremony, event, meeting, etc.)"
                },
                {
                    word: "昼寝",
                    vocabJp: "ひるね",
                    vocab: "hirune",
                    type: "Noun, Verb, Suru verb",
                    meaning: "nap, siesta"
                },
                {
                    word: "意地悪",
                    vocabJp: "いじわる",
                    vocab: "ijiwaru",
                    type: "Noun, Verb, Adjective, な-adjective, Suru verb",
                    meaning: "malicious; ill-tempered; unkind"
                },
                {
                    word: "移転",
                    vocabJp: "いてん",
                    vocab: "iten",
                    type: "Noun, Verb, Suru verb",
                    meaning: "moving; relocation; change of address"
                },
                {
                    word: "一旦",
                    vocabJp: "いったん",
                    vocab: "ittan",
                    type: "Adverb",
                    meaning: "once; for a short time; briefly; temporarily"
                },

                {
                    word: "寺院",
                    vocabJp: "じいん",
                    vocab: "ji'in",
                    type: "Noun",
                    meaning: "Buddhist temple; religious building"
                },
                {
                    word: "人文科学",
                    vocabJp: "じんぶんかがく",
                    vocab: "jinbunkagaku",
                    type: "Noun",
                    meaning: "humanities; social sciences; liberal arts"
                },
                {
                    word: "自習",
                    vocabJp: "じしゅう",
                    vocab: "jishuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "self-study; teaching oneself"
                },
                {
                    word: "時速",
                    vocabJp: "じそく",
                    vocab: "jisoku",
                    type: "Noun",
                    meaning: "speed (per hour)"
                },
                {
                    word: "実習",
                    vocabJp: "じっしゅう",
                    vocab: "jisshuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "practice; training; practical exercise; drill"
                },
                {
                    word: "過半数",
                    vocabJp: "かはんすう",
                    vocab: "kahansuu",
                    type: "Noun",
                    meaning: "majority"
                },
                {
                    word: "開会",
                    vocabJp: "かいかい",
                    vocab: "kaikai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "opening of a meeting; starting (an event, etc)"
                },
                {
                    word: "会館",
                    vocabJp: "かいかん",
                    vocab: "kaikan",
                    type: "Noun",
                    meaning: "meeting hall; assembly hall"
                },
                {
                    word: "回転",
                    vocabJp: "かいてん",
                    vocab: "kaiten",
                    type: "Noun, Verb, Suru verb",
                    meaning: "rotation; revolution; turning"
                },
                {
                    word: "加速",
                    vocabJp: "かそく",
                    vocab: "kasoku",
                    type: "Noun, Verb, Suru verb",
                    meaning: "acceleration; speeding up"
                },
                {
                    word: "加速度",
                    vocabJp: "かそくど",
                    vocab: "kasokudo",
                    type: "Noun",
                    meaning: "acceleration"
                },
                {
                    word: "見学",
                    vocabJp: "けんがく",
                    vocab: "kengaku",
                    type: "Noun, Verb, Suru verb",
                    meaning: "study by observation; field trip; tour; review; inspection"
                },
                {
                    word: "国王",
                    vocabJp: "こくおう",
                    vocab: "kokuou",
                    type: "Noun",
                    meaning: "king; queen; monarch; sovereign"
                },
                {
                    word: "国立",
                    vocabJp: "こくりつ",
                    vocab: "kokuritsu",
                    type: "Noun",
                    meaning: "national"
                },
                {
                    word: "国籍",
                    vocabJp: "こくせき",
                    vocab: "kokuseki",
                    type: "Noun",
                    meaning: "nationality; citizenship"
                },
                {
                    word: "転がる",
                    vocabJp: "ころがる",
                    vocab: "korogaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to roll; to fall over; to lie down"
                },
                {
                    word: "転がす",
                    vocabJp: "ころがす",
                    vocab: "korogasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to roll; to turn over"
                },
                {
                    word: "校舎",
                    vocabJp: "こうしゃ",
                    vocab: "kousha",
                    type: "Noun",
                    meaning: "school building; schoolhouse"
                },
                {
                    word: "校庭",
                    vocabJp: "こうてい",
                    vocab: "koutei",
                    type: "Noun",
                    meaning: "schoolyard; playground; school grounds; campus"
                },
                {
                    word: "待合室",
                    vocabJp: "まちあいしつ",
                    vocab: "machiaishitsu",
                    type: "Noun",
                    meaning: "waiting room"
                },
                {
                    word: "待ち合わせる",
                    vocabJp: "まちあわせる",
                    vocab: "machiawaseru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to rendezvous; to meet at a prearranged place and time; to arrange to meet"
                },
                {
                    word: "窓口",
                    vocabJp: "まどぐち",
                    vocab: "madoguchi",
                    type: "Noun",
                    meaning: "ticket window; teller window; counter"
                },
                {
                    word: "毎度",
                    vocabJp: "まいど",
                    vocab: "maido",
                    type: "Noun, Adverbial Noun",
                    meaning: "each time; always; often; thank you for your continued patronage​"
                },
                {
                    word: "真っ青",
                    vocabJp: "まっさお",
                    vocab: "massao",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "deep blue; bright blue​; ghastly pale; white as a sheet"
                },
                {
                    word: "真っ白",
                    vocabJp: "まっしろ",
                    vocab: "masshiro",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "pure white; blank"
                },
                {
                    word: "名刺",
                    vocabJp: "めいし",
                    vocab: "meishi",
                    type: "Noun",
                    meaning: "business card"
                },
                {
                    word: "店屋",
                    vocabJp: "みせや",
                    vocab: "miseya",
                    type: "Noun",
                    meaning: "store; shop"
                },
                {
                    word: "木材",
                    vocabJp: "もくざい",
                    vocab: "mokuzai",
                    type: "Noun",
                    meaning: "lumber; timber; wood"
                },
                {
                    word: "元々",
                    vocabJp: "もともと",
                    vocab: "motomoto",
                    type: "Adverb",
                    meaning: "originally, by nature, from the start"
                },
                {
                    word: "内科",
                    vocabJp: "ないか",
                    vocab: "naika",
                    type: "Noun",
                    meaning: "internal medicine"
                },

                {
                    word: "並木",
                    vocabJp: "なみき",
                    vocab: "namiki",
                    type: "Noun",
                    meaning: "roadside tree; row of trees"
                },
                {
                    word: "入社",
                    vocabJp: "にゅうしゃ",
                    vocab: "nyuusha",
                    type: "Noun, Verb, Suru verb",
                    meaning: "joining a company"
                },
                {
                    word: "押さえる",
                    vocabJp: "おさえる",
                    vocab: "osaeru",
                    type: "Verb, Ichidan verb, Transitive verb",
                    meaning: "to pin down; to hold down; to press down"
                },
                {
                    word: "理科",
                    vocabJp: "りか",
                    vocab: "rika",
                    type: "Noun",
                    meaning: "science (department; course)"
                },
                {
                    word: "領収",
                    vocabJp: "りょうしゅう",
                    vocab: "ryoushuu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "receipt (of money); receiving"
                },
                {
                    word: "再三",
                    vocabJp: "さいさん",
                    vocab: "saisan",
                    type: "Adverb",
                    meaning: "again and again; repeatedly"
                },
                {
                    word: "刺さる",
                    vocabJp: "ささる",
                    vocab: "sasaru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to stick into (with a sharp point); to prick; to get stuck (in);"
                },
                {
                    word: "刺身",
                    vocabJp: "さしみ",
                    vocab: "sashimi",
                    type: "Noun",
                    meaning: "sashimi (raw sliced fish, shellfish or crustaceans)"
                },
                {
                    word: "早速",
                    vocabJp: "さっそく",
                    vocab: "sassoku",
                    type: "Adverb",
                    meaning: "at once; immediately; without delay; promptly"
                },
                {
                    word: "刺す",
                    vocabJp: "さす",
                    vocab: "sasu",
                    type: "Verb, Godan verb, Transitive verb",
                    meaning: "to pierce; to stab; to prick; to stick; to thrust; to sting"
                },
                {
                    word: "青少年",
                    vocabJp: "せいしょうねん",
                    vocab: "seishounen",
                    type: "Noun",
                    meaning: "youth; young person"
                },
                {
                    word: "赤道",
                    vocabJp: "せきどう",
                    vocab: "sekidou",
                    type: "Noun",
                    meaning: "equator"
                },
                {
                    word: "社会科学",
                    vocabJp: "しゃかいかがく",
                    vocab: "shakaikagaku",
                    type: "Noun",
                    meaning: "social science"
                },
                {
                    word: "社説",
                    vocabJp: "しゃせつ",
                    vocab: "shasetsu",
                    type: "Noun",
                    meaning: "editorial; leading article; leader"
                },
                {
                    word: "司会",
                    vocabJp: "しかい",
                    vocab: "shikai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "master of ceremonies; leading a meeting; presenter; host"
                },
                {
                    word: "新幹線",
                    vocabJp: "しんかんせん",
                    vocab: "shinkansen",
                    type: "Noun",
                    meaning: "Japanese bullet train"
                },
                {
                    word: "白髪",
                    vocabJp: "しらが",
                    vocab: "shiraga",
                    type: "Noun",
                    meaning: "white hair; grey hair"
                },
                {
                    word: "自然科学",
                    vocabJp: "しぜんかがく",
                    vocab: "shizenkagaku",
                    type: "Noun",
                    meaning: "natural science"
                },
                {
                    word: "書店",
                    vocabJp: "しょてん",
                    vocab: "shoten",
                    type: "Noun",
                    meaning: "bookshop; bookstore"
                },
                {
                    word: "商社",
                    vocabJp: "しょうしゃ",
                    vocab: "shousha",
                    type: "Noun",
                    meaning: "trading company; firm"
                },
                {
                    word: "商店",
                    vocabJp: "しょうてん",
                    vocab: "shouten",
                    type: "Noun",
                    meaning: "shop; small store; business; firm"
                },
                {
                    word: "集合",
                    vocabJp: "しゅうごう",
                    vocab: "shuugou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "gathering; assembly; meeting"
                },
                {
                    word: "習字",
                    vocabJp: "しゅうじ",
                    vocab: "shuuji",
                    type: "Noun",
                    meaning: "calligraphy; penmanship"
                },
                {
                    word: "集会",
                    vocabJp: "しゅうかい",
                    vocab: "shuukai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "meeting; assembly; gathering; convention; rally"
                },
                {
                    word: "速力",
                    vocabJp: "そくりょく",
                    vocab: "sokuryoku",
                    type: "Noun",
                    meaning: "speed"
                },
                {
                    word: "速達",
                    vocabJp: "そくたつ",
                    vocab: "sokutatsu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "express; special delivery"
                },
                {
                    word: "足袋",
                    vocabJp: "たび",
                    vocab: "tabi",
                    type: "Noun",
                    meaning: "Japanese socks (with split toe)"
                },
                {
                    word: "足る",
                    vocabJp: "たる",
                    vocab: "taru",
                    type: "Verb, Godan verb, Intransitive verb",
                    meaning: "to be sufficient; to be enough​; to be worth doing; to be worthy of; to deserve​"
                },
                {
                    word: "特売",
                    vocabJp: "とくばい",
                    vocab: "tokubai",
                    type: "Noun, Verb, Suru verb",
                    meaning: "special sale"
                },
                {
                    word: "透明",
                    vocabJp: "とうめい",
                    vocab: "toumei",
                    type: "Noun, Adjective, な-adjective",
                    meaning: "transparent; clear"
                },

                {
                    word: "東洋",
                    vocabJp: "とうよう",
                    vocab: "touyou",
                    type: "Noun",
                    meaning: "Orient"
                },
                {
                    word: "売れ行き",
                    vocabJp: "うれゆき",
                    vocab: "ureyuki",
                    type: "Noun",
                    meaning: "sales; demand"
                },
                {
                    word: "売上",
                    vocabJp: "うりあげ",
                    vocab: "uriage",
                    type: "Noun",
                    meaning: "amount sold; sales; proceeds; turnover"
                },
                {
                    word: "売り切れ",
                    vocabJp: "うりきれ",
                    vocab: "urikire",
                    type: "Noun",
                    meaning: "sold out"
                },
                {
                    word: "売り切れる",
                    vocabJp: "うりきれる",
                    vocab: "urikireru",
                    type: "Verb, Ichidan verb, Intransitive verb",
                    meaning: "to be sold out"
                },
                {
                    word: "我が",
                    vocabJp: "わが",
                    vocab: "waga",
                    type: "Pre-noun adjectival",
                    meaning: "my; our; one's own"
                },
                {
                    word: "洋品店",
                    vocabJp: "ようひんてん",
                    vocab: "youhinten",
                    type: "Noun",
                    meaning: "shop that handles Western-style apparel and accessories"
                },
                {
                    word: "輸血",
                    vocabJp: "ゆけつ",
                    vocab: "yuketsu",
                    type: "Noun, Verb, Suru verb",
                    meaning: "blood transfusion"
                },
                {
                    word: "輸送",
                    vocabJp: "ゆそう",
                    vocab: "yusou",
                    type: "Noun, Verb, Suru verb",
                    meaning: "transport; transportation"
                },
                {
                    word: "材木",
                    vocabJp: "ざいもく",
                    vocab: "zaimoku",
                    type: "Noun",
                    meaning: "lumber; timber"
                }
            ],
            N2GrammarDictionary: [
                {
                    grammar: "ageku",
                    grammarJp: "あげく",
                    meaning: "to end up; in the end; finally; after all ~"
                },
                {
                    grammar: "aruiwa",
                    grammarJp: "あるいは",
                    meaning: "or; either; maybe; perhaps; possibly ~"
                },
                {
                    grammar: "bakari",
                    grammarJp: "ばかり",
                    meaning: "about, approximately ~"
                },
                {
                    grammar: "bakari da",
                    grammarJp: "ばかりだ",
                    meaning: "continue to (go in negative direction)"
                },
                {
                    grammar: "bakari ka",
                    grammarJp: "ばかりか",
                    meaning: "not only... but also; as well as ~"
                },
                {
                    grammar: "bakari ni",
                    grammarJp: "ばかりに",
                    meaning: "simply because; on account of~ (negative result)"
                },
                {
                    grammar: "chinamini",
                    grammarJp: "ちなみに",
                    meaning: "by the way; in this connection; incidentally; (conjunction)"
                },
                {
                    grammar: "chitto mo~nai",
                    grammarJp: "ちっとも～ない",
                    meaning: "(not) at all; (not) in the least ~"
                },
                {
                    grammar: "dake atte",
                    grammarJp: "だけあって",
                    meaning: "being the case; precisely because; as expected from ~"
                },
                {
                    grammar: "dake mashi da",
                    grammarJp: "だけましだ",
                    meaning: "it’s better than; one should feel grateful for ~"
                },
                {
                    grammar: "dake ni",
                    grammarJp: "だけに",
                    meaning: "being the case; precisely because; as one would expect"
                },
                {
                    grammar: "dake no koto wa aru",
                    grammarJp: "だけのことはある",
                    meaning: "no wonder; as expected of; not ... for nothing; not ... with nothing to show for it"
                },
                {
                    grammar: "dake wa",
                    grammarJp: "だけは",
                    meaning: "to do all that one can"
                },
                {
                    grammar: "datte",
                    grammarJp: "だって",
                    meaning: "because; but; after all; even; too"
                },
                {
                    grammar: "de shika nai",
                    grammarJp: "でしかない",
                    meaning: "merely; nothing but; no more than; there is only ~"
                },
                {
                    grammar: "dokoro dewa nai",
                    grammarJp: "どころではない",
                    meaning: "not the time for; not the place for; far from; anything but ~"
                },
                {
                    grammar: "dokoro ka",
                    grammarJp: "どころか",
                    meaning: "far from; anything but; let alone; not to mention; much less ~"
                },
                {
                    grammar: "dou yara",
                    grammarJp: "どうやら",
                    meaning: "possibly; apparently; seems like; somehow; barely ~"
                },
                {
                    grammar: "douse",
                    grammarJp: "どうせ",
                    meaning: "anyhow; in any case; at any rate; after all; no matter what"
                },

                {
                    grammar: "enai",
                    grammarJp: "得ない（えない）",
                    meaning: "unable to; cannot; it is not possible to ~"
                },
                {
                    grammar: "eru / uru",
                    grammarJp: "得る（える / うる）",
                    meaning: "can; to be able to; is possible to ~"
                },
                {
                    grammar: "futatabi",
                    grammarJp: "再び（ふたたび）",
                    meaning: "again; once more"
                },
                {
                    grammar: "fuu ni",
                    grammarJp: "ふうに",
                    meaning: "this way; that way; in such a way; how"
                },
                {
                    grammar: "ga kikkake de / o kikkake ni",
                    grammarJp: "がきっかけで / をきっかけに",
                    meaning: "with… as a start; as a result of; taking advantage of ~"
                },
                {
                    grammar: "ge",
                    grammarJp: "げ",
                    meaning: "looks like; seems like; appears to ~"
                },
                {
                    grammar: "gyaku ni",
                    grammarJp: "逆に（ぎゃくに）",
                    meaning: "conversely; on the contrary ~"
                },
                {
                    grammar: "hanmen",
                    grammarJp: "反面（はんめん）",
                    meaning: "while, although; on the other hand~"
                },
                {
                    grammar: "hatashite",
                    grammarJp: "果たして（はたして）",
                    meaning: "as was expected; sure enough; really; actually ~"
                },
                {
                    grammar: "ichiou",
                    grammarJp: "一応（いちおう）",
                    meaning: "more or less; pretty much; roughly; tentatively ~"
                },
                {
                    grammar: "igai",
                    grammarJp: "以外（いがい）",
                    meaning: "with the exception of; excepting ~"
                },
                {
                    grammar: "ijou ni",
                    grammarJp: "以上に（いじょうに）",
                    meaning: "more than; not less than; beyond ~"
                },
                {
                    grammar: "ijou wa",
                    grammarJp: "以上は（いじょうは）",
                    meaning: "because; since; seeing that ~"
                },
                {
                    grammar: "ikinari",
                    grammarJp: "いきなり",
                    meaning: "abruptly; suddenly; all of a sudden; without warning"
                },
                {
                    grammar: "ikki ni",
                    grammarJp: "一気に（いっきに）",
                    meaning: "in one go; without stopping; all at once; immediately; instantly; right away ~"
                },
                {
                    grammar: "ippou de",
                    grammarJp: "一方で（いっぽうで）",
                    meaning: "on one hand, on the other hand; although ~"
                },
                {
                    grammar: "iwayuru",
                    grammarJp: "いわゆる",
                    meaning: "what is called; as it is called; the so-called; so to speak​"
                },
                {
                    grammar: "iyoiyo",
                    grammarJp: "いよいよ",
                    meaning: "at last; finally; beyond doubt"
                },
                {
                    grammar: "jou",
                    grammarJp: "上（じょう）",
                    meaning: "for the sake of; from the standpoint of; as a matter of; in terms of ~"
                },
                {
                    grammar: "ka no you ni",
                    grammarJp: "かのように",
                    meaning: "as if; just like ~"
                },
                {
                    grammar: "ka to omottara",
                    grammarJp: "かと思ったら（かとおもったら）",
                    meaning: "just when; no sooner than ~"
                },
                {
                    grammar: "ka~nai ka no uchi ni",
                    grammarJp: "か～ないかのうちに",
                    meaning: "just as; right after; as soon as ~"
                },
                {
                    grammar: "kaette",
                    grammarJp: "かえって",
                    meaning: "on the contrary; rather; all the more; surprisingly ~"
                },
                {
                    grammar: "kagiri",
                    grammarJp: "限り（かぎり）",
                    meaning: "as long as; while… is the case; as far as; while ~"
                },
                {
                    grammar: "kai ga aru",
                    grammarJp: "甲斐がある（かいがある）",
                    meaning: "it’s worth one’s efforts to do something"
                },
                {
                    grammar: "kanenai",
                    grammarJp: "かねない",
                    meaning: "(someone) might do something; something might happen"
                },
                {
                    grammar: "kaneru",
                    grammarJp: "かねる",
                    meaning: "unable to do something; can’t do something"
                },
                {
                    grammar: "kara iu to",
                    grammarJp: "から言うと（からいうと）",
                    meaning: "in terms of; from the point of view of ~"
                },
                {
                    grammar: "kara koso",
                    grammarJp: "からこそ",
                    meaning: "precisely because ~"
                },
                {
                    grammar: "kara miru to",
                    grammarJp: "から見ると（からみると）",
                    meaning: "from the point of view of; by the look of; judging from ~"
                },
                {
                    grammar: "kara niwa",
                    grammarJp: "からには",
                    meaning: "now that; since; so long as; because ~"
                },
                {
                    grammar: "kara shite",
                    grammarJp: "からして",
                    meaning: "judging from; based on; since; from; even ~"
                },
                {
                    grammar: "kara suru to / kara sureba",
                    grammarJp: "からすると / からすれば",
                    meaning: "judging from; considering; by the look of ~"
                },
                {
                    grammar: "kara to itte",
                    grammarJp: "からと言って（からといって）",
                    meaning: "just because; even if; even though ~"
                },
                {
                    grammar: "kkonai",
                    grammarJp: "っこない",
                    meaning: "no chance of; … is definitely not possible"
                },
                {
                    grammar: "koto da",
                    grammarJp: "ことだ",
                    meaning: "should do~ (used for suggestions or giving advice)"
                },
                {
                    grammar: "koto dakara",
                    grammarJp: "ことだから",
                    meaning: "because; since ~"
                },
                {
                    grammar: "koto ka",
                    grammarJp: "ことか",
                    meaning: "how…!; what…!"
                },
                {
                    grammar: "koto naku",
                    grammarJp: "ことなく",
                    meaning: "without doing something even once"
                },
                {
                    grammar: "koto ni",
                    grammarJp: "ことに",
                    meaning: "emphasize speaker's feelings; to my (surprise/etc)"
                },
                {
                    grammar: "koto niwa naranai",
                    grammarJp: "ことにはならない",
                    meaning: "just because… doesn’t mean ~"
                },
                {
                    grammar: "kuse shite",
                    grammarJp: "くせして",
                    meaning: "although; despite the fact that; even though ~"
                },
                {
                    grammar: "madashimo",
                    grammarJp: "まだしも",
                    meaning: "rather; better​ ~"
                },
                {
                    grammar: "mai",
                    grammarJp: "まい",
                    meaning: "will not; will probably not; intend not to; must not ~"
                },
                {
                    grammar: "mama ni",
                    grammarJp: "ままに",
                    meaning: "as, to do as ~"
                },
                {
                    grammar: "mattaku~nai",
                    grammarJp: "全く～ない（まったく～ない）",
                    meaning: "not at all ~"
                },
                {
                    grammar: "mo kamawazu",
                    grammarJp: "もかまわず",
                    meaning: "without caring; without worrying about ~"
                },
                {
                    grammar: "mo touzen da",
                    grammarJp: "も当然だ（もとうぜんだ）",
                    meaning: "it’s only natural; no wonder; might as well ~"
                },
                {
                    grammar: "mono / mon",
                    grammarJp: "もの / もん",
                    meaning: "because; indicates reason/ excuse/ dissatisfaction"
                },
                {
                    grammar: "mono da",
                    grammarJp: "ものだ",
                    meaning: "describe feeling; express memories; state fact"
                },
                {
                    grammar: "mono dakara",
                    grammarJp: "ものだから",
                    meaning: "so; therefore; the reason for something"
                },
                {
                    grammar: "mono dewa nai",
                    grammarJp: "ものではない",
                    meaning: "shouldn’t do something; it’s impossible to ~"
                },
                {
                    grammar: "mono ga aru",
                    grammarJp: "ものがある",
                    meaning: "there is such a thing; to be the case that​; feels like ~"
                },
                {
                    grammar: "mono ka / mon ka",
                    grammarJp: "ものか / もんか",
                    meaning: "as if (something untrue were actually true); there's no way ~"
                },
                {
                    grammar: "mono nara",
                    grammarJp: "ものなら",
                    meaning: "if I/we could; if [A] is possible, then [B]; if one can do something, then ~"
                },
                {
                    grammar: "monono",
                    grammarJp: "ものの",
                    meaning: "but; although; even though ~"
                },
                {
                    grammar: "motto mo",
                    grammarJp: "もっとも",
                    meaning: "but then; although; though ~"
                },
                {
                    grammar: "mou sukoshi de",
                    grammarJp: "もう少しで（もうすこしで）",
                    meaning: "almost; nearly, close to ~"
                },
                {
                    grammar: "nai dewa irarenai",
                    grammarJp: "ないではいられない",
                    meaning: "can’t help but feel; can’t help but do ~"
                },
                {
                    grammar: "nai koto niwa~nai",
                    grammarJp: "ないことには～ない",
                    meaning: "unless you ~"
                },
                {
                    grammar: "naka o / naka dewa",
                    grammarJp: "中を / 中では（なかを / なかでは）",
                    meaning: "in; on; in the midst of; when; while ~"
                },
                {
                    grammar: "naku wa nai / naku mo nai",
                    grammarJp: "なくはない / なくもない",
                    meaning: "it’s not that; I may (double negative)"
                },
                {
                    grammar: "nakute sumu",
                    grammarJp: "なくて済む（なくてすむ）",
                    meaning: "get by without doing ~"
                },
                {
                    grammar: "nani mo~nai",
                    grammarJp: "何も～ない（なにも～ない）",
                    meaning: "nothing; (not) ~ at all; there’s no need to ~"
                },
                {
                    grammar: "nao",
                    grammarJp: "なお",
                    meaning: "still; yet​; furthermore; in addition ~"
                },
                {
                    grammar: "neba naranai",
                    grammarJp: "ねばならない",
                    meaning: "have to do; must; should ~"
                },
                {
                    grammar: "ni atatte",
                    grammarJp: "にあたって",
                    meaning: "at the time; on the occasion of ~"
                },
                {
                    grammar: "ni hoka naranai",
                    grammarJp: "にほかならない",
                    meaning: "nothing but; none other than ~"
                },
                {
                    grammar: "ni kagirazu",
                    grammarJp: "に限らず（にかぎらず）",
                    meaning: "not just; not only... but also ~"
                },
                {
                    grammar: "ni kagiru",
                    grammarJp: "に限る（にかぎる）",
                    meaning: "is best; nothing is better than ~"
                },
                {
                    grammar: "ni kagitte",
                    grammarJp: "に限って（にかぎって）",
                    meaning: "only; in particular ~"
                },
                {
                    grammar: "ni kakawarazu",
                    grammarJp: "に関わらず（にかかわらず）",
                    meaning: "in spite of; regardless of ~"
                },
                {
                    grammar: "ni kakawaru",
                    grammarJp: "に関わる（にかかわる）",
                    meaning: "to relate to; to have to do with; relating to ~"
                },
                {
                    grammar: "ni kimatte iru",
                    grammarJp: "に決まっている（にきまっている）",
                    meaning: "certainly; I’m sure/certain that; it must be the case that ~"
                },
                {
                    grammar: "ni koshita koto wa nai",
                    grammarJp: "に越したことはない（にこしたことはない）",
                    meaning: "it’s best that, there’s nothing better than ~"
                },
                {
                    grammar: "ni kotaete",
                    grammarJp: "に応えて（にこたえて）",
                    meaning: "in response to ~"
                },
                {
                    grammar: "ni kuwaete",
                    grammarJp: "に加えて（にくわえて）",
                    meaning: "in addition ~"
                },
                {
                    grammar: "ni motozuite",
                    grammarJp: "に基づいて（にもとづいて）",
                    meaning: "based on; on the basis of ~"
                },
                {
                    grammar: "ni mukatte",
                    grammarJp: "に向かって（にむかって）",
                    meaning: "to face; to go towards; to head to ~"
                },
                {
                    grammar: "ni oujite",
                    grammarJp: "に応じて（におうじて）",
                    meaning: "depending on; in accordance with ~"
                },
                {
                    grammar: "ni saishite",
                    grammarJp: "に際して（にさいして）",
                    meaning: "on the occasion of; at the time of ~"
                },
                {
                    grammar: "ni sakidachi",
                    grammarJp: "に先立ち（にさきだち）",
                    meaning: "before; prior to ~"
                },
                {
                    grammar: "ni seyo/ ni shiro",
                    grammarJp: "にせよ/ にしろ",
                    meaning: "even if; regardless; whether... or ~"
                },
                {
                    grammar: "ni shiro~ni shiro",
                    grammarJp: "にしろ～にしろ",
                    meaning: "whether… or ~"
                },
                {
                    grammar: "ni shitara / ni sureba",
                    grammarJp: "にしたら / にすれば",
                    meaning: "from one’s perspective; from the point of view of ~"
                },
                {
                    grammar: "ni shitemo~ni shitemo",
                    grammarJp: "にしても～にしても",
                    meaning: "regardless of whether ~"
                },
                {
                    grammar: "ni sotte",
                    grammarJp: "に沿って（にそって）",
                    meaning: "along with; in accordance with ~"
                },
                {
                    grammar: "ni soui nai",
                    grammarJp: "に相違ない（にそういない）",
                    meaning: "without a doubt; certain; sure"
                },
                {
                    grammar: "ni suginai",
                    grammarJp: "に過ぎない（にすぎない）",
                    meaning: "no more than; just; merely; only ~"
                },
                {
                    grammar: "ni tomonatte",
                    grammarJp: "に伴って（にともなって）",
                    meaning: "as; due to; with; along with; following; accordingly ~"
                },
                {
                    grammar: "ni tsuke",
                    grammarJp: "につけ",
                    meaning: "every time; whenever; as; whether; in (either case)​"
                },
                {
                    grammar: "ni tsuki",
                    grammarJp: "につき",
                    meaning: "due to; because of; per; each"
                },
                {
                    grammar: "ni watatte",
                    grammarJp: "にわたって",
                    meaning: "throughout; over a period of ~"
                },
                {
                    grammar: "nimo kakawarazu",
                    grammarJp: "にも関わらず（にもかかわらず）",
                    meaning: "despite; in spite of; nevertheless; although ~"
                },
                {
                    grammar: "nite",
                    grammarJp: "にて",
                    meaning: "in, at, with, by (formal particle)"
                },
                {
                    grammar: "no mo motto mo da",
                    grammarJp: "のももっともだ",
                    meaning: "no wonder; …is only natural"
                },
                {
                    grammar: "no moto de",
                    grammarJp: "の下で（のもとで）",
                    meaning: "under; with ~"
                },
                {
                    grammar: "no ue de wa",
                    grammarJp: "の上では（のうえでは）",
                    meaning: "according to; from the viewpoint of ~"
                },
                {
                    grammar: "nomi",
                    grammarJp: "のみ",
                    meaning: "only; nothing but​"
                },
                {
                    grammar: "nominarazu",
                    grammarJp: "のみならず",
                    meaning: "not only; besides; as well as ~"
                },
                {
                    grammar: "nu",
                    grammarJp: "ぬ",
                    meaning: "negative verb conjugation; traditional version of ない"
                },
                {
                    grammar: "nuki ni shite / nuki de",
                    grammarJp: "抜きにして / 抜きで（ぬきにして/ ぬきで）",
                    meaning: "without; leaving out; cutting out ~"
                },
                {
                    grammar: "nuku",
                    grammarJp: "抜く（ぬく）",
                    meaning: "to do something from beginning to end; completely, extremely ~"
                },
                {
                    grammar: "o keiki ni",
                    grammarJp: "を契機に（をけいきに）",
                    meaning: "as a good opportunity/chance to; as a result of; make the best of ~"
                },
                {
                    grammar: "o megutte",
                    grammarJp: "をめぐって",
                    meaning: "concerning; in regard to ~"
                },
                {
                    grammar: "o moto ni",
                    grammarJp: "をもとに",
                    meaning: "based on; derived from; building on; beginning with ~"
                },
                {
                    grammar: "o nozoite",
                    grammarJp: "を除いて（をのぞいて）",
                    meaning: "except; with the exception of; excluding ~"
                },
                {
                    grammar: "o towazu",
                    grammarJp: "を問わず（をとわず）",
                    meaning: "regardless of; irrespective of; no matter"
                },
                {
                    grammar: "o~negau",
                    grammarJp: "お～願う（お～ねがう）",
                    meaning: "please do; could you please…; I ask of you to ~"
                },
                {
                    grammar: "omake ni",
                    grammarJp: "おまけに",
                    meaning: "to make matters worse; besides; what's more; in addition; on top of that​"
                },
                {
                    grammar: "osoraku",
                    grammarJp: "恐らく（おそらく）",
                    meaning: "perhaps; likely; probably; I dare say ~"
                },
                {
                    grammar: "osore ga aru",
                    grammarJp: "恐れがある（おそれがある）",
                    meaning: "it is feared that; to be in danger of; to be liable to ~"
                },
                {
                    grammar: "oyobi",
                    grammarJp: "及び（および）",
                    meaning: "and; as well as ~"
                },
                {
                    grammar: "roku ni~nai",
                    grammarJp: "ろくに～ない",
                    meaning: "not well; not enough; improperly; insufficiently; unsatisfactorily​ ~"
                },
                {
                    grammar: "saiwai na koto ni",
                    grammarJp: "幸いなことに（さいわいなことに）",
                    meaning: "fortunately; luckily; thankfully ~"
                },
                {
                    grammar: "sei ka",
                    grammarJp: "せいか",
                    meaning: "perhaps because ~"
                },
                {
                    grammar: "sekkaku",
                    grammarJp: "せっかく",
                    meaning: "especially; (thank you for) troubling to, going to great pains for ~"
                },
                {
                    grammar: "semete",
                    grammarJp: "せめて",
                    meaning: "at least; at most ~"
                },
                {
                    grammar: "shidai",
                    grammarJp: "次第（しだい）",
                    meaning: "as soon as, dependent upon"
                },
                {
                    grammar: "shidai de",
                    grammarJp: "次第で（しだいで）",
                    meaning: "depending on; so ~"
                },
                {
                    grammar: "shidai ni",
                    grammarJp: "次第に（しだいに）",
                    meaning: "gradually (progress into a state); in sequence; in order"
                },
                {
                    grammar: "shikamo",
                    grammarJp: "しかも",
                    meaning: "moreover; furthermore; and yet; what’s more ~"
                },
                {
                    grammar: "sono ue",
                    grammarJp: "その上（そのうえ）",
                    meaning: "besides; in addition; furthermore ~"
                },
                {
                    grammar: "sore na noni",
                    grammarJp: "それなのに",
                    meaning: "and yet; despite this; but even so ~"
                },
                {
                    grammar: "sore nara",
                    grammarJp: "それなら",
                    meaning: "if that’s the case; if so ~"
                },
                {
                    grammar: "sore ni shitemo",
                    grammarJp: "それにしても",
                    meaning: "nevertheless; at any rate; even so; be that as it may ~"
                },
                {
                    grammar: "sou ieba",
                    grammarJp: "そう言えば（そういえば）",
                    meaning: "come to think of it; now that you mention it ~"
                },
                {
                    grammar: "sou suru to",
                    grammarJp: "そうすると",
                    meaning: "having done that; if that is done; if it is done in that way"
                },
                {
                    grammar: "sue ni",
                    grammarJp: "末に（すえに）",
                    meaning: "finally; after; following; at the end/ conclusion of ~"
                },
                {
                    grammar: "sukoshi mo~nai",
                    grammarJp: "少しも～ない（すこしも～ない）",
                    meaning: "not one bit; not even a little ~"
                },
                {
                    grammar: "sukunaku tomo",
                    grammarJp: "少なくとも（すくなくとも）",
                    meaning: "at least ~"
                },
                {
                    grammar: "tadachi ni",
                    grammarJp: "直ちに（ただちに）",
                    meaning: "at once; immediately; directly; in person; automatically ~"
                },
                {
                    grammar: "tamae",
                    grammarJp: "たまえ",
                    meaning: "do~; order somebody to do something"
                },
                {
                    grammar: "te bakari wa irarenai",
                    grammarJp: "てばかりはいられない",
                    meaning: "can’t keep doing ~"
                },
                {
                    grammar: "te demo",
                    grammarJp: "てでも",
                    meaning: "even if I have to; by all means ~"
                },
                {
                    grammar: "te irai",
                    grammarJp: "て以来（ていらい）",
                    meaning: "since; henceforth ~"
                },
                {
                    grammar: "te ite wa",
                    grammarJp: "ていては",
                    meaning: "if one keeps doing ~"
                },
                {
                    grammar: "te koso",
                    grammarJp: "てこそ",
                    meaning: "now that; since (something happened)"
                },
                {
                    grammar: "te made",
                    grammarJp: "てまで",
                    meaning: "even; will go far so as to ~"
                },
                {
                    grammar: "te naranai",
                    grammarJp: "てならない",
                    meaning: "can't help but; dying to; extremely ~"
                },
                {
                    grammar: "te tamaranai",
                    grammarJp: "てたまらない",
                    meaning: "can't help but; dying to; extremely ~"
                },
                {
                    grammar: "te touzen da",
                    grammarJp: "て当然だ（てとうぜんだ）",
                    meaning: "natural; as a matter of course"
                },
                {
                    grammar: "tewa / dewa",
                    grammarJp: "ては / では",
                    meaning: "whenever; if; when~; repetitive action"
                },
                {
                    grammar: "tewa irarenai",
                    grammarJp: "てはいられない",
                    meaning: "can’t afford to; unable to ~"
                },
                {
                    grammar: "tewa naranai",
                    grammarJp: "てはならない",
                    meaning: "must not; cannot; should not ~"
                },
                {
                    grammar: "tewa~tewa",
                    grammarJp: "ては～ては",
                    meaning: "repetitive situations/actions"
                },
                {
                    grammar: "to douji ni",
                    grammarJp: "と同時に（とどうじに）",
                    meaning: "at the same time as; while; simultaneously ~"
                },
                {
                    grammar: "to itta",
                    grammarJp: "といった",
                    meaning: "like; such as ~"
                },
                {
                    grammar: "to iu fuu ni",
                    grammarJp: "というふうに",
                    meaning: "in such a way that ~"
                },
                {
                    grammar: "to iu koto wa",
                    grammarJp: "ということは",
                    meaning: "that is to say; so that means; in other words ~"
                },
                {
                    grammar: "to iu mono da",
                    grammarJp: "というものだ",
                    meaning: "something like; something called ~"
                },
                {
                    grammar: "to iu mono dewa nai",
                    grammarJp: "というものではない",
                    meaning: "there is no guarantee that…; not necessarily ~"
                },
                {
                    grammar: "to kangaerareru",
                    grammarJp: "と考えられる（とかんがえられる）",
                    meaning: "one can think that; it is conceivable that; considered ~"
                },
                {
                    grammar: "toka (de)",
                    grammarJp: "とか（で）",
                    meaning: "I heard that ~"
                },
                {
                    grammar: "tokku ni",
                    grammarJp: "とっくに",
                    meaning: "long ago; already; a long time ago"
                },
                {
                    grammar: "tokoro datta",
                    grammarJp: "ところだった",
                    meaning: "was just about to do something; something almost happened"
                },
                {
                    grammar: "tokoro ni",
                    grammarJp: "ところに",
                    meaning: "at the time; just as I was ~"
                },
                {
                    grammar: "tokoro o miru to",
                    grammarJp: "ところを見ると（ところをみると）",
                    meaning: "judging from; seeing that ~"
                },
                {
                    grammar: "tomo",
                    grammarJp: "とも",
                    meaning: "even if; no matter (who, what, when, where, why, how); though ~"
                },
                {
                    grammar: "toshite~nai",
                    grammarJp: "として～ない",
                    meaning: "not at all; there is not even one"
                },
                {
                    grammar: "toshitemo",
                    grammarJp: "としても",
                    meaning: "assuming; even if ~"
                },
                {
                    grammar: "tsutsu",
                    grammarJp: "つつ",
                    meaning: "while; even though; despite ~"
                },
                {
                    grammar: "tsutsu aru",
                    grammarJp: "つつある",
                    meaning: "to be doing; to be in the process of doing ~"
                },
                {
                    grammar: "ue wa",
                    grammarJp: "上は（うえは）",
                    meaning: "now that; since; as long as ~"
                },
                {
                    grammar: "wa moto yori",
                    grammarJp: "はもとより",
                    meaning: "also; let alone; from the beginning"
                },
                {
                    grammar: "wa tomokaku",
                    grammarJp: "はともかく",
                    meaning: "anyhow; anyway; regardless; in any case; whether or not ~"
                },
                {
                    grammar: "wazuka ni",
                    grammarJp: "わずかに",
                    meaning: "slightly; only; barely; narrowly ~"
                },
                {
                    grammar: "yagate",
                    grammarJp: "やがて",
                    meaning: "before long; soon; almost; eventually ~"
                },
                {
                    grammar: "yara~yara",
                    grammarJp: "やら～やら",
                    meaning: "such things as A and B; A and B and so on ~"
                },
                {
                    grammar: "yohodo / yoppodo",
                    grammarJp: "よほど / よっぽど",
                    meaning: "very; greatly; much; to a large extent"
                },
                {
                    grammar: "yori",
                    grammarJp: "より [2]",
                    meaning: "from~ (a time, place, or person)"
                },
                {
                    grammar: "yori hoka nai",
                    grammarJp: "よりほかない",
                    meaning: "to have no choice but ~"
                },
                {
                    grammar: "you dewa",
                    grammarJp: "ようでは",
                    meaning: "if ~ (bad result)"
                },
                {
                    grammar: "you dewa nai ka",
                    grammarJp: "ようではないか",
                    meaning: "let’s do (something); why don’t we ~"
                },
                {
                    grammar: "you ka~mai ka",
                    grammarJp: "ようか～まいか",
                    meaning: "whether or not; considering options"
                },
                {
                    grammar: "you suru ni",
                    grammarJp: "要するに（ようするに）",
                    meaning: "in short; in a word; to sum up; to put it simply ~"
                },
                {
                    grammar: "zaru o enai",
                    grammarJp: "ざるを得ない（ざるをえない）",
                    meaning: "cannot help (doing); have no choice but to ~"
                },
                {
                    grammar: "zu ni sumu",
                    grammarJp: "ずに済む （ずにすむ）",
                    meaning: "get by without doing ~"
                }
            ]

        }
    }
}
</script>

<style></style>