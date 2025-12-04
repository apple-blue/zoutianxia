// 攻略详情组件
const StrategyDetailComponent = {
    template: `
        <div class="strategy-detail-container" v-if="strategy">
            <!-- 攻略头部 -->
            <div class="strategy-header">
                <h1 class="strategy-title">{{ strategy.title }}</h1>
                <div class="strategy-meta">
                    <div class="author-info">
                        <img :src="strategy.author.avatar" class="author-avatar">
                        <div class="author-details">
                            <div class="author-name">{{ strategy.author.username }}</div>
                            <div class="publish-time">发布于 {{ formatDate(strategy.createTime) }}</div>
                        </div>
                    </div>
                    <div class="interaction-buttons">
                        <el-button 
                            :type="isPraised ? 'danger' : 'default'" 
                            icon="el-icon-thumb" 
                            @click="togglePraise"
                            :loading="praiseLoading">
                            {{ isPraised ? '已点赞' : '点赞' }} ({{ strategy.praiseCount }})
                        </el-button>
                        <el-button 
                            :type="isCollected ? 'warning' : 'default'" 
                            icon="el-icon-star-off" 
                            @click="toggleCollect"
                            :loading="collectLoading">
                            {{ isCollected ? '已收藏' : '收藏' }} ({{ strategy.collectCount }})
                        </el-button>
                    </div>
                </div>
                <div class="strategy-tags">
                    <el-tag v-for="tag in strategy.tags.split(',')" :key="tag" type="info">{{ tag }}</el-tag>
                    <el-tag type="success">{{ strategy.destination }}</el-tag>
                </div>
            </div>
            
            <!-- 攻略内容 -->
            <div class="strategy-content">
                <div class="strategy-images" v-if="strategy.images && strategy.images.length > 0">
                    <el-carousel height="400px" indicator-position="outside">
                        <el-carousel-item v-for="(image, index) in strategy.images" :key="index">
                            <img :src="image.imageUrl" class="strategy-image" :alt="'攻略图片' + (index + 1)">
                        </el-carousel-item>
                    </el-carousel>
                </div>
                <div class="strategy-text" v-html="formatContent(strategy.content)"></div>
            </div>
            
            <!-- 评论区 -->
            <div class="comments-section">
                <h3>评论 ({{ strategy.comments.length }})</h3>
                
                <!-- 发表评论 -->
                <div class="comment-form" v-if="app.isLoggedIn">
                    <el-input 
                        type="textarea" 
                        v-model="commentContent" 
                        placeholder="发表你的评论..." 
                        rows="3">
                    </el-input>
                    <div class="comment-actions">
                        <el-button type="primary" @click="submitComment" :loading="commentLoading">发表评论</el-button>
                    </div>
                </div>
                <div class="login-tip" v-else>
                    <p>登录后才能发表评论，<el-button type="text" @click="app.showLoginDialog()">立即登录</el-button></p>
                </div>
                
                <!-- 评论列表 -->
                <div class="comment-list">
                    <div v-for="comment in strategy.comments" :key="comment.commentId" class="comment-item">
                        <div class="comment-avatar">
                            <img :src="getUserAvatar(comment.userId)" :alt="getUsername(comment.userId)">
                        </div>
                        <div class="comment-content">
                            <div class="comment-header">
                                <span class="comment-username">{{ getUsername(comment.userId) }}</span>
                                <span class="comment-time">{{ formatDate(comment.createTime) }}</span>
                            </div>
                            <div class="comment-text">{{ comment.content }}</div>
                            <div class="comment-actions">
                                <el-button type="text" size="small" @click="replyComment(comment)">回复</el-button>
                            </div>
                            
                            <!-- 回复表单 -->
                            <div class="reply-form" v-if="replyFormVisible && replyToCommentId === comment.commentId">
                                <el-input 
                                    type="textarea" 
                                    v-model="replyContent" 
                                    :placeholder="'回复 ' + getUsername(comment.userId)" 
                                    rows="2">
                                </el-input>
                                <div class="reply-actions">
                                    <el-button size="small" @click="cancelReply">取消</el-button>
                                    <el-button type="primary" size="small" @click="submitReply" :loading="replyLoading">回复</el-button>
                                </div>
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
            strategyId: null,
            strategy: null,
            isPraised: false,
            isCollected: false,
            praiseLoading: false,
            collectLoading: false,
            commentContent: '',
            commentLoading: false,
            replyFormVisible: false,
            replyToCommentId: null,
            replyContent: '',
            replyLoading: false
        };
    },
    
    created() {
        // 从路由参数中获取攻略ID
        this.strategyId = this.$route.params.id;
        this.loadStrategyDetail();
    },
    
    methods: {
        // 加载攻略详情
        async loadStrategyDetail() {
            try {
                const res = await API.strategy.getById(this.strategyId);
                
                if (res.code === 200) {
                    this.strategy = res.data;
                    
                    // 检查当前用户是否已点赞
                    if (app.isLoggedIn) {
                        this.checkInteractionStatus();
                    }
                } else {
                    this.$message.error(res.message);
                    app.currentPath = '/strategies';
                }
            } catch (error) {
                console.error('加载攻略详情失败:', error);
                this.$message.error('加载攻略详情失败');
                app.currentPath = '/strategies';
            }
        },
        
        // 检查互动状态
        checkInteractionStatus() {
            // 检查是否已点赞
            const praise = MockData.praises.find(p => 
                p.userId === 1 && // 模拟当前用户ID
                p.targetType === 1 && 
                p.targetId === parseInt(this.strategyId)
            );
            this.isPraised = !!praise;
            
            // 检查是否已收藏
            const collect = MockData.collects.find(c => 
                c.userId === 1 && // 模拟当前用户ID
                c.targetType === 1 && 
                c.targetId === parseInt(this.strategyId)
            );
            this.isCollected = !!collect;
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
                    targetType: 1,
                    targetId: parseInt(this.strategyId)
                });
                
                if (res.code === 200) {
                    this.isPraised = res.data.isPraised;
                    
                    // 更新点赞数
                    if (this.isPraised) {
                        this.strategy.praiseCount += 1;
                    } else {
                        this.strategy.praiseCount -= 1;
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
                    targetType: 1,
                    targetId: parseInt(this.strategyId)
                });
                
                if (res.code === 200) {
                    this.isCollected = res.data.isCollected;
                    
                    // 更新收藏数
                    if (this.isCollected) {
                        this.strategy.collectCount += 1;
                    } else {
                        this.strategy.collectCount -= 1;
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
        
        // 提交评论
        async submitComment() {
            if (!this.commentContent.trim()) {
                this.$message.warning('请输入评论内容');
                return;
            }
            
            this.commentLoading = true;
            
            try {
                const res = await API.interaction.comment({
                    targetType: 1,
                    targetId: parseInt(this.strategyId),
                    content: this.commentContent
                });
                
                if (res.code === 200) {
                    this.$message.success('评论成功');
                    
                    // 添加新评论到列表
                    const newComment = {
                        ...res.data,
                        username: app.currentUser.username
                    };
                    
                    this.strategy.comments.push(newComment);
                    
                    // 清空评论框
                    this.commentContent = '';
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('评论失败:', error);
                this.$message.error('评论失败');
            } finally {
                this.commentLoading = false;
            }
        },
        
        // 回复评论
        replyComment(comment) {
            if (!app.isLoggedIn) {
                this.$message.warning('请先登录');
                app.showLoginDialog();
                return;
            }
            
            this.replyFormVisible = true;
            this.replyToCommentId = comment.commentId;
            this.replyContent = '';
        },
        
        // 取消回复
        cancelReply() {
            this.replyFormVisible = false;
            this.replyToCommentId = null;
            this.replyContent = '';
        },
        
        // 提交回复
        async submitReply() {
            if (!this.replyContent.trim()) {
                this.$message.warning('请输入回复内容');
                return;
            }
            
            this.replyLoading = true;
            
            try {
                const res = await API.interaction.comment({
                    targetType: 1,
                    targetId: parseInt(this.strategyId),
                    content: this.replyContent,
                    replyTo: this.replyToCommentId
                });
                
                if (res.code === 200) {
                    this.$message.success('回复成功');
                    
                    // 添加新评论到列表
                    const newComment = {
                        ...res.data,
                        username: app.currentUser.username
                    };
                    
                    this.strategy.comments.push(newComment);
                    
                    // 清空回复框
                    this.cancelReply();
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('回复失败:', error);
                this.$message.error('回复失败');
            } finally {
                this.replyLoading = false;
            }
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