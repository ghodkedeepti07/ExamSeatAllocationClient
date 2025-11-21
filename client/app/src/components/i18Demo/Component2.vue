<template>
  <div>
    <h2 class="text-med font-semibold">Component 2</h2>
    <p class="text-med my-2 font-light">{{ $t('component2.title') }}</p>
    <button class="btn btn-primary" @click="changeLanguage('en')">English</button>
    <button class="btn btn-secondary mx-2" @click="changeLanguage('hi')">Hindi</button>
    <button class="btn btn-warning" @click="changeLanguage('mr')" >Marathi</button>
  </div>
</template>

<script>
import { createI18n } from 'vue-i18n'
export default {
  i18n: createI18n({ // `i18n` option, setup locale info for component
    locale: 'mr'
  }),
  mounted () {
    this.loadMessagesFromFile()
  },
  methods: {
    changeLanguage (lang) {
      this.$i18n.locale = lang
      this.loadMessagesFromFile()
    },
    loadMessagesFromFile () {
      return new Promise((resolve) => {
        return import(`../../lang/${this.$i18n.locale}.json`).then(res => {
          this.$i18n.setLocaleMessage(this.$i18n.locale, res.default)
          resolve(true)
        })
      })
    }
  }
}
</script>
