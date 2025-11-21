<template>
  <div class="box-wrapper" id="downloadFileInner">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Download File
    </h2>
    <div class="flex flex-row justify-between">
      <div class="w-1/2">
        <div class="card p-8">
          <FormKit
            type="text"
            name="baseUrl"
            label="Enter Base Url"
            v-model="download.cdnBaseUrl"
            placeholder="Enter Base Url"
            help="Enter Base Url"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset"
          />
          <FormKit
            type="text"
            name="baseUrl"
            label="Enter Download File Url"
            v-model="download.downloadFileUrl"
            placeholder="Enter Download File Url"
            help="Enter Download File Url"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset mt-4"
          />
          <FormKit
            type="text"
            name="baseUrl"
            label="Enter Destination Url"
            v-model="download.destinationFileUrl"
            placeholder="Enter Destination Url"
            help="Enter Destination Url"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset mt-4"
          />
          <button class="btn btn-neutral px-7 py-2 rounded-lg text-white font-semibold mt-4 w-max" @click.prevent="downloadFile">
            <i class="isax isax-bold-document-download"></i>
            Download File
          </button>
        </div>
      </div>
      <div class="border border-slate-300 ms-8 w-1/2 p-8 rounded-lg">
        <h4 class="text-med font-semibold">Testing Parameters</h4>
        <ul class="list-none">
          <li class="font-light">
            Base URL
            <div>https://csdev.mkcl.org/</div>
          </li>
          <div class="divider divider-slate-100"></div>
          <li>
            Download File URL
            <div class="w-90 break-all	">
              server/sls/ProjectConfigBackup/1Mg6VkbM1MQhhKh8z2qGSa42HIY/02_04_2021/1Mg6VkbM1MQhhKh8z2qGSa42HIY_1617343458.json
            </div>
          </li>
          <div class="divider divider-slate-100"></div>
          <li>
            Destination File URL
            <div>02_04_2021/</div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import MQL from "@/plugins/mql.js";
export default {
  data() {
    return {
      download: {},
      downloadId: "",
      downloadResult: "",
      progressResult: "",
    };
  },
  methods: {
    downloadFile() {
      var a = [];
      a.push(this.download.downloadFileUrl);
      this.download.downloadFileUrl = a;
      new MQL()
        .setActivity("o.[DownloadFileUsingDM]")
        .setData(this.download)
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("DownloadFileUsingDM", true);
          if (rs.isValid("DownloadFileUsingDM")) {
            this.download = {};
            this.downloadResult = res.result;
            this.$toast.success("File Downloaded Successfully");
          } else {
            rs.showErrorToast("DownloadFileUsingDM");
          }
        });
    },
  },
};
</script>

