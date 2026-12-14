<template>
    <div id="jlptGrammarCards">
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
                        <div class="grammarCard">
                            <h1 class="question">{{ currentQuestion }}</h1>
                            <h2>{{ grammar }}</h2>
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
    name: 'JlptGrammar',
    components: {
        N5Data,
        N4Data,
        N3Data,
        N2Data,
        N1Data
    },
    data() {
        return {
            grammarDictionary: [],
            currentQuestionIndex: null,
            currentQuestion: '',
            currentAnswer: '',
            userAnswer: '',
            grammarJp: '',
            grammar: '',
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
            if (dataComponent && dataComponent[`${this.gameMode.toUpperCase()}GrammarDictionary`]) {
                this.grammarDictionary = dataComponent[`${this.gameMode.toUpperCase()}GrammarDictionary`];
                console.log(`${this.gameMode.toUpperCase()} Grammar Dictionary loaded:`, this.grammarDictionary);
                this.initQuiz();
            } else {
                console.error(`${this.gameMode.toUpperCase()}GrammarDictionary not found!`);
            }
        },
        initQuiz() {
            console.log('Initializing quiz for game mode:', this.gameMode);
            if (this.grammarDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.grammarDictionary);
            this.displayQuestion();
        },
        getRandomIndex(dictionary) {
            return Math.floor(Math.random() * dictionary.length);
        },
        displayQuestion() {
            console.log('Displaying question for index:', this.currentQuestionIndex);
            if (this.grammarDictionary.length === 0 || this.currentQuestionIndex === null) {
                console.error("Dictionary is empty or currentQuestionIndex is null.");
                return;
            }
            const currentGrammar = this.grammarDictionary[this.currentQuestionIndex];
            if (currentGrammar) {
                this.currentQuestion = currentGrammar.grammarJp;
                this.currentAnswer = currentGrammar.meaning;
                this.grammarJp = currentGrammar.grammarJp;
                this.grammar = currentGrammar.grammar;
            } else {
                console.error("Current grammar is undefined.");
            }
        },
        checkAnswer() {
            if (this.grammarDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            const currentGrammar = this.grammarDictionary[this.currentQuestionIndex];
            if (!currentGrammar) {
                console.error("Current grammar is undefined.");
                return;
            }
            const correctAnswers = currentGrammar.meaning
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
            if (this.grammarDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.grammarDictionary);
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
.grammarCard {
    width: 100%;
    text-align: center;
    box-sizing: border-box;
}
</style>
