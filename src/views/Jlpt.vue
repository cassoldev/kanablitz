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
.jlptMode {
    margin-top: 25px;
}
</style>