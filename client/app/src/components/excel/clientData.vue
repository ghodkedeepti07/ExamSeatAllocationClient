<template>
  <div class="box-wrapper" id="clientData">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Save Client Data
    </h2>
    <div class="text-med font-semibold">
      This client data is saved in "Employee" collection of "cs playground"
      database.
    </div>
    <div class="mt-4 w-full">
      <div class="card p-8">
        	<div class="overflow-x-auto" v-if="empList && empList.length > 0">
					<table class="table w-full">
						<thead>
							<tr>
								<th>id</th>
								<th>age</th>
								<th>address</th>
							</tr>
						</thead>
						<tbody v-for="(item, index) in empList" v-bind:key="index">
							<tr>
								<th>{{ item.name }}</th>
								<td>{{ item.age }}</td>
								<td>{{ item.address }}</td>
							</tr>
						</tbody>
					</table>
				</div>
        <div class="empty-state" v-else>Records not found</div>
        <div class="mt-4">
          <button
            class="btn-neutral btn rounded-lg px-8 py-2 font-semibold text-white"
            @click="saveClientDataUsingExcel"
          >
            <i class="isax isax-bold-tick-circle"></i>
            Save Data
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
        { name: "somnath", age: 25, address: "pune" },
        { name: "reshma", age: 28, address: "satara" },
        { name: "prajwal", age: 29, address: "mumbai" },
      ],
      url: "",
      excel: {},
    };
  },
  methods: {
    saveClientDataUsingExcel() {
      new MQL()
        .setActivity("o.[SaveClientDataUsingExcel]")
        .setData(this.empList)
        .fetch()
        .then((rs) => {
          rs.getActivity("SaveClientDataUsingExcel", true);
          if (rs.isValid("SaveClientDataUsingExcel")) {
            this.$toast.success("Data saved successfully")
          } else {
            rs.showErrorToast("SaveClientDataUsingExcel");
          }
        });
    },
  },
};
</script>
