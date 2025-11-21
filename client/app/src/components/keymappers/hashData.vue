<template>
  <div class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Hash Data
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="name"
          label="Enter data to hash"
          v-model="name"
          placeholder="Enter data to hash"
          help="Enter data to hash"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <div class="my-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click.prevent="hashData"
          >
            <i class="isax isax-bold-shield-tick"></i>
            Hash
          </button>
        </div>
        <h3 class="text-med mb-2 font-semibold">Result</h3>
        <json-viewer :value="hashResult" boxed :expanded="true"></json-viewer>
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
      hashResult: "",
      name: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    hashData() {
      new MQL()
        .setActivity("o.[GenerateHash]")
        .setData({ name: this.name })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("GenerateHash", true);
          if (rs.isValid("GenerateHash")) {
            this.hashResult = res.result;
            this.name = "";
          } else {
            rs.showErrorToast("GenerateHash");
          }
        });
    },
  },
};
</script>
