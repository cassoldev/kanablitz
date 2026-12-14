<template>
    <div>

    </div>
</template>

<script>
export default {
    name: 'N1Data',

    data() {
        return {
            N1KanjiDictionary: [{
                kanji: "氏",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "うじ",
                kunyomiRomaji: "uji",
                meaning: "family name, surname, clan"
            },
            {
                kanji: "統",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "す",
                kunyomiRomaji: "su(beru)",
                meaning: "ruling, governing"
            },
            {
                kanji: "基",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "もと",
                kunyomiRomaji: "moto, motoi",
                meaning: "fundamentals, counter for machines, foundation"
            },
            {
                kanji: "価",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "あたい",
                kunyomiRomaji: "atai",
                meaning: "value, price"
            },
            {
                kanji: "提",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "さ",
                kunyomiRomaji: "sa(geru)",
                meaning: "propose, take along, carry in hand"
            },
            {
                kanji: "挙",
                onyomi: "キョ",
                onyomiRomaji: "kyo",
                kunyomi: "あ",
                kunyomiRomaji: "a(geru), kozo(ru)",
                meaning: "raise, plan, project, behavior, actions"
            },
            {
                kanji: "応",
                onyomi: "オウ",
                onyomiRomaji: "ou",
                kunyomi: "こた",
                kunyomiRomaji: "kota(eru)",
                meaning: "apply, answer, yes, OK, reply, accept"
            },
            {
                kanji: "企",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "くわだ",
                kunyomiRomaji: "kuwada(teru), takura(mu)",
                meaning: "undertake, scheme, design, attempt, plan"
            },
            {
                kanji: "検",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "しら",
                kunyomiRomaji: "shira(beru)",
                meaning: "examination, investigate"
            },
            {
                kanji: "藤",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "ふじ",
                kunyomiRomaji: "fuji",
                meaning: "wisteria"
            },
            {
                kanji: "沢",
                onyomi: "タク",
                onyomiRomaji: "taku",
                kunyomi: "さわ",
                kunyomiRomaji: "sawa",
                meaning: "swamp, marsh, brilliance, grace"
            },
            {
                kanji: "裁",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "た",
                kunyomiRomaji: "ta(tsu), saba(ku)",
                meaning: "tailor, judge, decision, cut out (pattern)"
            },
            {
                kanji: "証",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "あかし",
                kunyomiRomaji: "akashi",
                meaning: "evidence, proof, certificate"
            },
            {
                kanji: "援",
                onyomi: "エン",
                onyomiRomaji: "en",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "abet, help, save"
            },
            {
                kanji: "可",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "べ",
                kunyomiRomaji: "be(ki)",
                meaning: "can, passable, mustn't, should not"
            },
            {
                kanji: "施",
                onyomi: "シ",
                onyomiRomaji: "shi, se",
                kunyomi: "ほどこ",
                kunyomiRomaji: "hodoko(su)",
                meaning: "give, bestow, perform, alms"
            },
            {
                kanji: "井",
                onyomi: "セイ",
                onyomiRomaji: "sei, shou",
                kunyomi: "い",
                kunyomiRomaji: "i",
                meaning: "well, well crib, town, community"
            },
            {
                kanji: "護",
                onyomi: "ゴ",
                onyomiRomaji: "go",
                kunyomi: "まも",
                kunyomiRomaji: "mamo(ru)",
                meaning: "safeguard, protect"
            },
            {
                kanji: "展",
                onyomi: "テン",
                onyomiRomaji: "ten",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "unfold, expand"
            },
            {
                kanji: "態",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "わざ",
                kunyomiRomaji: "waza(to)",
                meaning: "attitude, condition"
            },
            {
                kanji: "鮮",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "あざ",
                kunyomiRomaji: "aza(yaka)",
                meaning: "fresh, vivid, clear"
            },
            {
                kanji: "視",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "み",
                kunyomiRomaji: "mi(ru)",
                meaning: "inspection, regard as, see, look at"
            },
            {
                kanji: "条",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "article, clause, counter for articles"
            },
            {
                kanji: "幹",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "みき",
                kunyomiRomaji: "miki",
                meaning: "tree trunk, main part, talent, capability"
            },
            {
                kanji: "独",
                onyomi: "ドク",
                onyomiRomaji: "doku",
                kunyomi: "ひと",
                kunyomiRomaji: "hito(ri)",
                meaning: "single, alone, spontaneously"
            },
            {
                kanji: "宮",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu, guu, ku",
                kunyomi: "みや",
                kunyomiRomaji: "miya",
                meaning: "Shinto shrine, constellations, palace, princess"
            },
            {
                kanji: "率",
                onyomi: "ソツ",
                onyomiRomaji: "sotsu, ritsu",
                kunyomi: "ひき",
                kunyomiRomaji: "hiki(iru)",
                meaning: "ratio, rate, proportion, %, factor, lead"
            },
            {
                kanji: "衛",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "defense, protection"
            },
            {
                kanji: "張",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "は",
                kunyomiRomaji: "ha(ru)",
                meaning: "lengthen, counter for bows & stringed instruments, stretch, spread, put up (tent)"
            },

            {
                kanji: "監",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "oversee, official, govt office, rule, administer"
            },
            {
                kanji: "環",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "わ",
                kunyomiRomaji: "wa",
                meaning: "ring, circle, link, wheel"
            },
            {
                kanji: "審",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "つまび",
                kunyomiRomaji: "tsumabi(raka), tsubusa(ni)",
                meaning: "hearing, judge, trial"
            },
            {
                kanji: "義",
                onyomi: "ギ",
                onyomiRomaji: "gi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "righteousness, justice, morality, honor, loyalty, meaning"
            },
            {
                kanji: "訴",
                onyomi: "ソ",
                onyomiRomaji: "so",
                kunyomi: "うった",
                kunyomiRomaji: "utta(eru)",
                meaning: "accusation, sue, complain of pain, appeal to"
            },
            {
                kanji: "株",
                onyomi: "シュ",
                onyomiRomaji: "shu",
                kunyomi: "かぶ",
                kunyomiRomaji: "kabu",
                meaning: "stocks, stump, shares, stock, counter for small plants"
            },
            {
                kanji: "姿",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "すがた",
                kunyomiRomaji: "sugata",
                meaning: "figure, form, shape"
            },
            {
                kanji: "閣",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "tower, tall building, palace"
            },
            {
                kanji: "韓",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "から",
                kunyomiRomaji: "kara, igeta",
                meaning: "Korea"
            },
            {
                kanji: "衆",
                onyomi: "シュウ",
                onyomiRomaji: "shuu, shu",
                kunyomi: "おお",
                kunyomiRomaji: "oo(i)",
                meaning: "masses, great numbers, multitude, populace"
            },
            {
                kanji: "評",
                onyomi: "ヒョウ",
                onyomiRomaji: "hyou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "evaluate, criticism, comment"
            },
            {
                kanji: "岡",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "おか",
                kunyomiRomaji: "oka",
                meaning: "mount, hill, knoll"
            },
            {
                kanji: "影",
                onyomi: "エイ",
                onyomiRomaji: "ei",
                kunyomi: "かげ",
                kunyomiRomaji: "kage",
                meaning: "shadow, silhouette, phantom"
            },
            {
                kanji: "松",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "まつ",
                kunyomiRomaji: "matsu",
                meaning: "pine tree"
            },
            {
                kanji: "撃",
                onyomi: "ゲキ",
                onyomiRomaji: "geki",
                kunyomi: "う",
                kunyomiRomaji: "u(tsu)",
                meaning: "beat, attack, defeat, conquer"
            },
            {
                kanji: "佐",
                onyomi: "サ",
                onyomiRomaji: "sa",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "assistant, help"
            },
            {
                kanji: "核",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "nucleus, core, kernel"
            },
            {
                kanji: "整",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "ととの",
                kunyomiRomaji: "totono(eru)",
                meaning: "organize, arranging, tune, tone, meter, key (music)"
            },
            {
                kanji: "融",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "と",
                kunyomiRomaji: "to(keru)",
                meaning: "dissolve, melt"
            },
            {
                kanji: "製",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "made in..., manufacture"
            },
            {
                kanji: "票",
                onyomi: "ヒョウ",
                onyomiRomaji: "hyou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ballot, label, ticket, sign"
            },
            {
                kanji: "渉",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "わた",
                kunyomiRomaji: "wata(ru)",
                meaning: "ford, go cross, transit, ferry, import, involve"
            },
            {
                kanji: "響",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "ひび",
                kunyomiRomaji: "hibi(ku)",
                meaning: "echo, sound, resound, ring, vibrate"
            },
            {
                kanji: "推",
                onyomi: "スイ",
                onyomiRomaji: "sui",
                kunyomi: "お",
                kunyomiRomaji: "o(su)",
                meaning: "conjecture, infer, guess, suppose, support, push (for)"
            },
            {
                kanji: "請",
                onyomi: "セイ",
                onyomiRomaji: "sei, shin, shou",
                kunyomi: "こ",
                kunyomiRomaji: "ko(u), u(keru)",
                meaning: "solicit, invite, ask"
            },
            {
                kanji: "器",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "うつわ",
                kunyomiRomaji: "utsuwa",
                meaning: "utensil, vessel, receptacle, implement, instrument, ability, container, tool, set"
            },
            {
                kanji: "士",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "さむらい",
                kunyomiRomaji: "samurai",
                meaning: "gentleman, scholar, samurai"
            },
            {
                kanji: "討",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "う",
                kunyomiRomaji: "u(tsu)",
                meaning: "chastise, attack, defeat, destroy, conquer"
            },
            {
                kanji: "攻",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "せ",
                kunyomiRomaji: "se(meru)",
                meaning: "aggression, attack, criticize, polish"
            },
            {
                kanji: "崎",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "さき",
                kunyomiRomaji: "saki, sai, misaki",
                meaning: "promontory, cape, spit"
            },

            {
                kanji: "督",
                onyomi: "トク",
                onyomiRomaji: "toku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "coach, command, urge, lead, supervise"
            },
            {
                kanji: "授",
                onyomi: "ジュ",
                onyomiRomaji: "ju",
                kunyomi: "さず",
                kunyomiRomaji: "sazu(keru)",
                meaning: "impart, instruct, grant, confer"
            },
            {
                kanji: "催",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "もよう",
                kunyomiRomaji: "moyou(su), moyoo(su)",
                meaning: "sponsor, hold (a meeting), give (a dinner)"
            },
            {
                kanji: "及",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "およ",
                kunyomiRomaji: "oyo(bu), oyobi",
                meaning: "reach out, exert, exercise, cause"
            },
            {
                kanji: "憲",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "constitution, law"
            },
            {
                kanji: "離",
                onyomi: "リ",
                onyomiRomaji: "ri",
                kunyomi: "はな",
                kunyomiRomaji: "hana(reru)",
                meaning: "detach, separation, disjoin, digress"
            },
            {
                kanji: "激",
                onyomi: "ゲキ",
                onyomiRomaji: "geki",
                kunyomi: "はげ",
                kunyomiRomaji: "hage(shii)",
                meaning: "violent, get excited, enraged, chafe, incite"
            },
            {
                kanji: "摘",
                onyomi: "テキ",
                onyomiRomaji: "teki",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(mu)",
                meaning: "pinch, pick, pluck, trim, clip, summarize"
            },
            {
                kanji: "系",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "lineage, system"
            },
            {
                kanji: "批",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "criticism, strike"
            },
            {
                kanji: "郎",
                onyomi: "ロウ",
                onyomiRomaji: "rou",
                kunyomi: "おとこ",
                kunyomiRomaji: "otoko",
                meaning: "son, counter for sons"
            },
            {
                kanji: "健",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "すこ",
                kunyomiRomaji: "suko(yaka)",
                meaning: "healthy, health, strength, persistence"
            },
            {
                kanji: "従",
                onyomi: "ジュウ",
                onyomiRomaji: "juu, shou, ju",
                kunyomi: "したが",
                kunyomiRomaji: "shitaga(u), yori",
                meaning: "accompany, obey, submit to, comply, follow, secondary, incidental, subordinate"
            },
            {
                kanji: "修",
                onyomi: "シュウ",
                onyomiRomaji: "shuu, shu",
                kunyomi: "おさ",
                kunyomiRomaji: "osa(meru)",
                meaning: "discipline, conduct oneself well, study, master"
            },
            {
                kanji: "隊",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "regiment, party, company, squad"
            },
            {
                kanji: "織",
                onyomi: "ショク",
                onyomiRomaji: "shoku, shiki",
                kunyomi: "お",
                kunyomiRomaji: "o(ru), ori, -ori, -o(ri)",
                meaning: "weave, fabric"
            },
            {
                kanji: "拡",
                onyomi: "カク",
                onyomiRomaji: "kaku, kou",
                kunyomi: "ひろ",
                kunyomiRomaji: "hiro(garu)",
                meaning: "broaden, extend, expand, enlarge"
            },
            {
                kanji: "故",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "ゆえ",
                kunyomiRomaji: "yue, furu(i), moto",
                meaning: "happenstance, especially, intentionally, reason, cause, circumstances, the late, therefore, consequently"
            },
            {
                kanji: "振",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "ふ",
                kunyomiRomaji: "fu(ru)",
                meaning: "shake, wave, wag, swing"
            },
            {
                kanji: "弁",
                onyomi: "ベン",
                onyomiRomaji: "ben, hen",
                kunyomi: "かんむり",
                kunyomiRomaji: "kanmuri, wakama(eru), wa(keru), hanabira, araso(u)",
                meaning: "valve, petal, braid, speech, dialect, discrimination, dispose of, distinguish, conical cap"
            },
            {
                kanji: "就",
                onyomi: "シュウ",
                onyomiRomaji: "shuu, ju",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(ku)",
                meaning: "concerning, settle, take position, depart, study, per"
            },
            {
                kanji: "異",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "こと",
                kunyomiRomaji: "koto, koto(naru), ke",
                meaning: "uncommon, different, queerness, strangeness, wonderful, curious, unusual"
            },
            {
                kanji: "献",
                onyomi: "ケン",
                onyomiRomaji: "ken, kon",
                kunyomi: "たてまつ",
                kunyomiRomaji: "tatematsu(ru)",
                meaning: "offering, counter for drinks, present, offer"
            },
            {
                kanji: "厳",
                onyomi: "ゲン",
                onyomiRomaji: "gen, gon",
                kunyomi: "おごそ",
                kunyomiRomaji: "ogoso(ka), kibi(shii), ika(meshii), itsukushi",
                meaning: "stern, strictness, severity, rigidity"
            },
            {
                kanji: "維",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "fiber, tie, rope"
            },
            {
                kanji: "浜",
                onyomi: "ヒン",
                onyomiRomaji: "hin",
                kunyomi: "はま",
                kunyomiRomaji: "hama",
                meaning: "seacoast, beach, seashore"
            },
            {
                kanji: "遺",
                onyomi: "イ",
                onyomiRomaji: "i, yui",
                kunyomi: "のこ",
                kunyomiRomaji: "noko(su)",
                meaning: "bequeath, leave behind, reserve"
            },
            {
                kanji: "塁",
                onyomi: "ルイ",
                onyomiRomaji: "rui, rai, sui",
                kunyomi: "とりで",
                kunyomiRomaji: "toride",
                meaning: "bases, fort, rampart, walls, base(ball)"
            },
            {
                kanji: "邦",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "くに",
                kunyomiRomaji: "kuni",
                meaning: "home country, country, Japan"
            },
            {
                kanji: "素",
                onyomi: "ソ",
                onyomiRomaji: "so, su",
                kunyomi: "もと",
                kunyomiRomaji: "moto",
                meaning: "elementary, principle, naked, uncovered"
            },

            {
                kanji: "遣",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "つか",
                kunyomiRomaji: "tsuka(u), -tsuka(i), -dzuka(i), ya(ru)",
                meaning: "dispatch, despatch, send, give, donate, do, undertake"
            },
            {
                kanji: "抗",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "あらが",
                kunyomiRomaji: "araga(u)",
                meaning: "confront, resist, defy, oppose"
            },
            {
                kanji: "模",
                onyomi: "モ",
                onyomiRomaji: "mo, bo",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "imitation, copy, mock"
            },
            {
                kanji: "雄",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "お",
                kunyomiRomaji: "o-, osu, on",
                meaning: "masculine, male, hero, leader, superiority, excellence"
            },
            {
                kanji: "益",
                onyomi: "エキ",
                onyomiRomaji: "eki, yaku",
                kunyomi: "ま",
                kunyomiRomaji: "ma(su)",
                meaning: "benefit, gain, profit, advantage"
            },
            {
                kanji: "緊",
                onyomi: "キン",
                onyomiRomaji: "kin",
                kunyomi: "し",
                kunyomiRomaji: "shi(meru)",
                meaning: "tense, solid, hard, reliable, tight"
            },
            {
                kanji: "標",
                onyomi: "ヒョウ",
                onyomiRomaji: "hyou",
                kunyomi: "しるべ",
                kunyomiRomaji: "shirube, shirushi",
                meaning: "signpost, seal, mark, stamp, imprint, symbol, emblem, trademark, evidence, souvenir, target"
            },
            {
                kanji: "宣",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "のたま",
                kunyomiRomaji: "notama(u)",
                meaning: "proclaim, say, announce"
            },
            {
                kanji: "昭",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "shining, bright"
            },
            {
                kanji: "廃",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "すた",
                kunyomiRomaji: "suta(reru)",
                meaning: "abolish, obsolete, cessation, discarding, abandon"
            },
            {
                kanji: "伊",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "かれ",
                kunyomiRomaji: "kare",
                meaning: "Italy, that one"
            },
            {
                kanji: "江",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "え",
                kunyomiRomaji: "e",
                meaning: "creek, inlet, bay"
            },
            {
                kanji: "僚",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "colleague, official, companion"
            },
            {
                kanji: "吉",
                onyomi: "キチ",
                onyomiRomaji: "kichi, kitsu",
                kunyomi: "よし",
                kunyomiRomaji: "yoshi",
                meaning: "good luck, joy, congratulations"
            },
            {
                kanji: "盛",
                onyomi: "セイ",
                onyomiRomaji: "sei, jou",
                kunyomi: "も",
                kunyomiRomaji: "mo(ru), saka(ru)",
                meaning: "boom, prosper, copulate"
            },
            {
                kanji: "皇",
                onyomi: "コウ",
                onyomiRomaji: "kou, ou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "emperor"
            },
            {
                kanji: "臨",
                onyomi: "リン",
                onyomiRomaji: "rin",
                kunyomi: "のぞ",
                kunyomiRomaji: "nozo(mu)",
                meaning: "look to, face, meet, confront, attend, call on"
            },
            {
                kanji: "踏",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "ふ",
                kunyomiRomaji: "fu(mu)",
                meaning: "step, trample, carry through, appraise, evade payment"
            },
            {
                kanji: "壊",
                onyomi: "カイ",
                onyomiRomaji: "kai, e",
                kunyomi: "こわ",
                kunyomiRomaji: "kowa(su), yabu(ru)",
                meaning: "demolition, break, destroy"
            },
            {
                kanji: "債",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "bond, loan, debt"
            },
            {
                kanji: "興",
                onyomi: "コウ",
                onyomiRomaji: "kou, kyou",
                kunyomi: "おこ",
                kunyomiRomaji: "oko(su)",
                meaning: "entertain, revive, retrieve, interest, pleasure"
            },
            {
                kanji: "源",
                onyomi: "ゲン",
                onyomiRomaji: "gen",
                kunyomi: "みなもと",
                kunyomiRomaji: "minamoto",
                meaning: "source, origin"
            },
            {
                kanji: "儀",
                onyomi: "ギ",
                onyomiRomaji: "gi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ceremony, rule, affair, case, a matter"
            },
            {
                kanji: "創",
                onyomi: "ソウ",
                onyomiRomaji: "sou, shou",
                kunyomi: "つく",
                kunyomiRomaji: "tsuku(ru), haji(meru), sazu, kezu(shikeru)",
                meaning: "genesis, wound, injury, hurt, start, originate"
            },
            {
                kanji: "障",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "さわ",
                kunyomiRomaji: "sawa(ru)",
                meaning: "hinder, hurt, harm"
            },
            {
                kanji: "継",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(gu), mama-",
                meaning: "inherit, succeed, continue, patch, graft (tree)"
            },
            {
                kanji: "筋",
                onyomi: "キン",
                onyomiRomaji: "kin",
                kunyomi: "すじ",
                kunyomiRomaji: "suji",
                meaning: "muscle, sinew, tendon, fiber, plot, plan, descent"
            },
            {
                kanji: "狙",
                onyomi: "ソ",
                onyomiRomaji: "so, sho",
                kunyomi: "ねら",
                kunyomiRomaji: "nera(u)",
                meaning: "aim at, sight, shadow, stalk"
            },
            {
                kanji: "闘",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "たたか",
                kunyomiRomaji: "tataka(u), araso(u)",
                meaning: "fight, war"
            },
            {
                kanji: "葬",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "ほうむ",
                kunyomiRomaji: "houmu(ru)",
                meaning: "interment, bury, shelve"
            },

            {
                kanji: "避",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "さ",
                kunyomiRomaji: "sa(keru), yo(keru)",
                meaning: "evade, avoid, avert, ward off, shirk, shun"
            },
            {
                kanji: "司",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "つかさど",
                kunyomiRomaji: "tsukasado(ru)",
                meaning: "director, official, govt office, rule, administer"
            },
            {
                kanji: "康",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ease, peace"
            },
            {
                kanji: "善",
                onyomi: "ゼン",
                onyomiRomaji: "zen",
                kunyomi: "よ",
                kunyomiRomaji: "yo(i), i(i), yoshi(tosuru)",
                meaning: "virtuous, good, goodness"
            },
            {
                kanji: "逮",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "apprehend, chase"
            },
            {
                kanji: "迫",
                onyomi: "ハク",
                onyomiRomaji: "haku",
                kunyomi: "せま",
                kunyomiRomaji: "sema(aru)",
                meaning: "urge, force, imminent, spur on"
            },
            {
                kanji: "惑",
                onyomi: "ワク",
                onyomiRomaji: "waku",
                kunyomi: "まど",
                kunyomiRomaji: "mado(u)",
                meaning: "beguile, delusion, perplexity"
            },
            {
                kanji: "崩",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "くず",
                kunyomiRomaji: "kuzu(reru), -kuzu(re)",
                meaning: "crumble, die, demolish, level"
            },
            {
                kanji: "紀",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "chronicle, account, narrative, history, annals, geologic period"
            },
            {
                kanji: "聴",
                onyomi: "チョウ",
                onyomiRomaji: "chou, tei",
                kunyomi: "き",
                kunyomiRomaji: "ki(ku), yuru(su)",
                meaning: "listen, headstrong, naughty, careful inquiry"
            },
            {
                kanji: "脱",
                onyomi: "ダツ",
                onyomiRomaji: "datsu",
                kunyomi: "ぬ",
                kunyomiRomaji: "nu(gu)",
                meaning: "undress, removing, escape from, get rid of, be left out, take off"
            },
            {
                kanji: "級",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "class, rank, grade"
            },
            {
                kanji: "博",
                onyomi: "ハク",
                onyomiRomaji: "haku, baku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "Dr., command, esteem, Ph.D."
            },
            {
                kanji: "締",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "し",
                kunyomiRomaji: "shi(maru), -shi(me), -ji(me)",
                meaning: "tighten, tie, shut, lock, fasten"
            },
            {
                kanji: "救",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "すく",
                kunyomiRomaji: "suku(u)",
                meaning: "salvation, save, help, rescue, reclaim"
            },
            {
                kanji: "執",
                onyomi: "シツ",
                onyomiRomaji: "shitsu, shuu",
                kunyomi: "と",
                kunyomiRomaji: "to(ru)",
                meaning: "tenacious, take hold, grasp, take to heart"
            },
            {
                kanji: "房",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "ふさ",
                kunyomiRomaji: "fusa",
                meaning: "tassel, tuft, fringe, bunch, lock (hair), segment (orange), house, room"
            },
            {
                kanji: "撤",
                onyomi: "テツ",
                onyomiRomaji: "tetsu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "remove, withdraw, disarm, dismantle, reject, exclude"
            },
            {
                kanji: "削",
                onyomi: "サク",
                onyomiRomaji: "saku",
                kunyomi: "けず",
                kunyomiRomaji: "kezu(ru), hatsu(ru), so(gu)",
                meaning: "plane, sharpen, whittle, pare, shave"
            },
            {
                kanji: "密",
                onyomi: "ミツ",
                onyomiRomaji: "mitsu",
                kunyomi: "ひそ",
                kunyomiRomaji: "hiso(ka)",
                meaning: "secrecy, density (pop), minuteness, carefulness"
            },
            {
                kanji: "措",
                onyomi: "ソ",
                onyomiRomaji: "so",
                kunyomi: "お",
                kunyomiRomaji: "o(ku)",
                meaning: "set aside, give up, suspend, discontinue, lay aside, except"
            },
            {
                kanji: "志",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "こころざ",
                kunyomiRomaji: "kokoroza(su), kokorozashi",
                meaning: "intention, plan, resolve, aspire, motive, hopes, shilling"
            },
            {
                kanji: "載",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "の",
                kunyomiRomaji: "no(seru)",
                meaning: "ride, board, get on, place, spread, 10**44, record, publish"
            },
            {
                kanji: "陣",
                onyomi: "ジン",
                onyomiRomaji: "jin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "camp, battle array, ranks, position, sudden, brief time"
            },
            {
                kanji: "我",
                onyomi: "ガ",
                onyomiRomaji: "ga",
                kunyomi: "われ",
                kunyomiRomaji: "ware, wa, wa(ga)-, waga-",
                meaning: "ego, I, selfish, our, oneself"
            },
            {
                kanji: "為",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "ため",
                kunyomiRomaji: "tame, na(ru), su(ru), tari, tsuku(ru), nari",
                meaning: "do, change, make, benefit, welfare, be of use, reach to, try, practice, cost, serve as, good, advantage, as a result of"
            },
            {
                kanji: "抑",
                onyomi: "ヨク",
                onyomiRomaji: "yoku",
                kunyomi: "おさ",
                kunyomiRomaji: "osa(eru)",
                meaning: "repress, well, now, in the first place, push, shove, press, seal, do in spite of"
            },
            {
                kanji: "幕",
                onyomi: "マク",
                onyomiRomaji: "maku, baku",
                kunyomi: "とばり",
                kunyomiRomaji: "tobari",
                meaning: "curtain, bunting, act of play"
            },
            {
                kanji: "染",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "そ",
                kunyomiRomaji: "so(meru), shi(meru)",
                meaning: "dye, color, paint, stain, print"
            },
            {
                kanji: "奈",
                onyomi: "ナ",
                onyomiRomaji: "na, nai, dai",
                kunyomi: "いかん",
                kunyomiRomaji: "ikan, karanashi",
                meaning: "Nara, what?"
            },

            {
                kanji: "傷",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "きず",
                kunyomiRomaji: "kizu, ita(mu)",
                meaning: "wound, hurt, injure, impair, pain, injury, cut, gash, scar, weak point"
            },
            {
                kanji: "択",
                onyomi: "タク",
                onyomiRomaji: "taku",
                kunyomi: "えら",
                kunyomiRomaji: "era(bu)",
                meaning: "choose, select, elect, prefer"
            },
            {
                kanji: "秀",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "ひい",
                kunyomiRomaji: "hii(deru)",
                meaning: "excel, excellence, beauty, surpass"
            },
            {
                kanji: "徴",
                onyomi: "チョウ",
                onyomiRomaji: "chou, chi",
                kunyomi: "しるし",
                kunyomiRomaji: "shirushi",
                meaning: "indications, sign, omen, symptom, collect, seek, refer to, question"
            },
            {
                kanji: "弾",
                onyomi: "ダン",
                onyomiRomaji: "dan, tan",
                kunyomi: "ひ",
                kunyomiRomaji: "hi(ku), -hi(ki), hazu(mu), tama, haji(ku), tada(su)",
                meaning: "bullet, twang, flip, snap"
            },
            {
                kanji: "償",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "つぐな",
                kunyomiRomaji: "tsuguna(u)",
                meaning: "reparation, make up for, recompense, redeem"
            },
            {
                kanji: "功",
                onyomi: "コウ",
                onyomiRomaji: "kou, ko",
                kunyomi: "いさお",
                kunyomiRomaji: "isao",
                meaning: "achievement, merits, success, honor, credit"
            },
            {
                kanji: "拠",
                onyomi: "キョ",
                onyomiRomaji: "kyo, ko",
                kunyomi: "よ",
                kunyomiRomaji: "yo(ru)",
                meaning: "foothold, based on, follow, therefore"
            },
            {
                kanji: "秘",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "ひ",
                kunyomiRomaji: "hi(meru), hiso(ka), kaku(su)",
                meaning: "secret, conceal"
            },
            {
                kanji: "拒",
                onyomi: "キョ",
                onyomiRomaji: "kyo, go",
                kunyomi: "こば",
                kunyomiRomaji: "koba(mu)",
                meaning: "repel, refuse, reject, decline"
            },
            {
                kanji: "刑",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "punish, penalty, sentence, punishment"
            },
            {
                kanji: "塚",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "つか",
                kunyomiRomaji: "tsuka, -dzuka",
                meaning: "hillock, mound"
            },
            {
                kanji: "致",
                onyomi: "チ",
                onyomiRomaji: "chi",
                kunyomi: "いた",
                kunyomiRomaji: "ita(su)",
                meaning: "doth, do, send, forward, cause, exert, incur, engage"
            },
            {
                kanji: "繰",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "く",
                kunyomiRomaji: "ku(ru)",
                meaning: "winding, reel, spin, turn (pages), look up, refer to"
            },
            {
                kanji: "尾",
                onyomi: "ビ",
                onyomiRomaji: "bi",
                kunyomi: "お",
                kunyomiRomaji: "o",
                meaning: "tail, end, counter for fish, lower slope of mountain"
            },
            {
                kanji: "描",
                onyomi: "ビョウ",
                onyomiRomaji: "byou",
                kunyomi: "えが",
                kunyomiRomaji: "ega(ku), ka(ku)",
                meaning: "sketch, compose, write, draw, paint"
            },
            {
                kanji: "鈴",
                onyomi: "レイ",
                onyomiRomaji: "rei, rin",
                kunyomi: "すず",
                kunyomiRomaji: "suzu",
                meaning: "small bell, buzzer"
            },
            {
                kanji: "盤",
                onyomi: "バン",
                onyomiRomaji: "ban",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "tray, shallow bowl, platter, tub, board, phonograph record"
            },
            {
                kanji: "項",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "うなじ",
                kunyomiRomaji: "unaji",
                meaning: "paragraph, nape of neck, clause, item, term (expression)"
            },
            {
                kanji: "喪",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "も",
                kunyomiRomaji: "mo",
                meaning: "miss, mourning"
            },
            {
                kanji: "伴",
                onyomi: "ハン",
                onyomiRomaji: "han, ban",
                kunyomi: "ともな",
                kunyomiRomaji: "tomona(u)",
                meaning: "consort, accompany, bring with, companion"
            },
            {
                kanji: "養",
                onyomi: "ヨウ",
                onyomiRomaji: "you, ryou",
                kunyomi: "やしな",
                kunyomiRomaji: "yashina(u)",
                meaning: "foster, bring up, rear, develop, nurture"
            },
            {
                kanji: "懸",
                onyomi: "ケン",
                onyomiRomaji: "ken, ke",
                kunyomi: "か",
                kunyomiRomaji: "ka(keru)",
                meaning: "state of suspension, hang, depend, consult, distant, far apart"
            },
            {
                kanji: "街",
                onyomi: "ガイ",
                onyomiRomaji: "gai, kai",
                kunyomi: "まち",
                kunyomiRomaji: "machi",
                meaning: "boulevard, street, town"
            },
            {
                kanji: "契",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "ちぎ",
                kunyomiRomaji: "chigi(ru)",
                meaning: "pledge, promise, vow"
            },
            {
                kanji: "掲",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "かか",
                kunyomiRomaji: "kaka(geru)",
                meaning: "put up (a notice), put up, hoist, display, hang out, publish, describe"
            },
            {
                kanji: "躍",
                onyomi: "ヤク",
                onyomiRomaji: "yaku",
                kunyomi: "おど",
                kunyomiRomaji: "odo(ru)",
                meaning: "leap, dance, skip"
            },
            {
                kanji: "棄",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "す",
                kunyomiRomaji: "su(teru)",
                meaning: "abandon, throw away, discard, resign, reject, sacrifice"
            },
            {
                kanji: "邸",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "やしき",
                kunyomiRomaji: "yashiki",
                meaning: "residence, mansion"
            },
            {
                kanji: "縮",
                onyomi: "シュク",
                onyomiRomaji: "shuku",
                kunyomi: "ちぢ",
                kunyomiRomaji: "chidji(mu)",
                meaning: "shrink, contract, shrivel, wrinkle, reduce"
            },

            {
                kanji: "還",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "かえ",
                kunyomiRomaji: "kae(ru)",
                meaning: "send back, return"
            },
            {
                kanji: "属",
                onyomi: "ゾク",
                onyomiRomaji: "zoku, shoku",
                kunyomi: "さかん",
                kunyomiRomaji: "sakan, tsuku, yakara",
                meaning: "belong, genus, subordinate official, affiliated"
            },
            {
                kanji: "慮",
                onyomi: "リョ",
                onyomiRomaji: "ryo",
                kunyomi: "おもんぱく",
                kunyomiRomaji: "omonpaku(ru)",
                meaning: "prudence, thought, concern, consider, deliberate, fear"
            },
            {
                kanji: "枠",
                onyomi: "",
                onyomiRomaji: "",
                kunyomi: "わく",
                kunyomiRomaji: "waku",
                meaning: "frame, framework, spindle, spool, bounding-box"
            },
            {
                kanji: "恵",
                onyomi: "ケイ",
                onyomiRomaji: "kei, e",
                kunyomi: "めぐ",
                kunyomiRomaji: "megu(mu)",
                meaning: "favor, blessing, grace, kindness"
            },
            {
                kanji: "露",
                onyomi: "ロ",
                onyomiRomaji: "ro, rou",
                kunyomi: "つゆ",
                kunyomiRomaji: "tsuyu",
                meaning: "dew, tears, expose, Russia"
            },
            {
                kanji: "沖",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "おき",
                kunyomiRomaji: "oki, okitsu, chuu(suru), waku",
                meaning: "open sea, offing, rise high into sky"
            },
            {
                kanji: "緩",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "ゆる",
                kunyomiRomaji: "yuru(i)",
                meaning: "slacken, loosen, relax, lessen, be moderate, ease"
            },
            {
                kanji: "節",
                onyomi: "セツ",
                onyomiRomaji: "setsu, sechi",
                kunyomi: "ふし",
                kunyomiRomaji: "fushi, -bushi, notto",
                meaning: "node, season, period, occasion, verse, clause, stanza, honor, joint, knuckle, knob, knot, tune, melody"
            },
            {
                kanji: "需",
                onyomi: "ジュ",
                onyomiRomaji: "ju",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "demand, request, need"
            },
            {
                kanji: "射",
                onyomi: "シャ",
                onyomiRomaji: "sha",
                kunyomi: "い",
                kunyomiRomaji: "i(ru), sa(su), u(tsu)",
                meaning: "shoot, shine into, onto, archery"
            },
            {
                kanji: "購",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "subscription, buy"
            },
            {
                kanji: "揮",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "ふる",
                kunyomiRomaji: "furu(u)",
                meaning: "brandish, wave, wag, swing, shake"
            },
            {
                kanji: "充",
                onyomi: "ジュウ",
                onyomiRomaji: "juu",
                kunyomi: "あ",
                kunyomiRomaji: "a(teru), mi(tasu)",
                meaning: "allot, fill"
            },
            {
                kanji: "貢",
                onyomi: "コウ",
                onyomiRomaji: "kou, ku",
                kunyomi: "みつ",
                kunyomiRomaji: "mitsu(gu)",
                meaning: "tribute, support, finance"
            },
            {
                kanji: "鹿",
                onyomi: "ロク",
                onyomiRomaji: "roku",
                kunyomi: "しか",
                kunyomiRomaji: "shika, ka",
                meaning: "deer"
            },
            {
                kanji: "却",
                onyomi: "キャク",
                onyomiRomaji: "kyaku",
                kunyomi: "かえ",
                kunyomiRomaji: "kae(tte), shirizo(ku)",
                meaning: "instead, on the contrary, rather, step back, withdraw, retreat"
            },
            {
                kanji: "端",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "はし",
                kunyomiRomaji: "hashi, ha, hata, -bata, hana",
                meaning: "edge, origin, end, point, border, verge, cape"
            },
            {
                kanji: "賃",
                onyomi: "チン",
                onyomiRomaji: "chin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "fare, fee, hire, rent, wages, charge"
            },
            {
                kanji: "獲",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "え",
                kunyomiRomaji: "e(ru)",
                meaning: "seize, get, find, earn, acquire, can, may, able to"
            },
            {
                kanji: "郡",
                onyomi: "グン",
                onyomiRomaji: "gun",
                kunyomi: "こおり",
                kunyomiRomaji: "koori",
                meaning: "county, district"
            },
            {
                kanji: "併",
                onyomi: "ヘイ",
                onyomiRomaji: "hei",
                kunyomi: "あわ",
                kunyomiRomaji: "awa(seru)",
                meaning: "join, get together, unite, collective"
            },
            {
                kanji: "徹",
                onyomi: "テツ",
                onyomiRomaji: "tetsu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "penetrate, clear, pierce, strike home, sit up (all night)"
            },
            {
                kanji: "貴",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "たっと",
                kunyomiRomaji: "tatto(i), touto(i)",
                meaning: "precious, value, prize, esteem, honor"
            },
            {
                kanji: "埼",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "さき",
                kunyomiRomaji: "saki, sai, misaki",
                meaning: "cape, spit, promontory"
            },
            {
                kanji: "衝",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(ku)",
                meaning: "collide, brunt, highway, opposition (astronomy), thrust, pierce, stab, prick"
            },
            {
                kanji: "焦",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "こ",
                kunyomiRomaji: "ko(geru), ase(ru), ji(reru)",
                meaning: "char, hurry, impatient, irritate, burn, scorch, singe"
            },
            {
                kanji: "奪",
                onyomi: "ダツ",
                onyomiRomaji: "datsu",
                kunyomi: "うば",
                kunyomiRomaji: "uba(u)",
                meaning: "rob, take by force, snatch away, dispossess, plunder, usurp"
            },
            {
                kanji: "災",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "わざわ",
                kunyomiRomaji: "wazawa(i)",
                meaning: "disaster, calamity, woe, curse, evil"
            },
            {
                kanji: "浦",
                onyomi: "ホ",
                onyomiRomaji: "ho",
                kunyomi: "うら",
                kunyomiRomaji: "ura",
                meaning: "bay, creek, inlet, gulf, beach, seacoast"
            },

            {
                kanji: "析",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "chop, divide, tear, analyze"
            },
            {
                kanji: "譲",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "ゆず",
                kunyomiRomaji: "yuzu(ru)",
                meaning: "defer, turnover, transfer, convey"
            },
            {
                kanji: "称",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "たた",
                kunyomiRomaji: "tata(eru), tona(eru), a(geru), kana(u), haka(ri), home(ru)",
                meaning: "appellation, praise, admire, name, title, fame"
            },
            {
                kanji: "納",
                onyomi: "ノウ",
                onyomiRomaji: "nou, natsu, na, nan, tou",
                kunyomi: "おさ",
                kunyomiRomaji: "osa(meru), -osa(meru)",
                meaning: "settlement, obtain, reap, pay, supply, store"
            },
            {
                kanji: "樹",
                onyomi: "ジュ",
                onyomiRomaji: "ju",
                kunyomi: "き",
                kunyomiRomaji: "ki",
                meaning: "timber, trees, wood, establish, set up"
            },
            {
                kanji: "挑",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "いど",
                kunyomiRomaji: "ido(mu)",
                meaning: "challenge, contend for, make love to"
            },
            {
                kanji: "誘",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "さそ",
                kunyomiRomaji: "saso(u), izana(u)",
                meaning: "entice, lead, tempt, invite, ask, call for, seduce, allure"
            },
            {
                kanji: "紛",
                onyomi: "フン",
                onyomiRomaji: "fun",
                kunyomi: "まぎ",
                kunyomiRomaji: "magi(reru), -magi(re)",
                meaning: "distract, be mistaken for, go astray, divert"
            },
            {
                kanji: "至",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "いた",
                kunyomiRomaji: "ita(ru)",
                meaning: "climax, arrive, proceed, reach, attain, result in"
            },
            {
                kanji: "宗",
                onyomi: "シュウ",
                onyomiRomaji: "shuu, sou",
                kunyomi: "むね",
                kunyomiRomaji: "mune",
                meaning: "religion, sect, denomination, main point, origin, essence"
            },
            {
                kanji: "促",
                onyomi: "ソク",
                onyomiRomaji: "soku",
                kunyomi: "うなが",
                kunyomiRomaji: "unaga(su)",
                meaning: "stimulate, urge, press, demand, incite"
            },
            {
                kanji: "慎",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "つつし",
                kunyomiRomaji: "tsutsushi(mu), tsutsu(mashii), tsutsushi",
                meaning: "humility, be careful, discreet, prudent"
            },
            {
                kanji: "控",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "ひか",
                kunyomiRomaji: "hika(eru)",
                meaning: "withdraw, draw in, hold back, refrain from, be moderate"
            },
            {
                kanji: "智",
                onyomi: "チ",
                onyomiRomaji: "chi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "wisdom, intellect, reason"
            },
            {
                kanji: "握",
                onyomi: "アク",
                onyomiRomaji: "aku",
                kunyomi: "にぎ",
                kunyomiRomaji: "nigi(ru)",
                meaning: "grip, hold, mould sushi, bribe"
            },
            {
                kanji: "宙",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "mid-air, air, space, sky, memorization, interval of time"
            },
            {
                kanji: "俊",
                onyomi: "シュン",
                onyomiRomaji: "shun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "sagacious, genius, excellence"
            },
            {
                kanji: "銭",
                onyomi: "セン",
                onyomiRomaji: "sen, zen",
                kunyomi: "ぜに",
                kunyomiRomaji: "zeni, suki",
                meaning: "coin, .01 yen, money"
            },
            {
                kanji: "渋",
                onyomi: "ジュウ",
                onyomiRomaji: "juu, shuu",
                kunyomi: "しぶ",
                kunyomiRomaji: "shibu, shibu(i)",
                meaning: "astringent, hesitate, reluctant, have diarrhea"
            },
            {
                kanji: "銃",
                onyomi: "ジュウ",
                onyomiRomaji: "juu",
                kunyomi: "つつ",
                kunyomiRomaji: "tsutsu",
                meaning: "gun, arms"
            },
            {
                kanji: "操",
                onyomi: "ソウ",
                onyomiRomaji: "sou, san",
                kunyomi: "みさお",
                kunyomiRomaji: "misao, ayatsu(ru)",
                meaning: "maneuver, manipulate, operate, steer, chastity, virginity, fidelity"
            },
            {
                kanji: "携",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "たずさ",
                kunyomiRomaji: "tazusa(eru)",
                meaning: "portable, carry (in hand), armed with, bring along"
            },
            {
                kanji: "診",
                onyomi: "シン",
                onyomiRomaji: "み(る)",
                kunyomi: "み",
                kunyomiRomaji: "mi(ru)",
                meaning: "checkup, seeing, diagnose, examine"
            },
            {
                kanji: "託",
                onyomi: "タク",
                onyomiRomaji: "taku",
                kunyomi: "かこつ",
                kunyomiRomaji: "kakotsu(keru), kako(tsu)",
                meaning: "consign, requesting, entrusting with, pretend, hint"
            },
            {
                kanji: "撮",
                onyomi: "サツ",
                onyomiRomaji: "satsu",
                kunyomi: "と",
                kunyomiRomaji: "to(ru), tsuma(mu), -do(ri)",
                meaning: "snapshot, take pictures"
            },
            {
                kanji: "誕",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "nativity, be born, declension, lie, be arbitrary"
            },
            {
                kanji: "侵",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "おか",
                kunyomiRomaji: "oka(su)",
                meaning: "encroach, invade, raid, trespass, violate"
            },
            {
                kanji: "括",
                onyomi: "カツ",
                onyomiRomaji: "katsu",
                kunyomi: "くく",
                kunyomiRomaji: "kuku(ru)",
                meaning: "fasten, tie up, arrest, constrict"
            },
            {
                kanji: "謝",
                onyomi: "シャ",
                onyomiRomaji: "sha",
                kunyomi: "あやま",
                kunyomiRomaji: "ayama(ru)",
                meaning: "apologize, thank, refuse"
            },
            {
                kanji: "孝",
                onyomi: "コウ",
                onyomiRomaji: "kou, kyou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "filial piety, child's respect"
            },

            {
                kanji: "駆",
                onyomi: "ク",
                onyomiRomaji: "ku",
                kunyomi: "か",
                kunyomiRomaji: "ka(keru)",
                meaning: "drive, run, gallop, advance, inspire, impel"
            },
            {
                kanji: "透",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "す",
                kunyomiRomaji: "su(ku), tou(ru)",
                meaning: "transparent, permeate, filter, penetrate"
            },
            {
                kanji: "津",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "つ",
                kunyomiRomaji: "tsu",
                meaning: "haven, port, harbor, ferry"
            },
            {
                kanji: "壁",
                onyomi: "ヘキ",
                onyomiRomaji: "heki",
                kunyomi: "かべ",
                kunyomiRomaji: "kabe",
                meaning: "wall, lining (stomach), fence"
            },
            {
                kanji: "稲",
                onyomi: "トウ",
                onyomiRomaji: "tou, te",
                kunyomi: "いね",
                kunyomiRomaji: "ine, ina-",
                meaning: "rice plant"
            },
            {
                kanji: "仮",
                onyomi: "カ",
                onyomiRomaji: "ka, ke",
                kunyomi: "かり",
                kunyomiRomaji: "kari, kari-",
                meaning: "sham, temporary, interim, assumed (name), informal"
            },
            {
                kanji: "裂",
                onyomi: "レツ",
                onyomiRomaji: "retsu",
                kunyomi: "さ",
                kunyomiRomaji: "sa(ku), -gi(re)",
                meaning: "split, rend, tear"
            },
            {
                kanji: "敏",
                onyomi: "ビン",
                onyomiRomaji: "bin",
                kunyomi: "さとい",
                kunyomiRomaji: "satoi",
                meaning: "cleverness, agile, alert"
            },
            {
                kanji: "是",
                onyomi: "ゼ",
                onyomiRomaji: "ze, shi",
                kunyomi: "これ",
                kunyomiRomaji: "kore, kono, koko",
                meaning: "just so, this, right, justice"
            },
            {
                kanji: "排",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "repudiate, exclude, expel, reject, line up, arrange"
            },
            {
                kanji: "裕",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "abundant, rich, fertile"
            },
            {
                kanji: "堅",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "かた",
                kunyomiRomaji: "kata(i), -gata(i)",
                meaning: "strict, hard, solid, tough, tight, reliable"
            },
            {
                kanji: "訳",
                onyomi: "ヤク",
                onyomiRomaji: "yaku",
                kunyomi: "わけ",
                kunyomiRomaji: "wake",
                meaning: "translate, reason, circumstance, case"
            },
            {
                kanji: "芝",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "しば",
                kunyomiRomaji: "shiba",
                meaning: "turf, lawn"
            },
            {
                kanji: "綱",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "つな",
                kunyomiRomaji: "tsuna",
                meaning: "hawser, class (genus), rope, cord, cable"
            },
            {
                kanji: "典",
                onyomi: "テン",
                onyomiRomaji: "ten, den",
                kunyomi: "ふみ",
                kunyomiRomaji: "fumi, nori",
                meaning: "code, ceremony, law, rule"
            },
            {
                kanji: "賀",
                onyomi: "ガ",
                onyomiRomaji: "ga",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "congratulations, joy"
            },
            {
                kanji: "扱",
                onyomi: "ソウ",
                onyomiRomaji: "sou, kyuu",
                kunyomi: "あつか",
                kunyomiRomaji: "atsuka(i), ko(ku)",
                meaning: "handle, entertain, thresh, strip"
            },
            {
                kanji: "顧",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "かえり",
                kunyomiRomaji: "kaeri(miru)",
                meaning: "look back, review, examine oneself, turn around"
            },
            {
                kanji: "弘",
                onyomi: "コウ",
                onyomiRomaji: "kou, gu",
                kunyomi: "ひろ",
                kunyomiRomaji: "hiro(i)",
                meaning: "vast, broad, wide"
            },
            {
                kanji: "看",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "み",
                kunyomiRomaji: "mi(ru)",
                meaning: "watch over, see"
            },
            {
                kanji: "訟",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "sue, accuse"
            },
            {
                kanji: "戒",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "いまし",
                kunyomiRomaji: "imashi(meru)",
                meaning: "commandment"
            },
            {
                kanji: "祉",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "welfare, happiness"
            },
            {
                kanji: "誉",
                onyomi: "ヨ",
                onyomiRomaji: "yo",
                kunyomi: "ほま",
                kunyomiRomaji: "homa(re), ho(meru)",
                meaning: "reputation, praise, honor, glory"
            },
            {
                kanji: "歓",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "よろこ",
                kunyomiRomaji: "yoroko(bu)",
                meaning: "delight, joy"
            },
            {
                kanji: "奏",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "かな",
                kunyomiRomaji: "kana(deru)",
                meaning: "play music, speak to a ruler, complete"
            },
            {
                kanji: "勧",
                onyomi: "カン",
                onyomiRomaji: "kan, ken",
                kunyomi: "すす",
                kunyomiRomaji: "susu(meru)",
                meaning: "persuade, recommend, advise, encourage, offer"
            },
            {
                kanji: "騒",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "さわ",
                kunyomiRomaji: "sawa(gu), urei",
                meaning: "boisterous, make noise, clamor, disturb, excite"
            },
            {
                kanji: "閥",
                onyomi: "バツ",
                onyomiRomaji: "batsu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "clique, lineage, pedigree, faction, clan"
            },

            {
                kanji: "甲",
                onyomi: "コウ",
                onyomiRomaji: "kou, kan",
                kunyomi: "きのえ",
                kunyomiRomaji: "kinoe",
                meaning: "armor, high (voice), A grade, first class, former, instep, carapace"
            },
            {
                kanji: "縄",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "なわ",
                kunyomiRomaji: "nawa, tada(su)",
                meaning: "straw rope, cord"
            },
            {
                kanji: "郷",
                onyomi: "キョウ",
                onyomiRomaji: "kyou, gou",
                kunyomi: "さと",
                kunyomiRomaji: "sato",
                meaning: "home town, village, native place, district"
            },
            {
                kanji: "揺",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "ゆ",
                kunyomiRomaji: "yu(reru), ugo(ku)",
                meaning: "swing, shake, sway, rock, tremble, vibrate"
            },
            {
                kanji: "免",
                onyomi: "メン",
                onyomiRomaji: "men",
                kunyomi: "まぬか",
                kunyomiRomaji: "manuka(reru), manuga(reru)",
                meaning: "excuse, dismissal"
            },
            {
                kanji: "既",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "すで",
                kunyomiRomaji: "sude(ni)",
                meaning: "previously, already, long ago"
            },
            {
                kanji: "薦",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "すす",
                kunyomiRomaji: "susu(meru)",
                meaning: "recommend, mat, advise, encourage, offer"
            },
            {
                kanji: "隣",
                onyomi: "リン",
                onyomiRomaji: "rin",
                kunyomi: "とな",
                kunyomiRomaji: "tona(ru), tonari",
                meaning: "neighboring"
            },
            {
                kanji: "華",
                onyomi: "カ",
                onyomiRomaji: "ka, ke",
                kunyomi: "はな",
                kunyomiRomaji: "hana",
                meaning: "splendor, flower, petal, shine, luster, ostentatious, showy, gay, gorgeous"
            },
            {
                kanji: "範",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "pattern, example, model"
            },
            {
                kanji: "隠",
                onyomi: "イン",
                onyomiRomaji: "in, on",
                kunyomi: "かく",
                kunyomiRomaji: "kaku(su), yo(ru)",
                meaning: "conceal, hide, cover"
            },
            {
                kanji: "徳",
                onyomi: "トク",
                onyomiRomaji: "toku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "benevolence, virtue, goodness, commanding respect"
            },
            {
                kanji: "哲",
                onyomi: "テツ",
                onyomiRomaji: "tetsu",
                kunyomi: "さとい",
                kunyomiRomaji: "satoi, akiraka",
                meaning: "philosophy, clear"
            },
            {
                kanji: "杉",
                onyomi: "サン",
                onyomiRomaji: "san",
                kunyomi: "すぎ",
                kunyomiRomaji: "sugi",
                meaning: "cedar, cryptomeria"
            },
            {
                kanji: "里",
                onyomi: "リ",
                onyomiRomaji: "ri",
                kunyomi: "さと",
                kunyomiRomaji: "sato",
                meaning: "ri, village, parent's home, league"
            },
            {
                kanji: "釈",
                onyomi: "シャク",
                onyomiRomaji: "shaku, seki",
                kunyomi: "とく",
                kunyomiRomaji: "toku, su(teru), yuru(su)",
                meaning: "explanation"
            },
            {
                kanji: "己",
                onyomi: "コ",
                onyomiRomaji: "ko, ki",
                kunyomi: "おのれ",
                kunyomiRomaji: "onore, tsuchinoto, na",
                meaning: "self"
            },
            {
                kanji: "妥",
                onyomi: "ダ",
                onyomiRomaji: "da",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "gentle, peace, satisfactory, appropriate"
            },
            {
                kanji: "威",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "おど",
                kunyomiRomaji: "odo(su)",
                meaning: "intimidate, dignity, majesty, menace, threaten"
            },
            {
                kanji: "豪",
                onyomi: "ゴウ",
                onyomiRomaji: "gou",
                kunyomi: "えら",
                kunyomiRomaji: "era(i)",
                meaning: "overpowering, great, powerful, excelling, Australia"
            },
            {
                kanji: "熊",
                onyomi: "ユウ",
                onyomiRomaji: "yuu",
                kunyomi: "くま",
                kunyomiRomaji: "kuma",
                meaning: "bear"
            },
            {
                kanji: "滞",
                onyomi: "タイ",
                onyomiRomaji: "tai, tei",
                kunyomi: "とどこお",
                kunyomiRomaji: "todokoo(ru)",
                meaning: "stagnate, be delayed, overdue, arrears"
            },
            {
                kanji: "微",
                onyomi: "ビ",
                onyomiRomaji: "bi",
                kunyomi: "かす",
                kunyomiRomaji: "kasu(ka)",
                meaning: "delicate, minuteness, insignificance"
            },
            {
                kanji: "隆",
                onyomi: "リュウ",
                onyomiRomaji: "ryuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "hump, high, noble, prosperity"
            },
            {
                kanji: "症",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "symptoms, illness"
            },
            {
                kanji: "暫",
                onyomi: "ザン",
                onyomiRomaji: "zan",
                kunyomi: "しばら",
                kunyomiRomaji: "shibara(ku)",
                meaning: "temporarily, a while, moment, long time"
            },
            {
                kanji: "忠",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "loyalty, fidelity, faithfulness"
            },
            {
                kanji: "倉",
                onyomi: "ソウ",
                onyomiRomaji: "sou",
                kunyomi: "くら",
                kunyomiRomaji: "kura",
                meaning: "godown, warehouse, storehouse, cellar, treasury"
            },
            {
                kanji: "彦",
                onyomi: "ゲン",
                onyomiRomaji: "gen",
                kunyomi: "ひこ",
                kunyomiRomaji: "hiko",
                meaning: "lad, boy (ancient)"
            },
            {
                kanji: "肝",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "きも",
                kunyomiRomaji: "kimo",
                meaning: "liver, pluck, nerve, chutzpah"
            },

            {
                kanji: "喚",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "わめ",
                kunyomiRomaji: "wame(ku)",
                meaning: "yell, cry, call, scream, summon"
            },
            {
                kanji: "沿",
                onyomi: "エン",
                onyomiRomaji: "en",
                kunyomi: "そ",
                kunyomiRomaji: "so(u), -zo(i)",
                meaning: "run alongside, follow along, run along, lie along"
            },
            {
                kanji: "妙",
                onyomi: "ミョウ",
                onyomiRomaji: "myou, byou",
                kunyomi: "たえ",
                kunyomiRomaji: "tae",
                meaning: "exquisite, strange, queer, mystery, miracle, excellent, delicate, charming"
            },
            {
                kanji: "唱",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "とな",
                kunyomiRomaji: "tona(eru)",
                meaning: "chant, recite, call upon, yell"
            },
            {
                kanji: "阿",
                onyomi: "ア",
                onyomiRomaji: "a, o",
                kunyomi: "おもね",
                kunyomiRomaji: "omone(ru), kuma",
                meaning: "Africa, flatter, fawn upon, corner, nook, recess"
            },
            {
                kanji: "索",
                onyomi: "サク",
                onyomiRomaji: "saku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "cord, rope, searching, inquiring"
            },
            {
                kanji: "誠",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "まこと",
                kunyomiRomaji: "makoto",
                meaning: "sincerity, admonish, warn, prohibit, truth, fidelity"
            },
            {
                kanji: "襲",
                onyomi: "シュウ",
                onyomiRomaji: "shuu",
                kunyomi: "おそ",
                kunyomiRomaji: "oso(u), kasa(ne)",
                meaning: "attack, advance on, succeed to, pile, heap"
            },
            {
                kanji: "懇",
                onyomi: "コン",
                onyomiRomaji: "kon",
                kunyomi: "ねんご",
                kunyomiRomaji: "nengo(ro)",
                meaning: "sociable, kind, courteous, hospitable, cordial"
            },
            {
                kanji: "俳",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "haiku, actor"
            },
            {
                kanji: "柄",
                onyomi: "ヘイ",
                onyomiRomaji: "hei",
                kunyomi: "がら",
                kunyomiRomaji: "gara, e, tsuka",
                meaning: "design, pattern, build, nature, character, handle, crank, grip, knob, shaft"
            },
            {
                kanji: "驚",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "おどろ",
                kunyomiRomaji: "odoro(ku)",
                meaning: "wonder, be surprised, frightened, amazed"
            },
            {
                kanji: "麻",
                onyomi: "マ",
                onyomiRomaji: "ma, maa",
                kunyomi: "あさ",
                kunyomiRomaji: "asa",
                meaning: "hemp, flax, numb"
            },
            {
                kanji: "李",
                onyomi: "リ",
                onyomiRomaji: "ri",
                kunyomi: "すもも",
                kunyomiRomaji: "sumomo",
                meaning: "plum"
            },
            {
                kanji: "浩",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "おおき",
                kunyomiRomaji: "ooki(i), hiro(i)",
                meaning: "wide expanse, abundance, vigorous"
            },
            {
                kanji: "剤",
                onyomi: "ザイ",
                onyomiRomaji: "zai, sui, sei",
                kunyomi: "かる",
                kunyomiRomaji: "karu, kezu(ru)",
                meaning: "dose, medicine, drug"
            },
            {
                kanji: "瀬",
                onyomi: "ライ",
                onyomiRomaji: "rai",
                kunyomi: "せ",
                kunyomiRomaji: "se",
                meaning: "rapids, current, torrent, shallows, shoal"
            },
            {
                kanji: "趣",
                onyomi: "シュ",
                onyomiRomaji: "shu",
                kunyomi: "おもむき",
                kunyomiRomaji: "omomuki, omomu(ku)",
                meaning: "purport, gist, elegance, interest, proceed to, tend, become"
            },
            {
                kanji: "陥",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "おちい",
                kunyomiRomaji: "ochii(ru), otoshii(reru)",
                meaning: "collapse, fall into, cave in, fall (castle), slide into"
            },
            {
                kanji: "斎",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "とき",
                kunyomiRomaji: "toki, tsutsushi(mu), monoimi, i(mu), iwa(u), itsu(ku)",
                meaning: "purification, Buddhist food, room, worship, avoid, alike"
            },
            {
                kanji: "貫",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "つらぬ",
                kunyomiRomaji: "tsuranu(ku), nu(ku), nuki",
                meaning: "pierce, 8 1/3lbs, penetrate, brace"
            },
            {
                kanji: "仙",
                onyomi: "セン",
                onyomiRomaji: "sen, sento",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "hermit, wizard, cent"
            },
            {
                kanji: "慰",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "なぐさ",
                kunyomiRomaji: "nagusa(meru)",
                meaning: "consolation, amusement, seduce, cheer, make sport of, comfort, console"
            },
            {
                kanji: "序",
                onyomi: "ジョ",
                onyomiRomaji: "jo",
                kunyomi: "つい",
                kunyomiRomaji: "tsui(de), tsuide",
                meaning: "preface, beginning, order, precedence, occasion, chance, incidentally"
            },
            {
                kanji: "旬",
                onyomi: "ジュン",
                onyomiRomaji: "jun, shun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "decameron, ten-day period, season (for specific products)"
            },
            {
                kanji: "兼",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "か",
                kunyomiRomaji: "ka(neru), -ka(neru)",
                meaning: "concurrently, and, beforehand, in advance"
            },
            {
                kanji: "聖",
                onyomi: "セイ",
                onyomiRomaji: "sei, shou",
                kunyomi: "ひじり",
                kunyomiRomaji: "hijiri",
                meaning: "holy, saint, sage, master, priest"
            },
            {
                kanji: "旨",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "むね",
                kunyomiRomaji: "mune, uma(i)",
                meaning: "delicious, relish, show a liking for, purport, will, clever, expert"
            },
            {
                kanji: "即",
                onyomi: "ソク",
                onyomiRomaji: "soku",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(ku), sunawa(chi)",
                meaning: "instant, namely, as is, conform, agree, adapt"
            },
            {
                kanji: "柳",
                onyomi: "リュウ",
                onyomiRomaji: "ryuu",
                kunyomi: "やなぎ",
                kunyomiRomaji: "yanagi",
                meaning: "willow"
            },

            {
                kanji: "舎",
                onyomi: "シャ",
                onyomiRomaji: "sha, seki",
                kunyomi: "やど",
                kunyomiRomaji: "yado(ru)",
                meaning: "cottage, inn, hut, house, mansion"
            },
            {
                kanji: "偽",
                onyomi: "ギ",
                onyomiRomaji: "gi, ka",
                kunyomi: "いつわ",
                kunyomiRomaji: "itsuwa(ru), nise",
                meaning: "falsehood, lie, deceive, pretend, counterfeit, forgery"
            },
            {
                kanji: "較",
                onyomi: "カク",
                onyomiRomaji: "kaku, kou",
                kunyomi: "くら",
                kunyomiRomaji: "kura(beru)",
                meaning: "contrast, compare"
            },
            {
                kanji: "覇",
                onyomi: "ハ",
                onyomiRomaji: "ha, haku",
                kunyomi: "はたがしら",
                kunyomiRomaji: "hatagashira",
                meaning: "hegemony, supremacy, leadership, champion"
            },
            {
                kanji: "畑",
                onyomi: "",
                onyomiRomaji: "",
                kunyomi: "はた",
                kunyomiRomaji: "hata, hatake, -batake",
                meaning: "farm, field, garden, one's specialty, (kokuji)"
            },
            {
                kanji: "詳",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "くわ",
                kunyomiRomaji: "kuwa(shii), tsumabi(raka)",
                meaning: "detailed, full, minute, accurate, well-informed"
            },
            {
                kanji: "抵",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "resist, reach, touch"
            },
            {
                kanji: "脅",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "おびや",
                kunyomiRomaji: "obiya(kasu), odo(su)",
                meaning: "threaten, coerce"
            },
            {
                kanji: "茂",
                onyomi: "モ",
                onyomiRomaji: "mo",
                kunyomi: "しげ",
                kunyomiRomaji: "shige(ru)",
                meaning: "overgrown, grow thick, be luxuriant"
            },
            {
                kanji: "犠",
                onyomi: "ギ",
                onyomiRomaji: "gi, ki",
                kunyomi: "いけにえ",
                kunyomiRomaji: "ikenie",
                meaning: "sacrifice"
            },
            {
                kanji: "旗",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "はた",
                kunyomiRomaji: "hata",
                meaning: "national flag, banner, standard"
            },
            {
                kanji: "距",
                onyomi: "キョ",
                onyomiRomaji: "kyo",
                kunyomi: "へだ",
                kunyomiRomaji: "heda(taru), kedzume",
                meaning: "long-distance, spur, fetlock"
            },
            {
                kanji: "雅",
                onyomi: "ガ",
                onyomiRomaji: "ga",
                kunyomi: "みや",
                kunyomiRomaji: "miya(bi)",
                meaning: "gracious, elegant, graceful, refined"
            },
            {
                kanji: "飾",
                onyomi: "ショク",
                onyomiRomaji: "shoku",
                kunyomi: "かざ",
                kunyomiRomaji: "kaza(ru)",
                meaning: "decorate, ornament, adorn, embellish"
            },
            {
                kanji: "網",
                onyomi: "モウ",
                onyomiRomaji: "mou",
                kunyomi: "あみ",
                kunyomiRomaji: "ami",
                meaning: "netting, network"
            },
            {
                kanji: "竜",
                onyomi: "リュウ",
                onyomiRomaji: "ryuu, ryou, rou",
                kunyomi: "たつ",
                kunyomiRomaji: "tatsu, ise",
                meaning: "dragon, imperial"
            },
            {
                kanji: "詩",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "うた",
                kunyomiRomaji: "uta",
                meaning: "poem, poetry"
            },
            {
                kanji: "繁",
                onyomi: "ハン",
                onyomiRomaji: "han",
                kunyomi: "しげ",
                kunyomiRomaji: "shige(ku)",
                meaning: "luxuriant, thick, overgrown, frequency, complexity, trouble"
            },
            {
                kanji: "翼",
                onyomi: "ヨク",
                onyomiRomaji: "yoku",
                kunyomi: "つばさ",
                kunyomiRomaji: "tsubasa",
                meaning: "wing, plane, flank"
            },
            {
                kanji: "茨",
                onyomi: "シ",
                onyomiRomaji: "shi, ji",
                kunyomi: "いばら",
                kunyomiRomaji: "ibara, kaya, kusabuki",
                meaning: "briar, thorn"
            },
            {
                kanji: "潟",
                onyomi: "セキ",
                onyomiRomaji: "seki",
                kunyomi: "かた",
                kunyomiRomaji: "kata, -gata",
                meaning: "lagoon"
            },
            {
                kanji: "敵",
                onyomi: "テキ",
                onyomiRomaji: "teki",
                kunyomi: "かたき",
                kunyomiRomaji: "kataki, ada, kana(u)",
                meaning: "enemy, foe, opponent"
            },
            {
                kanji: "魅",
                onyomi: "ミ",
                onyomiRomaji: "mi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "fascination, charm, bewitch"
            },
            {
                kanji: "嫌",
                onyomi: "ケン",
                onyomiRomaji: "ken, gen",
                kunyomi: "きら",
                kunyomiRomaji: "kira(i), iya",
                meaning: "dislike, detest, hate"
            },
            {
                kanji: "斉",
                onyomi: "セイ",
                onyomiRomaji: "sei, sai",
                kunyomi: "そろ",
                kunyomiRomaji: "soro(u), hito(shii), ataru, hayai",
                meaning: "adjusted, alike, equal, similar variety of"
            },
            {
                kanji: "敷",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "し",
                kunyomiRomaji: "shi(ku), -shi(ki)",
                meaning: "spread, pave, sit, promulgate"
            },
            {
                kanji: "擁",
                onyomi: "ヨウ",
                onyomiRomaji: "yoku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "hug, embrace, possess, protect, lead"
            },
            {
                kanji: "圏",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "かこ",
                kunyomiRomaji: "kako(i)",
                meaning: "sphere, circle, radius, range"
            },
            {
                kanji: "酸",
                onyomi: "サン",
                onyomiRomaji: "san",
                kunyomi: "す",
                kunyomiRomaji: "su(i)",
                meaning: "acid, bitterness, sour, tart"
            },
            {
                kanji: "罰",
                onyomi: "バツ",
                onyomiRomaji: "batsu, bachi, hatsu",
                kunyomi: "ばっ",
                kunyomiRomaji: "bas(suru)",
                meaning: "penalty, punishment"
            },

            {
                kanji: "滅",
                onyomi: "メツ",
                onyomiRomaji: "metsu",
                kunyomi: "ほろ",
                kunyomiRomaji: "horo(biru), horo(bu), horo(basu)",
                meaning: "destroy, ruin, overthrow, perish"
            },
            {
                kanji: "礎",
                onyomi: "ソ",
                onyomiRomaji: "so",
                kunyomi: "いしずえ",
                kunyomiRomaji: "ishizue",
                meaning: "cornerstone, foundation stone"
            },
            {
                kanji: "腐",
                onyomi: "フ",
                onyomiRomaji: "fu",
                kunyomi: "くさ",
                kunyomiRomaji: "kusa(ru), -kusa(ru)",
                meaning: "rot, decay, sour"
            },
            {
                kanji: "脚",
                onyomi: "キャク",
                onyomiRomaji: "kyaku, kya, kaku",
                kunyomi: "あし",
                kunyomiRomaji: "ashi",
                meaning: "skids, leg, undercarriage, lower part, base"
            },
            {
                kanji: "菱",
                onyomi: "リョウ",
                onyomiRomaji: "ryou",
                kunyomi: "ひし",
                kunyomiRomaji: "hishi",
                meaning: "diamond (shape), water chestnut, rhombus"
            },
            {
                kanji: "潮",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "しお",
                kunyomiRomaji: "shio, ushio",
                meaning: "tide, salt water, opportunity"
            },
            {
                kanji: "梅",
                onyomi: "バイ",
                onyomiRomaji: "bai",
                kunyomi: "うめ",
                kunyomiRomaji: "ume",
                meaning: "plum"
            },
            {
                kanji: "尽",
                onyomi: "ジン",
                onyomiRomaji: "jin, san",
                kunyomi: "つ",
                kunyomiRomaji: "tsu(kiru), tsu(kusu), -dzu(ku), zu(ku)",
                meaning: "exhaust, use up, run out of, deplete, befriend, serve"
            },
            {
                kanji: "僕",
                onyomi: "ボク",
                onyomiRomaji: "boku",
                kunyomi: "しもべ",
                kunyomiRomaji: "shimobe",
                meaning: "me, I (male), servant, manservant"
            },
            {
                kanji: "桜",
                onyomi: "オウ",
                onyomiRomaji: "ou, you",
                kunyomi: "さくら",
                kunyomiRomaji: "sakura",
                meaning: "cherry"
            },
            {
                kanji: "滑",
                onyomi: "カツ",
                onyomiRomaji: "katsu, kotsu",
                kunyomi: "すべ",
                kunyomiRomaji: "sube(ru), name(raka)",
                meaning: "slippery, slide, slip, fail exam"
            },
            {
                kanji: "孤",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "orphan, alone"
            },
            {
                kanji: "煕",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "たのし",
                kunyomiRomaji: "tanoshi(mu), hika(ru), hiro(i), yoroko(bu), kawa(ku), akiraka",
                meaning: "shine"
            },
            {
                kanji: "炎",
                onyomi: "エン",
                onyomiRomaji: "en",
                kunyomi: "ほのお",
                kunyomiRomaji: "honoo",
                meaning: "inflammation, flame, blaze"
            },
            {
                kanji: "賠",
                onyomi: "バイ",
                onyomiRomaji: "bai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "compensation, indemnify"
            },
            {
                kanji: "句",
                onyomi: "ク",
                onyomiRomaji: "ku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "phrase, clause, sentence, passage, paragraph, counter for haiku"
            },
            {
                kanji: "寿",
                onyomi: "ジュ",
                onyomiRomaji: "ju, su, shuu",
                kunyomi: "ことぶき",
                kunyomiRomaji: "kotobuki, kotobu(ku), kotoho(gu)",
                meaning: "longevity, congratulations, one's natural life"
            },
            {
                kanji: "鋼",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "はがね",
                kunyomiRomaji: "hagane",
                meaning: "steel"
            },
            {
                kanji: "頑",
                onyomi: "ガン",
                onyomiRomaji: "gan",
                kunyomi: "かたく",
                kunyomiRomaji: "kataku(na)",
                meaning: "stubborn, foolish, firmly"
            },
            {
                kanji: "鎖",
                onyomi: "サ",
                onyomiRomaji: "sa",
                kunyomi: "くさり",
                kunyomiRomaji: "kusari, toza(su)",
                meaning: "chain, irons, connection"
            },
            {
                kanji: "彩",
                onyomi: "サイ",
                onyomiRomaji: "sai",
                kunyomi: "いろど",
                kunyomiRomaji: "irodo(ru)",
                meaning: "coloring, paint, makeup"
            },
            {
                kanji: "摩",
                onyomi: "マ",
                onyomiRomaji: "ma",
                kunyomi: "ま",
                kunyomiRomaji: "ma(suru), sasu(ru), su(ru)",
                meaning: "chafe, rub, polish, grind, scrape"
            },
            {
                kanji: "励",
                onyomi: "レイ",
                onyomiRomaji: "rei",
                kunyomi: "はげ",
                kunyomiRomaji: "hage(mu), hage(masu)",
                meaning: "encourage, be diligent, inspire"
            },
            {
                kanji: "縦",
                onyomi: "ジュウ",
                onyomiRomaji: "juu",
                kunyomi: "たて",
                kunyomiRomaji: "tate",
                meaning: "vertical, length, height, self-indulgent, wayward"
            },
            {
                kanji: "輝",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "かがや",
                kunyomiRomaji: "kagaya(ku)",
                meaning: "radiance, shine, sparkle, gleam, twinkle"
            },
            {
                kanji: "蓄",
                onyomi: "チク",
                onyomiRomaji: "chiku",
                kunyomi: "たくわ",
                kunyomiRomaji: "takuwa(eru)",
                meaning: "amass, raise, hoard, store"
            },
            {
                kanji: "軸",
                onyomi: "ジク",
                onyomiRomaji: "jiku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "axis, pivot, stem, stalk, counter for book scrolls"
            },
            {
                kanji: "巡",
                onyomi: "ジュン",
                onyomiRomaji: "jun",
                kunyomi: "めぐ",
                kunyomiRomaji: "megu(ru), megu(ri)",
                meaning: "patrol, go around, circumference"
            },
            {
                kanji: "稼",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "かせ",
                kunyomiRomaji: "kase(gu)",
                meaning: "earnings, work, earn money"
            },
            {
                kanji: "瞬",
                onyomi: "シュン",
                onyomiRomaji: "shun",
                kunyomi: "またた",
                kunyomiRomaji: "matata(ku), majiro(gu)",
                meaning: "wink, blink, twinkle"
            },

            {
                kanji: "砲",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "cannon, gun"
            },
            {
                kanji: "噴",
                onyomi: "フン",
                onyomiRomaji: "fun",
                kunyomi: "ふ",
                kunyomiRomaji: "fuku",
                meaning: "erupt, spout, emit, flush out"
            },
            {
                kanji: "誇",
                onyomi: "コ",
                onyomiRomaji: "ko",
                kunyomi: "ほこ",
                kunyomiRomaji: "hoko(ru)",
                meaning: "boast, be proud, pride, triumphantly"
            },
            {
                kanji: "祥",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "さいわ",
                kunyomiRomaji: "saiwa(i), kiza(shi), yo(i), tsumabi(raka)",
                meaning: "auspicious, happiness, blessedness, good omen, good fortune"
            },
            {
                kanji: "牲",
                onyomi: "セイ",
                onyomiRomaji: "sei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "animal sacrifice, offering"
            },
            {
                kanji: "秩",
                onyomi: "チツ",
                onyomiRomaji: "chitsu",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "regularity, salary, order"
            },
            {
                kanji: "帝",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "みかど",
                kunyomiRomaji: "mikado",
                meaning: "sovereign, the emperor, god, creator"
            },
            {
                kanji: "宏",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "ひろ",
                kunyomiRomaji: "hiro(i)",
                meaning: "wide, large"
            },
            {
                kanji: "唆",
                onyomi: "サ",
                onyomiRomaji: "sa",
                kunyomi: "そそ",
                kunyomiRomaji: "soso(ru), sosonoka(su)",
                meaning: "tempt, seduce, instigate, promote"
            },
            {
                kanji: "阻",
                onyomi: "ソ",
                onyomiRomaji: "so",
                kunyomi: "はば",
                kunyomiRomaji: "haba(mu)",
                meaning: "thwart, separate from, prevent, obstruct, deter, impede"
            },
            {
                kanji: "泰",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "peaceful, calm, peace, easy, Thailand, extreme, excessive, great"
            },
            {
                kanji: "賄",
                onyomi: "ワイ",
                onyomiRomaji: "wai",
                kunyomi: "まかな",
                kunyomiRomaji: "makana(u)",
                meaning: "bribe, board, supply, finance"
            },
            {
                kanji: "撲",
                onyomi: "ボク",
                onyomiRomaji: "boku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "slap, strike, hit, beat, tell, speak"
            },
            {
                kanji: "堀",
                onyomi: "クツ",
                onyomiRomaji: "kutsu",
                kunyomi: "ほり",
                kunyomiRomaji: "hori",
                meaning: "ditch, moat, canal"
            },
            {
                kanji: "菊",
                onyomi: "キク",
                onyomiRomaji: "kiku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "chrysanthemum"
            },
            {
                kanji: "絞",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "しぼ",
                kunyomiRomaji: "shibo(ru), shi(meru), shi(maru)",
                meaning: "strangle, constrict, wring"
            },
            {
                kanji: "縁",
                onyomi: "エン",
                onyomiRomaji: "en, -nen",
                kunyomi: "ふち",
                kunyomiRomaji: "fuchi, yukari, yosuga, heri, enishi",
                meaning: "affinity, relation, connection, edge, border, verge, brink"
            },
            {
                kanji: "唯",
                onyomi: "ユイ",
                onyomiRomaji: "yui, i",
                kunyomi: "ただ",
                kunyomiRomaji: "tada",
                meaning: "solely, only, merely, simply"
            },
            {
                kanji: "膨",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "ふく",
                kunyomiRomaji: "fuku(ramu), fuku(reru)",
                meaning: "swell, get fat, thick"
            },
            {
                kanji: "耐",
                onyomi: "タイ",
                onyomiRomaji: "tai",
                kunyomi: "た",
                kunyomiRomaji: "ta(eru)",
                meaning: "-proof, enduring"
            },
            {
                kanji: "塾",
                onyomi: "ジュク",
                onyomiRomaji: "juku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "cram school, private school"
            },
            {
                kanji: "漏",
                onyomi: "ロウ",
                onyomiRomaji: "rou",
                kunyomi: "も",
                kunyomiRomaji: "mo(ru), mo(reru), mo(rasu)",
                meaning: "leak, escape, time"
            },
            {
                kanji: "慶",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "よろこ",
                kunyomiRomaji: "yoroko(bi)",
                meaning: "jubilation, congratulate, rejoice, be happy"
            },
            {
                kanji: "猛",
                onyomi: "モウ",
                onyomiRomaji: "mou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "fierce, rave, rush, become furious, wildness, strength"
            },
            {
                kanji: "芳",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "かんば",
                kunyomiRomaji: "kanba(shii)",
                meaning: "perfume, balmy, favorable, fragrant"
            },
            {
                kanji: "懲",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "こ",
                kunyomiRomaji: "ko(riru), ko(rasu), ko(rashimeru)",
                meaning: "penal, chastise, punish, discipline"
            },
            {
                kanji: "剣",
                onyomi: "ケン",
                onyomiRomaji: "ken",
                kunyomi: "つるぎ",
                kunyomiRomaji: "tsurugi",
                meaning: "sabre, sword, blade, clock hand"
            },
            {
                kanji: "幌",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "ほろ",
                kunyomiRomaji: "horo, tobari",
                meaning: "canopy, awning, hood, curtain"
            },
            {
                kanji: "彰",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "patent, clear"
            },
            {
                kanji: "棋",
                onyomi: "キ",
                onyomiRomaji: "ko",
                kunyomi: "ご",
                kunyomiRomaji: "go",
                meaning: "chess piece, Japanese chess, shogi"
            },

            {
                kanji: "丁",
                onyomi: "チョウ",
                onyomiRomaji: "chou, tei, chin, tou, chi",
                kunyomi: "ひのと",
                kunyomiRomaji: "hinoto",
                meaning: "street, ward, town, counter for guns, tools"
            },
            {
                kanji: "恒",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "つね",
                kunyomiRomaji: "tsune, tsuneni",
                meaning: "constancy, always"
            },
            {
                kanji: "揚",
                onyomi: "ヨウ",
                onyomiRomaji: "you",
                kunyomi: "あ",
                kunyomiRomaji: "a(geru), -a(ge)",
                meaning: "raise, elevate, hoist, praise, extol, fry in deep fat"
            },
            {
                kanji: "冒",
                onyomi: "ボウ",
                onyomiRomaji: "bou",
                kunyomi: "おか",
                kunyomiRomaji: "oka(su)",
                meaning: "risk, face, defy, dare, damage, assume (a name)"
            },
            {
                kanji: "之",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "の",
                kunyomiRomaji: "no, kore, yuku, kono",
                meaning: "of, this"
            },
            {
                kanji: "曽",
                onyomi: "ソウ",
                onyomiRomaji: "sou, so",
                kunyomi: "かつ",
                kunyomiRomaji: "katsu, katsute, sunawachi",
                meaning: "formerly, once, before, ever, never, ex-"
            },
            {
                kanji: "倫",
                onyomi: "リン",
                onyomiRomaji: "rin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ethics, companion"
            },
            {
                kanji: "陳",
                onyomi: "チン",
                onyomiRomaji: "chin",
                kunyomi: "ひ",
                kunyomiRomaji: "hi(neru)",
                meaning: "exhibit, state, relate, explain"
            },
            {
                kanji: "憶",
                onyomi: "オク",
                onyomiRomaji: "oku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "recollection, think, remember"
            },
            {
                kanji: "潜",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "ひそ",
                kunyomiRomaji: "hiso(mu), mogu(ru), kaku(reru), kugu(ru)",
                meaning: "submerge, conceal, hide, lower (voice), hush"
            },
            {
                kanji: "梨",
                onyomi: "リ",
                onyomiRomaji: "ri",
                kunyomi: "なし",
                kunyomiRomaji: "nashi",
                meaning: "pear tree"
            },
            {
                kanji: "仁",
                onyomi: "ジン",
                onyomiRomaji: "jin, ni, nin",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "humanity, virtue, benevolence, charity, man, kernel"
            },
            {
                kanji: "克",
                onyomi: "コク",
                onyomiRomaji: "koku",
                kunyomi: "か",
                kunyomiRomaji: "ka(tsu)",
                meaning: "overcome, kindly, skillfully"
            },
            {
                kanji: "岳",
                onyomi: "ガク",
                onyomiRomaji: "gaku",
                kunyomi: "たけ",
                kunyomiRomaji: "dake",
                meaning: "point, peak, mountain"
            },
            {
                kanji: "概",
                onyomi: "ガイ",
                onyomiRomaji: "gai",
                kunyomi: "おおむ",
                kunyomiRomaji: "oomu(ne)",
                meaning: "outline, condition, approximation, generally"
            },
            {
                kanji: "拘",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "かか",
                kunyomiRomaji: "kaka(waru)",
                meaning: "arrest, seize, concerned, adhere to, despite"
            },
            {
                kanji: "墓",
                onyomi: "ボ",
                onyomiRomaji: "bo",
                kunyomi: "はか",
                kunyomiRomaji: "haka",
                meaning: "grave, tomb"
            },
            {
                kanji: "黙",
                onyomi: "モク",
                onyomiRomaji: "moku, boku",
                kunyomi: "だま",
                kunyomiRomaji: "dama(ru), moda(su)",
                meaning: "silence, become silent, stop speaking, leave as is"
            },
            {
                kanji: "須",
                onyomi: "ス",
                onyomiRomaji: "su, shu",
                kunyomi: "すべから",
                kunyomiRomaji: "subekara(ku), subeshi, hige, matsu, mochi(iru), moto(meru)",
                meaning: "ought, by all means, necessarily"
            },
            {
                kanji: "偏",
                onyomi: "ヘン",
                onyomiRomaji: "hen",
                kunyomi: "かたよ",
                kunyomiRomaji: "katayo(ru)",
                meaning: "partial, side, left-side radical, inclining, biased"
            },
            {
                kanji: "雰",
                onyomi: "フン",
                onyomiRomaji: "fun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "atmosphere, fog"
            },
            {
                kanji: "遇",
                onyomi: "グウ",
                onyomiRomaji: "guu",
                kunyomi: "あ",
                kunyomiRomaji: "a(u)",
                meaning: "meet, encounter, interview, treat, entertain, receive, deal with"
            },
            {
                kanji: "諮",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "はか",
                kunyomiRomaji: "haka(ru)",
                meaning: "consult with"
            },
            {
                kanji: "狭",
                onyomi: "キョウ",
                onyomiRomaji: "kyou, kou",
                kunyomi: "せま",
                kunyomiRomaji: "sema(i), seba(meru), sa",
                meaning: "cramped, narrow, contract, tight"
            },
            {
                kanji: "卓",
                onyomi: "タク",
                onyomiRomaji: "taku",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "eminent, table, desk, high"
            },
            {
                kanji: "亀",
                onyomi: "キ",
                onyomiRomaji: "ki, kyuu, kin",
                kunyomi: "かめ",
                kunyomiRomaji: "kame",
                meaning: "tortoise, turtle"
            },
            {
                kanji: "糧",
                onyomi: "リョウ",
                onyomiRomaji: "ryou, rou",
                kunyomi: "かて",
                kunyomiRomaji: "kate",
                meaning: "provisions, food, bread"
            },
            {
                kanji: "梶",
                onyomi: "ビ",
                onyomiRomaji: "bi",
                kunyomi: "かじ",
                kunyomiRomaji: "kaji, kozue",
                meaning: "sculling oar"
            },
            {
                kanji: "簿",
                onyomi: "ボ",
                onyomiRomaji: "bo",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "register, record book"
            },
            {
                kanji: "炉",
                onyomi: "ロ",
                onyomiRomaji: "ro",
                kunyomi: "いろり",
                kunyomiRomaji: "irori",
                meaning: "hearth, furnace, kiln, reactor"
            },

            {
                kanji: "牧",
                onyomi: "ボク",
                onyomiRomaji: "boku",
                kunyomi: "まき",
                kunyomiRomaji: "maki",
                meaning: "breed, care for, shepherd, feed, pasture"
            },
            {
                kanji: "殊",
                onyomi: "シュ",
                onyomiRomaji: "shu",
                kunyomi: "こと",
                kunyomiRomaji: "koto",
                meaning: "particularly, especially, exceptionally"
            },
            {
                kanji: "殖",
                onyomi: "ショク",
                onyomiRomaji: "shoku",
                kunyomi: "ふ",
                kunyomiRomaji: "fu(eru), fu(yasu)",
                meaning: "augment, increase, multiply, raise"
            },
            {
                kanji: "艦",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "warship"
            },
            {
                kanji: "輩",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "ばら",
                kunyomiRomaji: "-bara, yakara, yakai, tomogara-",
                meaning: "comrade, fellow, people, companions"
            },
            {
                kanji: "穴",
                onyomi: "ケツ",
                onyomiRomaji: "ketsu",
                kunyomi: "あな",
                kunyomiRomaji: "ana",
                meaning: "hole, aperture, slit, cave, den"
            },
            {
                kanji: "奇",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "く",
                kunyomiRomaji: "ku(shiki), aya(shii), kushi, mezura(shii)",
                meaning: "strange, strangeness, curiosity"
            },
            {
                kanji: "慢",
                onyomi: "マン",
                onyomiRomaji: "man",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "ridicule, laziness"
            },
            {
                kanji: "鶴",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "つる",
                kunyomiRomaji: "tsuru",
                meaning: "crane, stork"
            },
            {
                kanji: "謀",
                onyomi: "ボウ",
                onyomiRomaji: "bou, mu",
                kunyomi: "はか",
                kunyomiRomaji: "haka(ru), tabaka(ru), hakarigoto",
                meaning: "conspire, cheat, impose on, plan, devise, scheme, have in mind, deceive"
            },
            {
                kanji: "暖",
                onyomi: "ダン",
                onyomiRomaji: "dan, non",
                kunyomi: "あたた",
                kunyomiRomaji: "atata(kai)",
                meaning: "warmth"
            },
            {
                kanji: "昌",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "さかん",
                kunyomiRomaji: "sakan",
                meaning: "prosperous, bright, clear"
            },
            {
                kanji: "拍",
                onyomi: "ハク",
                onyomiRomaji: "haku, hyou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "clap, beat (music)"
            },
            {
                kanji: "朗",
                onyomi: "ロウ",
                onyomiRomaji: "rou",
                kunyomi: "ほが",
                kunyomiRomaji: "hoga(raka), aki(raka)",
                meaning: "melodious, clear, bright, serene, cheerful"
            },
            {
                kanji: "丈",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "たけ",
                kunyomiRomaji: "take, dake",
                meaning: "length, ten shaku, measure, Mr., Ms., height, stature, all (one has), only, that's all, merely"
            },
            {
                kanji: "寛",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "くつろ",
                kunyomiRomaji: "kutsuro(gu), hiro(i), yuru(yaka)",
                meaning: "tolerant, leniency, generosity, relax, feel at home, be at ease, broadminded"
            },
            {
                kanji: "覆",
                onyomi: "フク",
                onyomiRomaji: "fuku",
                kunyomi: "おお",
                kunyomiRomaji: "oo(u), kutsugae(su)",
                meaning: "capsize, cover, shade, mantle, be ruined"
            },
            {
                kanji: "胞",
                onyomi: "ホウ",
                onyomiRomaji: "hou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "placenta, sac, sheath"
            },
            {
                kanji: "泣",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "な",
                kunyomiRomaji: "na(ku)",
                meaning: "cry, weep, moan"
            },
            {
                kanji: "隔",
                onyomi: "カク",
                onyomiRomaji: "kaku",
                kunyomi: "へだ",
                kunyomiRomaji: "heda(teru)",
                meaning: "isolate, alternate, distance, separate, gulf"
            },
            {
                kanji: "浄",
                onyomi: "ジョウ",
                onyomiRomaji: "jou, sei",
                kunyomi: "きよ",
                kunyomiRomaji: "kiyo(meru), kiyo(i)",
                meaning: "clean, purify, cleanse, exorcise, Manchu Dynasty"
            },
            {
                kanji: "没",
                onyomi: "ボツ",
                onyomiRomaji: "botsu, motsu",
                kunyomi: "おぼ",
                kunyomiRomaji: "obo(reru), shizu(mu), nai",
                meaning: "drown, sink, hide, fall into, disappear, die"
            },
            {
                kanji: "暇",
                onyomi: "カ",
                onyomiRomaji: "ka",
                kunyomi: "ひま",
                kunyomiRomaji: "itoma",
                meaning: "spare time, rest, leisure, time, leave of absence"
            },
            {
                kanji: "肺",
                onyomi: "ハイ",
                onyomiRomaji: "hai",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "lungs"
            },
            {
                kanji: "貞",
                onyomi: "テイ",
                onyomiRomaji: "tei, jou",
                kunyomi: "ただし",
                kunyomiRomaji: "tadashi(i), sada",
                meaning: "upright, chastity, constancy, righteousness"
            },
            {
                kanji: "靖",
                onyomi: "セイ",
                onyomiRomaji: "sei, jou",
                kunyomi: "やす",
                kunyomiRomaji: "yasu(njiru)",
                meaning: "peaceful"
            },
            {
                kanji: "鑑",
                onyomi: "カン",
                onyomiRomaji: "kan",
                kunyomi: "かんが",
                kunyomiRomaji: "kanga(miru), kagami",
                meaning: "specimen, take warning from, learn from"
            },
            {
                kanji: "飼",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "か",
                kunyomiRomaji: "ka(u)",
                meaning: "domesticate, raise, keep, feed"
            },
            {
                kanji: "陰",
                onyomi: "イン",
                onyomiRomaji: "in",
                kunyomi: "かげ",
                kunyomiRomaji: "kage, kage(ru)",
                meaning: "shade, yin, negative, sex organs, secret, shadow"
            },
            {
                kanji: "銘",
                onyomi: "メイ",
                onyomiRomaji: "mei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "inscription, signature (of artisan)"
            },

            {
                kanji: "随",
                onyomi: "ズイ",
                onyomiRomaji: "zui",
                kunyomi: "まにま",
                kunyomiRomaji: "manima(ni), shitaga(u)",
                meaning: "follow, though, notwithstanding, while, during, both, all, obey, submit to, comply"
            },
            {
                kanji: "烈",
                onyomi: "レツ",
                onyomiRomaji: "retsu",
                kunyomi: "はげ",
                kunyomiRomaji: "hage(shii)",
                meaning: "ardent, violent, vehement, furious, severe, extreme"
            },
            {
                kanji: "尋",
                onyomi: "ジン",
                onyomiRomaji: "jin",
                kunyomi: "たず",
                kunyomiRomaji: "tazu(neru), hiro",
                meaning: "inquire, fathom, look for"
            },
            {
                kanji: "渕",
                onyomi: "エン",
                onyomiRomaji: "en, kaku, kou",
                kunyomi: "ふち",
                kunyomiRomaji: "fuchi, kata(i), hanawa",
                meaning: "edge"
            },
            {
                kanji: "稿",
                onyomi: "コウ",
                onyomiRomaji: "kou",
                kunyomi: "わら",
                kunyomiRomaji: "wara, shitagaki",
                meaning: "draft, copy, manuscript, straw"
            },
            {
                kanji: "丹",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "に",
                kunyomiRomaji: "ni",
                meaning: "rust-colored, red, red lead, pills, sincerity"
            },
            {
                kanji: "啓",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "ひら",
                kunyomiRomaji: "hira(ku), sato(su)",
                meaning: "disclose, open, say"
            },
            {
                kanji: "也",
                onyomi: "ヤ",
                onyomiRomaji: "ya, e",
                kunyomi: "なり",
                kunyomiRomaji: "nari, ka, mata",
                meaning: "to be (classical)"
            },
            {
                kanji: "丘",
                onyomi: "キュウ",
                onyomiRomaji: "kyuu",
                kunyomi: "おか",
                kunyomiRomaji: "oka",
                meaning: "hill, knoll"
            },
            {
                kanji: "棟",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "むね",
                kunyomiRomaji: "mune, muna-",
                meaning: "ridgepole, ridge"
            },
            {
                kanji: "壌",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "つち",
                kunyomiRomaji: "tsuchi",
                meaning: "lot, earth, soil"
            },
            {
                kanji: "漫",
                onyomi: "マン",
                onyomiRomaji: "man",
                kunyomi: "みだり",
                kunyomiRomaji: "midari(ni), sozo(ro)",
                meaning: "cartoon, involuntarily, unrestrained, in spite of oneself, corrupt"
            },
            {
                kanji: "玄",
                onyomi: "ゲン",
                onyomiRomaji: "gen",
                kunyomi: "くろ",
                kunyomiRomaji: "kuro, kuro(i)",
                meaning: "mysterious, occultness, black, deep, profound"
            },
            {
                kanji: "粘",
                onyomi: "ネン",
                onyomiRomaji: "nen",
                kunyomi: "ねば",
                kunyomiRomaji: "neba(ru)",
                meaning: "sticky, glutinous, greasy, persevere"
            },
            {
                kanji: "悟",
                onyomi: "ゴ",
                onyomiRomaji: "go",
                kunyomi: "さと",
                kunyomiRomaji: "sato(ru)",
                meaning: "enlightenment, perceive, discern, realize, understand"
            },
            {
                kanji: "舗",
                onyomi: "ホ",
                onyomiRomaji: "ho",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "shop, store, pave"
            },
            {
                kanji: "妊",
                onyomi: "ニン",
                onyomiRomaji: "nin, jin",
                kunyomi: "はら",
                kunyomiRomaji: "hara(mu), migomo(ru)",
                meaning: "pregnancy"
            },
            {
                kanji: "熟",
                onyomi: "ジュク",
                onyomiRomaji: "juku",
                kunyomi: "う",
                kunyomiRomaji: "u(reru)",
                meaning: "mellow, ripen, mature, acquire skill"
            },
            {
                kanji: "旭",
                onyomi: "キョク",
                onyomiRomaji: "kyoku",
                kunyomi: "あさひ",
                kunyomiRomaji: "asahi",
                meaning: "rising sun, morning sun"
            },
            {
                kanji: "恩",
                onyomi: "オン",
                onyomiRomaji: "on",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "grace, kindness, goodness, favor, mercy, blessing, benefit"
            },
            {
                kanji: "騰",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "あが",
                kunyomiRomaji: "aga(ru), nobo(ru)",
                meaning: "leaping up, jumping up, rising, advancing, going"
            },
            {
                kanji: "往",
                onyomi: "オウ",
                onyomiRomaji: "ou",
                kunyomi: "い",
                kunyomiRomaji: "i(ku), inishie, saki(ni), yu(ku)",
                meaning: "journey, travel, chase away, let go, going, before, formerly"
            },
            {
                kanji: "豆",
                onyomi: "トウ",
                onyomiRomaji: "tou, zu",
                kunyomi: "まめ",
                kunyomiRomaji: "mame, mame-",
                meaning: "beans, pea, midget"
            },
            {
                kanji: "遂",
                onyomi: "スイ",
                onyomiRomaji: "sui",
                kunyomi: "と",
                kunyomiRomaji: "to(geru), tsui(ni)",
                meaning: "consummate, accomplish, attain, commit (suicide)"
            },
            {
                kanji: "狂",
                onyomi: "キョウ",
                onyomiRomaji: "kyou",
                kunyomi: "くる",
                kunyomiRomaji: "kuru(u)",
                meaning: "lunatic, insane, crazy, confuse"
            },
            {
                kanji: "栃",
                onyomi: "",
                onyomiRomaji: "",
                kunyomi: "とち",
                kunyomiRomaji: "tochi",
                meaning: "horse chestnut, (kokuji)"
            },
            {
                kanji: "岐",
                onyomi: "キ",
                onyomiRomaji: "ki, gi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "branch off, fork in road, scene, arena, theater"
            },
            {
                kanji: "陛",
                onyomi: "ヘイ",
                onyomiRomaji: "hei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "highness, steps (of throne)"
            },
            {
                kanji: "緯",
                onyomi: "イ",
                onyomiRomaji: "i",
                kunyomi: "よこいと",
                kunyomiRomaji: "yokoito, nuki",
                meaning: "horizontal, woof, left & right, (parallels of) latitude, prediction"
            },
            {
                kanji: "培",
                onyomi: "バイ",
                onyomiRomaji: "bai",
                kunyomi: "つちか",
                kunyomiRomaji: "tsuchika(u)",
                meaning: "cultivate, foster"
            },

            {
                kanji: "衰",
                onyomi: "スイ",
                onyomiRomaji: "sui",
                kunyomi: "おとろ",
                kunyomiRomaji: "otoro(eru)",
                meaning: "decline, wane, weaken"
            },
            {
                kanji: "艇",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "rowboat, small boat"
            },
            {
                kanji: "屈",
                onyomi: "クツ",
                onyomiRomaji: "kutsu",
                kunyomi: "かが",
                kunyomiRomaji: "kaga(mu)",
                meaning: "yield, bend, flinch, submit"
            },
            {
                kanji: "径",
                onyomi: "ケイ",
                onyomiRomaji: "kei",
                kunyomi: "みち",
                kunyomiRomaji: "michi, komichi, sashiwatashi, tadachini",
                meaning: "diameter, path, method"
            },
            {
                kanji: "淡",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "あわ",
                kunyomiRomaji: "awa(i)",
                meaning: "thin, faint, pale, fleeting"
            },
            {
                kanji: "抽",
                onyomi: "チュウ",
                onyomiRomaji: "chuu",
                kunyomi: "ひき",
                kunyomiRomaji: "hiki-",
                meaning: "pluck, pull, extract, excel"
            },
            {
                kanji: "披",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "expose, open"
            },
            {
                kanji: "廷",
                onyomi: "テイ",
                onyomiRomaji: "tei",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "courts, imperial court, government office"
            },
            {
                kanji: "錦",
                onyomi: "キン",
                onyomiRomaji: "kin",
                kunyomi: "にしき",
                kunyomiRomaji: "nishiki",
                meaning: "brocade, fine dress, honors"
            },
            {
                kanji: "准",
                onyomi: "ジュン",
                onyomiRomaji: "jun",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "quasi-, semi-, associate"
            },
            {
                kanji: "暑",
                onyomi: "ショ",
                onyomiRomaji: "sho",
                kunyomi: "あつ",
                kunyomiRomaji: "atsu(i)",
                meaning: "sultry, hot, summer heat"
            },
            {
                kanji: "磯",
                onyomi: "キ",
                onyomiRomaji: "ki",
                kunyomi: "いそ",
                kunyomiRomaji: "iso",
                meaning: "seashore, beach"
            },
            {
                kanji: "奨",
                onyomi: "ショウ",
                onyomiRomaji: "shou, sou",
                kunyomi: "すす",
                kunyomiRomaji: "susu(meru)",
                meaning: "exhort, urge, encourage"
            },
            {
                kanji: "浸",
                onyomi: "シン",
                onyomiRomaji: "shin",
                kunyomi: "ひた",
                kunyomiRomaji: "hita(su), tsu(karu)",
                meaning: "immersed, soak, dip, steep, moisten, wet, dunk"
            },
            {
                kanji: "剰",
                onyomi: "ジョウ",
                onyomiRomaji: "jou",
                kunyomi: "あまつさえ",
                kunyomiRomaji: "amatsusae, ama(ri)",
                meaning: "surplus, besides"
            },
            {
                kanji: "胆",
                onyomi: "タン",
                onyomiRomaji: "tan",
                kunyomi: "きも",
                kunyomiRomaji: "kimo",
                meaning: "gall bladder, courage, pluck, nerve"
            },
            {
                kanji: "繊",
                onyomi: "セン",
                onyomiRomaji: "sen",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "slender, fine, thin kimono"
            },
            {
                kanji: "駒",
                onyomi: "ク",
                onyomiRomaji: "ku",
                kunyomi: "こま",
                kunyomiRomaji: "koma",
                meaning: "pony, horse, colt"
            },
            {
                kanji: "虚",
                onyomi: "キョ",
                onyomiRomaji: "kyo, ko",
                kunyomi: "むな",
                kunyomiRomaji: "muna(shii),utsu(ro)",
                meaning: "void, emptiness, unpreparedness, crack, fissure, untruth"
            },
            {
                kanji: "孜",
                onyomi: "シ",
                onyomiRomaji: "shi",
                kunyomi: "つと",
                kunyomiRomaji: "tsuto(meru)",
                meaning: "industriousness"
            },
            {
                kanji: "霊",
                onyomi: "レイ",
                onyomiRomaji: "rei, ryou",
                kunyomi: "たま",
                kunyomiRomaji: "tama",
                meaning: "spirits, soul"
            },
            {
                kanji: "帳",
                onyomi: "チョウ",
                onyomiRomaji: "chou",
                kunyomi: "とばり",
                kunyomiRomaji: "tobari",
                meaning: "notebook, account book, album, curtain, veil, net, tent"
            },
            {
                kanji: "悔",
                onyomi: "カイ",
                onyomiRomaji: "kai",
                kunyomi: "く",
                kunyomiRomaji: "ku(iru), ku(yamu)",
                meaning: "repent, regret"
            },
            {
                kanji: "諭",
                onyomi: "ユ",
                onyomiRomaji: "yu",
                kunyomi: "さと",
                kunyomiRomaji: "sato(su)",
                meaning: "rebuke, admonish, charge, warn, persuade"
            },
            {
                kanji: "惨",
                onyomi: "サン",
                onyomiRomaji: "san, zan",
                kunyomi: "みじ",
                kunyomiRomaji: "miji(me), ita(mu), mugo(i)",
                meaning: "wretched, disaster, cruelty, harsh"
            },
            {
                kanji: "虐",
                onyomi: "ギャク",
                onyomiRomaji: "gyaku",
                kunyomi: "しいた",
                kunyomiRomaji: "shiita(geru)",
                meaning: "tyrannize, oppress"
            },
            {
                kanji: "翻",
                onyomi: "ホン",
                onyomiRomaji: "hon, han",
                kunyomi: "ひるがえ",
                kunyomiRomaji: "hirugae(ru)",
                meaning: "flip, turn over, wave, flutter, change (mind)"
            },
            {
                kanji: "墜",
                onyomi: "ツイ",
                onyomiRomaji: "crash, fall (down)",
                kunyomi: "お",
                kunyomiRomaji: "tsui",
                meaning: "o(chiru), o(tsu)"
            },
            {
                kanji: "沼",
                onyomi: "ショウ",
                onyomiRomaji: "shou",
                kunyomi: "ぬま",
                kunyomiRomaji: "numa",
                meaning: "marsh, lake, bog, swamp, pond"
            },
            {
                kanji: "据",
                onyomi: "キョ",
                onyomiRomaji: "kyo",
                kunyomi: "す",
                kunyomiRomaji: "su(eru), su(waru)",
                meaning: "set, lay a foundation, install, equip, squat down, sit down"
            },

            {
                kanji: "肥",
                onyomi: "ヒ",
                onyomiRomaji: "hi",
                kunyomi: "こ",
                kunyomiRomaji: "ko(eru), koe, ko(yasu), futo(ru)",
                meaning: "fertilizer, get fat, fertile, manure, pamper"
            },
            {
                kanji: "徐",
                onyomi: "ジョ",
                onyomiRomaji: "jo",
                kunyomi: "おもむ",
                kunyomiRomaji: "omomu(roni)",
                meaning: "gradually, slowly, deliberately, gently"
            },
            {
                kanji: "糖",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "sugar"
            },
            {
                kanji: "搭",
                onyomi: "トウ",
                onyomiRomaji: "tou",
                kunyomi: "",
                kunyomiRomaji: "",
                meaning: "board, load (a vehicle), ride"
            }],
            N1VocabDictionary: [

            ],
            N1GrammarDictionary: [
                {
                    grammar: "aete",
                    grammarJp: "敢えて（あえて）",
                    meaning: "dare to; daringly; deliberately; purposely ~"
                },
                {
                    grammar: "akumade mo",
                    grammarJp: "あくまでも",
                    meaning: "to the end; persistently; absolutely; is still very ~"
                },
                {
                    grammar: "an no jou",
                    grammarJp: "案の定（あんのじょう）",
                    meaning: "just as one thought; as usual; sure enough"
                },
                {
                    grammar: "arakajime",
                    grammarJp: "あらかじめ",
                    meaning: "beforehand; in advance; previously​"
                },
                {
                    grammar: "atte no",
                    grammarJp: "あっての",
                    meaning: "which can exist solely due to the presence of; which owes everything to"
                },
                {
                    grammar: "ba koso",
                    grammarJp: "ばこそ",
                    meaning: "only because ~"
                },
                {
                    grammar: "ba sore made da / tara sore made da",
                    grammarJp: "ばそれまでだ / たらそれまでだ",
                    meaning: "if… then it’s over"
                },
                {
                    grammar: "bekarazu / bekarazaru",
                    grammarJp: "べからず / べからざる",
                    meaning: "must not; should not; do not ~"
                },
                {
                    grammar: "beku",
                    grammarJp: "べく",
                    meaning: "in order to; for the purpose of ~"
                },
                {
                    grammar: "beku mo nai",
                    grammarJp: "べくもない",
                    meaning: "cannot possibly be ~"
                },
                {
                    grammar: "beku shite",
                    grammarJp: "べくして",
                    meaning: "as it is bound to (happen); following the natural course"
                },
                {
                    grammar: "biru / bite / bita",
                    grammarJp: "びる / びて / びた",
                    meaning: "to seem to be; to appear; to behave as ~"
                },
                {
                    grammar: "buri / ppuri",
                    grammarJp: "ぶり / っぷり",
                    meaning: "style; manner; way​"
                },
                {
                    grammar: "buru / butte / butta",
                    grammarJp: "ぶる / ぶって / ぶった",
                    meaning: "assuming the air of; behaving like; to pretend / act like ~"
                },
                {
                    grammar: "dani / dani shinai",
                    grammarJp: "だに / だにしない",
                    meaning: "even; not even ~"
                },
                {
                    grammar: "dano~dano",
                    grammarJp: "だの～だの",
                    meaning: "and; and the like; and so forth ~"
                },
                {
                    grammar: "darou ni",
                    grammarJp: "だろうに",
                    meaning: "(1) surely..., but ~; although... is likely, ~ (2) should have (regret); might / must have been ~"
                },
                {
                    grammar: "de are / de arou to",
                    grammarJp: "であれ / であろうと",
                    meaning: "whoever; whatever; however; even ~"
                },
                {
                    grammar: "de are~de are",
                    grammarJp: "であれ～であれ",
                    meaning: "whether [A] or [B]"
                },

                {
                    grammar: "demo ari~demo aru",
                    grammarJp: "でもあり～でもある",
                    meaning: "to also be; both… and ~"
                },
                {
                    grammar: "demo nan demo nai / kumo nan tomo nai",
                    grammarJp: "でも何でもない / くも何ともない（でもなんでもない / くもなんともない）",
                    meaning: "not in the least; nothing like that"
                },
                {
                    grammar: "denakute nan darou",
                    grammarJp: "でなくてなんだろう",
                    meaning: "must be; is definitely ~"
                },
                {
                    grammar: "dewa arumai ka",
                    grammarJp: "ではあるまいか",
                    meaning: "isn't it; I wonder if it’s not ~"
                },
                {
                    grammar: "dewa arumai shi",
                    grammarJp: "ではあるまいし",
                    meaning: "it’s not like; it isn’t as if ~"
                },
                {
                    grammar: "dewa sumanai",
                    grammarJp: "では済まない（ではすまない）",
                    meaning: "it doesn’t end with just ~; it will take more than ~"
                },
                {
                    grammar: "dou nimo~nai",
                    grammarJp: "どうにも～ない",
                    meaning: "not … by any means; no matter how hard one tries, cannot ~"
                },
                {
                    grammar: "ga hayai ka",
                    grammarJp: "が早いか（がはやいか）",
                    meaning: "no sooner than; as soon as ~"
                },
                {
                    grammar: "ga/mo~nara, ~mo~da",
                    grammarJp: "が/も～なら、～も～だ",
                    meaning: "negative connection/comparison (like father like son)"
                },
                {
                    grammar: "gamashii",
                    grammarJp: "がましい",
                    meaning: "look like; sound like; approximate; similar to; somewhat like ~"
                },
                {
                    grammar: "gatera",
                    grammarJp: "がてら",
                    meaning: "while; on the same occasion; at the same time; coincidentally ~"
                },
                {
                    grammar: "gotoki / gotoku / gotoshi",
                    grammarJp: "ごとき / ごとく / ごとし",
                    meaning: "like; as if; the same as ~"
                },
                {
                    grammar: "gurumi",
                    grammarJp: "ぐるみ",
                    meaning: "together (with); -wide"
                },
                {
                    grammar: "hame ni naru",
                    grammarJp: "羽目になる（はめになる）",
                    meaning: "to get stuck with; to end up with (something unpleasant)"
                },
                {
                    grammar: "hodo no koto dewa nai",
                    grammarJp: "ほどのことではない",
                    meaning: "it's not worth; no need to ~"
                },
                {
                    grammar: "hou ga mashi da",
                    grammarJp: "ほうがましだ",
                    meaning: "better than; would rather ~"
                },
                {
                    grammar: "houdai",
                    grammarJp: "放題（ほうだい）",
                    meaning: "doing as one pleases; to one's heart's content; leaving uncontrolled"
                },
                {
                    grammar: "ikan da / ikan dewa / ikan ni yotte wa",
                    grammarJp: "いかんだ / いかんでは / いかんによっては",
                    meaning: "in accordance with; depending on; whether or not ~"
                },
                {
                    grammar: "ikan ni kakawarazu / ikan ni yorazu / ikan o towazu",
                    grammarJp: "いかんにかかわらず / いかんによらず / いかんをとわず",
                    meaning: "regardless of; whether or not; doesn't matter whether ~"
                },
                {
                    grammar: "ikanaru",
                    grammarJp: "いかなる",
                    meaning: "any kind of; every; whatsoever; whatever"
                },
                {
                    grammar: "ikani",
                    grammarJp: "いかに",
                    meaning: "how; in what way; how much; to what extent"
                },
                {
                    grammar: "ikani mo",
                    grammarJp: "いかにも",
                    meaning: "indeed; really; truly; just (like); very; extremely ~"
                },
                {
                    grammar: "izure ni shitemo / izure ni shiro / izure ni seyo",
                    grammarJp: "いずれにしても / いずれにしろ / いずれにせよ",
                    meaning: "anyhow; anyway; either way; in any case ~"
                },
                {
                    grammar: "jimita",
                    grammarJp: "じみた",
                    meaning: "to become; to appear like; to look like; tainted with ~"
                },
                {
                    grammar: "ka ina ka",
                    grammarJp: "か否か（かいなか）",
                    meaning: "whether or not ~"
                },
                {
                    grammar: "ka to omoikiya",
                    grammarJp: "かと思いきや（かとおもいきや）",
                    meaning: "contrary to expectations; or so we thought, but ~"
                },
                {
                    grammar: "kagiri da",
                    grammarJp: "限りだ（かぎりだ）",
                    meaning: "to feel strongly"
                },
                {
                    grammar: "kai mo naku",
                    grammarJp: "甲斐もなく（かいもなく）",
                    meaning: "despite; even though ~"
                },
                {
                    grammar: "kanousei ga aru",
                    grammarJp: "可能性がある（かのうせいがある）",
                    meaning: "may/might; there’s a possibility that ~"
                },
                {
                    grammar: "kara aru / kara suru / kara no",
                    grammarJp: "からある / からする / からの",
                    meaning: "at least; as much as; as many as ~"
                },
                {
                    grammar: "kare~kare",
                    grammarJp: "かれ～かれ",
                    meaning: "sooner or later; more or less"
                },
                {
                    grammar: "katagata",
                    grammarJp: "かたがた",
                    meaning: "while; at the same time; incidentally; for the purpose of ~"
                },
                {
                    grammar: "katawara",
                    grammarJp: "かたわら",
                    meaning: "while; besides; at the same time; in addition"
                },
                {
                    grammar: "katsute",
                    grammarJp: "かつて",
                    meaning: "once; before; formerly; ever; former; ex-"
                },
                {
                    grammar: "kirai ga aru",
                    grammarJp: "嫌いがある（きらいがある）",
                    meaning: "bad habit; to have a tendency to ~"
                },
                {
                    grammar: "kiri ga nai",
                    grammarJp: "切りがない（きりがない）",
                    meaning: "endless; boundless; going on forever​; there’s no end to ~"
                },
                {
                    grammar: "kitte no",
                    grammarJp: "きっての",
                    meaning: "the most / greatest … of all"
                },
                {
                    grammar: "kiwamaru / kiwamarinai",
                    grammarJp: "極まる / 極まりない（きわまる / きわまりない）",
                    meaning: "extremely; very ~"
                },
                {
                    grammar: "koso are",
                    grammarJp: "こそあれ",
                    meaning: "although; even though ~"
                },
                {
                    grammar: "koso sure",
                    grammarJp: "こそすれ",
                    meaning: "and; although; but ~"
                },
                {
                    grammar: "koso~ga/keredo",
                    grammarJp: "こそ「～が・けれど」",
                    meaning: "but; although (emphasis)"
                },
                {
                    grammar: "koto gotoku",
                    grammarJp: "ことごとく",
                    meaning: "altogether; entirely; completely ~"
                },
                {
                    grammar: "koto kono ue nai / kono ue nai / kono ue naku",
                    grammarJp: "ことこの上ない / この上ない / この上なく（ことこのうえない / このうえない / このうえなく）",
                    meaning: "the most of all; the best; nothing is more ... than ~"
                },
                {
                    grammar: "koto mo atte",
                    grammarJp: "こともあって",
                    meaning: "partly because; also because of; plus the reason for ~"
                },
                {
                    grammar: "koto nashi ni",
                    grammarJp: "ことなしに",
                    meaning: "without doing something"
                },
                {
                    grammar: "koto no nai you ni",
                    grammarJp: "ことのないように",
                    meaning: "so as not to; to not ~"
                },
                {
                    grammar: "koto tote",
                    grammarJp: "こととて",
                    meaning: "because; since ~"
                },
                {
                    grammar: "kurai nara",
                    grammarJp: "くらいなら",
                    meaning: "rather than (do ...)​"
                },
                {
                    grammar: "kurai no mono da",
                    grammarJp: "くらいのものだ",
                    meaning: "only (emphasis)"
                },
                {
                    grammar: "made da / made no koto da",
                    grammarJp: "までだ / までのことだ",
                    meaning: "only; just; nothing else"
                },
                {
                    grammar: "made mo nai / made mo naku",
                    grammarJp: "までもない / までもなく",
                    meaning: "there's no need to; it’s not necessary to ~"
                },
                {
                    grammar: "majiki",
                    grammarJp: "まじき",
                    meaning: "should not; must not ~"
                },
                {
                    grammar: "makuru",
                    grammarJp: "まくる",
                    meaning: "to do over and over again; to do relentlessly"
                },
                {
                    grammar: "mamire",
                    grammarJp: "まみれ",
                    meaning: "covered with; stained; smeared with ~"
                },
                {
                    grammar: "marukkiri",
                    grammarJp: "まるっきり",
                    meaning: "completely; absolutely; totally; (not) at all​ ~"
                },
                {
                    grammar: "meku",
                    grammarJp: "めく",
                    meaning: "seems; show signs of; to have the appearance of ~"
                },
                {
                    grammar: "mo douzen da",
                    grammarJp: "も同然だ（もどうぜんだ）",
                    meaning: "just like; same as ~"
                },
                {
                    grammar: "mo saru koto nagara",
                    grammarJp: "もさることながら",
                    meaning: "one may well say so, but~; not only... but also ~"
                },
                {
                    grammar: "mo shinai de",
                    grammarJp: "もしないで",
                    meaning: "without even doing ~"
                },
                {
                    grammar: "mohaya",
                    grammarJp: "もはや",
                    meaning: "already; now; no longer; not anymore"
                },
                {
                    grammar: "mono de",
                    grammarJp: "もので",
                    meaning: "because; for that reason"
                },
                {
                    grammar: "mono o",
                    grammarJp: "ものを",
                    meaning: "if only; I wish; I'm sorry it's not actually (regret)"
                },
                {
                    grammar: "mono to omowareru / mono to mirareru",
                    grammarJp: "ものと思われる / ものと見られる（ものとおもわれる / ものとみられる）",
                    meaning: "to think; to suppose; it is believed/expected that ~"
                },
                {
                    grammar: "mono to suru",
                    grammarJp: "ものとする",
                    meaning: "shall; to assume; understood as ~"
                },
                {
                    grammar: "mono toshite",
                    grammarJp: "ものとして",
                    meaning: "to assume; to suppose; on the presumption that ~"
                },
                {
                    grammar: "moshikuwa",
                    grammarJp: "もしくは",
                    meaning: "or; otherwise"
                },
                {
                    grammar: "n bakari ni",
                    grammarJp: "んばかりに",
                    meaning: "as if; as though ~"
                },
                {
                    grammar: "n ga tame ni",
                    grammarJp: "んがために",
                    meaning: "in order to ~"
                },
                {
                    grammar: "nagara ni / nagara no",
                    grammarJp: "ながらに / ながらの",
                    meaning: "while; during; without change; performed in this condition"
                },
                {
                    grammar: "nai made mo",
                    grammarJp: "ないまでも",
                    meaning: "not to say; although it does not reach the level of ~"
                },
                {
                    grammar: "nai mono demo nai",
                    grammarJp: "ないものでもない",
                    meaning: "is not entirely impossible"
                },
                {
                    grammar: "nai mono ka / nai mono darou ka",
                    grammarJp: "ないものか / ないものだろうか",
                    meaning: "isn't there; can’t we…?; can’t I…?"
                },
                {
                    grammar: "nai tomo kagiranai",
                    grammarJp: "ないとも限らない（ないともかぎらない）",
                    meaning: "not necessarily; I can't say that; maybe; might ~"
                },
                {
                    grammar: "nakushite wa",
                    grammarJp: "なくしては",
                    meaning: "cannot do without ~"
                },
                {
                    grammar: "nami",
                    grammarJp: "並み（なみ）",
                    meaning: "average; ordinary; same level as; equal to; on par with ~"
                },
                {
                    grammar: "nan to iu / nanto / nante",
                    grammarJp: "なんという / なんと / なんて",
                    meaning: "how (beautiful, etc.); what a ~"
                },
                {
                    grammar: "nani shiro",
                    grammarJp: "何しろ（なにしろ）",
                    meaning: "at any rate; after all; anyhow; anyway; in any case; because; as you know ~"
                },
                {
                    grammar: "nara dewa",
                    grammarJp: "ならでは",
                    meaning: "distinctive of; uniquely applying to; special to ~"
                },
                {
                    grammar: "nara iza shirazu / wa iza shirazu",
                    grammarJp: "ならいざしらず / はいざしらず",
                    meaning: "I don't know about ... but; it may be possible for ... but ~"
                },
                {
                    grammar: "nari",
                    grammarJp: "なり",
                    meaning: "as soon as; right after ~"
                },
                {
                    grammar: "nari ni / nari no",
                    grammarJp: "なりに / なりの",
                    meaning: "suitable; in one's own way/style"
                },
                {
                    grammar: "nari tomo",
                    grammarJp: "なりとも",
                    meaning: "at least; even just a little (adverbial particle)"
                },
                {
                    grammar: "nari~nari",
                    grammarJp: "なり～なり",
                    meaning: "[A] or [B] or something; for instance ~"
                },
                {
                    grammar: "nashi ni / nashi de",
                    grammarJp: "なしに / なしで",
                    meaning: "without; without doing ~"
                },
                {
                    grammar: "ni",
                    grammarJp: "に",
                    meaning: "and; in addition to; the combination of ~"
                },
                {
                    grammar: "ni atai suru",
                    grammarJp: "に値する（にあたいする）",
                    meaning: "to be worth; to be worthy of; to deserve; to merit​ ~"
                },
                {
                    grammar: "ni atte",
                    grammarJp: "にあって",
                    meaning: "at; on; during; in the condition of​ ~"
                },
                {
                    grammar: "ni hikikae",
                    grammarJp: "に引き換え（にひきかえ）",
                    meaning: "compared to; in contrast to; unlike; while; whereas ~"
                },
                {
                    grammar: "ni itaru / ni itatta",
                    grammarJp: "に至る / に至った（にいたる / にいたった）",
                    meaning: "leads to; come to a conclusion"
                },
                {
                    grammar: "ni itaru made",
                    grammarJp: "に至るまで（にいたるまで）",
                    meaning: "as far as; up until; everything from ... to ~"
                },
                {
                    grammar: "ni itattemo",
                    grammarJp: "に至っても（にいたっても）",
                    meaning: "even if; even though; although something reached the point ~"
                },
                {
                    grammar: "ni ittate wa",
                    grammarJp: "に至っては（にいたっては）",
                    meaning: "when it comes to; as for ~"
                },
                {
                    grammar: "ni iwasereba",
                    grammarJp: "に言わせれば（にいわせれば）",
                    meaning: "if you ask; if one may say ~"
                },
                {
                    grammar: "ni kagitta koto dewa nai",
                    grammarJp: "に限ったことではない（にかぎったことではない）",
                    meaning: "not limited to only ~"
                },
                {
                    grammar: "ni kakatte wa / ni kakattara / ni kakaru to / kakareba",
                    grammarJp: "にかかっては / にかかったら / にかかると / かかれば",
                    meaning: "when handled by (N), becomes a completely different result"
                },
                {
                    grammar: "ni kakatteiru",
                    grammarJp: "にかかっている",
                    meaning: "depending on; to depend on; whether or not"
                },
                {
                    grammar: "ni kako tsukete",
                    grammarJp: "にかこつけて",
                    meaning: "to use as a pretext; to use as an excuse"
                },
                {
                    grammar: "ni kamakete",
                    grammarJp: "にかまけて",
                    meaning: "to be too busy; to focus / concentrate only on ~"
                },
                {
                    grammar: "ni katakunai",
                    grammarJp: "に難くない（にかたくない）",
                    meaning: "easy to do; it’s not hard to (imagine, understand, guess)"
                },
                {
                    grammar: "ni matsuwaru",
                    grammarJp: "にまつわる",
                    meaning: "to be related to; to concern; associated with ~"
                },
                {
                    grammar: "ni nottotte",
                    grammarJp: "に則って（にのっとって）",
                    meaning: "based on; according to; in accordance with ~"
                },
                {
                    grammar: "ni sakigakete",
                    grammarJp: "に先駆けて（にさきがけて）",
                    meaning: "prior to; to be the first (pioneer); being ahead of ~"
                },
                {
                    grammar: "ni shinobinai",
                    grammarJp: "に忍びない（にしのびない）",
                    meaning: "cannot bring oneself (to do); unable to bear ~"
                },
                {
                    grammar: "ni shita tokoro de / to shita tokoro de",
                    grammarJp: "にしたところで / としたところで",
                    meaning: "even if; even supposing that ~"
                },
                {
                    grammar: "ni shite",
                    grammarJp: "にして",
                    meaning: "at / on / under certain conditions (time, position, age, number of times)"
                },
                {
                    grammar: "ni sokushite",
                    grammarJp: "に即して（にそくして）",
                    meaning: "according to; in keeping with; to be based on ~"
                },
                {
                    grammar: "ni taeru / ni taenai",
                    grammarJp: "に耐える / に耐えない（にたえる / にたえない）",
                    meaning: "worth doing; can do; cannot bear doing ~"
                },
                {
                    grammar: "ni taranai / ni tarinai",
                    grammarJp: "に足らない / に足りない（にたらない / にたりない）",
                    meaning: "cannot; not worthy; not worth doing ~"
                },
                {
                    grammar: "ni taru / ni tariru",
                    grammarJp: "に足る / に足りる（にたる / にたりる）",
                    meaning: "can do; worthy; worth doing"
                },
                {
                    grammar: "ni terashite",
                    grammarJp: "に照らして（にてらして）",
                    meaning: "according to; in view of; in light of ~"
                },
                {
                    grammar: "ni todomarazu",
                    grammarJp: "にとどまらず",
                    meaning: "not limited to; not only… but also ~"
                },
                {
                    grammar: "ni wa muri ga aru",
                    grammarJp: "には無理がある（にはむりがある）",
                    meaning: "difficult to do; is unreasonable / unrealistic / impossible"
                },
                {
                    grammar: "ni yorazu",
                    grammarJp: "によらず",
                    meaning: "regardless of ~"
                },
                {
                    grammar: "ni~o kasanete",
                    grammarJp: "に～を重ねて（に～をかさねて）",
                    meaning: "success after continuous (effort, work, adjustments, etc.)"
                },
                {
                    grammar: "nimo hodo ga aru",
                    grammarJp: "にもほどがある",
                    meaning: "there is a limit to what is acceptable; to go too far"
                },
                {
                    grammar: "nimo mashite",
                    grammarJp: "にも増して（にもまして）",
                    meaning: "more than…; above ~"
                },
                {
                    grammar: "niwa ataranai",
                    grammarJp: "には当たらない（にはあたらない）",
                    meaning: "it’s not worth; there’s no need to; does not correspond to ~"
                },
                {
                    grammar: "niwa oyobanai",
                    grammarJp: "には及ばない（にはおよばない）",
                    meaning: "there is no need to; unnecessary; no match for ~"
                },
                {
                    grammar: "no itari",
                    grammarJp: "の至り（のいたり）",
                    meaning: "utmost; extremely ~"
                },
                {
                    grammar: "no kiwami",
                    grammarJp: "の極み（のきわみ）",
                    meaning: "utmost; extremely ~"
                },
                {
                    grammar: "no nan notte",
                    grammarJp: "のなんのって",
                    meaning: "extremely ~ (cannot be expressed in words)"
                },
                {
                    grammar: "no yara / mono yara / koto yara",
                    grammarJp: "のやら / ものやら / ことやら",
                    meaning: "I wonder...; unsure; I don’t know ~"
                },
                {
                    grammar: "no yara~no yara",
                    grammarJp: "のやら～のやら",
                    meaning: "or ~ (I don't know)"
                },
                {
                    grammar: "o fumaete",
                    grammarJp: "を踏まえて（をふまえて）",
                    meaning: "to be based on; to take into account ~"
                },
                {
                    grammar: "o hete",
                    grammarJp: "を経て（をへて）",
                    meaning: "through; by way of; after; via ~"
                },
                {
                    grammar: "o hikaete",
                    grammarJp: "を控えて（をひかえて）",
                    meaning: "to be soon; the time has come to; nearby; ahead of ~"
                },
                {
                    grammar: "o ii koto ni",
                    grammarJp: "をいいことに",
                    meaning: "to take advantage of ~"
                },
                {
                    grammar: "o kaerimizu / mo kaerimizu",
                    grammarJp: "を顧みず / も顧みず（をかえりみず / もかえりみず）",
                    meaning: "despite; without considering; not worrying about; regardless of ~"
                },
                {
                    grammar: "o kagiri ni",
                    grammarJp: "を限りに（をかぎりに）",
                    meaning: "starting from; the last time (ending a continued action)"
                },
                {
                    grammar: "o kanete",
                    grammarJp: "を兼ねて（をかねて）",
                    meaning: "also for the purpose of ~"
                },
                {
                    grammar: "o kawakiri ni",
                    grammarJp: "を皮切りに（をかわきりに）",
                    meaning: "one after another; starting with ~"
                },
                {
                    grammar: "o ki ni",
                    grammarJp: "を機に（をきに）",
                    meaning: "as an opportunity/chance to ~"
                },
                {
                    grammar: "o kinji enai",
                    grammarJp: "を禁じ得ない（をきんじえない）",
                    meaning: "can’t help but; can’t refrain from ~"
                },
                {
                    grammar: "o mono tomo sezuni",
                    grammarJp: "をものともせずに",
                    meaning: "in defiance of; not losing to / afraid / worrying about ~"
                },
                {
                    grammar: "o motte / o mochimashite",
                    grammarJp: "をもって / をもちまして",
                    meaning: "by means of; with; on / at / as of (time)​"
                },
                {
                    grammar: "o oite~nai",
                    grammarJp: "をおいて～ない",
                    meaning: "only; can only be; there is no alternative, only ~"
                },
                {
                    grammar: "o oshite / o oshikitte",
                    grammarJp: "を押して / を押し切って（をおして / をおしきって）",
                    meaning: "to overcome (opposition); to push past ~"
                },
                {
                    grammar: "o sakai ni",
                    grammarJp: "を境に（をさかいに）",
                    meaning: "since ~ (indicates a large change before & after)"
                },
                {
                    grammar: "o yogi naku sareru",
                    grammarJp: "を余儀なくされる（をよぎなくされる）",
                    meaning: "to be forced to do something because one has no other choice"
                },
                {
                    grammar: "o yoso ni",
                    grammarJp: "をよそに",
                    meaning: "despite; without regards to ~"
                },
                {
                    grammar: "o zentei toshite",
                    grammarJp: "を前提として（をぜんていとして）",
                    meaning: "with the intention to; on the condition / assumption ~"
                },
                {
                    grammar: "omoi o suru",
                    grammarJp: "思いをする（おもいをする）",
                    meaning: "to think; to feel ~"
                },
                {
                    grammar: "ori ni",
                    grammarJp: "折に（おりに）",
                    meaning: "when; at the time; on the occasion ~"
                },
                {
                    grammar: "oyoso",
                    grammarJp: "およそ",
                    meaning: "about; roughly; generally; approximately; completely​ ~"
                },
                {
                    grammar: "sa",
                    grammarJp: "さ",
                    meaning: "ending particle; indicates assertion"
                },
                {
                    grammar: "samo",
                    grammarJp: "さも",
                    meaning: "really (seem, appear, etc.); truly; as if ~"
                },
                {
                    grammar: "samonaito",
                    grammarJp: "さもないと",
                    meaning: "otherwise; or else; if not ~"
                },
                {
                    grammar: "sazo",
                    grammarJp: "さぞ",
                    meaning: "surely; certainly; no doubt; indeed​ ~"
                },
                {
                    grammar: "shimatsu da",
                    grammarJp: "始末だ（しまつだ）",
                    meaning: "end up; in the end; as a result (negative)"
                },
                {
                    grammar: "soba kara",
                    grammarJp: "そばから",
                    meaning: "as soon as; right after​ ~"
                },
                {
                    grammar: "sobireru",
                    grammarJp: "そびれる",
                    meaning: "to miss a chance; to fail to do ~"
                },
                {
                    grammar: "sokonau / sokoneru / sonjiru",
                    grammarJp: "損なう / 損ねる / 損じる（そこなう / そこねる / そんじる）",
                    meaning: "to do something wrong; by mistake; to miss a chance; to fail to ~"
                },
                {
                    grammar: "sube ga nai",
                    grammarJp: "術がない（すべがない）",
                    meaning: "there is no way / means; cannot do ~"
                },
                {
                    grammar: "sura / de sura",
                    grammarJp: "すら / ですら",
                    meaning: "even ~ (with emphasis)"
                },
                {
                    grammar: "ta hazumi ni / ta hyoushi ni",
                    grammarJp: "た弾みに / た拍子に（たはずみに / たひょうしに）",
                    meaning: "the moment [A], unintentionally / inadvertently caused something to happen"
                },
                {
                    grammar: "ta koto ni suru / ta koto ni naru",
                    grammarJp: "たことにする / たことになる",
                    meaning: "pretend to; see things as untrue; contrary to the truth ~"
                },
                {
                    grammar: "ta tokoro de",
                    grammarJp: "たところで",
                    meaning: "even if; no matter (who, what, when, where, why, how)"
                },
                {
                    grammar: "ta tsumori wa nai",
                    grammarJp: "たつもりはない",
                    meaning: "have no intention to / didn't mean to ~"
                },
                {
                    grammar: "tada~nomi da",
                    grammarJp: "ただ～のみだ",
                    meaning: "all we can do is; can do nothing but; only ~"
                },
                {
                    grammar: "tameshi ga nai",
                    grammarJp: "ためしがない",
                    meaning: "is never the case; has never happened; I have never seen or heard of ~"
                },
                {
                    grammar: "tara saigo / taga saigo",
                    grammarJp: "たら最後 / たが最後（たらさいご / たがさいご）",
                    meaning: "if you do... negative result"
                },
                {
                    grammar: "tara~tade",
                    grammarJp: "たら～たで",
                    meaning: "if / in the case... of course / should ~"
                },
                {
                    grammar: "tara~tokoro da",
                    grammarJp: "たら～ところだ",
                    meaning: "if... (counterfactual condition), then would be ~"
                },
                {
                    grammar: "tari tomo",
                    grammarJp: "たりとも",
                    meaning: "not even; not any ~"
                },
                {
                    grammar: "taru mono / taru",
                    grammarJp: "たるもの / たる",
                    meaning: "(those) who are; (that) which is; in the capacity of ... should ~"
                },
                {
                    grammar: "te kanawanai",
                    grammarJp: "て敵わない（てかなわない）",
                    meaning: "can't bear to; unable to; troublesome to; can’t stand to ~"
                },
                {
                    grammar: "te kara to iu mono",
                    grammarJp: "てからというもの",
                    meaning: "ever since ~"
                },
                {
                    grammar: "te miseru",
                    grammarJp: "てみせる",
                    meaning: "I’ll do my best; I'll definitely do; I'll show you ~"
                },
                {
                    grammar: "te shikaru beki da",
                    grammarJp: "てしかるべきだ",
                    meaning: "should; appropriate; it is natural to do ~"
                },
                {
                    grammar: "te sumu koto dewa nai",
                    grammarJp: "て済むことではない（てすむことではない）",
                    meaning: "~ is not enough to solve the problem; cannot be resolved by ~"
                },
                {
                    grammar: "te yamanai",
                    grammarJp: "てやまない",
                    meaning: "always; never stop; can’t help but ~"
                },
                {
                    grammar: "temae",
                    grammarJp: "手前（てまえ）",
                    meaning: "considering; before; in front of; one’s standpoint"
                },
                {
                    grammar: "temo dou ni mo naranai",
                    grammarJp: "てもどうにもならない",
                    meaning: "it's no use; can't do anything"
                },
                {
                    grammar: "temo sashitsukaenai",
                    grammarJp: "ても差し支えない（てもさしつかえない）",
                    meaning: "can ~; it’s okay if ~ (indicates permission or compromise)"
                },
                {
                    grammar: "temo shiranai",
                    grammarJp: "ても知らない（てもしらない）",
                    meaning: "if (you) continue... you'll end up / I don't care about it"
                },
                {
                    grammar: "to aimatte",
                    grammarJp: "と相まって（とあいまって）",
                    meaning: "together with..., more; because of the influence of..., more ~"
                },
                {
                    grammar: "to areba",
                    grammarJp: "とあれば",
                    meaning: "if it is the case that; if ~"
                },
                {
                    grammar: "to atte",
                    grammarJp: "とあって",
                    meaning: "due to the fact that; because of ~"
                },
                {
                    grammar: "to bakari ni",
                    grammarJp: "とばかりに",
                    meaning: "as if to say; as though~"
                },
                {
                    grammar: "to ie domo",
                    grammarJp: "といえども",
                    meaning: "even if; even though; despite ~"
                },
                {
                    grammar: "to ienaku mo nai",
                    grammarJp: "と言えなくもない（といえなくもない）",
                    meaning: "one can even say that; it can also be said that ~"
                },
                {
                    grammar: "to ii~to ii",
                    grammarJp: "といい～といい",
                    meaning: "both ... and; not only ... also; whether it be ... or ~"
                },
                {
                    grammar: "to ittara nai",
                    grammarJp: "といったらない",
                    meaning: "extremely; very; nothing more ... than this; as ... as it could possibly be"
                },
                {
                    grammar: "to iu",
                    grammarJp: "という",
                    meaning: "all; every single ~ (no exceptions)"
                },
                {
                    grammar: "to iu ka~to iu ka",
                    grammarJp: "というか～というか",
                    meaning: "or rather; or perhaps I should say; I mean ~"
                },
                {
                    grammar: "to iu mono",
                    grammarJp: "というもの",
                    meaning: "during; for; since; over a period of time"
                },
                {
                    grammar: "to iu tokoro da / to itta tokoro da",
                    grammarJp: "というところだ / といったところだ",
                    meaning: "at the most; no more than​; at best; roughly; about ~"
                },
                {
                    grammar: "to iu wake da",
                    grammarJp: "というわけだ",
                    meaning: "that's why; no wonder; this means; it is the case that ~"
                },
                {
                    grammar: "to iu wake dewa nai",
                    grammarJp: "というわけではない",
                    meaning: "it’s not that; it doesn’t mean that ~"
                },
                {
                    grammar: "to iwazu~to iwazu",
                    grammarJp: "といわず～といわず",
                    meaning: "both; not only A or B, but (overall) ~"
                },
                {
                    grammar: "to kiteiru",
                    grammarJp: "ときている",
                    meaning: "because of ~"
                },
                {
                    grammar: "to miru to",
                    grammarJp: "とみると",
                    meaning: "as soon as one realizes ..., then ~"
                },
                {
                    grammar: "to miru ya",
                    grammarJp: "と見るや（とみるや）",
                    meaning: "at the sight of; upon seeing; after confirming ~"
                },
                {
                    grammar: "to naru to / to nareba",
                    grammarJp: "となると / となれば",
                    meaning: "when it comes to; in such a case; if that happens"
                },
                {
                    grammar: "to sareru",
                    grammarJp: "とされる",
                    meaning: "is considered to; it is said that ~"
                },
                {
                    grammar: "tokitara",
                    grammarJp: "ときたら",
                    meaning: "when it comes to; concerning ~"
                },
                {
                    grammar: "tokoro o",
                    grammarJp: "ところを",
                    meaning: "although (it is a certain time/condition); even though normally"
                },
                {
                    grammar: "tomo arou mono ga",
                    grammarJp: "ともあろうものが",
                    meaning: "of all people (expression showing surprise at a high standing person's misbehavior)"
                },
                {
                    grammar: "tomo naku / tomo nashi ni",
                    grammarJp: "ともなく / ともなしに",
                    meaning: "somehow; without knowing; without thinking; unconsciously​ ~"
                },
                {
                    grammar: "tomo sureba",
                    grammarJp: "ともすれば",
                    meaning: "apt to (do); tend to; liable to; prone to ~"
                },
                {
                    grammar: "tomo~tomo",
                    grammarJp: "とも～とも",
                    meaning: "unable to draw a conclusion; unable to judge"
                },
                {
                    grammar: "toriwake",
                    grammarJp: "とりわけ",
                    meaning: "especially; above all ~"
                },
                {
                    grammar: "toshita koto ga",
                    grammarJp: "としたことが",
                    meaning: "of all people, who would have thought?"
                },
                {
                    grammar: "tossa ni",
                    grammarJp: "とっさに",
                    meaning: "at once; right away; promptly"
                },
                {
                    grammar: "tote",
                    grammarJp: "とて",
                    meaning: "even; even if/though ~"
                },
                {
                    grammar: "towa",
                    grammarJp: "とは",
                    meaning: "I didn't know; I was surprised that; the fact that ~"
                },
                {
                    grammar: "towa ie",
                    grammarJp: "とはいえ",
                    meaning: "though; although; be that as it may; nonetheless"
                },
                {
                    grammar: "towa kurabemono ni naranai",
                    grammarJp: "とは比べものにならない（とはくらべものにならない）",
                    meaning: "can't compare with ~"
                },
                {
                    grammar: "towa utte kawatte / to wa utte kawari",
                    grammarJp: "とは打って変わって / とは打って変わり（とはうってかわって / とはうってかわり）",
                    meaning: "unlike; totally different; very different from ~"
                },
                {
                    grammar: "tsu~tsu",
                    grammarJp: "つ～つ",
                    meaning: "and ~ (indicates two contrasting actions)"
                },
                {
                    grammar: "tsukusu",
                    grammarJp: "尽くす（つくす）",
                    meaning: "to use up (completely without anything remaining); to exhaust; to run out of ~"
                },
                {
                    grammar: "tteba / ttara",
                    grammarJp: "ってば / ったら",
                    meaning: "speaking of; I told you already; come on (annoyance / dissatisfaction)"
                },
                {
                    grammar: "uchi ni hairanai",
                    grammarJp: "うちに入らない（うちにはいらない）",
                    meaning: "not really; can't be regarded as ~"
                },
                {
                    grammar: "wa",
                    grammarJp: "わ",
                    meaning: "feminine sentence ending particle"
                },
                {
                    grammar: "wa dou de are",
                    grammarJp: "はどうであれ",
                    meaning: "however; whatever​ ~"
                },
                {
                    grammar: "wa oroka",
                    grammarJp: "はおろか",
                    meaning: "let alone; not to mention; needless to say ~"
                },
                {
                    grammar: "wa sateoki",
                    grammarJp: "はさておき",
                    meaning: "setting aside ~"
                },
                {
                    grammar: "wa socchinoke de / o socchinoke de",
                    grammarJp: "はそっちのけで / をそっちのけで",
                    meaning: "ignoring (one thing) for (another)​​; instead of ~"
                },
                {
                    grammar: "wa~wade",
                    grammarJp: "わ〜わで",
                    meaning: "and (listing negative things happening at the same time)"
                },
                {
                    grammar: "ya ina ya",
                    grammarJp: "や否や（やいなや）",
                    meaning: "as soon as; the moment ~"
                },
                {
                    grammar: "ya shinai",
                    grammarJp: "やしない",
                    meaning: "should do, but don't; absolutely not; there's no way ~"
                },
                {
                    grammar: "yare~yare",
                    grammarJp: "やれ～やれ",
                    meaning: "pattern to give two representative examples (usually negative)"
                },
                {
                    grammar: "you ga / you to",
                    grammarJp: "ようが / ようと",
                    meaning: "even if; no matter how/what ~"
                },
                {
                    grammar: "you ga~you ga / you to~you to",
                    grammarJp: "ようが～ようが / ようと～ようと",
                    meaning: "no matter; whether; even if [A] or [B]"
                },
                {
                    grammar: "you ni yotte wa / you dewa",
                    grammarJp: "ようによっては / ようでは",
                    meaning: "depending on the way; depending on how; according to how ~"
                },
                {
                    grammar: "you nimo~nai",
                    grammarJp: "ようにも～ない",
                    meaning: "even if I wanted to… I couldn’t ~"
                },
                {
                    grammar: "you to~mai to / you ga~mai ga",
                    grammarJp: "ようと～まいと / ようが～まいが",
                    meaning: "whether or not; regardless"
                },
                {
                    grammar: "yue ni",
                    grammarJp: "ゆえに",
                    meaning: "therefore; consequently​; because of; due to ~"
                },
                {
                    grammar: "zo / ze",
                    grammarJp: "ぞ・ぜ",
                    meaning: "ending particle; adds force or indicates command"
                },
                {
                    grammar: "zu jimai",
                    grammarJp: "ずじまい",
                    meaning: "ended up not doing ~"
                },
                {
                    grammar: "zu niwa okanai / nai dewa okanai",
                    grammarJp: "ずにはおかない / ないではおかない",
                    meaning: "will definitely/certainly do something; cannot not ~"
                },
                {
                    grammar: "zu niwa sumanai / nai dewa sumanai",
                    grammarJp: "ずには済まない / ないでは済まない（ずにはすまない / ないではすまない）",
                    meaning: "must; will definitely; can’t help but to ~"
                },
                {
                    grammar: "zu tomo",
                    grammarJp: "ずとも",
                    meaning: "even without doing; even without being​ ~"
                },
                {
                    grammar: "zukume",
                    grammarJp: "ずくめ",
                    meaning: "completely; entirely; nothing but ~"
                }
            ]

        }
    }
}
</script>

<style></style>