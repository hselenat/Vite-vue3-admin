import router from "@/router";
import {useUserStore} from "@/pinia/modules/user";
import {getToken} from "@/utils/webStorage";
import nProgress from "nprogress";

// 白名单，不需要登录即可访问
const whiteList = ["/login"];

// 是否已经加载路由
let routerIsLoaded = false;

// 是否加载本地路由
let isLocal = import.meta.env.VITE_IS_LOCAL === "true";

// 加载路由
export const loadRouters = async () => {
  // 拿到用户信息
  const userStore = useUserStore();
  await userStore.getUserInfo();
  routerIsLoaded = true;
};

// 路由守卫
router.beforeEach(async (to, from, next) => {
  // 加载进度条
  nProgress.start();
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title;
  }
  if (to.path === "/login") {
    routerIsLoaded = false;
  }
  // 白名单以内的直接跳转进入
  if (whiteList.includes(to.path)) {
    next();
    return;
  }
  // 判断是否需要登录
  if (getToken()) {
    // 判断路由是否已经加载
    if (routerIsLoaded) {
      if (to.matched.length) {
        next();
      } else {
        next("404");
      }
    } else {
      // 路由未加载时则等待路由加载完成后，进行下一步
      await loadRouters();
      next(to.path);
    }
  } else {
    // 未登录时，重定向到登录页
    next();
  }
});

router.afterEach(() => {
  // 加载进度条完成
  nProgress.done();
});
