class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
      const setOfNums = new Set(nums)
      let longest = 0

      for(const num of nums){
        if(!setOfNums.has(num - 1)){
            let length = 1
            while(setOfNums.has(num + length)){
                length++
            }
            longest = Math.max(longest, length)
        }
      }
      return longest
    }
}
