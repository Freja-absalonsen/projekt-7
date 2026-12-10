<script setup>
import { ref } from 'vue'
const open = ref(false)
const playing = ref(false)
</script>

<template>
    <section class="food" aria-labelledby="food-heading">
        <div class="food__video">
            <iframe 
                v-if="playing"
                class="food__video--frame"
                id="intro"
                src="https://www.youtube-nocookie.com/embed/o4-OhEzNoVQ?autoplay=1"
                title="Introfilm om Broby Sportsefterskole" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe> 
            <button
                v-else
                class="food__video--poster"
                type="button"
                aria-label="Afspil video om maden på Broby"
                @click="playing = true">
                <img class="food__video--cover" src="../../assets/img/hvad-vi-spiser.webp" alt="Elever der tager mad fra buffen.">
                <img class="food__video--play" src="../../assets/icon/play-button.svg" alt="Play ikon">
            </button>
        </div>
        <div class="food__text">
            <h2>Hvad spiser vi på Broby?</h2>
            <p>
                God mad er en vigtig del af hverdagen på Broby! Og vi ved godt, at det er lidt sjovere at sætte sig til bords, 
                når der er noget lækkert på menuen. Derfor gør vores køkkenpersonale sig umage for at lave mad, 
                som du faktisk glæder dig til at sætte tænderne i. Vi går op i økologi, grønne retter og masser af variation, 
                så du ikke skal frygte at møde den samme kedelige ret dag efter dag.
            </p>
            <p>
                Og bare rolig, der er også plads til dig, der elsker en god bøf, og dig, der helst holder dig til det veganske. 
                Hver dag får du 3 hovedmåltider og 3 mellemmåltider, så du er godt tanket op fra morgen til aften. 
                Hos os handler det nemlig om, at alle skal kunne gå glade og mætte fra bordet!
            </p>
            <div class="food__accordion">
                <button class="food__accordion-button" :aria-expanded="open" aria-controls="food-menu-panel" @click="open = !open">
                    <p>Se forslag på ugens menu</p>
                    <span class="food__accordion-icon" aria-hidden="true">
                        <img v-show="!open" src="../../assets/icon/accordion-plus.svg" alt="">
                        <img v-show="open" src="../../assets/icon/accordion-minus.svg" alt="">
                    </span>
                </button>
                <div class="food__accordion-panel" :class="{ open }">
                    <div class="food__accordion-content">
                        <a class="food__pdf" href="/ugens_menu.pdf" target="_blank" rel="noopener" aria-label="Se et eksempel på ugens menu som PDF (åbner i en ny fane)">
                            Se et eksempel på ugens menu (PDF)
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>