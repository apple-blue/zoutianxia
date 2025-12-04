// 攻略列表组件
const StrategiesComponent = {
    template: `
        <div class="strategies-container">
            <div class="page-header">
                <h1>旅游攻略</h1>
                <el-button type="primary" icon="el-icon-plus" @click="showPublishDialog">发布攻略</el-button>
            </div>
            
            <!-- 搜索和筛选 -->
            <el-card class="filter-card">
                <el-form :inline="true" :model="searchForm" class="search-form">
                    <el-form-item label="关键词">
                        <el-input v-model="searchForm.keyword" placeholder="搜索攻略标题、内容或标签" clearable @keyup.enter.native="searchStrategies"></el-input>
                    </el-form-item>
                    <el-form-item label="目的地">
                        <el-select v-model="searchForm.destination" placeholder="选择目的地" clearable>
                            <el-option v-for="destination in destinations" :key="destination" :label="destination" :value="destination"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="排序">
                        <el-select v-model="searchForm.sortType" placeholder="排序方式">
                            <el-option label="最新发布" value="newest"></el-option>
                            <el-option label="热门浏览" value="hot"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="searchStrategies">搜索</el-button>
                        <el-button @click="resetSearch">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-card>
            
            <!-- 攻略列表 -->
            <div class="strategy-list">
                <el-card v-for="strategy in strategies" :key="strategy.strategyId" class="strategy-item" @click.native="viewStrategy(strategy.strategyId)">
                    <div class="strategy-content">
                        <div class="strategy-image">
                            <img :src="strategy.coverImage" :alt="strategy.title">
                        </div>
                        <div class="strategy-info">
                            <h3 class="strategy-title">{{ strategy.title }}</h3>
                            <p class="strategy-summary">{{ strategy.content.substring(0, 150) }}...</p>
                            <div class="strategy-tags">
                                <el-tag v-for="tag in strategy.tags.split(',')" :key="tag" size="small" type="info">{{ tag }}</el-tag>
                            </div>
                            <div class="strategy-meta">
                                <div class="author-info">
                                    <img :src="strategy.author.avatar" class="author-avatar">
                                    <span class="author-name">{{ strategy.author.username }}</span>
                                    <span class="create-time">{{ formatDate(strategy.createTime) }}</span>
                                </div>
                                <div class="interaction-info">
                                    <span class="destination-tag">{{ strategy.destination }}</span>
                                    <span><i class="el-icon-view"></i> {{ strategy.viewCount }}</span>
                                    <span><i class="el-icon-thumb"></i> {{ strategy.praiseCount }}</span>
                                    <span><i class="el-icon-star-off"></i> {{ strategy.collectCount }}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </el-card>
            </div>
            
            <!-- 分页 -->
            <div class="pagination-container">
                <el-pagination
                    @size-change="handleSizeChange"
                    @current-change="handleCurrentChange"
                    :current-page="pagination.pageNum"
                    :page-sizes="[10, 20, 50, 100]"
                    :page-size="pagination.pageSize"
                    layout="total, sizes, prev, pager, next, jumper"
                    :total="pagination.total">
                </el-pagination>
            </div>
            
            <!-- 发布攻略对话框 -->
            <el-dialog title="发布攻略" :visible.sync="publishDialogVisible" width="80%" :close-on-click-modal="false">
                <el-form :model="publishForm" :rules="publishRules" ref="publishForm" label-width="100px">
                    <el-form-item label="攻略标题" prop="title">
                        <el-input v-model="publishForm.title" placeholder="请输入攻略标题"></el-input>
                    </el-form-item>
                    <el-form-item label="目的地" prop="destination">
                        <el-input v-model="publishForm.destination" placeholder="请输入目的地"></el-input>
                    </el-form-item>
                    <el-form-item label="标签" prop="tags">
                        <el-input v-model="publishForm.tags" placeholder="请输入标签，多个标签用逗号分隔"></el-input>
                    </el-form-item>
                    <el-form-item label="攻略内容" prop="content">
                        <el-input type="textarea" v-model="publishForm.content" rows="15" placeholder="请输入攻略内容"></el-input>
                    </el-form-item>
                </el-form>
                <div slot="footer" class="dialog-footer">
                    <el-button @click="publishDialogVisible = false">取消</el-button>
                    <el-button type="primary" @click="submitStrategy">发布</el-button>
                </div>
            </el-dialog>
        </div>
    `,
    
    data() {
        return {
            searchForm: {
                keyword: '',
                destination: '',
                sortType: 'newest'
            },
            strategies: [],
            pagination: {
                pageNum: 1,
                pageSize: 10,
                total: 0
            },
            destinations: ['西藏', '云南', '日本', '新疆', '四川', '北京', '上海', '海南', '青海', '甘肃'],
            publishDialogVisible: false,
            publishForm: {
                title: '',
                destination: '',
                tags: '',
                content: ''
            },
            publishRules: {
                title: [
                    { required: true, message: '请输入攻略标题', trigger: 'blur' },
                    { min: 5, max: 50, message: '标题长度在 5 到 50 个字符', trigger: 'blur' }
                ],
                destination: [
                    { required: true, message: '请输入目的地', trigger: 'blur' }
                ],
                tags: [
                    { required: true, message: '请输入标签', trigger: 'blur' }
                ],
                content: [
                    { required: true, message: '请输入攻略内容', trigger: 'blur' },
                    { min: 50, message: '内容至少50个字符', trigger: 'blur' }
                ]
            }
        };
    },
    
    created() {
        this.loadStrategies();
    },
    
    methods: {
        // 加载攻略列表
        async loadStrategies() {
            try {
                const params = {
                    keyword: this.searchForm.keyword,
                    destination: this.searchForm.destination,
                    sortType: this.searchForm.sortType,
                    pageNum: this.pagination.pageNum,
                    pageSize: this.pagination.pageSize
                };
                
                const res = await API.strategy.search(params);
                
                if (res.code === 200) {
                    this.strategies = res.data.list;
                    this.pagination.total = res.data.total;
                }
            } catch (error) {
                console.error('加载攻略列表失败:', error);
                this.$message.error('加载攻略列表失败');
            }
        },
        
        // 搜索攻略
        searchStrategies() {
            this.pagination.pageNum = 1;
            this.loadStrategies();
        },
        
        // 重置搜索
        resetSearch() {
            this.searchForm = {
                keyword: '',
                destination: '',
                sortType: 'newest'
            };
            this.pagination.pageNum = 1;
            this.loadStrategies();
        },
        
        // 查看攻略详情
        viewStrategy(strategyId) {
            app.currentPath = `/strategy/${strategyId}`;
        },
        
        // 显示发布攻略对话框
        showPublishDialog() {
            // 检查是否登录
            if (!app.isLoggedIn) {
                this.$message.warning('请先登录');
                app.showLoginDialog();
                return;
            }
            
            this.publishDialogVisible = true;
        },
        
        // 提交攻略
        submitStrategy() {
            this.$refs.publishForm.validate(async (valid) => {
                if (valid) {
                    try {
                        const res = await API.strategy.publish(this.publishForm);
                        
                        if (res.code === 200) {
                            this.$message.success('攻略发布成功');
                            this.publishDialogVisible = false;
                            this.resetPublishForm();
                            this.loadStrategies();
                        } else {
                            this.$message.error(res.message);
                        }
                    } catch (error) {
                        console.error('发布攻略失败:', error);
                        this.$message.error('发布攻略失败');
                    }
                }
            });
        },
        
        // 重置发布表单
        resetPublishForm() {
            this.publishForm = {
                title: '',
                destination: '',
                tags: '',
                content: ''
            };
        },
        
        // 处理页码变化
        handleCurrentChange(val) {
            this.pagination.pageNum = val;
            this.loadStrategies();
        },
        
        // 处理每页数量变化
        handleSizeChange(val) {
            this.pagination.pageSize = val;
            this.pagination.pageNum = 1;
            this.loadStrategies();
        },
        
        // 格式化日期
        formatDate(dateString) {
            const date = new Date(dateString);
            return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
        }
    }
};