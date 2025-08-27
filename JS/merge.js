async function merge(element, low, mid, high) {
    const n1 = mid - low + 1;
    const n2 = high - mid;

    let left = new Array(n1);
    let right = new Array(n2);

    for (let i = 0; i < n1; i++) {
        await delay(time);
        element[low + i].style.background = LEFT; // Coloring left part
        left[i] = element[low + i].style.height;
    }
    for (let i = 0; i < n2; i++) {
        await delay(time);
        element[mid + 1 + i].style.background = RIGHT; // Coloring right part
        right[i] = element[mid + 1 + i].style.height;
    }
    await delay(time);

    let i = 0;
    let j = 0;
    let k = low;

    while (i < n1 && j < n2) {
        await delay(time);

        if (parseInt(left[i]) <= parseInt(right[j])) {
            // Color bar if it's in its final sorted position
            if ((n1 + n2) === element.length) {
                element[k].style.background = SORTED;
            } else {
                element[k].style.background = TEMPSORTED;
            }
            element[k].style.height = left[i];
            i++;
        } else {
            // Color bar if it's in its final sorted position
            if ((n1 + n2) === element.length) {
                element[k].style.background = SORTED;
            } else {
                element[k].style.background = TEMPSORTED;
            }
            element[k].style.height = right[j];
            j++;
        }
        k++;
    }

    while (i < n1) {
        await delay(time);
        if ((n1 + n2) === element.length) {
            element[k].style.background = SORTED;
        } else {
            element[k].style.background = TEMPSORTED;
        }
        element[k].style.height = left[i];
        i++;
        k++;
    }

    while (j < n2) {
        await delay(time);
        if ((n1 + n2) === element.length) {
            element[k].style.background = SORTED;
        } else {
            element[k].style.background = TEMPSORTED;
        }
        element[k].style.height = right[j];
        j++;
        k++;
    }
}

async function mergeSort(element, low, high) {
    if (low >= high) {
        return;
    }
    const mid = low + Math.floor((high - low) / 2);
    await mergeSort(element, low, mid);
    await mergeSort(element, mid + 1, high);
    await merge(element, low, mid, high);
}

document.getElementById('merge').addEventListener('click', async function () {
    let element = document.querySelectorAll('.sort');
    let low = 0;
    let high = parseInt(element.length) - 1;
    disableSortingBtn();
    disableSizeSlider();
    await mergeSort(element, low, high);
    enableSortingBtn();
    enableSizeSlider();
});