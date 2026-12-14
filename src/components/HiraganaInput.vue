<template>
    <div class="typetest" @click="focus">
        <N5Data ref="n5" /><N4Data ref="n4" /><N3Data ref="n3" /><N2Data ref="n2" /><N1Data ref="n1" />

        <div class="tt-modes">
            <button v-for="d in levels" :key="d.id" :class="{ on: d.id === difficulty }" @click.stop="setDifficulty(d.id)">
                {{ d.label }}<small>{{ d.desc }}</small>
            </button>
        </div>

        <div v-if="!finished" class="tt-stats">{{ started ? kpm : '' }}&nbsp;</div>

        <div v-if="!finished" class="tt-text">
            <span v-for="(c, i) in cells" :key="i" class="tt-char" :class="c.state">
                <i v-if="c.caret" class="tt-caret"></i>{{ c.ch }}
            </span>
        </div>
        <div v-if="!finished" class="tt-echo">{{ raw.slice(wordStart) }}&nbsp;</div>

        <div v-else class="tt-result">
            <div class="big"><b>{{ wpm }}</b><small>wpm</small></div>
            <div class="big"><b>{{ accuracy }}%</b><small>precisão</small></div>
            <div><b>{{ kpm }}</b><small>kana/min</small></div>
            <div><b>{{ tokens.length }}</b><small>palavras</small></div>
            <div><b>{{ keys - errors }}/{{ keys }}</b><small>kana certos</small></div>
            <div><b>{{ errors }}</b><small>erros</small></div>
            <div><b>{{ seconds }}s</b><small>tempo</small></div>
            <div><b>{{ difficulty }}</b><small>modo</small></div>
        </div>

        <input ref="input" class="tt-input" type="text" autocomplete="off" autocapitalize="off"
            spellcheck="false" :value="raw" @input="onInput" @keydown.tab.prevent="reset" @keydown.enter="finished && reset()">
        <p class="tt-hint">tab = novo texto · digite em romaji · "-" faz ー · consoante dobrada faz っ</p>
    </div>
</template>

<script>
import N5Data from '@/components/N5Data.vue'
import N4Data from '@/components/N4Data.vue'
import N3Data from '@/components/N3Data.vue'
import N2Data from '@/components/N2Data.vue'
import N1Data from '@/components/N1Data.vue'

const WORDS = 25;
const LEVELS = [
    { id: 'easy', label: 'Easy', desc: 'hiragana' },
    { id: 'medium', label: 'Medium', desc: '+ katakana' },
    { id: 'hard', label: 'Hard', desc: '+ kanji' }
];

// shortcut: the map has no ぢ/づ, small vowels or "ん + ya/yu/yo", so words needing them are filtered out
const typeable = r => /^[ぁ-ゖー]+$/.test(r) && !/[ぢづぁぃぅぇぉゔ]|ん[あいうえおやゆよ]/.test(r);
const toHira = w => w.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

