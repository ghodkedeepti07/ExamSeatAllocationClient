<template>
  <div class="box-wrapper">
    <h2 class="mb-8 flex flex-row items-center text-xl font-semibold">
      <i class="isax isax-bold-arrow-left-2 me-2" @click="$router.go(-1)"></i>
      Encrypt Data
    </h2>
    <div class="mx-auto w-1/2">
      <div class="card p-8">
        <FormKit
        type="text"
        name="ename"
        label="Data to Encrypt"
        v-model="ename"
        placeholder="Data to Encrypt"
        help="Enter Data to Encrypt"
        validation="required"
        :wrapper-class="{ $reset: true, 'w-full': true }"
        outer-class="$reset"
      />
        <div class="my-4">
          <button class="btn btn-neutral px-8 py-2 text-white font-semibold rounded-lg" @click.prevent="encryptData">
            <i class="isax isax-bold-security-safe"></i>
            Encrypt Data
          </button>
        </div>
        <h3 class="text-med font-semibold">Result</h3>
        <json-viewer :value="encryptResult" boxed :expanded="true"></json-viewer>
      </div>
    </div>
  </div>

</template>

<script>
import MQL from '@/plugins/mql.js'
import jsonViewer from 'vue-json-viewer'
export default {
  data() {
    return {
      ename: '',
      name: '',
      encryptResult: ''
    }
  },
  components: {
    jsonViewer
  },
  methods: {
    encryptData() {
      new MQL()
        .setActivity('o.[EncryptData]')
        .setData({ name: this.ename })
        .fetch()
        .then((rs) => {
          let res = rs.getActivity('EncryptData', true)
          if (rs.isValid('EncryptData')) {
            this.encryptResult = res.result
            this.ename = ''
          } else {
            rs.showErrorToast('EncryptData')
          }
        })
    }
  }
}
</script>