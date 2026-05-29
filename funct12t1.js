function findSecondLargest(arr) {

    arr.sort((a, b) => b - a);

    console.log(arr[1]);
}

findSecondLargest([10, 50, 30, 90, 70]);