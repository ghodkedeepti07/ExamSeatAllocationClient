<template>
  <div class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Hash Salt
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="sname"
          label="Generate Salt"
          v-model="sname"
          placeholder="Generate Salt"
          help="Generate Salt"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <FormKit
          type="text"
          name="saltKey"
          label="Enter Salt Key"
          v-model="saltKey"
          placeholder="Enter Salt Key"
          help="Enter Salt Key"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset mt-4"
        />
        <div class="my-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click.prevent="generateSalt"
          >
            <i class="isax isax-bold-security-card"></i>
            Generate Salt
          </button>
        </div>
        <h3 class="text-med mb-2 font-semibold">Result</h3>
        <json-viewer :value="saltResult" boxed :expanded="true"></json-viewer>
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
      sname: "",
      saltKey: "",
      name: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    generateSalt() {
      new MQL()
        .setActivity("o.[GenerateSalt]")
        .setData({ name: this.sname, saltKey: this.saltKey })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("GenerateSalt", true);
          if (rs.isValid("GenerateSalt")) {
            this.saltResult = res.result;
            this.sname = "";
            this.saltKey = "";
          } else {
            rs.showErrorToast("GenerateSalt");
          }
        });
    },
  },
};
</script>
