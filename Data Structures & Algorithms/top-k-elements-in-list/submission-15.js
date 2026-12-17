class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frequencyMap = new Map();
        for (const num of nums) {
            frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
        }

        const bucket = Array.from({ length: nums.length + 1}, () => [])
        for (const [num, frequency] of frequencyMap.entries()) {
            bucket[frequency].push(num);
        }

        const result = [];
        for (let i = bucket.length - 1; i >= 0; i--) {
            let bucketOfFrequency = bucket[i];
            for (let j = 0; j < bucketOfFrequency.length; j++) {
                result.push(bucketOfFrequency[j]);

                if (result.length === k) return result;
            }
        }
    }
}
