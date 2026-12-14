<template>
    <div id="jlptVocabCards">
        <N5Data ref="n5DataComponent" />
        <N4Data ref="n4DataComponent" />
        <N3Data ref="n3DataComponent" />
        <N2Data ref="n2DataComponent" />
        <N1Data ref="n1DataComponent" />
        <div class="cardJlpt" ref="cardElement">
            <div class="card-inner">
                <div class="card-front">
                    <h1>{{ currentQuestion }}</h1>
                </div>
                <div class="card-back">
                    <div class="content">
                        <div class="vocabularyCard">
                            <h1 class="question">{{ currentQuestion }}</h1>
                            <h2>{{ vocabJp }} </h2>
                            <h2>{{ vocab }}</h2>
                            <h3>{{ type }}</h3>
                        </div>
                    </div>
                    <div class="Meaning">
                        <h2>{{ currentAnswer }}</h2>
                    </div>
                </div>
            </div>
        </div>
        <div>
            <input placeholder="Answer" required="" type="text" name="answer" class="answerInputJlpt"
                v-model="userAnswer" @keyup.enter="checkAnswer" :disabled="inputDisabled">
        </div>
        <div>
            <p>
                <span :class="{ 'correct': result === 'Correct Answer!', 'mistake': result !== 'Correct Answer!' }">
                    {{ result }}
                </span>
            </p>
        </div>

        <div v-if="result">
            <button class="btnNextCard" @click="nextQuestion" :disabled="buttonDisabled">Next Card</button>
        </div>
    </div>
</template>

<script>
import N5Data from '@/components/N5Data.vue'
import N4Data from '@/components/N4Data.vue'
import N3Data from '@/components/N3Data.vue'
import N2Data from '@/components/N2Data.vue'
import N1Data from '@/components/N1Data.vue'

export default {
    name: 'JlptVocab',
    components: {
        N5Data,
        N4Data,
        N3Data,
        N2Data,
        N1Data
    },
    data() {
        return {
            vocabDictionary: [],
            currentQuestionIndex: null,
            currentQuestion: '',
            currentAnswer: '',
            userAnswer: '',
            vocabJp: '',
            vocab: '',
            type: '',
            result: '',
            inputDisabled: false,
            gameMode: ''
        }
    },
    created() {
        this.gameMode = this.$route.params.gameMode;
    },
    mounted() {
        this.loadDictionary();
        this.$nextTick(this.adjustFontSize);
    },
    watch: {
        currentQuestion() {
            this.$nextTick(this.adjustFontSize); // Ajusta o tamanho da fonte quando a pergunta muda
        }
    },
    methods: {
        loadDictionary() {
            let componentRef;
            switch (this.gameMode) {
                case 'n5':
                    componentRef = 'n5DataComponent';
                    break;
                case 'n4':
                    componentRef = 'n4DataComponent';
                    break;
                case 'n3':
                    componentRef = 'n3DataComponent';
                    break;
                case 'n2':
                    componentRef = 'n2DataComponent';
                    break;
                case 'n1':
                    componentRef = 'n1DataComponent';
                    break;
                default:
                    console.error('Invalid game mode:', this.gameMode);
                    return;
            }
            const dataComponent = this.$refs[componentRef];
            if (dataComponent && dataComponent[`${this.gameMode.toUpperCase()}VocabDictionary`]) {
                this.vocabDictionary = dataComponent[`${this.gameMode.toUpperCase()}VocabDictionary`];
                console.log(`${this.gameMode.toUpperCase()} Vocab Dictionary loaded:`, this.vocabDictionary);
                this.initQuiz();
            } else {
                console.error(`${this.gameMode.toUpperCase()}VocabDictionary not found!`);
            }
        },
        adjustFontSize() {
            const cardFrontH1 = this.$refs.cardElement.querySelector('.card-front h1');
            const parentWidth = cardFrontH1.parentElement.offsetWidth;

            // Tamanho inicial da fonte em pixels
            let fontSize = parseInt(window.getComputedStyle(cardFrontH1).fontSize);

            while (cardFrontH1.scrollWidth > parentWidth && fontSize > 0) {
                fontSize--;
                cardFrontH1.style.fontSize = `${fontSize}px`;
            }
        },
        initQuiz() {
            console.log('Initializing quiz for game mode:', this.gameMode);
            if (this.vocabDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.vocabDictionary);
            this.displayQuestion();
        },
        getRandomIndex(dictionary) {
            return Math.floor(Math.random() * dictionary.length);
        },
        displayQuestion() {
            console.log('Displaying question for index:', this.currentQuestionIndex);
            if (this.vocabDictionary.length === 0 || this.currentQuestionIndex === null) {
                console.error("Dictionary is empty or currentQuestionIndex is null.");
                return;
            }
            const currentVocab = this.vocabDictionary[this.currentQuestionIndex];
            if (currentVocab) {
                this.currentQuestion = currentVocab.word;
                this.currentAnswer = currentVocab.meaning;
                this.vocabJp = currentVocab.vocabJp;
                this.vocab = currentVocab.vocab;
                this.type = currentVocab.type;
            } else {
                console.error("Current vocab is undefined.");
            }
        },
        checkAnswer() {
            console.log('Checking answer:', this.userAnswer);
            if (this.vocabDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            const currentVocab = this.vocabDictionary[this.currentQuestionIndex];
            if (!currentVocab) {
                console.error("Current vocab is undefined.");
                return;
            }
            const correctAnswers = currentVocab.meaning
                .toLowerCase().split(/[,;]\s*/).map(answer => answer.trim());

            if (correctAnswers.includes(this.userAnswer.trim().toLowerCase())) {
                this.result = 'Correct Answer!';
                this.inputDisabled = true;
                this.toggleCardFlip();
            } else {
                this.result = 'Wrong Answer!';
                this.inputDisabled = true;
                this.toggleCardFlip();
            }
        },
        nextQuestion() {
            this.result = '';
            this.userAnswer = '';
            if (this.vocabDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.vocabDictionary);
            setTimeout(() => {
                this.displayQuestion();
                this.inputDisabled = false;
            }, 700);
            this.toggleCardFlip();
        },
        toggleCardFlip() {
            const cardElement = this.$refs.cardElement;
            if (cardElement) {
                cardElement.classList.toggle('flipped');
            }
        }
    }
};
</script>

<style>
.vocabularyCard {
    width: 100%;
    text-align: center;
    box-sizing: border-box;
}
</style>
