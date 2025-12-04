// 景点列表组件
const AttractionsComponent = {
    template: `
        <div class="attractions-container">
            <!-- 搜索和筛选 -->
            <div class="attractions-filter">
                <el-row :gutter="20">
                    <el-col :span="16">
                        <el-input 
                            v-model="searchKeyword" 
                            placeholder="搜索景点名称、地点或描述" 
                            prefix-icon="el-icon-search" 
                            clearable 
                            @clear="handleSearch"
                            @keyup.enter.native="handleSearch">
                            <el-button slot="append" icon="el-icon-search" @click="handleSearch">搜索</el-button>
                        </el-input>
                    </el-col>
                    <el-col :span="8">
                        <el-button type="primary" @click="showPublishDialog" v-if="app.isLoggedIn">
                            <i class="el-icon-plus"></i> 发布景点
                        </el-button>
                    </el-col>
                </el-row>
                
                <div class="filter-tags">
                    <span class="filter-label">地区：</span>
                    <el-radio-group v-model="selectedRegion" size="small" @change="handleFilterChange">
                        <el-radio-button label="">全部</el-radio-button>
                        <el-radio-button v-for="region in regions" :key="region" :label="region">{{ region }}</el-radio-button>
                    </el-radio-group>
                </div>
                
                <div class="filter-tags">
                    <span class="filter-label">评分：</span>
                    <el-radio-group v-model="selectedRating" size="small" @change="handleFilterChange">
                        <el-radio-button label="">全部</el-radio-button>
                        <el-radio-button label="5">5星</el-radio-button>
                        <el-radio-button label="4">4星及以上</el-radio-button>
                        <el-radio-button label="3">3星及以上</el-radio-button>
                    </el-radio-group>
                </div>
            </div>
            
            <!-- 景点列表 -->
            <div class="attractions-list" v-loading="loading">
                <el-empty v-if="attractions.length === 0 && !loading" description="暂无景点数据"></el-empty>
                
                <el-row :gutter="20" v-else>
                    <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="attraction in attractions" :key="attraction.attractionId">
                        <el-card class="attraction-card" shadow="hover" @click.native="viewAttraction(attraction.attractionId)">
                            <div class="attraction-image-container">
                                <img :src="attraction.images[0]?.imageUrl || defaultImage" class="attraction-image" :alt="attraction.name">
                                <div class="attraction-rating">
                                    <el-rate v-model="attraction.rating" disabled text-color="#ff9900"></el-rate>
                                    <span class="rating-text">{{ attraction.rating.toFixed(1) }}</span>
                                </div>
                            </div>
                            
                            <div class="attraction-info">
                                <h3 class="attraction-name">{{ attraction.name }}</h3>
                                <p class="attraction-location">
                                    <i class="el-icon-location-outline"></i> {{ attraction.location }}
                                </p>
                                <p class="attraction-description">{{ attraction.description }}</p>
                                
                                <div class="attraction-stats">
                                    <span><i class="el-icon-thumb"></i> {{ attraction.praiseCount }}</span>
                                    <span><i class="el-icon-chat-dot-square"></i> {{ attraction.commentCount }}</span>
                                    <span><i class="el-icon-view"></i> {{ attraction.viewCount }}</span>
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
                
                <!-- 分页 -->
                <div class="pagination-container" v-if="total > 0">
                    <el-pagination
                        @size-change="handleSizeChange"
                        @current-change="handleCurrentChange"
                        :current-page="currentPage"
                        :page-sizes="[12, 24, 36]"
                        :page-size="pageSize"
                        layout="total, sizes, prev, pager, next, jumper"
                        :total="total">
                    </el-pagination>
                </div>
            </div>
            
            <!-- 发布景点对话框 -->
            <el-dialog title="发布景点" :visible.sync="publishDialogVisible" width="70%" center>
                <el-form :model="publishForm" :rules="publishRules" ref="publishForm" label-width="100px">
                    <el-form-item label="景点名称" prop="name">
                        <el-input v-model="publishForm.name" placeholder="请输入景点名称"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="所在地区" prop="location">
                        <el-input v-model="publishForm.location" placeholder="请输入景点所在地区"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="景点描述" prop="description">
                        <el-input type="textarea" v-model="publishForm.description" rows="4" placeholder="请描述景点特色、游玩建议等"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="景点图片" prop="images">
                        <el-upload
                            action="#"
                            list-type="picture-card"
                            :auto-upload="false"
                            :file-list="publishForm.imageFiles"
                            :on-preview="handlePictureCardPreview"
                            :on-remove="handleRemove"
                            :on-change="handleFileChange">
                            <i class="el-icon-plus"></i>
                        </el-upload>
                        <el-dialog :visible.sync="previewDialogVisible" append-to-body>
                            <img width="100%" :src="previewImageUrl" alt="预览图片">
                        </el-dialog>
                    </el-form-item>
                </el-form>
                
                <div slot="footer" class="dialog-footer">
                    <el-button @click="publishDialogVisible = false">取 消</el-button>
                    <el-button type="primary" @click="submitPublish" :loading="publishLoading">发 布</el-button>
                </div>
            </el-dialog>
        </div>
    `,
    
    data() {
        return {
            loading: false,
            attractions: [],
            searchKeyword: '',
            selectedRegion: '',
            selectedRating: '',
            regions: ['北京', '上海', '广州', '深圳', '杭州', '成都', '重庆', '西安', '厦门', '三亚'],
            currentPage: 1,
            pageSize: 12,
            total: 0,
            defaultImage: 'https://picsum.photos/seed/attraction/400/300.jpg',
            
            // 发布景点相关
            publishDialogVisible: false,
            publishForm: {
                name: '',
                location: '',
                description: '',
                images: [],
                imageFiles: []
            },
            publishRules: {
                name: [{ required: true, message: '请输入景点名称', trigger: 'blur' }],
                location: [{ required: true, message: '请输入景点所在地区', trigger: 'blur' }],
                description: [{ required: true, message: '请输入景点描述', trigger: 'blur' }]
            },
            publishLoading: false,
            previewDialogVisible: false,
            previewImageUrl: ''
        };
    },
    
    created() {
        this.loadAttractions();
    },
    
    methods: {
        // 加载景点列表
        async loadAttractions() {
            this.loading = true;
            
            try {
                const params = {
                    keyword: this.searchKeyword,
                    region: this.selectedRegion,
                    minRating: this.selectedRating,
                    page: this.currentPage,
                    pageSize: this.pageSize
                };
                
                const res = await API.attraction.search(params);
                
                if (res.code === 200) {
                    this.attractions = res.data.list;
                    this.total = res.data.total;
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('加载景点列表失败:', error);
                this.$message.error('加载景点列表失败');
            } finally {
                this.loading = false;
            }
        },
        
        // 处理搜索
        handleSearch() {
            this.currentPage = 1;
            this.loadAttractions();
        },
        
        // 处理筛选条件变化
        handleFilterChange() {
            this.currentPage = 1;
            this.loadAttractions();
        },
        
        // 处理分页大小变化
        handleSizeChange(size) {
            this.pageSize = size;
            this.loadAttractions();
        },
        
        // 处理当前页变化
        handleCurrentChange(page) {
            this.currentPage = page;
            this.loadAttractions();
        },
        
        // 查看景点详情
        viewAttraction(attractionId) {
            app.currentPath = `/attractions/${attractionId}`;
        },
        
        // 显示发布景点对话框
        showPublishDialog() {
            this.publishForm = {
                name: '',
                location: '',
                description: '',
                images: [],
                imageFiles: []
            };
            this.publishDialogVisible = true;
        },
        
        // 处理文件变化
        handleFileChange(file, fileList) {
            this.publishForm.imageFiles = fileList;
        },
        
        // 处理移除文件
        handleRemove(file, fileList) {
            this.publishForm.imageFiles = fileList;
        },
        
        // 处理图片预览
        handlePictureCardPreview(file) {
            this.previewImageUrl = file.url;
            this.previewDialogVisible = true;
        },
        
        // 提交发布景点
        async submitPublish() {
            this.$refs.publishForm.validate(async (valid) => {
                if (!valid) return;
                
                this.publishLoading = true;
                
                try {
                    // 模拟上传图片
                    const imageUrls = [];
                    for (const file of this.publishForm.imageFiles) {
                        // 模拟上传图片
                        imageUrls.push({
                            imageUrl: file.url || 'https://picsum.photos/seed/attraction' + Date.now() + '/400/300.jpg'
                        });
                    }
                    
                    const res = await API.attraction.publish({
                        name: this.publishForm.name,
                        location: this.publishForm.location,
                        description: this.publishForm.description,
                        images: imageUrls
                    });
                    
                    if (res.code === 200) {
                        this.$message.success('景点发布成功');
                        this.publishDialogVisible = false;
                        this.loadAttractions();
                    } else {
                        this.$message.error(res.message);
                    }
                } catch (error) {
                    console.error('发布景点失败:', error);
                    this.$message.error('发布景点失败');
                } finally {
                    this.publishLoading = false;
                }
            });
        }
    }
};