const hiraganaMap = {
    'a': 'あ', 'i': 'い', 'u': 'う', 'e': 'え', 'o': 'お',
    'ka': 'か', 'ki': 'き', 'ku': 'く', 'ke': 'け', 'ko': 'こ',
    'sa': 'さ', 'shi': 'し', 'su': 'す', 'se': 'せ', 'so': 'そ',
    'ta': 'た', 'chi': 'ち', 'tsu': 'つ', 'te': 'て', 'to': 'と',
    'んa': 'な', 'んi': 'に', 'んu': 'ぬ', 'んe': 'ね', 'んo': 'の',
    'ha': 'は', 'hi': 'ひ', 'fu': 'ふ', 'he': 'へ', 'ho': 'ほ',
    'ma': 'ま', 'mi': 'み', 'mu': 'む', 'me': 'め', 'mo': 'も',
    'ya': 'や', 'yu': 'ゆ', 'yo': 'よ',
    'ra': 'ら', 'ri': 'り', 'ru': 'る', 're': 'れ', 'ro': 'ろ',
    'wa': 'わ', 'wo': 'を', 'n': 'ん',
    'ga': 'が', 'gi': 'ぎ', 'gu': 'ぐ', 'ge': 'げ', 'go': 'ご',
    'za': 'ざ', 'ji': 'じ', 'zu': 'ず', 'ze': 'ぜ', 'zo': 'ぞ',
    'da': 'だ', 'dji': 'ぢ', 'du': 'づ', 'dzu': 'づ', 'de': 'で', 'do': 'ど',
    'ba': 'ば', 'bi': 'び', 'bu': 'ぶ', 'be': 'べ', 'bo': 'ぼ',
    'pa': 'ぱ', 'pi': 'ぴ', 'pu': 'ぷ', 'pe': 'ぺ', 'po': 'ぽ',
    'kya': 'きゃ', 'kyu': 'きゅ', 'kyo': 'きょ',
    'sha': 'しゃ', 'shu': 'しゅ', 'sho': 'しょ',
    'cha': 'ちゃ', 'chu': 'ちゅ', 'cho': 'ちょ',
    'nya': 'にゃ', 'nyu': 'にゅ', 'nyo': 'にょ',
    'hya': 'ひゃ', 'hyu': 'ひゅ', 'hyo': 'ひょ',
    'mya': 'みゃ', 'myu': 'みゅ', 'myo': 'みょ',
    'rya': 'りゃ', 'ryu': 'りゅ', 'ryo': 'りょ',
    'gya': 'ぎゃ', 'gyu': 'ぎゅ', 'gyo': 'ぎょ',
    'ja': 'じゃ', 'ju': 'じゅ', 'jo': 'じょ',
    'bya': 'びゃ', 'byu': 'びゅ', 'byo': 'びょ',
    'pya': 'ぴゃ', 'pyu': 'ぴゅ', 'pyo': 'ぴょ'
};

function toHiragana(text) {
    let out = '', buf = '';
    for (const c of text.toLowerCase()) {
        if (!/[a-z]/.test(c)) { out += buf + (c === '-' ? 'ー' : c); buf = ''; continue; }
        buf += c;
        // "n" already became ん, so a vowel right after it turns it into な/に/ぬ/ね/の
        if (buf === c && out.endsWith('ん') && hiraganaMap['ん' + c]) { out = out.slice(0, -1) + hiraganaMap['ん' + c]; buf = ''; continue; }
        // ん + ya/yu/yo is にゃ/にゅ/にょ, like a real IME
        if (buf.length === 2 && buf[0] === 'y' && out.endsWith('ん') && hiraganaMap['n' + buf]) { out = out.slice(0, -1) + hiraganaMap['n' + buf]; buf = ''; continue; }
        // doubled consonant (kk, tt, ss...) is small っ
        if (buf.length === 2 && buf[0] === c && 'kstpcdgbzjfhmrwy'.includes(c)) { out += 'っ'; buf = c; continue; }
        for (let len = Math.min(3, buf.length); len > 0; len--) {
            const k = hiraganaMap[buf.slice(-len)];
            if (k) { out += buf.slice(0, -len) + k; buf = ''; break; }
        }
    }
    return out + buf;
}

