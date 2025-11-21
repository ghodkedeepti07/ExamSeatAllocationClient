<template>
  <div class="sidebar bg-white">
      <div @click="mainStore.toggleSidebar()" class="hidden cursor-pointer flex-row items-center justify-center bg-slate-100 p-4 md:flex">
          <i class="fa-light fa-bars text-xl"></i>
      </div>
      <simplebar class="cm-wrapper">
          <div v-for="(item, index) in menu" :key="index" class="collapse-menu">
              <Menu
                  v-bind="{
                      level: 0,
                      icon: item.icon,
                      title: item.title,
                      children: item.children,
                      to: item.to
                  }"
                  :sideStatus="mainStore.sidebarCollapsed"
              />
          </div>
      </simplebar>
      <!-- <div class="collapse" v-for="(ci, index) in collapseList" :key="index">
          <input type="radio" name="sidebar-accordion" />
          <div class="collapse-title flex flex-row items-center justify-between pe-4">
              <div class="text-slate-700 hover:text-slate-700">
                  <i class="fa-light fa-house me-2 text-base"></i>
                  <span class="text-base font-medium">
                      {{ ci.title }}
                  </span>
              </div>
              <i class="fa-light fa-chevron-down hover:text-slate-700"></i>
          </div>
          <div class="collapse-content bg-slate-100">
              <ul class="list-none">
                  <li
                      class="flex flex-row items-center justify-between text-base font-medium text-slate-700"
                      v-for="(cinner, cindex) in ci.innerList"
                      :key="cindex"
                  >
                      <div class="collapse">
                          <input type="radio" name="lvl" />
                          <div class="collapse-title flex flex-row items-center justify-between py-0 pl-0 pr-0">
                              <div>
                              <i class="fa-light fa-bars me-2"></i>
                              {{ cinner.innerTitle }}
                              </div>
                              <i v-if="cinner.innerList" class="fa-light fa-chevron-down hover:text-slate-700"></i>
                          </div>
                          <div
                              class="collapse-content bg-slate-200"
                              v-if="cinner.innerList"
                          >
                              <ul class="list-none">
                                  <li
                                      class="flex flex-row items-center justify-between text-base font-medium text-slate-700"
                                      v-for="(clvl, clvlIndex) in cinner.innerList"
                                      :key="clvlIndex"
                                  >
                                      <div class="collapse">
                                          <input type="radio" name="lvl-2" />
                                          <div
                                              class="collapse-title flex flex-row items-center justify-between py-0 pl-0 pr-0"
                                          >
                                              <div>
                                              {{ clvl.innerTitle }}
                                              </div>
                                              <i class="fa-light fa-plus hover:text-slate-700"></i>
                                          </div>
                                          <div
                                              class="collapse-content bg-slate-300"
                                              v-if="clvl.innerList"
                                          >
                                              <ul class="list-none">
                                                  <li
                                                      class="my-3 flex flex-row items-center justify-between text-base font-medium text-slate-700"
                                                      v-for="(clvl2, clvl2Index) in clvl.innerList"
                                                      :key="clvl2Index"
                                                      :class="clvl2Index === 2 ? 'mb-0' : ''"
                                                  >
                                                      {{ clvl2.innerTitle }}
                                                  </li>
                                              </ul>
                                          </div>
                                      </div>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </li>
              </ul>
          </div>
      </div> -->
  </div>
</template>

