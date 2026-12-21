const tx = document.getElementById('inp');
const but = document.getElementById('fa');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

but.addEventListener('click', async () => {
    if (tx.value.toUpperCase() === "JERED") {
        await tx.animate(
            [{opacity:1},{opacity:0}], {duration: 400, easing: 'linear', fill: 'forwards'}
        ).finished;
        tx.value = "COVENANT OF THE UNBROKEN ROAD AND THE SILENT WALL";
        await wait(600);
        await tx.animate(
            [{opacity:0},{opacity:1}], {duration: 400, easing: 'linear', fill: 'forwards'}
        ).finished;
    }
});