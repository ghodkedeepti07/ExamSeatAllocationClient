<template>
  <div id="storeData" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"> </i>
      Store Data in Session
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="form"
          id="registration-example"
          :form-class="submitted ? 'hide' : 'show'"
          submit-label="Register"
          @submit="saveSessionData"
          :actions="false"
          #default="{ value }"
        >
          <FormKit
            type="text"
            name="sessionName"
            label="Session Key"
            v-model="session.name"
            placeholder="Session Key"
            help="Enter Session Key"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset"
          />
          <FormKit
            type="text"
            name="sessionName"
            label="Session Name Value"
            v-model="session.nameValue"
            placeholder="Session Name Value"
            help="Session value is automatically deleted after 5 minutes because session expiration time is set to 5 minute in `StoreDataInSession` activity."
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true, 'mt-4': true }"
            outer-class="$reset"
          />
          <FormKit
            type="submit"
            label="Save"
            outer-class="$reset mx-auto"
            :wrapper-class="{ $reset: true }"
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
                'mb-2': true,
              },
            }"
          />
        </FormKit>
      </div>
    </div>
  </div>
</template>

<script>
import MQL from "@/plugins/mql.js";
export default {
  data() {
    return {
      session: {},
    };
  },
  components: {},
  methods: {
    saveSessionData() {
      new MQL()
        .setActivity("o.[StoreDataInSession]")
        .setData(this.session)
        .fetch()
        .then((rs) => {
          rs.getActivity("StoreDataInSession", true);
          if (rs.isValid("StoreDataInSession")) {
            this.session = {};
            this.$toast.success("Data Saved Successfully");
          } else {
            rs.showErrorToast("StoreDataInSession");
          }
        });
    },
  },
};
</script>
