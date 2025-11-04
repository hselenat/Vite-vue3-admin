const useUserStore = defineStore("user", {
  state: () => {
    return {
      token: "",
      userInfo: {},
      routes: [],
      buttons: [],
    };
  },
  actions: {
    login(data) {
      this.token = data.token;
    },
    getUserInfo() {
      return new Promise((resolve, reject) => {
        if (this.userInfo) {
          resolve(this.userInfo);
        } else {
          reject("用户信息不存在");
        }
      });
    },
  },
});
