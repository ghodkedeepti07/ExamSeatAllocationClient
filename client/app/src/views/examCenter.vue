<template>
  <div class="p-8">
    <!-- Page Title & Breadcrums -->
    <h1 class="page-title">Add Exam Center</h1>
    <div class="divider"></div>
    <!-- Page Title & Breadcrums END -->

    <div class="box max-w-5xl mx-auto">
      <div>
       
        <div class="form-group">
          <FormKit
            type="text"
            label="Center Name"
            placeholder="Center Name" 
            v-model="examCenterModel.centerName"
            validation="required:trim"
            validation-messages="Center Name required"
          />
        </div>

        <div class="form-group">
          <FormKit
            type="text"
            label="Capacity Per Slot"
            placeholder="Capacity Per Slot" 
            v-model="examCenterModel.capacityPerSlot"
            validation="required:trim"
            validation-messages="Capacity Per Slot Required"
          />
        </div>
        <div class="form-group">
          <FormKit
          type="radio"
          label="is PWD friendly"
          v-model="examCenterModel.isPWDFriendly"
          :options="[
                    { label: 'Yes', value: '1', },
                    { label: 'No', value: '2' },
                ]"
          />
        </div>
      </div>
      <div class="btn-wrapper center">
        <button
          class="btn btn-main btn-outline"
          @click="goBack"
        >
          Back
        </button>
        <button class="btn btn-main btn-solid">
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<script>

import axios from 'axios'
import Swal from "sweetalert2";
const BASE_URL = '/ExamSeatAllocationServer/r/c/exam-center';
// const getAuthHeader = () => ({
//   Authorization: `Bearer ${sessionStorage.getItem('user-token')}`,
// })

const getAuthHeader = () => ""

export default {
  name: 'examCenter',
  components: {

  },
  data () {
    return {
      tableData: [],
      showDeleteModal: false,
      showAddNewModel: false,
      selectedCenterId: null,
      searchExamCenters: "",
      examCenterModel: {
        centerId: 0,
        centerName: '',
        capacityPerSlot:0,
        isPWDFriendly: 0,
        isActive: 0,
        createdBy: ''
      }
    }
  },
  methods: {
    confirmation () {
      this.showDeleteModal = true
    },
    async saveExamCenter() {
        try {

           this.examCenterModel.createdBy= '000001'
            if (!this.examCenterModel.centerName) {
              Swal.fire({
                  icon: 'warning',
                  title: 'Validation',
                  text: 'Please enter Fee Type Name'
                })
              return
            }
            // console.log("this.feeTypeModel.feeTypeID:",this.feeTypeModel.feeTypeId)
            if (this.examCenterModel.centerId) {
              await this.updateExamCenter(this.examCenterModel.centerId, this.examCenterModel)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Fee Type updated successfully',
                timer: 1500,
                showConfirmButton: false
              })
            } else {
              const { centerId, ...payload } = this.feeTypeModel
              await this.addExamCenter(payload)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Fee Type saved successfully',
                timer: 1500,
                showConfirmButton: false
              })
            }

          this.showAddNewModel = false
          // this.fetchFeeTypes()
        } catch (error) {
          Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'An error occurred while saving Fee Type'
            })
        }
      },
      async addExamCenter(examCenter) {
      try {
        
        await axios.post(`${BASE_URL}`, examCenter, { headers: getAuthHeader() })
        //console.log('Added Fee Type:', response.data)
        // this.fetchFeeTypes() // refresh list
      } catch (error) {
        console.error('Error adding fee type:', error)
      }
    },
    addNew () {
      this.resetForm();
      this.showAddNewModel = true
    },
    async addExamCenter(examCenter) {
      try {
        
        await axios.post(`${BASE_URL}`, examCenter, { headers: getAuthHeader() })
        //console.log('Added Fee Type:', response.data)
        // this.fetchFeeTypes() // refresh list
      } catch (error) {
        console.error('Error adding fee type:', error)
      }
    },
    goBack () {
      this.$router.push('/fee-head-list')
    }
  }
}
</script>

<style>
</style>