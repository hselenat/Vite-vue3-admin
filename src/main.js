import {createApp} from "vue";
import "./style.css";
import App from "./App.vue";
import pinia from "./pinia";
import plugins from "./plugins";

createApp(App).use(pinia).use(plugins).mount("#app");
