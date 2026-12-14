<template>
    <div>

    </div>
</template>

<script>
export default {
    name: 'N3Data',

    data() {
        return {
            N3KanjiDictionary: [
                {
                    kanji: "政",
                    onyomi: "セイ",
                    onyomiRomaji: "sei",
                    kunyomi: "まつりごと",
                    kunyomiRomaji: "matsurigoto",
                    meaning: "politics, government"
                },
                {
                    kanji: "議",
                    onyomi: "ギ",
                    onyomiRomaji: "gi",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "deliberation, consultation, debate"
                },
                {
                    kanji: "民",
                    onyomi: "ミン",
                    onyomiRomaji: "min",
                    kunyomi: "たみ",
                    kunyomiRomaji: "tami",
                    meaning: "people, nation, subjects"
                },
                {
                    kanji: "連",
                    onyomi: "レン",
                    onyomiRomaji: "ren",
                    kunyomi: "つら",
                    kunyomiRomaji: "tsura(naru), tsu(reru)",
                    meaning: "take along, lead, join, connect"
                },
                {
                    kanji: "対",
                    onyomi: "タイ",
                    onyomiRomaji: "tai, tsui",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "opposite, even, equal, versus, anti-, compare"
                },
                {
                    kanji: "部",
                    onyomi: "ブ",
                    onyomiRomaji: "bu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "section, bureau, dept, class, copy, part, portion"
                },
                {
                    kanji: "合",
                    onyomi: "ゴウ",
                    onyomiRomaji: "gou, ga, ka",
                    kunyomi: "あ",
                    kunyomiRomaji: "a(u), ai",
                    meaning: "fit, suit, join, 0.1"
                },
                {
                    kanji: "市",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "いち",
                    kunyomiRomaji: "ichi",
                    meaning: "market, city, town"
                },
                {
                    kanji: "内",
                    onyomi: "ナイ",
                    onyomiRomaji: "nai",
                    kunyomi: "うち",
                    kunyomiRomaji: "uchi",
                    meaning: "inside, within, between, among, house, home"
                },
                {
                    kanji: "相",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou, shou",
                    kunyomi: "あい",
                    kunyomiRomaji: "ai",
                    meaning: "inter-, mutual, together, each other, minister of state"
                },
                {
                    kanji: "定",
                    onyomi: "テイ",
                    onyomiRomaji: "tei, jou",
                    kunyomi: "さだ",
                    kunyomiRomaji: "sada(meru)",
                    meaning: "determine, fix, establish, decide"
                },
                {
                    kanji: "回",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "まわ",
                    kunyomiRomaji: "mawa(su)",
                    meaning: "-times, round, revolve, counter"
                },
                {
                    kanji: "選",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "えら",
                    kunyomiRomaji: "era(bu)",
                    meaning: "elect, select, choose, prefer"
                },
                {
                    kanji: "米",
                    onyomi: "ベイ",
                    onyomiRomaji: "bei, mai, meetoru",
                    kunyomi: "こめ",
                    kunyomiRomaji: "kome",
                    meaning: "rice, USA, meter"
                },
                {
                    kanji: "実",
                    onyomi: "ジツ",
                    onyomiRomaji: "jitsu",
                    kunyomi: "み",
                    kunyomiRomaji: "mi, mino(ru)",
                    meaning: "reality, truth"
                },
                {
                    kanji: "関",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "せき",
                    kunyomiRomaji: "seki, kaka(waru)",
                    meaning: "connection, barrier, gateway, involve, concerning"
                },
                {
                    kanji: "決",
                    onyomi: "ケツ",
                    onyomiRomaji: "ketsu",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(meru)",
                    meaning: "decide, fix, agree upon, appoint"
                },
                {
                    kanji: "全",
                    onyomi: "ゼン",
                    onyomiRomaji: "zen",
                    kunyomi: "まった",
                    kunyomiRomaji: "matta(ku), sube(te)",
                    meaning: "whole, entire, all, complete, fulfill"
                },
                {
                    kanji: "表",
                    onyomi: "ヒョウ",
                    onyomiRomaji: "hyou",
                    kunyomi: "おもて",
                    kunyomiRomaji: "omote, arawa(su)",
                    meaning: "surface, table, chart, diagram"
                },
                {
                    kanji: "戦",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "いくさ",
                    kunyomiRomaji: "ikusa, tataka(u)",
                    meaning: "war, battle, match"
                },
                {
                    kanji: "経",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei",
                    kunyomi: "へ",
                    kunyomiRomaji: "he(ru), ta(tsu)",
                    meaning: "longitude, pass thru, expire, warp"
                },
                {
                    kanji: "最",
                    onyomi: "サイ",
                    onyomiRomaji: "sai",
                    kunyomi: "もっと",
                    kunyomiRomaji: "motto(mo)",
                    meaning: "utmost, most, extreme"
                },
                {
                    kanji: "現",
                    onyomi: "ゲン",
                    onyomiRomaji: "gen",
                    kunyomi: "あらわ",
                    kunyomiRomaji: "arawa(reru), utsu(tsu)",
                    meaning: "present, existing, actual"
                },
                {
                    kanji: "調",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "しら",
                    kunyomiRomaji: "shira(beru), tono(u)",
                    meaning: "tune, tone, meter, prepare, investigate"
                },
                {
                    kanji: "化",
                    onyomi: "カ",
                    onyomiRomaji: "ka, ke",
                    kunyomi: "ば",
                    kunyomiRomaji: "ba(keru), fu(keru)",
                    meaning: "change, take the form of, influence, enchant, delude, -ization"
                },
                {
                    kanji: "当",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "あ",
                    kunyomiRomaji: "a(taru)",
                    meaning: "hit, right, appropriate"
                },
                {
                    kanji: "約",
                    onyomi: "ヤク",
                    onyomiRomaji: "yaku",
                    kunyomi: "つづ",
                    kunyomiRomaji: "tsuzu(maru)",
                    meaning: "promise, approximately, shrink"
                },
                {
                    kanji: "首",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "くび",
                    kunyomiRomaji: "kubi",
                    meaning: "neck"
                },
                {
                    kanji: "法",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "のり",
                    kunyomiRomaji: "nori",
                    meaning: "method, law, rule, principle, model, system"
                },

                {
                    kanji: "性",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "sex, gender, nature"
                },
                {
                    kanji: "的",
                    onyomi: "テキ",
                    onyomiRomaji: "teki",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "mark, target, object, adjective ending"
                },
                {
                    kanji: "要",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "い",
                    kunyomiRomaji: "i(ru), kaname",
                    meaning: "need, main point, essence, pivot"
                },
                {
                    kanji: "制",
                    onyomi: "セイ",
                    onyomiRomaji: "sei",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "system, law, rule"
                },
                {
                    kanji: "治",
                    onyomi: "ジ",
                    onyomiRomaji: "ji, chi",
                    kunyomi: "おさ",
                    kunyomiRomaji: "nasa(meru), nao(ru)",
                    meaning: "reign, cure, heal"
                },
                {
                    kanji: "務",
                    onyomi: "ム",
                    onyomiRomaji: "mu",
                    kunyomi: "つと",
                    kunyomiRomaji: "tsuto(meru)",
                    meaning: "task, duties"
                },
                {
                    kanji: "成",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, jou",
                    kunyomi: "な",
                    kunyomiRomaji: "na(ru)",
                    meaning: "turn into, become, get, grow, elapse"
                },
                {
                    kanji: "期",
                    onyomi: "キ",
                    onyomiRomaji: "ki, go",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "period, time, date, term"
                },
                {
                    kanji: "取",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "と",
                    kunyomiRomaji: "to(ru)",
                    meaning: "take, fetch"
                },
                {
                    kanji: "都",
                    onyomi: "ト",
                    onyomiRomaji: "to, tsu",
                    kunyomi: "みやこ",
                    kunyomiRomaji: "miyako",
                    meaning: "metropolis, capital"
                },
                {
                    kanji: "和",
                    onyomi: "ワ",
                    onyomiRomaji: "wa, o",
                    kunyomi: "やわ",
                    kunyomiRomaji: "yawa(ragu), nago(mu)",
                    meaning: "harmony, Japanese style, peace"
                },
                {
                    kanji: "機",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "はた",
                    kunyomiRomaji: "hata",
                    meaning: "machine, airplane, opportunity"
                },
                {
                    kanji: "平",
                    onyomi: "ヘイ",
                    onyomiRomaji: "hei, byou",
                    kunyomi: "たい",
                    kunyomiRomaji: "tai(ra), hira",
                    meaning: "even, flat, peace"
                },
                {
                    kanji: "加",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "くわ",
                    kunyomiRomaji: "kuwa(eru)",
                    meaning: "add, addition, increase, join"
                },
                {
                    kanji: "受",
                    onyomi: "ジュ",
                    onyomiRomaji: "ju",
                    kunyomi: "う",
                    kunyomiRomaji: "u(keru)",
                    meaning: "accept, undergo, answer (phone), take"
                },
                {
                    kanji: "続",
                    onyomi: "ゾク",
                    onyomiRomaji: "zoku",
                    kunyomi: "つづ",
                    kunyomiRomaji: "tsuzuku",
                    meaning: "continue, series, sequel"
                },
                {
                    kanji: "進",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "すす",
                    kunyomiRomaji: "susu(mu)",
                    meaning: "advance, proceed"
                },
                {
                    kanji: "数",
                    onyomi: "スウ",
                    onyomiRomaji: "suu",
                    kunyomi: "かず",
                    kunyomiRomaji: "kazu, kazo(eru)",
                    meaning: "number, strength, fate, law, figures"
                },
                {
                    kanji: "記",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "しる",
                    kunyomiRomaji: "shiru(su)",
                    meaning: "scribe, account, narrative"
                },
                {
                    kanji: "初",
                    onyomi: "ショ",
                    onyomiRomaji: "sho",
                    kunyomi: "はじ",
                    kunyomiRomaji: "haji(me), hatsu",
                    meaning: "first time, beginning"
                },
                {
                    kanji: "指",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "ゆび",
                    kunyomiRomaji: "yubi, sa(su)",
                    meaning: "finger, point to, indicate"
                },
                {
                    kanji: "権",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "authority, power, rights"
                },
                {
                    kanji: "支",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "ささ",
                    kunyomiRomaji: "sasa(eru)",
                    meaning: "branch, support, sustain"
                },
                {
                    kanji: "産",
                    onyomi: "サン",
                    onyomiRomaji: "san",
                    kunyomi: "う",
                    kunyomiRomaji: "u(mu), mu(su)",
                    meaning: "products, bear, give birth"
                },
                {
                    kanji: "点",
                    onyomi: "テン",
                    onyomiRomaji: "ten",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(keru)",
                    meaning: "spot, point, mark"
                },
                {
                    kanji: "報",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "むく",
                    kunyomiRomaji: "mukku(iru)",
                    meaning: "report, news, reward"
                },
                {
                    kanji: "済",
                    onyomi: "サイ",
                    onyomiRomaji: "sai, sei",
                    kunyomi: "す",
                    kunyomiRomaji: "su(mu)",
                    meaning: "settle, relieve, finish"
                },
                {
                    kanji: "活",
                    onyomi: "カツ",
                    onyomiRomaji: "katsu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "living"
                },
                {
                    kanji: "原",
                    onyomi: "ゲン",
                    onyomiRomaji: "gen",
                    kunyomi: "はら",
                    kunyomiRomaji: "hara",
                    meaning: "original, primitive, field"
                },
                {
                    kanji: "共",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou",
                    kunyomi: "とも",
                    kunyomiRomaji: "tomo",
                    meaning: "together, both, neither"
                },

                {
                    kanji: "得",
                    onyomi: "トク",
                    onyomiRomaji: "toku",
                    kunyomi: "え",
                    kunyomiRomaji: "e(ru)",
                    meaning: "gain, get, find, earn, acquire, can, may, able to, profit"
                },
                {
                    kanji: "解",
                    onyomi: "カイ",
                    onyomiRomaji: "kai, ge",
                    kunyomi: "と",
                    kunyomiRomaji: "to(ku), hodo(ku)",
                    meaning: "unravel, explanation"
                },
                {
                    kanji: "交",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "まじ",
                    kunyomiRomaji: "maji(waru), ma(zeru), ka(wasu)",
                    meaning: "mingle, mixing, association, coming & going"
                },
                {
                    kanji: "資",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "assets, resources, capital, funds, data, be conducive to"
                },
                {
                    kanji: "予",
                    onyomi: "ヨ",
                    onyomiRomaji: "yo, sha",
                    kunyomi: "あらかじ",
                    kunyomiRomaji: "arakaji(me)",
                    meaning: "beforehand, previous, myself, I"
                },
                {
                    kanji: "向",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "む",
                    kunyomiRomaji: "mu(ku), muka(i)",
                    meaning: "facing, beyond"
                },
                {
                    kanji: "際",
                    onyomi: "サイ",
                    onyomiRomaji: "sai",
                    kunyomi: "きわ",
                    kunyomiRomaji: "kiwa",
                    meaning: "occasion, time"
                },
                {
                    kanji: "勝",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(tsu), masa(ru)",
                    meaning: "victory, win"
                },
                {
                    kanji: "面",
                    onyomi: "メン",
                    onyomiRomaji: "men",
                    kunyomi: "おも",
                    kunyomiRomaji: "omo, omote, tsura",
                    meaning: "mask, face, features, surface"
                },
                {
                    kanji: "告",
                    onyomi: "コク",
                    onyomiRomaji: "koku",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(geru)",
                    meaning: "revelation, inform"
                },
                {
                    kanji: "反",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "そ",
                    kunyomiRomaji: "so(ru)",
                    meaning: "anti-"
                },
                {
                    kanji: "判",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "judgement, signature"
                },
                {
                    kanji: "認",
                    onyomi: "ニン",
                    onyomiRomaji: "nin",
                    kunyomi: "みと",
                    kunyomiRomaji: "mito(meru), shitata(meru)",
                    meaning: "acknowledge, witness, recognize"
                },
                {
                    kanji: "参",
                    onyomi: "サン",
                    onyomiRomaji: "san",
                    kunyomi: "まい",
                    kunyomiRomaji: "mai(ru)",
                    meaning: "going, coming, participate"
                },
                {
                    kanji: "利",
                    onyomi: "リ",
                    onyomiRomaji: "ri",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(ku)",
                    meaning: "profit, advantage, benefit"
                },
                {
                    kanji: "組",
                    onyomi: "ソ",
                    onyomiRomaji: "so",
                    kunyomi: "く",
                    kunyomiRomaji: "ku(mu), kumi",
                    meaning: "association, assemble, unite"
                },
                {
                    kanji: "信",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "faith, truth, trust"
                },
                {
                    kanji: "在",
                    onyomi: "ザイ",
                    onyomiRomaji: "zai",
                    kunyomi: "あ",
                    kunyomiRomaji: "a(ru)",
                    meaning: "exist, outskirts"
                },
                {
                    kanji: "件",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "くだん",
                    kunyomiRomaji: "kudan",
                    meaning: "affair, case, matter"
                },
                {
                    kanji: "側",
                    onyomi: "ソク",
                    onyomiRomaji: "soku",
                    kunyomi: "がわ",
                    kunyomiRomaji: "gawa, soba",
                    meaning: "side, lean, oppose"
                },
                {
                    kanji: "任",
                    onyomi: "ニン",
                    onyomiRomaji: "nin",
                    kunyomi: "まか",
                    kunyomiRomaji: "maka(seru)",
                    meaning: "responsibility, duty"
                },
                {
                    kanji: "引",
                    onyomi: "イン",
                    onyomiRomaji: "in",
                    kunyomi: "ひ",
                    kunyomiRomaji: "hi(ku)",
                    meaning: "pull, tug, jerk"
                },
                {
                    kanji: "求",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "もと",
                    kunyomiRomaji: "moto(meru)",
                    meaning: "request, want, demand"
                },
                {
                    kanji: "所",
                    onyomi: "ショ",
                    onyomiRomaji: "sho",
                    kunyomi: "ところ",
                    kunyomiRomaji: "tokoro",
                    meaning: "place, extent"
                },
                {
                    kanji: "次",
                    onyomi: "ジ",
                    onyomiRomaji: "ji, shi",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(gu), tsugi",
                    meaning: "next, order"
                },
                {
                    kanji: "昨",
                    onyomi: "サク",
                    onyomiRomaji: "saku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "yesterday, previous"
                },
                {
                    kanji: "論",
                    onyomi: "ロン",
                    onyomiRomaji: "ron",
                    kunyomi: "あげつら",
                    kunyomiRomaji: "agetsura(u)",
                    meaning: "argument, discourse"
                },
                {
                    kanji: "官",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "bureaucrat, the government, organ"
                },
                {
                    kanji: "増",
                    onyomi: "ゾウ",
                    onyomiRomaji: "zou",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma(su), fu(eru)",
                    meaning: "increase, add"
                },
                {
                    kanji: "係",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei",
                    kunyomi: "かか",
                    kunyomiRomaji: "kaka(ru), kakari",
                    meaning: "person in charge, connection"
                },

                {
                    kanji: "感",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "emotion, feeling, sensation"
                },
                {
                    kanji: "情",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou, sei",
                    kunyomi: "なさ",
                    kunyomiRomaji: "nasa(ke)",
                    meaning: "feelings, emotion, passion"
                },
                {
                    kanji: "投",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "な",
                    kunyomiRomaji: "na(geru)",
                    meaning: "throw, discard"
                },
                {
                    kanji: "示",
                    onyomi: "ジ",
                    onyomiRomaji: "ji, shi",
                    kunyomi: "しめ",
                    kunyomiRomaji: "shime(su)",
                    meaning: "show, indicate, display"
                },
                {
                    kanji: "変",
                    onyomi: "ヘン",
                    onyomiRomaji: "hen",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(waru)",
                    meaning: "unusual, change, strange"
                },
                {
                    kanji: "打",
                    onyomi: "ダ",
                    onyomiRomaji: "da",
                    kunyomi: "う",
                    kunyomiRomaji: "u(tsu), bu(tsu)",
                    meaning: "strike, hit, knock"
                },
                {
                    kanji: "直",
                    onyomi: "チョク",
                    onyomiRomaji: "choku, jiki",
                    kunyomi: "ただ",
                    kunyomiRomaji: "tada(chini), su(gu)",
                    meaning: "straightaway, honesty, frankness, fix, repair"
                },
                {
                    kanji: "両",
                    onyomi: "リョウ",
                    onyomiRomaji: "ryou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "both"
                },
                {
                    kanji: "式",
                    onyomi: "シキ",
                    onyomiRomaji: "shiki",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "style, ceremony"
                },
                {
                    kanji: "確",
                    onyomi: "カク",
                    onyomiRomaji: "kaku",
                    kunyomi: "たし",
                    kunyomiRomaji: "tashi(ka)",
                    meaning: "assurance, firm, confirm"
                },
                {
                    kanji: "果",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "は",
                    kunyomiRomaji: "ha(tasu)",
                    meaning: "fruit, reward, carry out, achieve, complete"
                },
                {
                    kanji: "容",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "contain, form"
                },
                {
                    kanji: "必",
                    onyomi: "ヒツ",
                    onyomiRomaji: "hitsu",
                    kunyomi: "かなら",
                    kunyomiRomaji: "kanara(zu)",
                    meaning: "invariably, certain, inevitable"
                },
                {
                    kanji: "演",
                    onyomi: "エン",
                    onyomiRomaji: "en",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "performance, act, play, render, stage"
                },
                {
                    kanji: "歳",
                    onyomi: "サイ",
                    onyomiRomaji: "sai, sei",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "age, year-end"
                },
                {
                    kanji: "争",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "あらそ",
                    kunyomiRomaji: "araso(u)",
                    meaning: "contend, dispute, argue"
                },
                {
                    kanji: "談",
                    onyomi: "ダン",
                    onyomiRomaji: "dan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "discuss, talk"
                },
                {
                    kanji: "能",
                    onyomi: "ノウ",
                    onyomiRomaji: "nou",
                    kunyomi: "あた",
                    kunyomiRomaji: "ata(u)",
                    meaning: "ability, talent, skill, capacity"
                },
                {
                    kanji: "位",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "くらい",
                    kunyomiRomaji: "kurai, gurai",
                    meaning: "rank, grade, about"
                },
                {
                    kanji: "置",
                    onyomi: "チ",
                    onyomiRomaji: "chi",
                    kunyomi: "お",
                    kunyomiRomaji: "o(ku)",
                    meaning: "placement, put, set, deposit, leave behind"
                },
                {
                    kanji: "流",
                    onyomi: "リュウ",
                    onyomiRomaji: "ryuu, ru",
                    kunyomi: "なが",
                    kunyomiRomaji: "naga(reru)",
                    meaning: "current, flow"
                },
                {
                    kanji: "格",
                    onyomi: "カク",
                    onyomiRomaji: "kaku, kou, kyaku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "status, rank, capacity"
                },
                {
                    kanji: "疑",
                    onyomi: "ギ",
                    onyomiRomaji: "gi",
                    kunyomi: "うたが",
                    kunyomiRomaji: "utaga(u)",
                    meaning: "doubt, distrust"
                },
                {
                    kanji: "過",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "す",
                    kunyomiRomaji: "su(giru), yogi(ru)",
                    meaning: "overdo, exceed, go beyond"
                },
                {
                    kanji: "局",
                    onyomi: "キョク",
                    onyomiRomaji: "kyoku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "bureau, board, office"
                },
                {
                    kanji: "放",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "はな",
                    kunyomiRomaji: "hana(su), hou(ru)",
                    meaning: "set free, release"
                },
                {
                    kanji: "常",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou",
                    kunyomi: "つね",
                    kunyomiRomaji: "tsune",
                    meaning: "usual, ordinary, normal"
                },
                {
                    kanji: "状",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "conditions, form, appearance"
                },
                {
                    kanji: "球",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "たま",
                    kunyomiRomaji: "tama",
                    meaning: "ball, sphere"
                },
                {
                    kanji: "職",
                    onyomi: "ショク",
                    onyomiRomaji: "shoku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "post, employment, work"
                },

                {
                    kanji: "与",
                    onyomi: "ヨ",
                    onyomiRomaji: "yo",
                    kunyomi: "あた",
                    kunyomiRomaji: "ata(eru), azuka(ru)",
                    meaning: "give, award"
                },
                {
                    kanji: "供",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou, ku, kuu",
                    kunyomi: "そな",
                    kunyomiRomaji: "sona(eru), tomo",
                    meaning: "submit, offer, present, accompany"
                },
                {
                    kanji: "役",
                    onyomi: "ヤク",
                    onyomiRomaji: "yaku, eki",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "duty, service, role"
                },
                {
                    kanji: "構",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "かま",
                    kunyomiRomaji: "kama(u)",
                    meaning: "posture, build, pretend"
                },
                {
                    kanji: "割",
                    onyomi: "カツ",
                    onyomiRomaji: "katsu",
                    kunyomi: "わ",
                    kunyomiRomaji: "wa(ru), wari",
                    meaning: "proportion, divide, cut, separate"
                },
                {
                    kanji: "身",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "み",
                    kunyomiRomaji: "mi",
                    meaning: "somebody, person"
                },
                {
                    kanji: "費",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "つい",
                    kunyomiRomaji: "tsui(yasu)",
                    meaning: "expense, consume"
                },
                {
                    kanji: "付",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(keru)",
                    meaning: "adhere, attach, refer to, append"
                },
                {
                    kanji: "由",
                    onyomi: "ユ",
                    onyomiRomaji: "yu, yuu",
                    kunyomi: "よし",
                    kunyomiRomaji: "yoshi, yo(ru)",
                    meaning: "wherefore, a reason"
                },
                {
                    kanji: "説",
                    onyomi: "セツ",
                    onyomiRomaji: "setsu, zei",
                    kunyomi: "と",
                    kunyomiRomaji: "to(ku)",
                    meaning: "opinion, theory, explanation"
                },
                {
                    kanji: "難",
                    onyomi: "ナン",
                    onyomiRomaji: "nan",
                    kunyomi: "かた",
                    kunyomiRomaji: "kata(i), muzuka(shii), niku(i)",
                    meaning: "difficult, trouble, accident"
                },
                {
                    kanji: "優",
                    onyomi: "ユウ",
                    onyomiRomaji: "yuu, u",
                    kunyomi: "やさ",
                    kunyomiRomaji: "yasa(shii), sugu(reru)",
                    meaning: "tenderness, kind, actor"
                },
                {
                    kanji: "夫",
                    onyomi: "フ",
                    onyomiRomaji: "fu, fuu",
                    kunyomi: "おっと",
                    kunyomiRomaji: "otto",
                    meaning: "husband, man"
                },
                {
                    kanji: "収",
                    onyomi: "シュウ",
                    onyomiRomaji: "shuu",
                    kunyomi: "おさ",
                    kunyomiRomaji: "osa(meru)",
                    meaning: "income, obtain, reap, pay, supply, store"
                },
                {
                    kanji: "断",
                    onyomi: "ダン",
                    onyomiRomaji: "dan",
                    kunyomi: "た",
                    kunyomiRomaji: "ta(tsu), kotowa(ru)",
                    meaning: "severance, decline, refuse, apologize"
                },
                {
                    kanji: "石",
                    onyomi: "セキ",
                    onyomiRomaji: "seki, shaku, koku",
                    kunyomi: "いし",
                    kunyomiRomaji: "ishi",
                    meaning: "stone"
                },
                {
                    kanji: "違",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "ちが",
                    kunyomiRomaji: "chiga(u), taga(u)",
                    meaning: "difference, differ"
                },
                {
                    kanji: "消",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "き",
                    kunyomiRomaji: "ki(eru), ke(su)",
                    meaning: "extinguish, turn off"
                },
                {
                    kanji: "神",
                    onyomi: "シン",
                    onyomiRomaji: "shin, jin",
                    kunyomi: "かみ",
                    kunyomiRomaji: "kami",
                    meaning: "gods, mind, soul"
                },
                {
                    kanji: "番",
                    onyomi: "バン",
                    onyomiRomaji: "ban",
                    kunyomi: "つが",
                    kunyomiRomaji: "tsugai",
                    meaning: "turn, number in a series"
                },
                {
                    kanji: "規",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "standard, measure"
                },
                {
                    kanji: "術",
                    onyomi: "ジュツ",
                    onyomiRomaji: "jutsu",
                    kunyomi: "すべ",
                    kunyomiRomaji: "sube",
                    meaning: "art, technique, skill, means, trick"
                },
                {
                    kanji: "備",
                    onyomi: "ビ",
                    onyomiRomaji: "bi",
                    kunyomi: "そな",
                    kunyomiRomaji: "sona(eru)",
                    meaning: "equip, provision, preparation"
                },
                {
                    kanji: "宅",
                    onyomi: "タク",
                    onyomiRomaji: "taku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "home, house, residence"
                },
                {
                    kanji: "害",
                    onyomi: "ガイ",
                    onyomiRomaji: "gai",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "harm, injury"
                },
                {
                    kanji: "配",
                    onyomi: "ハイ",
                    onyomiRomaji: "hai",
                    kunyomi: "くば",
                    kunyomiRomaji: "kuba(ru)",
                    meaning: "distribute, spouse"
                },
                {
                    kanji: "警",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "admonish, commandment"
                },
                {
                    kanji: "育",
                    onyomi: "イク",
                    onyomiRomaji: "iku",
                    kunyomi: "そだ",
                    kunyomiRomaji: "soda(tsu), haguku(mu)",
                    meaning: "bring up, grow up, raise"
                },
                {
                    kanji: "席",
                    onyomi: "セキ",
                    onyomiRomaji: "seki",
                    kunyomi: "むしろ",
                    kunyomiRomaji: "mushiro",
                    meaning: "seat"
                },
                {
                    kanji: "訪",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "おとず",
                    kunyomiRomaji: "toozu(reru), tazu(neru)",
                    meaning: "call on, visit"
                },

                {
                    kanji: "乗",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou, shou",
                    kunyomi: "の",
                    kunyomiRomaji: "no(ru)",
                    meaning: "ride"
                },
                {
                    kanji: "残",
                    onyomi: "ザン",
                    onyomiRomaji: "zan",
                    kunyomi: "のこ",
                    kunyomiRomaji: "noko(ru)",
                    meaning: "remainder, balance"
                },
                {
                    kanji: "想",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou, so",
                    kunyomi: "おも",
                    kunyomiRomaji: "omo(u)",
                    meaning: "concept, think, idea"
                },
                {
                    kanji: "声",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "こえ",
                    kunyomiRomaji: "koe",
                    meaning: "voice"
                },
                {
                    kanji: "助",
                    onyomi: "ジョ",
                    onyomiRomaji: "jo",
                    kunyomi: "たす",
                    kunyomiRomaji: "tasu(keru)",
                    meaning: "help, rescue, assist"
                },
                {
                    kanji: "労",
                    onyomi: "ロウ",
                    onyomiRomaji: "rou",
                    kunyomi: "ろう",
                    kunyomiRomaji: "rou(suru), itawa(ru), negira(u)",
                    meaning: "labor, thank for"
                },
                {
                    kanji: "例",
                    onyomi: "レイ",
                    onyomiRomaji: "rei",
                    kunyomi: "たと",
                    kunyomiRomaji: "tato(eba)",
                    meaning: "example"
                },
                {
                    kanji: "然",
                    onyomi: "ゼン",
                    onyomiRomaji: "zen, nen",
                    kunyomi: "しか",
                    kunyomiRomaji: "shika, sa",
                    meaning: "sort of thing, if so"
                },
                {
                    kanji: "限",
                    onyomi: "ゲン",
                    onyomiRomaji: "gen",
                    kunyomi: "かぎ",
                    kunyomiRomaji: "kagi(ru)",
                    meaning: "limit, restrict"
                },
                {
                    kanji: "追",
                    onyomi: "ツイ",
                    onyomiRomaji: "tsui",
                    kunyomi: "お",
                    kunyomiRomaji: "o(u)",
                    meaning: "chase, drive away"
                },
                {
                    kanji: "商",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "あきな",
                    kunyomiRomaji: "akina(u)",
                    meaning: "deal; selling; merchant"
                },
                {
                    kanji: "葉",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "は",
                    kunyomiRomaji: "ha",
                    meaning: "leaf, plane, needle, blade, counter for flat things"
                },
                {
                    kanji: "伝",
                    onyomi: "デン",
                    onyomiRomaji: "den",
                    kunyomi: "つた",
                    kunyomiRomaji: "tsuta(waru)",
                    meaning: "transmit, go along, walk along, follow, report, communicate, legend, tradition"
                },
                {
                    kanji: "働",
                    onyomi: "ドウ",
                    onyomiRomaji: "dou",
                    kunyomi: "はたら",
                    kunyomiRomaji: "hatara(ku)",
                    meaning: "work"
                },
                {
                    kanji: "形",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei, gyou",
                    kunyomi: "かた",
                    kunyomiRomaji: "kata, katachi, nari",
                    meaning: "shape, form, style"
                },
                {
                    kanji: "景",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei, ke",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "scenery, view"
                },
                {
                    kanji: "落",
                    onyomi: "ラク",
                    onyomiRomaji: "raku",
                    kunyomi: "お",
                    kunyomiRomaji: "o(chiru)",
                    meaning: "fall, drop"
                },
                {
                    kanji: "好",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "この",
                    kunyomiRomaji: "kono(mu), su(ku)",
                    meaning: "fond, pleasing, like something"
                },
                {
                    kanji: "退",
                    onyomi: "タイ",
                    onyomiRomaji: "tai",
                    kunyomi: "しりぞ",
                    kunyomiRomaji: "shirizo(ku), hi(ku), no(keru), do(ku)",
                    meaning: "retreat, withdraw, retire, resign, repel, expel, reject"
                },
                {
                    kanji: "頭",
                    onyomi: "トウ",
                    onyomiRomaji: "tou, zu, to",
                    kunyomi: "あたま",
                    kunyomiRomaji: "atama, kashira",
                    meaning: "head"
                },
                {
                    kanji: "負",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma(keru), o(u)",
                    meaning: "defeat, negative, minus, assume a responsibility"
                },
                {
                    kanji: "渡",
                    onyomi: "ト",
                    onyomiRomaji: "to",
                    kunyomi: "わた",
                    kunyomiRomaji: "wata(ru)",
                    meaning: "transit, ferry, cross"
                },
                {
                    kanji: "失",
                    onyomi: "シツ",
                    onyomiRomaji: "shitsu",
                    kunyomi: "うしな",
                    kunyomiRomaji: "ushina(u), u(seru)",
                    meaning: "lose, error, fault, disadvantage, loss"
                },
                {
                    kanji: "差",
                    onyomi: "サ",
                    onyomiRomaji: "sa",
                    kunyomi: "さ",
                    kunyomiRomaji: "sa(su)",
                    meaning: "distinction, difference, variation"
                },
                {
                    kanji: "末",
                    onyomi: "マツ",
                    onyomiRomaji: "matsu",
                    kunyomi: "すえ",
                    kunyomiRomaji: "sue",
                    meaning: "end, close, tip"
                },
                {
                    kanji: "守",
                    onyomi: "シュ",
                    onyomiRomaji: "shu, su",
                    kunyomi: "まも",
                    kunyomiRomaji: "mamo(ru), mori",
                    meaning: "guard, protect, obey"
                },
                {
                    kanji: "若",
                    onyomi: "ジャク",
                    onyomiRomaji: "jaku",
                    kunyomi: "わか",
                    kunyomiRomaji: "waka(i), mo(shi)",
                    meaning: "young"
                },
                {
                    kanji: "種",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "たね",
                    kunyomiRomaji: "tane, -gusa",
                    meaning: "species, kind, class, seed"
                },
                {
                    kanji: "美",
                    onyomi: "ビ",
                    onyomiRomaji: "bi, mi",
                    kunyomi: "うつく",
                    kunyomiRomaji: "utsukushii",
                    meaning: "beauty, beautiful"
                },
                {
                    kanji: "命",
                    onyomi: "メイ",
                    onyomiRomaji: "mei, myou",
                    kunyomi: "いのち",
                    kunyomiRomaji: "inochi",
                    meaning: "fate, command"
                },

                {
                    kanji: "福",
                    onyomi: "フク",
                    onyomiRomaji: "fuku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "blessing, fortune, luck, wealth"
                },
                {
                    kanji: "望",
                    onyomi: "ボウ",
                    onyomiRomaji: "bou",
                    kunyomi: "のぞ",
                    kunyomiRomaji: "nozo(mu), mochi",
                    meaning: "ambition, full moon, hope, desire, aspire to, expect"
                },
                {
                    kanji: "非",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "あら",
                    kunyomiRomaji: "ara(zu)",
                    meaning: "un-, mistake, negative"
                },
                {
                    kanji: "観",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "み",
                    kunyomiRomaji: "mi(ru)",
                    meaning: "outlook, appearance, condition"
                },
                {
                    kanji: "察",
                    onyomi: "サツ",
                    onyomiRomaji: "satsu",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "guess, presume, judge"
                },
                {
                    kanji: "段",
                    onyomi: "ダン",
                    onyomiRomaji: "dan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "grade, steps, stairs"
                },
                {
                    kanji: "横",
                    onyomi: "オウ",
                    onyomiRomaji: "ou",
                    kunyomi: "よこ",
                    kunyomiRomaji: "yoko",
                    meaning: "sideways, side"
                },
                {
                    kanji: "深",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "ふか",
                    kunyomiRomaji: "fuka(i)",
                    meaning: "deep, heighten"
                },
                {
                    kanji: "申",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "もう",
                    kunyomiRomaji: "mou(su), saru",
                    meaning: "have the honor to"
                },
                {
                    kanji: "様",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "さま",
                    kunyomiRomaji: "sama, san",
                    meaning: "manner, situation, polite suffix"
                },
                {
                    kanji: "財",
                    onyomi: "ザイ",
                    onyomiRomaji: "zai, sai, zoku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "property, money, wealth, assets"
                },
                {
                    kanji: "港",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "みなと",
                    kunyomiRomaji: "minato",
                    meaning: "harbor, port"
                },
                {
                    kanji: "識",
                    onyomi: "シキ",
                    onyomiRomaji: "shiki",
                    kunyomi: "し",
                    kunyomiRomaji: "shi(ru)",
                    meaning: "know"
                },
                {
                    kanji: "呼",
                    onyomi: "コ",
                    onyomiRomaji: "ko",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(bu)",
                    meaning: "call, invite"
                },
                {
                    kanji: "達",
                    onyomi: "タツ",
                    onyomiRomaji: "tatsu, da",
                    kunyomi: "たち",
                    kunyomiRomaji: "-tachi-",
                    meaning: "accomplished, reach, arrive, attain"
                },
                {
                    kanji: "良",
                    onyomi: "リョウ",
                    onyomiRomaji: "ryou",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(i), i(i)",
                    meaning: "good"
                },
                {
                    kanji: "阪",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "さか",
                    kunyomiRomaji: "saka",
                    meaning: "heights, slope"
                },
                {
                    kanji: "候",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "そうろう",
                    kunyomiRomaji: "sourou",
                    meaning: "climate, season, weather"
                },
                {
                    kanji: "程",
                    onyomi: "テイ",
                    onyomiRomaji: "tei",
                    kunyomi: "ほど",
                    kunyomiRomaji: "hodo",
                    meaning: "extent, degree"
                },
                {
                    kanji: "満",
                    onyomi: "マン",
                    onyomiRomaji: "man",
                    kunyomi: "み",
                    kunyomiRomaji: "mi(chiru)",
                    meaning: "full, fullness, enough, satisfy"
                },
                {
                    kanji: "敗",
                    onyomi: "ハイ",
                    onyomiRomaji: "hai",
                    kunyomi: "やぶ",
                    kunyomiRomaji: "yabu(reru)",
                    meaning: "failure, defeat"
                },
                {
                    kanji: "値",
                    onyomi: "チ",
                    onyomiRomaji: "chi",
                    kunyomi: "ね",
                    kunyomiRomaji: "ne, atai",
                    meaning: "price, cost, value"
                },
                {
                    kanji: "突",
                    onyomi: "トツ",
                    onyomiRomaji: "totsu, ka",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(ku)",
                    meaning: "stab, protruding, thrust"
                },
                {
                    kanji: "光",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "ひか",
                    kunyomiRomaji: "hika(ru), hikari",
                    meaning: "ray, light"
                },
                {
                    kanji: "路",
                    onyomi: "ロ",
                    onyomiRomaji: "ro, ru",
                    kunyomi: "みち",
                    kunyomiRomaji: "michi",
                    meaning: "path, route, road"
                },
                {
                    kanji: "科",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "department, course, section"
                },
                {
                    kanji: "積",
                    onyomi: "セキ",
                    onyomiRomaji: "seki",
                    kunyomi: "つ",
                    kunyomiRomaji: "tsu(mu)",
                    meaning: "volume, contents, pile up, stack"
                },
                {
                    kanji: "他",
                    onyomi: "タ",
                    onyomiRomaji: "ta",
                    kunyomi: "ほか",
                    kunyomiRomaji: "hoka",
                    meaning: "other, another"
                },
                {
                    kanji: "処",
                    onyomi: "ショ",
                    onyomiRomaji: "sho",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "dispose, manage, deal with"
                },
                {
                    kanji: "太",
                    onyomi: "タイ",
                    onyomiRomaji: "tai, ta",
                    kunyomi: "ふと",
                    kunyomiRomaji: "futo(i)",
                    meaning: "plump, thick, big around"
                },

                {
                    kanji: "客",
                    onyomi: "キャク",
                    onyomiRomaji: "kyaku, kaku",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "guest, visitor, customer"
                },
                {
                    kanji: "否",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "いな",
                    kunyomiRomaji: "ina, iya",
                    meaning: "negate, no, decline"
                },
                {
                    kanji: "師",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "expert, teacher, master"
                },
                {
                    kanji: "登",
                    onyomi: "トウ",
                    onyomiRomaji: "tou, to",
                    kunyomi: "のぼ",
                    kunyomiRomaji: "nobo(ru), a(garu)",
                    meaning: "ascend, climb up"
                },
                {
                    kanji: "易",
                    onyomi: "エキ",
                    onyomiRomaji: "eki, i",
                    kunyomi: "やさ",
                    kunyomiRomaji: "yasa(shii), yasu(i)",
                    meaning: "easy, ready to, simple"
                },
                {
                    kanji: "速",
                    onyomi: "ソク",
                    onyomiRomaji: "soku",
                    kunyomi: "はや",
                    kunyomiRomaji: "haya(i)",
                    meaning: "quick, fast"
                },
                {
                    kanji: "存",
                    onyomi: "ソン",
                    onyomiRomaji: "son, zon",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "exist, be aware of"
                },
                {
                    kanji: "飛",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "と",
                    kunyomiRomaji: "to(bu)",
                    meaning: "fly"
                },
                {
                    kanji: "殺",
                    onyomi: "サツ",
                    onyomiRomaji: "satsu, sai",
                    kunyomi: "ころ",
                    kunyomiRomaji: "koro(su)",
                    meaning: "kill, murder"
                },
                {
                    kanji: "号",
                    onyomi: "ゴウ",
                    onyomiRomaji: "gou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "number, item"
                },
                {
                    kanji: "単",
                    onyomi: "タン",
                    onyomiRomaji: "tan",
                    kunyomi: "ひとえ",
                    kunyomiRomaji: "hitoe",
                    meaning: "simple, single"
                },
                {
                    kanji: "座",
                    onyomi: "ザ",
                    onyomiRomaji: "za",
                    kunyomi: "すわ",
                    kunyomiRomaji: "suwa(ru)",
                    meaning: "squat, seat, sit"
                },
                {
                    kanji: "破",
                    onyomi: "ハ",
                    onyomiRomaji: "ha",
                    kunyomi: "やぶ",
                    kunyomiRomaji: "yabu(ru)",
                    meaning: "rip, tear, break"
                },
                {
                    kanji: "除",
                    onyomi: "ジョ",
                    onyomiRomaji: "jo, ji",
                    kunyomi: "のぞ",
                    kunyomiRomaji: "nozo(ku)",
                    meaning: "exclude, remove"
                },
                {
                    kanji: "完",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "perfect, completion"
                },
                {
                    kanji: "降",
                    onyomi: "コウ",
                    onyomiRomaji: "kou, go",
                    kunyomi: "お",
                    kunyomiRomaji: "o(riru), fu(ru)",
                    meaning: "descend, precipitate, fall, surrender"
                },
                {
                    kanji: "責",
                    onyomi: "セキ",
                    onyomiRomaji: "seki",
                    kunyomi: "せ",
                    kunyomiRomaji: "se(meru)",
                    meaning: "blame, condemn"
                },
                {
                    kanji: "捕",
                    onyomi: "ホ",
                    onyomiRomaji: "ho",
                    kunyomi: "と",
                    kunyomiRomaji: "to(raeru), tsuka(maeru)",
                    meaning: "catch, capture"
                },
                {
                    kanji: "危",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "あぶ",
                    kunyomiRomaji: "abu(nai), aya(ui)",
                    meaning: "dangerous, fear, uneasy"
                },
                {
                    kanji: "給",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "たま",
                    kunyomiRomaji: "tama(u), tamo(u)",
                    meaning: "salary, wage, gift"
                },
                {
                    kanji: "苦",
                    onyomi: "ク",
                    onyomiRomaji: "ku",
                    kunyomi: "くる",
                    kunyomiRomaji: "kuru(shii), niga(i)",
                    meaning: "suffering, bitter"
                },
                {
                    kanji: "迎",
                    onyomi: "ゲイ",
                    onyomiRomaji: "gei",
                    kunyomi: "むか",
                    kunyomiRomaji: "muka(eru)",
                    meaning: "welcome, meet, greet"
                },
                {
                    kanji: "園",
                    onyomi: "エン",
                    onyomiRomaji: "en",
                    kunyomi: "その",
                    kunyomiRomaji: "sono",
                    meaning: "park, garden, yard"
                },
                {
                    kanji: "具",
                    onyomi: "グ",
                    onyomiRomaji: "gu",
                    kunyomi: "そな",
                    kunyomiRomaji: "sona(eru), tsubasa(ni)",
                    meaning: "tool, utensil"
                },
                {
                    kanji: "辞",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "や",
                    kunyomiRomaji: "ya(meru)",
                    meaning: "resign, word, term"
                },
                {
                    kanji: "因",
                    onyomi: "イン",
                    onyomiRomaji: "in",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(ru), china(mu)",
                    meaning: "cause, factor, depend on"
                },
                {
                    kanji: "馬",
                    onyomi: "バ",
                    onyomiRomaji: "ba",
                    kunyomi: "うま",
                    kunyomiRomaji: "uma",
                    meaning: "horse"
                },
                {
                    kanji: "愛",
                    onyomi: "アイ",
                    onyomiRomaji: "ai",
                    kunyomi: "いと",
                    kunyomiRomaji: "ito(shii), mana",
                    meaning: "love, affection"
                },
                {
                    kanji: "富",
                    onyomi: "フ",
                    onyomiRomaji: "fu, fuu",
                    kunyomi: "と",
                    kunyomiRomaji: "to(mu), tomi",
                    meaning: "wealth, enrich, abundant"
                },
                {
                    kanji: "彼",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "かれ",
                    kunyomiRomaji: "kare, kano",
                    meaning: "he, him"
                },

                {
                    kanji: "未",
                    onyomi: "ミ",
                    onyomiRomaji: "mi, bi",
                    kunyomi: "いま",
                    kunyomiRomaji: "ima(da), ma(da)",
                    meaning: "un-, not yet"
                },
                {
                    kanji: "舞",
                    onyomi: "ブ",
                    onyomiRomaji: "bu",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma(u), mai",
                    meaning: "dance, circle"
                },
                {
                    kanji: "亡",
                    onyomi: "ボウ",
                    onyomiRomaji: "bou, mou",
                    kunyomi: "な",
                    kunyomiRomaji: "na(kunaru)",
                    meaning: "deceased, dying"
                },
                {
                    kanji: "冷",
                    onyomi: "レイ",
                    onyomiRomaji: "rei",
                    kunyomi: "つめ",
                    kunyomiRomaji: "tsume(tai), hi(eru), sa(meru)",
                    meaning: "cool, cold, chill"
                },
                {
                    kanji: "適",
                    onyomi: "テキ",
                    onyomiRomaji: "teki",
                    kunyomi: "かな",
                    kunyomiRomaji: "kana(u)",
                    meaning: "suitable, occasional, rare"
                },
                {
                    kanji: "婦",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "よめ",
                    kunyomiRomaji: "yome",
                    meaning: "lady, woman, wife"
                },
                {
                    kanji: "寄",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "よ",
                    kunyomiRomaji: "yo(ru)",
                    meaning: "draw near, gather"
                },
                {
                    kanji: "込",
                    onyomi: "",
                    onyomiRomaji: "",
                    kunyomi: "こ",
                    kunyomiRomaji: "ko(mu)",
                    meaning: "crowded, mixture"
                },
                {
                    kanji: "顔",
                    onyomi: "ガン",
                    onyomiRomaji: "gan",
                    kunyomi: "かお",
                    kunyomiRomaji: "kao",
                    meaning: "face, expression"
                },
                {
                    kanji: "類",
                    onyomi: "ルイ",
                    onyomiRomaji: "rui",
                    kunyomi: "たぐ",
                    kunyomiRomaji: "tagu(i)",
                    meaning: "sort, kind, variety, class, genus"
                },
                {
                    kanji: "余",
                    onyomi: "ヨ",
                    onyomiRomaji: "yo",
                    kunyomi: "あま",
                    kunyomiRomaji: "ama(ru)",
                    meaning: "too much, surplus"
                },
                {
                    kanji: "王",
                    onyomi: "オウ",
                    onyomiRomaji: "ou",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "king, rule"
                },
                {
                    kanji: "返",
                    onyomi: "ヘン",
                    onyomiRomaji: "hen",
                    kunyomi: "かえ",
                    kunyomiRomaji: "kae(su)",
                    meaning: "return, answer"
                },
                {
                    kanji: "妻",
                    onyomi: "サイ",
                    onyomiRomaji: "sai",
                    kunyomi: "つま",
                    kunyomiRomaji: "tsuma",
                    meaning: "wife, spouse"
                },
                {
                    kanji: "背",
                    onyomi: "ハイ",
                    onyomiRomaji: "hai",
                    kunyomi: "せ",
                    kunyomiRomaji: "se, sei",
                    meaning: "stature, height, back"
                },
                {
                    kanji: "熱",
                    onyomi: "ネツ",
                    onyomiRomaji: "netsu",
                    kunyomi: "あつ",
                    kunyomiRomaji: "atsu(i)",
                    meaning: "heat, fever, passion"
                },
                {
                    kanji: "宿",
                    onyomi: "シュク",
                    onyomiRomaji: "shuku",
                    kunyomi: "やど",
                    kunyomiRomaji: "yado",
                    meaning: "inn, lodging"
                },
                {
                    kanji: "薬",
                    onyomi: "ヤク",
                    onyomiRomaji: "yaku",
                    kunyomi: "くすり",
                    kunyomiRomaji: "kusuri",
                    meaning: "medicine, chemical"
                },
                {
                    kanji: "険",
                    onyomi: "ケン",
                    onyomiRomaji: "ken",
                    kunyomi: "けわ",
                    kunyomiRomaji: "kewa(shii)",
                    meaning: "precipitous, inaccessible place"
                },
                {
                    kanji: "頼",
                    onyomi: "ライ",
                    onyomiRomaji: "rai",
                    kunyomi: "たの",
                    kunyomiRomaji: "tano(mu), tayo(ru)",
                    meaning: "trust, request"
                },
                {
                    kanji: "覚",
                    onyomi: "カク",
                    onyomiRomaji: "kaku",
                    kunyomi: "おぼ",
                    kunyomiRomaji: "obo(eru), sa(masu)",
                    meaning: "memorize, learn, remember, awake"
                },
                {
                    kanji: "船",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "ふね",
                    kunyomiRomaji: "fune, funa",
                    meaning: "ship, boat"
                },
                {
                    kanji: "途",
                    onyomi: "ト",
                    onyomiRomaji: "to",
                    kunyomi: "みち",
                    kunyomiRomaji: "michi",
                    meaning: "route, way, road"
                },
                {
                    kanji: "許",
                    onyomi: "キョ",
                    onyomiRomaji: "kyo",
                    kunyomi: "ゆる",
                    kunyomiRomaji: "yuru(su)",
                    meaning: "permit, approve"
                },
                {
                    kanji: "抜",
                    onyomi: "バツ",
                    onyomiRomaji: "batsu",
                    kunyomi: "ぬ",
                    kunyomiRomaji: "nu(ku)",
                    meaning: "slip out, extract, pull out, remove"
                },
                {
                    kanji: "便",
                    onyomi: "ベン",
                    onyomiRomaji: "ben, bin",
                    kunyomi: "たよ",
                    kunyomiRomaji: "tayo(ri)",
                    meaning: "convenience, facility"
                },
                {
                    kanji: "留",
                    onyomi: "リュウ",
                    onyomiRomaji: "ryuu, ru",
                    kunyomi: "と",
                    kunyomiRomaji: "to(maru), todo(meru)",
                    meaning: "detain, fasten, halt, stop"
                },
                {
                    kanji: "罪",
                    onyomi: "ザイ",
                    onyomiRomaji: "zai",
                    kunyomi: "つみ",
                    kunyomiRomaji: "tsumi",
                    meaning: "guilt, sin, crime"
                },
                {
                    kanji: "努",
                    onyomi: "ド",
                    onyomiRomaji: "do",
                    kunyomi: "つと",
                    kunyomiRomaji: "tsuto(meru)",
                    meaning: "toil, diligent, as much as possible"
                },
                {
                    kanji: "精",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, shou",
                    kunyomi: "しら",
                    kunyomiRomaji: "shira(geru)",
                    meaning: "refined, ghost, fairy, energy"
                },

                {
                    kanji: "散",
                    onyomi: "サン",
                    onyomiRomaji: "san",
                    kunyomi: "ち",
                    kunyomiRomaji: "chi(ru), bara(keru)",
                    meaning: "scatter, disperse"
                },
                {
                    kanji: "静",
                    onyomi: "セイ",
                    onyomiRomaji: "sei, jou",
                    kunyomi: "しず",
                    kunyomiRomaji: "shizu(ka)",
                    meaning: "quiet"
                },
                {
                    kanji: "婚",
                    onyomi: "コン",
                    onyomiRomaji: "kon",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "marriage"
                },
                {
                    kanji: "喜",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "よろこ",
                    kunyomiRomaji: "yoroko(bu)",
                    meaning: "rejoice, take pleasure in"
                },
                {
                    kanji: "浮",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "う",
                    kunyomiRomaji: "u(kabu)",
                    meaning: "float, rise to surface"
                },
                {
                    kanji: "絶",
                    onyomi: "ゼツ",
                    onyomiRomaji: "zetsu",
                    kunyomi: "た",
                    kunyomiRomaji: "ta(eru)",
                    meaning: "discontinue, unparalleled"
                },
                {
                    kanji: "幸",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "さいわ",
                    kunyomiRomaji: "saiwa(i), sara, shiawa(se)",
                    meaning: "happiness, blessing, fortune"
                },
                {
                    kanji: "押",
                    onyomi: "オウ",
                    onyomiRomaji: "ou",
                    kunyomi: "お",
                    kunyomiRomaji: "o(su)",
                    meaning: "push"
                },
                {
                    kanji: "倒",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "たお",
                    kunyomiRomaji: "tao(reru)",
                    meaning: "overthrow, fall, collapse"
                },
                {
                    kanji: "等",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "ひと",
                    kunyomiRomaji: "hito(shii), nado",
                    meaning: "etc., and so forth"
                },
                {
                    kanji: "老",
                    onyomi: "ロウ",
                    onyomiRomaji: "rou",
                    kunyomi: "お",
                    kunyomiRomaji: "o(iru), fu(keru)",
                    meaning: "old"
                },
                {
                    kanji: "曲",
                    onyomi: "キョク",
                    onyomiRomaji: "kyoku",
                    kunyomi: "ま",
                    kunyomiRomaji: "ma(garu)",
                    meaning: "bend, music, melody"
                },
                {
                    kanji: "払",
                    onyomi: "",
                    onyomiRomaji: "",
                    kunyomi: "はら",
                    kunyomiRomaji: "hara(u)",
                    meaning: "pay"
                },
                {
                    kanji: "庭",
                    onyomi: "テイ",
                    onyomiRomaji: "tei",
                    kunyomi: "にわ",
                    kunyomiRomaji: "niwa",
                    meaning: "courtyard, garden, yard"
                },
                {
                    kanji: "徒",
                    onyomi: "ト",
                    onyomiRomaji: "to",
                    kunyomi: "いたずら",
                    kunyomiRomaji: "itazura, ada",
                    meaning: "on foot, junior, vanity, futility, uselessness"
                },
                {
                    kanji: "勤",
                    onyomi: "キン",
                    onyomiRomaji: "kin, gon",
                    kunyomi: "つと",
                    kunyomiRomaji: "tsuto(meru)",
                    meaning: "diligence, employed, serve"
                },
                {
                    kanji: "遅",
                    onyomi: "チ",
                    onyomiRomaji: "chi",
                    kunyomi: "おく",
                    kunyomiRomaji: "oku(reru), oso(i)",
                    meaning: "slow, late, back, later"
                },
                {
                    kanji: "居",
                    onyomi: "キョ",
                    onyomiRomaji: "kyo, ko",
                    kunyomi: "い",
                    kunyomiRomaji: "i(ru), o(ru)",
                    meaning: "reside, to be, exist"
                },
                {
                    kanji: "雑",
                    onyomi: "ザツ",
                    onyomiRomaji: "zatsu, zou",
                    kunyomi: "まじ",
                    kunyomiRomaji: "maji(ru)",
                    meaning: "miscellaneous"
                },
                {
                    kanji: "招",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "まね",
                    kunyomiRomaji: "mane(ku)",
                    meaning: "invite, summon, engage"
                },
                {
                    kanji: "困",
                    onyomi: "コン",
                    onyomiRomaji: "kon",
                    kunyomi: "こま",
                    kunyomiRomaji: "koma(ru)",
                    meaning: "quandary, become distressed"
                },
                {
                    kanji: "欠",
                    onyomi: "ケツ",
                    onyomiRomaji: "ketsu, ken",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(keru)",
                    meaning: "lack, gap"
                },
                {
                    kanji: "更",
                    onyomi: "コウ",
                    onyomiRomaji: "kou",
                    kunyomi: "さら",
                    kunyomiRomaji: "sara(ni), fu(keru)",
                    meaning: "renew, renovate, again"
                },
                {
                    kanji: "刻",
                    onyomi: "コク",
                    onyomiRomaji: "koku",
                    kunyomi: "きざ",
                    kunyomiRomaji: "kiza(mu)",
                    meaning: "engrave, cut fine, chop"
                },
                {
                    kanji: "賛",
                    onyomi: "サン",
                    onyomiRomaji: "san",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "approve, praise"
                },
                {
                    kanji: "抱",
                    onyomi: "ホウ",
                    onyomiRomaji: "hou",
                    kunyomi: "だ",
                    kunyomiRomaji: "da(ku), ida(ku), kaka(eru)",
                    meaning: "embrace, hug"
                },
                {
                    kanji: "犯",
                    onyomi: "ハン",
                    onyomiRomaji: "han",
                    kunyomi: "おか",
                    kunyomiRomaji: "oka(su)",
                    meaning: "crime, sin, offense"
                },
                {
                    kanji: "恐",
                    onyomi: "キョウ",
                    onyomiRomaji: "kyou",
                    kunyomi: "おそ",
                    kunyomiRomaji: "oso(reru), kowa(i)",
                    meaning: "fear, dread"
                },
                {
                    kanji: "息",
                    onyomi: "ムス",
                    onyomiRomaji: "musu, soku",
                    kunyomi: "いき",
                    kunyomiRomaji: "iki",
                    meaning: "breath, son, interest (on money)"
                },
                {
                    kanji: "遠",
                    onyomi: "エン",
                    onyomiRomaji: "en, on",
                    kunyomi: "とお",
                    kunyomiRomaji: "too(i)",
                    meaning: "distant, far"
                },

                {
                    kanji: "戻",
                    onyomi: "レイ",
                    onyomiRomaji: "rei",
                    kunyomi: "もど",
                    kunyomiRomaji: "modo(ru)",
                    meaning: "re-, return, revert"
                },
                {
                    kanji: "願",
                    onyomi: "ガン",
                    onyomiRomaji: "gan",
                    kunyomi: "ねが",
                    kunyomiRomaji: "nega(u)",
                    meaning: "petition, request, wish"
                },
                {
                    kanji: "絵",
                    onyomi: "カイ",
                    onyomiRomaji: "kai, e",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "picture, drawing"
                },
                {
                    kanji: "越",
                    onyomi: "エツ",
                    onyomiRomaji: "etsu",
                    kunyomi: "こ",
                    kunyomiRomaji: "ko(su)",
                    meaning: "surpass, cross over, move to, exceed"
                },
                {
                    kanji: "欲",
                    onyomi: "ヨク",
                    onyomiRomaji: "yoku",
                    kunyomi: "ほ",
                    kunyomiRomaji: "ho(shii)",
                    meaning: "longing, greed, passion"
                },
                {
                    kanji: "痛",
                    onyomi: "ツウ",
                    onyomiRomaji: "tsuu",
                    kunyomi: "いた",
                    kunyomiRomaji: "ita(i)",
                    meaning: "pain, hurt, damage, bruise"
                },
                {
                    kanji: "笑",
                    onyomi: "ショウ",
                    onyomiRomaji: "shou",
                    kunyomi: "わら",
                    kunyomiRomaji: "wara(u), e(mu)",
                    meaning: "laugh"
                },
                {
                    kanji: "互",
                    onyomi: "ゴ",
                    onyomiRomaji: "go",
                    kunyomi: "たが",
                    kunyomiRomaji: "taga(i), katami(ni)",
                    meaning: "mutually, reciprocally, together"
                },
                {
                    kanji: "束",
                    onyomi: "ソク",
                    onyomiRomaji: "soku",
                    kunyomi: "たば",
                    kunyomiRomaji: "taba, tsuka",
                    meaning: "bundle, manage"
                },
                {
                    kanji: "似",
                    onyomi: "ジ",
                    onyomiRomaji: "ji, ne",
                    kunyomi: "に",
                    kunyomiRomaji: "ni(ru)",
                    meaning: "becoming, resemble, imitate"
                },
                {
                    kanji: "列",
                    onyomi: "レツ",
                    onyomiRomaji: "retsu, re",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "file, row, column"
                },
                {
                    kanji: "探",
                    onyomi: "タン",
                    onyomiRomaji: "tan",
                    kunyomi: "さぐ",
                    kunyomiRomaji: "sagu(ru), saga(su)",
                    meaning: "search, look for"
                },
                {
                    kanji: "逃",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "に",
                    kunyomiRomaji: "ni(geru), noga(su)",
                    meaning: "escape, flee"
                },
                {
                    kanji: "遊",
                    onyomi: "ユウ",
                    onyomiRomaji: "yuu",
                    kunyomi: "あそ",
                    kunyomiRomaji: "aso(bu)",
                    meaning: "play"
                },
                {
                    kanji: "迷",
                    onyomi: "メイ",
                    onyomiRomaji: "mei",
                    kunyomi: "まよ",
                    kunyomiRomaji: "mayo(u)",
                    meaning: "astray, be perplexed, in doubt, lost"
                },
                {
                    kanji: "夢",
                    onyomi: "ム",
                    onyomiRomaji: "mu",
                    kunyomi: "ゆめ",
                    kunyomiRomaji: "yume",
                    meaning: "dream, vision"
                },
                {
                    kanji: "君",
                    onyomi: "クン",
                    onyomiRomaji: "kun",
                    kunyomi: "きみ",
                    kunyomiRomaji: "kimi",
                    meaning: "you, male name suffix"
                },
                {
                    kanji: "閉",
                    onyomi: "ヘイ",
                    onyomiRomaji: "hei",
                    kunyomi: "と",
                    kunyomiRomaji: "to(jiru), shi(meru)",
                    meaning: "closed, shut"
                },
                {
                    kanji: "緒",
                    onyomi: "ショ",
                    onyomiRomaji: "sho",
                    kunyomi: "お",
                    kunyomiRomaji: "o",
                    meaning: "beginning, end, cord, strap"
                },
                {
                    kanji: "折",
                    onyomi: "セツ",
                    onyomiRomaji: "setsu, shaku",
                    kunyomi: "お",
                    kunyomiRomaji: "o(ru), ori",
                    meaning: "fold, break, fracture"
                },
                {
                    kanji: "草",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "くさ",
                    kunyomiRomaji: "kusa",
                    meaning: "grass, weeds, herbs"
                },
                {
                    kanji: "暮",
                    onyomi: "ボ",
                    onyomiRomaji: "bo",
                    kunyomi: "く",
                    kunyomiRomaji: "ku(rasu)",
                    meaning: "evening, livelihood"
                },
                {
                    kanji: "酒",
                    onyomi: "シュ",
                    onyomiRomaji: "shu",
                    kunyomi: "さけ",
                    kunyomiRomaji: "sake, saka-",
                    meaning: "sake, alcohol"
                },
                {
                    kanji: "悲",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "かな",
                    kunyomiRomaji: "kana(shii)",
                    meaning: "grieve, sad"
                },
                {
                    kanji: "晴",
                    onyomi: "セイ",
                    onyomiRomaji: "sei",
                    kunyomi: "は",
                    kunyomiRomaji: "ha(reru)",
                    meaning: "clear up"
                },
                {
                    kanji: "掛",
                    onyomi: "ケイ",
                    onyomiRomaji: "kei",
                    kunyomi: "か",
                    kunyomiRomaji: "ka(keru)",
                    meaning: "hang, suspend"
                },
                {
                    kanji: "到",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "いた",
                    kunyomiRomaji: "ita(ru)",
                    meaning: "arrival, proceed, reach"
                },
                {
                    kanji: "寝",
                    onyomi: "シン",
                    onyomiRomaji: "shin",
                    kunyomi: "ね",
                    kunyomiRomaji: "ne(ru)",
                    meaning: "lie down, sleep, rest"
                },
                {
                    kanji: "暗",
                    onyomi: "アン",
                    onyomiRomaji: "an",
                    kunyomi: "くら",
                    kunyomiRomaji: "kura(i)",
                    meaning: "darkness, disappear, shade, informal"
                },
                {
                    kanji: "盗",
                    onyomi: "トウ",
                    onyomiRomaji: "tou",
                    kunyomi: "ぬす",
                    kunyomiRomaji: "nusu(mu)",
                    meaning: "steal, rob"
                },

                {
                    kanji: "吸",
                    onyomi: "キュウ",
                    onyomiRomaji: "kyuu",
                    kunyomi: "す",
                    kunyomiRomaji: "su(u)",
                    meaning: "suck, inhale"
                },
                {
                    kanji: "陽",
                    onyomi: "ヨウ",
                    onyomiRomaji: "you",
                    kunyomi: "ひ",
                    kunyomiRomaji: "hi",
                    meaning: "sunshine, positive"
                },
                {
                    kanji: "御",
                    onyomi: "ギョ",
                    onyomiRomaji: "gyo, go",
                    kunyomi: "おん",
                    kunyomiRomaji: "on, o",
                    meaning: "honorable"
                },
                {
                    kanji: "歯",
                    onyomi: "シ",
                    onyomiRomaji: "shi",
                    kunyomi: "は",
                    kunyomiRomaji: "ha",
                    meaning: "tooth, cog"
                },
                {
                    kanji: "忘",
                    onyomi: "ボウ",
                    onyomiRomaji: "bou",
                    kunyomi: "わす",
                    kunyomiRomaji: "wasu(reru)",
                    meaning: "forget"
                },
                {
                    kanji: "雪",
                    onyomi: "セツ",
                    onyomiRomaji: "setsu",
                    kunyomi: "ゆき",
                    kunyomiRomaji: "yuki",
                    meaning: "snow"
                },
                {
                    kanji: "吹",
                    onyomi: "スイ",
                    onyomiRomaji: "sui",
                    kunyomi: "ふ",
                    kunyomiRomaji: "fu(ku)",
                    meaning: "blow, breathe, puff"
                },
                {
                    kanji: "娘",
                    onyomi: "ジョウ",
                    onyomiRomaji: "jou",
                    kunyomi: "むすめ",
                    kunyomiRomaji: "musume, ko",
                    meaning: "daughter, girl"
                },
                {
                    kanji: "誤",
                    onyomi: "ゴ",
                    onyomiRomaji: "go",
                    kunyomi: "あやま",
                    kunyomiRomaji: "ayama(ru)",
                    meaning: "mistake"
                },
                {
                    kanji: "洗",
                    onyomi: "セン",
                    onyomiRomaji: "sen",
                    kunyomi: "あら",
                    kunyomiRomaji: "ara(u)",
                    meaning: "wash"
                },
                {
                    kanji: "慣",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "な",
                    kunyomiRomaji: "na(reru)",
                    meaning: "accustomed, get used to"
                },
                {
                    kanji: "礼",
                    onyomi: "レイ",
                    onyomiRomaji: "rei, rai",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "salute, bow, ceremony, thanks"
                },
                {
                    kanji: "窓",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "まど",
                    kunyomiRomaji: "mado",
                    meaning: "window, pane"
                },
                {
                    kanji: "昔",
                    onyomi: "セキ",
                    onyomiRomaji: "seki, shaku",
                    kunyomi: "むかし",
                    kunyomiRomaji: "mukashi",
                    meaning: "once upon a time, old times"
                },
                {
                    kanji: "貧",
                    onyomi: "ヒン",
                    onyomiRomaji: "hin, bin",
                    kunyomi: "まず",
                    kunyomiRomaji: "mazu(shii)",
                    meaning: "poverty, poor"
                },
                {
                    kanji: "怒",
                    onyomi: "ド",
                    onyomiRomaji: "do",
                    kunyomi: "いか",
                    kunyomiRomaji: "ika(ru), oko(ru)",
                    meaning: "angry, be offended"
                },
                {
                    kanji: "泳",
                    onyomi: "エイ",
                    onyomiRomaji: "ei",
                    kunyomi: "およ",
                    kunyomiRomaji: "oyo(gu)",
                    meaning: "swim"
                },
                {
                    kanji: "祖",
                    onyomi: "ソ",
                    onyomiRomaji: "so",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "ancestor, pioneer, founder"
                },
                {
                    kanji: "杯",
                    onyomi: "ハイ",
                    onyomiRomaji: "hai",
                    kunyomi: "さかずき",
                    kunyomiRomaji: "sakazuki",
                    meaning: "glass, cup"
                },
                {
                    kanji: "疲",
                    onyomi: "ヒ",
                    onyomiRomaji: "hi",
                    kunyomi: "つか",
                    kunyomiRomaji: "tsuka(reru)",
                    meaning: "exhausted, tire"
                },
                {
                    kanji: "皆",
                    onyomi: "カイ",
                    onyomiRomaji: "kai",
                    kunyomi: "みな",
                    kunyomiRomaji: "mina, minna",
                    meaning: "all, everyone, everybody"
                },
                {
                    kanji: "鳴",
                    onyomi: "メイ",
                    onyomiRomaji: "mei",
                    kunyomi: "な",
                    kunyomiRomaji: "na(ku), na(ru)",
                    meaning: "chirp, cry, bark"
                },
                {
                    kanji: "腹",
                    onyomi: "フク",
                    onyomiRomaji: "fuku",
                    kunyomi: "はら",
                    kunyomiRomaji: "hara",
                    meaning: "abdomen, belly, stomach"
                },
                {
                    kanji: "煙",
                    onyomi: "エン",
                    onyomiRomaji: "en",
                    kunyomi: "けむ",
                    kunyomiRomaji: "kemu(ru), kemuri",
                    meaning: "smoke"
                },
                {
                    kanji: "眠",
                    onyomi: "ミン",
                    onyomiRomaji: "min",
                    kunyomi: "ねむ",
                    kunyomiRomaji: "nemu(ru)",
                    meaning: "sleep"
                },
                {
                    kanji: "怖",
                    onyomi: "フ",
                    onyomiRomaji: "fu",
                    kunyomi: "こわ",
                    kunyomiRomaji: "kowa(i), o(jiru)",
                    meaning: "dreadful, fearful"
                },
                {
                    kanji: "耳",
                    onyomi: "ジ",
                    onyomiRomaji: "ji",
                    kunyomi: "みみ",
                    kunyomiRomaji: "mimi",
                    meaning: "ear"
                },
                {
                    kanji: "頂",
                    onyomi: "チョウ",
                    onyomiRomaji: "chou",
                    kunyomi: "いただ",
                    kunyomiRomaji: "itada(ku)",
                    meaning: "receive, top, summit, peak"
                },
                {
                    kanji: "箱",
                    onyomi: "ソウ",
                    onyomiRomaji: "sou",
                    kunyomi: "はこ",
                    kunyomiRomaji: "hako",
                    meaning: "box, chest"
                },
                {
                    kanji: "晩",
                    onyomi: "バン",
                    onyomiRomaji: "ban",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "nightfall, night"
                },

                {
                    kanji: "寒",
                    onyomi: "カン",
                    onyomiRomaji: "kan",
                    kunyomi: "さむ",
                    kunyomiRomaji: "samu(i)",
                    meaning: "cold"
                },
                {
                    kanji: "髪",
                    onyomi: "ハツ",
                    onyomiRomaji: "hatsu",
                    kunyomi: "かみ",
                    kunyomiRomaji: "kami",
                    meaning: "hair (on the head)"
                },
                {
                    kanji: "忙",
                    onyomi: "ボウ",
                    onyomiRomaji: "bou, mou",
                    kunyomi: "いそが",
                    kunyomiRomaji: "isoga(shii)",
                    meaning: "busy, occupied"
                },
                {
                    kanji: "才",
                    onyomi: "サイ",
                    onyomiRomaji: "sai",
                    kunyomi: "",
                    kunyomiRomaji: "",
                    meaning: "genius, years old"
                },
                {
                    kanji: "靴",
                    onyomi: "カ",
                    onyomiRomaji: "ka",
                    kunyomi: "くつ",
                    kunyomiRomaji: "kutsu",
                    meaning: "shoes"
                },
                {
                    kanji: "恥",
                    onyomi: "チ",
                    onyomiRomaji: "chi",
                    kunyomi: "はじ",
                    kunyomiRomaji: "haji, ha(zukashii)",
                    meaning: "shame, dishonor"
                },
                {
                    kanji: "偶",
                    onyomi: "グウ",
                    onyomiRomaji: "guu",
                    kunyomi: "たま",
                    kunyomiRomaji: "tama",
                    meaning: "accidentally, even number"
                },
                {
                    kanji: "偉",
                    onyomi: "イ",
                    onyomiRomaji: "i",
                    kunyomi: "えら",
                    kunyomiRomaji: "era(i)",
                    meaning: "admirable, greatness"
                },
                {
                    kanji: "猫",
                    onyomi: "ビョウ",
                    onyomiRomaji: "byou",
                    kunyomi: "ねこ",
                    kunyomiRomaji: "neko",
                    meaning: "cat"
                },
                {
                    kanji: "幾",
                    onyomi: "キ",
                    onyomiRomaji: "ki",
                    kunyomi: "いく",
                    kunyomiRomaji: "iku(tsu)",
                    meaning: "how many, how much, some"
                },
                {
                    kanji: "誰",
                    onyomi: "スイ",
                    onyomiRomaji: "sui",
                    kunyomi: "だれ",
                    kunyomiRomaji: "dare",
                    meaning: "who, someone, somebody"
                }
            ],
            N3VocabDictionary: [{
                word: "明かり",
                vocabJp: "あかり",
                vocab: "akari",
                type: "Noun",
                meaning: "light; illumination; glow; gleam"
            },
            {
                word: "明ける",
                vocabJp: "あける",
                vocab: "akeru",
                type: "Verb, Ichidan verb, Transitive verb",
                meaning: "to dawn,to become daylight"
            },
            {
                word: "明らか",
                vocabJp: "あきらか",
                vocab: "akiraka",
                type: "Adjective, な-adjective",
                meaning: "clear; obvious"
            },
            {
                word: "悪魔",
                vocabJp: "あくま",
                vocab: "akuma",
                type: "Noun",
                meaning: "devil; demon; fiend; Satan"
            },
            {
                word: "暗記",
                vocabJp: "あんき",
                vocab: "anki",
                type: "Noun, Verb, Suru verb",
                meaning: "memorization; learning by heart"
            },
            {
                word: "新た",
                vocabJp: "あらた",
                vocab: "arata",
                type: "Noun, Adjective, な-adjective",
                meaning: "new; fresh; novel"
            },
            {
                word: "有らゆる",
                vocabJp: "あらゆる",
                vocab: "arayuru",
                type: "Pre-noun adjectival",
                meaning: "all; every​"
            },
            {
                word: "集まり",
                vocabJp: "あつまり",
                vocab: "atsumari",
                type: "Noun",
                meaning: "gathering; meeting; assembly; collection; attendance"
            },
            {
                word: "部分",
                vocabJp: "ぶぶん",
                vocab: "bubun",
                type: "Noun",
                meaning: "portion; section; part"
            },
            {
                word: "分",
                vocabJp: "ぶん",
                vocab: "bun",
                type: "Noun, Suffix",
                meaning: "part; segment; share; ration"
            },
            {
                word: "文明",
                vocabJp: "ぶんめい",
                vocab: "bunmei",
                type: "Noun",
                meaning: "civilization; culture"
            },
            {
                word: "分析",
                vocabJp: "ぶんせき",
                vocab: "bunseki",
                type: "Noun, Verb, Suru verb",
                meaning: "analysis"
            },
            {
                word: "分野",
                vocabJp: "ぶんや",
                vocab: "bunya",
                type: "Noun",
                meaning: "field; sphere; realm; division; branch"
            },
            {
                word: "父親",
                vocabJp: "ちちおや",
                vocab: "chichioya",
                type: "Noun",
                meaning: "father"
            },
            {
                word: "地平線",
                vocabJp: "ちへいせん",
                vocab: "chiheisen",
                type: "Noun",
                meaning: "horizon (related to land)​"
            },
            {
                word: "地位",
                vocabJp: "ちい",
                vocab: "chii",
                type: "Noun",
                meaning: "(social) position; status"
            },
            {
                word: "長期",
                vocabJp: "ちょうき",
                vocab: "chouki",
                type: "Noun",
                meaning: "long-term"
            },
            {
                word: "中",
                vocabJp: "ちゅう",
                vocab: "chuu",
                type: "Noun, Prefix, Suffix",
                meaning: "during; while; medium; middle"
            },
            {
                word: "中学",
                vocabJp: "ちゅうがく",
                vocab: "chuugaku",
                type: "Noun",
                meaning: "junior high school; middle school"
            },
            {
                word: "昼食",
                vocabJp: "ちゅうしょく",
                vocab: "chuushoku",
                type: "Noun",
                meaning: "lunch; midday meal"
            },
            {
                word: "大部分",
                vocabJp: "だいぶぶん",
                vocab: "daibubun",
                type: "Noun",
                meaning: "most part; greater part; majority"
            },
            {
                word: "駄目",
                vocabJp: "だめ",
                vocab: "dame",
                type: "Noun, Adjective, な-adjective",
                meaning: "no good; cannot"
            },
            {
                word: "男子",
                vocabJp: "だんし",
                vocab: "danshi",
                type: "Noun",
                meaning: "youth; young man"
            },
            {
                word: "出会い",
                vocabJp: "であい",
                vocab: "deai",
                type: "Noun",
                meaning: "meeting; rendezvous; encounter"
            },
            {
                word: "出会う",
                vocabJp: "であう",
                vocab: "deau",
                type: "Verb",
                meaning: "to meet (by chance); to come across; to run across; to encounter"
            },
            {
                word: "読書",
                vocabJp: "どくしょ",
                vocab: "dokusho",
                type: "Noun, Verb, Suru verb",
                meaning: "reading"
            },
            {
                word: "努力",
                vocabJp: "どりょく",
                vocab: "doryoku",
                type: "Noun, Verb, Suru verb",
                meaning: "effort; exertion; endeavor; hard work; striving"
            },
            {
                word: "同一",
                vocabJp: "どういつ",
                vocab: "douitsu",
                type: "Adjective, な-adjective",
                meaning: "identical; same; one and the same; equal"
            },
            {
                word: "円",
                vocabJp: "えん",
                vocab: "en",
                type: "Noun",
                meaning: "yen; Japanese monetary unit; circle"
            },

            {
                word: "不利",
                vocabJp: "ふり",
                vocab: "furi",
                type: "Noun, Adjective, な-adjective",
                meaning: "disadvantage; handicap; unfavorable position"
            },
            {
                word: "不足",
                vocabJp: "ふそく",
                vocab: "fusoku",
                type: "Noun, Adjective, な-adjective, Verb, Suru verb",
                meaning: "insufficiency; shortage; deficiency; lack; dearth"
            },
            {
                word: "再び",
                vocabJp: "ふたたび",
                vocab: "futatabi",
                type: "Adverb",
                meaning: "again; once more; a second time"
            },
            {
                word: "外交",
                vocabJp: "がいこう",
                vocab: "gaikou",
                type: "Noun",
                meaning: "diplomacy"
            },
            {
                word: "外出",
                vocabJp: "がいしゅつ",
                vocab: "gaishutsu",
                type: "Noun, Verb, Suru verb",
                meaning: "going out; outing; leaving (one's home, office, etc.)"
            },
            {
                word: "学期",
                vocabJp: "がっき",
                vocab: "gakki",
                type: "Noun",
                meaning: "school term; semester"
            },
            {
                word: "学",
                vocabJp: "がく",
                vocab: "gaku",
                type: "Noun, Suffix",
                meaning: "learning; education; study of"
            },
            {
                word: "学問",
                vocabJp: "がくもん",
                vocab: "gakumon",
                type: "Noun, Verb, Suru verb",
                meaning: "scholarship; study; learning"
            },
            {
                word: "学者",
                vocabJp: "がくしゃ",
                vocab: "gakusha",
                type: "Noun",
                meaning: "scholar"
            },
            {
                word: "学習",
                vocabJp: "がくしゅう",
                vocab: "gakushuu",
                type: "Noun, Verb, Suru verb",
                meaning: "study; learning; tutorial"
            },
            {
                word: "議長",
                vocabJp: "ぎちょう",
                vocab: "gichou",
                type: "Noun",
                meaning: "chairman; president; moderator"
            },
            {
                word: "議会",
                vocabJp: "ぎかい",
                vocab: "gikai",
                type: "Noun",
                meaning: "congress; parliament; diet; legislative assembly"
            },
            {
                word: "語学",
                vocabJp: "ごがく",
                vocab: "gogaku",
                type: "Noun",
                meaning: "study of foreign languages; linguistics"
            },
            {
                word: "激しい",
                vocabJp: "はげしい",
                vocab: "hageshii",
                type: "Adjective, い-adjective",
                meaning: "violent; extreme; intense"
            },
            {
                word: "母親",
                vocabJp: "ははおや",
                vocab: "hahaoya",
                type: "Noun",
                meaning: "mother"
            },
            {
                word: "博物館",
                vocabJp: "はくぶつかん",
                vocab: "hakubutsukan",
                type: "Noun",
                meaning: "museum"
            },
            {
                word: "販売",
                vocabJp: "はんばい",
                vocab: "hanbai",
                type: "Noun, Verb, Suru verb",
                meaning: "sales; selling; marketing"
            },
            {
                word: "発明",
                vocabJp: "はつめい",
                vocab: "hatsumei",
                type: "Noun, Adjective, な-adjective, Verb, Suru verb",
                meaning: "invention"
            },
            {
                word: "外す",
                vocabJp: "はずす",
                vocab: "hazusu",
                type: "Verb, Godan verb, Transitive verb",
                meaning: "to remove; to undo; to drop; to miss"
            },
            {
                word: "品",
                vocabJp: "ひん",
                vocab: "hin",
                type: "Noun",
                meaning: "elegance, article"
            },
            {
                word: "一言",
                vocabJp: "ひとこと",
                vocab: "hitokoto",
                type: "Noun, Verb, Suru verb",
                meaning: "single word; a few words; brief comment"
            },
            {
                word: "一人一人",
                vocabJp: "ひとりひとり",
                vocab: "hitorihitori",
                type: "Noun, Suffix",
                meaning: "one by one; each; one at a time"
            },
            {
                word: "本物",
                vocabJp: "ほんもの",
                vocab: "honmono",
                type: "Noun",
                meaning: "genuine article; real thing; real deal​"
            },
            {
                word: "本人",
                vocabJp: "ほんにん",
                vocab: "honnin",
                type: "Noun",
                meaning: "the person in question; the person themselves; said person"
            },
            {
                word: "一致",
                vocabJp: "いっち",
                vocab: "icchi",
                type: "Noun, Verb, Suru verb",
                meaning: "agreement; union; match​; coincidence"
            },
            {
                word: "一時",
                vocabJp: "いちじ",
                vocab: "ichiji",
                type: "Noun",
                meaning: "one o'clock"
            },
            {
                word: "意外",
                vocabJp: "いがい",
                vocab: "igai",
                type: "Adjective, な-adjective, Adverb",
                meaning: "unexpected; surprising"
            },
            {
                word: "一家",
                vocabJp: "いっか",
                vocab: "ikka",
                type: "Noun",
                meaning: "a family; a household; a home; one's family; whole family"
            },
            {
                word: "今に",
                vocabJp: "いまに",
                vocab: "imani",
                type: "Adverb",
                meaning: "before long; even now"
            },
            {
                word: "今にも",
                vocabJp: "いまにも",
                vocab: "imanimo",
                type: "Adverb",
                meaning: "at any moment; at any minute; on the verge of"
            },

            {
                word: "一般",
                vocabJp: "いっぱん",
                vocab: "ippan",
                type: "Noun, Adjective, な-adjective",
                meaning: "general; universal; ordinary; average; common"
            },
            {
                word: "一方",
                vocabJp: "いっぽう",
                vocab: "ippou",
                type: "Noun",
                meaning: "one (esp. of two); one way; the other direction; although"
            },
            {
                word: "一生",
                vocabJp: "いっしょう",
                vocab: "isshou",
                type: "Noun",
                meaning: "whole life; a lifetime; a generation"
            },
            {
                word: "一種",
                vocabJp: "いっしゅ",
                vocab: "isshu",
                type: "Noun, Adverb",
                meaning: "species; kind; variety"
            },
            {
                word: "一瞬",
                vocabJp: "いっしゅん",
                vocab: "isshun",
                type: "Noun",
                meaning: "instant; moment; for an instant"
            },
            {
                word: "一層",
                vocabJp: "いっそう",
                vocab: "issou",
                type: "Noun, Adverb",
                meaning: "much more; still more; all the more; single layer; sooner; preferably​"
            },
            {
                word: "一体",
                vocabJp: "いったい",
                vocab: "ittai",
                type: "Noun, Adverb",
                meaning: "(what) the heck; (why) in the world"
            },
            {
                word: "所謂",
                vocabJp: "いわゆる",
                vocab: "iwayuru",
                type: "Pre-noun adjectival",
                meaning: "what is called; as it is called; the so-called; so to speak​"
            },
            {
                word: "邪魔",
                vocabJp: "じゃま",
                vocab: "jama",
                type: "Noun, Adjective, な-adjective, Suru verb",
                meaning: "hindrance"
            },
            {
                word: "化学",
                vocabJp: "かがく",
                vocab: "kagaku",
                type: "Noun",
                meaning: "chemistry"
            },
            {
                word: "会",
                vocabJp: "かい",
                vocab: "kai",
                type: "Noun, Suffix",
                meaning: "meeting; assembly; party; association; club"
            },
            {
                word: "会員",
                vocabJp: "かいいん",
                vocab: "kai'in",
                type: "Noun",
                meaning: "member"
            },
            {
                word: "海外",
                vocabJp: "かいがい",
                vocab: "kaigai",
                type: "Noun, Adjective",
                meaning: "foreign; abroad; overseas"
            },
            {
                word: "会合",
                vocabJp: "かいごう",
                vocab: "kaigou",
                type: "Noun, Verb, Suru verb",
                meaning: "meeting; assembly; gathering; association"
            },
            {
                word: "会計",
                vocabJp: "かいけい",
                vocab: "kaikei",
                type: "Noun",
                meaning: "finance; account; treasurer; bill"
            },
            {
                word: "開始",
                vocabJp: "かいし",
                vocab: "kaishi",
                type: "Noun, Verb, Suru verb",
                meaning: "start; commencement; beginning; initiation​"
            },
            {
                word: "科目",
                vocabJp: "かもく",
                vocab: "kamoku",
                type: "Noun",
                meaning: "(school) subject; curriculum; course"
            },
            {
                word: "権利",
                vocabJp: "けんり",
                vocab: "kenri",
                type: "Noun",
                meaning: "right; privilege"
            },
            {
                word: "基本",
                vocabJp: "きほん",
                vocab: "kihon",
                type: "Noun",
                meaning: "basics; fundamentals; basis; foundation"
            },
            {
                word: "記事",
                vocabJp: "きじ",
                vocab: "kiji",
                type: "Noun",
                meaning: "article; news story; report; account"
            },
            {
                word: "気味",
                vocabJp: "きみ",
                vocab: "kimi",
                type: "Noun",
                meaning: "sensation; feeling​; tendency"
            },
            {
                word: "記念",
                vocabJp: "きねん",
                vocab: "kinen",
                type: "Noun, Verb, Suru verb",
                meaning: "commemoration; celebration; honoring the memory of something"
            },
            {
                word: "気に入る",
                vocabJp: "きにいる",
                vocab: "kiniiru",
                type: "Verb, Godan verb, Expression",
                meaning: "to like; to take a liking to"
            },
            {
                word: "記入",
                vocabJp: "きにゅう",
                vocab: "kinyuu",
                type: "Noun, Verb, Suru verb",
                meaning: "entry; filling in; filling out"
            },
            {
                word: "記憶",
                vocabJp: "きおく",
                vocab: "kioku",
                type: "Noun, Verb, Suru verb",
                meaning: "memory; recollection; remembrance"
            },
            {
                word: "記者",
                vocabJp: "きしゃ",
                vocab: "kisha",
                type: "Noun",
                meaning: "reporter; journalist"
            },
            {
                word: "期待",
                vocabJp: "きたい",
                vocab: "kitai",
                type: "Noun, Verb, Suru verb",
                meaning: "expectation; anticipation; hope"
            },
            {
                word: "国家",
                vocabJp: "こっか",
                vocab: "kokka",
                type: "Noun",
                meaning: "state; country; nation"
            },
            {
                word: "国会",
                vocabJp: "こっかい",
                vocab: "kokkai",
                type: "Noun",
                meaning: "National Diet; legislative assembly of Japan; parliament; congress"
            },
            {
                word: "国境",
                vocabJp: "こっきょう",
                vocab: "kokkyou",
                type: "Noun",
                meaning: "national border"
            },

            {
                word: "国語",
                vocabJp: "こくご",
                vocab: "kokugo",
                type: "Noun",
                meaning: "national language"
            },
            {
                word: "国民",
                vocabJp: "こくみん",
                vocab: "kokumin",
                type: "Noun",
                meaning: "people (of a country); nation; citizen; national"
            },
            {
                word: "今後",
                vocabJp: "こんご",
                vocab: "kongo",
                type: "Noun, Adverbial Noun",
                meaning: "from now on; hereafter"
            },
            {
                word: "今回",
                vocabJp: "こんかい",
                vocab: "konkai",
                type: "Noun, Adverbial Noun",
                meaning: "now; this time; lately"
            },
            {
                word: "今日",
                vocabJp: "こんにち",
                vocab: "konnichi",
                type: "Expression",
                meaning: "today; this day"
            },
            {
                word: "転ぶ",
                vocabJp: "ころぶ",
                vocab: "korobu",
                type: "Verb, Godan verb, Intransitive verb",
                meaning: "to fall down; to fall over"
            },
            {
                word: "高速",
                vocabJp: "こうそく",
                vocab: "kousoku",
                type: "Noun, Adjective, な-adjective",
                meaning: "high-speed; rapid; express"
            },
            {
                word: "訓練",
                vocabJp: "くんれん",
                vocab: "kunren",
                type: "Noun, Verb, Suru verb",
                meaning: "training; drill; practice; discipline"
            },
            {
                word: "教科書",
                vocabJp: "きょうかしょ",
                vocab: "kyoukasho",
                type: "Noun",
                meaning: "textbook; coursebook; schoolbook"
            },
            {
                word: "協力",
                vocabJp: "きょうりょく",
                vocab: "kyouryoku",
                type: "Noun, Verb, Suru verb",
                meaning: "cooperation; collaboration"
            },
            {
                word: "強力",
                vocabJp: "きょうりょく",
                vocab: "kyouryoku",
                type: "Noun, Adjective, な-adjective",
                meaning: "powerful; strong"
            },
            {
                word: "急激",
                vocabJp: "きゅうげき",
                vocab: "kyuugeki",
                type: "Adjective, な-adjective",
                meaning: "sudden; abrupt; rapid; sharp; drastic; radical"
            },
            {
                word: "急に",
                vocabJp: "きゅうに",
                vocab: "kyuuni",
                type: "Adverb",
                meaning: "swiftly; rapidly; quickly; immediately; hastily"
            },
            {
                word: "吸収",
                vocabJp: "きゅうしゅう",
                vocab: "kyuushuu",
                type: "Noun, Verb, Suru verb",
                meaning: "absorption; suction; attraction"
            },
            {
                word: "急速",
                vocabJp: "きゅうそく",
                vocab: "kyuusoku",
                type: "Noun, Adjective, な-adjective",
                meaning: "rapid (e.g. progress)"
            },
            {
                word: "真面目",
                vocabJp: "まじめ",
                vocab: "majime",
                type: "Noun, Adjective, な-adjective",
                meaning: "serious; earnest"
            },
            {
                word: "真っ赤",
                vocabJp: "まっか",
                vocab: "makka",
                type: "Noun, Adjective, な-adjective",
                meaning: "bright red; deep red; flushed (of face)"
            },
            {
                word: "学ぶ",
                vocabJp: "まなぶ",
                vocab: "manabu",
                type: "Verb, Godan verb, Transitive verb",
                meaning: "to study (in depth); to learn; to take lessons in"
            },
            {
                word: "万一",
                vocabJp: "まんいち",
                vocab: "manichi",
                type: "Noun, Adverb",
                meaning: "emergency; unlikely event​; by some chance; by some possibility"
            },
            {
                word: "満足",
                vocabJp: "まんぞく",
                vocab: "manzoku",
                type: "Noun, Adjective, な-adjective, Verb, Suru verb",
                meaning: "satisfaction; contentment;​ sufficient; enough"
            },
            {
                word: "明確",
                vocabJp: "めいかく",
                vocab: "meikaku",
                type: "Adjective, な-adjective",
                meaning: "clear; precise; definite; distinct"
            },
            {
                word: "飯",
                vocabJp: "めし",
                vocab: "meshi",
                type: "Noun",
                meaning: "cooked rice; meal"
            },
            {
                word: "味方",
                vocabJp: "みかた",
                vocab: "mikata",
                type: "Noun, Verb, Suru verb",
                meaning: "friend; ally; supporter; taking sides with; supporting"
            },
            {
                word: "魅力",
                vocabJp: "みりょく",
                vocab: "miryoku",
                type: "Noun",
                meaning: "charm; fascination; glamour; attraction; appeal"
            },
            {
                word: "木曜",
                vocabJp: "もくよう",
                vocab: "mokuyou",
                type: "Noun, Adverbial Noun",
                meaning: "Thursday"
            },
            {
                word: "半ば",
                vocabJp: "なかば",
                vocab: "nakaba",
                type: "Noun, Adverbial Noun, Suffix, Adverbial noun",
                meaning: "middle; half; semi; halfway; partly"
            },
            {
                word: "熱心",
                vocabJp: "ねっしん",
                vocab: "nesshin",
                type: "Noun, Adjective, な-adjective",
                meaning: "enthusiastic; eager"
            },
            {
                word: "日本",
                vocabJp: "にほん",
                vocab: "nihon",
                type: "Noun",
                meaning: "Japan"
            },
            {
                word: "能力",
                vocabJp: "のうりょく",
                vocab: "nouryoku",
                type: "Noun",
                meaning: "ability; faculty"
            },
            {
                word: "入場",
                vocabJp: "にゅうじょう",
                vocab: "nyuujou",
                type: "Noun, Verb, Suru verb",
                meaning: "entrance; admission; entering"
            },

            {
                word: "お昼",
                vocabJp: "おひる",
                vocab: "ohiru",
                type: "Noun",
                meaning: "lunch; midday; daytime"
            },
            {
                word: "収める",
                vocabJp: "おさめる",
                vocab: "osameru",
                type: "Verb, Ichidan verb, Transitive verb",
                meaning: "to supply; to dedicate; to make an offering; to pay"
            },
            {
                word: "連続",
                vocabJp: "れんぞく",
                vocab: "renzoku",
                type: "Noun, Verb, Suru verb",
                meaning: "continuation; succession; series"
            },
            {
                word: "利益",
                vocabJp: "りえき",
                vocab: "rieki",
                type: "Noun, Verb, Suru verb",
                meaning: "profit; gains; benefit"
            },
            {
                word: "利口",
                vocabJp: "りこう",
                vocab: "rikou",
                type: "Noun, Adjective, な-adjective",
                meaning: "clever; intelligent; wise; bright; sharp"
            },
            {
                word: "留学",
                vocabJp: "りゅうがく",
                vocab: "ryuugaku",
                type: "Noun, Verb, Suru verb",
                meaning: "studying abroad"
            },
            {
                word: "作品",
                vocabJp: "さくひん",
                vocab: "sakuhin",
                type: "Noun",
                meaning: "work of art; performance"
            },
            {
                word: "左右",
                vocabJp: "さゆう",
                vocab: "sayuu",
                type: "Noun, Verb, Suru verb",
                meaning: "left and right"
            },
            {
                word: "成長",
                vocabJp: "せいちょう",
                vocab: "seichou",
                type: "Noun, Verb, Suru verb",
                meaning: "growth; development; growing up; becoming an adult"
            },
            {
                word: "製品",
                vocabJp: "せいひん",
                vocab: "seihin",
                type: "Noun",
                meaning: "manufactured goods; finished goods; product"
            },
            {
                word: "青年",
                vocabJp: "せいねん",
                vocab: "seinen",
                type: "Noun",
                meaning: "youth; young man"
            },
            {
                word: "刺激",
                vocabJp: "しげき",
                vocab: "shigeki",
                type: "Noun, Verb, Suru verb",
                meaning: "stimulus; impetus; incentive; encouragement; motivation; provocation; excitement; thrill"
            },
            {
                word: "資本",
                vocabJp: "しほん",
                vocab: "shihon",
                type: "Noun",
                meaning: "funds; capital"
            },
            {
                word: "品",
                vocabJp: "しな",
                vocab: "shina",
                type: "Noun",
                meaning: "article; item; thing; goods; stock; quality"
            },
            {
                word: "身長",
                vocabJp: "しんちょう",
                vocab: "shinchou",
                type: "Noun",
                meaning: "body height; stature"
            },
            {
                word: "進学",
                vocabJp: "しんがく",
                vocab: "shingaku",
                type: "Noun, Verb, Suru verb",
                meaning: "entering a higher-level school (often university)"
            },
            {
                word: "新鮮",
                vocabJp: "しんせん",
                vocab: "shinsen",
                type: "Adjective, な-adjective",
                meaning: "fresh"
            },
            {
                word: "支店",
                vocabJp: "してん",
                vocab: "shiten",
                type: "Noun",
                meaning: "branch office; branch store​"
            },
            {
                word: "使用",
                vocabJp: "しよう",
                vocab: "shiyou",
                type: "Noun, Verb, Suru verb",
                meaning: "use; application; employment; utilization."
            },
            {
                word: "食品",
                vocabJp: "しょくひん",
                vocab: "shokuhin",
                type: "Noun",
                meaning: "food; food products"
            },
            {
                word: "書物",
                vocabJp: "しょもつ",
                vocab: "shomotsu",
                type: "Noun",
                meaning: "book; volume"
            },
            {
                word: "書類",
                vocabJp: "しょるい",
                vocab: "shorui",
                type: "Noun",
                meaning: "document; official papers"
            },
            {
                word: "書斎",
                vocabJp: "しょさい",
                vocab: "shosai",
                type: "Noun",
                meaning: "study; library; den; home office; reading room"
            },
            {
                word: "商売",
                vocabJp: "しょうばい",
                vocab: "shoubai",
                type: "Noun",
                meaning: "trade; business; commerce; transaction; occupation"
            },
            {
                word: "奨学金",
                vocabJp: "しょうがくきん",
                vocab: "shougakukin",
                type: "Noun",
                meaning: "scholarship; stipend; student loan"
            },
            {
                word: "正午",
                vocabJp: "しょうご",
                vocab: "shougo",
                type: "Noun, Adverbial Noun",
                meaning: "midday"
            },
            {
                word: "商品",
                vocabJp: "しょうひん",
                vocab: "shouhin",
                type: "Noun",
                meaning: "commodity; article of commerce; goods; stock; merchandise"
            },
            {
                word: "少女",
                vocabJp: "しょうじょ",
                vocab: "shoujo",
                type: "Noun",
                meaning: "little girl; maiden; young lady"
            },
            {
                word: "証明",
                vocabJp: "しょうめい",
                vocab: "shoumei",
                type: "Noun, Verb, Suru verb",
                meaning: "proof; verification; certification"
            },
            {
                word: "少年",
                vocabJp: "しょうねん",
                vocab: "shounen",
                type: "Noun",
                meaning: "boy; juvenile; young boy; youth; lad"
            },

            {
                word: "少々",
                vocabJp: "しょうしょう",
                vocab: "shoushou",
                type: "Noun, Adverbial Noun",
                meaning: "just a minute; small quantity"
            },
            {
                word: "招待",
                vocabJp: "しょうたい",
                vocab: "shoutai",
                type: "Noun, Verb, Suru verb",
                meaning: "invitation"
            },
            {
                word: "週",
                vocabJp: "しゅう",
                vocab: "shuu",
                type: "Noun, Suffix",
                meaning: "week"
            },
            {
                word: "集中",
                vocabJp: "しゅうちゅう",
                vocab: "shuuchuu",
                type: "Noun, Verb, Suru verb",
                meaning: "concentration; focusing; centralization; integration"
            },
            {
                word: "集団",
                vocabJp: "しゅうだん",
                vocab: "shuudan",
                type: "Noun",
                meaning: "group; mass"
            },
            {
                word: "収穫",
                vocabJp: "しゅうかく",
                vocab: "shuukaku",
                type: "Noun, Verb, Suru verb",
                meaning: "harvest; crop; fruits (of one's labors)"
            },
            {
                word: "週間",
                vocabJp: "しゅうかん",
                vocab: "shuukan",
                type: "Noun",
                meaning: "week"
            },
            {
                word: "週刊",
                vocabJp: "しゅうかん",
                vocab: "shuukan",
                type: "Noun",
                meaning: "weekly publication"
            },
            {
                word: "収入",
                vocabJp: "しゅうにゅう",
                vocab: "shuunyuu",
                type: "Noun",
                meaning: "income; receipts; revenue; salary"
            },
            {
                word: "速度",
                vocabJp: "そくど",
                vocab: "sokudo",
                type: "Noun",
                meaning: "speed; velocity; pace; rate"
            },
            {
                word: "少しも",
                vocabJp: "すこしも",
                vocab: "sukoshimo",
                type: "Adverb",
                meaning: "anything of; not one bit (with negative sentence)"
            },
            {
                word: "大半",
                vocabJp: "たいはん",
                vocab: "taihan",
                type: "Noun, Adverbial Noun",
                meaning: "majority; more than half; most; largely; mainly"
            },
            {
                word: "大会",
                vocabJp: "たいかい",
                vocab: "taikai",
                type: "Noun",
                meaning: "convention; rally; conference; tournament;"
            },
            {
                word: "大した",
                vocabJp: "たいした",
                vocab: "taishita",
                type: "Pre-noun adjectival",
                meaning: "considerable; great; important; significant; a big deal"
            },
            {
                word: "単なる",
                vocabJp: "たんなる",
                vocab: "tannaru",
                type: "Pre-noun adjectival",
                meaning: "mere; simple; sheer"
            },
            {
                word: "多少",
                vocabJp: "たしょう",
                vocab: "tashou",
                type: "Noun, Adverb",
                meaning: "more or less; somewhat; a little; a few; some"
            },
            {
                word: "手品",
                vocabJp: "てじな",
                vocab: "tejina",
                type: "Noun",
                meaning: "magic trick; illusion"
            },
            {
                word: "哲学",
                vocabJp: "てつがく",
                vocab: "tetsugaku",
                type: "Noun",
                meaning: "philosophy"
            },
            {
                word: "徹夜",
                vocabJp: "てつや",
                vocab: "tetsuya",
                type: "Noun, Verb, Suru verb",
                meaning: "staying up all night"
            },
            {
                word: "土地",
                vocabJp: "とち",
                vocab: "tochi",
                type: "Noun",
                meaning: "plot of land; lot; soil"
            },
            {
                word: "都会",
                vocabJp: "とかい",
                vocab: "tokai",
                type: "Noun",
                meaning: "(big) city"
            },
            {
                word: "取れる",
                vocabJp: "とれる",
                vocab: "toreru",
                type: "Verb, Ichidan verb, Intransitive verb, Transitive verb",
                meaning: "to come off; to be removed; to be obtainable"
            },
            {
                word: "取り上げる",
                vocabJp: "とりあげる",
                vocab: "toriageru",
                type: "Verb, Ichidan verb, Transitive verb",
                meaning: "to pick up"
            },
            {
                word: "図書",
                vocabJp: "としょ",
                vocab: "tosho",
                type: "Noun",
                meaning: "books"
            },
            {
                word: "通学",
                vocabJp: "つうがく",
                vocab: "tsuugaku",
                type: "Noun, Verb, Suru verb",
                meaning: "commuting to school; school commute"
            },
            {
                word: "受け取る",
                vocabJp: "うけとる",
                vocab: "uketoru",
                type: "Verb, Godan verb, Transitive verb",
                meaning: "to receive; to understand"
            },
            {
                word: "上手い",
                vocabJp: "うまい",
                vocab: "umai",
                type: "Adjective, い-adjective",
                meaning: "skillful; delicious"
            },
            {
                word: "運転",
                vocabJp: "うんてん",
                vocab: "unten",
                type: "Noun, Verb, Suru verb",
                meaning: "operation; driving"
            },
            {
                word: "売れる",
                vocabJp: "うれる",
                vocab: "ureru",
                type: "Verb, Ichidan verb, Intransitive verb",
                meaning: "to sell (well)"
            },
            {
                word: "分ける",
                vocabJp: "わける",
                vocab: "wakeru",
                type: "Verb, Ichidan verb, Transitive verb",
                meaning: "to divide; to split; to part; to separate"
            },

            {
                word: "悪口",
                vocabJp: "わるぐち",
                vocab: "waruguchi",
                type: "Noun, Verb, Suru verb",
                meaning: "slander; bad-mouthing; abuse; insult; speaking ill (of)"
            },
            {
                word: "夜明け",
                vocabJp: "よあけ",
                vocab: "yoake",
                type: "Noun",
                meaning: "dawn; daybreak"
            },
            {
                word: "余分",
                vocabJp: "よぶん",
                vocab: "yobun",
                type: "Noun",
                meaning: "extra; excess; surplus"
            },
            {
                word: "読み",
                vocabJp: "よみ",
                vocab: "yomi",
                type: "Noun",
                meaning: "reading"
            },
            {
                word: "夜中",
                vocabJp: "よなか",
                vocab: "yonaka",
                type: "Noun, Adverbial Noun",
                meaning: "middle of the night; dead of night"
            },
            {
                word: "宜しい",
                vocabJp: "よろしい",
                vocab: "yoroshii",
                type: "Adjective, い-adjective",
                meaning: "(respectful) OK; all right"
            },
            {
                word: "唯一",
                vocabJp: "ゆいいつ",
                vocab: "yuiitsu",
                type: "Noun, Adverbial Noun",
                meaning: "only; sole; unique"
            },
            {
                word: "輸入",
                vocabJp: "ゆにゅう",
                vocab: "yunyuu",
                type: "Noun, Verb, Suru verb",
                meaning: "import; importation; introduction"
            },
            {
                word: "輸出",
                vocabJp: "ゆしゅつ",
                vocab: "yushutsu",
                type: "Noun, Verb, Suru verb",
                meaning: "export; exportation​"
            },
            {
                word: "夕べ",
                vocabJp: "ゆうべ",
                vocab: "yuube",
                type: "Noun, Adverbial Noun",
                meaning: "evening / last night; yesterday evening"
            },
            {
                word: "有利",
                vocabJp: "ゆうり",
                vocab: "yuuri",
                type: "Noun, な-adjective",
                meaning: "advantageous; favorable; profitable"
            },
            {
                word: "全国",
                vocabJp: "ぜんこく",
                vocab: "zenkoku",
                type: "Noun",
                meaning: "the whole country"
            },
            {
                word: "随分",
                vocabJp: "ずいぶん",
                vocab: "zuibun",
                type: "Adjective, な-adjective, Adverb",
                meaning: "very; extremely; surprisingly; considerably; awfully"
            }
            ],
            N3GrammarDictionary: [
                {
                    grammar: "ageru",
                    grammarJp: "上げる（あげる）",
                    meaning: "to finish doing ~"
                },
                {
                    grammar: "amari",
                    grammarJp: "あまり",
                    meaning: "so much… that"
                },
                {
                    grammar: "amari ni mo",
                    grammarJp: "あまりにも",
                    meaning: "too much; so much… that; excessively ~"
                },
                {
                    grammar: "au",
                    grammarJp: "合う（あう）",
                    meaning: "do something together"
                },
                {
                    grammar: "ba ii",
                    grammarJp: "ばいい",
                    meaning: "should; can; it’d be good if ~"
                },
                {
                    grammar: "ba yokatta",
                    grammarJp: "ばよかった",
                    meaning: "should have; would have been better if ~"
                },
                {
                    grammar: "ba~hodo",
                    grammarJp: "ば～ほど",
                    meaning: "the more… the more ~"
                },
                {
                    grammar: "ba~noni",
                    grammarJp: "ば～のに",
                    meaning: "would have; should have; if only ~"
                },
                {
                    grammar: "bakari de",
                    grammarJp: "ばかりで",
                    meaning: "only; just ~ (negative description)"
                },
                {
                    grammar: "bakari denaku",
                    grammarJp: "ばかりでなく",
                    meaning: "not only... but also; as well as ~"
                },
                {
                    grammar: "beki da",
                    grammarJp: "べきだ",
                    meaning: "should do; must do ~"
                },
                {
                    grammar: "beki dewa nai",
                    grammarJp: "べきではない",
                    meaning: "should not do; must not do ~"
                },
                {
                    grammar: "betsu ni~nai",
                    grammarJp: "別に～ない（べつに～ない）",
                    meaning: "not really, not particularly"
                },
                {
                    grammar: "buri ni",
                    grammarJp: "ぶりに",
                    meaning: "for the first time in (period of time)"
                },
                {
                    grammar: "chuu / juu",
                    grammarJp: "中（ちゅう）",
                    meaning: "currently; during; at some point; throughout; before the end of ~"
                },
                {
                    grammar: "dake",
                    grammarJp: "だけ",
                    meaning: "as much as ~"
                },
                {
                    grammar: "dake de naku",
                    grammarJp: "だけでなく",
                    meaning: "not only… but also ~"
                },
                {
                    grammar: "dakedo",
                    grammarJp: "だけど",
                    meaning: "but; however; although; regarding ~"
                },
                {
                    grammar: "darake",
                    grammarJp: "だらけ",
                    meaning: "full of; covered with; a lot of (something undesirable)"
                },
                {
                    grammar: "donna ni~temo",
                    grammarJp: "どんなに～ても",
                    meaning: "no matter how (much)"
                },
                {
                    grammar: "doushitemo",
                    grammarJp: "どうしても",
                    meaning: "no matter what; at any cost; after all ~"
                },
                {
                    grammar: "furi o suru",
                    grammarJp: "ふりをする",
                    meaning: "to pretend; to act as if ~"
                },
                {
                    grammar: "futo",
                    grammarJp: "ふと",
                    meaning: "suddenly; accidentally; unexpectedly; unintentionally ~"
                },
                {
                    grammar: "gachi",
                    grammarJp: "がち",
                    meaning: "tend to; tendency to; frequently; often; to do something easily"
                },
                {
                    grammar: "gatai",
                    grammarJp: "がたい",
                    meaning: "very difficult to; hard to ~"
                },
                {
                    grammar: "gimi",
                    grammarJp: "気味（ぎみ）",
                    meaning: "-like; -looking; -looked; tending to ~"
                },
                {
                    grammar: "goto ni",
                    grammarJp: "ごとに",
                    meaning: "each; every; at intervals of ~"
                },
                {
                    grammar: "hodo",
                    grammarJp: "ほど",
                    meaning: "degree; extent; bounds; upper limit"
                },
                {
                    grammar: "hodo~nai",
                    grammarJp: "ほど～ない",
                    meaning: "is not as… as ~"
                },
                {
                    grammar: "ichido ni",
                    grammarJp: "一度に（いちどに）",
                    meaning: "all at once"
                },
                {
                    grammar: "ikura~temo",
                    grammarJp: "いくら～ても",
                    meaning: "no matter how ~"
                },
                {
                    grammar: "ippou da",
                    grammarJp: "一方だ（いっぽうだ）",
                    meaning: "more and more; continue to ~"
                },
                {
                    grammar: "ittai",
                    grammarJp: "一体（いったい）",
                    meaning: "emphasis; what on earth; what in the world"
                },
                {
                    grammar: "janai",
                    grammarJp: "じゃない",
                    meaning: "maybe; most likely; confirmation of information; express surprise towards listener"
                },
                {
                    grammar: "ka nani ka",
                    grammarJp: "か何か（かなにか）",
                    meaning: "or something ~"
                },
                {
                    grammar: "kakeru",
                    grammarJp: "かける",
                    meaning: "half-; not yet finished; in the middle of~"
                },
                {
                    grammar: "kara~ni kakete",
                    grammarJp: "から〜にかけて",
                    meaning: "through; from [A] to [B]"
                },
                {
                    grammar: "kawari ni",
                    grammarJp: "代わりに（かわりに）",
                    meaning: "instead of; as a substitute for​; in exchange for; in return for"
                },
                {
                    grammar: "kekka",
                    grammarJp: "結果（けっか）",
                    meaning: "as a result of; after ~"
                },
                {
                    grammar: "kekkyoku",
                    grammarJp: "結局（けっきょく）",
                    meaning: "after all; eventually; in the end ~"
                },
                {
                    grammar: "kesshite~nai",
                    grammarJp: "決して～ない（けっして～ない）",
                    meaning: "never; by no means ~"
                },
                {
                    grammar: "kirenai",
                    grammarJp: "切れない（きれない）",
                    meaning: "unable to do; too much to finish/complete"
                },
                {
                    grammar: "kiri",
                    grammarJp: "きり",
                    meaning: "only; just; since; after ~"
                },
                {
                    grammar: "kiru",
                    grammarJp: "切る（きる）",
                    meaning: "to do something completely to the end"
                },
                {
                    grammar: "kke",
                    grammarJp: "っけ",
                    meaning: "a casual suffix to confirm something you are trying to remember"
                },
                {
                    grammar: "komu",
                    grammarJp: "込む（こむ）",
                    meaning: "to do something for a long time or to move something inside"
                },
                {
                    grammar: "koso",
                    grammarJp: "こそ",
                    meaning: "for sure (emphasize preceding word); precisely; definitely ~"
                },
                {
                    grammar: "koto",
                    grammarJp: "こと",
                    meaning: "(must) do"
                },
                {
                    grammar: "koto kara",
                    grammarJp: "ことから",
                    meaning: "from the fact that ~"
                },
                {
                    grammar: "koto ni natteiru",
                    grammarJp: "ことになっている",
                    meaning: "expresses a standard, rule or expectation"
                },
                {
                    grammar: "koto wa nai",
                    grammarJp: "ことはない",
                    meaning: "there is no need to; (something) never happens; there is no possibility that ~"
                },
                {
                    grammar: "koto wa~ga",
                    grammarJp: "ことは～が",
                    meaning: "although; but ~"
                },
                {
                    grammar: "kurai / gurai",
                    grammarJp: "くらい / ぐらい",
                    meaning: "approximately; about; around; to the extent ~"
                },
                {
                    grammar: "kuse ni",
                    grammarJp: "くせに",
                    meaning: "and yet; though; in spite of; despite ~"
                },
                {
                    grammar: "maru de",
                    grammarJp: "まるで",
                    meaning: "as if; as though; just like ~"
                },
                {
                    grammar: "masaka",
                    grammarJp: "まさか",
                    meaning: "there's no way; that's impossible; you must be joking"
                },
                {
                    grammar: "metta ni~nai",
                    grammarJp: "めったに～ない",
                    meaning: "hardly; rarely; seldom"
                },
                {
                    grammar: "mo~ba~mo",
                    grammarJp: "も～ば～も",
                    meaning: "and; also; as well; either/or; neither/nor"
                },
                {
                    grammar: "moshika shitara",
                    grammarJp: "もしかしたら",
                    meaning: "perhaps; maybe; perchance; by any chance ~"
                },
                {
                    grammar: "moshimo~tara",
                    grammarJp: "もしも〜たら",
                    meaning: "if; in the case; supposing ~"
                },
                {
                    grammar: "muke",
                    grammarJp: "向け（むけ）",
                    meaning: "intended for; aimed at ~"
                },
                {
                    grammar: "muki",
                    grammarJp: "向き（むき）",
                    meaning: "suitable for ~"
                },
                {
                    grammar: "mushiro",
                    grammarJp: "むしろ",
                    meaning: "rather; instead; better ~"
                },
                {
                    grammar: "nagara mo",
                    grammarJp: "ながらも",
                    meaning: "but; although; despite ~"
                },
                {
                    grammar: "nai koto wa nai",
                    grammarJp: "ないことはない",
                    meaning: "can do; is not impossible to ~"
                },
                {
                    grammar: "naito",
                    grammarJp: "ないと",
                    meaning: "must do; unless/if you don't ~"
                },
                {
                    grammar: "nakanaka",
                    grammarJp: "なかなか",
                    meaning: "very; quite; pretty; rather; just not ~"
                },
                {
                    grammar: "nanka / nante / nado",
                    grammarJp: "なんか / なんて / など",
                    meaning: "give examples; show modesty; make light of ~"
                },
                {
                    grammar: "naosu",
                    grammarJp: "直す（なおす）",
                    meaning: "to do something again; to do over"
                },
                {
                    grammar: "naru beku",
                    grammarJp: "なるべく",
                    meaning: "as much as possible"
                },
                {
                    grammar: "nazenara",
                    grammarJp: "なぜなら",
                    meaning: "because; the reason is; if you want to know why"
                },
                {
                    grammar: "ndatte",
                    grammarJp: "んだって",
                    meaning: "I hear that; heard that ~"
                },
                {
                    grammar: "ni chigai nai",
                    grammarJp: "に違いない（にちがいない）",
                    meaning: "I’m sure/ certain; no doubt that ~"
                },
                {
                    grammar: "ni hanshite",
                    grammarJp: "に反して（にはんして）",
                    meaning: "against; contrary to; in contrast to ~"
                },
                {
                    grammar: "ni kakete",
                    grammarJp: "にかけて",
                    meaning: "over (a period); through; concerning; regarding ~"
                },
                {
                    grammar: "ni kan suru / ni kan shite",
                    grammarJp: "に関する / に関して（にかんする / にかんして）",
                    meaning: "about; regarding; related to ~"
                },
                {
                    grammar: "ni kawatte / ni kawari",
                    grammarJp: "にかわって / にかわり",
                    meaning: "instead of; replacing; on behalf of ~"
                },
                {
                    grammar: "ni kurabete",
                    grammarJp: "に比べて（にくらべて）",
                    meaning: "compared to; in comparison to ~"
                },
                {
                    grammar: "ni nareru",
                    grammarJp: "に慣れる（になれる）",
                    meaning: "to be used to something"
                },
                {
                    grammar: "ni oite / ni okeru",
                    grammarJp: "において / における",
                    meaning: "in; at (place); regarding; as for; in relation to ~"
                },
                {
                    grammar: "ni shitagatte",
                    grammarJp: "にしたがって",
                    meaning: "as; therefore; in accordance with; according to; consequently ~"
                },
                {
                    grammar: "ni shite mo",
                    grammarJp: "にしても",
                    meaning: "even if; even though; regardless of ~"
                },
                {
                    grammar: "ni shite wa",
                    grammarJp: "にしては",
                    meaning: "for; considering it’s (something or someone)"
                },
                {
                    grammar: "ni taishite",
                    grammarJp: "に対して（にたいして）",
                    meaning: "towards; against; regarding; in contrast with​ ~"
                },
                {
                    grammar: "ni totte",
                    grammarJp: "にとって",
                    meaning: "to; for; concerning; as far as ... is concerned; regarding ~"
                },
                {
                    grammar: "ni tsuite",
                    grammarJp: "について",
                    meaning: "concerning; regarding; about; on ~"
                },
                {
                    grammar: "ni tsurete",
                    grammarJp: "につれて",
                    meaning: "as; in proportion to; with; as… then ~"
                },
                {
                    grammar: "ni wa",
                    grammarJp: "には",
                    meaning: "for the purpose of; in order to ~"
                },
                {
                    grammar: "ni yoru to/ni yoreba",
                    grammarJp: "によると /によれば",
                    meaning: "according to ~"
                },
                {
                    grammar: "ni yotte / ni yoru",
                    grammarJp: "によって / による",
                    meaning: "by means of; due to; owing to; because of ~"
                },
                {
                    grammar: "no deshou ka",
                    grammarJp: "のでしょうか",
                    meaning: "ask a question in a polite way"
                },
                {
                    grammar: "o chuushin ni",
                    grammarJp: "を中心に（をちゅうしんに）",
                    meaning: "focused on; centered on"
                },
                {
                    grammar: "o hajime",
                    grammarJp: "をはじめ",
                    meaning: "for example; starting with ~"
                },
                {
                    grammar: "o komete",
                    grammarJp: "を込めて（をこめて）",
                    meaning: "filled with; full of"
                },
                {
                    grammar: "o tsuujite / o tooshite",
                    grammarJp: "を通じて / を通して（をつうじて / をとおして）",
                    meaning: "through; via; throughout; by ~"
                },
                {
                    grammar: "okage de",
                    grammarJp: "おかげで",
                    meaning: "thanks to; owing to; because of ~"
                },
                {
                    grammar: "ppanashi",
                    grammarJp: "っぱなし",
                    meaning: "leaving (something) on; leaving (something) still in use​"
                },
                {
                    grammar: "ppoi",
                    grammarJp: "っぽい",
                    meaning: "seems like; somewhat; -ish; easily does; often does ~"
                },
                {
                    grammar: "sae",
                    grammarJp: "さえ",
                    meaning: "even; so much as; not even"
                },
                {
                    grammar: "sae~ba",
                    grammarJp: "さえ～ば",
                    meaning: "if only; as long as ~"
                },
                {
                    grammar: "sai ni",
                    grammarJp: "際に（さいに）",
                    meaning: "when; at the time of; in the case of ~"
                },
                {
                    grammar: "saichuu ni",
                    grammarJp: "最中に（さいちゅうに）",
                    meaning: "while; during; in the middle of ~"
                },
                {
                    grammar: "sara ni",
                    grammarJp: "さらに",
                    meaning: "furthermore; again; more and more ~"
                },
                {
                    grammar: "sate",
                    grammarJp: "さて",
                    meaning: "conjunction: well; now; then ~"
                },
                {
                    grammar: "sei de",
                    grammarJp: "せいで",
                    meaning: "because of; due to; as a result of ~"
                },
                {
                    grammar: "seizei",
                    grammarJp: "せいぜい",
                    meaning: "at the most; at best; to the utmost"
                },
                {
                    grammar: "shibaraku",
                    grammarJp: "しばらく",
                    meaning: "for a moment; for a while; for the time being"
                },
                {
                    grammar: "shikanai",
                    grammarJp: "しかない",
                    meaning: "have no choice but ~"
                },
                {
                    grammar: "sono tame ni",
                    grammarJp: "そのために",
                    meaning: "hence; for that reason; because of ~"
                },
                {
                    grammar: "soretomo",
                    grammarJp: "それとも",
                    meaning: "or; or else ~"
                },
                {
                    grammar: "sou mo nai /sou ni nai",
                    grammarJp: "そうもない /そうにない",
                    meaning: "very unlikely to; showing no signs of ~"
                },
                {
                    grammar: "sude ni",
                    grammarJp: "すでに",
                    meaning: "something has already been done/taken place; is already the case"
                },
                {
                    grammar: "sunawachi",
                    grammarJp: "すなわち",
                    meaning: "in other words; namely ~"
                },
                {
                    grammar: "suuryou + wa",
                    grammarJp: "数量 + は（すうりょう + は）",
                    meaning: "at least ~"
                },
                {
                    grammar: "ta mono da",
                    grammarJp: "たものだ",
                    meaning: "used to do; would often do"
                },
                {
                    grammar: "ta totan",
                    grammarJp: "たとたん",
                    meaning: "as soon as; just as ~"
                },
                {
                    grammar: "tabi ni",
                    grammarJp: "たびに",
                    meaning: "whenever; every time ~"
                },
                {
                    grammar: "tame ni",
                    grammarJp: "ために",
                    meaning: "for; in order to; for the benefit of; because of; as a result of ~"
                },
                {
                    grammar: "tashika ni",
                    grammarJp: "確かに（たしかに）",
                    meaning: "surely, certainly ~"
                },
                {
                    grammar: "tate",
                    grammarJp: "たて",
                    meaning: "just done; freshly done; newly done"
                },
                {
                    grammar: "tatoe~temo",
                    grammarJp: "たとえ～ても",
                    meaning: "even if… is the case"
                },
                {
                    grammar: "tatoeba",
                    grammarJp: "例えば（たとえば）",
                    meaning: "for example; for instance ~"
                },
                {
                    grammar: "tatte",
                    grammarJp: "たって",
                    meaning: "even if; even though; no matter how ~"
                },
                {
                    grammar: "te bakari iru",
                    grammarJp: "てばかりいる",
                    meaning: "only; nothing but ~"
                },
                {
                    grammar: "te goran",
                    grammarJp: "てごらん",
                    meaning: "(please) try to; (please) look"
                },
                {
                    grammar: "te hajimete",
                    grammarJp: "てはじめて",
                    meaning: "not until; only after [x] did I"
                },
                {
                    grammar: "te kara de nai to",
                    grammarJp: "てからでないと",
                    meaning: "must first do; cannot do without first doing ~"
                },
                {
                    grammar: "te shou ga nai/te shikata ga nai",
                    grammarJp: "てしょうがない・てしかたがない",
                    meaning: "can't help but; very; extremely ~"
                },
                {
                    grammar: "te sumu",
                    grammarJp: "て済む（てすむ）",
                    meaning: "sufficient by; no problem to; resolve by ~"
                },
                {
                    grammar: "te wa ikenai kara",
                    grammarJp: "てはいけないから",
                    meaning: "in order to not~; to prevent a negative situation"
                },
                {
                    grammar: "teiru baai janai",
                    grammarJp: "ている場合じゃない（ているばあいじゃない）",
                    meaning: "this is no time to be doing ~"
                },
                {
                    grammar: "teki",
                    grammarJp: "的（てき）",
                    meaning: "change noun into na-adjective or adverb"
                },
                {
                    grammar: "temo hajimaranai",
                    grammarJp: "ても始まらない（てもはじまらない）",
                    meaning: "even if you... it’s no use; there is no point to ~"
                },
                {
                    grammar: "temo kamawanai",
                    grammarJp: "ても構わない（てもかまわない）",
                    meaning: "it doesn't matter if ~"
                },
                {
                    grammar: "temo shou ga nai / temo shikata ga nai",
                    grammarJp: "てもしょうがない / てもしかたがない",
                    meaning: "there's no point to~; it's no use to~; it cannot be helped"
                },
                {
                    grammar: "to ieba",
                    grammarJp: "と言えば（といえば）",
                    meaning: "speaking of; when you talk of; when you say; if it were the case that ~"
                },
                {
                    grammar: "to ii / tara ii",
                    grammarJp: "といい / たらいい",
                    meaning: "it would be nice if; should; I hope ~"
                },
                {
                    grammar: "to ittemo",
                    grammarJp: "といっても",
                    meaning: "although I say; although one might say ~"
                },
                {
                    grammar: "to iu koto da",
                    grammarJp: "ということだ",
                    meaning: "I heard; it means that; in other words ~"
                },
                {
                    grammar: "to iu nowa",
                    grammarJp: "というのは",
                    meaning: "this means; the meaning of … is; because; that is to say ~"
                },
                {
                    grammar: "to iu to",
                    grammarJp: "と言うと（というと）",
                    meaning: "speaking of; when you talk of; when you say ~"
                },
                {
                    grammar: "to iu yori",
                    grammarJp: "というより",
                    meaning: "rather than ~"
                },
                {
                    grammar: "to mieru / to miete",
                    grammarJp: "とみえる / とみえて",
                    meaning: "it seems that ~"
                },
                {
                    grammar: "to sureba / to shitara / to suru to",
                    grammarJp: "とすれば・としたら・とすると",
                    meaning: "in the case of~; assuming~; if A then B"
                },
                {
                    grammar: "to tomo ni",
                    grammarJp: "と共に（とともに）",
                    meaning: "together with; at the same time as; as well as ~"
                },
                {
                    grammar: "tochuu de / tochuu ni",
                    grammarJp: "途中で/途中に（とちゅうで/とちゅうに）",
                    meaning: "on the way; in the middle of ~"
                },
                {
                    grammar: "tokoro de",
                    grammarJp: "ところで",
                    meaning: "by the way ~"
                },
                {
                    grammar: "tokoro ga",
                    grammarJp: "ところが",
                    meaning: "even so; however; even though ~"
                },
                {
                    grammar: "toori ni",
                    grammarJp: "とおりに",
                    meaning: "in the same way as; in the way; as ~"
                },
                {
                    grammar: "toosu",
                    grammarJp: "通す（とおす）",
                    meaning: "to do until the end; to continually do; through ~"
                },
                {
                    grammar: "toshite",
                    grammarJp: "として",
                    meaning: "as; in the role of ~"
                },
                {
                    grammar: "totemo~nai",
                    grammarJp: "とても～ない",
                    meaning: "cannot possibly be; hardly ~"
                },
                {
                    grammar: "towa kagiranai",
                    grammarJp: "とは限らない（とはかぎらない）",
                    meaning: "not necessarily so; is not always true"
                },
                {
                    grammar: "tsui",
                    grammarJp: "つい",
                    meaning: "accidentally; unintentionally; by mistake"
                },
                {
                    grammar: "tsui ni",
                    grammarJp: "ついに",
                    meaning: "finally; at last; in the end ~"
                },
                {
                    grammar: "tsuide ni",
                    grammarJp: "ついでに",
                    meaning: "while, incidentally, at the same time, on the way ~"
                },
                {
                    grammar: "tsumari",
                    grammarJp: "つまり",
                    meaning: "in other words; in summary; in short ~"
                },
                {
                    grammar: "tsumori datta",
                    grammarJp: "つもりだった",
                    meaning: "I thought I~; I believe I~; was planning to~; was intending to ~"
                },
                {
                    grammar: "tsumori de",
                    grammarJp: "つもりで",
                    meaning: "with the intention of doing ~"
                },
                {
                    grammar: "uchi ni",
                    grammarJp: "うちに",
                    meaning: "while; before ~"
                },
                {
                    grammar: "ue de",
                    grammarJp: "上で（うえで）",
                    meaning: "upon; after; when; for; in order to"
                },
                {
                    grammar: "ue ni",
                    grammarJp: "上に（うえに）",
                    meaning: "as well; besides; in addition to; not only… but also ~"
                },
                {
                    grammar: "wa betsu toshite",
                    grammarJp: "は別として（はべつとして）",
                    meaning: "aside from; apart from; except for; whether or not ~"
                },
                {
                    grammar: "wa mochiron",
                    grammarJp: "はもちろん",
                    meaning: "not to mention; not only ... but also ~"
                },
                {
                    grammar: "wa~de yuumei",
                    grammarJp: "は～で有名（は～でゆうめい）",
                    meaning: "famous for ~"
                },
                {
                    grammar: "wake da",
                    grammarJp: "わけだ",
                    meaning: "for that reason; no wonder; as you’d expect; the fact is; so you mean ~"
                },
                {
                    grammar: "wake dewa nai",
                    grammarJp: "わけではない",
                    meaning: "it doesn’t mean that; it is not the case that; I don’t mean that; it is not true that ~"
                },
                {
                    grammar: "wake ga nai",
                    grammarJp: "わけがない",
                    meaning: "there is no way that; it is impossible to ~"
                },
                {
                    grammar: "wake niwa ikanai",
                    grammarJp: "わけにはいかない",
                    meaning: "must not; cannot afford to; must, have no choice but to ~"
                },
                {
                    grammar: "wari ni",
                    grammarJp: "割に（わりに）",
                    meaning: "considering ~; for ~; despite ~"
                },
                {
                    grammar: "wazato",
                    grammarJp: "わざと",
                    meaning: "on purpose; intentionally ~"
                },
                {
                    grammar: "wazawaza",
                    grammarJp: "わざわざ",
                    meaning: "to go to the trouble of; to go out of one's way to ~"
                },
                {
                    grammar: "yorimo",
                    grammarJp: "よりも",
                    meaning: "in comparison to; rather than; more than ~"
                },
                {
                    grammar: "you ga nai",
                    grammarJp: "ようがない",
                    meaning: "there is no way to; it’s impossible to ~"
                },
                {
                    grammar: "you na ki ga suru",
                    grammarJp: "ような気がする（ようなきがする）",
                    meaning: "have a feeling that; feels like; seems like; think that ~"
                },
                {
                    grammar: "you ni",
                    grammarJp: "ように",
                    meaning: "in order to, so that ~"
                },
                {
                    grammar: "you ni mieru",
                    grammarJp: "ように見える（ようにみえる）",
                    meaning: "to look; to seem; to appear ~"
                },
                {
                    grammar: "you to shinai",
                    grammarJp: "ようとしない",
                    meaning: "not try to; not make an effort to ~"
                },
                {
                    grammar: "you to suru",
                    grammarJp: "ようとする",
                    meaning: "try to; attempt to; be about to ~"
                },
                {
                    grammar: "zuni",
                    grammarJp: "ずに",
                    meaning: "without doing ~"
                },
                {
                    grammar: "zuni wa irarenai",
                    grammarJp: "ずにはいられない",
                    meaning: "can’t help but feel; can’t help but do; must do ~"
                },
                {
                    grammar: "zutsu",
                    grammarJp: "ずつ",
                    meaning: "apiece; each; at a time"
                }
            ]

        }
    }
}
</script>

<style></style>