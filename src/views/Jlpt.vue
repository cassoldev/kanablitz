<template>
    <div class="jlptMode">
        <button class="btnJlptMode" @click="jlptModeSelected = 'kanji';">Kanji</button>
        <button v-show="gameMode != 'n1'" class="btnJlptMode" @click="jlptModeSelected = 'vocab';">Vocabulary</button>
        <button class="btnJlptMode" @click="jlptModeSelected = 'grammar';">Grammar</button>

    </div>
    
    <div>
        <JlptKanji v-show="jlptModeSelected === 'kanji'"/>
        <JlptVocabulary v-show="jlptModeSelected === 'vocab'"/>
        <JlptGrammar v-show="jlptModeSelected === 'grammar'"/>
    </div>
</template>

<script>
import JlptKanji from '@/components/JlptKanji.vue'
import JlptVocabulary from '@/components/JlptVocabulary.vue'
import JlptGrammar from '@/components/JlptGrammar.vue'

export default {
    name: 'Jlpt',
    components: {
        JlptKanji,
        JlptVocabulary,
        JlptGrammar
    },
    data () {
        return {
            gameMode : '',
            jlptModeSelected : ''
        }
    },
    created() {
        this.gameMode = this.$route.params.gameMode;
    },
}
    
</script>

<style>
.btnJlptMode {
    margin: 0 5px;
    padding: 0.5em 2.7em;
    border: 2px solid var(--secondaryColor);
    background-color: var(--primaryColor);
    color: var(--tertiaryColor);
    font-size: 1rem;
    cursor: pointer;
    border-radius: 10px;
    transition: all 0.2s ease;
    outline: none;
    position: relative;
    overflow: hidden;
    font-weight: bold;
}

.btnJlptMode::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform: scale(0);
    transition: transform 0.5s ease;
}

.btnJlptMode:hover::after {
    transform: scale(4);
}

.btnJlptMode:hover {
    border-color: var(--tertiaryColor);
    background: var(--secondaryColor);
    color: var(--primaryColor);
}

.jlptMode {
    margin-top: 25px;
}
</style>