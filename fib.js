function fib(num) {
    if (num === 0) {
        return []
    } else if (num === 1) {
        return [0]
    } else {
        let fibArr = [0, 1];
        for (let i = 2; i < num; i++) {
            fibArr.push(fibArr[i - 1] + fibArr[i - 2])
        }
        return fibArr;
    }


    
}

console.log(fib(8))