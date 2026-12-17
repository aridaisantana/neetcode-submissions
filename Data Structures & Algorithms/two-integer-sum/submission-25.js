class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const neededNumbers = new Map();

        for (let i = 0; i < nums.length; i++) {
            const needed = target - nums[i];

            if (neededNumbers.has(nums[i])) {
                return [neededNumbers.get(nums[i]), i];
            }

            neededNumbers.set(needed, i);
        }
    }
}
