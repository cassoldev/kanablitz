<template>
    <div>

        <h2>Learn Kana</h2>

        <div class="routerLinksContainer">
            <RouterLink to="LearnLesson/hiragana" class="routerLink">
                HIRAGANA
            </RouterLink>
            <RouterLink to="LearnLesson/katakana" class="routerLink">
                KATAKANA
            </RouterLink>
        </div>

        <h2>Learn JLPT</h2>

        <div class="routerLinksContainer">
            <RouterLink to="LearnLesson/jlptN5" class="routerLink">
                N5
            </RouterLink>
             <RouterLink to="LearnLesson/jlptN4" class="routerLink">
                N4
            </RouterLink>
             <RouterLink to="LearnLesson/jlptN3" class="routerLink">
                N3
            </RouterLink>
             <RouterLink to="LearnLesson/jlptN2" class="routerLink">
                N2
            </RouterLink>
             <RouterLink to="LearnLesson/jlptN1" class="routerLink">
                N1
            </RouterLink>
            
        </div>


    </div>
</template>

<script>



export default {
    name: 'Learn',
    components: {
       
    },
    data() {
        return {
            learnMode: ''
        }
    }
}

</script>

<style></style>