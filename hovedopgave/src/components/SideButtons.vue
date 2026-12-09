<script setup>
const onBlivElev = () => {
    console.log('Bliv elev klikket')
}

const onBesoegsdag = () => {
    console.log('Besøgsdag klikket')
}
</script>

<template>
    <nav class="side-buttons" aria-label="Hurtige genveje">
        <button class="side-buttons__link" @click="onBlivElev">
            <span class="side-buttons__text">Bliv elev</span>
            <span class="side-buttons__arrow" aria-hidden="true">&rsaquo;</span>
        </button>
        <button class="side-buttons__link" @click="onBesoegsdag">
            <span class="side-buttons__text">Besøgsdag</span>
            <span class="side-buttons__arrow" aria-hidden="true">&rsaquo;</span>
        </button>
    </nav>
</template>
