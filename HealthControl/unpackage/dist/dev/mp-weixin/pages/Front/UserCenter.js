"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const store_index = require("../../store/index.js");
require("../../utils/http.js");
require("../../utils/cache.js");
if (!Array) {
  const _easycom_uni_nav_bar2 = common_vendor.resolveComponent("uni-nav-bar");
  const _easycom_footer_bar2 = common_vendor.resolveComponent("footer-bar");
  (_easycom_uni_nav_bar2 + _easycom_footer_bar2)();
}
const _easycom_uni_nav_bar = () => "../../uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar.js";
const _easycom_footer_bar = () => "../../components/footer-bar/footer-bar.js";
if (!Math) {
  (_easycom_uni_nav_bar + _easycom_footer_bar)();
}
const _sfc_main = {
  __name: "UserCenter",
  setup(__props) {
    const commonStore = store_index.useCommonStore();
    const defaultHeadImage = common_vendor.ref(common_assets.userInfoIcon);
    common_vendor.computed(() => commonStore.Token);
    const UserInfo = common_vendor.computed(() => commonStore.UserInfo);
    common_vendor.computed(() => commonStore.RoleType);
    common_vendor.computed(() => commonStore.UserId);
    common_vendor.onLoad(() => {
      if (commonStore.CheckIsLogin()) {
        setTimeout(() => {
          getUserInfo();
        }, 100);
      }
    });
    const getUserInfo = async () => {
      await commonStore.GetInfo();
    };
    const logout = () => {
      commonStore.Logout();
    };
    const navigateTo = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          dark: true,
          fixed: true,
          shadow: true,
          ["background-color"]: "var(--primary-color)",
          ["status-bar"]: true,
          title: "个人中心"
        }),
        b: common_vendor.unref(UserInfo).ImageUrls || defaultHeadImage.value,
        c: common_vendor.t(common_vendor.unref(UserInfo).Name),
        d: common_vendor.t(common_vendor.unref(UserInfo).RoleTypeFormat),
        e: common_vendor.unref(UserInfo).OpenId
      }, common_vendor.unref(UserInfo).OpenId ? {} : {}, {
        f: common_vendor.o(($event) => navigateTo("/pages/Front/UserInfoEdit")),
        g: common_vendor.unref(common_assets.UserInfoIcon),
        h: common_vendor.o(($event) => navigateTo("/pages/Front/UserInfoEdit")),
        i: common_vendor.unref(common_assets.PasswordEditIcon),
        j: common_vendor.o(($event) => navigateTo("/pages/Front/PasswordEdit")),
        k: common_vendor.unref(common_assets.MyHealthArticleIcon),
        l: common_vendor.o(($event) => navigateTo("/pages/Front/MyHealthArticleList")),
        m: common_vendor.unref(common_assets.MyRecipeIcon),
        n: common_vendor.o(($event) => navigateTo("/pages/Front/MyRecipeList")),
        o: common_vendor.unref(common_assets.CollectRecordListIcon),
        p: common_vendor.o(($event) => navigateTo("/pages/Front/CollectRecordList")),
        q: common_vendor.unref(common_assets.LikeRecordListIcon),
        r: common_vendor.o(($event) => navigateTo("/pages/Front/LikeRecordList")),
        s: common_vendor.unref(common_assets.WeChatBindIcon),
        t: common_vendor.o(($event) => navigateTo("/pages/Front/WeChatBind")),
        v: common_vendor.o(logout)
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-937a22e8"], ["__file", "D:/ProjectWork/workspace/WeChatProjects/HealthControl/HealthControl/pages/Front/UserCenter.vue"]]);
wx.createPage(MiniProgramPage);
