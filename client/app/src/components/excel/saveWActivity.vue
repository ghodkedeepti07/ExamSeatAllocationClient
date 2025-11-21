<template>
  <div class="box-wrapper" id="saveData">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Save excel data
    </h2>
    <div class="flex flex-row justify-between">
      <div class="w-1/2">
        <div class="card p-8">
          <FormKit
            type="text"
            v-model="url"
            name="username"
            label="Activity"
            placeholder="Activity"
            help="Enter Activity"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset"
          />
          <div class="mt-4">
            <button
              class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
              @click.prevent="saveExcelDataUsingActivity"
            >
              <i class="isax isax-bold-tick-circle"></i>
              Save excel data
            </button>
          </div>
        </div>
      </div>
      <div class="ms-8 w-1/2">
        <div class="rounded-lg border border-slate-300 p-8">
          <h4 class="text-med font-semibold">Testing CDN File</h4>
          <div class="mt-2">
            <a
              href="https://testcdncs.mkcl.org/1TxYD2KhMcczFlxXntsueOYN46J/demoFolder/Test.xlsx"
            >
              https://testcdncs.mkcl.org/1TxYD2KhMcczFlxXntsueOYN46J/demoFolder/Test.xlsx
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MQL from "@/plugins/mql.js";
export default {
  data() {
    return {
      url: "",
    };
  },
  components: {},
  methods: {
    saveExcelDataUsingActivity() {
      new MQL()
        .setActivity("o.[SaveActivityDataUsingExcel]")
        .setData({ excelURL: this.url })
        .fetch()
        .then((rs) => {
          rs.getActivity("SaveActivityDataUsingExcel", true);
          if (rs.isValid("SaveActivityDataUsingExcel")) {
            // alert('Excel data saved successfully using activity')
            this.$toast.success("Excel data saved successfully using activity");
            this.url = "";
          } else {
            rs.showErrorToast("SaveActivityDataUsingExcel");
          }
        });
    },
  },
};
</script>
