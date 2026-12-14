<template>
    <div class="typetest" @click="focus">
        <N5Data ref="n5" /><N4Data ref="n4" /><N3Data ref="n3" /><N2Data ref="n2" /><N1Data ref="n1" />

        <div v-if="!finished" class="tt-stats">{{ started ? kpm : '' }}&nbsp;</div>

        <div v-if="!finished" class="tt-text">
            <span v-for="(ch, i) in target" :key="i" class="tt-char" :class="charClass(i)">
                <i v-if="i === typed.length" class="tt-caret"></i>{{ ch }}
            </span>
            <span v-if="pending" class="tt-pending">{{ pending }}</span>
        </div>

        <div v-else class="tt-result">
            <div><b>{{ kpm }}</b><small>kana/min</small></div>
            <div><b>{{ accuracy }}%</b><small>precisão</small></div>
            <div><b>{{ seconds }}s</b><small>tempo</small></div>
        </div>

        <input ref="input" class="tt-input" type="text" autocomplete="off" autocapitalize="off"
            spellcheck="false" :value="raw" @input="onInput" @keydown.tab.prevent="reset" @keydown.enter="finished && reset()">
        <p class="tt-hint">tab = novo texto · digite em romaji</p>
    </div>
</template>

<script>
import N5Data from '@/components/N5Data.vue'
import N4Data from '@/components/N4Data.vue'
import N3Data from '@/components/N3Data.vue'
import N2Data from '@/components/N2Data.vue'
import N1Data from '@/components/N1Data.vue'

const WORDS = 25;

// shortcut: the map has no っ, ー, ぢ/づ, nor "ん + vowel", so words needing them are filtered out
const typeable = w => /^[ぁ-ゖ]+$/.test(w) && !/[っーぢづぁぃぅぇぉ]|ん[あいうえお]/.test(w);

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
        if (!/[a-z]/.test(c)) { out += buf + c; buf = ''; continue; }
        buf += c;
        // "n" already became ん, so a vowel right after it turns it into な/に/ぬ/ね/の
        if (buf === c && out.endsWith('ん') && hiraganaMap['ん' + c]) { out = out.slice(0, -1) + hiraganaMap['ん' + c]; buf = ''; continue; }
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
        return { now: Date.now(), target: '', raw: '', pool: [], started: 0, ended: 0, keys: 0, errors: 0 };
    },
    computed: {
        // trailing latin letters are romaji still being typed, not errors
        typed() { return this.raw.replace(/[a-z]+$/i, ''); },
        pending() { return this.raw.slice(this.typed.length); },
        finished() { return !!this.ended; },
        seconds() { return (((this.ended || Date.now()) - this.started) / 1000).toFixed(1); },
        kpm() {
            const min = ((this.ended || this.now) - this.started) / 60000;
            return min > 0 ? Math.round(this.typed.length / min) : 0;
        },
        accuracy() { return this.keys ? Math.round((1 - this.errors / this.keys) * 100) : 100; }
    },
    mounted() {
        this.pool = ['n5', 'n4', 'n3', 'n2', 'n1'].flatMap(n => this.$refs[n][n.toUpperCase() + 'VocabDictionary'])
            .map(v => v.vocabJp || v.word)
            .filter(typeable);
        this.reset();
        this.timer = setInterval(() => { this.now = Date.now(); }, 250);
    },
    beforeUnmount() { clearInterval(this.timer); },
    methods: {
        focus() { this.$refs.input.focus(); },
        reset() {
            const words = [];
            while (words.length < WORDS) words.push(this.pool[Math.floor(Math.random() * this.pool.length)]);
            Object.assign(this, { target: words.join(' '), raw: '', started: 0, ended: 0, keys: 0, errors: 0 });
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
                if (this.typed[this.typed.length - 1] !== this.target[this.typed.length - 1]) this.errors++;
            }
            if (this.typed.length >= this.target.length) this.ended = Date.now();
        },
        charClass(i) {
            if (i >= this.typed.length) return '';
            return this.typed[i] === this.target[i] ? 'ok' : 'bad';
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
.tt-pending { color: #e2b714; font-size: 1.2rem; vertical-align: middle; }
.tt-input { position: absolute; opacity: 0; pointer-events: none; }
.tt-result { display: flex; gap: 48px; justify-content: center; }
.tt-result b { display: block; font-size: 3rem; color: #e2b714; }
.tt-hint { margin-top: 32px; text-align: center; font-size: 0.85rem; }
@keyframes tt-blink { 50% { opacity: 0; } }
</style>
