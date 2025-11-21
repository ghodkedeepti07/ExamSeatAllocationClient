<template>
    <div
      id="main"
      :class="[
        mainStore.sidebarCollapsed ? 'sidebar-collapsed' : 'sidebar-open',
        mainStore.sidebarSlide ? 'sidebar-in' : 'sidebar-out',
      ]"
    >
      <!-- Page Block Loader-->
      <div
        v-if="mainStore.isPageBlocked"
        class="fixed bottom-0 left-0 right-0 top-0 z-[99999] flex items-center justify-center bg-white opacity-80"
      >
        <div
          class="flex min-h-screen w-full items-center justify-center bg-gray-200"
        >
          <div
            class="flex min-h-screen w-full items-center justify-center bg-gray-200"
          >
            <div
              class="flex h-14 w-14 animate-spin items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500"
            >
              <div class="h-9 w-9 rounded-full bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
      <!-- Page Block Loader END-->
      <!-- Header Component-->
      <Header @sSlide="toggleSlide($event)" />
  
      <div class="wrapper">
        <!-- Program bar -->
        <!-- <ProgramBar class="program-bar" /> -->
        <!-- Ends here -->
        <!-- Sidebar Component -->
        <Sidebar @toggleElements="toggleElem($event)" />
        <!-- Ends here -->
        <router-view class="content" />

        <!-- Fab Button for Change Course -->
        <!-- <div class="fab-holder" >
          <button class="btn btn-round btn-main" @click="goToChangeCourse" data-tip="Change Course">
            <i class="fa-light fa-arrows-rotate"></i>
          </button>
        </div> -->
        <!-- Fab Button for Change Course -->

        <!-- Footer Component -->
        <Footer />
        <!-- Ends here -->
      </div>
    </div>
  </template>
  
  <script>
  import Header from "@/components/common/Header.vue";
  import ProgramBar from "@/components/common/programBar.vue";
  import Footer from "@/components/common/Footer.vue";
  import Sidebar from "@/components/common/Sidebar.vue";
  import { useMeta } from "vue-meta";
  import { main } from "../../store/index";
  export default {
    components: {
      Header,
      ProgramBar,
      Footer,
      Sidebar,
    },
    data() {
      return {
        sideSlide: true,
      };
    },
    setup() {
      useMeta({
        title: "",
        htmlAttrs: { lang: "en", amp: true },
      });
      const mainStore = main();
      return { mainStore };
    },
    metaInfo: {
      meta: [
        {
          vmid: "description",
          name: "description",
          content: "Test title",
          template: (chunk) => `${chunk} - FullStack`,
        },
      ],
    },
    methods: {
      toggleSlide(toggle) {
        this.sideSlide = toggle;
      },
      goToChangeCourse () {
        this.$router.push('/event-selection')
      }
    },
  };
  </script>
  
  <style></style>
  