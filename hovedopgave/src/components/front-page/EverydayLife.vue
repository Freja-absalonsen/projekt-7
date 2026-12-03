<template>
    <section class="life">
        <div class="life__content">
            <h2 class="life__heading">Hverdagen på skolen</h2>
            <p class="life__text">
                Dans, spring og styrketræning? Fodbold, badminton og mountainbike? På Broby Sportsefterskole kan du prøve det hele. 
                Mindst tre dage om ugen dyrker du dine valgfag, og tre gange om året kan du skifte dem ud og starte forfra på nye discipliner.
            </p>
            <button class="life__button">
                <span>Læs mere</span>
            </button>
        </div>
    </section>
</template>

<style scoped lang="scss">
@use '../../style/color' as c;
@use '../../style/font' as f;
    .life{
        padding-bottom: 80px;

        p{
            font-size: f.$font-size-p;
        }
    }

    .life__content{
        padding-bottom: 30px;

    }

    @media (min-width: 900px){
        .life{
            padding-bottom: 4%;
        }

        .life__content{
            padding-bottom: 2%;
        }
    }
</style>
