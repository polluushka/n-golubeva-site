export default function calculateWorksGrid() {
    const allWorkItems = document.querySelectorAll('.work-item');
    const clientWidth = document.documentElement.clientWidth;
    for (let i = 0; i < allWorkItems.length; i++) {
        if(i % 3 === 0) {
            allWorkItems[i].classList.add('col-span-2');
            if(clientWidth <= 640) allWorkItems[i].querySelector(".work-img-container")?.classList.add("aspect-[16/9]");
            if(clientWidth > 640) allWorkItems[i].querySelector(".work-img-container")?.classList.add("aspect-[21/9]");
        } else {
            if(clientWidth <= 640) allWorkItems[i].querySelector(".work-img-container")?.classList.add("aspect-[3/4]");
            if(clientWidth > 640) allWorkItems[i].querySelector(".work-img-container")?.classList.add("aspect-[4/3]");
            if((i + 1) % 3 === 0) allWorkItems[i].classList.add('mt-(--size-doubled-half)');
        }
    }
    console.log(allWorkItems)
}