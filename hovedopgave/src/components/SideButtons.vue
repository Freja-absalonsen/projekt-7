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
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 150px;
        height: 70px;
        padding: 20px;
        background-color: purple;
        color: azure;
        font-size: 15px;
        font-weight: 700;
        text-decoration: none;
        text-align: center;
        transition: background-color 0.3s ease;
        border: none;
        padding: 15px 30px;
        cursor: pointer;

        &:hover{
            background-color: orange;
        }

        &:hover .side-buttons__arrow{
            display: inline-block;  
            opacity: 1;
            visibility: visible;
            transform: translateX(0) scale(2);
        }
    }

    &__arrow{
        position: absolute;
        right: 15px;
        top: 25%;
        visibility: hidden;
        opacity: 0;
        transform: translateX(-20px) scale(2);
        transition: transform 0.3s ease-out, opacity 0.3s ease-in, visibility 0.3s;
    }
}
</style>