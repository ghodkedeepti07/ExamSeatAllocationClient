<template>
  <div class="box-wrapper" id="updateData">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Update Data
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="text"
          name="name"
          label="Enter name"
          v-model="excel.name"
          placeholder="Enter name"
          help="Enter name"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset"
        />
        <FormKit
          type="text"
          name="name"
          label="Enter age"
          v-model="excel.age"
          placeholder="Enter age"
          help="Enter age"
          validation="required"
          :wrapper-class="{ $reset: true, 'w-full': true }"
          outer-class="$reset mt-4"
        />
        <div class="mt-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click.prevent="updateData"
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
      empList: [
        { name: "vikram", age: 27, address: "pune" },
        { name: "kunal", age: 28, address: "satara" },
        { name: "akshay", age: 29, address: "mumbai" },
      ],

      mobile: "",
      excel: {},
    };
  },
  components: {},
  methods: {
    updateData() {
      new MQL()
        .setActivity("o.[UpdateDataUsingExcel]")
        .setData([this.excel])
        .fetch()
        .then((rs) => {
          rs.getActivity("UpdateDataUsingExcel", true);
          if (rs.isValid("UpdateDataUsingExcel")) {
            // alert('Excel data updated successfully')
            this.$toast.success("Excel Data Updated Successfully");
            this.excel = {};
          } else {
            rs.showErrorToast("UpdateDataUsingExcel");
          }
        });
    },
  },
};
</script>
