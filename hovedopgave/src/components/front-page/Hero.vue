<!--VI HAR IKKE KODET HELE FORSIDEN, DA DET IKKE HAR VÆRET VORES FOKUS. VI HAR KODET DEN DEL, 
  DER GAV EN VIRKELIGHEDSNÆR OPLEVELSE AF SIDEN, FOR AT FÅ ET SAMMENLIGNELIGT SVAR PÅ BRUGERTESTNE-->

<!--Inspiration til media querie: https://www.w3schools.com/jsref/met_win_matchmedia.asp -->
<script setup>
import { ref } from 'vue'

const mediaQuery = window.matchMedia('(min-width: 900px)')

const isDesktop = ref(mediaQuery.matches)

mediaQuery.addEventListener('change', () => {
    isDesktop.value = mediaQuery.matches
})

const scrollToIntro = () => {
    console.log('klik')
    document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToVisit = () => {
    document.getElementById ('visit-heading')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
    <section class="hero" aria-labelledby="hero-heading">
        <div class="hero__content">
           <video
                v-if="isDesktop"
                class="hero__media"
                src="../../assets//video/hero-video.mp4"
                poster="../../assets/img/hero-mobile.jpg"
                autoplay
                muted
                loop
                playsinline
                aria-hidden="true"
                tabindex="-1"
                >
            </video>
            <img v-else class="hero__media" src="../../assets/img/hero-mobile.jpg" alt="Gruppe drenge, der griner og kigger på et stykke papir">
            <div class="hero__overlay" aria-hidden="true"></div>
            <div class="hero__text">
                <h1>For os, der<br class="hero__text--break"> elsker sport.</h1>
                <button class="hero__button" type="button" @click="scrollToIntro" aria-label="Se vores profilfilm">
                    <img src="../../assets/icon/youtube-play.svg" alt="Youtube ikon" aria-hidden="true">
                    <span>Se vores profilfilm</span>
                </button>
            </div>
            <button v-if="isDesktop" class="hero__link" @click="scrollToVisit" aria-label="Scroll ned til besøgsinformation">
                <img class="hero__arrow" src="../../assets/icon/frontpage-arrow.svg" alt="Pil der peger nedad" aria-hidden="true">
            </button>
        </div>
        <div id="visit-heading" class="hero__box" aria-labelledby="visit-heading">
            <h4>BESØGSAFTEN 9. DECEMBER</h4>
            <h4>TILMELD DIG HER</h4>
        </div>
    </section> 
</template>