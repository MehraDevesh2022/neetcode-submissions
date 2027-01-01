class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
         if (s.length != t.length){
             return false
         }

         let sArray  = s.split("").sort().join("");
         let tArray  = t.split("").sort().join("");
         
         for(let i =0 ; i< tArray.length; i++ ){
                if(sArray.at(i) != tArray.at(i)){
                     return false
                }
         }
         return true

    }
}
