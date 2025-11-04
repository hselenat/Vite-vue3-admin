import {
  getToken,
  setToken,
  getUserInfo as getUserInfoStore,
  setUserInfo,
} from "@/utils/webStorage";
import {login, logout} from "@/api/user";
import {isLocal} from "@/utils/helper";
import {innerRoutes} from "@/router/router.config";
import {flattenTree} from "@/utils/dealData";

const useUserStore = defineStore("user", {
  state: () => {
    return {
      token: getToken(),
      userInfo: getUserInfoStore(),
      routes: [],
      buttons: [],
    };
  },
  actions: {
    login(data) {
      return new Promise((resolve, reject) => {
        login(data)
          .then((res) => {
            this.token = res.data;
            setToken(this.token);
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    getUserInfo() {
      return new Promise((resolve, reject) => {
        if (isLocal()) {
          this.userInfo = {
            nickName: "本地用户",
          };
          this.buttons = ["system:role:delete", "system:role:config"];
          // 本地化个人信息
          setUserInfo(this.userInfo);
          // 动态加载路由
          this.routes = innerRoutes;
          flattenTree(this.routes).forEach((item) => {
            router.addRoute("layout", item);
          });
          resolve(this.userInfo);
        } else {
          // TODO: 从接口获取用信息
          console.log("api: getUserInfo");
          reject("用户信息不存在");
        }
      });
    },
    logout() {
      return new Promise((resolve, reject) => {
        logout()
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          })
          .finally(() => {
            this.fedLogout();
          });
      });
    },
    fedLogout() {
      clearStorage();
      router.push("/login");
      window.location.reload();
    },
  },
});

export default useUserStore;
