<!-- inspiration til style binding: https://www.geeksforgeeks.org/javascript/how-to-bind-the-background-image-in-vuejs/ -->
<!-- inspiration til karussel: https://www.geeksforgeeks.org/javascript/how-to-create-expanding-cards-using-html-css-and-javascript/ -->
<script setup>
import { ref } from 'vue'
import drengefodbold from '../../assets/img/carousel-boy-soccer.jpg'
import pigefodbold from '../../assets/img/carousel-girl-soccer.jpg'
import handbold from '../../assets/img/carousel-handball.jpg'
import dans from '../../assets/img/carousel-dance.jpg'
import spring from '../../assets/img/carousel-jump.jpg'
import styrketraening from '../../assets/img/carousel-weights.jpg'

const cards = [
    { 
        title: 'Drengefodbold', 
        text: 'Sammenholdet er noget af det vigtigste for os. Vi tror på, at kun den stærkeste holdånd skaber et vinderhold.', 
        image: drengefodbold, 
    },
    { 
        title: 'Pigefodbold', 
        text: 'Er du glad for holdsport, vil du have forbedret konditionen eller mestrer du allerede de glidende tacklinger?', 
        image: pigefodbold, 
    },
    { 
        title: 'Håndbold', 
        text: 'Håndbold på Broby Sportsefterskole er hopskud, harpiks og holdånd. Du får lov til at smadre bolden mod dine modstandere.', 
        image: handbold, 
    },
    { 
        title: 'Dans', 
        text: 'Kan du lide at vride dig som Usher eller Beyonce, mens du lærer gadedansens gådefulde sprog?', 
        image: dans, 
    },
    { 
        title: 'Spring', 
        text: 'Dyrk springgymnastik på Broby Sportsefterskole. Fyr op for brændstoffet og mærk vægtløsheden, mens din krop skærer gennem luften som en rumraket i rasende fart.', 
        image: spring, 
    },
    { 
        title: 'Styrketræning', 
        text: 'En god grundform er nødvendig for at opnå gode resultater i dine øvrige valgfag. I styrketræning arbejder vi med din styrke og smidighed.', 
        image: styrketraening, 
    },
]

const activeIndex = ref(null)
</script>

<template>
  <section class="sports" @touchstart="activeIndex = null">
    <h2>Vælg de sportsfag der passer til dig.</h2>

    <div class="sports__content" @mouseleave="activeIndex = null" >
      <div
        v-for="(card, index) in cards"
        class="sports__"
        :class="{ active: index === activeIndex }"
        @mouseenter="activeIndex = index"
        @touchstart.stop="activeIndex = index"
        :style="{ backgroundImage: `url(${card.image})` }"
      >
        <div class="sports__overlay"></div>
        <div class="sports__card">
          <h3>{{ card.title }}</h3>
          <div class="sports__text">
            <p>{{ card.text }}</p>
            <a>Se mere</a>
          </div>
        </div>
      </div>
    </div>

    <button class="sports__button">
      <span>Se alle vores sportsfag</span>
      <span class="sports__button--arrow">&rsaquo;</span>
    </button>
  </section>
</template>