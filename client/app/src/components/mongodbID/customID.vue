<template>
  <div id="customID" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Custom ID
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="mobileNumber"
          label="Enter object ID"
          v-model="obj.objectId"
          placeholder="Enter object ID"
          help="Enter object ID"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <FormKit
          type="text"
          name="mobileNumber"
          label="Enter name"
          v-model="obj.name"
          placeholder="Enter name"
          help="Enter name"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset mt-4"
        />
        <FormKit
          type="text"
          name="mobileNumber"
          label="Enter address"
          v-model="obj.address"
          placeholder="Enter address"
          help="Enter address"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset mt-4"
        />
        <div class="mt-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click="saveCustomId"
          >
            <i class="isax isax-bold-tick-circle"></i>
            Save
          </button>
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
      obj: {},
    };
  },
  methods: {
    saveCustomId() {
      new MQL()
        .setActivity("o.[SaveCustomObjectID]")
        .setData(this.obj)
        .fetch()
        .then((rs) => {
          rs.getActivity("SaveCustomObjectID", true);
          if (rs.isValid("SaveCustomObjectID")) {
            this.obj = {};
          } else {
            rs.showErrorToast("SaveCustomObjectID");
          }
        });
    },
  },
};
</script>
