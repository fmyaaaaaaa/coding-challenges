export {};

/**
 * Two strings are considered close if you can attain one from the other using the following operations:
 * 
 * Operation 1: Swap any two existing characters.
 * For example, abcde -> aecdb
 * 
 * Operation 2: Transform every occurrence of one existing character into another existing character, and do the same with the other character.
 * For example, aacabb -> bbcbaa (all a's turn into b's, and all b's turn into a's)
 * 
 * You can use the operations on either string as many times as necessary.
 * 
 * Given two strings, word1 and word2, return true if word1 and word2 are close, and false otherwise.
 */
function closeStrings(word1: string, word2: string): boolean {
    if (word1.length !== word2.length) return false;

    const word1map = new Map<string, number>();
    const word2map = new Map<string, number>();
    word1.split("").map((w) => {
        word1map.set(w, (word1map.get(w) ?? 0) + 1);
    })
    word2.split("").map((w) => {
        word2map.set(w, (word2map.get(w) ?? 0) + 1);
    })

    if (word1map.size !== word2map.size) return false;

    const word2set = new Set(word2map.keys());
    
    for (const w of word1map.keys()) {
        if (!word2set.has(w)) return false
    }

    let word1counts = Array.from(word1map.values());
    let word2counts = Array.from(word2map.values());
    
    const count1map = new Map();
    const count2map = new Map();
    word1counts.map((c) => {
        count1map.set(c, (count1map.get(c) ?? 0) + 1);
    })
    word2counts.map((c) => {
        count2map.set(c, (count2map.get(c) ?? 0) + 1);
    })

    if (count1map.size !== count2map.size) return false;

    for (const [key, value] of count1map.entries()) {
        const otherValue = count2map.get(key);
        if (value !== otherValue) return false;
    }
    return true;
};

const result = closeStrings("abbzzca", "babzzcz");
console.log(result);

function closeStringsPart2(word1: string, word2: string): boolean {
    if (word1.length !== word2.length) return false;

    const word1map = new Map<string, number>();
    const word2map = new Map<string, number>();

    word1.split("").forEach((w) => {
        word1map.set(w, (word1map.get(w) ?? 0) + 1);
    })
    word2.split("").forEach((w) => {
        word2map.set(w, (word2map.get(w) ?? 0) + 1);
    })

    if (word1map.size !== word2map.size) return false;

    const word2set = new Set(word2map.keys());
    
    for (const w of word1map.keys()) {
        if (!word2set.has(w)) return false
    }

    const counts1 = [...word1map.values()].sort();
    const counts2 = [...word2map.values()].sort();

    return counts1.every((v, i) => v === counts2[i]);
};

function closeStringsPart3(word1: string, word2: string): boolean {
    if (word1.length !== word2.length) return false;

    const counts1 = new Array(26).fill(0);
    const counts2 = new Array(26).fill(0);

    for (let i = 0; i < word1.length; i++) {
        counts1[word1.charCodeAt(i) - 97]++;
    }

    for (let i = 0; i < word2.length; i++) {
        counts2[word2.charCodeAt(i) - 97]++;
    }

    for (let i = 0; i < 26; i++) {
        if ((counts1[i] !== 0) !== (counts2[i] !== 0)) return false;
    }

    counts1.sort();
    counts2.sort();

    for (let i = 0; i < 26; i++) {
        if (counts1[i] !== counts2[i]) return false;
    }

    return true;
};