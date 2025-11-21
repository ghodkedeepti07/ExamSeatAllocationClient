<template>
  <header
    class="fixed top-0 left-0 right-0 z-[1002] flex flex-row items-center justify-between bg-white px-3 py-3 shadow-md"
  >
    <div class="flex flex-row items-center max-w-xl gap-2">
      <img :src="headerlogoLocalPath" :alt="clientName" class="w-12 sm:w-16" />
      <div class="ms-2 w-56 text-[15px] font-bold text-slate-700 sm:w-auto">
        {{ univerityName }}
        <div class="pe-4 text-xs font-medium text-slate-700 md:block hidden sm:text-sm">
          {{ univerityFullAddress }}
          <!-- Vidya Nagari, Kalina, Santacruz East, Mumbai, Maharashtra 400098. -->
        </div>
      </div>
    </div>
    <!-- Will be hidden for breakpoint lg -->
    <div class="sm:flex sm:flex-row sm:items-center sm:justify-center lg:hidden">
      <div class="flex flex-row items-center gap-2 me-4">

        <div class="profile-img">
          <div class="img-holder" @click="showDropdown">
            <!-- Enable in case user img is uploaded -->
            <!-- <img
                  src="https://via.placeholder.com/48x48"
                  alt="User"
            >-->
            <!-- Ends here -->
            <div class="name">
              <div class="letters">
                <!-- Show user's initials here -->
                {{getInitials(userObj.name)}}
                <!-- Ends here -->
              </div>
            </div>
          </div>

          <div class="dd-holder" :class="showDD ? 'show' : ''">
            <ul class="dd-options">
              <li class="dd-item">
                <div class="dd-link" @click="logout()">Logout</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- Ends here -->
    <!-- Will show when breakpoint is lg -->
    <div class="alt-menu flex-row items-center sm:hidden lg:flex">
      <div class="flex flex-row items-center gap-2 me-4">
        <!-- <router-link
            to="/"
            class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 hover:bg-indigo-700 hover:text-white transition-colors"
          >
            <i class="fa-light fa-house"></i>
        </router-link>-->
        <!-- <router-link
            to="/"
            class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 hover:bg-indigo-700 hover:text-white transition-colors"
          >
            <i class="fa-light fa-house"></i>
        </router-link>-->
        <!-- <router-link
            :to = backToPortalLink
            class="inline-flex items-center justify-center rounded-md tooltip tooltip-bottom bg-slate-200 p-3 hover:bg-indigo-700 hover:text-white transition-colors"
            data-tip="Go To portal Management"
          >
            <i class="fa-light fa-house"></i>
        </router-link>-->

        <a
          :href="backToPortalLink"
          class="inline-flex items-center justify-center rounded-md tooltip tooltip-bottom bg-slate-200 p-3 hover:bg-indigo-700 hover:text-white transition-colors"
          data-tip="Go To portal Management"
        >
          <i class="fa-light fa-house"></i>
        </a>
      </div>
      <div class="ms-2 me-6 flex flex-row items-center gap-3">
        <!-- <div
            class="me-2 inline-flex h-12 w-12 flex-grow items-center justify-center rounded-full bg-indigo-600 p-4 text-sm font-bold text-white hover:cursor-pointer"
          >
            AR
        </div>-->

        <!-- Profile Initial Dropdown Start -->
        <div class="profile-img">
          <div class="img-holder" @click="showDropdown">
            <!-- Enable in case user img is uploaded -->
            <!-- <img
                  src="https://via.placeholder.com/48x48"
                  alt="User"
            >-->
            <!-- Ends here -->
            <div class="name">
              <div class="letters">
                <!-- Show user's initials here -->
                {{getInitials(userObj.name)}}
                <!-- Ends here -->
              </div>
            </div>
          </div>

          <div class="dd-holder" :class="showDD ? 'show' : ''">
            <ul class="dd-options">
              <li class="dd-item">
                <div class="dd-link" @click="logout()">Logout</div>
              </li>
            </ul>
          </div>
        </div>
        <!-- Profile Initial Dropdown END -->

        <div class="flex-grow text-sm font-semibold">
          {{ userObj.name}}
          <!-- <div class="mt-1 font-semibold text-slate-500 sm:text-xs md:text-sm">
              4
              <sup>th</sup>January, 2024
          </div>-->
        </div>
      </div>

      <!-- <details class="dropdown rounded-lg transition-colors hover:bg-slate-100 open:bg-slate-300 open:hover:bg-slate-300">
          <summary class="btn-ghost btn rounded-md border-hidden bg-transparent hover:bg-transparent">
            <i class="fa-light fa-grid-2 text-2xl text-slate-700"></i>
          </summary>
          <ul
            class="dropdown-content menu right-0 z-10 w-72 p-5 grid grid-cols-3 gap-4 bg-white shadow-xl shadow-slate-200 border border-solid border-slate-200 rounded-md">
            <li>
              <a href=""
                class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 min-w-min hover:bg-transparent">
                <i class="fa-light fa-house"></i>
              </a>
            </li>
            <li>
              <a href=""
                class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 min-w-min hover:bg-transparent">
                <i class="fa-light fa-house"></i>
              </a>
            </li>
            <li>
              <a href=""
                class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 min-w-min hover:bg-transparent">
                <i class="fa-light fa-house"></i>
              </a>
            </li>
            <li>
              <a href=""
                class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 min-w-min hover:bg-transparent">
                <i class="fa-light fa-house"></i>
              </a>
            </li>
            <li>
              <a href=""
                class="inline-flex items-center justify-center rounded-md bg-slate-200 p-3 min-w-min hover:bg-transparent">
                <i class="fa-light fa-house"></i>
              </a>
            </li>
          </ul>
      </details>-->
    </div>
    <!-- Ends here -->
  </header>
