<template>
  <div class="box-wrapper" id="downloadFIleProgress">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Check Progress
    </h2>
    <div class="mx-auto w-1/2">
      <div class="box-login">
        <div class="card p-8">
          <FormKit
            type="text"
            name="username"
            label="Download Id"
            v-model="downloadId"
            placeholder="Download Id"
            help="Enter Download Id"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset"
          />
          <button
            class="btn-neutral btn my-4 w-max rounded-lg px-8 py-2 font-semibold text-white"
            @click="checkDownloadProgress"
          >
            <i class="isax isax-bold-tick-circle"></i>
            Check Progress
          </button>
          <h3 class="text-med mb-2 font-semibold">Result</h3>
          <div class="json-wrapper">
            <json-viewer
              :value="progressResult"
              boxed
              :expanded="true"
            ></json-viewer>
          </div>
        </div>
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
      downloadId: "",
      progressResult: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    checkDownloadProgress() {
      new MQL()
        .setActivity("o.[CheckDownloadedFileProgress]")
        .setData({ downloadFileId: this.downloadId })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("CheckDownloadedFileProgress", true);
          if (rs.isValid("CheckDownloadedFileProgress")) {
            if (res && res.result) {
              this.progressResult = res.result;
              this.downloadId = "";
            } else {
              // alert('Progress checking failed')
              this.$toast.success("Progress Check Failed");
            }
          } else {
            rs.showErrorToast("CheckDownloadedFileProgress");
          }
        });
    },
  },
};
</script>
