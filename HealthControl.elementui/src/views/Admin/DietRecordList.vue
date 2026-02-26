<template>
    <div>
        <!-- 搜索表单卡片 -->
        <el-card class="box-card">
            <div slot="header" class="clearfix">
                <el-row>
                    <el-button type="primary" size="default" @click="SearchClick">
                        <el-icon>
                            <Search />
                        </el-icon>查询
                    </el-button>
                    <el-button type="warning" size="default" @click="ResetClick">
                        <el-icon>
                            <Refresh />
                        </el-icon>清空条件
                    </el-button>
                </el-row>
            </div>
            <div class="margin-top-sm">
                <el-form :inline="true" :model="searchForm" size="default">
                    <el-form-item label="记录食物">
                        <SigleSelect url="/Food/List" class="search-input" columnName="Name" :clearable="true"
                            columnValue="Id" v-model="searchForm.FoodId">
                        </SigleSelect>
                    </el-form-item>
                    <el-form-item label="记录人">
                        <SigleSelect url="/User/List" class="search-input" columnName="Name" :clearable="true"
                            columnValue="Id" v-model="searchForm.RecordUserId">
                        </SigleSelect>
                    </el-form-item>
                    <el-form-item label="食物单位">
                        <SigleSelect url="/FoodUnit/List" class="search-input" columnName="UnitName" :clearable="true"
                            columnValue="Id" v-model="searchForm.FoodUnitId">
                        </SigleSelect>
                    </el-form-item>
                    <el-form-item label="记录时间" class="search-input">
                        <el-date-picker v-model="searchForm.RecordTimeRange" type="datetimerange" start-placeholder="开始记录时间"
                            end-placeholder="结束记录时间" value-format="YYYY-MM-DD HH:mm:ss">
                        </el-date-picker>
                    </el-form-item>
                </el-form>
            </div>
        </el-card>
        <!-- 编辑对话框 -->
        <el-dialog :title="formData.Id ? '修改饮食记录' : '添加饮食记录'" v-model="editorShow" width="50%" :lock-scroll="true"
            min-height="500px">
            <el-form v-if="editorShow" ref="editModalForm" :rules="editModalFormRules" :model="formData" label-width="140px"
                size="default">
                <el-row :gutter="10" class="edit-from-body">

                    <el-col :span="24">
                        <el-form-item label="记录食物" prop="FoodId">
                            <SigleSelect url="/Food/List" columnName="Name" columnValue="Id" v-model="formData.FoodId">
                            </SigleSelect>
                        </el-form-item>
                    </el-col>

                    <el-col :span="24">
                        <el-form-item label="记录人" prop="RecordUserId">
                            <SigleSelect url="/User/List" columnName="Name" columnValue="Id"
                                v-model="formData.RecordUserId">
                            </SigleSelect>
                        </el-form-item>
                    </el-col>

                    <el-col :span="24">
                        <el-form-item label="食物单位" prop="FoodUnitId">
                            <SigleSelect url="/FoodUnit/List" columnName="UnitName" columnValue="Id"
                                v-model="formData.FoodUnitId">
                            </SigleSelect>
                        </el-form-item>
                    </el-col>

                    <el-col :span="24">
                        <el-form-item label="记录值" prop="RecordValue">
                            <el-input-number v-model="formData.RecordValue" placeholder="请输入记录值" :clearable="true" :min="1"
                                :max="1000000"></el-input-number>
                        </el-form-item>
                    </el-col>

                    <el-col :span="24">
                        <el-form-item label="记录时间" prop="RecordTime">
                            <el-date-picker v-model="formData.RecordTime" align="right" type="datetime" placeholder="选择时间"
                                value-format="YYYY-MM-DD HH:mm:ss">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row type="flex" justify="end" align="bottom">
                    <el-form-item>
                        <el-button size="default" type="primary" plain @click="CreateOrEditForm()">确 定</el-button>
                        <el-button size="default" @click="editorShow = false">取 消</el-button>
                    </el-form-item>
                </el-row>
            </el-form>
        </el-dialog>




        <!-- 数据卡片列表 -->
        <CardList 
            ref="PaginationTableId" 
            url="/DietRecord/List" 
            :column="columnList"
            title-field="RecordUserDto.Name"
            subtitle-field="RecordUserDto.UserName"
        >
            <template v-slot:header>
                <el-button type="danger" size="default" @click="BatchDelete">
                    <el-icon>
                        <Delete />
                    </el-icon>批量删除
                </el-button>
            </template>
            <template v-slot:Operate="scope">
                <el-button type="primary" size="small" @click="ShowDetailModal(scope.row)">
                    <el-icon>
                        <View />
                    </el-icon>查看
                </el-button>
                <el-button type="danger" size="small" @click="ShowDeleteModal(scope.row.Id)">
                    <el-icon>
                        <Delete />
                    </el-icon>删 除
                </el-button>
            </template>
        </CardList>

        <!-- 详情对话框 -->
        <el-dialog title="饮食记录详情" v-model="detailShow" width="70%" :lock-scroll="true">
            <div v-if="detailData" class="detail-container">
                <!-- 食物信息区域 -->
                <el-card class="detail-card" shadow="never">
                    <template #header>
                        <div class="card-header-title">
                            <el-icon><Food /></el-icon>
                            <span>食物信息</span>
                        </div>
                    </template>
                    <div class="food-info">
                        <div class="food-cover" v-if="detailData.FoodDto?.Cover">
                            <el-image 
                                :src="detailData.FoodDto.Cover" 
                                fit="cover"
                                style="width: 120px; height: 120px; border-radius: 8px;"
                            >
                                <template #error>
                                    <div class="image-error-placeholder">
                                        <el-icon><Picture /></el-icon>
                                    </div>
                                </template>
                            </el-image>
                        </div>
                        <div class="food-details">
                            <el-descriptions :column="2" border>
                                <el-descriptions-item label="食物名称" :span="2">
                                    <strong>{{ detailData.FoodDto?.Name || '-' }}</strong>
                                </el-descriptions-item>
                                <el-descriptions-item label="单位名称">
                                    {{ detailData.FoodUnitDto?.UnitName || '-' }}
                                </el-descriptions-item>
                                <el-descriptions-item label="单位值（克）">
                                    {{ detailData.FoodUnitDto?.UnitValue || '-' }}
                                </el-descriptions-item>
                                <el-descriptions-item label="记录值">
                                    <strong style="color: var(--el-color-primary);">{{ detailData.RecordValue || '-' }}</strong>
                                </el-descriptions-item>
                                <el-descriptions-item label="总热量（千卡）">
                                    <strong style="color: var(--el-color-warning);">
                                        {{ detailData.FoodUnitDto?.Calories ? (detailData.FoodUnitDto.Calories * detailData.RecordValue).toFixed(2) : '-' }}
                                    </strong>
                                </el-descriptions-item>
                            </el-descriptions>
                        </div>
                    </div>
                </el-card>

                <!-- 营养成分区域 -->
                <el-card class="detail-card" shadow="never">
                    <template #header>
                        <div class="card-header-title">
                            <el-icon><DataAnalysis /></el-icon>
                            <span>营养成分（按记录值计算）</span>
                        </div>
                    </template>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="蛋白质（g）">
                            {{ detailData.FoodUnitDto?.Protein ? (detailData.FoodUnitDto.Protein * detailData.RecordValue).toFixed(2) : '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="碳水化合物（g）">
                            {{ detailData.FoodUnitDto?.Carbohydrates ? (detailData.FoodUnitDto.Carbohydrates * detailData.RecordValue).toFixed(2) : '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="脂肪（g）">
                            {{ detailData.FoodUnitDto?.Fat ? (detailData.FoodUnitDto.Fat * detailData.RecordValue).toFixed(2) : '-' }}
                        </el-descriptions-item>
                    </el-descriptions>
                </el-card>

                <!-- 记录信息区域 -->
                <el-card class="detail-card" shadow="never">
                    <template #header>
                        <div class="card-header-title">
                            <el-icon><User /></el-icon>
                            <span>记录信息</span>
                        </div>
                    </template>
                    <el-descriptions :column="2" border>
                        <el-descriptions-item label="记录人">
                            {{ detailData.RecordUserDto?.Name || '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="账号">
                            {{ detailData.RecordUserDto?.UserName || '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="手机号">
                            {{ detailData.RecordUserDto?.PhoneNumber || '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="记录时间">
                            {{ detailData.RecordTime ? YMDFormat(detailData.RecordTime) : '-' }}
                        </el-descriptions-item>
                        <el-descriptions-item label="创建时间" :span="2">
                            {{ detailData.CreationTime ? YMDFormat(detailData.CreationTime) : '-' }}
                        </el-descriptions-item>
                    </el-descriptions>
                </el-card>
            </div>
        </el-dialog>

    </div>
</template>

<script setup>
import { Post, PostSingleUpdate } from '@/api/http';
import { ColumnType } from '@/components/Tables/columnTypes';
import CardList from '@/components/Tables/CardList.vue';
import { useCommonStore } from "@/store";

import { Delete, Edit, Refresh, Search, View, Food, DataAnalysis, Picture, User } from '@element-plus/icons-vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted, onBeforeMount, nextTick, watch, computed, reactive, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const commonStore = useCommonStore();
// 计算属性
const Token = computed(() => commonStore.Token)
const UserInfo = computed(() => commonStore.UserInfo)
const RoleType = computed(() => commonStore.RoleType)
const UserId = computed(() => commonStore.UserId)

// 搜索表单数据
const searchForm = reactive({});

// 编辑表单数据
const formData = reactive({});

// 编辑对话框显示状态
const editorShow = ref(false);

// 详情对话框显示状态
const detailShow = ref(false);
const detailData = ref(null);

// 表单引用
const editModalForm = ref(null);

// 表格列配置
const columnList = ref([
    {
        key: "Id",
        hidden: true,

    },
    {
        key: "FoodId",
        hidden: true,
    },
    {
        key: "FoodId",
        hidden: true,
    },
    {
        key: "FoodDto.Name",
        hidden: true,
    },
    {
        key: "RecordUserId",
        hidden: true,
    },
    {
        key: "RecordUserDto.Name",
        title: "记录人",
        type: ColumnType.SHORTTEXT,
    },
    {
        key: "RecordUserDto.UserName",
        title: "账号",
        type: ColumnType.SHORTTEXT,
    },
    {
        key: "FoodUnitId",
        hidden: true,
    },
    {
        key: "RecordTime",
        title: "记录时间",
        width: "140px",
        type: ColumnType.DATE,
    },
    {
        key: "RecordValue",
        hidden: true,
    },
    {
        title: "操作",
        width: "300px",
        key: "Operate",
        type: ColumnType.USERDEFINED,
    },
]);

// 表单验证规则
const editModalFormRules = reactive({
    "FoodId": [
        { required: true, message: '该项为必填项', trigger: 'blur' },
    ],
    "RecordUserId": [
        { required: true, message: '该项为必填项', trigger: 'blur' },
    ],
    "FoodUnitId": [
        { required: true, message: '该项为必填项', trigger: 'blur' },
    ],
    "RecordValue": [
        { required: true, message: '该项为必填项', trigger: 'blur' },
    ],
    "RecordTime": [
        { required: true, message: '该项为必填项', trigger: 'blur' },
    ],
});


// 表格引用
const PaginationTableId = ref(null);

// 显示编辑对话框
const ShowEditModal = async (Id) => {

    const { Data } = await Post(`/DietRecord/Get`, { Id: Id });

    Object.assign(formData, Data);

    editorShow.value = true;

};

// 创建或编辑表单
const CreateOrEditForm = async () => {
    if (!editModalForm.value) return;

    await editModalForm.value.validate(async valid => {
        if (valid) {
            const { Success } = await Post(`/DietRecord/CreateOrEdit`, formData);

            if (Success) {
                editorShow.value = false;
                PaginationTableId.value.Reload(searchForm);
                ElMessage.success('操作成功');
            }
        }
    });
};

// 搜索点击
const SearchClick = () => {
    PaginationTableId.value.Reload(searchForm);
};

// 重置搜索条件
const ResetClick = () => {
    Object.keys(searchForm).forEach(key => {
        searchForm[key] = undefined;
    });
    PaginationTableId.value.Reload(searchForm);
};

// 显示详情对话框
const ShowDetailModal = (row) => {
    // 如果 row 有 OrginValue，使用原始数据，否则使用 row 本身
    detailData.value = row.OrginValue || row;
    detailShow.value = true;
    console.log('详情数据:', detailData.value);
};

// 日期格式化函数
const YMDFormat = window.YMDFormat || ((date) => {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('zh-CN');
});

// 显示删除确认框
const ShowDeleteModal = async (Id) => {

    try {
        await ElMessageBox.confirm('确认删除该测试信息吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        })
        const { Success } = await Post(`/DietRecord/Delete`, { Id: Id });
        if (Success) {
            PaginationTableId.value.Reload(searchForm);
            ElMessage.success('删除成功');
        }
    }
    catch (error) {
        ElMessage.warning('用户放弃了操作');
    }
};

// 批量删除
const BatchDelete = async () => {
    const ids = PaginationTableId.value.GetSelectionRow().map(x => x.Id);
    if (ids.length > 0) {
        try {
            await ElMessageBox.confirm('确认删除所选的行数据吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            })


            const { Success } = await Post(`/DietRecord/BatchDelete`, { Ids: ids });
            if (Success) {
                PaginationTableId.value.Reload(searchForm);
                ElMessage.success('删除成功');
            }
        }
        catch (error) {
            ElMessage.warning('用户放弃了操作');
        }
    }
    else {
        ElMessage.warning('用户放弃了操作');
    }
};
</script>

<style scoped lang="scss">
.detail-container {
    .detail-card {
        margin-bottom: 20px;
        
        &:last-child {
            margin-bottom: 0;
        }
    }
    
    .card-header-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        color: var(--el-text-color-primary);
    }
    
    .food-info {
        display: flex;
        gap: 20px;
        
        .food-cover {
            flex-shrink: 0;
        }
        
        .food-details {
            flex: 1;
        }
    }
    
    .image-error-placeholder {
        width: 120px;
        height: 120px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--el-fill-color-light);
        border-radius: 8px;
        color: var(--el-text-color-placeholder);
    }
}

:deep(.el-descriptions__label) {
    font-weight: 500;
}
</style>