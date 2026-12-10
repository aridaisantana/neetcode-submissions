class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map()
        for(const num of nums){
            map.set(num, (map.get(num) || 0) + 1)
        }

        const counts = Array.from({length: nums.length + 1}, () => [])
        for(const [num, frequency] of map.entries()){
            counts[frequency].push(num)
        }

        let result = []
        for(let i = counts.length - 1; i >= 0; i--){
            for (const num of counts[i]){
                result.push(num)
                if(result.length === k){
                    return result
                }
            }
        }

        
    }
}