</template>
  
  <script>
import { login } from "../../store/modules/login.js";
import { Encryption, Decryption } from "@/plugins/Encryption.js";
export default {
  name: "",
  setup() {
    const loginStore = login();
    // const clientDetailsStore = clientDetails();
    // const academicYearsStore = academicYears();
    // const mainStore = main();
    return { loginStore };
  },
  data() {
    return {
      
      backToPortalLink: Decryption(
        JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore
      ).backToPortalLink,
      univerityName: Decryption(
        JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore
      ).clientDisplayName,
      univerityFullAddress: this.generateFullAddress(
        this.generateFullAddress(
          Decryption(
            JSON.parse(sessionStorage.getItem("clientDetailsPn"))
              .clientDetailsStore
          ).address,
          Decryption(
            JSON.parse(sessionStorage.getItem("clientDetailsPn"))
              .clientDetailsStore
          ).city,
          Decryption(
            JSON.parse(sessionStorage.getItem("clientDetailsPn"))
              .clientDetailsStore
          ).pinCode
        )
      ),
      userObj: [],
      configVariables: null,
      showDD: false,
      showQL: false,
      logoPath:new URL(import.meta.env.VITE_APP_UNIVERITY_LOGO_PATH, import.meta.url).href,
      altName:import.meta.env.VITE_APP_UNIVERITY_LOGO_NAME,
      headerlogoLocalPath:"",
    clientName :this.Decryption(sessionStorage.getItem("clientDetails")).clientName,
    cdnPath : this.Decryption(sessionStorage.getItem("clientDetails")).opsCdnPath,
    cdnBucketId : this.Decryption(sessionStorage.getItem("clientDetails")).opsCdnBucket,
    logoImage :this.Decryption(sessionStorage.getItem("clientDetails")).logoImage,
    };
  },
  created() {
    this.fetchLogoFromCdn();
    
    //for configuration Fetch
    this.configFetchForClient().then(res => {
      console.log("const pratikpres", res);
      this.configVariables = res;
    });
    this.userObj = Decryption(
      JSON.parse(sessionStorage.getItem("loginPn")).userObj
    );
  },
  methods: {
    logout() {
      console.log(
        "logout client name",
        Decryption(
          JSON.parse(sessionStorage.getItem("clientDetailsPn"))
            .clientDetailsStore
        ).clientName
      );
      // window.location.href = this.configVariables.baseUrl + Decryption(
      //   JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore
      // ).clientName
      //  // we have to look this after some time
      //  sessionStorage.clear();
      //  // we have to look this after some time
      //  localStorage.clear();
      // this.configVariables.baseUrl + this.Decryption(sessionStorage.getItem('clientDetails')).clientName
      //
      const logOutString =
        this.configVariables.baseUrl +
        Decryption(
          JSON.parse(sessionStorage.getItem("clientDetailsPn"))
            .clientDetailsStore
        ).clientName;

      this.loginStore
        .logOut()
        .then(res => {
          setTimeout(() => {
            console.log("here is success in logout ");

            window.location.href = logOutString;
            //       window.location.href = this.configVariables.baseUrl + Decryption(
            // JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore).clientName
            // window.location.href = 'https://srtmuops.dulive.ac/#/'+ this.Decryption(sessionStorage.getItem('clientDetails')).clientName
          }, 500); // Delay the redirection by 500 milliseconds (0.5 seconds)
        })
        .catch(err => {
          console.log("here is eerror in logout ", err);
        });
    },
    getInitials(name) {
      // Split the name into individual words
      const words = name.split(" ");
      console.log("words  ", words)

      // Initialize an empty string to store the initials
      let initials = "";

      // Iterate through each word in the name
      for (let i = 0; i < words.length; i++) {
        // Get the first character of each word and convert it to uppercase
        initials += words[i].charAt(0).toUpperCase();
      }

      return initials;
    },
    generateFullAddress(address, city, pincode) {
      let fullAddress = "";

      if (address) {
        fullAddress += address + ", ";
      }

      if (city) {
        fullAddress += city + ", ";
      }

      if (pincode) {
        fullAddress += pincode;
      }

      // Remove trailing comma and space if present
      fullAddress = fullAddress.replace(/,\s*$/, "");

      return fullAddress;
    },
    showDropdown() {
      this.showDD = !this.showDD;
      this.showQL = false;
    },
    fetchLogoFromCdn() {
    const cdnUrl = `${this.cdnPath}${this.cdnBucketId}/${this.clientName}/${this.logoImage}`;
         
    const img = new Image();
    img.src = cdnUrl;

    this.headerlogoLocalPath = cdnUrl;
      // console.log('cdn path is',this.headerlogoLocalPath)

    img.onload = () => {
        //  console.log('Image loaded successfully');
    };

    // img.onerror = () => {
    //     // console.error('Failed to /load the logo image.');
    //     //Optionally set a fallback image
    //     this.headerlogoLocalPath = '/path/to/fallback/image.png'; // Update with your fallback image path
    // };
},
  }
};
</script>
  
  <style></style>
  