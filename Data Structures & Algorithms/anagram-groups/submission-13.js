class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const anagrams = new Map();
        for (let i = 0; i < strs.length; i++) {
            const word = strs[i];
            const canonicalRepresentation = Array.from({ length: 26 }).fill(0);

            for (let c = 0; c < word.length; c++) {
                canonicalRepresentation[word[c].charCodeAt(0) - "a".charCodeAt(0)]++;
            }
            const key = canonicalRepresentation.join("#");
            if (!anagrams.has(key)) {
                anagrams.set(key, []);
            }

            anagrams.get(key).push(word);
        }

        return Array.from(anagrams.values());
    }
}
