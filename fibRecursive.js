function fibRecursive(n){
    console.log("This was printed recursively");
    if(n === 0) return [];
    if(n === 1) return [0];
    if(n === 2) return [0,1];

    const prevfib = fibRecursive(n-1);
    const last = prevfib[prevfib.length-1];
    const second = prevfib[prevfib.length-2];
    const next = last+second;
    prevfib.push(next);
    return prevfib;

}

console.log(fibRecursive(8))
