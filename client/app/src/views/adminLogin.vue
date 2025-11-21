<template>
  <div class="login-wrapper">
    <div class="container">
      <div class="card-wrapper">
        <div class="box-card-holder login-page">
          <div class="language-dropdown">
            <Dropdown
              v-model="selectedLanguage"
              :options="languages"
              option-label="lang"
              :editable="true"
              @change="changeinLang(selectedLanguage)"
            />
          </div>

          <div class="login-details">
            <div class="university-container">
              <img src="" alt="University Logo" class="Un-logo" />
              <h5 class="Un-name">
                <!-- sessionStorage.getItem("envVariables") -->
                {{ universityName }}
              </h5>
            </div>

            <!--LOGIN CODE START-->

            <div class="login-form-details" v-if="isLogin">
              <p class="login-info">
                {{ $t("login.enterCredential") }}
                <!-- Enter your credentials to access your account -->
              </p>
              <div class="login-inputs">
                <div class="p-float-label">
                  <InputText id="username" type="text" v-model="userName" class="w-100" />
                  <label for="username">{{ $t("login.enterUserName") }}</label>
                </div>
                <div class="p-float-label">
                  <InputText
                    id="password"
                    type="password"
                    v-model="password"
                    class="w-100"
                    @keypress="login"
                  />
                  <label for="username">{{ $t("login.enterPassword") }}</label>
                </div>
              </div>
              <div class="forgot-password">
                <router-link to="/forgotPassword">{{ $t("login.forgotPassword") }}</router-link>
              </div>
              <button class="btn cta-primary" @click="userLogin()" :disabled="loginButtonDisable">
                <span class="isax isax-outline-login" />
                {{ $t("login.Login") }}
              </button>
            </div>

            <!--LOGIN CODE END-->

            <!--OTP CODE START-->

            <div class="form-container" v-if="!isLogin">
              <div class="info-guide">
                <h5 class="info-title">{{ $t("login.enterOTP") }}</h5>
                <p class="user-details">
                  {{ $t("login.OTPSent") }}
                  <br />
                  <span class="otp-mobile">{{ maskedMobile }}</span>
                  {{ $t("login.and") }}
                  <span
                    class="otp-email"
                  >{{ $t(userData.email) }}</span>
                </p>
              </div>
              <div class="otp-inputs">
                <input type="text" id="first" maxlength="1" v-model="otp1" @keyup="keyup" autofocus />
                <input type="text" id="second" v-model="otp2" maxlength="1" @keyup="keyup1" />
                <input type="text" id="third" v-model="otp3" maxlength="1" @keyup="keyup2" />
                <input type="text" id="fourth" v-model="otp4" maxlength="1" @keyup="keyup3" />
                <input type="text" id="fifth" v-model="otp5" maxlength="1" @keyup="keyup4" />
              </div>
              <div v-show="otpSent">OTP expires in {{ timer }} minutes!</div>
              <div class="resend-otp" v-if="resendOTP" @click="sendOTP">
                <p>
                  {{ $t("login.codeNotReceived") }}
                  <br />
                  <a to="/" class="resend">{{ $t("login.resendCode") }}</a>
                </p>
              </div>

              <div class="row">
                <div class="col-md-6">
                  <button
                    class="btn cta-primary-outline w-100"
                    @click="back()"
                  >{{ $t("login.backToLogin") }}</button>
                </div>
                <div class="col-md-6">
                  <button
                    class="btn cta-primary w-100"
                    @click="verifyOtp()"
                  >{{ $t("login.Verify") }}</button>
                </div>
              </div>
            </div>

            <!--OTP CODE END-->

            <!--FORGOT PASSWORD CODE START-->

            <!-- <div
                class="form-container"
              >
                <div class="info-guide">
                  <h5 class="info-title">
                    Forgot Password?
                  </h5>
                  <p class="user-details">
                    Enter the username, email or mobile number
                    you used to register with <span>NEW ERPS</span>
                  </p>
                </div>
                <div class="p-float-label">
                  <InputText
                    id="forgot-input"
                    type="text"
                    v-model="fInput"
                    class="w-100"
                  />
                  <label for="username">User name or Email ID or Mobile number</label>
                </div>
                <div class="btn-container ">
                  <button
                    class="btn btn-alt"
                    @click="enableOTP()"
                  >
                    Submit
                  </button>
                  <router-link to="">
                    Back To Login
                  </router-link>
                </div>
            </div>-->

            <!--FORGOT PASSWORD CODE END-->

            <!--CHANGE PASSWORD CODE START-->

            <!-- <div
                class="form-container"
              >
                <div class="info-guide">
                  <h5 class="info-title ">
                    Change Password
                  </h5>
                  <p class="user-details">
                    Enter your new password below
                  </p>
                </div>
                <div class="p-float-label">
                  <Password
                    id="newPassword-input"
                    v-model="newPassword"
                    class="w-100"
                  >
                    <template #footer>
                      <Divider />
                      <p class="mt-2">
                        Suggestions
                      </p>
                      <ul
                        style="list-style: none; margin-top: 0.5rem"
                      >
                        <li>At least one lowercase</li>
                        <li>At least one uppercase</li>
                        <li>At least one numeric</li>
                        <li>Minimum 8 characters</li>
                      </ul>
                    </template>
                  </Password>
                  <label for="username">Enter New Password</label>
                </div>
                <div class="p-float-label">
                  <InputText
                    id="ConfirmPassword-input"
                    type="text"
                    v-model="confirmPassword"
                    class="w-100"
                  />
                  <label for="username">Confirm New Password</label>
                </div>
                <div class="btn-container">
                  <button
                    class="btn btn-alt"
                  >
                    Change Password
                  </button>
                  <router-link to="">
                    Back To Login
                  </router-link>
                </div>
            </div>-->

            <!--CHANGE PASSWORD CODE END-->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
  
  <script>
