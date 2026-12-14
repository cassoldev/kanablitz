<template>
  <section class="aboutContainer">
    <h2 class="aboutTitle">About Blitz Kana</h2>

    <div class="aboutGrid">
      <div class="aboutCard">
        <h3>📚 Intuitive Flashcards</h3>
        <p>
          Our website offers an intuitive and user-friendly flashcard system
          designed to help you memorize kanas, vocabulary, and kanji.
        </p>
      </div>

      <div class="aboutCard">
        <h3>⚡ Convenience</h3>
        <p>
          Study anytime, anywhere. No heavy books, no extra costs — just access
          the website and start learning instantly.
        </p>
      </div>

      <div class="aboutCard">
        <h3>⏱️ Flexible Learning</h3>
        <p>
          KanaBlitz lets you learn at your own pace, without deadlines or fixed
          class schedules. You’re in control.
        </p>
      </div>

      <div class="aboutCard">
        <h3>🎯 JLPT Focus</h3>
        <p>
          Although the JLPT does not provide official kanji or vocabulary lists,
          real exam patterns are consistent. We analyze these patterns and
          present the most relevant kanji for each level.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
</script>

<style>
.aboutContainer {
  max-width: 1100px;
  margin: 0 auto;
  padding: 64px 16px;
}

.aboutTitle {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 48px;
  font-weight: 700;
}

.aboutGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.aboutCard {
  background: rgba(255, 255, 255, 0.3);
  padding: 24px;
  border-radius: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.aboutCard:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.aboutCard h3 {
  font-size: 1.2rem;
  margin-bottom: 12px;
}

.aboutCard p {
  line-height: 1.6;
  opacity: 0.9;
}

</style>