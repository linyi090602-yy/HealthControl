"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const utils_http = require("../../utils/http.js");
require("../../utils/cache.js");
require("../../common/assets.js");
if (!Array) {
  const _easycom_uni_nav_bar2 = common_vendor.resolveComponent("uni-nav-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_footer_bar2 = common_vendor.resolveComponent("footer-bar");
  (_easycom_uni_nav_bar2 + _easycom_uni_icons2 + _easycom_footer_bar2)();
}
const _easycom_uni_nav_bar = () => "../../uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_footer_bar = () => "../../components/footer-bar/footer-bar.js";
if (!Math) {
  (_easycom_uni_nav_bar + _easycom_uni_icons + _easycom_footer_bar)();
}
const _sfc_main = {
  __name: "Discover",
  setup(__props) {
    const commonStore = store_index.useCommonStore();
    common_vendor.computed(() => commonStore.Token);
    common_vendor.computed(() => commonStore.UserInfo);
    common_vendor.computed(() => commonStore.UserId);
    const hotArticleList = common_vendor.ref([]);
    const hotRecipeList = common_vendor.ref([]);
    common_vendor.onLoad(async () => {
      await GetHotArticleListApi();
      await GetHotRecipeListApi();
    });
    common_vendor.onShow(async () => {
      await GetHotArticleListApi();
      await GetHotRecipeListApi();
    });
    const GetHotArticleListApi = async () => {
      try {
        const response = await utils_http.Post("/HealthArticle/List", {
          Page: 1,
          Limit: 5,
          AuditStatus: 2,
          SortItem: {
            FieldName: "ViewCount",
            IsAsc: false
          }
        });
        if (response.Success && response.Data && response.Data.Items) {
          hotArticleList.value = response.Data.Items;
        }
      } catch (error) {
        console.error("获取热门健康知识失败:", error);
        hotArticleList.value = [];
      }
    };
    const GetHotRecipeListApi = async () => {
      try {
        const response = await utils_http.Post("/Recipe/List", {
          Page: 1,
          Limit: 5,
          SortItem: {
            FieldName: "ViewCount",
            IsAsc: false
          }
        });
        if (response.Success && response.Data && response.Data.Items) {
          hotRecipeList.value = response.Data.Items;
        }
      } catch (error) {
        console.error("获取推荐食谱失败:", error);
        hotRecipeList.value = [];
      }
    };
    const ToHealthArticleList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthArticleList"
      });
    };
    const ToRecipeList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/RecipeList"
      });
    };
    const ToHealthView = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthView"
      });
    };
    const ToAiAnalyse = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/AiAnalyse"
      });
    };
    const goToArticleDetail = (articleId) => {
      common_vendor.index.navigateTo({
        url: `/pages/Front/HealthArticleDetail?HealthArticleId=${articleId}`
      });
    };
    const goToRecipeDetail = (recipeId) => {
      common_vendor.index.navigateTo({
        url: `/pages/Front/RecipeDetail?RecipeId=${recipeId}`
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
          title: "发现"
        }),
        b: common_vendor.o(($event) => ToHealthArticleList()),
        c: common_vendor.o(($event) => ToRecipeList()),
        d: common_vendor.o(($event) => ToHealthView()),
        e: common_vendor.o(($event) => ToAiAnalyse()),
        f: hotRecipeList.value.length === 0
      }, hotRecipeList.value.length === 0 ? {} : {}, {
        g: common_vendor.f(hotRecipeList.value, (recipe, k0, i0) => {
          return {
            a: recipe.Cover,
            b: common_vendor.t(recipe.Title || recipe.Name || "未命名食谱"),
            c: common_vendor.t(recipe.ViewCount || 0),
            d: common_vendor.t(recipe.LikeCount || 0),
            e: recipe.Id,
            f: common_vendor.o(($event) => goToRecipeDetail(recipe.Id), recipe.Id)
          };
        }),
        h: hotRecipeList.value.length > 0
      }, hotRecipeList.value.length > 0 ? {
        i: common_vendor.p({
          type: "arrowright",
          size: "14",
          color: "#60a5fa"
        }),
        j: common_vendor.o(($event) => ToRecipeList())
      } : {}, {
        k: hotArticleList.value.length === 0
      }, hotArticleList.value.length === 0 ? {} : {}, {
        l: common_vendor.f(hotArticleList.value, (article, k0, i0) => {
          var _a;
          return common_vendor.e({
            a: common_vendor.t(article.Title),
            b: common_vendor.t(((_a = article.HealthArticleTypeDto) == null ? void 0 : _a.Name) || "未分类"),
            c: common_vendor.t(article.ViewCount),
            d: article.Cover
          }, article.Cover ? {
            e: article.Cover
          } : {}, {
            f: article.Id,
            g: common_vendor.o(($event) => goToArticleDetail(article.Id), article.Id)
          });
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-53d0e073"], ["__file", "D:/ProjectWork/workspace/WeChatProjects/HealthControl/HealthControl/pages/Front/Discover.vue"]]);
wx.createPage(MiniProgramPage);
