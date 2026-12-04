<template>
    <nav class="side-buttons" aria-label="Hurtige genveje">
        <a class="side-buttons__link" href="/bliv elev" aria-label="Læs mere om at blive elev">
            <span class="side-buttons__text">Bliv elev</span>
            <span class="side-buttons__arrow" aria-hidden="true">&rsaquo;</span>
        </a>
        <a class="side-buttons__link" href="/besoegsdage" aria-label="Se kommende besøgsdage">
            <span class="side-buttons__text">Besøgsdag</span>
            <span class="side-buttons__arrow" aria-hidden="true">&rsaquo;</span>
        </a>
    </nav>
</template>

<style scoped lang="scss">
.side-buttons{
    position: fixed;
    top: 20%;
    right: 0;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 28px;

    &__link{
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 235px;
        min-height: 110px;
        padding: 20px;
        background-color: purple;
        color: azure;
        font-size: 30px;
        font-weight: 700;
        text-decoration: none;
        text-align: center;


        
    }
}
</style>