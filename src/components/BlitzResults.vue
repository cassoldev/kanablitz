<template>
    <div>
        <h2>Results</h2>
        <h3 class="record"> <span v-if="newRecordAchieved" style="color: gold;"> NEW! &nbsp; </span> Record: {{ difficultyRecord }}</h3>
        <p>
            <span class="correct"> Correct: </span> {{ hitCount }} &nbsp;&nbsp;&nbsp;
            <span class="mistake"> Mistake: </span> {{ errorCount }}
        </p>

        <div v-if="errors && errors.length > 0" class="errorTable">
            <h2>Mistakes </h2>
            
            <div class="errorWrapper">
                <div v-for="(error, index) in errors" :key="index" class="errorItem">
                    <h2>{{ error.question }}</h2>
                    <h4>{{ error.answer }}</h4>
                </div>
            </div>
   
        </div>
    </div>
</template>

<script>
export default {
    props: {
        hitCount: {
            type: Number,
            required: true
        },
        errorCount: {
            type: Number,
            required: true
        },
        errors: {
            type: Array,
            default: () => []
        },
        difficultyRecord: {
            type: Number,
            required: true
        },
        newRecordAchieved: {
            type: Boolean,
            required: true
        }

    }

}
</script>

<style>
.errorTable {
    margin-top: 20px;
}

.errorWrapper {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.errorWrapper h4 {
    color: var(--secondaryColor);
    font-size: 2em;
}

.errorWrapper h2 {
    display: flex;
    flex-wrap: warp;
    justify-content: center;
    color: var(--primaryColor);
    font-size: 4em;
}

.errorItem {
    width: 200px;
    padding: 3px;
    box-sizing: border-box;
    margin: 3px;
    background-color: var(--tertiaryColor);
    border-radius: 15px;
}

.record{
    color: var(--tertiaryColor);
}

@media (max-width: 768px){
    .errorItem {
        flex: 0 0 50%;
    }
}

</style>