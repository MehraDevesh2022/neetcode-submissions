class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let uniqueArr  =new Set(nums);
        if(uniqueArr.size != nums.length){
            return true;
        }else {
          return  false;
        }
    }
}
