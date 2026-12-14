<template>
    <div id="jlptKanjiCards">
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
                    <h1 class="question">{{ currentQuestion }}</h1>
                    <div class="content">
                        <div class="onyomi">
                            <h2>Onyomi</h2>
                            <h2>{{ onyomi }}</h2>
                            <h3>{{ onyomiRomaji }}</h3>
                        </div>
                        <div class="kunyomi">
                            <h2>Kunyomi</h2>
                            <h2>{{ kunyomi }}</h2>
                            <h3>{{ kunyomiRomaji }}</h3>
                        </div>
                    </div>
                    <div class="meaning">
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
    name: 'JlptKanji',
    components: {
        N5Data,
        N4Data,
        N3Data,
        N2Data,
        N1Data
    },
    data() {
        return {
            kanjiDictionary: [],
            currentQuestionIndex: null,
            currentQuestion: '',
            currentAnswer: '',
            userAnswer: '',
            onyomi: '',
            onyomiRomaji: '',
            kunyomi: '',
            kunyomiRomaji: '',
            result: '',
            inputDisabled: false,
            gameMode: '',
        }
    },
    created() {
        this.gameMode = this.$route.params.gameMode;
        console.log('Game mode set to:', this.gameMode);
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
            if (dataComponent && dataComponent[`${this.gameMode.toUpperCase()}KanjiDictionary`]) {
                this.kanjiDictionary = dataComponent[`${this.gameMode.toUpperCase()}KanjiDictionary`];
                console.log(`${this.gameMode.toUpperCase()} Kanji Dictionary loaded:`, this.kanjiDictionary);
                this.initQuiz();
            } else {
                console.error(`${this.gameMode.toUpperCase()}KanjiDictionary not found!`);
            }
        },
        initQuiz() {
            console.log('Initializing quiz for game mode:', this.gameMode);
            if (this.kanjiDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.kanjiDictionary);
            this.displayQuestion();
        },
        getRandomIndex(dictionary) {
            return Math.floor(Math.random() * dictionary.length);
        },
        displayQuestion() {
            console.log('Displaying question for index:', this.currentQuestionIndex);
            if (this.kanjiDictionary.length === 0 || this.currentQuestionIndex === null) {
                console.error("Dictionary is empty or currentQuestionIndex is null.");
                return;
            }
            const currentKanji = this.kanjiDictionary[this.currentQuestionIndex];
            if (currentKanji) {
                this.currentQuestion = currentKanji.kanji;
                this.currentAnswer = currentKanji.meaning;
                this.onyomi = currentKanji.onyomi;
                this.onyomiRomaji = currentKanji.onyomiRomaji;
                this.kunyomi = currentKanji.kunyomi;
                this.kunyomiRomaji = currentKanji.kunyomiRomaji;
            } else {
                console.error("Current kanji is undefined.");
            }
        },
        checkAnswer() {
            console.log('Checking answer:', this.userAnswer);
            if (this.kanjiDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            const currentKanji = this.kanjiDictionary[this.currentQuestionIndex];
            if (!currentKanji) {
                console.error("Current kanji is undefined.");
                return;
            }
            const correctAnswers = currentKanji.meaning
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
            if (this.kanjiDictionary.length === 0) {
                console.error("Dictionary not loaded or empty.");
                return;
            }
            this.currentQuestionIndex = this.getRandomIndex(this.kanjiDictionary);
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
div.cardJlpt {
    margin-top: 2%;
    margin-bottom: 0%;
}

.cardJlpt {
    margin: 0 auto;
    margin-top: 6%;
    margin-bottom: 6%;
    width: 600px;
    height: 450px;
    perspective: 1000px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
}

.card-inner {
    width: 100%;
    height: 100%;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.999s;
}

.cardJlpt.flipped .card-inner {
    transform: rotateY(180deg);
}

.card-front,
.card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 20px;
    box-sizing: border-box;
    overflow: hidden;
}

.card-front {
    background-color: var(--tertiaryColor);
    color: var(--primaryColor);
    font-size: 3rem;
    text-align: center;
    word-break: break-word;
    width: 100%;
    max-width: 100%;
    overflow-wrap: break-word;
}

.card-front h1 {
    box-sizing: border-box;
    display: block;
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal; /* Permitir quebra de linha */
    font-size: 4vw; /* Ajuste inicial da fonte */
    line-height: 1.2em;
    word-break: break-word; /* Quebra de linha nas palavras longas */
    transition: font-size 0.3s;    
}

@media (max-width: 600px) {
    .card-front h1 {
        font-size: 3rem;
    }

    .cardJlpt {
        width: 400px;
        height: 350px;
    }
}


.card-back {
    background-color: var(--tertiaryColor);
    color: var(--primaryColor);
    transform: rotateY(180deg);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 10px;
    box-sizing: border-box;
}

.content {
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 10px;
    box-sizing: border-box;
}

.question {
    margin-top: 0px;
    margin-bottom: 20px;
    font-size: 4em;
}

.onyomi,
.kunyomi {
    width: 48%;
    text-align: center;
    box-sizing: border-box;
}

.meaning {
    text-align: center;
    width: 100%;
    box-sizing: border-box;
}

.cardJlpt h2,
h3 {
    margin: 15px 0;
    padding: 0;
    color: var(--primaryColor);
}

.answerInputJlpt {
    max-width: 190px;
    background-color: #121212;
    border: 0px solid;
    box-shadow: 1px 1px 1px 1px rgb(131, 133, 129),
        -1px -1px 1px 1px rgb(100, 100, 100);
    border-radius: 4px;
    padding: 10px;
    color: whitesmoke;
    caret-color: white;
    outline: none;
    font-size: 16px;
    transition: background-color 0.3s ease;
    margin: 1.5%;
}

.answerInputJlpt:focus {
    background-color: #222;
    border: 1.5px solid rgb(189, 189, 189);
}

.answerInputJlpt:hover {
    box-shadow: 1px 1px 1px 1px rgb(149, 151, 147),
        -1px -1px 1px 1px rgb(124, 124, 124);
}

.answerInputJlpt:hover::placeholder {
    color: #999999;
}

.answerInputJlpt::placeholder {
    color: #727272;
}

.btnNextCard {
    --blue: #8cbed0;
    font-weight: bold;
    font-size: 1.2rem;
    margin-bottom: 2%;
    padding: 0.5em 2.7em;
    letter-spacing: 0.06em;
    position: relative;
    font-family: inherit;
    border-radius: 0.6em;
    overflow: hidden;
    transition: all 0.3s;
    line-height: 1.4em;
    border: 2px solid var(--blue);
    background: linear-gradient(to right, rgba(27, 110, 253, 0.1) 1%, transparent 40%, transparent 60%, rgba(27, 110, 253, 0.1) 100%);
    color: var(--blue);
    box-shadow: inset 0 0 10px rgba(27, 117, 253, 0.4), 0 0 9px 3px rgba(27, 110, 253, 0.1);
}

.btnNextCard:hover {
    color: #8cbed0;
    box-shadow: inset 0 0 10px #8cbed0, 0 0 9px 3px rgba(27, 110, 253, 0.1);
}

.btnNextCard:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform .4s ease-in-out;
    background: linear-gradient(to right, transparent 1%, rgba(27, 110, 253, 0.1) 40%, rgba(27, 110, 253, 0.1) 60%, transparent 100%);
}

.btnNextCard:hover:before {
    transform: translateX(15em);
}

.correct {
    color: lightgreen;
}

.mistake {
    color: lightcoral;
}
</style>
