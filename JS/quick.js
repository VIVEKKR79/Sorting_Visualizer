async function partition(element, s, e) {
    let i = s - 1;
    element[e].style.background = SELECTED; // Pivot color

    for (let j = s; j <= e - 1; j++) {
        element[j].style.background = COMPARE;
        await delay(time);

        if (parseInt(element[j].style.height) < parseInt(element[e].style.height)) {
            i++;
            swap(element[i], element[j]);
            element[i].style.background = LEFT; // Color for elements smaller than pivot
            if (i != j) element[j].style.background = RIGHT; // Color for elements being checked
            await delay(time);
        }
        element[j].style.background = UNSORTED;
    }
    swap(element[i + 1], element[e]);
    await delay(time);
    element[e].style.background = UNSORTED;
    return (i + 1);
}

async function quicksort(element, s, e) {
    if (s < e) {
        let p_index = await partition(element, s, e);
        await quicksort(element, s, p_index - 1);
        await quicksort(element, p_index + 1, e);
    }
    // Mark as sorted if it's a valid range
    else if (s >= 0 && s < element.length && e >= 0 && e < element.length) {
         if (s >= e) {
            element[s].style.background = SORTED;
        }
    }
}

document.getElementById('quick').addEventListener('click', async function () {
    let element = document.querySelectorAll('.sort');
    let s = 0;
    let e = parseInt(element.length) - 1;
    disableSortingBtn();
    disableSizeSlider();
    await quicksort(element, s, e);
    // Final sweep to ensure everything is green
    for(let i = 0; i < element.length; i++) {
        element[i].style.background = SORTED;
    }
    enableSortingBtn();
    enableSizeSlider();
});