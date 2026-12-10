<!--Inspiration fra sidste eksamensprojekt-->
<!--Samtale med chat: https://chatgpt.com/share/6a15622f-58c8-83eb-b9bd-aff5afed1a52 -->
<!--Inspiration fra w3schools: https://www.w3schools.com/html/html_images_picture.asp -->

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const open = ref(false)
const openItem = ref(null)

const toggle = () => {
  open.value = !open.value
  openItem.value = null
}

const toggleItem = (name) => {
  openItem.value = openItem.value === name ? null : name
}

const scrolled = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="header" :class="{ scrolled }">
    <div class="header__logo">
      <RouterLink :to="{ name: 'home' }">
        <img src="../assets/img/logo.png" alt="Broby Sportsefterskole Logo" height="50" width="auto">
      </RouterLink>
    </div>

    <button
      class="header__button"
      :aria-expanded="open.toString()"
      :aria-label="open ? 'Luk hovedmenu' : 'Åben hovedmenu'"
      aria-controls="header__primary-navigation"
      @click="toggle"
    >
      <span class="header__burger-line" :class="{ open }" aria-hidden="true"></span>
      <span class="header__burger-line" :class="{ open }" aria-hidden="true"></span>
      <span class="header__burger-line" :class="{ open }" aria-hidden="true"></span>
    </button>

    <div class="header__menu-wrapper">
      <nav id="header__primary-navigation" class="header__menu" :class="{ open }" aria-label="Hovednavigation">
        <ul>
          <li @mouseleave="openItem = null">
            <button class="header__item" type="button" :aria-expanded="openItem === 'elev'" @click="toggleItem('elev')">
              Bliv elev
              <picture aria-hidden="true">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'elev' }" class="header__submenu">
              <li class="header__image">
                <img src="../assets/img/megamenu-img.webp" alt="Elever ligger i et fodbold mål og smiler">
              </li>
              <li>
                <span class="header__heading">Nye elever</span>
                <ul>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Ledige pladser</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Brochure</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">En dag på Broby</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Pakkeliste</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Videorundvisning</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Besøgsdage - Få en rundvisning mm.</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Efterskolernes dag - Åbent hus</RouterLink></li>
                </ul>
              </li>
              <li>
                <span class="header__heading">For forældre</span>
                <ul>
                    <li><RouterLink :to="{ name: '' }" @click="toggle">Økonomi</RouterLink></li>
                    <li><RouterLink :to="{ name: '' }" @click="toggle">Ikke "bare" lærere</RouterLink></li>
                    <li><RouterLink :to="{ name: '' }" @click="toggle">Bestyrelse</RouterLink></li>
                    <li><RouterLink :to="{ name: '' }" @click="toggle">Karakterer</RouterLink></li>
                </ul>
              </li>
              <li class="header__cta-list">
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Indmeldelse</RouterLink>
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Book et møde</RouterLink>
              </li>
            </ul>
          </li>

          <li @mouseleave="openItem = null">
            <button class="header__item" :aria-expanded="openItem === 'sport'" @click="toggleItem('sport')">
              Sportsfag
              <picture class="header__icon" aria-hidden="true">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'sport' }" class="header__submenu header__submenu--plain">
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/fodbold.png" alt="En fodbold">
                Drengefodbold
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/fodbold.png" alt="En fodbold">
                Pigefodbold
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/handbold.png" alt="Håndboldspiller">
                Håndbold
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/bike.png" alt="En person der cykler">
                Spinning
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/fitness.png" alt="En person der der løfter vægte">
                Fitness
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/traening.png" alt="En person der tager armbøjninger">
                Styrketræning
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/svomning.png" alt="En person der svømmer">
                Svømning
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/beachvolley.png" alt="En beachvolly">
                Beachvolley
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/surf.png" alt="En person der surfer">
                Surf & Kite
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/gymnastik.png" alt="En person der hænger i ringe">
                Gymnastik
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/bike.png" alt="En person der cykler">
                Mountainbike
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/spring.png" alt="En person der springer">
                Spring
              </RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">
                <img class="header__sport-icon" src="../assets/icon/dans.png" alt="To personer der danser">
                Dans
              </RouterLink></li>
            </ul>
          </li>

          <li @mouseleave="openItem = null">
            <button class="header__item" :aria-expanded="openItem === 'livet'" @click="toggleItem('livet')">
              Livet på Broby
              <picture class="header__icon">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="Pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'livet' }" class="header__submenu">
              <li class="header__image">
                <img src="../assets/img/megamenu-img.webp" alt="Elever der lægger inde i et fodbold mål og er glade">
              </li>
              <li>
                <span class="header__heading">Dagligdagen</span>
                <ul>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Sådan bor vi</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Fritid</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Aftenfester</RouterLink></li>
                  <li><RouterLink :to="{ name: 'food' }" @click="toggle">Maden på Broby</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Ikke "bare" lærere</RouterLink></li>
                </ul>
              </li>
              <li>
                <span class="header__heading">Årets gang</span>
                <ul>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Studieture</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Årets aktiviteter</RouterLink></li>
                </ul>
              </li>
              <li class="header__cta-list">
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Camp</RouterLink>
              </li>
            </ul>
          </li>

          <li @mouseleave="openItem = null">
            <button class="header__item" :aria-expanded="openItem === 'undervisning'" @click="toggleItem('undervisning')">
              Undervisning
              <picture class="header__icon">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="Pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'undervisning' }" class="header__submenu header__submenu--plain">
              <li><RouterLink :to="{ name: '' }" @click="toggle">Valgfag</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Kursusfag</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Fællesfag</RouterLink></li>
            </ul>
          </li>

          <li @mouseleave="openItem = null">
            <button class="header__item" :aria-expanded="openItem === 'skolen'" @click="toggleItem('skolen')">
              Om skolen
              <picture class="header__icon">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="Pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'skolen' }" class="header__submenu">
              <li class="header__image">
                <img src="../assets/img/megamenu-img.webp" alt="Elever der lægger inde i et fodbold mål og er glade">
              </li>
              <li>
                <span class="header__heading">Om Broby Sportsefterskole</span>
                <ul>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Bestyrelse</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Lærerne</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Værdigrundlag</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Vedtægter</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Skolekredsen</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Nyhedsbrev</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Årsplan</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Indholdsplan</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Undervisningsmiljø</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Evaluering</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Fødevarekontrol</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Persondatapolitik</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Politik om brug af sociale medier</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Skoletal</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Trivsels og mobbestrategi</RouterLink></li>
                </ul>
              </li>
              <li>
                <span class="header__heading">Gamle elever</span>
                <ul>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Gammel elevdag</RouterLink></li>
                  <li><RouterLink :to="{ name: '' }" @click="toggle">Elevforeningen</RouterLink></li>
                </ul>
              </li>
              <li class="header__cta-list">
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Tag en rundvisning på skolen</RouterLink>
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Håndbog 26/27</RouterLink>
                <RouterLink class="header__cta" :to="{ name: '' }" @click="toggle">Webshop</RouterLink>
              </li>
            </ul>
          </li>
          <li @mouseleave="openItem = null">
            <button class="header__item" :aria-expanded="openItem === 'kontakt'" @click="toggleItem('kontakt')">
              Kontakt
              <picture class="header__icon">
                <source media="(min-width: 900px)" srcset="../assets/icon/pil.svg">
                <img class="header__icon" src="../assets/icon/arrow.svg" alt="Pil">
              </picture>
            </button>
            <ul :class="{ 'header__submenu--open': openItem === 'kontakt' }" class="header__submenu header__submenu--plain header__submenu--right">
              <li><RouterLink :to="{ name: '' }" @click="toggle">Stillingsopslag</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Lærerne</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Kontor</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Køkken</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Teknisk personale</RouterLink></li>
              <li><RouterLink :to="{ name: '' }" @click="toggle">Presse</RouterLink></li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>