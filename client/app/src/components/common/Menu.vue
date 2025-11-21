    <template>
  <div v-if="!children.length == 0" class="cm-holder" :class="{'cm-holder-main' : level == 0}">
    <input type="radio" :name="'level-' + level" />
    <div class="cm-title">
      <i v-if="icon" :class="'cm-icon fa-light ' + icon"></i>
      <span class="cm-title-text">{{ title }}</span>
      <i class="cm-icon-down fa-light fa-chevron-down"></i>
    </div>
    <div class="cm-content">
      <!-- <div v-if="sideStatus" class="cm-content-title">
        <i v-if="icon" :class="'cm-icon ' + icon"></i>
        <span class="cm-title-text">{{ title }}</span>
      </div> -->
      <simplebar class="cm-inner-holder">
        <div class="collapse-menu" v-for="(item, index) in children" :key="index">
          <recursive-menu
            v-bind="{
                            level: level + 1,
                            title: item.title,
                            children: item.children,
                            to: item.to,
                            icon: item.icon
                        }"
          />
        </div>
      </simplebar>
    </div>
  </div>
  <div v-else class="cm-holder cm-holder-link" :class="{'cm-holder-main' : level == 0}">
    <input type="radio" :name="'level-' + level" @click="$router.push(to)" />
    <router-link class="cm-title" :to="to">
      <i v-if="icon" :class="'cm-icon ' + icon"></i>
      <span class="cm-title-text">{{ title }}</span>
    </router-link>
  </div>
</template>

    <script>
export default {
  name: "recursive-menu",
  props: {
    level: {
      type: Number,
      required: true
    },
    icon: {
      type: String,
      default: "fa-light fa-bars"
    },
    title: {
      type: String,
      required: true
    },
    children: {
      type: Array,
      default: () => []
    },
    to: {
      type: String,
      default: "/dashboard"
    },
    sideStatus: {
      type: Boolean
    }
  },
  data() {
    return {};
  },
  methods: {}
};
</script>

    <style>
</style>
