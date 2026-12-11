<!-- Hentet inspiration fra  https://www.w3schools.com/howto/howto_js_slideshow.asp og 
 https://www.w3schools.com/howto/howto_js_accordion.asp og https://www.w3schools.com/jsref/event_touchstart.asp -->
<script setup>
import {ref} from 'vue'

import aebleImg from '../../assets/img/appel.webp'
import cookiesImg from '../../assets/img/cookies.webp'
import burgerImg from '../../assets/img/flaskestegssandwich.webp'

const recipes = [
    {
    title: 'Chokolade cookies',
    image: cookiesImg,
    imageAlt:'Cookies med chokoladestykker der ligger på en rist',
    ingredients:[
        '150 g smør, stuetemperatur',
        '100 g sukker',
        '100 g brun farin',
        '1 æg',
        '200 g hvedemel',
        '1/2 tsk bagepulver',
        '1 tsk vaniljesukker',
        '1/2 tsk flagesalt',
        '100 g mørk chokolade'
    ],
    steps: [
        'Pisk smør, sukker og farin, til det er luftigt, og pisk derefter ægget i.',
        'Bland hvedemel, bagepulver, vaniljesukker og salt sammen, sigt det i dejen og rør det godt sammen.',
        'Hak chokoladen groft og vend den i dejen.',
        'Form dejen til kugler og placer dem på en bageplade med bagepapir.',
        'Bag cookies ved 180 grader i ca. 10-12 minutter.',
        'Lad cookies køle af på en rist.'
    ]
    },
    {
    title: 'Kandiserede æbler med kokos',
    image: aebleImg,
    imageAlt:'Æbler på pinde der er ved at blive kandiserede',
    ingredients:[
        '6 faste røde æbler',
        '6 træpinde',
        '250 g sukker',
        '1 dl vand',
        '2 spsk glukosesirup',
        'Evt. rød frugtfarve',
        'Ca. 35-75 g kokosmel'
    ],
    steps: [
        'Vask æblerne, fjern stilk og blomst, og tør dem helt. Stik en pind godt ind i hvert æble.',
        'Kom sukker, vand og glukosesirup i en gryde. Varm op og rør, til sukkeret er opløst.',
        'Lad det koge ved middelvarme til ca. 150-152 grader. Rør evt. rød farve i til sidst.',
        'Vip gryden let, og dyp hvert æble i den varme masse, så det dækkes jævnt. Drys straks med kokosmel, før lagen stivner.',
        'Sæt æblerne på en plade med bagepapir, til overtrækket er helt hårdt.',
        'Spis dem helst samme dag - de bliver hurtigt bløde i køleskabet.'
    ]
    },
    {
    title: 'Flæskestegssandwich',
    image:burgerImg,
    imageAlt:'Flæskestegssandwich',
    ingredients:[
        '8 skiver flæskesteg med sprøde svær (ca. 800g tilberedet steg)',
        '4 burger- eller sandwichboller',
        '200 g rødkål (lunet)',
        '1-2 æbler i tynde skiver',
        '100 g syltede agurker eller agurkesalat',
        'Sennepsmayonnaise',
        'Salatblade'
    ],
    steps: [
        'Varm flæskestegen forsigtigt i ovn, på pande eller i airfryer, så sværene forbliver sprøde.',
        'Lun rødkålen og varm/rist de flækkede boller',
        'Skær æbler og syltede agurker i skiver.',
        'Smør bollehalvdele med sennepsmayonnaise.',
        'Læg salat, 2 skiver flæskesteg, lun rødkål, æble og syltede agurker på bunden, og læg topbollen på.',
        'Server straks.'
    ]
    },
]

const currentIndex = ref(0)
const isExpanded = ref(false)

const currentRecipe = () => recipes[currentIndex.value]

function nextRecipe(){
    currentIndex.value = 
        (currentIndex.value + 1) % recipes.length
    isExpanded.value = false
}

function previousRecipe(){
    currentIndex.value = 
        (currentIndex.value - 1 + recipes.length) % recipes.length
    isExpanded.value = false
}

