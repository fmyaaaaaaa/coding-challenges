export {};

function findDifference(nums1: number[], nums2: number[]): number[][] {
    const set1 = new Set(nums1);
    const set2 = new Set(nums2);    

    const result1: number[] = [];
    for (const num of set1) {
        if (!set2.has(num)) result1.push(num);
    }

    const result2: number[] = [];
    for (const num of set2) {
        if (!set1.has(num)) result2.push(num);
    }

    return [[...result1], [...result2]];
};

const result = findDifference([-68,-80,-19,-94,82,21,-43], [-63]);
console.log(result);
