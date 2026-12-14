<template>
    <div>

        <div v-if="timerStarted && timeLeft > 0">
            <p class="timerCountdown">{{ timeLeft }}</p>
            <div class="card" ref="card">
                <h2>{{ currentQuestion }}</h2>
            </div>

            <div>
                <input placeholder="Answer" required="" type="text" name="answer" class="answerInput"
                    v-model="userAnswer" @keyup.enter="checkAnswer">


                <p>
                    <span class="correct"> Correct: </span> {{ hitCount }} &nbsp;&nbsp;&nbsp;
                    <span class="mistake"> Mistake: </span> {{ errorCount }} 
                </p>

                <p v-if="timeLeft <= 0">Time Up!</p>

            </div>
        </div>
        <!--Showing Results-->
        <div v-else-if="timerStarted && timeLeft <= 0" class="results">
            <blitzResults :hitCount="hitCount" :errorCount="errorCount" :errors="errors" :newRecordAchieved="newRecordAchieved"
                :difficultyRecord="selectedDifficulty === 'easy' ? hitRecord.easy : selectedDifficulty === 'medium' ? hitRecord.medium : selectedDifficulty === 'hard' ? hitRecord.hard : ''" />
        </div>

        <div v-if="timerStarted === false" id="gameSetup">
            <!--Setting answer vector-->
            <h2 v-show="timerStarted === false">Hiragana</h2>

            <button class="btnDifficulty" @click="selectedDifficulty = 'easy'; concatHiraganaList()">Easy</button>
            <button class="btnDifficulty" @click="selectedDifficulty = 'medium'; concatHiraganaList()">Medium</button>
            <button class="btnDifficulty" @click="selectedDifficulty = 'hard'; concatHiraganaList()">Hard</button>

            <!--Showing records-->
            <p v-if="selectedDifficulty === 'easy' && timerStarted === false">Record (Easy): {{ hitRecord.easy }}</p>
            <p v-if="selectedDifficulty === 'medium' && timerStarted === false">Record (Medium): {{ hitRecord.medium }}
            </p>
            <p v-if="selectedDifficulty === 'hard' && timerStarted === false">Record (Hard): {{ hitRecord.hard }}</p>

            <!--Showing game options -->


            <h3 v-show="selectedDifficulty === 'easy'" class="easy">Easy</h3>
            <h3 v-show="selectedDifficulty === 'medium'" class="medium">Medium</h3>
            <h3 v-show="selectedDifficulty === 'hard'" class="hard">Hard</h3>
            <!--Start the Game-->
            <button v-if="selectedDifficulty !== ''" @click="startTimer" class="btnStart">Play</button>

        </div>

    </div>


</template>

<script>
import correctSound from '@/assets/audio/correctSound.wav'
import blitzResults from '@/components/BlitzResults.vue'

