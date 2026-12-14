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
            <blitzResults :hitCount="hitCount" :errorCount="errorCount" :errors="errors"
                :newRecordAchieved="newRecordAchieved"
                :difficultyRecord="selectedDifficulty === 'easy' ? hitRecordKatakana.easy : selectedDifficulty === 'medium' ? hitRecordKatakana.medium : selectedDifficulty === 'hard' ? hitRecordKatakana.hard : ''" />
        </div>

        <div v-if="timerStarted === false" id="gameSetup">
            <!--Setting answer vector-->
            <h2 v-show="timerStarted === false">Katakana</h2>

            <button class="btnDifficulty" @click="selectedDifficulty = 'easy'; concatKatakanaList()">Easy</button>
            <button class="btnDifficulty" @click="selectedDifficulty = 'medium'; concatKatakanaList()">Medium</button>
            <button class="btnDifficulty" @click="selectedDifficulty = 'hard'; concatKatakanaList()">Hard</button>

            <!--Showing records-->
            <p v-if="selectedDifficulty === 'easy' && timerStarted === false">Record (Easy): {{ hitRecordKatakana.easy }}</p>
            <p v-if="selectedDifficulty === 'medium' && timerStarted === false">Record (Medium): {{ hitRecordKatakana.medium }}
            </p>
            <p v-if="selectedDifficulty === 'hard' && timerStarted === false">Record (Hard): {{ hitRecordKatakana.hard }}</p>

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
    name: 'KatakanaCards',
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
            katakanaEasy: [
                { katakana: 'ア', romaji: 'a' },
                { katakana: 'イ', romaji: 'i' },
                { katakana: 'ウ', romaji: 'u' },
                { katakana: 'エ', romaji: 'e' },
                { katakana: 'オ', romaji: 'o' },
                { katakana: 'カ', romaji: 'ka' },
                { katakana: 'キ', romaji: 'ki' },
                { katakana: 'ク', romaji: 'ku' },
                { katakana: 'ケ', romaji: 'ke' },
                { katakana: 'コ', romaji: 'ko' },
                { katakana: 'サ', romaji: 'sa' },
                { katakana: 'シ', romaji: 'shi' },
                { katakana: 'ス', romaji: 'su' },
                { katakana: 'セ', romaji: 'se' },
                { katakana: 'ソ', romaji: 'so' },
                { katakana: 'タ', romaji: 'ta' },
                { katakana: 'チ', romaji: 'chi' },
                { katakana: 'ツ', romaji: 'tsu' },
                { katakana: 'テ', romaji: 'te' },
                { katakana: 'ト', romaji: 'to' },
                { katakana: 'ナ', romaji: 'na' },
                { katakana: 'ニ', romaji: 'ni' },
                { katakana: 'ヌ', romaji: 'nu' },
                { katakana: 'ネ', romaji: 'ne' },
                { katakana: 'ノ', romaji: 'no' },
                { katakana: 'ハ', romaji: 'ha' },
                { katakana: 'ヒ', romaji: 'hi' },
                { katakana: 'フ', romaji: 'fu' },
                { katakana: 'ヘ', romaji: 'he' },
                { katakana: 'ホ', romaji: 'ho' },
                { katakana: 'マ', romaji: 'ma' },
                { katakana: 'ミ', romaji: 'mi' },
                { katakana: 'ム', romaji: 'mu' },
                { katakana: 'メ', romaji: 'me' },
                { katakana: 'モ', romaji: 'mo' },
                { katakana: 'ヤ', romaji: 'ya' },
                { katakana: 'ユ', romaji: 'yu' },
                { katakana: 'ヨ', romaji: 'yo' },
                { katakana: 'ラ', romaji: 'ra' },
                { katakana: 'リ', romaji: 'ri' },
                { katakana: 'ル', romaji: 'ru' },
                { katakana: 'レ', romaji: 're' },
                { katakana: 'ロ', romaji: 'ro' },
                { katakana: 'ワ', romaji: 'wa' },
                { katakana: 'ヲ', romaji: 'wo' },
                { katakana: 'ン', romaji: 'n' }
            ],
            katakanaMedium: [
                { katakana: 'ガ', romaji: 'ga' },
                { katakana: 'ギ', romaji: 'gi' },
                { katakana: 'グ', romaji: 'gu' },
                { katakana: 'ゲ', romaji: 'ge' },
                { katakana: 'ゴ', romaji: 'go' },
                { katakana: 'ザ', romaji: 'za' },
                { katakana: 'ジ', romaji: 'ji' },
                { katakana: 'ズ', romaji: 'zu' },
                { katakana: 'ゼ', romaji: 'ze' },
                { katakana: 'ゾ', romaji: 'zo' },
                { katakana: 'ダ', romaji: 'da' },
                { katakana: 'ヂ', romaji: 'ji' },
                { katakana: 'ヅ', romaji: 'zu' },
                { katakana: 'デ', romaji: 'de' },
                { katakana: 'ド', romaji: 'do' },
                { katakana: 'バ', romaji: 'ba' },
                { katakana: 'ビ', romaji: 'bi' },
                { katakana: 'ブ', romaji: 'bu' },
                { katakana: 'ベ', romaji: 'be' },
                { katakana: 'ボ', romaji: 'bo' },
                { katakana: 'パ', romaji: 'pa' },
                { katakana: 'ピ', romaji: 'pi' },
                { katakana: 'プ', romaji: 'pu' },
                { katakana: 'ペ', romaji: 'pe' },
                { katakana: 'ポ', romaji: 'po' }
            ], katakanaHard: [
                { katakana: 'キャ', romaji: 'kya' },
                { katakana: 'キュ', romaji: 'kyu' },
                { katakana: 'キョ', romaji: 'kyo' },
                { katakana: 'シャ', romaji: 'sha' },
                { katakana: 'シュ', romaji: 'shu' },
                { katakana: 'ショ', romaji: 'sho' },
                { katakana: 'チャ', romaji: 'cha' },
                { katakana: 'チュ', romaji: 'chu' },
                { katakana: 'チョ', romaji: 'cho' },
                { katakana: 'ニャ', romaji: 'nya' },
                { katakana: 'ニュ', romaji: 'nyu' },
                { katakana: 'ニョ', romaji: 'nyo' },
                { katakana: 'ヒャ', romaji: 'hya' },
                { katakana: 'ヒュ', romaji: 'hyu' },
                { katakana: 'ヒョ', romaji: 'hyo' },
                { katakana: 'ミャ', romaji: 'mya' },
                { katakana: 'ミュ', romaji: 'myu' },
                { katakana: 'ミョ', romaji: 'myo' },
                { katakana: 'リャ', romaji: 'rya' },
                { katakana: 'リュ', romaji: 'ryu' },
                { katakana: 'リョ', romaji: 'ryo' },
                { katakana: 'ギャ', romaji: 'gya' },
                { katakana: 'ギュ', romaji: 'gyu' },
                { katakana: 'ギョ', romaji: 'gyo' },
                { katakana: 'ジャ', romaji: 'ja' },
                { katakana: 'ジュ', romaji: 'ju' },
                { katakana: 'ジョ', romaji: 'jo' },
                { katakana: 'ビャ', romaji: 'bya' },
                { katakana: 'ビュ', romaji: 'byu' },
                { katakana: 'ビョ', romaji: 'byo' },
                { katakana: 'ピャ', romaji: 'pya' },
                { katakana: 'ピュ', romaji: 'pyu' },
                { katakana: 'ピョ', romaji: 'pyo' }
            ],
            selectedDifficulty: '',
            katakanaList: [{ katakana: '', romaji: '' }],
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
            hitRecordKatakana: {
                easy: parseInt(localStorage.getItem('hitRecordEasyKatakana') || '0'),
                medium: parseInt(localStorage.getItem('hitRecordMediumKatakana') || '0'),
                hard: parseInt(localStorage.getItem('hitRecordHardKatakana') || '0')
            },
            newRecordAchieved: false
        };
    },
    mounted() {
        this.loadRecords()

    },
    methods: {
        loadRecords() {
            const storedEasyRecordKatakana = localStorage.getItem('hitRecordEasyKatakana')
            const storedMediumRecordKatakana = localStorage.getItem('hitRecordMediumKatakana')
            const storedHardRecordKatakana = localStorage.getItem('hitRecordHardKatakana')
            if (storedEasyRecordKatakana !== null) {
                this.hitRecordKatakana.easy = parseInt(storedEasyRecordKatakana)
            }
            if (storedMediumRecordKatakana !== null) {
                this.hitRecordKatakana.medium = parseInt(storedMediumRecordKatakana)
            }
            if (storedHardRecordKatakana != null) {
                this.hitRecordKatakana.hard = parseInt(storedHardRecordKatakana)
            }
        },
        concatKatakanaList() {
            switch (this.selectedDifficulty) {
                case 'easy':
                    this.katakanaList = this.katakanaEasy
                    break
                case 'medium':
                    this.katakanaList = this.katakanaEasy.concat(this.katakanaMedium)
                    break
                case 'hard':
                    this.katakanaList = this.katakanaEasy.concat(this.katakanaMedium, this.katakanaHard)
                    break
                default:
                    this.katakanaList = []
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
            let newIndex = Math.floor(Math.random() * this.katakanaList.length)

            while (newIndex === this.currentQuestionIndex){
                newIndex = Math.floor(Math.random() * this.katakanaList.length)
            }
            return newIndex
        },
        displayQuestion() {
            this.currentQuestion = this.katakanaList[this.currentQuestionIndex].katakana
            this.currentAnswer = this.katakanaList[this.currentQuestionIndex].romaji
        },
        checkAnswer() {
            //Disable if time is out
            if (this.timeLeft <= 0) {
                this.timerStarted = false
                return
            }

            const correctAnswer = this.katakanaList[this.currentQuestionIndex].romaji

            if (this.userAnswer.trim().toLowerCase() === correctAnswer) {
                this.result = 'Correct Answer!'
                this.hitCount++
                //Update record for corresponding difficulty
                const currentDifficultyRecord = this.hitRecordKatakana[this.selectedDifficulty]
                if (this.hitCount > currentDifficultyRecord) {
                    this.newRecordAchieved = true
                    this.hitRecordKatakana[this.selectedDifficulty] = this.hitCount

                    const recordKey = `hitRecord${this.selectedDifficulty.charAt(0).toUpperCase() + this.selectedDifficulty.slice(1)}Katakana`
                    localStorage.setItem(recordKey, this.hitRecordKatakana[this.selectedDifficulty].toString())
       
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

<style></style>