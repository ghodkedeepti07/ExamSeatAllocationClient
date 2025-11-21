<template>
  <!-- <div class="bg-blue-500 px-8 py-2"> -->
    <p class="text-sm font-bold text-white">
     <!-- B.A. Multimedia and Mass Communication(Autonomous)(with
      Credits)-Regular-CBCS-S.Y.B.A-Sem III  -->
      Program: {{ fullProgramTerm || '' }}  Event: {{ displayName || '' }}
    
    </p>
  <!-- </div> -->
</template>
<script>
import { examManagementVar } from '@/store/modules/examManagementVar';
export default {
  data(){
    return{
      fullProgramTerm : null,
      displayName : null
    }
  },

  
methods : {
  accessFullProgramTerm() {
    const examVarStore = examManagementVar();
      this.fullProgramTerm = examVarStore.getFullProgramTerm;
      this.displayName = examVarStore.getDisplayName;
      console.log("f",this.fullProgramTerm);
      console.log("e",this.displayName)
    },
},
 mounted()
    {
      this.accessFullProgramTerm()
  },
};
</script>
<style lang=""></style>
