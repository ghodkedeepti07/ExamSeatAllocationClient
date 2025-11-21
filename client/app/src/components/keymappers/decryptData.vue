<template>
  <div id="decryptData" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Decrypt Data
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="dname"
          label="Decrypt Data"
          v-model="dname"
          placeholder="Decrypt Data"
          help="Decrypt Data"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <div class="my-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click.prevent="decryptData"
          >
            <i class="isax isax-bold-shield-slash"></i>
            Decrypt
          </button>
        </div>
        <h3 class="text-med mb-2 font-semibold">Result</h3>
        <json-viewer
          :value="decryptResult"
          boxed
          :expanded="true"
        ></json-viewer>
      </div>
    </div>
  </div>
</template>
<script>
import MQL from "@/plugins/mql.js";
import jsonViewer from "vue-json-viewer";
export default {
  data() {
    return {
      name: "",
      decryptResult: "",
      dname: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    decryptData() {
      new MQL()
        .setActivity("o.[DecryptData]")
        .setData({ name: this.dname })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("DecryptData", true);
          if (rs.isValid("DecryptData")) {
            this.decryptResult = res.result;
            this.dname = "";
          } else {
            rs.showErrorToast("DecryptData");
          }
        });
    },
  },
};
</script>
