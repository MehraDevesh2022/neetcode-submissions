class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    arr =[]
    getConcatenation(nums) {
        return this.arr = [...nums , ...nums];
        
    }
}
