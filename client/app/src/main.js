import Toaster from "@meforma/vue-toaster";
import { createApp, h } from "vue";
import { createMetaManager, plugin as vueMetaPlugin } from "vue-meta";
import App from "./App.vue";
import mqlOptions from "./plugins/mqlOptions.js";
import router from "./router";
import { i18n, loadLanguageAsync } from "./setup/i18n-setup.js";

//PrimveVue
import { Decryption } from "@/plugins/Encryption.js";
import CryptoJS from "crypto-js";
import AutoComplete from "primevue/autocomplete";
import Calendar from "primevue/calendar";
import Column from "primevue/column";
import PrimeVue from "primevue/config";
import DataTable from "primevue/datatable";
import Dialog from 'primevue/dialog';
import Vue3Lottie from 'vue3-lottie';

import "primevue/resources/primevue.min.css";

// Font Awesome
import "../assets/icons/fontawesome.min.css";
import "../assets/icons/light.min.css";

// Tailwind css
import "./index.css";

// Custom css
import simplebar from "simplebar-vue";
import "simplebar-vue/dist/simplebar.min.css";
import "../assets/styles/template.scss";

//  import CryptoJS from "crypto-js";

import MQL from "@/plugins/mql.js";
import { defaultConfig, plugin } from "@formkit/vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import VueClipboard from "vue3-clipboard";
import formKitConfig from "./formkit.config";
const piniaStore = createPinia();
const isProduction = process.env.NODE_ENV === "production";
piniaStore.use(piniaPluginPersistedstate);

var vm = createApp({
  render: () => h(App),
});
window.app = vm;
vm.use(piniaStore);
vm.$router = router;
vm.use(i18n);
vm.use(router);
vm.use(plugin, defaultConfig(formKitConfig));
vm.use(defaultConfig);
vm.use(createMetaManager());
vm.use(vueMetaPlugin);
vm.use(PrimeVue);
vm.use(DataTable);
vm.component("DataTable", DataTable);
vm.use(Column);
vm.component("Column", Column);
vm.component('Dialog', Dialog)
vm.component("AutoComplete", AutoComplete);
vm.component("Calendar", Calendar);
vm.component("simplebar", simplebar);
vm.use(Vue3Lottie)
vm.use(Toaster, {
  position: "top-right",
  duration: 3000,
});
var baseURL = "/registration";
var cdnBaseURL = "/cdnserver";

vm.use(mqlOptions, {
  baseURL: baseURL,
  cdnBaseURL: cdnBaseURL,
  cdnConfig: [],
});

vm.use(VueClipboard, {
  autoSetContainer: true,
  appendToBody: true,
});


vm.mount("#app");
