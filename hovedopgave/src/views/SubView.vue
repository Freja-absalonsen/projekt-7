<script setup>
import Hero from '../components/sub-page/SubHero.vue'
import About from '../components/sub-page/FoodCommunity.vue'
import Values from '../components/sub-page/WhatWeEat.vue'
import Favorites from '../components/sub-page/StudentFavorites.vue'
import KitchenDuty from '../components/sub-page/KitchenDuty.vue'
import SideButtons from '../components/SideButtons.vue'

/* Hentet inspiration https://nuxtseo.com/learn-seo/vue/mastering-meta/descriptions */
import { useHead } from '@unhead/vue'
useHead({
    title: 'Maden på Broby | Broby Sportsefterskole',
    meta: [{
        name: 'description',
        content: 'Se hvordan vi laver og spiser mad sammen på Broby Sportsefterskole, og find elevernes favoritopskrifter.'
    }]
})
</script>

<template>
    <Hero />
    <About />
    <Values />
    <Favorites />
    <KitchenDuty />
    <SideButtons />
</template>