export default {
    name: 'HiraganaInput',
    components: { N5Data, N4Data, N3Data, N2Data, N1Data },
    data() {
        return { now: Date.now(), levels: LEVELS, difficulty: 'easy', tokens: [], raw: '', started: 0, ended: 0, keys: 0, errors: 0 };
    },
    computed: {
        full() { return this.tokens.map(t => t.read).join(' '); },
        // trailing latin letters are romaji still being typed, not errors
        typed() { return this.raw.replace(/[a-z]+$/i, ''); },
        finished() { return !!this.ended; },
        seconds() { return ((this.ended - this.started) / 1000).toFixed(1); },
        kpm() {
            const min = ((this.ended || this.now) - this.started) / 60000;
            return min > 0 ? Math.round(this.typed.length / min) : 0;
        },
        wpm() { return Math.round(this.tokens.length / ((this.ended - this.started) / 60000)); },
        accuracy() { return this.keys ? Math.round((1 - this.errors / this.keys) * 100) : 100; },
        wordStart() { return this.typed.lastIndexOf(' ') + 1; },
        // one cell per shown character; kana map 1:1 to typed kana, kanji words are judged as a whole
        cells() {
            const n = this.typed.length, cells = [];
            let s = 0;
            this.tokens.forEach((t, k) => {
                const e = s + t.read.length;
                if (t.show.length === t.read.length) {
                    [...t.show].forEach((ch, i) => {
                        const p = s + i;
                        cells.push({ ch, caret: p === n, state: p < n ? (this.typed[p] === this.full[p] ? 'ok' : 'bad') : '' });
                    });
                } else {
                    const part = this.typed.slice(s, e);
                    const state = n < s ? '' : n >= e ? (part === t.read ? 'ok' : 'bad') : (t.read.startsWith(part) ? 'active' : 'bad');
                    [...t.show].forEach((ch, i) => cells.push({ ch, caret: i === 0 && n >= s && n < e, state }));
                }
                if (k < this.tokens.length - 1) cells.push({ ch: ' ', caret: n === e, state: e < n ? (this.typed[e] === ' ' ? 'ok' : 'bad') : '' });
                s = e + 1;
            });
            return cells;
        }
    },
    mounted() {
        const vocab = ['n5', 'n4', 'n3', 'n2', 'n1'].flatMap(n => this.$refs[n][n.toUpperCase() + 'VocabDictionary']);
        const hira = [], kata = [], kanji = [];
        for (const v of vocab) {
            const r = v.vocabJp || v.word;
            if (/^[ぁ-ゖ]+$/.test(r)) hira.push({ show: r, read: r });
            else if (/^[ァ-ヶー]+$/.test(v.word)) kata.push({ show: v.word, read: toHira(v.word) });
            else if (v.vocabJp) kanji.push({ show: v.word, read: v.vocabJp });
        }
        const ok = list => list.filter(t => typeable(t.read));
        this.pools = { easy: ok(hira), medium: ok([...hira, ...kata]), hard: ok([...hira, ...kata, ...kanji]) };
        this.reset();
        this.timer = setInterval(() => { this.now = Date.now(); }, 250);
    },
    beforeUnmount() { clearInterval(this.timer); },
    methods: {
        focus() { this.$refs.input.focus(); },
        setDifficulty(id) { this.difficulty = id; this.reset(); },
        reset() {
            const pool = this.pools[this.difficulty];
            this.tokens = Array.from({ length: WORDS }, () => pool[Math.floor(Math.random() * pool.length)]);
            Object.assign(this, { raw: '', started: 0, ended: 0, keys: 0, errors: 0 });
            this.$nextTick(this.focus);
        },
        onInput(e) {
            if (this.finished) return;
            const prev = this.typed.length;
            this.raw = toHiragana(e.target.value);
            e.target.value = this.raw;
            if (!this.started) this.started = this.now = Date.now();
            if (this.typed.length > prev) {
                this.keys++;
                if (this.typed[this.typed.length - 1] !== this.full[this.typed.length - 1]) this.errors++;
            }
            if (this.typed.length >= this.full.length) this.ended = Date.now();
        }
    }
};
</script>

<style>
.typetest { max-width: 900px; margin: 40px auto; color: var(--secondaryColor); text-align: left; }
.tt-stats { color: #e2b714; font-size: 1.6rem; height: 2rem; margin-bottom: 12px; }
.tt-text { font-size: 2rem; line-height: 3.2rem; word-break: break-all; }
.tt-char { position: relative; white-space: pre-wrap; }
.tt-char.ok { color: var(--tertiaryColor); }
.tt-char.bad { color: #ca4754; text-decoration: underline; }
.tt-caret { position: absolute; left: -1px; top: 0.4rem; width: 2px; height: 2.4rem; background: #e2b714; animation: tt-blink 1s steps(1) infinite; }
.tt-char.active { color: var(--tertiaryColor); text-decoration: underline; }
.tt-echo { color: #e2b714; font-size: 1.3rem; height: 1.8rem; margin-top: 8px; }
.tt-modes { display: flex; gap: 12px; justify-content: center; margin-bottom: 28px; }
.tt-modes button { background: none; border: 0; color: var(--secondaryColor); font: inherit; cursor: pointer; padding: 4px 10px; }
.tt-modes button small { display: block; font-size: 0.7rem; }
.tt-modes button.on { color: #e2b714; }
.tt-input { position: absolute; opacity: 0; pointer-events: none; }
.tt-result { display: flex; flex-wrap: wrap; gap: 28px 48px; justify-content: center; }
.tt-result .big b { font-size: 3.4rem; }
.tt-result b { display: block; font-size: 1.8rem; color: #e2b714; }
.tt-hint { margin-top: 32px; text-align: center; font-size: 0.85rem; }
@keyframes tt-blink { 50% { opacity: 0; } }
</style>
