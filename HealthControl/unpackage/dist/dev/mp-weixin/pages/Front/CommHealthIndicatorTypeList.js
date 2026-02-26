"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const utils_http = require("../../utils/http.js");
require("../../utils/cache.js");
require("../../common/assets.js");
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
  __name: "CommHealthIndicatorTypeList",
  setup(__props) {
    const commonStore = store_index.useCommonStore();
    common_vendor.computed(() => commonStore.Token);
    common_vendor.computed(() => commonStore.UserInfo);
    common_vendor.computed(() => commonStore.RoleType);
    const UserId = common_vendor.computed(() => commonStore.UserId);
    common_vendor.ref([]);
    common_vendor.reactive({});
    const expandedCategories = common_vendor.ref([]);
    const searchKeyword = common_vendor.ref("");
    const isBatchMode = common_vendor.ref(false);
    const batchSelectedIds = common_vendor.ref(/* @__PURE__ */ new Set());
    const selectedCount = common_vendor.computed(() => batchSelectedIds.value.size);
    common_vendor.onLoad(async (option) => {
    });
    common_vendor.onShow(async () => {
      GetCommHealthIndicatorTypeListApi();
    });
    common_vendor.onReady(async () => {
    });
    const goBack = () => {
      if (batchSelectedIds.value.size > 0) {
        const pages = getCurrentPages();
        if (pages.length >= 2) {
          const prevPage = pages[pages.length - 2];
          if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === "function") {
            prevPage.$vm.GetUserHealthIndicatorTypeListApi();
          }
        }
      }
      common_vendor.index.navigateBack();
    };
    const CommHealthIndicatorTypeList = common_vendor.ref([]);
    const GetCommHealthIndicatorTypeListApi = async () => {
      let {
        Data: {
          Items
        }
      } = await utils_http.Post("/HealthIndicatorType/CommUserHealthIndicatorList", {
        IsComm: true
      });
      CommHealthIndicatorTypeList.value = Items;
    };
    const toggleCategory = (index) => {
      const expandIndex = expandedCategories.value.indexOf(index);
      if (expandIndex > -1) {
        expandedCategories.value.splice(expandIndex, 1);
      } else {
        expandedCategories.value.push(index);
      }
    };
    const expandAll = () => {
      expandedCategories.value = CommHealthIndicatorTypeList.value.map((_, index) => index);
    };
    const collapseAll = () => {
      expandedCategories.value = [];
    };
    const toggleBatchMode = () => {
      isBatchMode.value = !isBatchMode.value;
      if (!isBatchMode.value) {
        batchSelectedIds.value.clear();
      }
    };
    const confirmBatchSelect = () => {
      if (batchSelectedIds.value.size === 0) {
        common_vendor.index.showToast({
          title: "请先选择指标",
          icon: "none"
        });
        return;
      }
      batchSelectIndicators();
    };
    const cancelBatchMode = () => {
      if (batchSelectedIds.value.size > 0) {
        common_vendor.index.showModal({
          title: "提示",
          content: "取消批量选择将清空已选择的指标，确定取消吗？",
          success: (res) => {
            if (res.confirm) {
              batchSelectedIds.value.clear();
              isBatchMode.value = false;
            }
          }
        });
      } else {
        isBatchMode.value = false;
      }
    };
    const getFilteredIndicators = (indicators) => {
      if (!searchKeyword.value) {
        return indicators;
      }
      const keyword = searchKeyword.value.toLowerCase();
      return indicators.filter(
        (indicator) => indicator.Name.toLowerCase().includes(keyword) || indicator.Content && indicator.Content.toLowerCase().includes(keyword)
      );
    };
    const handleSearch = () => {
      if (searchKeyword.value) {
        expandAll();
      }
    };
    const clearSearch = () => {
      searchKeyword.value = "";
    };
    const handleIndicatorClick = (indicator, categoryIndex) => {
      if (isBatchMode.value) {
        toggleBatchSelection(indicator.Id);
      } else {
        selectIndicator(indicator);
      }
    };
    const toggleBatchSelection = (indicatorId) => {
      if (batchSelectedIds.value.has(indicatorId)) {
        batchSelectedIds.value.delete(indicatorId);
      } else {
        batchSelectedIds.value.add(indicatorId);
      }
    };
    const isBatchSelected = (indicatorId) => {
      return batchSelectedIds.value.has(indicatorId);
    };
    const isCategoryAllSelected = (categoryIndex) => {
      const category = CommHealthIndicatorTypeList.value[categoryIndex];
      if (!category || !category.HealthIndicatorDtoList)
        return false;
      const filteredIndicators = getFilteredIndicators(category.HealthIndicatorDtoList);
      if (filteredIndicators.length === 0)
        return false;
      return filteredIndicators.every(
        (indicator) => batchSelectedIds.value.has(indicator.Id) || indicator.IsSelected
      );
    };
    const toggleCategorySelectAll = (categoryIndex) => {
      const category = CommHealthIndicatorTypeList.value[categoryIndex];
      if (!category || !category.HealthIndicatorDtoList)
        return;
      const filteredIndicators = getFilteredIndicators(category.HealthIndicatorDtoList);
      const allSelected = isCategoryAllSelected(categoryIndex);
      filteredIndicators.forEach((indicator) => {
        if (allSelected) {
          if (!indicator.IsSelected) {
            batchSelectedIds.value.delete(indicator.Id);
          }
        } else {
          if (!indicator.IsSelected) {
            batchSelectedIds.value.add(indicator.Id);
          }
        }
      });
    };
    const selectAllInCategory = () => {
      if (expandedCategories.value.length > 0) {
        const firstExpandedIndex = expandedCategories.value[0];
        toggleCategorySelectAll(firstExpandedIndex);
      } else {
        common_vendor.index.showToast({
          title: "请先展开分类",
          icon: "none"
        });
      }
    };
    const batchSelectIndicators = async () => {
      if (batchSelectedIds.value.size === 0)
        return;
      common_vendor.index.showLoading({ title: "添加中..." });
      try {
        const selectedIndicators = [];
        CommHealthIndicatorTypeList.value.forEach((category) => {
          category.HealthIndicatorDtoList.forEach((indicator) => {
            if (batchSelectedIds.value.has(indicator.Id) && !indicator.IsSelected) {
              selectedIndicators.push(indicator);
            }
          });
        });
        let successCount = 0;
        let failCount = 0;
        for (const indicator of selectedIndicators) {
          try {
            const { Success } = await utils_http.Post("/HealthIndicator/UserAddCommIndicator", {
              Name: indicator.Name,
              Content: indicator.Content,
              Threshold: indicator.Threshold,
              HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
              Cover: indicator.Cover,
              BelongUserId: UserId.value
            });
            if (Success) {
              indicator.IsSelected = true;
              successCount++;
            } else {
              failCount++;
            }
          } catch (error) {
            failCount++;
            console.error("添加指标失败:", error);
          }
        }
        common_vendor.index.hideLoading();
        if (successCount > 0) {
          common_vendor.index.showToast({
            title: `成功添加 ${successCount} 项指标`,
            icon: "success",
            duration: 2e3
          });
          setTimeout(() => {
            const pages = getCurrentPages();
            if (pages.length >= 2) {
              const prevPage = pages[pages.length - 2];
              if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === "function") {
                prevPage.$vm.GetUserHealthIndicatorTypeListApi();
              }
            }
          }, 500);
        }
        if (failCount > 0) {
          common_vendor.index.showToast({
            title: `${failCount} 项添加失败`,
            icon: "none",
            duration: 2e3
          });
        }
        batchSelectedIds.value.clear();
        isBatchMode.value = false;
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "批量添加失败",
          icon: "error"
        });
      }
    };
    const selectIndicator = async (indicator) => {
      if (indicator.IsSelected) {
        let { Success } = await utils_http.Post("/HealthIndicator/UserCancelCommIndicator", {
          Name: indicator.Name,
          BelongUserId: UserId.value
        });
        if (Success) {
          indicator.IsSelected = false;
          common_vendor.index.showToast({
            title: `已取消选择：${indicator.Name}`,
            icon: "none"
          });
          const pages = getCurrentPages();
          if (pages.length >= 2) {
            const prevPage = pages[pages.length - 2];
            if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === "function") {
              prevPage.$vm.GetUserHealthIndicatorTypeListApi();
            }
          }
        }
      } else {
        common_vendor.index.showLoading({ title: "添加中..." });
        let { Success } = await utils_http.Post("/HealthIndicator/UserAddCommIndicator", {
          Name: indicator.Name,
          Content: indicator.Content,
          Threshold: indicator.Threshold,
          HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
          Cover: indicator.Cover,
          BelongUserId: UserId.value
        });
        common_vendor.index.hideLoading();
        if (Success) {
          indicator.IsSelected = true;
          common_vendor.index.showToast({
            title: `已选择：${indicator.Name}`,
            icon: "success"
          });
          const pages = getCurrentPages();
          if (pages.length >= 2) {
            const prevPage = pages[pages.length - 2];
            if (prevPage && prevPage.$vm && typeof prevPage.$vm.GetUserHealthIndicatorTypeListApi === "function") {
              prevPage.$vm.GetUserHealthIndicatorTypeListApi();
            }
          }
        } else {
          common_vendor.index.showToast({
            title: "添加失败",
            icon: "error"
          });
        }
      }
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
          title: "官方健康指标"
        }),
        c: common_vendor.p({
          type: "search",
          size: "18",
          color: "#999"
        }),
        d: common_vendor.o([($event) => searchKeyword.value = $event.detail.value, handleSearch]),
        e: searchKeyword.value,
        f: searchKeyword.value
      }, searchKeyword.value ? {
        g: common_vendor.p({
          type: "clear",
          size: "16",
          color: "#999"
        }),
        h: common_vendor.o(clearSearch)
      } : {}, {
        i: isBatchMode.value
      }, isBatchMode.value ? common_vendor.e({
        j: common_vendor.t(common_vendor.unref(selectedCount)),
        k: common_vendor.o(selectAllInCategory),
        l: common_vendor.unref(selectedCount) > 0
      }, common_vendor.unref(selectedCount) > 0 ? {
        m: common_vendor.t(common_vendor.unref(selectedCount)),
        n: common_vendor.o(confirmBatchSelect)
      } : {}, {
        o: common_vendor.o(cancelBatchMode)
      }) : {
        p: common_vendor.p({
          type: "checkmarkempty",
          size: "16",
          color: "#3b82f6"
        }),
        q: common_vendor.o(toggleBatchMode),
        r: common_vendor.p({
          type: "arrowdown",
          size: "16",
          color: "#3b82f6"
        }),
        s: common_vendor.o(expandAll),
        t: common_vendor.p({
          type: "arrowup",
          size: "16",
          color: "#3b82f6"
        }),
        v: common_vendor.o(collapseAll)
      }, {
        w: CommHealthIndicatorTypeList.value.length > 0
      }, CommHealthIndicatorTypeList.value.length > 0 ? {
        x: common_vendor.f(CommHealthIndicatorTypeList.value, (category, index, i0) => {
          return common_vendor.e({
            a: "e3b59ed8-6-" + i0,
            b: common_vendor.t(category.Name),
            c: common_vendor.t(category.HealthIndicatorDtoList.length),
            d: "e3b59ed8-7-" + i0,
            e: expandedCategories.value.includes(index) ? 1 : "",
            f: common_vendor.o(($event) => toggleCategory(index), category.Id),
            g: isBatchMode.value && expandedCategories.value.includes(index)
          }, isBatchMode.value && expandedCategories.value.includes(index) ? common_vendor.e({
            h: isCategoryAllSelected(index)
          }, isCategoryAllSelected(index) ? {
            i: "e3b59ed8-8-" + i0,
            j: common_vendor.p({
              type: "checkmarkempty",
              size: "14",
              color: "#ffffff"
            })
          } : {}, {
            k: isCategoryAllSelected(index) ? 1 : "",
            l: common_vendor.o(($event) => toggleCategorySelectAll(index), category.Id)
          }) : {}, {
            m: common_vendor.f(getFilteredIndicators(category.HealthIndicatorDtoList), (indicator, k1, i1) => {
              return common_vendor.e({
                a: indicator.Cover
              }, indicator.Cover ? {
                b: indicator.Cover
              } : {
                c: "e3b59ed8-9-" + i0 + "-" + i1,
                d: common_vendor.p({
                  type: "image",
                  size: "20",
                  color: "#ccc"
                })
              }, {
                e: common_vendor.t(indicator.Name),
                f: common_vendor.t(indicator.Content),
                g: common_vendor.t(indicator.Threshold)
              }, isBatchMode.value ? common_vendor.e({
                h: isBatchSelected(indicator.Id)
              }, isBatchSelected(indicator.Id) ? {
                i: "e3b59ed8-10-" + i0 + "-" + i1,
                j: common_vendor.p({
                  type: "checkmarkempty",
                  size: "14",
                  color: "#ffffff"
                })
              } : {}, {
                k: isBatchSelected(indicator.Id) ? 1 : ""
              }) : common_vendor.e({
                l: indicator.IsSelected
              }, indicator.IsSelected ? {
                m: "e3b59ed8-11-" + i0 + "-" + i1,
                n: common_vendor.p({
                  type: "checkmarkempty",
                  size: "18",
                  color: "#ffffff"
                })
              } : {
                o: "e3b59ed8-12-" + i0 + "-" + i1,
                p: common_vendor.p({
                  type: "plus",
                  size: "18",
                  color: "#3b82f6"
                })
              }), {
                q: indicator.IsSelected || isBatchSelected(indicator.Id) ? 1 : "",
                r: indicator.Id,
                s: isBatchSelected(indicator.Id) ? 1 : "",
                t: common_vendor.o(($event) => handleIndicatorClick(indicator), indicator.Id)
              });
            }),
            n: expandedCategories.value.includes(index),
            o: category.Id
          });
        }),
        y: common_vendor.p({
          type: "heart",
          size: "22",
          color: "#3b82f6"
        }),
        z: common_vendor.p({
          type: "arrowdown",
          size: "16",
          color: "#666"
        }),
        A: isBatchMode.value,
        B: isBatchMode.value ? 1 : ""
      } : {
        C: common_vendor.p({
          type: "info",
          size: "60",
          color: "#ccc"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e3b59ed8"], ["__file", "D:/ProjectWork/workspace/WeChatProjects/HealthControl/HealthControl/pages/Front/CommHealthIndicatorTypeList.vue"]]);
wx.createPage(MiniProgramPage);
