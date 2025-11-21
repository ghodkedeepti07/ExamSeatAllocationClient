<template>
  <div id="fetchData" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Fetch Data in Session
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="form"
          id="registration-example"
          :form-class="submitted ? 'hide' : 'show'"
          submit-label="Register"
          @submit="fetchSessionData"
          :actions="false"
          #default="{ value }"
        >
          <FormKit
            type="text"
            name="sessionName"
            label="Session Key"
            v-model="fetchKey"
            placeholder="Session Key"
            help="Enter Session Key"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset"
          />
          <FormKit
            type="submit"
            label="Save"
            outer-class="$reset mx-auto"
            :wrapper-class="{ $reset: true}"
            :classes="{
              input: {
                $reset: true,
                'btn btn-neutral': true,
                'px-8': true,
                'py-2': true,
                'rounded-lg': true,
                'text-white': true,
                'font-semibold': true,
                'mt-4': true,
              },
            }"
          />
        </FormKit>
		<h3 class="text-med font-semibold mt-4 mb-2">Result</h3>
		<json-viewer
		  :value="sessionResult"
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
      session: {},
      fetchKey: "",
      sessionResult: "",
    };
  },
  components: {
    jsonViewer,
  },
  methods: {
    fetchSessionData() {
      new MQL()
        .setActivity("o.[FetchDataFromSession]")
        .setData({ name: this.fetchKey })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity("FetchDataFromSession", true);
          if (rs.isValid("FetchDataFromSession")) {
            if (res && res.result) {
              this.sessionResult = res.result;
              this.fetchKey = "";
              this.$toast.success("Data fetched successfully");
            } else {
              this.$toast.success("Data fetched failed");
            }
          } else {
            rs.showErrorToast("FetchDataFromSession");
          }
        });
    },
  },
};
</script>
