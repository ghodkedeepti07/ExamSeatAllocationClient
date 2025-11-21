<template>
  <div id="deleteData" class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Delete Data from Session
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
          type="form"
          id="registration-example"
          :form-class="submitted ? 'hide' : 'show'"
          submit-label="Register"
          @submit="deleteSessionData"
          :actions="false"
          #default="{ value }"
        >
          <FormKit
            type="text"
            name="sessionName"
            label="Session Key"
            v-model="deleteKey"
            placeholder="Session Key"
            help="Enter Session Key"
            validation="required"
            :wrapper-class="{ $reset: true, 'w-full': true }"
            outer-class="$reset mx-auto"
          />
          <button class="btn btn-error px-8 py-2 rounded-lg text-white font-semibold mt-4" type="submit" label="Delete">Delete</button>
        </FormKit>
      </div>
    </div>
  </div>

</template>

<script>
import MQL from '@/plugins/mql.js'
export default {
  data () {
    return {
      session: '',
      deleteKey: ''
    }
  },
  components: {
  },
  methods: {
    deleteSessionData () {
      new MQL()
        .setActivity('o.[DeleteDataFromSession]')
        .setData({ name: this.deleteKey })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity('DeleteDataFromSession', true)
          if (rs.isValid('DeleteDataFromSession')) {
            if (res && res.result) {
              this.sessionResult = res.result
              this.deleteKey = ''
              // alert('Data deleted successfully')
              this.$toast.success('Data Deleted Successfully')
            } else {
              this.$toast.success('Data Deletion Failed')
            }
          } else {
            rs.showErrorToast('DeleteDataFromSession')
          }
        })
    }
  }
}
</script>