<template>
  <div id="hexID" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Insert Custom Hex MongoDB ID
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="hexID"
          label="Enter Hex Object ID"
          v-model="hobj._id"
          placeholder="Enter Hex Object ID"
          help="Enter Hex Object ID"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <FormKit
          type="text"
          name="mobileNumber"
          label="Enter name"
          v-model="hobj.name"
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
          v-model="hobj.address"
          placeholder="Enter address"
          help="Enter address"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset mt-4"
        />
        <div class="mt-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click.prevent="saveCustomHexId"
          >
            <i class="isax isax-bold-tick-circle"></i>
            Submit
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
      hobj: {},
    };
  },
  methods: {
    saveCustomHexId() {
      new MQL()
        .setActivity("o.[SaveCustomHexObjectID]")
        .setData(this.hobj)
        .fetch()
        .then((rs) => {
          rs.getActivity("SaveCustomHexObjectID", true);
          if (rs.isValid("SaveCustomHexObjectID")) {
            this.hobj = {};
            alert("Custom hex objectId saved successfully");
          } else {
            rs.showErrorToast("SaveCustomHexObjectID");
          }
        });
    },
  },
};
</script>
