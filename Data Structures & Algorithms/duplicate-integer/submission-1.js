class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let i=0;
        nums = nums.sort();
        while(i < nums.length-1){
            if(nums[i] == nums[i+1]){
                return true
            }
            i++;
        }
        return false
    }
}