<script>
import { main } from "@/store/index";
import Menu from "@/components/common/Menu.vue";
import { login } from "../../store/modules/login.js";
import { Encryption, Decryption } from "@/plugins/Encryption.js";
import _, { forIn } from 'lodash'
export default {
//     setup() {

//     // const clientDetailsStore = clientDetails();
//     // const academicYearsStore = academicYears();
//     return { loginStore };
//   },
components: {
  Menu,
},
data() {
  return {
    menu: [
      {
          title: 'Portal Management',
          icon: 'fa-light fa-home',
          children: [
              {
                  title: 'Inner Portal',
                  icon: 'fa-light fa-home',
                  to: '/',
              },
              {
                  title: 'Manage Portal',
                  children: [
                      {
                          title: 'Users',
                          to: '/',
                      },
                      {
                          title: 'Accounts',
                          to: '/',
                      }
                  ],
              },
              {
                  title: 'Outer Portal',
                  to: '/',
              },
              {
                  title: 'Parent Portal',
                  to: '/',
              },
              {
                  title: 'Child Portal',
                  to: '/',
              },
          ],
      },
      {
          title: 'Invoice Management',
          to: '/',
      },
      {
          title: 'User Profile',
          icon: 'fa-light fa-dashboard',
          to: '/'
      },
      {
          title: 'Members',
          icon: 'fa-light fa-users',
          children: [
              {
                  title: 'Profile',
              },
              {
                  title: 'Account',
              },
              {
                  title: 'List',
              }
          ],
      },
      {
          title: 'Admin Profile',
          icon: 'fa-light fa-dashboard',
          to: '/'
      },
      {
          title: 'Masters',
          icon: 'fa-light fa-dashboard',
          to: '/'
      },
    ]
    // menu: [
    //   {
    //       title: 'Portal Management',
    //       icon: 'fa-light fa-home',
    //       children: [
    //           {
    //               title: 'Inner Portal',
    //               icon: 'fa-light fa-home',
    //               to: '/',
    //           },
    //           {
    //               title: 'Manage Portal',
    //               children: [
    //                   {
    //                       title: 'Users',
    //                       to: '/',
    //                   },
    //                   {
    //                       title: 'Accounts',
    //                       to: '/',
    //                   }
    //               ],
    //           },
    //           {
    //               title: 'Outer Portal',
    //               to: '/',
    //           },
    //           {
    //               title: 'Parent Portal',
    //               to: '/',
    //           },
    //           {
    //               title: 'Child Portal',
    //               to: '/',
    //           },
    //       ],
    //   },
    //   {
    //       title: 'Invoice Management',
    //       to: '/',
    //   },
    //   {
    //       title: 'User Profile',
    //       icon: 'fa-light fa-dashboard',
    //       to: '/'
    //   },
    //   {
    //       title: 'Members',
    //       icon: 'fa-light fa-users',
    //       children: [
    //           {
    //               title: 'Profile',
    //           },
    //           {
    //               title: 'Account',
    //           },
    //           {
    //               title: 'List',
    //           }
    //       ],
    //   },
    //   {
    //       title: 'Admin Profile',
    //       icon: 'fa-light fa-dashboard',
    //       to: '/'
    //   },
    //   {
    //       title: 'Masters',
    //       icon: 'fa-light fa-dashboard',
    //       to: '/'
    //   },
    // ]
    // menu:[],
  };
},
setup() {
  const mainStore = main();
  const loginStore = login();
  return { mainStore , loginStore};
},
created(){
    this.prepareMenu();
},
methods: {
    prepareChildMenu(items){
        console.log(items);
    },
    prepareParentMenu(item){
        console.log(this.prepareChildMenu(item.children))
        return {title: item.title, to: item.routeName, icon:item.menuIcon}
    },
//   toggleSidebar () {
//     this.sCollapsed = !this.sCollapsed
//     this.$emit('toggleElements', this.sCollapsed)
//   },
//   prepareMenu() {
//   let data = Decryption(JSON.parse(sessionStorage.getItem("login")).menu).filter(item => {
//     return item.moduleId == localStorage.getItem('moduleKey') && item.internalMenu === 2;
//   });
// console.log("datadatadata",data)
//   data = _.uniqWith(data, (arrVal, othVal) => {
//     return arrVal.menuName === othVal.menuName;
//   });
//   console.log("after uniquedatadatadata",data)
//   let mappedData = _.groupBy(data, x => x.parentMenuId);
//   let parent = mappedData[0];

//   let final = parent.map(x => {
//     x.title = x.menuName;
//     delete x.menuName;
//     x.to = x.routeName;
//     x.icon = x.menuIcon;
//     // console.log("final final final",final)

//     let child = mappedData[x.menuId];

//     if (child != undefined) {
//       for (let i = 0; i < child.length; i++) {
//         child[i].title = child[i].menuName;
//         child[i].to = child[i].routeName;
//         child[i].icon = child[i].menuIcon;
//         console.log("child child child",child)

//         let subChild = mappedData[child[i].menuId];

//         if (subChild != undefined) {
//           for (let k = 0; k < subChild.length; k++) {
//             subChild[k].label = subChild[k].menuName;
//             subChild[k].to = subChild[k].routeName;
//             subChild[k].icon = subChild[k].menuIcon;
//           }
//           child[i].items = subChild;
//           child[i].items = child[i].items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
//         }
//         console.log("subChild subChild subChild",subChild)

//       }
//       x.items = mappedData[x.menuId];
//       x.items = x.items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
//     }

//     return x;
//   });
//   console.log("final final final", final)

//   this.menu = final.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);

//   console.log("Prepared menu:", this.menu);
// }
prepareMenu() {
  let data = Decryption(JSON.parse(sessionStorage.getItem("loginPn")).menu).filter(item => {
    return item.moduleId == localStorage.getItem('moduleKey') && item.internalMenu === 2;
  });

  data = _.uniqWith(data, (arrVal, othVal) => {
    return arrVal.menuName === othVal.menuName;
});
// const parentMenu = data.filter((d) => d.parentMenuId === 0)
// console.log(this.prepareParentMenu(parentMenu[1]));
//   return 

  let mappedData = _.groupBy(data, x => x.parentMenuId);
  console.log("-------------------------",mappedData);
  let parent = mappedData[0];

  let final = parent.map(x => {
    x.title = x.menuName;
    delete x.menuName;
    x.to = x.routeName;
    x.icon = x.menuIcon;

    let child = mappedData[x.menuId];

    if (child != undefined) {
      for (let i = 0; i < child.length; i++) {
        child[i].title = child[i].menuName;
        child[i].to = child[i].routeName;
        child[i].icon = child[i].menuIcon;

        let subChild = mappedData[child[i].menuId];

        if (subChild != undefined) {
          for (let k = 0; k < subChild.length; k++) {
            subChild[k].title = subChild[k].menuName;
            subChild[k].to = subChild[k].routeName;
            subChild[k].icon = subChild[k].menuIcon;
          }
          child[i].children = subChild; 
          child[i].children = child[i].children.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
        }
      }
      x.children = mappedData[x.menuId]; 
      x.children = x.children.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
    }

    return x;
  });

//   const aa = final.map((d )=>{
//     return{
//         ...this.prepareMenuList(d),
//     }
//   })
//   console.log("aasdasasd",aa)

//   this.menu.push(final.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1)) 
this.menu = final.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
//   console.log("Prepared menu:", this.menu);
}

},
mounted() {
    this.prepareMenu();
  // Accessing stored menus and filtering them according to module Key set in session storage
 console.log("this.loginStore.getMenu")
//   let data = Decryption(
//         JSON.parse(sessionStorage.getItem("login")).menu).filter(item => {
//     if (item.moduleId == localStorage.getItem('moduleKey') && (item.internalMenu == 2)) {
//       return item;
//     }
//   });

//   // Remove duplicate menu names
//   data = _.uniqWith(data, (arrVal, othVal) => {
//     return arrVal.menuName === othVal.menuName;
//   });

//   // Group menus by parentMenuId
//   let mappedData = _.groupBy(data, x => x.parentMenuId);

//   // Get parent menus (menus with parentMenuId = 0)
//   let parent = mappedData[0];

//   // Organize data into the desired structure
//   let final = parent.map(x => {
//     x.label = x.menuName;
//     delete x.menuName;
//     x.to = x.routeName;
//     x.icon = x.menuIcon;

//     let child = mappedData[x.menuId];

//     if (child != undefined) {
//       for (let i = 0; i < child.length; i++) {
//         child[i].label = child[i].menuName;
//         child[i].to = child[i].routeName;
//         child[i].icon = child[i].menuIcon;

//         let subChild = mappedData[child[i].menuId];

//         if (subChild != undefined) {
//           for (let k = 0; k < subChild.length; k++) {
//             subChild[k].label = subChild[k].menuName;
//             subChild[k].to = subChild[k].routeName;
//             subChild[k].icon = subChild[k].menuIcon;
//           }
//           child[i].items = subChild;
//           child[i].items = child[i].items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
//         }
//       }
//       x.items = mappedData[x.menuId];
//       x.items = x.items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);
//     }

//     return x;
//   });

//   // Sort the final structure by menuOrder
//   this.menu = final.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1);


    console.log("side bar caled ", this.menu)
      var main = document.querySelector('#main');
      var sideRadio = document.querySelectorAll('.sidebar input[name*="level-"]');
      // var sideRadioLevel0 = document.querySelectorAll('.sidebar input[name*="level-0"]');
      // var sideLink = document.querySelectorAll('.sidebar .cm-holder-link a');

      // sideLink.forEach(function(el){
      //     el.addEventListener('click', function(){
      //         var elActive = document.querySelector('input[name="level-0"].active');
      //         if ( elActive ) {
      //             elActive.classList.remove('active');
      //         }
      //         sideRadioLevel0.forEach(function(elRadio){
      //             elRadio.checked = false;
      //         });
      //     });
      // });
      sideRadio.forEach(function(elRadio){
          elRadio.addEventListener('click', function() {
              var level = this.getAttribute('name');
              var elLevel = document.querySelectorAll('input[name="' + level +'"]');

              if ( main.classList.contains('sidebar-collapsed') && level == 'level-0' ) {
                  var elContent = this.nextSibling.nextSibling;
                  if ( this.classList.contains('active') ) {
                      this.classList.remove('active');
                      this.checked = false;
                      if ( elContent ) {
                          this.nextSibling.nextSibling.style.height = '';
                      }
                  } else {
                      var elActive = document.querySelector('input[name="' + level +'"].active');
                      if ( elActive ) {
                          elActive.classList.remove('active');
                          if ( elActive.nextSibling.nextSibling ) {
                              elActive.nextSibling.nextSibling.style.height = '';
                          }
                      }
                      this.classList.add('active');
                      if ( elContent ) {
                          this.nextSibling.nextSibling.style.height = 'auto';
                      }
                  }
              } else {
                  if ( this.classList.contains('active') ) {
                      if ( this.classList.contains('collapsing') ) {
                          return;
                      }
                      this.classList.remove('active');
                      this.checked = false;
                      slide(this, 'close');
                  } else {
                      // elLevel.forEach(function(elLevelSingle){
                      //     elLevelSingle.addEventListener('change', function(){
                      //         elLevel.forEach(function(elLevelOne) {
                      //             if ( elLevelOne.classList.contains('active') ) {
                      //                 elLevelOne.classList.remove('active');
                      //                 slide(elLevelOne, 'close');
                      //             }
                      //         });
                      //     });
                      // });
                      var elActive = document.querySelector('input[name="' + level +'"].active');
                      if ( elActive ) {
                          elActive.classList.remove('active');
                          slide(elActive, 'close');
                      }
                      this.classList.add('active');
                      slide(this, 'open');
                      // console.log(this + ' add active');
                      if ( main.classList.contains('sidebar-collapsed') && this.parentElement.classList.contains('cm-holder-link') ) {
                          var elMainActive = document.querySelector('input[name="level-0"].active');
                          elMainActive.classList.remove('active');
                          elMainActive.checked = false;
                          elMainActive.nextSibling.nextSibling.style.height = '';
                      }
                  }
              }
          });
      });
      function slide(el, state) {
          if ( el.nextSibling.nextSibling ) {
              var elContent = el.nextSibling.nextSibling;
              var elHeight = el.nextSibling.nextSibling.scrollHeight;

              if ( state == 'open' ) {
                  // console.log(elHeight);
                  el.classList.add('collapsing');
                  elContent.style.height = elHeight + 'px';

                  elContent.addEventListener('transitionend', function() {
                      elContent.style.height = 'auto';
                      el.classList.remove('collapsing');
                  }, { once: true });
              } else if ( state == 'close' ) {
                  // console.log('close');
                  el.classList.add('collapsing');
                  elContent.style.height = elHeight + 'px';
                  el.nextSibling.nextSibling.scrollHeight;
                  elContent.style.height = '0';
                  elContent.addEventListener('transitionend', function() {
                      el.classList.remove('collapsing');
                      // console.log(el.name + 'collapsed');
                  }, { once: true });
              }
          }
      }
  },

};
</script>

<style></style>
