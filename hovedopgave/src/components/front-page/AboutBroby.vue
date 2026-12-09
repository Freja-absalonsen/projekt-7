<!-- Hentet inspiration https://www.w3schools.com/howto/howto_js_accordion.asp -->

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router'

import plusIcon from '../../assets/icon/accordion-plus.svg'
import minusIcon from '../../assets/icon/accordion-minus.svg'

const openItem = ref(null)

const accordionItems =[
    {
        title: 'Faciliteter',
        content: 'Vores lokaler er lyse og rummelige, og vi bruger selvfølgelig digitale tavler til at fange vores elevers interesse for de boglige fag.'
    },
    {
        title: 'Sådan bor vi',
        content: 'Du deler værelse med højst tre andre elever, og de har selvfølgelig samme køn som dig selv. Hvis kemien mangler, skifter vi værelseskammerater, som slanger skifter ham. To gange om året får du mulighed for at hoppe over i en anden seng og hviske dine hemmeligheder til en ny værelseskammerat. Ingen bliver overladt til sig selv, når vi skifter værelseskammerater.'
    },
    {
        title: 'En dag på Broby',
        content: 'Du kan ikke gemme dig under fjerene hele formiddagen. Vi finder træningstøjet frem, før klokken slår syv og går sammen i al slags vejr. Morgenuft er en tradition, de fleste elever lærer at holde af. Vinden blæser liv i dine trætte øjne og forbereder hjernecellerne på dagens kamp.'
    },
    {
        title: 'Maden på Broby',
        content: 'På Broby er mad mere end bare noget, vi spiser. Det er også en vigtig del af fællesskabet, hvor vi samles om gode måltider og hyggelige snakke. I køkkenet får du mulighed for at være med, lære nyt og opleve glæden ved at lave mad sammen med andre.',
        link: '/maden'
    }
]

function toggleAccordion(index){
    openItem.value = openItem.value === index ? null : index
}

const playing = ref(false)

const onReadMore = () => {
    console.log('Se mere her klikket')
}

</script>

<template>
   <section class="broby-section" aria-label="Information om Broby Sportsefterskole">
    <div class="broby-section__content">
        <h2 class="broby-section__heading">Broby Sportsefterskole</h2>
        <div class="broby-section__accordion">
            <div class="broby-section__accordion-item" v-for="(item, index) in accordionItems" :key="item.title">
                <button :id="`broby-button-${index}`" class="broby-section__accordion-button" :aria-expanded="openItem === index" :aria-controls="`broby-panel-${index}`" @click="toggleAccordion(index)">
                    <span>{{ item.title }}</span>
                    <img class="broby-section__icon" :src="openItem === index ? minusIcon : plusIcon" alt="Plus og minus ikon" aria-hidden="true">
                </button>

                <div :id="`broby-panel-${index}`" class="broby-section__accordion-panel" role="region" :aria-labelledby="`broby-button-${index}`" v-show="openItem === index">
                    <p>{{ item.content }}</p>
                    <RouterLink v-if="item.link" :to="item.link" class="broby-section__read-more">Se mere her</RouterLink>
                    <button v-else type="button" class="broby-section__read-more" @click="onReadMore">Se mere her</button>
                </div>

            </div>
        </div>

        <div class="broby-section__video">
            <h3 class="broby-section__video-heading">Se vores introfilm</h3>

            <div class="broby-section__video-wrapper">
                <iframe 
                    v-if="playing"
                    class="broby-section__video--frame"
                    id="intro"
                    src="https://www.youtube.com/embed/3oM8RSk_vS4?autoplay=1&start=2"
                    title="Introfilm om Broby Sportsefterskole" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen
                    loading="lazy">
                </iframe> 
                <button
                    v-else
                    type="button"
                    class="broby-section__video--poster"
                    aria-label="Afspil introfilm"
                    @click="playing = true">
                    <img class="broby-section__video--cover" src="../../assets/img/appel.webp" alt="">
                    <img class="broby-section__video--play" src="../../assets/icon/play-button.svg" alt="">
                </button>
            </div>

        </div>

    </div>

    <div class="broby-section__image">
        <img src="../../assets/img/forside-fodbold.webp" alt="To piger jagter en bold til fodboldtræning">
    </div>

   </section>



</template>