async function heapify(element, n, i) {
    let largest = i;
    let l = 2 * i + 1;
    let r = 2 * i + 2;

    if (l < n && parseInt(element[l].style.height) > parseInt(element[largest].style.height)) {
        largest = l;
    }

    if (r < n && parseInt(element[r].style.height) > parseInt(element[largest].style.height)) {
        largest = r;
    }

    if (largest != i) {
        element[i].style.background = SELECTED;
        element[largest].style.background = COMPARE;
        await delay(time);
        swap(element[i], element[largest]);
        element[i].style.background = UNSORTED;
        element[largest].style.background = UNSORTED;
        await heapify(element, n, largest);
    }
}

async function heapSort() {
    const element = document.querySelectorAll(".sort");
    let n = element.length;

    // Build heap (rearrange array)
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(element, n, i);
    }

    // One by one extract an element from heap
    for (let i = n - 1; i > 0; i--) {
        // Move current root to end
        element[0].style.background = SELECTED;
        element[i].style.background = COMPARE;
        await delay(time);
        swap(element[0], element[i]);
        element[i].style.background = SORTED;
        element[0].style.background = UNSORTED;

        // call max heapify on the reduced heap
        await heapify(element, i, 0);
    }
    element[0].style.background = SORTED;
}

document.getElementById("heap").addEventListener("click", async function () {
    disableSortingBtn();
    disableSizeSlider();
    await heapSort();
    enableSortingBtn();
    enableSizeSlider();
});