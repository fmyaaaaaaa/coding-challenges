export {};

/**
 * Given an array of integers arr, return true if the number of occurrences of each value in the array is unique or false otherwise.
 */
function uniqueOccurrences(arr: number[]): boolean {
    const map = new Map<number, number>();
    for (const num of arr) {
        map.set(num, (map.get(num) ?? 0) + 1);   
    }
    const counts = map.values();
    const uniqueCount = new Set(counts);
    return map.size === uniqueCount.size;
};

const result = uniqueOccurrences([1,2,2,1,1,3]);
console.log(result);
