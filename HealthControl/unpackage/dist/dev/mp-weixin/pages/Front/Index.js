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
  __name: "Index",
  setup(__props) {
    const commonStore = store_index.useCommonStore();
    common_vendor.computed(() => commonStore.Token);
    common_vendor.computed(() => commonStore.UserInfo);
    common_vendor.computed(() => commonStore.RoleType);
    const UserId = common_vendor.computed(() => commonStore.UserId);
    const todayRecordList = common_vendor.ref([]);
    const TodayRecordListApi = async () => {
      let {
        Data
      } = await utils_http.Post("/HealthIndicatorRecord/TodayRecordList", {
        RecordUserId: UserId.value
      });
      todayRecordList.value = Data;
    };
    const todayDietRecordCount = common_vendor.ref(0);
    const GetTodayDietRecordCountApi = async () => {
      try {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        const startTime = `${year}-${month}-${day} 00:00:00`;
        const endTime = `${year}-${month}-${day} 23:59:59`;
        const { Data } = await utils_http.Post("/DietRecord/DietRecordByDay", {
          RecordUserId: UserId.value,
          RecordTimeRange: [startTime, endTime]
        });
        let count = 0;
        if (Data && Array.isArray(Data)) {
          Data.forEach((mealGroup) => {
            if (mealGroup.DietRecords && Array.isArray(mealGroup.DietRecords)) {
              count += mealGroup.DietRecords.length;
            }
          });
        }
        todayDietRecordCount.value = count;
      } catch (error) {
        console.error("获取今日饮食记录数量失败:", error);
        todayDietRecordCount.value = 0;
      }
    };
    const userIndicators = common_vendor.ref([]);
    const GetUserHealthIndicatorsApi = async () => {
      try {
        let {
          Data: {
            Items
          }
        } = await utils_http.Post("/HealthIndicatorType/UserHealthIndicatorList", {
          BelongUserId: UserId.value
        });
        const allIndicators = [];
        if (Items && Items.length > 0) {
          Items.forEach((category) => {
            if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
              category.HealthIndicatorDtoList.forEach((indicator) => {
                allIndicators.push({
                  ...indicator,
                  HealthIndicatorTypeName: category.Name
                });
              });
            }
          });
        }
        userIndicators.value = allIndicators.filter((indicator) => {
          const name = indicator.Name || "";
          if (name.includes("身高") || name.includes("体重") || name.includes("BMI")) {
            return false;
          }
          return true;
        });
      } catch (error) {
        console.error("获取用户健康指标失败:", error);
        userIndicators.value = [];
      }
    };
    const healthArticleList = common_vendor.ref([]);
    const getIndicatorTodayValue = (indicatorId) => {
      const record = todayRecordList.value.find((r) => r.HealthIndicatorDto.Id === indicatorId);
      if (record) {
        return formatRecordValue(record.RecordValue);
      }
      return "--";
    };
    const getFixedIndicatorValue = (indicatorName) => {
      if (indicatorName.includes("BMI")) {
        const calculatedBMI = calculateBMI();
        if (calculatedBMI !== null) {
          return formatRecordValue(calculatedBMI);
        }
        return "--";
      }
      const record = todayRecordList.value.find(
        (r) => r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes(indicatorName)
      );
      if (record && record.RecordValue) {
        return formatRecordValue(record.RecordValue);
      }
      return "--";
    };
    const calculateBMI = () => {
      const heightRecord = todayRecordList.value.find(
        (r) => r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes("身高")
      );
      const weightRecord = todayRecordList.value.find(
        (r) => r.HealthIndicatorDto && r.HealthIndicatorDto.Name && r.HealthIndicatorDto.Name.includes("体重")
      );
      if (!heightRecord || !weightRecord || !heightRecord.RecordValue || !weightRecord.RecordValue) {
        return null;
      }
      const height = parseFloat(heightRecord.RecordValue);
      const weight = parseFloat(weightRecord.RecordValue);
      if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        return null;
      }
      const heightInMeters = height / 100;
      const bmi = weight / (heightInMeters * heightInMeters);
      return Math.round(bmi * 100) / 100;
    };
    const goToAddIndicatorRecord = (indicator) => {
      const indicatorData = [{
        Id: indicator.Id,
        Name: indicator.Name,
        HealthIndicatorTypeId: indicator.HealthIndicatorTypeId,
        HealthIndicatorTypeName: indicator.HealthIndicatorTypeName || "",
        Threshold: indicator.Threshold,
        Content: indicator.Content,
        Cover: indicator.Cover
      }];
      common_vendor.index.setStorageSync("selectedIndicators", JSON.stringify(indicatorData));
      common_vendor.index.navigateTo({
        url: "/pages/Front/BatchRecordForm"
      });
    };
    const goToFixedIndicatorRecord = async (indicatorName) => {
      try {
        let {
          Data: {
            Items
          }
        } = await utils_http.Post("/HealthIndicatorType/UserHealthIndicatorList", {
          BelongUserId: UserId.value
        });
        let targetIndicator = null;
        if (Items && Items.length > 0) {
          for (const category of Items) {
            if (category.HealthIndicatorDtoList && category.HealthIndicatorDtoList.length > 0) {
              const found = category.HealthIndicatorDtoList.find(
                (indicator) => indicator.Name && indicator.Name.includes(indicatorName)
              );
              if (found) {
                targetIndicator = {
                  ...found,
                  HealthIndicatorTypeName: category.Name
                };
                break;
              }
            }
          }
        }
        if (targetIndicator) {
          const indicatorData = [{
            Id: targetIndicator.Id,
            Name: targetIndicator.Name,
            HealthIndicatorTypeId: targetIndicator.HealthIndicatorTypeId,
            HealthIndicatorTypeName: targetIndicator.HealthIndicatorTypeName || "",
            Threshold: targetIndicator.Threshold,
            Content: targetIndicator.Content,
            Cover: targetIndicator.Cover
          }];
          common_vendor.index.setStorageSync("selectedIndicators", JSON.stringify(indicatorData));
          common_vendor.index.navigateTo({
            url: "/pages/Front/BatchRecordForm"
          });
        } else {
          common_vendor.index.showToast({
            title: `请先在指标管理中添加${indicatorName}指标`,
            icon: "none",
            duration: 2e3
          });
        }
      } catch (error) {
        console.error("获取指标失败:", error);
        common_vendor.index.showToast({
          title: "获取指标失败",
          icon: "error"
        });
      }
    };
    const ToHealthIndicatorList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthIndicatorList"
      });
    };
    const getIndicatorIcon = (indicatorName) => {
      const iconMap = {
        "体重": "⚖️",
        "血糖": "🩸",
        "血压": "💓",
        "心率": "❤️",
        "体温": "🌡️",
        "步数": "👟",
        "睡眠": "😴",
        "水分": "💧",
        "运动": "⚽"
      };
      for (const [key, icon] of Object.entries(iconMap)) {
        if (indicatorName && indicatorName.includes(key)) {
          return icon;
        }
      }
      return "📊";
    };
    const getIndicatorIconClass = (indicatorName) => {
      const classMap = {
        "体重": "weight",
        "血糖": "blood-sugar",
        "血压": "blood-pressure",
        "心率": "heart-rate",
        "体温": "temperature",
        "步数": "steps",
        "睡眠": "sleep",
        "水分": "water",
        "运动": "sport"
      };
      for (const [key, className] of Object.entries(classMap)) {
        if (indicatorName && indicatorName.includes(key)) {
          return className;
        }
      }
      return "default-indicator";
    };
    const ToDietRecordList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/DietRecordList"
      });
    };
    const ToSportRecord = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/SportRecordList"
      });
    };
    const ToHealthRecordList = () => {
      common_vendor.index.navigateTo({
        url: "/pages/Front/HealthIndicatorRecordList"
      });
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
    const formatRecordValue = (value) => {
      if (value === null || value === void 0)
        return "--";
      return Number(value) % 1 === 0 ? value.toString() : Number(value).toFixed(1);
    };
    const getHealthIndicatorUnit = (name) => {
      const unitMap = {
        "体温": "℃",
        "体重": "kg",
        "身高": "cm",
        "心率": "次/分",
        "血压": "mmHg",
        "空腹血糖": "mmol/L",
        "餐后2小时血糖": "mmol/L",
        "血糖": "mmol/L",
        "胆固醇": "mmol/L",
        "血红蛋白": "g/L",
        "白细胞": "×10⁹/L",
        "血小板": "×10⁹/L"
      };
      for (const [key, unit] of Object.entries(unitMap)) {
        if (name && name.includes(key)) {
          return unit;
        }
      }
      return "";
    };
    const GetHealthArticleListApi = async () => {
      try {
        const response = await utils_http.Post("/HealthArticle/List", {
          Page: 1,
          Limit: 6,
          // 首页只显示2条最新资讯
          AuditStatus: 2,
          SortItem: {
            FieldName: "ViewCount",
            IsAsc: false
          }
        });
        if (response.Success && response.Data && response.Data.Items) {
          healthArticleList.value = response.Data.Items;
        }
      } catch (error) {
        console.error("获取健康知识列表失败:", error);
        common_vendor.index.showToast({
          title: "获取数据失败",
          icon: "error"
        });
      }
    };
    common_vendor.onLoad(() => {
    });
    common_vendor.onShow(() => {
      if (commonStore.CheckIsLogin()) {
        setTimeout(() => {
          GetHealthArticleListApi();
          TodayRecordListApi();
          GetUserHealthIndicatorsApi();
          GetTodayDietRecordCountApi();
        }, 300);
      }
    });
    common_vendor.onHide(() => {
    });
    common_vendor.onUnload(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          dark: true,
          fixed: true,
          shadow: true,
          ["background-color"]: "var(--primary-color)",
          ["status-bar"]: true,
          title: "健康管理"
        }),
        b: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        c: common_vendor.o(($event) => ToHealthRecordList()),
        d: common_vendor.t(todayRecordList.value.length > 0 ? todayRecordList.value.length : "--"),
        e: common_vendor.o(($event) => ToHealthRecordList()),
        f: common_vendor.o(($event) => ToSportRecord()),
        g: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        h: common_vendor.o(($event) => ToDietRecordList()),
        i: common_vendor.t(todayDietRecordCount.value > 0 ? todayDietRecordCount.value : "--"),
        j: common_vendor.o(($event) => ToDietRecordList()),
        k: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        l: common_vendor.o(($event) => goToFixedIndicatorRecord("身高")),
        m: common_vendor.t(getFixedIndicatorValue("身高")),
        n: common_vendor.o(($event) => goToFixedIndicatorRecord("身高")),
        o: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        p: common_vendor.o(($event) => goToFixedIndicatorRecord("体重")),
        q: common_vendor.t(getFixedIndicatorValue("体重")),
        r: common_vendor.o(($event) => goToFixedIndicatorRecord("体重")),
        s: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        t: common_vendor.o(($event) => goToFixedIndicatorRecord("BMI")),
        v: common_vendor.t(getFixedIndicatorValue("BMI")),
        w: common_vendor.o(($event) => goToFixedIndicatorRecord("BMI")),
        x: common_vendor.f(userIndicators.value, (indicator, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(indicator.Name),
            b: "b146bd57-6-" + i0,
            c: common_vendor.o(($event) => goToAddIndicatorRecord(indicator), indicator.Id),
            d: indicator.Content
          }, indicator.Content ? {
            e: common_vendor.t(indicator.Content.length > 12 ? indicator.Content.substring(0, 12) + "..." : indicator.Content)
          } : {}, {
            f: common_vendor.t(getIndicatorTodayValue(indicator.Id)),
            g: common_vendor.t(getHealthIndicatorUnit(indicator.Name)),
            h: indicator.Cover
          }, indicator.Cover ? {
            i: indicator.Cover
          } : {
            j: common_vendor.t(getIndicatorIcon(indicator.Name))
          }, {
            k: common_vendor.n(getIndicatorIconClass(indicator.Name)),
            l: indicator.Id,
            m: common_vendor.o(($event) => goToAddIndicatorRecord(indicator), indicator.Id)
          });
        }),
        y: common_vendor.p({
          type: "plus",
          size: "18",
          color: "#3b82f6"
        }),
        z: common_vendor.o(($event) => ToHealthIndicatorList()),
        A: common_vendor.o(($event) => ToHealthView()),
        B: common_vendor.o(($event) => ToHealthArticleList()),
        C: common_vendor.o(($event) => ToRecipeList())
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-b146bd57"], ["__file", "D:/ProjectWork/workspace/WeChatProjects/HealthControl/HealthControl/pages/Front/Index.vue"]]);
wx.createPage(MiniProgramPage);
