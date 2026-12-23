class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        // Ordeno el array para ser capaz de aplicar two pointers + saltar duplicados
        // tengo un indice i y luego aplico l, r al resto de la cadena para buscar matches
        // si tengo duplicados salto en el loop
        // una vez encuentro resultado quiero asegurarme de que salto duplicados

        const sortedNums = nums.sort((a, b) => a - b);
        const result = [];

        for (let i = 0; i < sortedNums.length; i++) {
            if (sortedNums[i] > 0) break;
            if (i > 0 && sortedNums[i] === sortedNums[i - 1]) continue;

            let l = i + 1,
                r = sortedNums.length - 1;
            while (l < r) {
                const sum = sortedNums[i] + sortedNums[l] + sortedNums[r];
                if (sum > 0) {
                    r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    result.push([sortedNums[i], sortedNums[l], sortedNums[r]]);
                    l++
                    while(l < r && sortedNums[l] === sortedNums[l - 1]){
                        l++
                    }
                }
            }
        }
        return result
    }
}
