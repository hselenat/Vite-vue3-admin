import axios from "axios";
import {getToken} from "@/utils/webStorage";

import qs from "qs";

const service = axios.create({
  baseURL: "/api",
  // 是否携带cookie
  withCredentials: true,
  timeout: 60000,
});

// 字节流下载flag
let isBlob = false;
// axios 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // 根据请求头判断是否是字节流
    isBlob = config.responseType === "blob";
    // 处理头部信息，添加token
    config.headers["Authorization"] = getToken();
    // 请求为表单
    if (config.contentType === "form") {
      config.headers["Content-Type"] = "application/x-www-form-urlencoded";
    }

    // get请求包含数据，参数进行序列化处理
    if (config.method === "get" && config.params) {
      config.paramsSerializer = (params) => {
        return qs.stringify(params, {arrayFormat: "repeat"});
      };
    }
    // 请求的参数为空时，默认给一个空对象，防止请求报错
    config.params = config.params || {};
    config.data = config.data || {};
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);

service.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    // 文件下载场景：如果是字节流下载，直接抛出response字节流，不走code验证
    if (isBlob) {
      return response;
    }
    const res = response.data;
    // 服务端未返回200
    if (res.code !== 200) {
      ELMessage.error({
        message: res.msg || "请求失败",
        type: "error",
        duration: 3000,
      });

      // 401: token失效
      if (res.code === 401) {
        ELMessage.confirm("登录状态已过期，是否重新登录？", "系统提示", {
          confirmButtonText: "重新登录",
          cancelButtonText: "取消",
          type: "warning",
        }).then(() => {
          // 跳转登录页
          const router = useRouter();
          router.push("/login");
        });
      }

      return Promise.reject(new Error(res.msg || "请求失败"));
    } else {
      return res;
    }
  },
  (error) => {
    // 超出 2xx 范围的状态码都会触发该函数。比如enginx，dns错误
    // 对响应错误做点什么
    ELMessage({
      message: error.msg || "请求失败",
      type: "error",
      duration: 3000,
    });
    return Promise.reject(error);
  }
);

export default service;
