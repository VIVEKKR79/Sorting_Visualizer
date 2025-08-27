async function insertion() {
    const element = document.querySelectorAll(".sort");
    element[0].style.background = SORTED;
    for (let i = 1; i < element.length; i++) {
        let j = i - 1;
        let key = element[i].style.height;
        element[i].style.background = SELECTED;
        await delay(time);

        while (j >= 0 && (parseInt(element[j].style.height) > parseInt(key))) {
            element[j].style.background = COMPARE;
            element[j + 1].style.height = element[j].style.height;
            j--;
            await delay(time);
            for (let k = i; k >= 0; k--) {
                element[k].style.background = SORTED;
            }
        }
        element[j + 1].style.height = key;
        element[i].style.background = SORTED;
    }
}

document.getElementById("insertion").addEventListener("click", async function () {
    disableSortingBtn();
    disableSizeSlider();
    await insertion();
    enableSortingBtn();
    enableSizeSlider();
});