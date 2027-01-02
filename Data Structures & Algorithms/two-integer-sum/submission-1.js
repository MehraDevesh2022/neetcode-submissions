class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let visitedMap = new Map();
        for(let i=0; i<nums.length; i++){
             if(visitedMap.has(target - nums[i])){
                    return [visitedMap.get(target - nums[i]) ,i]
             }else
              visitedMap.set(nums[i] , i);
        }

    }
}