function goToRecipe(index){
    currentIndex.value = index
    isExpanded.value = false
}

function toggleAccordion(){
    isExpanded.value = !isExpanded.value
}

let touchStartX = 0
let touchStartY = 0

function onTouchStart(event){
    touchStartX = event.changedTouches[0].clientX
    touchStartY = event.changedTouches[0].clientY
}

function onTouchEnd(event){
    const diffX = event.changedTouches[0].clientX - touchStartX
    const diffY = event.changedTouches[0].clientY - touchStartY
    
    if (Math.abs(diffX) < 50 || Math.abs(diffX) < Math.abs(diffY)) return
    
    if (diffX < 0){
        nextRecipe()
    } else {
        previousRecipe()
    }
}

</script>

<template>
    <section class="recipe-carousel" aria-labelledby="recipes-heading" aria-roledescription="karrusel">
        <h2 class="recipe-carousel__heading">Elevernes favoritter</h2>
        <div class="recipe-carousel__card">
            <div class="recipe-carousel__slide" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" aria-live="polite">
                <div class="recipe-card" role="group" aria-roledescription="slide" :aria-label="`${currentIndex + 1} af ${recipes.length}`">
                    <div class="recipe-card__media">
                        <img class="recipe-card__image" :src="currentRecipe().image" :alt="currentRecipe().imageAlt">
                    </div>

                    <div class="recipe-card__content">
                        <h3 class="recipe-card__title">{{ currentRecipe().title }}</h3>
                        
                        <div class="recipe-card__preview" :id="`recipe-panel-${currentIndex}`">
                            <section class="recipe-card__ingredients">
                                <h4 class="recipe-card__subtitle">Ingredienser</h4>
                                <ul class="recipe-card__list">
                                    <li v-for="ingredient in currentRecipe().ingredients.slice(0, isExpanded ? currentRecipe().ingredients.length : 4)" :key="ingredient">{{ ingredient }}</li>
                                </ul>
                                <span v-if="!isExpanded" class="recipe-card__ellipsis" aria-hidden="true">...</span>
                            </section>

                            <section class="recipe-card__method">
                                <h4 class="recipe-card__subtitle">Fremgangsmåde</h4>
                                <ol class="recipe-card__list">
                                    <li v-for="(step, index) in currentRecipe().steps.slice(0, isExpanded ? currentRecipe().steps.length : 3)" :key="index">{{ step }}</li>
                                </ol>
                                <span v-if="!isExpanded" class="recipe-card__ellipsis" aria-hidden="true">...</span>
                            </section>
                        </div>

                        <button class="recipe-card__toggle" type="button" :aria-expanded="isExpanded" :aria-controls="`recipe-panel-${currentIndex}`" @click="toggleAccordion">{{ isExpanded ? 'Vis mindre' : 'Se hele opskriften' }}</button>
                    </div>
                </div>
            </div>

            <div class="recipe-carousel__controls" role="group" aria-label="Naviger mellem opskrifter">
                <button class="recipe-carousel__arrow recipe-carousel__arrow--prev" type="button" aria-label="Vis forrige opskrift" @click="previousRecipe">
                    <span aria-hidden="true">&lsaquo;</span>
                </button>
                <button class="recipe-carousel__arrow recipe-carousel__arrow--next" type="button" aria-label="Vis næste opskrift" @click="nextRecipe">
                    <span aria-hidden="true">&rsaquo;</span>
                </button>
            </div>
        </div>
        <div class="recipe-carousel__indicators" role="group" aria-label="Vælg opskrift">
            <button 
                v-for="(recipe, index) in recipes" 
                :key="recipe.title"
                class="recipe-carousel__indicator"
                :class="{'recipe-carousel__indicator--active': currentIndex === index}"
                type="button"
                :aria-label="`Vis ${recipe.title}`"
                :aria-current="currentIndex === index ? 'true' : undefined"
                @click="goToRecipe(index)">
            </button>
        </div>

    </section>
</template>