import Dropdown from "primevue/dropdown";
import InputText from "primevue/inputtext";
// import Password from "primevue/password";
// import Carousel from "primevue/carousel";
import md5 from "md5";
// import CarouselService from "../plugins/CarouselService";
import { loadLanguageAsync, i18n } from "../setup/i18n-setup";
import { Encryption, Decryption } from "@/plugins/Encryption.js";
import MQL from "@/plugins/mql.js";
import { clientDetails } from "../store/modules/clientDetails.js"; // Import the clientDetailsStore
import { login } from "../store/modules/login.js";
import { academicYears } from "../store/modules/academicYears.js";
import { main } from "@/store/index.js";
export default {
  setup() {
    const loginStore = login();
    const clientDetailsStore = clientDetails();
    const academicYearsStore = academicYears();
    const mainStore = main();
    return { loginStore, clientDetailsStore, academicYearsStore, mainStore };
  },
  name: "Login",
  components: {
    Dropdown,
    InputText
    // Carousel,
    // Password,
  },
  data() {
    return {
      portalCustomURL: null,
      loginButtonDisable: false,
      prai: null,
      universityName: "",
      count: 0,
      selectedLanguage: "English",
      languages: [
        {
          lang: "English",
          code: "en"
        }
        // {
        //   lang: 'Marathi',
        //   code: 'mr'
        // },
        // {
        //   lang: 'اردو',
        //   code: 'ur'
        // }
      ],
      userName: "",
      password: "",
      isLogin: true,
      fInput: "",
      newPassword: "",
      confirmPassword: "",
      loginCarousel: null,
      carouselData: null,
      userData: {},
      emailText: "",
      smsText: "",
      templateId: "",
      timer: "",
      otpSent: false,
      otp1: "",
      otp2: "",
      otp3: "",
      otp4: "",
      otp5: "",
      tokenDetails: {},
      dbOtp: "",
      resendOTP: false,
      x: "",
      maskedMobile: ""
    };
  },
  created() {
    // this.fetchPortalUrl();
    // here we are setting moduleKey for menu filtering
    localStorage.setItem("moduleKey", 20);
    // this.fetchDataAllYears();
    // this.fetchNextAcademicYear()
    // this.fetchCurrentFinancialYear()
    // //here we were setting english in session storage for language
    // sessionStorage.setItem('lang', 'en')
    // console.log('ssssss', Decryption("U2FsdGVk="))
    if (this.$route.query.emailVerified == "True") {
      // this.$toast.add({
      //   severity: "success",
      //   summary: "Email Verified",
      //   detail: "Email Verification is done",
      //   life: 5000
      // });
      this.$toast.success("Email Verification is done", {
        position: "top-right",
        duration: 5000
      });
    } else {
      // console.log('emailVerified Key did not come')
    }
    //after 15th dec (demo) we have to do it in correct manner(via vuex or pinia)
    sessionStorage.removeItem("clientDetails");
    // sessionStorage.removeItem('clientEnvVariabels')
    console.log("this.$route.path ppp", this.$route.path);
    if (this.$route.path != "/") {
      const regex = /\/([^?#/]+)/;
      var fullPathVar = "";
      const match = this.$route.path.match(regex);
      if (match && match.length >= 2) {
        fullPathVar = match[1].toLocaleLowerCase();
      }
      // console.log('fullPathHere', fullPathVar)
      // this.fetchAndProcessData()
      if (!sessionStorage.getItem("clientDetails")) {
        this.fetchPortalUrl().then(portalCustomURL => {
          console.log("Portal URL:", portalCustomURL);
          this.fetchDataAllYears();
          const clientIdVar = this.fetchAndProcessData(fullPathVar);
          clientIdVar
            .then(result => {
              // console.log('then my promise clent id set', result)
              // console.log("hererererererere 1234", result)
              if (result == undefined || result == "") {
                this.loginButtonDisable = true;
                // this.$toast.add({
                //   severity: "error",
                //   summary: "Client is not present",
                //   detail: fullPathVar + "  client is not present in DB",
                //   life: 5000
                // });

                this.$toast.error(
                  fullPathVar + "  client is not present in DB",
                  {
                    position: "top-right",
                    duration: 5000
                  }
                );
              } else {
                console.log("here is the setting client Detials");
                //old implementation with direct value settiing in  sessionstorage
                sessionStorage.setItem("clientDetails", Encryption(result));
                this.clientDetailsStore.addClientDetails(Encryption(result));

                //   sessionStorage.setItem("clientDetails", Encryption(result));
              }
              //  this.universityName = this.Decryption(sessionStorage.getItem("clientEnvVariabels")).clientDisplayName;
            })
            .then(() => {
              console.log(
                "heeeererererevava",
                sessionStorage.getItem("clientDetails")
              );
              // console.log("Decryption(sessionStorage.getItem('clientDetails'))", Decryption(sessionStorage.getItem('clientDetails')))
              // this.handleClientId().then(() => {
              //here i am decrypting the value of client Display name
              // this.universityName = this.Decryption(
              //   sessionStorage.getItem("clientDetails")
              // ).clientDisplayName;

              // })
            });
        });
      } else {
        console.log("full path is not theirs");
        //   this.$toast.add({
        //   severity: 'error',
        //   summary: 'Enter site Correctly',
        //   detail: 'please enter the site location Correctly',
        //   life: 5000
        // })
      }
    } else {
      console.log("there is no route path");
    }

    // this.envVariablesAndAllConfigFetch()

    // var configData =
    // this.envVariablesAndAllConfigFetch()
    // const pra  = JSON.parse(sessionStorage.getItem("envVariables"))
    // console.log("praa" , pra )

    // this.universityName = pra.clientDisplayName
    // console.log('in admin login this.university', this.university)
    // fetch('https://api.ipify.org?format=json')
    //   .then(x => x.json())
    //   .then(({ ip }) => {
    //     console.log('@@@', ip)
    //   })
    // console.log('!!', this.$route)

    // console.log("this.prai",this.prai)
    //   this.$router.onReady(() => {
    //   // this.isRouteLoaded = true
    //   // if (this.$route.query.client !== null && this.$route.query.client !== undefined && this.$route.query.client !== '') {
    //   //   this.setClientName(this.$route.query.client)
    //   //   this.getClientDetailsByClientName()
    //   //   loadLanguageAsync(this.$route.query.lang, this.$route.query.client)
    //   // } else {
    //   //   loadLanguageAsync('en', this.configDetails.clientName)
    //   // }
    //   console.log("route ready")
    // })
    // sessionStorage.removeItem("user-token");
    // sessionStorage.removeItem("clientEnvVariabels");
    // sessionStorage.removeItem("clientDetails");

    // this.$store.dispatch("RESET_MENU");
    // this.$store.dispatch("AUTH_RESET_STATE_USER");
    // this.$store.dispatch("SET_CURRENT_ACADEMICYEAR");
    // this.$store.dispatch("SET_NEXT_ACADEMICYEAR");
    // this.$store.dispatch("SET_CURRENT_FINANCEYEAR");
    this.loginStore.MUTATE_RESET_STORE();

    // this.initLanguage()
    // this.loginCarousel = new CarouselService();
  },
  mounted() {
    // console.log("heeeererererevava",  Decryption(
    //       JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore
    //     ));
    // this.waitForClientEnvVariable().then(() => {
    //   // Perform action when clientEnvVaribale arrives
    //   console.log('clientEnvVaribale has arrived')
    //   this.universityName = this.Decryption(sessionStorage.getItem('clientEnvVariabels')).clientDisplayName
    // })
  },
  methods: {
    fetchPortalUrl() {
      return new Promise((resolve, reject) => {
        // this will give us before /#/ from the site . like http://localhost:8080
        const baseWithoutFragment = window.location.origin;
        console.log("baseWithoutFragment", baseWithoutFragment);
        this.portalCustomURL = baseWithoutFragment + "/server/";
        if (this.portalCustomURL) {
          resolve(this.portalCustomURL);
        } else {
          reject("No match found.");
        }
      });
    },
    // Assuming you are calling these functions in a method of a Vue component
    async fetchDataAllYears() {
      try {
        const [
          currentAcademicYear,
          nextAcademicYear,
          currentFinancialYear
        ] = await Promise.all([
          this.fetchCurrentAcademicYear(),
          this.fetchNextAcademicYear(),
          this.fetchCurrentFinancialYear()
        ]);

        // Now we have the values from all three promises
        console.log("Current Academic Year:", currentAcademicYear);
        console.log("Next Academic Year:", nextAcademicYear);
        console.log("Current Financial Year:", currentFinancialYear);
        this.academicYearsStore.addCurrentAcademicYearStore(
          currentAcademicYear
        );
        this.academicYearsStore.addNextAcademicYearStore(nextAcademicYear);
        this.academicYearsStore.addCurrentFinancialYear(currentFinancialYear);

        // Do something with the values
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    },

    waitForClientEnvVariable() {
      return new Promise(resolve => {
        const intervalId = setInterval(() => {
          // Check if clientEnvVaribale has arrived
          if (sessionStorage.getItem("clientEnvVariabels")) {
            clearInterval(intervalId); // Stop the interval
            resolve(); // Resolve the Promise when clientEnvVaribale arrives
          }
        }, 1000); // Check every 1 second (adjust the interval as needed)
      });
    },
    fetchAndProcessData(fullPathVar) {
      console.log("ramlal", this.portalCustomURL);
      return new Promise((resolve, reject) => {
        new MQL()
          .setCustomURL(this.portalCustomURL)
          .setActivity("o.[query_2Yn4NEfT6VccNq5ryhY5fH8zYan]")
          .setData({ clientName: fullPathVar })
          .fetch()
          .then(rs => {
            let res = rs.getActivity("query_2Yn4NEfT6VccNq5ryhY5fH8zYan", true);
            if (rs.isValid("query_2Yn4NEfT6VccNq5ryhY5fH8zYan")) {
              console.log("portalUrl ress", res);
              // sessionStorage.setItem("clientDetails", Encryption(res[0]));
              // resolve(Decryption(sessionStorage.getItem("clientDetails")));
              resolve(res[0]);
            } else {
              rs.showErrorToast("query_2Yn4NEfT6VccNq5ryhY5fH8zYan");
              reject(new Error("Invalid query"));
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },

    fetchCurrentAcademicYear() {
      return new Promise((resolve, reject) => {
        new MQL()
          .setCustomURL(this.portalCustomURL)
          .setActivity("o.[query_2PJoxChqsDwFkXZ0lNRuz7L2AFT]")
          // .setData({ clientName: fullPathVar })
          .fetch()
          .then(rs => {
            let res = rs.getActivity("query_2PJoxChqsDwFkXZ0lNRuz7L2AFT", true);
            if (rs.isValid("query_2PJoxChqsDwFkXZ0lNRuz7L2AFT")) {
              // commit(types.MUTATE_ACADEMICYEAR_SAVE_OBJ, res)
              console.log("here is current academic year", res[0]);
              resolve(Encryption(res[0]));
            } else {
              rs.showErrorToast("query_2PJoxChqsDwFkXZ0lNRuz7L2AFT");
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },

    fetchNextAcademicYear() {
      return new Promise((resolve, reject) => {
        new MQL()
          .setCustomURL(this.portalCustomURL)
          .setActivity("o.[query_2PJqEKAn0R7ODfsXIE69lxB2NAP]")
          // .setData({ clientName: fullPathVar })
          .fetch()
          .then(rs => {
            let res = rs.getActivity("query_2PJqEKAn0R7ODfsXIE69lxB2NAP", true);
            if (rs.isValid("query_2PJqEKAn0R7ODfsXIE69lxB2NAP")) {
              // commit(types.MUTATE_ACADEMICYEAR_SAVE_OBJ, res)
              console.log("here is next academic year", res[0]);
              resolve(Encryption(res[0]));
            } else {
              rs.showErrorToast("query_2PJqEKAn0R7ODfsXIE69lxB2NAP");
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    fetchCurrentFinancialYear() {
      return new Promise((resolve, reject) => {
        new MQL()
          .setCustomURL(this.portalCustomURL)
          .setActivity("o.[query_2PJmeQtlBsiSVjNLlv3Tai6To0F]")
          // .setData({ clientName: fullPathVar })
          .fetch()
          .then(rs => {
            let res = rs.getActivity("query_2PJmeQtlBsiSVjNLlv3Tai6To0F", true);
            if (rs.isValid("query_2PJmeQtlBsiSVjNLlv3Tai6To0F")) {
              // commit(types.MUTATE_ACADEMICYEAR_SAVE_OBJ, res)
              console.log("here is fetchCurrentFinancial year", res[0]);
              resolve(Encryption(res[0]));
            } else {
              rs.showErrorToast("query_2PJmeQtlBsiSVjNLlv3Tai6To0F");
            }
          })
          .catch(error => {
            reject(error);
          });
      });
    },
    // async  handleClientId () {
    //   const obtainedClientId = await this.waitForClientId()
    //   console.log('Client ID obtained:', obtainedClientId.clientId)
    //   // Perform actions with the obtained client ID
    //   // return new Promise((resolve, reject) => {

    //   new MQL()
    //     .setActivity('o.[query_2YkzxctlNebUpalIDXwCecirPqb]')
    //     .setData({
    //       clientId: obtainedClientId.clientId
    //     })
    //     .fetch()
    //     .then((rs) => {
    //       let res = rs.getActivity('query_2YkzxctlNebUpalIDXwCecirPqb', true)
    //       if (rs.isValid('query_2YkzxctlNebUpalIDXwCecirPqb')) {
    //         console.log('here is the env data and other data', res)
    //         // sessionStorage.setItem("envDetails", Encryption(res[0]));
    //         sessionStorage.setItem('clientEnvVariabels', Encryption(res[0]))
    //         // resolve(res[0]); // Resolve the promise with the result
    //       } else {
    //         rs.showErrorToast('query_2YkzxctlNebUpalIDXwCecirPqb')
    //         reject(new Error('Invalid data')) // Reject the promise if data is invalid
    //       }
    //     })
    //     .catch((error) => {
    //       reject(error) // Catch any errors during the process and reject the promise
    //     })
    //   // });
    // },
    // async  waitForClientId () {
    //   let clientId = null

    //   while (!clientId) {
    //     const decryptedData = Decryption(sessionStorage.getItem('clientDetails'))
    //     clientId = decryptedData?.clientId // Accessing the clientId property if available

    //     if (!clientId) {
    //       await new Promise(resolve => setTimeout(resolve, 1000)) // Wait for 1 second before checking again
    //     }
    //   }

    //   return { 'clientId': clientId }
    // },

    // verifyUser() {
    //   this.isLogin = false;
    // },
    changeinLang(selectedLanguage) {
      // console.log('selected Language ', selectedLanguage)
      sessionStorage.setItem("lang", selectedLanguage.code);
      // loadLanguageAsync(selectedLanguage.code)
      this.initLanguage();
    },
    // authenticate () {
    //     this.$store.dispatch('AUTH_REQUEST', { userName: this.userName, password: this.password }).then(res => {
    //       alert('Login : ' + res.isValid('Login'))
    //     })
    //       .catch(err => {
    //         alert(err)
    //         Vue.$log.error(err)
    //       })
    //   },
    login(e) {
      if (e.key == "Enter") {
        this.userLogin();
      }
    },
    keyup(e) {
      if (e.key != "Backspace") {
        document.getElementById("second").focus();
      }
      // console.log('df', e)
    },
    keyup1(e) {
      if (e.key == "Backspace") {
        document.getElementById("first").focus();
      } else {
        document.getElementById("third").focus();
      }
      // console.log('df', e)
    },
    keyup2(e) {
      if (e.key == "Backspace") {
        document.getElementById("second").focus();
      } else {
        document.getElementById("fourth").focus();
      }
      // console.log('df', e)
    },
    keyup3(e) {
      if (e.key == "Backspace") {
        document.getElementById("third").focus();
      } else {
        document.getElementById("fifth").focus();
      }
      // console.log('df', e)
    },
    keyup4(e) {
      if (e.key == "Backspace") {
        document.getElementById("fourth").focus();
      }
      // console.log('df', e)
    },
    back() {
      this.isLogin = true;
      this.resendOTP = false;
      (this.timer = ""), clearInterval(this.x);
    },
    userLogin() {
      console.log("userLogin called ");
      console.log(
        "clientdetails",
        Decryption(this.clientDetailsStore.getClientDetails).clientId
      );
      console.log(
        "clientdetailsv with sessionGetItem",
        sessionStorage.getItem("clientDetails")
      );
      new MQL()
        .setCustomURL(this.portalCustomURL)
        .setActivity("o.[Login]")
        .setData({
          clientId: Decryption(this.clientDetailsStore.getClientDetails)
            .clientId,
          password: md5(this.password),
          userName: this.userName
        })
        .fetch()
        .then(rs => {
          let res = rs.getActivity("Login", true);
          if (rs.isValid("Login")) {
            console.log("user data res", res.result);
            this.userData = res.result;
            this.tokenDetails = rs;
            if (res.result.emailVerified == 1) {
              if (
                res.result.isPasswordExpired !== undefined &&
                res.result.isPasswordExpired !== null &&
                res.result.isPasswordExpired == 1
              ) {
                // this.isPasswordExpired = true
                // this.isOTPConfirmationRequired = true;
                // this.mobileNo = p.result.mobileNumber;
                // this.emailId = p.result.emailId;
                this.userName = res.result.userName;
                //  if (res.result.otpExpired == 1) {
                this.sendOTP();
                // } else {
                //   this.$toast.add({
                //     severity: "error",
                //     summary: "Use Previous OTP",
                //     detail:
                //       "Use Previously sent OTP to login",
                //     life: 3000,
                //   });
                // }
                this.isLogin = false;
                this.maskedMobile = this.userData.mobile.replace(
                  /.(?=..)/g,
                  "*"
                );
                // console.log(this.maskedMobile)

                // this.sendOTP();
                // this.$toast.add({
                //   severity: "error",
                //   summary: "password Expired",
                //   detail:
                //     "Password for your login is expired, please verify the otp to change password",
                //   life: 3000
                // });

                this.$toast.error(
                  "Password for your login is expired, please verify the otp to change password",
                  {
                    position: "top-right",
                    duration: 5000
                  }
                );
                // this.$toast.add(("Password for your login is expired, please verify the otp to change password", {
                // duration: 6000,
                // });
              } else if (
                res.result.OTPConfirmationRequired == 1 ||
                res.result.resetPassword == 1
              ) {
                // alert("In 1")
                // alert(res.result.saveOtp+'----'+res.result.otpExpired)
                if (res.result.otpExpired == 1 || res.result.saveOtp == 2) {
                  this.sendOTP();
                } else {
                  // this.$toast.add({
                  //   severity: "success",
                  //   summary: "Use Previous OTP",
                  //   detail: "Use Previously sent OTP to login",
                  //   life: 3000
                  // });

                  this.$toast.error("Use Previously sent OTP to login", {
                    position: "top-right",
                    duration: 5000
                  });

                  this.otpSent = true;
                  this.timer = "";
                  this.startTimer();
                  // this.resendOTP=true
                }
                // this.sendOTP();
                this.isLogin = false;
                this.maskedMobile = this.userData.mobile.replace(
                  /.(?=..)/g,
                  "*"
                );
                // console.log(this.maskedMobile)
              } else if (
                res.result.OTPConfirmationRequired == 2 ||
                res.result.resetPassword == 2
              ) {
                // console.log('authenticate')
                this.authenticate1(rs);
              }
            } else {
              // this.$toast.add({
              //   severity: "error",
              //   summary: "email  not verified",
              //   detail: "Email Not Verified!",
              //   life: 3000
              // });

              this.$toast.error("Email Not Verified!", {
                position: "top-right",
                duration: 5000
              });
            }
          } else {
            rs.showErrorToast("Login");
          }
        });
    },
    sendOTP() {
      this.fetchSMSNotifications(
        5001,
        Decryption(sessionStorage.getItem("clientDetails")).clientId
      ).then(res => {
        // console.log("here is data from fetchSMSNotifications", )
        this.smsText = res[0].messageTemplate;
        this.templateId = res[0].smsTemplateId;
        // console.log(
        //   'here is data from fetchSMSNotifications',
        //   this.smsText,
        //   this.templateId
        // )
        this.fetchEmailNotifications(
          5001,
          Decryption(sessionStorage.getItem("clientDetails")).clientId
        )
          .then(res1 => {
            // console.log("email message ",res1)
            this.emailText = res1;
            // console.log(
            //   'here is sms and email text',
            //   'SMS:',
            //   this.smsText,
            //   'EMAIL:',
            //   this.emailText,
            //   'TEMPLATEID :',
            //   this.templateId
            // )
          })
          .then(() => {
            new MQL()
              .setCustomURL(
                Decryption(
                  JSON.parse(sessionStorage.getItem("clientDetailsPn"))
                    .clientDetailsStore
                ).portalCustomUrl
              )
              .setActivity("o.[GenerateOTP]")
              .setData({
                mobile: this.userData.mobile,
                email: this.userData.email,
                from: "AdvanceDU@mkcl.org",
                emailText: this.emailText,
                SMSText: this.smsText,
                templateid: this.templateId,
                userName: this.userData.userName
              })
              .fetch()
              .then(rs => {
                let res = rs.getActivity("GenerateOTP", true);
                if (rs.isValid("GenerateOTP")) {
                  // alert("In 2")
                  // alert("OTP generate",res.result.LoginOTP)
                  //   if (this.userData.saveOtp == 1) {
                  new MQL()
                    .setCustomURL(
                      Decryption(
                        JSON.parse(sessionStorage.getItem("clientDetailsPn"))
                          .clientDetailsStore
                      ).portalCustomUrl
                    )
                    .setActivity("o.[updateOtpDetails]")
                    .setData({
                      otpPassword: md5(res.result.LoginOTP),
                      userId: this.userData.userId,
                      userName: this.userData.userName
                    })
                    .fetch()
                    .then(rs => {
                      let res1 = rs.getActivity("updateOtpDetails", true);
                      if (rs.isValid("updateOtpDetails")) {
                        // alert("OTP Updated")
                        // console.log('*******************&&&&&&&&&&&&'+md5(res.result.LoginOTP))
                        this.dbOtp = md5(res.result.LoginOTP);
                      } else {
                        rs.showErrorToast("updateOtpDetails");
                      }
                    });
                  //   }

                  // console.log(res.result.LoginOTP, '**')
                  this.otpSent = true;
                  this.resendOTP = false;
                  this.timer = "";
                  this.startTimer();
                } else {
                  rs.showErrorToast("GenerateOTP");
                }
              });
          });
      });

      // Automatically generated
    },
    startTimer() {
      let self = this;
      // Set the date we're counting down to
      let countDownDate = new Date().getTime() + 3 * 60000;

      // Update the count down every 1 second
      self.x = setInterval(function() {
        // Get todays date and time
        let now = new Date().getTime();

        // Find the distance between now an the count down date
        let distance = countDownDate - now;

        // Time calculations for days, hours, minutes and seconds
        // let days = Math.floor(distance / (1000 * 60 * 60 * 24))
        // let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display the result in the element with id="demo"
        self.timer = minutes + ":" + seconds;
        // self.timer = '0'
        // If the count down is finished, write some text

        if (distance < 0) {
          self.disableVerifyBtn = true;
          self.timer = "0";
          self.otpSent = false;
          self.resendOTP = true;
          clearInterval(self.x);
          //   document.getElementById('demo').innerHTML = 'EXPIRED'
        }
      }, 1000);
    },

    verifyOtp() {
      // console.log('entered otp', this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5)
      // console.log(
      //   'otp for user entered ',
      //   md5(parseInt(this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5))
      // )
      //   console.log(
      //     "otp of digit 62993" ,
      //     md5("62993")
      //   );
      //   console.log("otp", md5(69830));
      if (this.userData.saveOtp == 1) {
        // console.log(this.userData.otpPassword)
        // console.log(md5("37798"))
        // if(this.dbOtp== md5( parseInt(this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5))){
        //    this.$toast.add({
        //           severity: "success",
        //           summary: "OTP verified",
        //           detail: "OTP Verified SuccesssFully!",
        //           life: 3000,
        //         });
        //         this.authenticate1(this.tokenDetails);
        // }else if(this.userData.otpPassword== md5( parseInt(this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5))) {
        //      this.$toast.add({
        //           severity: "success",
        //           summary: "OTP verified",
        //           detail: "OTP Verified SuccesssFully!",
        //           life: 3000,
        //         });
        //         this.authenticate1(this.tokenDetails);
        // }
        // else{
        //    this.$toast.add({
        //           severity: "error",
        //           summary: "OTP not verified",
        //           detail: "Please enter correct OTP!",
        //           life: 3000,
        //         });
        // }
        // Automatically generated
        new MQL()
          .setCustomURL(
            Decryption(
              JSON.parse(sessionStorage.getItem("clientDetailsPn"))
                .clientDetailsStore
            ).portalCustomUrl
          )
          .setActivity("o.[query_2Pp3qbLC3S7ngGzzTy8LMCpxVAm]")
          .setData({
            otpPassword: md5(
              parseInt(
                this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5
              )
            ),
            userName: this.userData.userName,
            userId: this.userData.userId,
            clientId: this.userData.clientId
          })
          // .setHeaders({})
          .fetch()
          .then(rs => {
            let res = rs.getActivity("query_2Pp3qbLC3S7ngGzzTy8LMCpxVAm", true);
            if (rs.isValid("query_2Pp3qbLC3S7ngGzzTy8LMCpxVAm")) {
              if (res.length == 1) {
                // this.$toast.add({
                //   severity: "success",
                //   summary: "OTP verified",
                //   detail: "OTP Verified SuccesssFully!",
                //   life: 3000
                // });

                this.$toast.success("OTP Verified SuccesssFully!", {
                  position: "top-right",
                  duration: 5000
                });
                this.authenticate1(this.tokenDetails);
              } else {
                // this.$toast.add({
                //   severity: "error",
                //   summary: "OTP not verified",
                //   detail: "Please enter correct OTP !",
                //   life: 3000
                // });

                this.$toast.error("Please enter correct OTP !", {
                  position: "top-right",
                  duration: 5000
                });
              }
            } else {
              rs.showErrorToast("query_2Pp3qbLC3S7ngGzzTy8LMCpxVAm");
            }
          });
      } else {
        // console.log('here')
        // Automatically generated
        new MQL()
          .setCustomURL(
            Decryption(
              JSON.parse(sessionStorage.getItem("clientDetailsPn"))
                .clientDetailsStore
            ).portalCustomUrl
          )
          .setActivity("o.[ValidateOTP]")
          .setData({
            mobile: this.userData.mobile,
            LoginOTP: this.otp1 + this.otp2 + this.otp3 + this.otp4 + this.otp5
          })
          // .setHeaders({})
          .fetch()
          .then(rs => {
            let res = rs.getActivity("ValidateOTP", true);
            if (rs.isValid("ValidateOTP")) {
              // console.log('OTP', res.result.OTP)
              if (res.result.OTP == "OTPFOUND") {
                // this.$toast.add({
                //   severity: "success",
                //   summary: "OTP verified",
                //   detail: "OTP Verified SuccesssFully!",
                //   life: 3000
                // });

                this.$toast.success("OTP Verified SuccesssFully!", {
                  position: "top-right",
                  duration: 5000
                });
                // console.log("OTP Verified", this.clcCollegeUser)
                if (
                  this.userData.resetPassword === 1 ||
                  this.userData.isPasswordExpired === 1
                ) {
                  // console.log('this.userData in adminLogin', this.userData)
                  // console.log(
                  //   ' this.userData.resetPassword',
                  //   this.userData.resetPassword
                  // )
                  // console.log(
                  //   'this.userData.isPasswordExpired',
                  //   this.userData.isPasswordExpired
                  // )
                  this.$router.push({
                    name: "newPassword",
                    query: {
                      userName: this.userData.userName,
                      mobile: this.userData.mobile,
                      emailId: this.userData.email,
                      userId: this.userData.userId,
                      resetPassword: this.userData.resetPassword,
                      isPasswordExpired: this.userData.isPasswordExpired
                    }
                  });
                }
              } else {
                // this.$toast.add({
                //   severity: "error",
                //   summary: "OTP not verified",
                //   detail: "Please enter correct OTP!",
                //   life: 3000
                // });

                this.$toast.error("Please enter correct OTP!", {
                  position: "top-right",
                  duration: 5000
                });
                // console.log('OTP INCORRECT ')
              }
            } else {
              rs.showErrorToast("ValidateOTP");
            }
          });
      }
    },
    // authenticate() {
    //   var vm = this;

    //   // let loader = this.$loading.show({
    //   //   // Optional parameters
    //   //   isFullPage: true,
    //   //   color: '#0daade',
    //   //   width: 94,
    //   //   height: 94,
    //   //   canCancel: false,
    //   //   onCancel: this.onCancel
    //   // })
    //   // console.log('GGG', this.batchId)
    //   console.log("vm.password",vm.password)

    //   vm.$store
    //     .dispatch("AUTH_REQUEST", {
    //       userName: vm.userName,
    //       password:md5(md5(vm.password)),
    //       clientId: 1
    //     })
    //     .then((res) => {
    //       // Redirect to next page after suucessfull login
    //       var token = res.headers.authorization;
    //       if (token) {
    //         if (res.isValid("Login")) {
    //           // vm.getBasicProfileOfLoggedUser()
    //           // console.log('-----', vm.basicProfile.IsTermsAndConditionChecked);
    //           // if (vm.basicProfile.IsTermsAndConditionChecked === true) {
    //           this.$store.dispatch("SET_MENU").then(() =>
    //             vm.$router.push({
    //               name: "dashboard",
    //             })
    //           );

    //           // } else {
    //           //    vm.$router.push({
    //           //   name: "termsAndCondition",
    //           // });
    //           // }
    //         } else {
    //           this.$toasted.error("Unauthorised User", { duration: 4000 });
    //         }
    //       }
    //     });

    //   // console.log('helllooo')
    //   // console.log(this.$store.state.Login.status)
    //   //  if(this.$store.state.Login.status == "loading"){

    //   //   this.$toast.add({ severity: 'error', summary: 'Data Not Saved', detail: 'Role Name should contain only Alphabets', life: 3000 })

    //   //  }

    //   // .catch((err) => {

    //   //   alert(err)
    //   //   // Vue.$log.error(err)
    //   // })

    //   // let req = {
    //   //   loginId: this.username,
    //   //   password: this.password
    //   // };
    //   // this.$MQLFetch('O.LoginService', req)
    //   //   .then(res => {
    //   //     // alert(JSON.stringify(res));
    //   //     this.$router.push("/");
    //   //   })
    //   //   .catch(error => {
    //   //     // Do in case of error
    //   //     Vue.error(error);
    //   //   });
    // },
    // forgotPassword() {
    //   console.log("inside forgot password");
    //   this.$router.push({ path: "/forgotPassword" });
    // },
    authenticate1(res) {
      console.log("res in suthenticate 1", res);
      // this.loginStore.MUTATE_AUTH_SUCCESS(res.headers.authorization, Encryption(res.raw.Login.result))
      // // .then( ()=> {
      // // this.academicYearsStore.SET_MENU()
      // this.fetchMenu()
      //   .then(() =>
      //     vm.$router.push({
      //       name: "ModuleDashboard"
      //     })
      //     // console.log("here in routing part")
      //   );
      // });
      //   var vm = this;
      //   vm.$store
      //     .dispatch("AUTH_REQUEST", {
      //       res
      //     })

      // this.$store.dispatch('setMenu', menuData)
      this.loginStore
        .MUTATE_AUTH_SUCCESS(
          res.headers.authorization,
          Encryption(res.raw.Login.result)
        )
        .then(() => {
          this.fetchMenu();
        })
        .catch(error => {
          console.error("Error:", error);
        });
    },
    fetchMenu() {
      console.log(
        "pratikkkk",
        Decryption(
          JSON.parse(sessionStorage.getItem("clientDetailsPn"))
            .clientDetailsStore
        ).clientId
      );
      // let clientId = Decryption(window.app.$store.getters.userObj).clientId
      // let roles = Decryption(window.app.$store.getters.userObj).roleId
      // let userId = Decryption(window.app.$store.getters.userObj).userId
      let clientId = Decryption(
        JSON.parse(sessionStorage.getItem("clientDetailsPn")).clientDetailsStore
      ).clientId;

      console.log(
        "pratikkkk role",
        Decryption(JSON.parse(sessionStorage.getItem("loginPn")).userObj).roleId
      );

      let roles = Decryption(
        JSON.parse(sessionStorage.getItem("loginPn")).userObj
      ).roleId;
      let userId = Decryption(
        JSON.parse(sessionStorage.getItem("loginPn")).userObj
      ).userId;

      console.log(
        "here are all clientId,roles, userId",
        clientId,
        roles,
        userId
      );
      new MQL()
        .setCustomURL(this.portalCustomURL)
        .setActivity("r.[getMenu]")
        .setData({
          clientId: clientId,
          roleId: roles.split(","),
          userId: userId
        })
        // .setHeaders({"authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJwcmF0aWtwIiwiZ3JvdXBzIjpbIiIsIiJdLCJjbGllbnRJUCI6IjEiLCJoaXRzQ291bnQiOjAsInRva2VuIjoiIiwibWV0YWRhdGEiOiIiLCJleHAiOjE2ODE3OTU4MDJ9.jjm7qnn8eUVTqOCEJygAFm-mvx6ArNNqgSF-tD3JEpE"})
        .fetch()
        .then(rs => {
          let res = rs.getActivity("getMenu", true);
          if (rs.isValid("getMenu")) {
            console.log("res", res.result);
            // commit(types.MUTATE_MENU_SAVE_OBJ, res.result)
            this.loginStore.setMenu(Encryption(res.result));
            // resolve(rs)
//            this.$router.push("/event-selection");
            this.$router.push("/Landing-Page");
} else {
            rs.showErrorToast("getMenu");
          }
        });
    }
  }
};
</script>
  
  <style></style>
  