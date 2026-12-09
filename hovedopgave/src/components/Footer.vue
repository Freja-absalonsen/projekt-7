<script setup>
const onReadMore = () => {
    console.log('Se mere her klikket')
}

</script>

<template>
    <footer class="footer">
        <div class="footer__content">
            
            <section class="footer__column" aria-labelledby="footer-contact-heading">
                <p id="footer-contact-heading" class="footer__heading">Broby Sportsefterskole</p>

                <ul class="footer__contact">
                    <li class="footer__contact-item">
                        <img class="footer__icon" src="../assets/icon/pin.svg" alt="">
                        <a 
                            class="footer__contact-text footer__contact-text-link" 
                            href="https://www.google.com/maps/place/Broby+Sportsefterskole/@55.2503472,10.2209578,17z/data=!3m1!4b1!4m6!3m5!1s0x464cd9e533741701:0x2faf67eaaf784d76!8m2!3d55.2503472!4d10.2209578!16s%2Fg%2F1thq8gf2?entry=ttu&g_ep=EgoyMDI2MTEyMi4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Find Vesterågade 60, 5672 Broby på Google Maps (åbner i nyt vindue)"
                        >
                            <address class="footer__contact-text">Vesterågade 60<br>5672 Broby</address>
                        </a>
                    </li>
                    <li class="footer__contact-item">
                        <img class="footer__icon" src="../assets/icon/mail.svg" alt="">
                        <a class="footer__contact-text footer__contact-text-link" href="mailto:info@brobysportsefterskole.dk" aria-label="Send en e-mail til info@brobysportsefterskole.dk">info@brobysportsefterskole.dk</a>
                    </li>
                    <li class="footer__contact-item">
                        <img class="footer__icon" src="../assets/icon/mobil.svg" alt="Telefon icon">
                        <a class="footer__contact-text footer__contact-text-link" href="tel:+4562631458" aria-label="Ring til +45 62 63 14 58">+45 62 63 14 58</a>
                    </li>
                </ul>

                <ul class="footer__socials" aria-label="Sociale medier">
                    <li class="footer__socials-item">
                        <a class="footer__social-link" href="https://www.facebook.com/Broby.Sportsefterskole" target="_blank" rel="noopener noreferrer" aria-label="Broby Sportsefterskole på Facebook (åbner i nyt vindue)">
                            <img class="footer__social-icon" src="../assets/icon/facebook.svg" alt="Facebook icon">
                        </a>
                    </li>
                    <li class="footer__socials-item">
                        <a class="footer__social-link" href="https://www.youtube.com/user/BrobyVideo" target="_blank" rel="noopener noreferrer" aria-label="Broby Sportsefterskole på Youtube (åbner i nyt vindue)">
                            <img class="footer__social-icon" src="../assets/icon/youtube.svg" alt="Youtube icon">
                        </a>
                    </li>
                    <li class="footer__socials-item">
                        <a class="footer__social-link" href="https://www.instagram.com/BrobySportsefterskole" target="_blank" rel="noopener noreferrer" aria-label="Broby Sportsefterskole på Instagram (åbner i nyt vindue)">
                            <img class="footer__social-icon" src="../assets/icon/instagram.svg" alt="Instagram icon">
                        </a>
                    </li>
                    <li class="footer__socials-item">
                        <a class="footer__social-link" href="https://www.tiktok.com/@brobysportsefterskole" target="_blank" rel="noopener noreferrer" aria-label="Broby Sportsefterskole på Tiktok (åbner i nyt vindue)">
                            <img class="footer__social-icon" src="../assets/icon/tiktok.svg" alt="Tiktok icon">
                        </a>
                    </li>
                </ul>
            </section>

            
            <nav class="footer__column" aria-labelledby="footer-link-heading">
                <p id="footer-link-heading" class="footer__heading">Link</p>
                <ul class="footer__links">
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Om skolen</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Presse</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Gamle elever</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Livet på Broby</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Sportsfag</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Ny elev</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Kontakt</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Infoskærme</button></li>
                    <li class="footer__links-item"><button type="button" class="footer__link" @click="onReadMore">Handelsbetingelser</button></li>
                    <li class="footer__links-item">
                        <a class="footer__link footer__link--external" href="https://broby.viggo.dk/Basic/Account/Login?returnUrl=%2F" target="_blank" rel="noopener noreferrer" aria-label="Gå til Viggo (åbner i nyt vindue)">Gå til Viggo</a>
                    </li>
                </ul>
            </nav>

           
            <section class="footer__column footer__column--about" aria-labelledby="footer-about-heading">
                <RouterLink class="footer__logo" :to="{name: 'home'}" aria-label="Broby Sportsefterskole - gå til forside">
                    <img class="footer__logo-image" src="../assets/img/logo.png" alt="Broby Sportsefterskole logo">
                </RouterLink>

                <p id="footer-about-heading" class="footer__heading">Efterskolen med muligheder</p>
                <p class="footer__text">Vi vil være en efterskole, der giver dig rigtig mange muligheder for at vælge mellem vores mange valgfag. Du har mulighed for at vælge mindst tre forskellige valgfag om ugen.
                    <button type="button" class="footer__text-link" @click="onReadMore">Fodbold</button>, <button type="button" class="footer__text-link" @click="onReadMore">spring</button>, <button type="button" class="footer__text-link" @click="onReadMore">pigefodbold</button>, <button type="button" class="footer__text-link" @click="onReadMore">batminton</button>,
                    <button type="button" class="footer__text-link" @click="onReadMore">beachvolly</button>, <button type="button" class="footer__text-link" @click="onReadMore">dans</button>, <button type="button" class="footer__text-link" @click="onReadMore">madlavning</button>, <button type="button" class="footer__text-link" @click="onReadMore">fitness</button>, 
                    <button type="button" class="footer__text-link" @click="onReadMore">håndbold</button>, <button type="button" class="footer__text-link" @click="onReadMore">løb</button>, <button type="button" class="footer__text-link" @click="onReadMore">kajak</button>, <button type="button" class="footer__text-link" @click="onReadMore">surf</button>, 
                    <button type="button" class="footer__text-link" @click="onReadMore">mountainbike</button>, <button type="button" class="footer__text-link" @click="onReadMore">musik</button>, <button type="button" class="footer__text-link" @click="onReadMore">crossfit</button>, <button type="button" class="footer__text-link" @click="onReadMore">spinning</button>, 
                    <button type="button" class="footer__text-link" @click="onReadMore">styrketræning</button> og <button type="button" class="footer__text-link" @click="onReadMore">svømning</button>.
                </p>
                <p class="footer__text">Er du sporty og vil have mange valg, så er Broby Sportsefterskole lige dig.</p>
                <img class="footer__script" src="../assets/img/footer-broby.webp" alt="Vi ses på Broby">
            </section>
        </div>

        <div class="footer__bottom">
            <p class="footer__copyright">Copyright © Broby sportsefterskole | Designet af Powerpuff </p>
            <img class="footer__payments" src="../assets/img/footer-cards.webp" alt="Vi modtager Dankort, Visa, Mastercard og Maestro">

        </div>

    </footer>
</template>