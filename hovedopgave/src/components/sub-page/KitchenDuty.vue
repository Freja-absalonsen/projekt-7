<script setup>
import { ref } from 'vue'
const playing = ref(false)
</script>

<template>
    <section class="kitchen-duty" aria-label="kitchen-duty-heading">
        <div class="kitchen-duty__content">
        <h2 class="kitchen-duty__heading" id="kitchen-duty-heading">Kom med i køkkenet – køkkentjans</h2>
        <div class="kitchen-duty__video">
            <iframe 
                v-if="playing"
                class="kitchen-duty__video--frame"
                id="intro"
                src="https://www.youtube-nocookie.com/embed/4vxTGDSfsEg?autoplay=1"
                title="Introfilm om Broby Sportsefterskole" 
                aria-label="Video: Video om Broby Sportsefterskoles køkkentjans"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>
            <button
                v-else
                type="button"
                class="kitchen-duty__video--poster" aria-label="Afspil video om køkkentjans"
                @click="playing = true">
                <img class="kitchen-duty__video--cover" src="../../assets/img/kokken-tjans.webp" alt="Tre elever der står side om side og smiler.">
                <img class="kitchen-duty__video--play" src="../../assets/icon/play-button.svg" alt="">
            </button>
        </div> 
            <div class="kitchen-duty__text">
                <p>
                    Har du nogensinde lavet mad til en hel efterskole? På Broby får du chancen for at prøve kræfter med lige netop det. 
                    Her handler det ikke bare om at skrælle kartofler og vaske op, men om at lære noget nyt, tage ansvar og have det sjovt undervejs. 
                    Du er med til at forberede maden og får indblik i, hvor råvarerne kommer fra, og hvorfor vi vælger dem. 
                    Sammen med køkkenpersonalet lærer du om madlavning, bæredygtighed og alt det, der skal til for at få dagens måltider på bordet.
                </p>
                <p>
                    I køkkenet løfter vi i flok, og der er plads til både spørgsmål, grin og nye erfaringer. 
                    Måske opdager du et skjult talent for madlavning, eller måske lærer du bare et par nye tricks i køkkenet.
                </p>
            </div>
            <img class="fruit" src="../../assets/img/landbrugsstyrelsen.webp" alt="Illustration af super Sune og super Signe.">
        </div>
    </section>
</template>