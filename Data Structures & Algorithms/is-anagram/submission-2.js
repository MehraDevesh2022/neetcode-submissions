class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
            if(s.length != t.length){
                return false
            }
           let counts  = new Map();
            
            for (let latter of s){
                //  counts.set(latter , counts.get(latter) ?? 0 )
                  let count  = counts.get(latter) ?? 0;
                   counts.set(latter , count +1);

            }

              for (let latter of t){
                let count  = counts.get(latter) ?? 0
                 if( count ==0){
                    return false;
                 }

                 counts.set(latter , count -1);
              }
              
              return true
                  
    }
}
