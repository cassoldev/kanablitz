<template>
  <div>

    <!-- HIRAGANA -->
    <div v-if="$route.params.learnMode === 'hiragana'">
      <h2>Hiragana</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('hEasy')">
          Easy
        </button>
        <button class="btnDifficulty" @click="setLearnMode('hMedium')">
          Medium
        </button>
        <button class="btnDifficulty" @click="setLearnMode('hHard')">
          Hard
        </button>
      </div>
      <div id="hiraganaTableLocate">
        <HiraganaTable :mode="learnMode" />
      </div>

    </div>
    <!-- KATAKANA -->
    <div v-if="$route.params.learnMode === 'katakana'">
      <h2>Katakana</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('kEasy')">
          Easy
        </button>
        <button class="btnDifficulty" @click="setLearnMode('kMedium')">
          Medium
        </button>
        <button class="btnDifficulty" @click="setLearnMode('kHard')">
          Hard
        </button>
      </div>
      <div id="katakanaTableLocate">
        <KatakanaTable :mode="learnMode" />
      </div>
    </div>
    <!-- JLPT -->
     <!-- N5 -->
    <div v-if="$route.params.learnMode === 'jlptN5'">
      <h2>JLPT</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN5Kanji')">
          Kanji
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN5Vocab')">
          Vocabulary
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN5Grammar')">
          Grammar
        </button>
      </div>
      <div id="JlptTableLocate">
        <JlptTable :mode="learnMode" />
      </div>

    </div>
    <!-- N4 -->
    <div v-if="$route.params.learnMode === 'jlptN4'">
      <h2>JLPT</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN4Kanji')">
          Kanji
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN4Vocab')">
          Vocabulary
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN4Grammar')">
          Grammar
        </button>
      </div>
      <div id="JlptTableLocate">
        <JlptTable :mode="learnMode" />
      </div>

    </div>
    <!-- N3 -->
    <div v-if="$route.params.learnMode === 'jlptN3'">
      <h2>JLPT</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN3Kanji')">
          Kanji
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN3Vocab')">
          Vocabulary
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN3Grammar')">
          Grammar
        </button>
      </div>
      <div id="JlptTableLocate">
        <JlptTable :mode="learnMode" />
      </div>

    </div>
    <!-- N2 -->
    <div v-if="$route.params.learnMode === 'jlptN2'">
      <h2>JLPT</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN2Kanji')">
          Kanji
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN2Vocab')">
          Vocabulary
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN2Grammar')">
          Grammar
        </button>
      </div>
      <div id="JlptTableLocate">
        <JlptTable :mode="learnMode" />
      </div>

    </div>
    <!-- N1 -->
    <div v-if="$route.params.learnMode === 'jlptN1'">
      <h2>JLPT</h2>
      <div>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN1Kanji')">
          Kanji
        </button>
        <button class="btnDifficulty" @click="setLearnMode('jlptTableN1Grammar')">
          Grammar
        </button>
      </div>
      <div id="JlptTableLocate">
        <JlptTable :mode="learnMode" />
      </div>

    </div>

  </div>
</template>

<script>
import HiraganaTable from '@/components/HiraganaTable.vue'
import KatakanaTable from '@/components/KatakanaTable.vue'
import JlptTable from '@/components/JlptTable.vue';

export default {
  name: 'LearnLesson',
  components: {
    HiraganaTable,
    KatakanaTable,
    JlptTable
  },
  data() {
    return {
      learnMode: ''
    }
  },
  methods: {
    setLearnMode(mode) {
      this.learnMode = mode;
      this.$nextTick(() => {
        this.scrollToHiraganaTable();
        this.scrollToKatakanaTable();
        this.scrollToJlptTable();
      });
    },
    scrollToHiraganaTable() {
      const target = document.getElementById('hiraganaTableLocate');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    scrollToKatakanaTable() {
      const target = document.getElementById('katakanaTableLocate');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    scrollToJlptTable() {
      const target = document.getElementById('JlptTableLocate');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
  },
}

</script>


<style>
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
</style>