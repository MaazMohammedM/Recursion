function merge(arr1, arr2) {
    let arr3 = [];
    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            arr3.push(arr1[i]);
            i++
        } else {
            arr3.push(arr2[j]);
            j++
        }
    }

    for (; i < arr1.length; i++) {
        arr3.push(arr1[i]);
    }
    for (; j < arr2.length; j++) {
        arr3.push(arr2[j]);
    }


    return arr3

}

function mergeSort(arr) {
    if (arr.length === 1) return arr;

    let middle = Math.floor(arr.length / 2);
    let leftArr = arr.slice(0, middle);
    let rightArr = arr.slice(middle);

    let left = mergeSort(leftArr);
    let right = mergeSort(rightArr);

    return merge(left, right)
}

console.log(mergeSort([5, 2, 1, 4, 3, 1]))