export default {
    name: 'HiraganaCards',
    components: {
        blitzResults
    },
    props: {
        soundMuted: {
            type: Boolean,
            default: false,
        }
    },
    data() {
        return {
            hiraganaEasy: [
                { hiragana: 'あ', romaji: 'a' },
                { hiragana: 'い', romaji: 'i' },
                { hiragana: 'う', romaji: 'u' },
                { hiragana: 'え', romaji: 'e' },
                { hiragana: 'お', romaji: 'o' },
                { hiragana: 'か', romaji: 'ka' },
                { hiragana: 'き', romaji: 'ki' },
                { hiragana: 'く', romaji: 'ku' },
                { hiragana: 'け', romaji: 'ke' },
                { hiragana: 'こ', romaji: 'ko' },
                { hiragana: 'さ', romaji: 'sa' },
                { hiragana: 'し', romaji: 'shi' },
                { hiragana: 'す', romaji: 'su' },
                { hiragana: 'せ', romaji: 'se' },
                { hiragana: 'そ', romaji: 'so' },
                { hiragana: 'た', romaji: 'ta' },
                { hiragana: 'ち', romaji: 'chi' },
                { hiragana: 'つ', romaji: 'tsu' },
                { hiragana: 'て', romaji: 'te' },
                { hiragana: 'と', romaji: 'to' },
                { hiragana: 'な', romaji: 'na' },
                { hiragana: 'に', romaji: 'ni' },
                { hiragana: 'ぬ', romaji: 'nu' },
                { hiragana: 'ね', romaji: 'ne' },
                { hiragana: 'の', romaji: 'no' },
                { hiragana: 'は', romaji: 'ha' },
                { hiragana: 'ひ', romaji: 'hi' },
                { hiragana: 'ふ', romaji: 'fu' },
                { hiragana: 'へ', romaji: 'he' },
                { hiragana: 'ほ', romaji: 'ho' },
                { hiragana: 'ま', romaji: 'ma' },
                { hiragana: 'み', romaji: 'mi' },
                { hiragana: 'む', romaji: 'mu' },
                { hiragana: 'め', romaji: 'me' },
                { hiragana: 'も', romaji: 'mo' },
                { hiragana: 'や', romaji: 'ya' },
                { hiragana: 'ゆ', romaji: 'yu' },
                { hiragana: 'よ', romaji: 'yo' },
                { hiragana: 'ら', romaji: 'ra' },
                { hiragana: 'り', romaji: 'ri' },
                { hiragana: 'る', romaji: 'ru' },
                { hiragana: 'れ', romaji: 're' },
                { hiragana: 'ろ', romaji: 'ro' },
                { hiragana: 'わ', romaji: 'wa' },
                { hiragana: 'を', romaji: 'wo' },
                { hiragana: 'ん', romaji: 'n' }
            ],
            hiraganaMedium: [
                { hiragana: 'が', romaji: 'ga' },
                { hiragana: 'ぎ', romaji: 'gi' },
                { hiragana: 'ぐ', romaji: 'gu' },
                { hiragana: 'げ', romaji: 'ge' },
                { hiragana: 'ご', romaji: 'go' },
                { hiragana: 'ざ', romaji: 'za' },
                { hiragana: 'じ', romaji: 'ji' },
                { hiragana: 'ず', romaji: 'zu' },
                { hiragana: 'ぜ', romaji: 'ze' },
                { hiragana: 'ぞ', romaji: 'zo' },
                { hiragana: 'だ', romaji: 'da' },
                { hiragana: 'ぢ', romaji: 'ji' },
                { hiragana: 'づ', romaji: 'zu' },
                { hiragana: 'で', romaji: 'de' },
                { hiragana: 'ど', romaji: 'do' },
                { hiragana: 'ば', romaji: 'ba' },
                { hiragana: 'び', romaji: 'bi' },
                { hiragana: 'ぶ', romaji: 'bu' },
                { hiragana: 'べ', romaji: 'be' },
                { hiragana: 'ぼ', romaji: 'bo' },
                { hiragana: 'ぱ', romaji: 'pa' },
                { hiragana: 'ぴ', romaji: 'pi' },
                { hiragana: 'ぷ', romaji: 'pu' },
                { hiragana: 'ぺ', romaji: 'pe' },
                { hiragana: 'ぽ', romaji: 'po' }
            ], hiraganaHard: [
                { hiragana: 'きゃ', romaji: 'kya' },
                { hiragana: 'きゅ', romaji: 'kyu' },
                { hiragana: 'きょ', romaji: 'kyo' },
                { hiragana: 'しゃ', romaji: 'sha' },
                { hiragana: 'しゅ', romaji: 'shu' },
                { hiragana: 'しょ', romaji: 'sho' },
                { hiragana: 'ちゃ', romaji: 'cha' },
                { hiragana: 'ちゅ', romaji: 'chu' },
                { hiragana: 'ちょ', romaji: 'cho' },
                { hiragana: 'にゃ', romaji: 'nya' },
                { hiragana: 'にゅ', romaji: 'nyu' },
                { hiragana: 'にょ', romaji: 'nyo' },
                { hiragana: 'ひゃ', romaji: 'hya' },
                { hiragana: 'ひゅ', romaji: 'hyu' },
                { hiragana: 'ひょ', romaji: 'hyo' },
                { hiragana: 'みゃ', romaji: 'mya' },
                { hiragana: 'みゅ', romaji: 'myu' },
                { hiragana: 'みょ', romaji: 'myo' },
                { hiragana: 'りゃ', romaji: 'rya' },
                { hiragana: 'りゅ', romaji: 'ryu' },
                { hiragana: 'りょ', romaji: 'ryo' },
                { hiragana: 'ぎゃ', romaji: 'gya' },
                { hiragana: 'ぎゅ', romaji: 'gyu' },
                { hiragana: 'ぎょ', romaji: 'gyo' },
                { hiragana: 'じゃ', romaji: 'ja' },
                { hiragana: 'じゅ', romaji: 'ju' },
                { hiragana: 'じょ', romaji: 'jo' },
                { hiragana: 'びゃ', romaji: 'bya' },
                { hiragana: 'びゅ', romaji: 'byu' },
                { hiragana: 'びょ', romaji: 'byo' },
                { hiragana: 'ぴゃ', romaji: 'pya' },
                { hiragana: 'ぴゅ', romaji: 'pyu' },
                { hiragana: 'ぴょ', romaji: 'pyo' }
            ],
            selectedDifficulty: '',
            hiraganaList: [{ hiragana: '', romaji: '' }],
            currentQuestionIndex: null,
            currentQuestion: '',
            currentAnswer: '',
            userAnswer: '',
            errorCount: 0,
            hitCount: 0,
            errors: [],
            result: '',
            timeLeft: 60,
            timerStarted: false,
            hitRecord: {
                easy: parseInt(localStorage.getItem('hitRecordEasy') || '0'),
                medium: parseInt(localStorage.getItem('hitRecordMedium') || '0'),
                hard: parseInt(localStorage.getItem('hitRecordHard') || '0')
            },
            newRecordAchieved: false
        };
    },
    mounted() {
        this.loadRecords()
        /* this.initQuiz()
        this.displayQuestion() */

    },
    methods: {
        loadRecords() {
            const storedEasyRecord = localStorage.getItem('hitRecordEasy')
            const storedMediumRecord = localStorage.getItem('hitRecordMedium')
            const storedHardRecord = localStorage.getItem('hitRecordHard')
            if (storedEasyRecord !== null) {
                this.hitRecord.easy = parseInt(storedEasyRecord)
            }
            if (storedMediumRecord !== null) {
                this.hitRecord.medium = parseInt(storedMediumRecord)
            }
            if (storedHardRecord != null) {
                this.hitRecord.hard = parseInt(storedHardRecord)
            }
        },
        concatHiraganaList() {
            switch (this.selectedDifficulty) {
                case 'easy':
                    this.hiraganaList = this.hiraganaEasy
                    break
                case 'medium':
                    this.hiraganaList = this.hiraganaEasy.concat(this.hiraganaMedium)
                    break
                case 'hard':
                    this.hiraganaList = this.hiraganaEasy.concat(this.hiraganaMedium, this.hiraganaHard)
                    break
                default:
                    this.hiraganaList = []
                    break
            }
            this.initQuiz()
            this.displayQuestion()
        },
        initQuiz() {
            this.currentQuestionIndex = this.getRandomIndex()
            this.displayQuestion()
        },
        getRandomIndex() {
            let newIndex = Math.floor(Math.random() * this.hiraganaList.length)

            while (newIndex === this.currentQuestionIndex){
                newIndex = Math.floor(Math.random() * this.hiraganaList.length)
            }
            return newIndex
        },
        displayQuestion() {
            this.currentQuestion = this.hiraganaList[this.currentQuestionIndex].hiragana
            this.currentAnswer = this.hiraganaList[this.currentQuestionIndex].romaji
        },
        checkAnswer() {
            //Disable if time is out
            if (this.timeLeft <= 0) {
                this.timerStarted = false
                return
            }

            const correctAnswer = this.hiraganaList[this.currentQuestionIndex].romaji

            if (this.userAnswer.trim().toLowerCase() === correctAnswer) {
                this.result = 'Correct Answer!'
                this.hitCount++
                //Update record for corresponding difficulty
                const currentDifficultyRecord = this.hitRecord[this.selectedDifficulty]
                if (this.hitCount > currentDifficultyRecord) {
                    this.newRecordAchieved = true
                    this.hitRecord[this.selectedDifficulty] = this.hitCount


                    const recordKey = `hitRecord${this.selectedDifficulty.charAt(0).toUpperCase() + this.selectedDifficulty.slice(1)}`
                    localStorage.setItem(recordKey, this.hitRecord[this.selectedDifficulty].toString())
                }

                //Play sound if its not muted
                if (!this.soundMuted) {
                    new Audio(correctSound).play()
                }

                //green card if correct
                if (this.$refs.card !== null && this.$refs.card.classList !== null) {
                    this.$refs.card.classList.add('correct')
                }

                setTimeout(() => {
                    if (this.$refs.card && this.$refs.card.classList) {
                        this.$refs.card.classList.remove('correct')
                    }

                }, 800)

            } else {
                this.result = 'Wrong Answer!'
                this.errorCount++
                this.errors.push({ question: this.currentQuestion, answer: this.currentAnswer })

                //red card if wrong
                if (this.$refs.card && this.$refs.card.classList) {
                    this.$refs.card.classList.add('wrong')
                }

                setTimeout(() => {
                    if (this.$refs.card && this.$refs.card.classList) {
                        this.$refs.card.classList.remove('wrong')
                    }
                }, 800)
            }

            // Prepare for next question
            setTimeout(() => {
                this.result = ''
                this.userAnswer = ''
                this.currentQuestionIndex = this.getRandomIndex()
                this.displayQuestion()
            }, 0)
        },
        startTimer() {
            this.timerStarted = true
            setInterval(() => {
                if (this.timeLeft > 0) {
                    this.timeLeft--
                } else {
                    clearInterval()

                }
            }, 1000)
        }

    }
}
</script>

