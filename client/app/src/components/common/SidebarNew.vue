<template>
  <aside
    id="sidebar"
    class="sidebar"
    :class="[sCollapsed ? 'sidebar-collapsed' : '']"
  >
    <!-- <div class="navbar-brand">
      <img src="@/assets/img/logo_du.svg" alt="Digital University">
    </div> -->
    <ScrollPanel class="scrollpanel-x">
      <div
        @click="toggleSidebar()"
        class="btn-sidebar-toggle"
      >
        <i class="fa-light fa-bars" />
      </div>
      <PanelMenu
        :model="items"
        class="nav-main"
      >
        <template #item="{item}">
          <router-link
            :to="item.to"
            :class="item.items ? 'p-menuitem-with-toggleable' : ''"
          >
            <i
              v-if="item.icon"
              :class="item.icon"
            />
            <span class="item-title">{{ item.label }}</span>
          </router-link>
          <i
            v-if="item.items"
            class="fa-light fa-chevron-right menu-toggle"
          />
          <span
            v-if="item.title"
            class="item-toggler-title"
          >
            <i
              v-if="item.icon"
              :class="item.icon"
            />
            <span class="item-toggler-title-text">{{ item.label }}</span>
          </span>
        </template>
      </PanelMenu>
    </ScrollPanel>
  </aside>
</template>

<script>
import ScrollPanel from 'primevue/scrollpanel'
import PanelMenu from 'primevue/panelmenu'
import _, { forIn } from 'lodash'
import { Encryption, Decryption } from "@/plugins/Encryption.js";

export default {
  name: 'TheSidebar',
  components: {
    ScrollPanel,
    PanelMenu
  },
  data () {
    return {
      items: [],
      // items: [
      //   {
      //     label: 'Course Definition',
      //     title: 'Course Definition',
      //     to: '/',
      //     icon: 'fa-light fa-file',
      //     items: [
      //       {
      //         label: 'Schedule Management',
      //         to: '/',
      //         icon: 'fa-light fa-calendar'
      //       },
      //       {
      //         label: 'Center Management',
      //         to: '/',
      //         icon: 'fa-light fa-building',
      //         items: [
      //           {
      //             label: 'Center Management',
      //             to: '/',
      //             icon: 'fa-light fa-building'
      //           },
      //           {
      //             label: 'Center Management',
      //             to: '/',
      //             icon: 'fa-light fa-building'
      //           },
      //           {
      //             label: 'Exam Form Management',
      //             to: '/',
      //             icon: 'fa-light fa-file-pen',
      //             items: [
      //               {
      //                 label: 'Exam Form Management',
      //                 to: '/',
      //                 icon: 'fa-light fa-file-pen'
      //               },
      //               {
      //                 label: 'Exam Form Management',
      //                 to: '/',
      //                 icon: 'fa-light fa-file-pen'
      //               },
      //               {
      //                 label: 'Exam Form Management',
      //                 to: '/',
      //                 icon: 'fa-light fa-file-pen'
      //               }
      //             ]
      //           }
      //         ]
      //       },
      //       {
      //         label: 'Seat Management',
      //         to: '/',
      //         icon: 'fa-light fa-users'
      //       }
      //     ]
      //   },
      //   {
      //     label: 'Role Management',
      //     to: '/role-management',
      //     icon: 'fa-light fa-calendar-xmark'
      //   },
      //   {
      //     label: 'Users',
      //     title: 'Users',
      //     to: '/',
      //     icon: 'fa-light fa-file-chart-column',
      //     items: [
      //       {
      //         label: 'New',
      //         to: '/',
      //         icon: 'fa-light fa-plus'
      //       },
      //       {
      //         label: 'Delete',
      //         to: '/',
      //         icon: 'fa-light fa-trash'
      //       }
      //     ]
      //   },

      // ],
      sCollapsed: true
    }
  },
  mounted () {
    // console.log('sidebar')
    this.prepare()
  },
  methods: {
    toggleSidebar () {
      this.$emit('toggleElements', this.sCollapsed)
      this.sCollapsed = !this.sCollapsed
    },
    prepare () {
      // acessing stored menus and filtering them according to module Key set in session storage
      // let data = this.Decryption(this.$store.state.Store.menu).filter(item => {
      console.log("decrypted menus", Decryption(
        JSON.parse(sessionStorage.getItem("login")).menu

      ))
        let data = Decryption(
        JSON.parse(sessionStorage.getItem("login")).menu).filter(item => {
        if (item.moduleId == localStorage.getItem('moduleKey') && (item.internalMenu == 2)) {
          return item
        }
        // console.log("here is menu item ", item)
      })
      // if user has multiple role then data might contain duplicate menu name,to get only unique menu names we used following function
      data = _.uniqWith(data, function (arrVal, othVal) {
        return arrVal.menuName === othVal.menuName
      })
      //  console.log("data",data)
      // currently data have all menus including parent and chlid;to differntiate them we are grouping them according
      // to their parent id ,which will group all parent menu aginst key "0",and child menu to their respective parent menu key
      let mappedData = _.groupBy(data, function (x) {
        return x.parentMenuId
      })
      // console.log("mappedData", mappedData)
      //  console.log("!!",mappedData)
      let parent = mappedData[0]
      //  console.log("menu",parent)
      let final = parent.map(x => {
        // console.log(x)
        x.label = x.menuName
        delete x.menuName
        x.to = x.routeName
        x.icon = x.menuIcon
        let child = mappedData[x.menuId]
        if (child != undefined) {
          for (let i = 0; i < child.length; i++) {
            child[i].label = child[i].menuName
            // ch[i].items=[]
            child[i].to = child[i].routeName
            child[i].icon = child[i].menuIcon
            let subChild = mappedData[child[i].menuId]
            //  console.log("~~~~~~",subch !=undefined,subch)
            if (subChild != undefined) {
              for (let k = 0; k < subChild.length; k++) {
              // console.log("parent",child[i].menuId,"==ch",subChild[k])
                subChild[k].label = subChild[k].menuName

                subChild[k].to = subChild[k].routeName
                subChild[k].icon = subChild[k].menuIcon
              }
              //  console.log("~~~~",subChild             )
              child[i].items = subChild
              child[i].items = child[i].items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1)
            }

            // console.log('ch', child[i])
          }
          x.items = mappedData[x.menuId]
          x.items = x.items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1)
        }

        return x
      })
      //  console.log("final",final,typeof(this.items))
      this.items = final

      this.items = this.items.sort((t1, t2) => t1.menuOrder < t2.menuOrder ? -1 : 1)
    }
  }
}
</script>

<style>
</style>
