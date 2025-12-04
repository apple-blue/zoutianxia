// 首页组件
const HomeComponent = {
    template: `
        <div class="home-container">
            <!-- 轮播图 -->
            <el-carousel height="400px" :interval="5000" arrow="always">
                <el-carousel-item v-for="(banner, index) in banners" :key="index">
                    <div class="banner-item" :style="{backgroundImage: 'url(' + banner.image + ')'}">
                        <div class="banner-content">
                            <h2>{{ banner.title }}</h2>
                            <p>{{ banner.subtitle }}</p>
                            <el-button type="primary" @click="navigateToBanner(banner)">查看详情</el-button>
                        </div>
                    </div>
                </el-carousel-item>
            </el-carousel>
            
            <!-- 热门攻略 -->
            <div class="section">
                <div class="section-header">
                    <h2>热门攻略</h2>
                    <el-button type="text" @click="navigateTo('/strategies')">查看更多</el-button>
                </div>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="strategy in hotStrategies" :key="strategy.strategyId">
                        <el-card class="strategy-card" @click.native="navigateToStrategy(strategy.strategyId)">
                            <img :src="strategy.coverImage" class="card-image">
                            <div class="card-content">
                                <h3 class="card-title">{{ strategy.title }}</h3>
                                <div class="card-meta">
                                    <span class="destination">{{ strategy.destination }}</span>
                                    <span class="view-count"><i class="el-icon-view"></i> {{ strategy.viewCount }}</span>
                                </div>
                                <div class="card-footer">
                                    <div class="author-info">
                                        <img :src="strategy.author.avatar" class="author-avatar">
                                        <span class="author-name">{{ strategy.author.username }}</span>
                                    </div>
                                    <div class="interaction-info">
                                        <span><i class="el-icon-thumb"></i> {{ strategy.praiseCount }}</span>
                                        <span><i class="el-icon-star-off"></i> {{ strategy.collectCount }}</span>
                                    </div>
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
            
            <!-- 精选景点 -->
            <div class="section">
                <div class="section-header">
                    <h2>精选景点</h2>
                    <el-button type="text" @click="navigateTo('/spots')">查看更多</el-button>
                </div>
                <el-row :gutter="20">
                    <el-col :span="6" v-for="spot in featuredSpots" :key="spot.spotId">
                        <el-card class="spot-card" @click.native="navigateToSpot(spot.spotId)">
                            <img :src="spot.coverImage" class="card-image">
                            <div class="card-content">
                                <h3 class="card-title">{{ spot.spotName }}</h3>
                                <div class="card-meta">
                                    <span class="location"><i class="el-icon-location"></i> {{ spot.city }}</span>
                                    <span class="price" v-if="spot.ticketPrice !== '免费'">{{ spot.ticketPrice }}</span>
                                    <span class="price free" v-else>免费</span>
                                </div>
                                <div class="card-footer">
                                    <div class="rating">
                                        <el-rate v-model="spot.averageScore" disabled text-color="#ff9900"></el-rate>
                                        <span class="score-text">{{ spot.averageScore }}</span>
                                    </div>
                                    <div class="comment-count">
                                        <span><i class="el-icon-chat-dot-square"></i> {{ spot.commentCount }}</span>
                                    </div>
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
            
            <!-- 旅游资讯 -->
            <div class="section">
                <div class="section-header">
                    <h2>旅游资讯</h2>
                </div>
                <el-row :gutter="20">
                    <el-col :span="12">
                        <el-card class="news-card" v-for="news in leftNews" :key="news.id">
                            <div class="news-content">
                                <h3 class="news-title">{{ news.title }}</h3>
                                <p class="news-summary">{{ news.summary }}</p>
                                <div class="news-meta">
                                    <span class="news-date">{{ news.date }}</span>
                                    <span class="news-category">{{ news.category }}</span>
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                    <el-col :span="12">
                        <el-card class="news-card" v-for="news in rightNews" :key="news.id">
                            <div class="news-content">
                                <h3 class="news-title">{{ news.title }}</h3>
                                <p class="news-summary">{{ news.summary }}</p>
                                <div class="news-meta">
                                    <span class="news-date">{{ news.date }}</span>
                                    <span class="news-category">{{ news.category }}</span>
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
        </div>
    `,
    
    data() {
        return {
            banners: [
                {
                    title: '探索世界之美',
                    subtitle: '发现精彩旅程，分享独特体验',
                    image: 'https://picsum.photos/seed/banner1/1200/400.jpg',
                    type: 'strategy'
                },
                {
                    title: '发现隐藏的宝藏',
                    subtitle: '探索未知景点，记录美好瞬间',
                    image: 'https://picsum.photos/seed/banner2/1200/400.jpg',
                    type: 'spot'
                },
                {
                    title: '与旅友分享快乐',
                    subtitle: '交流旅行心得，结识志同道合的朋友',
                    image: 'https://picsum.photos/seed/banner3/1200/400.jpg',
                    type: 'community'
                }
            ],
            hotStrategies: [],
            featuredSpots: [],
            news: [
                {
                    id: 1,
                    title: '2023年最佳旅游目的地推荐',
                    summary: '根据全球旅游数据，我们为您推荐2023年最值得去的旅游目的地，包括国内外的热门景点和隐藏的宝藏地点。',
                    date: '2023-03-01',
                    category: '目的地推荐'
                },
                {
                    id: 2,
                    title: '春季赏花指南：全国最佳赏花地点',
                    summary: '春天是赏花的最佳季节，我们为您整理了全国各地的赏花胜地，让您不错过任何一场花的盛宴。',
                    date: '2023-03-05',
                    category: '季节推荐'
                },
                {
                    id: 3,
                    title: '旅游摄影技巧：如何拍出大片感',
                    summary: '专业摄影师分享旅游摄影技巧，教您如何用手机或相机拍出令人惊艳的旅行照片。',
                    date: '2023-03-10',
                    category: '摄影技巧'
                },
                {
                    id: 4,
                    title: '省钱攻略：如何用最少的钱玩得最好',
                    summary: '旅行不一定要花很多钱，我们为您分享各种省钱技巧，让您用最少的预算获得最好的旅行体验。',
                    date: '2023-03-15',
                    category: '省钱攻略'
                }
            ]
        };
    },
    
    created() {
        this.loadHotStrategies();
        this.loadFeaturedSpots();
    },
    
    methods: {
        // 加载热门攻略
        async loadHotStrategies() {
            try {
                const res = await API.strategy.search({
                    sortType: 'hot',
                    pageNum: 1,
                    pageSize: 4
                });
                
                if (res.code === 200) {
                    this.hotStrategies = res.data.list;
                }
            } catch (error) {
                console.error('加载热门攻略失败:', error);
            }
        },
        
        // 加载精选景点
        async loadFeaturedSpots() {
            try {
                const res = await API.spot.search({
                    sortType: 'rating',
                    pageNum: 1,
                    pageSize: 4
                });
                
                if (res.code === 200) {
                    this.featuredSpots = res.data.list;
                }
            } catch (error) {
                console.error('加载精选景点失败:', error);
            }
        },
        
        // 导航到轮播图对应页面
        navigateToBanner(banner) {
            if (banner.type === 'strategy') {
                this.navigateTo('/strategies');
            } else if (banner.type === 'spot') {
                this.navigateTo('/spots');
            } else if (banner.type === 'community') {
                this.$message.info('社区功能即将上线，敬请期待！');
            }
        },
        
        // 导航到攻略详情
        navigateToStrategy(strategyId) {
            this.navigateTo(`/strategy/${strategyId}`);
        },
        
        // 导航到景点详情
        navigateToSpot(spotId) {
            this.navigateTo(`/spot/${spotId}`);
        },
        
        // 页面导航
        navigateTo(path) {
            app.currentPath = path;
        }
    },
    
    computed: {
        // 左侧新闻
        leftNews() {
            return this.news.filter((_, index) => index % 2 === 0);
        },
        
        // 右侧新闻
        rightNews() {
            return this.news.filter((_, index) => index % 2 === 1);
        }
    }
};