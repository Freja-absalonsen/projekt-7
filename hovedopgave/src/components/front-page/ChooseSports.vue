<!-- inspiration til style binding: https://www.geeksforgeeks.org/javascript/how-to-bind-the-background-image-in-vuejs/ -->
<!-- inspiration til karussel: https://www.geeksforgeeks.org/javascript/how-to-create-expanding-cards-using-html-css-and-javascript/ -->
<script setup>
import { ref } from 'vue'
import drengefodbold from '../../assets/carousel-boy-soccer.jpg'
import pigefodbold from '../../assets/carousel-girl-soccer.jpg'
import handbold from '../../assets/carousel-handball.jpg'
import dans from '../../assets/carousel-dance.jpg'
import spring from '../../assets/carousel-jump.jpg'
import styrketraening from '../../assets/carousel-weights.jpg'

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
  <section class="sports">
    <h2>Vælg de sportsfag der passer til dig.</h2>

    <div class="sports__content" @mouseleave="activeIndex = null" >
      <div
        v-for="(card, index) in cards"
        class="sports__"
        :class="{ active: index === activeIndex }"
        @mouseenter="activeIndex = index"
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
    </button>
  </section>
</template>

<style scoped lang="scss">
@use '../../style/color' as c;
@use '../../style/font' as f;

// baggrundsstyling: https://www.w3schools.com/css/css3_gradients.asp
.sports {
  padding: 4% 60px 0px;
  background:
    linear-gradient(to left, #FFFFFF 0%, #FFFFFF 70%, transparent 70%, transparent 100%),
    linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 70%, #F1F1F1 70%, #F1F1F1 100%);
  h2{
    font-size: f.$font-size-h2-desktop;
    font-weight: f.$font-weight-semibold;
    padding-top: 2%;
  }
}

.sports__overlay{
    position: absolute;
    inset: 0;
    background-color: rgba(c.$color-senary, 0.2);
}

.sports__content {
  display: flex;
  width: 100%;
  margin: 24px 0;
}

.sports__ {
  position: relative;
  flex: 1 1 0;
  height: 340px;
  background-position: center;
  background-size: cover;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  transition: flex-grow 0.7s ease-out;

  &.active {
    flex-grow: 5;
  }
}

.sports__card {
  position: absolute;
  inset: 0;
  padding: 36px 44px;
  color: c.$color-primary;
  overflow: hidden;

  h3 {
    font-family: f.$font-primary;
    font-weight: f.$font-weight-semibold;
    font-size: f.$font-size-h3;
  }

  .active & {
    background: linear-gradient(to right, rgba(c.$color-senary, 0.80) 10%, rgba(c.$color-senary, 0.30) 60%);
  }
}

.sports__text {
  width: 280px;
  opacity: 0;
  visibility: hidden;

  .active & {
    opacity: 1;
    visibility: visible;
    transition-delay: 0.4s;
  }

  p{
    color: c.$color-primary;
    font-size: f.$font-size-p;
  }

  a {
    color: c.$color-primary;
    font-weight: f.$font-weight-semibold;
    text-decoration: none;
  }
}

.sports__button {
  display: block;
  width: fit-content;
  margin-left: auto;
  margin-right: 8%;
  padding: 15px 30px;
  background-color: c.$color-quinary;
  color: c.$color-primary;
  font-family: f.$font-primary;
  font-size: f.$font-size-p;
  font-weight: f.$font-weight-semibold;
  text-decoration: none;
  border: none;
}

@media (max-width: 768px) {
  .sports__content {
    flex-direction: column;
    height: 720px;
  }

  .sports__ {
    height: auto;
  }

  .sports__card {
    padding: 16px 20px;
  }

  .sports__text {
    width: auto;
    max-width: 280px;
  }
}
</style>