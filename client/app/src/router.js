import { createRouter, createWebHashHistory } from "vue-router";

function loadView (view) {
  alert(view)
  return () =>
    import(/* webpackChunkName: "view-[request]" */ `@/views/${view}.vue`);
}

function loadLayout (view) {
  return () =>
    import(
      /* webpackChunkName: "view-[request]" */ `@/views/Layout/${view}.vue`
    );
}

function loadComponent (view) {
  return () =>
    import(
      /* webpackChunkName: "view-[request]" */ `@/components/formKit/${view}.vue`
    );
}



export default createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      component: loadLayout("spLayout"),
      children: [
        {
          path: "exam-center",   // <-- FIXED
          name: "examCenter",
          component: loadView("examCenter"),
          meta: { title: "examCenter", lang: "en" },
        },
      ],
    },
  ],
});
