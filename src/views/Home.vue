<template>
    <div id="home">
        <h2>Blitz</h2>

        <div class="routerLinksContainer">
            <RouterLink to="Blitz/hiragana" class="routerLink">
                HIRAGANA
            </RouterLink>
            <RouterLink to="Blitz/katakana" class="routerLink">
                KATAKANA
            </RouterLink>
        </div>
        
        <h2>JLPT</h2>
        <div class="jlptContainer">
            <p><span class="jlptDiff">(Easiest)</span></p>
            <div class="routerLinksContainer">

                <RouterLink to="Jlpt/n5" class="routerLink">
                    N5
                </RouterLink>
                <RouterLink to="Jlpt/n4" class="routerLink">
                    N4
                </RouterLink>
                <RouterLink to="Jlpt/n3" class="routerLink">
                    N3
                </RouterLink>
                <RouterLink to="Jlpt/n2" class="routerLink">
                    N2
                </RouterLink>
                <RouterLink to="Jlpt/n1" class="routerLink">
                    N1
                </RouterLink>

            </div>
            <p><span class="jlptDiff">(Hardest)</span></p>
        </div>
<!--
        <h2>Type Test</h2>
        <div class="routerLinksContainer">
            <RouterLink to="Typetest" class="routerLink">
                Start
            </RouterLink>
        </div>
-->       
        <br>
        <br>
    </div>
</template>

<script>

</script>

<style>
.routerLinksContainer {
    display: flex;
    justify-content: center;
    width: 100%;
    max-width: 720px;
    margin: 0 auto;
    padding: 0 0;
}

.routerLink {
    color: var(--tertiaryColor);
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 10px;
    font-weight: bold;
}

.routerLink:hover {
    transition: 0.25s;
    background: var(--tertiaryColor);
    color: var(--primaryColor);
}

.jlptDiff {
    color: var(--secondaryColor);
    margin: 0;
}

.jlptContainer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 400px;
    margin: 0 auto;
    padding: 0 16px;
}
</style>