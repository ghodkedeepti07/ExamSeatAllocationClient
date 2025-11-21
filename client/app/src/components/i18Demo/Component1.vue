<template>
  <div>
    <h2 class="text-med font-semibold">Component 1</h2>
    <p class="text-med my-2 font-light">
      {{ $t('demo.demoHeading') }}
    </p>
    <button class="btn btn-primary" @click="changeLanguage('en')">English</button>
    <button class="btn btn-secondary mx-2" @click="changeLanguage('hi')">Hindi</button>
    <button class="btn btn-warning" @click="changeLanguage('mr')" >Marathi</button>
  </div>
</template>

<script>
  import { loadLanguageAsync } from '@/setup/i18n-setup.js'

export default {
  mounted () {
    this.$i18n.locale = 'hi'
  },
  methods: {
    changeLanguage (lang) {
      this.$i18n.locale = lang
      this.$i18n.locale = lang
      this.$i18n.fallbackLocale = lang
      loadLanguageAsync(lang)
      //console.log(lang)
    }
  }
}
</script>