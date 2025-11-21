<template>
  <div id="progessFile" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Check Progress
    </h2>
    <div class="row justify-content-center">
      <div class="mx-auto w-1/2">
        <div class="card p-8">
          <!-- <div class="p-card p-component">
                    <div class="field">
                      <div class="p-float-label">
                        <input type="text" v-model="uploadId" class="p-inputtext p-component" :class="uploadId ? 'p-filled' : ''" id="uploadId">
                        <label for="uploadId">Upload Id</label>
                      </div>
                    </div>
                    <div class="btn-wrapper">
                        <button class="btn btn-submit" @click.prevent="checkUploadProgress">
                            <i class="isax isax-bold-tick-circle"></i>
                          Check Progress
                        </button>
                    </div>
                    <div class="field mt-4">
                      <h3>Result</h3>
                      <json-viewer :value="progressResult" boxed :expanded="true"></json-viewer>
                    </div>
                </div> -->
          <FormKit
            type="form"
            id="registration-example"
            :form-class="submitted ? 'hide' : 'show'"
            submit-label="Upload"
            @submit="checkUploadProgress"
            :actions="false"
            #default="{ value }"
          >
            <FormKit
              type="text"
              name="sessionName"
              label="Upload Id"
              v-model="uploadId"
              placeholder="Upload Id"
              help="Enter Upload Id"
              validation="required"
              :wrapper-class="{ $reset: true, 'w-full': true }"
              outer-class="$reset mx-auto"
            />
            <FormKit
              type="submit"
              label="Check Progress"
              :wrapper-class="{ $reset: true, 'text-center': true }"
              :classes="{
                input: {
                  $reset: true,
                  'btn btn-neutral': true,
                  'px-8': true,
                  'py-2': true,
                  'rounded-lg': true,
                  'text-white': true,
                  'font-semibold': true,
                  'my-4': true,
                },
              }"
            />
          </FormKit>
		  <h3 class="text-med font-semibold">Result</h3>
		  <json-viewer
			:value="progressResult"
			boxed
			:expanded="true"
		  ></json-viewer>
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
      uploadId: "",
      progressResult: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    checkUploadProgress() {
      new MQL()
        .setActivity("o.[CheckUploadedFileProgress]")
        .setData({ uploadFileId: this.uploadId })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("CheckUploadedFileProgress", true);
          if (rs.isValid("CheckUploadedFileProgress")) {
            if (res && res.result) {
              this.progressResult = res.result;
              this.uploadId = "";
              this.$toast.success("File Uploaded Successfully");
            } else {
              this.$toast.success("File Upload Failed");
            }
          } else {
            rs.showErrorToast("CheckUploadedFileProgress");
          }
        });
    },
  },
};
</script>