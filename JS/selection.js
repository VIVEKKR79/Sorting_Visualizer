async function selection() {
    const element = document.querySelectorAll(".sort");
    for (let i = 0; i < element.length; i++) {
        let min_index = i;
        element[i].style.background = SELECTED;
        for (let j = i + 1; j < element.length; j++) {
            element[j].style.background = COMPARE;
            await delay(time);
            if (parseInt(element[j].style.height) < parseInt(element[min_index].style.height)) {
                if (min_index !== i) {
                    element[min_index].style.background = UNSORTED;
                }
                min_index = j;
            }
            element[j].style.background = UNSORTED;
        }
        await delay(time);
        swap(element[min_index], element[i]);
        element[min_index].style.background = UNSORTED;
        element[i].style.background = SORTED;
    }
}

document.getElementById("selection").addEventListener("click", async function () {
    disableSortingBtn();
    disableSizeSlider();
    await selection();
    enableSortingBtn();
    enableSizeSlider();
});