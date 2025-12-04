// 创建Vue应用
const { createApp, ref, reactive, computed, onMounted } = Vue;
const { ElMessage, ElMessageBox } = ElementPlus;

// 路由配置
const routes = [
    { path: '/', component: HomeComponent, name: 'home' },
    { path: '/strategies', component: StrategiesComponent, name: 'strategies' },
    { path: '/strategy/:id', component: StrategyDetailComponent, name: 'strategyDetail' },
    { path: '/spots', component: AttractionsComponent, name: 'spots' },
    { path: '/spot/:id', component: AttractionDetailComponent, name: 'spotDetail' },
    { path: '/profile', component: ProfileComponent, name: 'profile' },
    { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
});

// 全局状态管理
const store = Vue.reactive({
    user: null,
    token: localStorage.getItem('token') || '',
    isLoggedIn: computed(() => !!store.token),
    userInfo: computed(() => store.user || {}),
    unreadCount: 0,
    notifications: []
});

// 应用主组件
const App = {
    setup() {
        const activeIndex = ref('/');
        const loginDialogVisible = ref(false);
        const registerDialogVisible = ref(false);
        const forgotPasswordDialogVisible = ref(false);
        const notificationDrawer = ref(false);
        const loginLoading = ref(false);
        const registerLoading = ref(false);
        const resetPasswordLoading = ref(false);
        const codeSending = ref(false);
        const resetCodeSending = ref(false);
        const codeButtonText = ref('获取验证码');
        const resetCodeButtonText = ref('获取验证码');
        
        // 登录表单
        const loginForm = reactive({
            account: '',
            password: '',
            rememberMe: false
        });
        
        // 注册表单
        const registerForm = reactive({
            username: '',
            account: '',
            verifyCode: '',
            password: '',
            confirmPassword: '',
            agreeTerms: false
        });
        
        // 忘记密码表单
        const forgotPasswordForm = reactive({
            account: '',
            verifyCode: '',
            newPassword: '',
            confirmPassword: ''
        });
        
        // 表单验证规则
        const loginRules = {
            account: [
                { required: true, message: '请输入手机号/邮箱', trigger: 'blur' }
            ],
            password: [
                { required: true, message: '请输入密码', trigger: 'blur' }
            ]
        };
        
        const registerRules = {
            username: [
                { required: true, message: '请输入用户名', trigger: 'blur' },
                { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
            ],
            account: [
                { required: true, message: '请输入手机号/邮箱', trigger: 'blur' },
                { validator: validateAccount, trigger: 'blur' }
            ],
            verifyCode: [
                { required: true, message: '请输入验证码', trigger: 'blur' },
                { len: 6, message: '验证码长度为6位', trigger: 'blur' }
            ],
            password: [
                { required: true, message: '请输入密码', trigger: 'blur' },
                { validator: validatePassword, trigger: 'blur' }
            ],
            confirmPassword: [
                { required: true, message: '请确认密码', trigger: 'blur' },
                { validator: validateConfirmPassword, trigger: 'blur' }
            ]
        };
        
        const forgotPasswordRules = {
            account: [
                { required: true, message: '请输入手机号/邮箱', trigger: 'blur' },
                { validator: validateAccount, trigger: 'blur' }
            ],
            verifyCode: [
                { required: true, message: '请输入验证码', trigger: 'blur' },
                { len: 6, message: '验证码长度为6位', trigger: 'blur' }
            ],
            newPassword: [
                { required: true, message: '请输入新密码', trigger: 'blur' },
                { validator: validatePassword, trigger: 'blur' }
            ],
            confirmPassword: [
                { required: true, message: '请确认新密码', trigger: 'blur' },
                { validator: validateConfirmPassword, trigger: 'blur' }
            ]
        };
        
        // 表单引用
        const loginFormRef = ref(null);
        const registerFormRef = ref(null);
        const forgotPasswordFormRef = ref(null);
        
        // 菜单选择处理
        const handleSelect = (index) => {
            activeIndex.value = index;
        };
        
        // 显示登录对话框
        const showLoginDialog = () => {
            loginDialogVisible.value = true;
            registerDialogVisible.value = false;
        };
        
        // 显示注册对话框
        const showRegisterDialog = () => {
            registerDialogVisible.value = true;
            loginDialogVisible.value = false;
        };
        
        // 显示忘记密码对话框
        const showForgotPasswordDialog = () => {
            forgotPasswordDialogVisible.value = true;
            loginDialogVisible.value = false;
        };
        
        // 显示通知抽屉
        const showNotifications = () => {
            notificationDrawer.value = true;
            // 标记通知为已读
            store.unreadCount = 0;
        };
        
        // 处理登录
        const handleLogin = async () => {
            if (!loginFormRef.value) return;
            
            try {
                await loginFormRef.value.validate();
                loginLoading.value = true;
                
                // 调用登录API
                const result = await API.user.login({
                    account: loginForm.account,
                    password: loginForm.password,
                    rememberMe: loginForm.rememberMe
                });
                
                if (result.code === 200) {
                    // 保存token和用户信息
                    store.token = result.data.token;
                    store.user = result.data;
                    
                    if (loginForm.rememberMe) {
                        localStorage.setItem('token', result.data.token);
                    } else {
                        sessionStorage.setItem('token', result.data.token);
                    }
                    
                    ElMessage.success('登录成功');
                    loginDialogVisible.value = false;
                    
                    // 重置表单
                    loginForm.account = '';
                    loginForm.password = '';
                    loginForm.rememberMe = false;
                } else {
                    ElMessage.error(result.message || '登录失败');
                }
            } catch (error) {
                console.error('登录错误:', error);
                ElMessage.error('登录失败，请重试');
            } finally {
                loginLoading.value = false;
            }
        };
        
        // 处理注册
        const handleRegister = async () => {
            if (!registerFormRef.value) return;
            
            try {
                await registerFormRef.value.validate();
                
                if (!registerForm.agreeTerms) {
                    ElMessage.warning('请阅读并同意用户服务协议与隐私政策');
                    return;
                }
                
                registerLoading.value = true;
                
                // 调用注册API
                const result = await API.user.register({
                    username: registerForm.username,
                    account: registerForm.account,
                    verifyCode: registerForm.verifyCode,
                    password: registerForm.password,
                    confirmPassword: registerForm.confirmPassword
                });
                
                if (result.code === 200) {
                    // 保存token和用户信息
                    store.token = result.data.token;
                    store.user = result.data;
                    
                    localStorage.setItem('token', result.data.token);
                    
                    ElMessage.success('注册成功');
                    registerDialogVisible.value = false;
                    
                    // 重置表单
                    registerForm.username = '';
                    registerForm.account = '';
                    registerForm.verifyCode = '';
                    registerForm.password = '';
                    registerForm.confirmPassword = '';
                    registerForm.agreeTerms = false;
                } else {
                    ElMessage.error(result.message || '注册失败');
                }
            } catch (error) {
                console.error('注册错误:', error);
                ElMessage.error('注册失败，请重试');
            } finally {
                registerLoading.value = false;
            }
        };
        
        // 发送验证码
        const sendVerifyCode = async () => {
            if (!registerForm.account) {
                ElMessage.warning('请输入手机号/邮箱');
                return;
            }
            
            if (!validateAccount(null, registerForm.account, () => {})) {
                return;
            }
            
            try {
                codeSending.value = true;
                
                // 调用发送验证码API
                const result = await API.user.sendCode({
                    type: 'register',
                    account: registerForm.account
                });
                
                if (result.code === 200) {
                    ElMessage.success('验证码已发送');
                    
                    // 开始倒计时
                    let countdown = 60;
                    codeButtonText.value = `${countdown}秒后重试`;
                    
                    const timer = setInterval(() => {
                        countdown--;
                        codeButtonText.value = `${countdown}秒后重试`;
                        
                        if (countdown <= 0) {
                            clearInterval(timer);
                            codeButtonText.value = '获取验证码';
                            codeSending.value = false;
                        }
                    }, 1000);
                } else {
                    ElMessage.error(result.message || '发送验证码失败');
                    codeSending.value = false;
                }
            } catch (error) {
                console.error('发送验证码错误:', error);
                ElMessage.error('发送验证码失败，请重试');
                codeSending.value = false;
            }
        };
        
        // 发送重置密码验证码
        const sendResetCode = async () => {
            if (!forgotPasswordForm.account) {
                ElMessage.warning('请输入手机号/邮箱');
                return;
            }
            
            if (!validateAccount(null, forgotPasswordForm.account, () => {})) {
                return;
            }
            
            try {
                resetCodeSending.value = true;
                
                // 调用发送验证码API
                const result = await API.user.sendCode({
                    type: 'reset',
                    account: forgotPasswordForm.account
                });
                
                if (result.code === 200) {
                    ElMessage.success('验证码已发送');
                    
                    // 开始倒计时
                    let countdown = 60;
                    resetCodeButtonText.value = `${countdown}秒后重试`;
                    
                    const timer = setInterval(() => {
                        countdown--;
                        resetCodeButtonText.value = `${countdown}秒后重试`;
                        
                        if (countdown <= 0) {
                            clearInterval(timer);
                            resetCodeButtonText.value = '获取验证码';
                            resetCodeSending.value = false;
                        }
                    }, 1000);
                } else {
                    ElMessage.error(result.message || '发送验证码失败');
                    resetCodeSending.value = false;
                }
            } catch (error) {
                console.error('发送验证码错误:', error);
                ElMessage.error('发送验证码失败，请重试');
                resetCodeSending.value = false;
            }
        };
        
        // 处理重置密码
        const handleResetPassword = async () => {
            if (!forgotPasswordFormRef.value) return;
            
            try {
                await forgotPasswordFormRef.value.validate();
                resetPasswordLoading.value = true;
                
                // 调用重置密码API
                const result = await API.user.resetPassword({
                    account: forgotPasswordForm.account,
                    verifyCode: forgotPasswordForm.verifyCode,
                    newPassword: forgotPasswordForm.newPassword,
                    confirmPassword: forgotPasswordForm.confirmPassword
                });
                
                if (result.code === 200) {
                    ElMessage.success('密码重置成功');
                    forgotPasswordDialogVisible.value = false;
                    
                    // 重置表单
                    forgotPasswordForm.account = '';
                    forgotPasswordForm.verifyCode = '';
                    forgotPasswordForm.newPassword = '';
                    forgotPasswordForm.confirmPassword = '';
                    
                    // 显示登录对话框
                    showLoginDialog();
                } else {
                    ElMessage.error(result.message || '密码重置失败');
                }
            } catch (error) {
                console.error('重置密码错误:', error);
                ElMessage.error('密码重置失败，请重试');
            } finally {
                resetPasswordLoading.value = false;
            }
        };
        
        // 处理用户下拉菜单命令
        const handleUserCommand = (command) => {
            switch (command) {
                case 'profile':
                    router.push('/profile');
                    break;
                case 'myStrategies':
                    router.push('/my-strategies');
                    break;
                case 'mySpots':
                    router.push('/my-spots');
                    break;
                case 'myCollections':
                    router.push('/my-collections');
                    break;
                case 'settings':
                    // 可以扩展设置页面
                    ElMessage.info('设置功能开发中');
                    break;
                case 'logout':
                    handleLogout();
                    break;
            }
        };
        
        // 处理退出登录
        const handleLogout = () => {
            ElMessageBox.confirm('确定要退出登录吗？', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                // 清除token和用户信息
                store.token = '';
                store.user = null;
                localStorage.removeItem('token');
                sessionStorage.removeItem('token');
                
                ElMessage.success('已退出登录');
                
                // 如果在需要登录的页面，跳转到首页
                if (router.currentRoute.value.path !== '/') {
                    router.push('/');
                }
            }).catch(() => {
                // 用户取消
            });
        };
        
        // 验证账号格式
        function validateAccount(rule, value, callback) {
            const isPhone = /^1[3-9]\d{9}$/.test(value);
            const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
            
            if (!isPhone && !isEmail) {
                callback(new Error('请输入正确的手机号或邮箱格式'));
            } else {
                callback();
            }
        }
        
        // 验证密码格式
        function validatePassword(rule, value, callback) {
            const hasLetter = /[a-zA-Z]/.test(value);
            const hasNumber = /[0-9]/.test(value);
            
            if (!hasLetter || !hasNumber) {
                callback(new Error('密码需包含至少1位字母与1位数字'));
            } else if (value.length < 6 || value.length > 16) {
                callback(new Error('密码长度为6-16位'));
            } else {
                callback();
            }
        }
        
        // 验证确认密码
        function validateConfirmPassword(rule, value, callback) {
            if (value !== registerForm.password && value !== forgotPasswordForm.newPassword) {
                callback(new Error('两次输入的密码不一致'));
            } else {
                callback();
            }
        }
        
        // 初始化应用
        onMounted(() => {
            // 如果有token，获取用户信息
            if (store.token) {
                API.user.getInfo().then(result => {
                    if (result.code === 200) {
                        store.user = result.data;
                    } else {
                        // token无效，清除
                        store.token = '';
                        store.user = null;
                        localStorage.removeItem('token');
                        sessionStorage.removeItem('token');
                    }
                }).catch(() => {
                    // 请求失败，清除token
                    store.token = '';
                    store.user = null;
                    localStorage.removeItem('token');
                    sessionStorage.removeItem('token');
                });
            }
            
            // 监听路由变化，更新活动菜单
            router.afterEach((to) => {
                activeIndex.value = to.path;
            });
        });
        
        return {
            // 状态
            activeIndex,
            loginDialogVisible,
            registerDialogVisible,
            forgotPasswordDialogVisible,
            notificationDrawer,
            loginLoading,
            registerLoading,
            resetPasswordLoading,
            codeSending,
            resetCodeSending,
            codeButtonText,
            resetCodeButtonText,
            
            // 表单数据
            loginForm,
            registerForm,
            forgotPasswordForm,
            
            // 验证规则
            loginRules,
            registerRules,
            forgotPasswordRules,
            
            // 表单引用
            loginFormRef,
            registerFormRef,
            forgotPasswordFormRef,
            
            // 计算属性
            isLoggedIn: store.isLoggedIn,
            userInfo: store.userInfo,
            unreadCount: computed(() => store.unreadCount),
            notifications: computed(() => store.notifications),
            
            // 方法
            handleSelect,
            showLoginDialog,
            showRegisterDialog,
            showForgotPasswordDialog,
            showNotifications,
            handleLogin,
            handleRegister,
            sendVerifyCode,
            sendResetCode,
            handleResetPassword,
            handleUserCommand,
            handleLogout
        };
    },
    template: `
        <div>
            <router-view></router-view>
        </div>
    `
};

// 创建应用实例
const app = createApp(App);

// 使用插件
app.use(ElementPlus);
app.use(router);

// 全局属性
app.config.globalProperties.$store = store;

// 挂载应用
app.mount('#app');