<template>
    <!--N5 Kanji-->
    <div v-if="mode === 'jlptTableN5Kanji'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Kanji</th>
                    <th>Onyomi</th>
                    <th>Onyomi (Romaji)</th>
                    <th>Kunyomi</th>
                    <th>Kunyomi (Romaji)</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in kanjisN5" :key="index">
                    <td class="kanji">{{ item.kanji }}</td>
                    <td>{{ item.onyomi }}</td>
                    <td>{{ item.onyomiRomaji }}</td>
                    <td>{{ item.kunyomi || '-' }}</td>
                    <td>{{ item.kunyomiRomaji || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>
    <!--N5 Vocab-->
    <div v-if="mode === 'jlptTableN5Vocab'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Word</th>
                    <th>JP Vocabulary</th>
                    <th>Vocabulary (Romaji)</th>
                    <th>Type</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in vocabsN5" :key="index">
                    <td class="kanji">{{ item.word }}</td>
                    <td>{{ item.vocabJp }}</td>
                    <td>{{ item.vocab }}</td>
                    <td>{{ item.type || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>
    <!--N5 Grammar-->
    <div v-if="mode === 'jlptTableN5Grammar'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Grammar</th>
                    <th>JP Grammar</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in grammarN5" :key="index">
                    <td>{{ item.grammar }}</td>
                    <td>{{ item.grammarJp }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N4 Kanji-->
    <div v-if="mode === 'jlptTableN4Kanji'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Kanji</th>
                    <th>Onyomi</th>
                    <th>Onyomi (Romaji)</th>
                    <th>Kunyomi</th>
                    <th>Kunyomi (Romaji)</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in kanjisN4" :key="index">
                    <td class="kanji">{{ item.kanji }}</td>
                    <td>{{ item.onyomi }}</td>
                    <td>{{ item.onyomiRomaji }}</td>
                    <td>{{ item.kunyomi || '-' }}</td>
                    <td>{{ item.kunyomiRomaji || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N4 Vocab-->
    <div v-if="mode === 'jlptTableN4Vocab'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Word</th>
                    <th>JP Vocabulary</th>
                    <th>Vocabulary (Romaji)</th>
                    <th>Type</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in vocabsN4" :key="index">
                    <td class="kanji">{{ item.word }}</td>
                    <td>{{ item.vocabJp }}</td>
                    <td>{{ item.vocab }}</td>
                    <td>{{ item.type || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N4 Grammar-->
    <div v-if="mode === 'jlptTableN4Grammar'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Grammar</th>
                    <th>JP Grammar</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in grammarN4" :key="index">
                    <td>{{ item.grammar }}</td>
                    <td>{{ item.grammarJp }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N3 Kanji-->
    <div v-if="mode === 'jlptTableN3Kanji'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Kanji</th>
                    <th>Onyomi</th>
                    <th>Onyomi (Romaji)</th>
                    <th>Kunyomi</th>
                    <th>Kunyomi (Romaji)</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in kanjisN3" :key="index">
                    <td class="kanji">{{ item.kanji }}</td>
                    <td>{{ item.onyomi }}</td>
                    <td>{{ item.onyomiRomaji }}</td>
                    <td>{{ item.kunyomi || '-' }}</td>
                    <td>{{ item.kunyomiRomaji || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N3 Vocab-->
    <div v-if="mode === 'jlptTableN3Vocab'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Word</th>
                    <th>JP Vocabulary</th>
                    <th>Vocabulary (Romaji)</th>
                    <th>Type</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in vocabsN3" :key="index">
                    <td class="kanji">{{ item.word }}</td>
                    <td>{{ item.vocabJp }}</td>
                    <td>{{ item.vocab }}</td>
                    <td>{{ item.type || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N3 Grammar-->
    <div v-if="mode === 'jlptTableN3Grammar'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Grammar</th>
                    <th>JP Grammar</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in grammarN3" :key="index">
                    <td>{{ item.grammar }}</td>
                    <td>{{ item.grammarJp }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N2 Kanji-->
    <div v-if="mode === 'jlptTableN2Kanji'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Kanji</th>
                    <th>Onyomi</th>
                    <th>Onyomi (Romaji)</th>
                    <th>Kunyomi</th>
                    <th>Kunyomi (Romaji)</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in kanjisN2" :key="index">
                    <td class="kanji">{{ item.kanji }}</td>
                    <td>{{ item.onyomi }}</td>
                    <td>{{ item.onyomiRomaji }}</td>
                    <td>{{ item.kunyomi || '-' }}</td>
                    <td>{{ item.kunyomiRomaji || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N2 Vocab-->
    <div v-if="mode === 'jlptTableN2Vocab'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Word</th>
                    <th>JP Vocabulary</th>
                    <th>Vocabulary (Romaji)</th>
                    <th>Type</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in vocabsN2" :key="index">
                    <td class="kanji">{{ item.word }}</td>
                    <td>{{ item.vocabJp }}</td>
                    <td>{{ item.vocab }}</td>
                    <td>{{ item.type || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N2 Grammar-->
    <div v-if="mode === 'jlptTableN2Grammar'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Grammar</th>
                    <th>JP Grammar</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in grammarN2" :key="index">
                    <td>{{ item.grammar }}</td>
                    <td>{{ item.grammarJp }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N1 Kanji-->
    <div v-if="mode === 'jlptTableN1Kanji'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Kanji</th>
                    <th>Onyomi</th>
                    <th>Onyomi (Romaji)</th>
                    <th>Kunyomi</th>
                    <th>Kunyomi (Romaji)</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in kanjisN1" :key="index">
                    <td class="kanji">{{ item.kanji }}</td>
                    <td>{{ item.onyomi }}</td>
                    <td>{{ item.onyomiRomaji }}</td>
                    <td>{{ item.kunyomi || '-' }}</td>
                    <td>{{ item.kunyomiRomaji || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N1 Vocab-->
    <div v-if="mode === 'jlptTableN1Vocab'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Word</th>
                    <th>JP Vocabulary</th>
                    <th>Vocabulary (Romaji)</th>
                    <th>Type</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in vocabsN1" :key="index">
                    <td class="kanji">{{ item.word }}</td>
                    <td>{{ item.vocabJp }}</td>
                    <td>{{ item.vocab }}</td>
                    <td>{{ item.type || '-' }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>

    <!--N1 Grammar-->
    <div v-if="mode === 'jlptTableN1Grammar'" class="jlptTable">
        <table>
            <thead>
                <tr>
                    <th>Grammar</th>
                    <th>JP Grammar</th>
                    <th>Meaning</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in grammarN1" :key="index">
                    <td>{{ item.grammar }}</td>
                    <td>{{ item.grammarJp }}</td>
                    <td>{{ item.meaning }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import N5Data from '@/components/N5Data.vue'
import N4Data from '@/components/N4Data.vue'
import N3Data from '@/components/N3Data.vue'
import N2Data from '@/components/N2Data.vue'
import N1Data from '@/components/N1Data.vue'

export default {
    props: {
        mode: String
    },

    data() {
        return {
            kanjisN5: N5Data.data().N5KanjiDictionary,
            vocabsN5: N5Data.data().N5VocabDictionary,
            grammarN5: N5Data.data().N5GrammarDictionary,
            kanjisN4: N4Data.data().N4KanjiDictionary,
            vocabsN4: N4Data.data().N4VocabDictionary,
            grammarN4: N4Data.data().N4GrammarDictionary,
            kanjisN3: N3Data.data().N3KanjiDictionary,
            vocabsN3: N3Data.data().N3VocabDictionary,
            grammarN3: N3Data.data().N3GrammarDictionary,
            kanjisN2: N2Data.data().N2KanjiDictionary,
            vocabsN2: N2Data.data().N2VocabDictionary,
            grammarN2: N2Data.data().N2GrammarDictionary,
            kanjisN1: N1Data.data().N1KanjiDictionary,
            vocabsN1: N1Data.data().N1VocabDictionary,
            grammarN1: N1Data.data().N1GrammarDictionary
        }
    }
}
</script>

<style>
.jlptTable{
    display: flex;
    justify-content: center;
    background: var(--primaryColor);
}

.jlptTable table {
    width: 100%;
    border-collapse: collapse;
}

.jlptTable th,
.jlptTable td {
    border: 1px solid #ddd;
    padding: 8px;
}

.jlptTable th {
    background: var(--secondaryColor);
    color: var(--tertiaryColor);
    text-align: left;
}

.jlptTable td {
    color: var(--tertiaryColor);
}

.kanji {
    font-size: 1.5rem;
    text-align: center;
}
</style>