<style>
.timerCountdown {
    color: var(--tertiaryColor);
    font-size: 22px;
    font-weight: bold;
    margin: 0 0;
}

div.card {
    margin-top: 0%;
    margin-bottom: 0%;
}

.card {
    margin: 0 auto;
    margin-top: 6%;
    margin-bottom: 6%;
    width: 230px;
    height: 300px;
    background: #8cbed0;
    position: relative;
    display: flex;
    place-content: center;
    place-items: center;
    overflow: hidden;
    border-radius: 20px;
}

.card h2 {
    z-index: 1;
    color: var(--primaryColor);
    font-size: 5em;
}

.card::before {
    content: '';
    position: absolute;
    width: 100px;
    background-color: var(--tertiaryColor);
    height: 130%;
    animation: rotBGimg 8s linear infinite;
    transition: all 0.2s linear;
}


@keyframes rotBGimg {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.card::after {
    content: '';
    position: absolute;
    background: var(--tertiaryColor);
    inset: 6px;
    border-radius: 15px;
}

.card.correct {
    background: lightgreen;
}

.card.wrong {
    background: lightcoral;
}

#gameSetup p {
    color: var(--tertiaryColor);
}

.btnDifficulty {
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

.btnDifficulty::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transform: scale(0);
    transition: transform 0.5s ease;
}

