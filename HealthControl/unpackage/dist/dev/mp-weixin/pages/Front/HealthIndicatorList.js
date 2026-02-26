"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const utils_http = require("../../utils/http.js");
const common_assets = require("../../common/assets.js");
require("../../utils/cache.js");
if (!Array) {
  const _easycom_uni_nav_bar2 = common_vendor.resolveComponent("uni-nav-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  (_easycom_uni_nav_bar2 + _easycom_uni_icons2)();
}
const _easycom_uni_nav_bar = () => "../../uni_modules/uni-nav-bar/components/uni-nav-bar/uni-nav-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  (_easycom_uni_nav_bar + _easycom_uni_icons)();
}
const _sfc_main = {
  __name: "HealthIndicatorList",
  setup(__props) {
    const commonStore = store_index.useCommonStore();
    common_vendor.computed(() => commonStore.Token);
    common_vendor.computed(() => commonStore.UserInfo);
    common_vendor.computed(() => commonStore.RoleType);
    const UserId = common_vendor.computed(() => commonStore.UserId);
    common_vendor.ref([]);
    common_vendor.reactive({});
    common_vendor.onLoad(async (option) => {
    });
    common_vendor.onShow(async () => {
      GetUserHealthIndicatorTypeListApi();
    });
    common_vendor.onReady(async () => {
    });
    const UserHealthIndicatorTypeList = common_vendor.ref([]);
    const selectedIndicators = common_vendor.ref([]);
    const isSelectionMode = common_vendor.ref(false);
    const GetUserHealthIndicatorTypeListApi = async () => {
      let {
        Data: {
          Items
        }
      } = await utils_http.Post("/HealthIndicatorType/UserHealthIndicatorList", {
        BelongUserId: UserId.value
      });
      UserHealthIndicatorTypeList.value = Items;
    };
    const UserRemoveIndicatorApi = async (Id) => {
      let { Success } = await utils_http.Post("/HealthIndicator/UserRemoveIndicator", {
        Id
      });
      if (Success) {
        await GetUserHealthIndicatorTypeListApi();
      }
    };
    const goBack = () => {
      common_vendor.index.navigateBack();
    };
    const goToOfficialIndicators = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/CommHealthIndicatorTypeList"
      });
    };
    const goToCustomIndicators = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthIndicatorForm?Id="
      });
    };
    const goToRecordList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthIndicatorRecordList"
      });
    };
    const goToIndicatorDetail = (indicator) => {
      showActionModal(indicator);
    };
    const isIndicatorSelected = (indicatorId) => {
      return selectedIndicators.value.some((item) => item.Id === indicatorId);
    };
    const getUserIndicatorTypeName = (typeId) => {
      const type = UserHealthIndicatorTypeList.value.find((item) => item.Id === typeId);
      return type ? type.Name : "";
    };
    const getIndicatorEmoji = (indicatorName) => {
      const emojiMap = {
        "体重": "⚖️",
        "血糖": "🩸",
        "血压": "💓",
        "心率": "❤️",
        "体温": "🌡️",
        "步数": "👟",
        "睡眠": "😴",
        "水分": "💧",
        "运动": "⚽",
        "身高": "📏",
        "BMI": "📊",
        "胆固醇": "🧪",
        "血红蛋白": "🩺"
      };
      if (!indicatorName)
        return "📊";
      for (const [key, emoji] of Object.entries(emojiMap)) {
        if (indicatorName.includes(key)) {
          return emoji;
        }
      }
      return "📊";
    };
    const selectAllIndicators = () => {
      selectedIndicators.value = [];
      UserHealthIndicatorTypeList.value.forEach((category) => {
        if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
          category.HealthIndicatorDtoList.forEach((indicator) => {
            if (!selectedIndicators.value.some((item) => item.Id === indicator.Id)) {
              selectedIndicators.value.push({
                Id: indicator.Id,
                Name: indicator.Name,
                HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
                HealthIndicatorTypeName: getUserIndicatorTypeName(indicator.HealthIndicatorTypeId),
                Threshold: indicator.Threshold,
                Content: indicator.Content,
                Cover: indicator.Cover
              });
            }
          });
        }
      });
      common_vendor.index.showToast({
        title: `已全选 ${selectedIndicators.value.length} 项`,
        icon: "none",
        duration: 1500
      });
    };
    const clearSelection = () => {
      selectedIndicators.value = [];
      common_vendor.index.showToast({
        title: "已清空选择",
        icon: "none",
        duration: 1500
      });
    };
    const goToBatchRecord = () => {
      if (selectedIndicators.value.length === 0) {
        common_vendor.index.showToast({
          title: "请先选择指标",
          icon: "none"
        });
        return;
      }
      common_vendor.index.setStorageSync("selectedIndicators", JSON.stringify(selectedIndicators.value));
      common_vendor.index.navigateTo({
        url: `/pages/Front/BatchRecordForm?`
      });
    };
    const showActionModal = (indicator) => {
      common_vendor.index.showActionSheet({
        itemList: ["添加数据", "修改指标", "删除指标"],
        itemColor: "#333333",
        success: (res) => {
          if (res.tapIndex === 0) {
            goToAddRecord(indicator);
          } else if (res.tapIndex === 1) {
            editIndicator(indicator);
          } else if (res.tapIndex === 2) {
            confirmDeleteIndicator(indicator);
          }
        }
      });
    };
    const goToAddRecord = (indicator) => {
      const indicatorData = [{
        Id: indicator.Id,
        Name: indicator.Name,
        HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
        HealthIndicatorTypeName: getUserIndicatorTypeName(indicator.HealthIndicatorTypeId),
        Threshold: indicator.Threshold,
        Content: indicator.Content,
        Cover: indicator.Cover
      }];
      common_vendor.index.setStorageSync("selectedIndicators", JSON.stringify(indicatorData));
      common_vendor.index.navigateTo({
        url: "/pages/Front/BatchRecordForm"
      });
    };
    const editIndicator = (indicator) => {
      common_vendor.index.navigateTo({
        url: `/pages/Front/HealthIndicatorForm?Id=${indicator.Id}`
      });
    };
    const confirmDeleteIndicator = (indicator) => {
      common_vendor.index.showModal({
        title: "确认删除",
        content: `确定要删除指标"${indicator.Name}"吗？此操作不可恢复。`,
        confirmText: "删除",
        confirmColor: "#F44336",
        cancelText: "取消",
        success: async (res) => {
          if (res.confirm) {
            try {
              await UserRemoveIndicatorApi(indicator.Id);
              common_vendor.index.showToast({
                title: "删除成功",
                icon: "success"
              });
            } catch (error) {
              common_vendor.index.showToast({
                title: "删除失败",
                icon: "error"
              });
            }
          }
        }
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(goBack),
        b: common_vendor.p({
          dark: true,
          fixed: true,
          shadow: true,
          ["background-color"]: "var(--primary-color)",
          ["status-bar"]: true,
          ["left-icon"]: "left",
          ["left-text"]: "返回",
          title: "健康指标"
        }),
        c: common_vendor.unref(common_assets.selectIcon),
        d: common_vendor.p({
          type: "arrowright",
          size: "14",
          color: "#ffffff"
        }),
        e: common_vendor.o(goToOfficialIndicators),
        f: common_vendor.unref(common_assets.addIcon),
        g: common_vendor.p({
          type: "arrowright",
          size: "14",
          color: "#ffffff"
        }),
        h: common_vendor.o(goToCustomIndicators),
        i: common_vendor.unref(common_assets.recordIcon),
        j: common_vendor.p({
          type: "arrowright",
          size: "16",
          color: "#ffffff"
        }),
        k: common_vendor.o(goToRecordList),
        l: UserHealthIndicatorTypeList.value.length > 0
      }, UserHealthIndicatorTypeList.value.length > 0 ? common_vendor.e({
        m: isSelectionMode.value
      }, isSelectionMode.value ? common_vendor.e({
        n: common_vendor.p({
          type: "info",
          size: "16",
          color: "#3b82f6"
        }),
        o: common_vendor.t(selectedIndicators.value.length),
        p: common_vendor.p({
          type: "checkmarkempty",
          size: "14",
          color: "#ffffff"
        }),
        q: common_vendor.o(selectAllIndicators),
        r: common_vendor.p({
          type: "close",
          size: "14",
          color: "#ffffff"
        }),
        s: common_vendor.o(clearSelection),
        t: selectedIndicators.value.length > 0
      }, selectedIndicators.value.length > 0 ? {
        v: common_vendor.p({
          type: "compose",
          size: "14",
          color: "#ffffff"
        }),
        w: common_vendor.o(goToBatchRecord)
      } : {}) : {}, {
        x: common_vendor.f(UserHealthIndicatorTypeList.value, (category, categoryIndex, i0) => {
          return {
            a: common_vendor.t(category.Name),
            b: common_vendor.f(category.HealthIndicatorDtoList, (indicator, indicatorIndex, i1) => {
              return common_vendor.e(isSelectionMode.value ? common_vendor.e({
                a: isIndicatorSelected(indicator.Id)
              }, isIndicatorSelected(indicator.Id) ? {
                b: "920f6292-8-" + i0 + "-" + i1,
                c: common_vendor.p({
                  type: "checkmarkempty",
                  size: "16",
                  color: "#ffffff"
                })
              } : {}, {
                d: isIndicatorSelected(indicator.Id) ? 1 : ""
              }) : {}, {
                e: indicator.Cover
              }, indicator.Cover ? {
                f: indicator.Cover
              } : {
                g: common_vendor.t(getIndicatorEmoji(indicator.Name))
              }, {
                h: common_vendor.t(indicator.Name),
                i: common_vendor.t(indicator.Threshold),
                j: indicator.Content
              }, indicator.Content ? {
                k: common_vendor.t(indicator.Content)
              } : {}, !isSelectionMode.value ? {
                l: "920f6292-9-" + i0 + "-" + i1,
                m: common_vendor.p({
                  type: "arrowright",
                  size: "16",
                  color: "#cccccc"
                })
              } : {}, {
                n: indicator.Id,
                o: isIndicatorSelected(indicator.Id) ? 1 : "",
                p: common_vendor.o(($event) => goToIndicatorDetail(indicator), indicator.Id)
              });
            }),
            c: category.Id
          };
        }),
        y: isSelectionMode.value,
        z: !isSelectionMode.value,
        A: isSelectionMode.value ? 1 : ""
      }) : {
        B: common_vendor.p({
          type: "list",
          size: "60",
          color: "#cccccc"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-920f6292"], ["__file", "D:/ProjectWork/workspace/WeChatProjects/HealthControl/HealthControl/pages/Front/HealthIndicatorList.vue"]]);
wx.createPage(MiniProgramPage);
