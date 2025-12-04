// 用户个人中心组件
const ProfileComponent = {
    template: `
        <div class="profile-container">
            <div class="profile-header">
                <div class="user-info">
                    <div class="avatar-container">
                        <img :src="userInfo.avatar" class="user-avatar" @click="showAvatarDialog = true">
                        <div class="avatar-edit-hint">点击更换头像</div>
                    </div>
                    <div class="user-details">
                        <h2 class="username">{{ userInfo.username }}</h2>
                        <p class="user-bio">{{ userInfo.bio || '这个人很懒，什么都没写~' }}</p>
                        <div class="user-stats">
                            <div class="stat-item">
                                <span class="stat-number">{{ userInfo.strategyCount || 0 }}</span>
                                <span class="stat-label">攻略</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">{{ userInfo.collectCount || 0 }}</span>
                                <span class="stat-label">收藏</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">{{ userInfo.followCount || 0 }}</span>
                                <span class="stat-label">关注</span>
                            </div>
                        </div>
                    </div>
                    <div class="profile-actions">
                        <el-button type="primary" @click="showEditDialog = true">编辑资料</el-button>
                        <el-button @click="showPasswordDialog = true">修改密码</el-button>
                    </div>
                </div>
            </div>
            
            <div class="profile-content">
                <el-tabs v-model="activeTab" @tab-click="handleTabClick">
                    <el-tab-pane label="我的攻略" name="strategies">
                        <div class="user-strategies">
                            <el-empty v-if="userStrategies.length === 0" description="还没有发布过攻略">
                                <el-button type="primary" @click="app.currentPath = '/strategies/publish'">发布攻略</el-button>
                            </el-empty>
                            
                            <div v-else class="strategy-list">
                                <div v-for="strategy in userStrategies" :key="strategy.strategyId" class="strategy-item">
                                    <div class="strategy-cover" @click="viewStrategy(strategy.strategyId)">
                                        <img :src="strategy.images[0]?.imageUrl || defaultImage" :alt="strategy.title">
                                    </div>
                                    <div class="strategy-info">
                                        <h3 class="strategy-title" @click="viewStrategy(strategy.strategyId)">{{ strategy.title }}</h3>
                                        <p class="strategy-meta">
                                            <span><i class="el-icon-view"></i> {{ strategy.viewCount }}</span>
                                            <span><i class="el-icon-thumb"></i> {{ strategy.praiseCount }}</span>
                                            <span><i class="el-icon-star-off"></i> {{ strategy.collectCount }}</span>
                                            <span>{{ formatDate(strategy.createTime) }}</span>
                                        </p>
                                        <div class="strategy-actions">
                                            <el-button size="small" @click="editStrategy(strategy)">编辑</el-button>
                                            <el-button size="small" type="danger" @click="confirmDeleteStrategy(strategy)">删除</el-button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                    
                    <el-tab-pane label="我的收藏" name="collections">
                        <div class="user-collections">
                            <el-empty v-if="userCollections.length === 0" description="还没有收藏任何内容"></el-empty>
                            
                            <div v-else class="collection-list">
                                <div v-for="item in userCollections" :key="item.id" class="collection-item" @click="viewCollectionItem(item)">
                                    <div class="collection-cover">
                                        <img :src="item.coverImage || defaultImage" :alt="item.title">
                                    </div>
                                    <div class="collection-info">
                                        <h3 class="collection-title">{{ item.title }}</h3>
                                        <p class="collection-type">{{ item.type === 1 ? '攻略' : '景点' }}</p>
                                        <p class="collection-time">{{ formatDate(item.createTime) }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                    
                    <el-tab-pane label="消息通知" name="notifications">
                        <div class="user-notifications">
                            <el-empty v-if="userNotifications.length === 0" description="暂无消息通知"></el-empty>
                            
                            <div v-else class="notification-list">
                                <div v-for="notification in userNotifications" :key="notification.id" class="notification-item" :class="{ 'unread': !notification.isRead }">
                                    <div class="notification-icon">
                                        <i :class="getNotificationIcon(notification.type)"></i>
                                    </div>
                                    <div class="notification-content">
                                        <p class="notification-text">{{ notification.content }}</p>
                                        <p class="notification-time">{{ formatDate(notification.createTime) }}</p>
                                    </div>
                                    <div class="notification-actions">
                                        <el-button v-if="!notification.isRead" size="mini" @click="markAsRead(notification)">标记已读</el-button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </div>
            
            <!-- 编辑资料对话框 -->
            <el-dialog title="编辑资料" :visible.sync="showEditDialog" width="50%" center>
                <el-form :model="editForm" :rules="editRules" ref="editForm" label-width="80px">
                    <el-form-item label="用户名" prop="username">
                        <el-input v-model="editForm.username" placeholder="请输入用户名"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="邮箱" prop="email">
                        <el-input v-model="editForm.email" placeholder="请输入邮箱" disabled></el-input>
                    </el-form-item>
                    
                    <el-form-item label="个人简介" prop="bio">
                        <el-input type="textarea" v-model="editForm.bio" rows="4" placeholder="介绍一下自己吧~"></el-input>
                    </el-form-item>
                </el-form>
                
                <div slot="footer" class="dialog-footer">
                    <el-button @click="showEditDialog = false">取 消</el-button>
                    <el-button type="primary" @click="submitEdit" :loading="editLoading">保 存</el-button>
                </div>
            </el-dialog>
            
            <!-- 修改密码对话框 -->
            <el-dialog title="修改密码" :visible.sync="showPasswordDialog" width="50%" center>
                <el-form :model="passwordForm" :rules="passwordRules" ref="passwordForm" label-width="100px">
                    <el-form-item label="当前密码" prop="oldPassword">
                        <el-input type="password" v-model="passwordForm.oldPassword" placeholder="请输入当前密码"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="新密码" prop="newPassword">
                        <el-input type="password" v-model="passwordForm.newPassword" placeholder="请输入新密码"></el-input>
                    </el-form-item>
                    
                    <el-form-item label="确认密码" prop="confirmPassword">
                        <el-input type="password" v-model="passwordForm.confirmPassword" placeholder="请再次输入新密码"></el-input>
                    </el-form-item>
                </el-form>
                
                <div slot="footer" class="dialog-footer">
                    <el-button @click="showPasswordDialog = false">取 消</el-button>
                    <el-button type="primary" @click="submitPassword" :loading="passwordLoading">修 改</el-button>
                </div>
            </el-dialog>
            
            <!-- 更换头像对话框 -->
            <el-dialog title="更换头像" :visible.sync="showAvatarDialog" width="40%" center>
                <div class="avatar-upload">
                    <el-upload
                        action="#"
                        :show-file-list="false"
                        :auto-upload="false"
                        :on-change="handleAvatarChange">
                        <img v-if="avatarPreview" :src="avatarPreview" class="avatar-preview">
                        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                    </el-upload>
                </div>
                
                <div slot="footer" class="dialog-footer">
                    <el-button @click="showAvatarDialog = false">取 消</el-button>
                    <el-button type="primary" @click="submitAvatar" :loading="avatarLoading">确 定</el-button>
                </div>
            </el-dialog>
        </div>
    `,
    
    data() {
        return {
            activeTab: 'strategies',
            userInfo: {},
            userStrategies: [],
            userCollections: [],
            userNotifications: [],
            defaultImage: 'https://picsum.photos/seed/strategy/400/300.jpg',
            
            // 编辑资料相关
            showEditDialog: false,
            editForm: {
                username: '',
                email: '',
                bio: ''
            },
            editRules: {
                username: [{ required: true, message: '请输入用户名', trigger: 'blur' }]
            },
            editLoading: false,
            
            // 修改密码相关
            showPasswordDialog: false,
            passwordForm: {
                oldPassword: '',
                newPassword: '',
                confirmPassword: ''
            },
            passwordRules: {
                oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
                newPassword: [
                    { required: true, message: '请输入新密码', trigger: 'blur' },
                    { min: 6, message: '密码长度不能小于6位', trigger: 'blur' }
                ],
                confirmPassword: [
                    { required: true, message: '请再次输入新密码', trigger: 'blur' },
                    { validator: this.validateConfirmPassword, trigger: 'blur' }
                ]
            },
            passwordLoading: false,
            
            // 更换头像相关
            showAvatarDialog: false,
            avatarPreview: '',
            avatarFile: null,
            avatarLoading: false
        };
    },
    
    created() {
        this.loadUserInfo();
        this.loadUserStrategies();
        this.loadUserCollections();
        this.loadUserNotifications();
    },
    
    methods: {
        // 加载用户信息
        async loadUserInfo() {
            try {
                const res = await API.user.getCurrentUser();
                
                if (res.code === 200) {
                    this.userInfo = res.data;
                    
                    // 初始化编辑表单
                    this.editForm = {
                        username: this.userInfo.username,
                        email: this.userInfo.email,
                        bio: this.userInfo.bio || ''
                    };
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('加载用户信息失败:', error);
                this.$message.error('加载用户信息失败');
            }
        },
        
        // 加载用户攻略
        async loadUserStrategies() {
            try {
                const res = await API.strategy.getUserStrategies();
                
                if (res.code === 200) {
                    this.userStrategies = res.data;
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('加载用户攻略失败:', error);
                this.$message.error('加载用户攻略失败');
            }
        },
        
        // 加载用户收藏
        async loadUserCollections() {
            try {
                const res = await API.interaction.getCollections();
                
                if (res.code === 200) {
                    this.userCollections = res.data;
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('加载用户收藏失败:', error);
                this.$message.error('加载用户收藏失败');
            }
        },
        
        // 加载用户通知
        async loadUserNotifications() {
            try {
                // 模拟通知数据
                this.userNotifications = [
                    {
                        id: 1,
                        type: 'praise',
                        content: '用户"旅行者"点赞了你的攻略《云南七日游》',
                        createTime: '2023-10-15T10:30:00',
                        isRead: false
                    },
                    {
                        id: 2,
                        type: 'comment',
                        content: '用户"背包客"评论了你的攻略《云南七日游》：写得真好，很有帮助！',
                        createTime: '2023-10-14T15:20:00',
                        isRead: true
                    },
                    {
                        id: 3,
                        type: 'follow',
                        content: '用户"摄影师"关注了你',
                        createTime: '2023-10-13T09:15:00',
                        isRead: true
                    }
                ];
            } catch (error) {
                console.error('加载用户通知失败:', error);
                this.$message.error('加载用户通知失败');
            }
        },
        
        // 处理标签页点击
        handleTabClick(tab) {
            // 可以在这里添加切换标签页时的逻辑
        },
        
        // 查看攻略详情
        viewStrategy(strategyId) {
            app.currentPath = `/strategies/${strategyId}`;
        },
        
        // 编辑攻略
        editStrategy(strategy) {
            app.currentPath = `/strategies/edit/${strategy.strategyId}`;
        },
        
        // 确认删除攻略
        confirmDeleteStrategy(strategy) {
            this.$confirm('确定要删除这篇攻略吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.deleteStrategy(strategy);
            }).catch(() => {
                // 用户取消删除
            });
        },
        
        // 删除攻略
        async deleteStrategy(strategy) {
            try {
                const res = await API.strategy.delete(strategy.strategyId);
                
                if (res.code === 200) {
                    this.$message.success('删除成功');
                    this.loadUserStrategies();
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('删除攻略失败:', error);
                this.$message.error('删除攻略失败');
            }
        },
        
        // 查看收藏项
        viewCollectionItem(item) {
            if (item.type === 1) {
                app.currentPath = `/strategies/${item.targetId}`;
            } else {
                app.currentPath = `/attractions/${item.targetId}`;
            }
        },
        
        // 获取通知图标
        getNotificationIcon(type) {
            const iconMap = {
                'praise': 'el-icon-thumb',
                'comment': 'el-icon-chat-dot-square',
                'follow': 'el-icon-user'
            };
            return iconMap[type] || 'el-icon-bell';
        },
        
        // 标记为已读
        markAsRead(notification) {
            notification.isRead = true;
            // 这里应该调用API更新状态
        },
        
        // 提交编辑资料
        async submitEdit() {
            this.$refs.editForm.validate(async (valid) => {
                if (!valid) return;
                
                this.editLoading = true;
                
                try {
                    const res = await API.user.update({
                        username: this.editForm.username,
                        bio: this.editForm.bio
                    });
                    
                    if (res.code === 200) {
                        this.$message.success('资料更新成功');
                        this.showEditDialog = false;
                        this.loadUserInfo();
                    } else {
                        this.$message.error(res.message);
                    }
                } catch (error) {
                    console.error('更新资料失败:', error);
                    this.$message.error('更新资料失败');
                } finally {
                    this.editLoading = false;
                }
            });
        },
        
        // 提交修改密码
        async submitPassword() {
            this.$refs.passwordForm.validate(async (valid) => {
                if (!valid) return;
                
                this.passwordLoading = true;
                
                try {
                    const res = await API.user.changePassword({
                        oldPassword: this.passwordForm.oldPassword,
                        newPassword: this.passwordForm.newPassword
                    });
                    
                    if (res.code === 200) {
                        this.$message.success('密码修改成功');
                        this.showPasswordDialog = false;
                        
                        // 重置表单
                        this.passwordForm = {
                            oldPassword: '',
                            newPassword: '',
                            confirmPassword: ''
                        };
                    } else {
                        this.$message.error(res.message);
                    }
                } catch (error) {
                    console.error('修改密码失败:', error);
                    this.$message.error('修改密码失败');
                } finally {
                    this.passwordLoading = false;
                }
            });
        },
        
        // 处理头像变化
        handleAvatarChange(file) {
            this.avatarFile = file.raw;
            this.avatarPreview = URL.createObjectURL(file.raw);
        },
        
        // 提交更换头像
        async submitAvatar() {
            if (!this.avatarFile) {
                this.$message.warning('请选择头像');
                return;
            }
            
            this.avatarLoading = true;
            
            try {
                // 模拟上传头像
                const res = await API.user.updateAvatar({
                    avatar: this.avatarPreview
                });
                
                if (res.code === 200) {
                    this.$message.success('头像更新成功');
                    this.showAvatarDialog = false;
                    this.loadUserInfo();
                } else {
                    this.$message.error(res.message);
                }
            } catch (error) {
                console.error('更新头像失败:', error);
                this.$message.error('更新头像失败');
            } finally {
                this.avatarLoading = false;
            }
        },
        
        // 验证确认密码
        validateConfirmPassword(rule, value, callback) {
            if (value !== this.passwordForm.newPassword) {
                callback(new Error('两次输入密码不一致'));
            } else {
                callback();
            }
        },
        
        // 格式化日期
        formatDate(dateString) {
            const date = new Date(dateString);
            return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
        }
    }
};