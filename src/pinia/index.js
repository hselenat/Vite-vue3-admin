import {createPinia} from "pinia";
import useUserStore from "@/pinia/modules/user";
import useAppStore from "@/pinia/modules/app";
import useTagsStore from "@/pinia/modules/tag";

const pinia = createPinia();

export {useUserStore, useAppStore, useTagsStore};
export default pinia;
