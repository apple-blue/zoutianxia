// 景点详情组件
const AttractionDetailComponent = {
    template: `
        <div class="attraction-detail-container" v-if="attraction">
            <!-- 景点头部 -->
            <div class="attraction-header">
                <h1 class="attraction-title">{{ attraction.name }}</h1>
                <div class="attraction-meta">
                    <div class="location-info">
                        <i class="el-icon-location-outline"></i> {{ attraction.location }}
                    </div>
                    <div class="rating-info">
                        <el-rate v-model="attraction.rating" disabled text-color="#ff9900"></el-rate>
                        <span class="rating-text">{{ attraction.rating.toFixed(1) }}分</span>
                        <span class="rating-count">({{ attraction.ratingCount }}人评价)</span>
                    </div>
                </div>
            </div>
            
            <!-- 景点图片 -->
            <div class="attraction-images" v-if="attraction.images && attraction.images.length > 0">
                <el-carousel height="500px" indicator-position="outside">
                    <el-carousel-item v-for="(image, index) in attraction.images" :key="index">
                        <img :src="image.imageUrl" class="attraction-image" :alt="'景点图片' + (index + 1)">
                    </el-carousel-item>
                </el-carousel>
            </div>
            
            <!-- 景点内容 -->
            <div class="attraction-content">
                <div class="content-section">
                    <h3>景点介绍</h3>
                    <div class="attraction-description" v-html="formatContent(attraction.description)"></div>
                </div>
                
                <!-- 互动按钮 -->
                <div class="interaction-buttons">
                    <el-button 
                        :type="isPraised ? 'danger' : 'default'" 
                        icon="el-icon-thumb" 
                        @click="togglePraise"
                        :loading="praiseLoading">
                        {{ isPraised ? '已点赞' : '点赞' }} ({{ attraction.praiseCount }})
                    </el-button>
                    <el-button 
                        :type="isCollected ? 'warning' : 'default'" 
                        icon="el-icon-star-off" 
                        @click="toggleCollect"
                        :loading="collectLoading">
                        {{ isCollected ? '已收藏' : '收藏' }} ({{ attraction.collectCount }})
                    </el-button>
                </div>
            </div>
            
            <!-- 评价区 -->
            <div class="reviews-section">
                <h3>游客评价 ({{ attraction.reviews.length }})</h3>
                
                <!-- 发表评价 -->
                <div class="review-form" v-if="app.isLoggedIn && !hasReviewed">
                    <h4>发表评价</h4>
                    <el-form :model="reviewForm" :rules="reviewRules" ref="reviewForm" label-width="80px">
                        <el-form-item label="评分" prop="rating">
                            <el-rate v-model="reviewForm.rating" :max="5"></el-rate>
                        </el-form-item>
                        
                        <el-form-item label="评价内容" prop="content">
                            <el-input 
                                type="textarea" 
                                v-model="reviewForm.content" 
                                placeholder="分享你的游玩体验..." 
                                rows="4">
                            </el-input>
                        </el-form-item>
                        
                        <el-form-item>
                            <el-button type="primary" @click="submitReview" :loading="reviewLoading">发表评价</el-button>
                        </el-form-item>
                    </el-form>
                </div>
                <div class="login-tip" v-else-if="!app.isLoggedIn">
                    <p>登录后才能发表评价，<el-button type="text" @click="app.showLoginDialog()">立即登录</el-button></p>
                </div>
                <div class="reviewed-tip" v-else-if="hasReviewed">
                    <p>您已经评价过此景点</p>
                </div>
                
                <!-- 评价列表 -->
                <div class="review-list">
                    <div v-for="review in attraction.reviews" :key="review.reviewId" class="review-item">
                        <div class="review-avatar">
                            <img :src="getUserAvatar(review.userId)" :alt="getUsername(review.userId)">
                        </div>
                        <div class="review-content">
                            <div class="review-header">
                                <span class="review-username">{{ getUsername(review.userId) }}</span>
                                <span class="review-rating">
                                    <el-rate v-model="review.rating" disabled text-color="#ff9900"></el-rate>
                                </span>
                                <span class="review-time">{{ formatDate(review.createTime) }}</span>
                            </div>
                            <div class="review-text">{{ review.content }}</div>
                            <div class="review-actions">
                                <el-button type="text" size="small" @click="toggleReviewPraise(review)">
                                    <i :class="review.isPraised ? 'el-icon-thumb' : 'el-icon-thumb-outline'"></i> 
                                    {{ review.isPraised ? '已赞' : '点赞' }} ({{ review.praiseCount }})
                                </el-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="loading-container">
            <el-skeleton :rows="10" animated />
        </div>
    `,
    
    data() {
        return {
            attractionId: null,
            attraction: null,
            isPraised: false,
            isCollected: false,
            praiseLoading: false,
            collectLoading: false,
            
            // 评价相关
            reviewForm: {
                rating: 5,
                content: ''
            },
            reviewRules: {
                content: [{ required: true, message: '请输入评价内容', trigger: 'blur' }]
            },
            reviewLoading: false,
            hasReviewed: false
        };
    },
    
    created() {
        // 从路由参数中获取景点ID
        this.attractionId = this.$route.params.id;
        this.loadAttractionDetail();
    },
    
    methods: {
        // 加载景点详情
        async loadAttractionDetail() {
            try {
                const res = await API.attraction.getById(this.attractionId);
                
                if (res.code === 200) {
                    this.attraction = res.data;
                    
                    // 检查当前用户是否已点赞
                    if (app.isLoggedIn) {
                        this.checkInteractionStatus();
                        this.checkReviewStatus();
                    }
                } else {
                    this.$message.error(res.message);
                    app.currentPath = '/attractions';
                }
            } catch (error) {
                console.error('加载景点详情失败:', error);
                this.$message.error('加载景点详情失败');
                app.currentPath = '/attractions';
            }
        },
        
        // 检查互动状态
        checkInteractionStatus() {
            // 检查是否已点赞
            const praise = MockData.praises.find(p => 
                p.userId === 1 && // 模拟当前用户ID
                p.targetType === 2 && 
                p.targetId === parseInt(this.attractionId)
            );
            this.isPraised = !!praise;
            
            // 检查是否已收藏
            const collect = MockData.collects.find(c => 
                c.userId === 1 && // 模拟当前用户ID
                c.targetType === 2 && 
                c.targetId === parseInt(this.attractionId)
            );
            this.isCollected = !!collect;
        },
        
        // 检查是否已评价
        checkReviewStatus() {
            this.hasReviewed = this.attraction.reviews.some(r => r.userId === 1); // 模拟当前用户ID
        },
        
        // 切换点赞状态
        async togglePraise() {
            if (!app.isLoggedIn) {
                this.$message.warning('请先登录');
                app.showLoginDialog();
                return;
            }
            
            this.praiseLoading = true;
            
            try {
                const res = await API.interaction.praise({
                    targetType: 2,
                    targetId: parseInt(this.attractionId)
                });
                
                if (res.code === 200) {
                    this.isPraised = res.data.isPraised;
                    
                    // 更新点赞数
                    if (this.isPraised) {
                        this.attraction.praiseCount += 1;
                    } else {
                        this.attraction.praiseCount -= 1;
                    }
                    
                    this.$message.success(res.message);
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('点赞操作失败:', error);
                this.$message.error('操作失败');
            } finally {
                this.praiseLoading = false;
            }
        },
        
        // 切换收藏状态
        async toggleCollect() {
            if (!app.isLoggedIn) {
                this.$message.warning('请先登录');
                app.showLoginDialog();
                return;
            }
            
            this.collectLoading = true;
            
            try {
                const res = await API.interaction.collect({
                    targetType: 2,
                    targetId: parseInt(this.attractionId)
                });
                
                if (res.code === 200) {
                    this.isCollected = res.data.isCollected;
                    
                    // 更新收藏数
                    if (this.isCollected) {
                        this.attraction.collectCount += 1;
                    } else {
                        this.attraction.collectCount -= 1;
                    }
                    
                    this.$message.success(res.message);
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('收藏操作失败:', error);
                this.$message.error('操作失败');
            } finally {
                this.collectLoading = false;
            }
        },
        
        // 提交评价
        async submitReview() {
            this.$refs.reviewForm.validate(async (valid) => {
                if (!valid) return;
                
                this.reviewLoading = true;
                
                try {
                    const res = await API.attraction.review({
                        attractionId: parseInt(this.attractionId),
                        rating: this.reviewForm.rating,
                        content: this.reviewForm.content
                    });
                    
                    if (res.code === 200) {
                        this.$message.success('评价成功');
                        
                        // 添加新评价到列表
                        const newReview = {
                            ...res.data,
                            username: app.currentUser.username
                        };
                        
                        this.attraction.reviews.push(newReview);
                        
                        // 更新评分
                        this.updateAttractionRating();
                        
                        // 标记已评价
                        this.hasReviewed = true;
                        
                        // 重置表单
                        this.reviewForm = {
                            rating: 5,
                            content: ''
                        };
                    } else {
                        this.$message.error(res.message);
                    }
                } catch (error) {
                    console.error('评价失败:', error);
                    this.$message.error('评价失败');
                } finally {
                    this.reviewLoading = false;
                }
            });
        },
        
        // 切换评价点赞
        async toggleReviewPraise(review) {
            if (!app.isLoggedIn) {
                this.$message.warning('请先登录');
                app.showLoginDialog();
                return;
            }
            
            try {
                // 这里应该调用API，但为了简化，我们直接更新状态
                review.isPraised = !review.isPraised;
                
                if (review.isPraised) {
                    review.praiseCount += 1;
                } else {
                    review.praiseCount -= 1;
                }
                
                this.$message.success(review.isPraised ? '点赞成功' : '取消点赞');
            } catch (error) {
                console.error('点赞操作失败:', error);
                this.$message.error('操作失败');
            }
        },
        
        // 更新景点评分
        updateAttractionRating() {
            if (this.attraction.reviews.length === 0) return;
            
            const totalRating = this.attraction.reviews.reduce((sum, review) => sum + review.rating, 0);
            this.attraction.rating = totalRating / this.attraction.reviews.length;
            this.attraction.ratingCount = this.attraction.reviews.length;
        },
        
        // 获取用户头像
        getUserAvatar(userId) {
            const user = MockData.users.find(u => u.userId === userId);
            return user ? user.avatar : 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png';
        },
        
        // 获取用户名
        getUsername(userId) {
            const user = MockData.users.find(u => u.userId === userId);
            return user ? user.username : '未知用户';
        },
        
        // 格式化日期
        formatDate(dateString) {
            const date = new Date(dateString);
            return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
        },
        
        // 格式化内容
        formatContent(content) {
            // 将换行符转换为HTML换行标签
            return content.replace(/\n/g, '<br>');
        }
    }
};