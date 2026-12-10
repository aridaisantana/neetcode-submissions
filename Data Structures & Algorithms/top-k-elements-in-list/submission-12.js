class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const minHeap = new MinPriorityQueue((x) => x[1]);
        const map = new Map();

        for (const num of nums) {
            map.set(num, (map.get(num) || 0) + 1);
        }

        for(const entry of map.entries()){
            minHeap.enqueue(entry)
            if(minHeap.size() > k){
                minHeap.dequeue()
            }
        }

        const result = [];

        while (k > 0) {
            result.push(minHeap.dequeue()[0]);
            k--;
        }

        return result;
    }
}
