import {createPinia} from "pinia";
import useUserStore from "@/pinia/modules/user";

const pinia = createPinia();
export {useUserStore};
export default pinia;
