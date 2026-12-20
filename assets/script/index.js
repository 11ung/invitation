const { createApp, ref, onUnmounted } = Vue;

createApp({
    setup() {
        const opened = ref(false);
        const open = () => { opened.value = true; };

        const assets = { seal: "/assets/images/seal-10.png" }
        const sealOk = ref(true);

        const params = new URLSearchParams(window.location.search);
        const guestName = ref(params.get('guest') || 'Quý khách');


        const isMusicPlaying = ref(true);

        function toggleMusic() {
            console.log("cc")
            isMusicPlaying.value = !isMusicPlaying.value;
        }


        return { assets, opened, sealOk, isMusicPlaying, guestName, open, toggleMusic };
    }
}).mount('#app');