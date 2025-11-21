import { createI18n } from 'vue-i18n'
import messages from '@/lang/en.json'
import axios from 'axios'
import { Encryption, Decryption } from "@/plugins/Encryption.js";
// const Vue = window.app
// Vue.use(VueI18n)
// Vue.use(messages)
// console.log("-=========================", clientDetailsPn().getClientDetails)
export const i18n = createI18n({
  // Decryption(sessionStorage.getItem("clientDetails"))
  locale: 'en', // set locale
  fallbackLocale: 'en',
  messages // set locale messages
})

const loadedLanguages = [] // our default language that is preloaded

function setI18nLanguage (lang) {
  // alert("setI18nLanguage")
  console.log("in setI18nLanguage lang ", lang)
  i18n.global.locale = lang
  i18n.global.fallbackLocale = lang
  axios.defaults.headers.common['Accept-Language'] = lang
  document.querySelector('html').setAttribute('lang', lang)
  return lang
}
  

export function loadLanguageAsync(lang) {
  
  console.log("Requested language:", lang);

  var isPresentInStore = sessionStorage.getItem("clientDetails");
  var cdnPath
  var cdnBucketId
  var clientName
  var moduleName
  if(isPresentInStore != null){
    const clientDetails = Decryption(sessionStorage.getItem("clientDetails"));
    // console.log("pratik")
     cdnPath = clientDetails?.opsCdnPath;
     cdnBucketId = clientDetails?.opsCdnBucket;
     clientName = clientDetails?.clientName.toUpperCase();
     moduleName =  localStorage.getItem("moduleName")
    console.log('local Storage getItem ',localStorage.getItem("moduleName"));
    // console.log('clientName is', clientName);
  }



  const fetchLanguageFile = (url) => {
    console.log('Fetching language file from:', url);
    return fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Language file not found");
        }
        return response.json();
      });
  };
  

  // const fetchLocalLanguageFile = () => {
  //   // here i am replacing the initials for each lang setting like SRTMUen so we were taking en only 
  //  var langVariable =  lang.replace(/^[A-Z]+/, "")
  //   const localUrl = `../src/lang/${langVariable}.json`;
  //   console.log('Fetching local language file from:', localUrl);
  //   return fetchLanguageFile(localUrl)
  //     .then((data) => {
  //       console.log("Fetched local language data:", data);
  //       i18n.global.setLocaleMessage(lang, data);
  //       return setI18nLanguage(lang);
  //     })
  //     .catch((error) => {
  //       console.error("Local fetch error:", error);
  //       throw new Error("Failed to load language file from both CDN and local");
  //     });
  // };
  

  const fetchLocalLanguageFile = () => {
    // Extract only the language part (e.g., "SRTMUen" => "en")
    const langVariable = lang.replace(/^[A-Z]+/, "");
  
    console.log('Dynamically importing local language file:', langVariable);
  
    return import(`@/lang/${langVariable}.json`)
      .then((module) => {
        const data = module.default;
        console.log("Fetched local language data:", data);
        i18n.global.setLocaleMessage(lang, data);
        return setI18nLanguage(lang);
      })
      .catch((error) => {
        console.error("Dynamic import of local lang file failed:", error);
        throw new Error("Failed to load language file locally.");
      });
  };
  const fetchDynamicLanguageFile = () => {
   
    // alert("inside fetchDynamicLangFile")
    const url = `${cdnPath}${cdnBucketId}/${clientName}/i18n/${moduleName}/${lang}.json`;
    console.log('url is', url);
    return fetchLanguageFile(url)
      .then((data) => {
        console.log("Fetched language data from CDN:", data);
        i18n.global.setLocaleMessage(lang, data);
        return setI18nLanguage(lang);
        
      }).catch((error) => {
        console.error("CDN fetch error:", error);
        // window.app.config.globalProperties.$toast.add({
        //   severity: "error",
        //   summary: "Error",
        //   detail: "Langauage is not found on cdn! Not able to load that  " + lang + " So setting local lang",
        //   life: 5000,
        // });
        // Fallback to local language file
        return fetchLocalLanguageFile();
      });
  };

  if (!cdnPath || !cdnBucketId) {
    console.error("CDN path or bucket ID is missing.");
    return fetchLocalLanguageFile();
  }

  

  return new Promise((resolve, reject) => {
    
    console.log("above promiseee lang", lang, !lang)
    if (!lang) {
      lang = i18n.global.locale;
    }
    console.log('loaded languages',loadedLanguages)
    if (!loadedLanguages.includes(lang)) {
        // alert("inside promise")
      fetchDynamicLanguageFile(lang)
        .then(() => {
          loadedLanguages.push(lang);
          resolve(lang);
        })
        .catch((error) => {
          console.error("Error loading language:", error);
          reject(error);
        });
    } else {
      console.log('Language already loaded:', lang);
      resolve(setI18nLanguage(lang)); // Directly resolve if already loaded
    }
  });
}