.btnDifficulty:hover::after {
    transform: scale(4);
}

.btnDifficulty:hover {
    border-color: var(--tertiaryColor);
    background: var(--secondaryColor);
    color: var(--primaryColor);
}

.btnStart {
    --blue: #8cbed0;
    font-weight: bold;
    font-size: 1.2rem;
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

.btnStart:hover {
    color: #8cbed0;
    box-shadow: inset 0 0 10px #8cbed0, 0 0 9px 3px rgba(27, 110, 253, 0.1);
}

.btnStart:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform .4s ease-in-out;
    background: linear-gradient(to right, transparent 1%, rgba(27, 110, 253, 0.1) 40%, rgba(27, 110, 253, 0.1) 60%, transparent 100%);
}

.btnStart:hover:before {
    transform: translateX(15em);
}


.answerInput {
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
    margin: 2%;
}

.answerInput:focus {
    background-color: #222;
    border: 1.5px solid rgb(189, 189, 189);
}

.answerInput:hover {
    box-shadow: 1px 1px 1px 1px rgb(149, 151, 147),
        -1px -1px 1px 1px rgb(124, 124, 124);
}

.answerInput:hover::placeholder {
    color: #999999;
}

.answerInput::placeholder {
    color: #727272;
}

h3.easy {
    color: lightgreen;
}

h3.medium {
    color: rgb(251, 223, 68);
}

h3.hard {
    color: lightcoral;

}
.correct{
    color: lightgreen;
}
.mistake{
    color: lightcoral;
}
</style>