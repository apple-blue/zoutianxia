// 模拟数据
const MockData = {
    // 用户数据
    users: [
        {
            userId: 1,
            username: '旅行达人',
            phone: '13800138000',
            email: 'travel@example.com',
            password: 'md5_123456',
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
            intro: '热爱旅行，喜欢分享旅行经验和攻略',
            role: 0,
            createTime: '2023-01-01T00:00:00.000Z',
            updateTime: '2023-01-01T00:00:00.000Z'
        },
        {
            userId: 2,
            username: '背包客小李',
            phone: '13800138001',
            email: 'backpacker@example.com',
            password: 'md5_123456',
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
            intro: '背包旅行十年，足迹遍布国内外',
            role: 0,
            createTime: '2023-01-02T00:00:00.000Z',
            updateTime: '2023-01-02T00:00:00.000Z'
        },
        {
            userId: 3,
            username: '摄影爱好者',
            phone: '13800138002',
            email: 'photographer@example.com',
            password: 'md5_123456',
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
            intro: '用镜头记录旅途中的美好瞬间',
            role: 0,
            createTime: '2023-01-03T00:00:00.000Z',
            updateTime: '2023-01-03T00:00:00.000Z'
        }
    ],
    
    // 攻略数据
    strategies: [
        {
            strategyId: 1,
            userId: 1,
            title: '西藏7日深度游攻略',
            content: '第一天：抵达拉萨，适应高原环境\n第二天：布达拉宫、大昭寺\n第三天：纳木错一日游\n第四天：羊卓雍措、卡若拉冰川\n第五天：日喀则、扎什伦布寺\n第六天：珠峰大本营\n第七天：返回拉萨，结束行程\n\n注意事项：\n1. 提前服用红景天等抗高原反应药物\n2. 注意防晒，高原紫外线强烈\n3. 尊重当地宗教文化习俗\n4. 准备好保暖衣物，昼夜温差大\n5. 不要剧烈运动，避免高原反应',
            destination: '西藏',
            tags: '高原,文化,自然风光,摄影',
            status: 1,
            viewCount: 1256,
            createTime: '2023-02-01T00:00:00.000Z',
            updateTime: '2023-02-01T00:00:00.000Z'
        },
        {
            strategyId: 2,
            userId: 2,
            title: '云南大理-丽江-香格里拉8日游',
            content: '第一天：抵达大理，古城漫步\n第二天：洱海环湖骑行\n第三天：大理-丽江，丽江古城\n第四天：玉龙雪山一日游\n第五天：束河古镇、白沙古镇\n第六天：丽江-香格里拉，独克宗古城\n第七天：普达措国家公园\n第八天：松赞林寺，返回丽江\n\n美食推荐：\n1. 大理烤乳扇\n2. 丽江腊排骨火锅\n3. 香格里拉牦牛肉火锅\n4. 酥油茶、糌粑\n\n住宿建议：\n1. 大理古城内客栈，体验白族民居\n2. 丽江古城内客栈，感受纳西文化\n3. 香格里拉酒店，注意保暖',
            destination: '云南',
            tags: '古城,自然风光,民族文化,美食',
            status: 1,
            viewCount: 987,
            createTime: '2023-02-05T00:00:00.000Z',
            updateTime: '2023-02-05T00:00:00.000Z'
        },
        {
            strategyId: 3,
            userId: 3,
            title: '日本关西地区赏樱5日游',
            content: '第一天：抵达大阪，道顿堀美食街\n第二天：大阪城、心斋桥\n第三天：大阪-京都，清水寺、二年坂三年坂\n第四天：京都-奈良，奈良公园、东大寺\n第五天：京都-大阪，返程\n\n赏樱最佳地点：\n1. 大阪城公园\n2. 京都哲学之道\n3. 奈良公园\n4. 圆山公园\n\n交通建议：\n1. 购买关西周游券，无限次乘坐JR和私铁\n2. 提前下载换乘案内APP\n3. 保留车票，出站时需要查验\n\n注意事项：\n1. 赏樱季节人多，提前预订酒店\n2. 日本垃圾分类严格，注意遵守\n3. 大部分地方禁烟，注意标识',
            destination: '日本',
            tags: '赏樱,文化,美食,摄影',
            status: 1,
            viewCount: 756,
            createTime: '2023-02-10T00:00:00.000Z',
            updateTime: '2023-02-10T00:00:00.000Z'
        },
        {
            strategyId: 4,
            userId: 1,
            title: '新疆北疆环线10日自驾游',
            content: '第一天：乌鲁木齐-天山天池\n第二天：天山天池-可可托海\n第三天：可可托海-布尔津\n第四天：布尔津-喀纳斯\n第五天：喀纳斯一日游\n第六天：喀纳斯-禾木\n第七天：禾木-克拉玛依\n第八天：克拉玛依-赛里木湖\n第九天：赛里木湖-那拉提\n第十天：那拉提-乌鲁木齐\n\n自驾注意事项：\n1. 提前检查车况，准备备胎\n2. 加油站间隔较远，及时加油\n3. 部分路段信号不好，下载离线地图\n4. 准备足够的水和食物\n5. 尊重当地少数民族文化\n\n最佳旅游时间：\n6-9月，天气适宜，风景优美\n\n必备物品：\n1. 防晒霜、太阳镜、帽子\n2. 保暖衣物，昼夜温差大\n3. 常用药品\n4. 充电宝',
            destination: '新疆',
            tags: '自驾,自然风光,民族文化,摄影',
            status: 1,
            viewCount: 634,
            createTime: '2023-02-15T00:00:00.000Z',
            updateTime: '2023-02-15T00:00:00.000Z'
        },
        {
            strategyId: 5,
            userId: 2,
            title: '成都-九寨沟-黄龙4日游',
            content: '第一天：抵达成都，宽窄巷子、锦里\n第二天：成都-九寨沟\n第三天：九寨沟一日游\n第四天：九寨沟-黄龙-成都\n\n九寨沟最佳游览路线：\n上午：树正沟-日则沟\n下午：则查洼沟\n\n黄龙注意事项：\n1. 海拔较高，注意高原反应\n2. 步行距离较长，穿舒适鞋子\n3. 缆车运营时间：8:00-17:00\n\n美食推荐：\n1. 成都火锅、串串香\n2. 九寨沟牦牛肉\n3. 黄龙酥油茶\n\n住宿建议：\n1. 成都市区酒店，交通便利\n2. 九寨沟沟口酒店，方便第二天入园',
            destination: '四川',
            tags: '自然风光,民族文化,美食',
            status: 1,
            viewCount: 523,
            createTime: '2023-02-20T00:00:00.000Z',
            updateTime: '2023-02-20T00:00:00.000Z'
        }
    ],
    
    // 攻略图片数据
    strategyImages: [
        {
            imageId: 1,
            strategyId: 1,
            imageUrl: 'https://picsum.photos/seed/tibet1/800/600.jpg',
            sort: 0,
            createTime: '2023-02-01T00:00:00.000Z'
        },
        {
            imageId: 2,
            strategyId: 1,
            imageUrl: 'https://picsum.photos/seed/tibet2/800/600.jpg',
            sort: 1,
            createTime: '2023-02-01T00:00:00.000Z'
        },
        {
            imageId: 3,
            strategyId: 1,
            imageUrl: 'https://picsum.photos/seed/tibet3/800/600.jpg',
            sort: 2,
            createTime: '2023-02-01T00:00:00.000Z'
        },
        {
            imageId: 4,
            strategyId: 2,
            imageUrl: 'https://picsum.photos/seed/yunnan1/800/600.jpg',
            sort: 0,
            createTime: '2023-02-05T00:00:00.000Z'
        },
        {
            imageId: 5,
            strategyId: 2,
            imageUrl: 'https://picsum.photos/seed/yunnan2/800/600.jpg',
            sort: 1,
            createTime: '2023-02-05T00:00:00.000Z'
        },
        {
            imageId: 6,
            strategyId: 3,
            imageUrl: 'https://picsum.photos/seed/japan1/800/600.jpg',
            sort: 0,
            createTime: '2023-02-10T00:00:00.000Z'
        },
        {
            imageId: 7,
            strategyId: 3,
            imageUrl: 'https://picsum.photos/seed/japan2/800/600.jpg',
            sort: 1,
            createTime: '2023-02-10T00:00:00.000Z'
        },
        {
            imageId: 8,
            strategyId: 4,
            imageUrl: 'https://picsum.photos/seed/xinjiang1/800/600.jpg',
            sort: 0,
            createTime: '2023-02-15T00:00:00.000Z'
        },
        {
            imageId: 9,
            strategyId: 4,
            imageUrl: 'https://picsum.photos/seed/xinjiang2/800/600.jpg',
            sort: 1,
            createTime: '2023-02-15T00:00:00.000Z'
        },
        {
            imageId: 10,
            strategyId: 5,
            imageUrl: 'https://picsum.photos/seed/sichuan1/800/600.jpg',
            sort: 0,
            createTime: '2023-02-20T00:00:00.000Z'
        }
    ],
    
    // 攻略评论数据
    strategyComments: [
        {
            commentId: 1,
            strategyId: 1,
            userId: 2,
            content: '攻略写得很详细，准备按照这个路线去西藏旅游，谢谢分享！',
            replyTo: null,
            createTime: '2023-02-02T00:00:00.000Z',
            updateTime: '2023-02-02T00:00:00.000Z'
        },
        {
            commentId: 2,
            strategyId: 1,
            userId: 3,
            content: '请问去西藏需要提前多久准备？有什么特别需要注意的吗？',
            replyTo: null,
            createTime: '2023-02-03T00:00:00.000Z',
            updateTime: '2023-02-03T00:00:00.000Z'
        },
        {
            commentId: 3,
            strategyId: 1,
            userId: 1,
            content: '@摄影爱好者 建议提前一个月开始准备，主要是锻炼身体和服用抗高原反应药物。另外，7-8月是雨季，注意带雨具。',
            replyTo: 2,
            createTime: '2023-02-04T00:00:00.000Z',
            updateTime: '2023-02-04T00:00:00.000Z'
        },
        {
            commentId: 4,
            strategyId: 2,
            userId: 3,
            content: '云南真的太美了！去年去了大理和丽江，今年准备去香格里拉，这个攻略很有帮助！',
            replyTo: null,
            createTime: '2023-02-06T00:00:00.000Z',
            updateTime: '2023-02-06T00:00:00.000Z'
        },
        {
            commentId: 5,
            strategyId: 3,
            userId: 1,
            content: '日本的樱花季真的太美了，可惜人太多了，建议提前半年预订酒店。',
            replyTo: null,
            createTime: '2023-02-11T00:00:00.000Z',
            updateTime: '2023-02-11T00:00:00.000Z'
        }
    ],
    
    // 景点数据
    scenicSpots: [
        {
            spotId: 1,
            userId: 1,
            spotName: '布达拉宫',
            city: '拉萨',
            address: '拉萨市城关区北京中路35号',
            intro: '布达拉宫位于中国西藏自治区首府拉萨市区西北的玛布日山上，是一座宫堡式建筑群，最初是吐蕃王朝赞普松赞干布为迎娶尺尊公主和文成公主而兴建。于17世纪重建后，成为历代达赖喇嘛的冬宫居所，为西藏政教合一的统治中心。',
            openTime: '09:30-17:00（16:00停止入内）',
            ticketPrice: '200元',
            status: 1,
            createTime: '2023-01-10T00:00:00.000Z',
            updateTime: '2023-01-10T00:00:00.000Z'
        },
        {
            spotId: 2,
            userId: 2,
            spotName: '洱海',
            city: '大理',
            address: '云南省大理白族自治州大理市',
            intro: '洱海，古代文献中曾称为叶榆泽、昆弥川、西洱河等，位于云南省大理白族自治州大理市的西北，为云南省第二大淡水湖，中国第七大淡水湖。',
            openTime: '全天开放',
            ticketPrice: '免费',
            status: 1,
            createTime: '2023-01-15T00:00:00.000Z',
            updateTime: '2023-01-15T00:00:00.000Z'
        },
        {
            spotId: 3,
            userId: 3,
            spotName: '清水寺',
            city: '京都',
            address: '日本京都府京都市东山区清水1丁目294',
            intro: '清水寺位于京都东部音羽山的山腰，始建于778年，是京都最古老的寺院，曾数次被烧毁并重建，后于1994年被列入世界文化遗产名录。',
            openTime: '06:00-18:00（根据季节调整）',
            ticketPrice: '400日元',
            status: 1,
            createTime: '2023-01-20T00:00:00.000Z',
            updateTime: '2023-01-20T00:00:00.000Z'
        },
        {
            spotId: 4,
            userId: 1,
            spotName: '喀纳斯湖',
            city: '阿勒泰',
            address: '新疆维吾尔自治区阿勒泰地区布尔津县',
            intro: '喀纳斯湖位于新疆维吾尔自治区阿勒泰地区布尔津县北部，是一个坐落在阿尔泰深山密林中的高山湖泊、内陆淡水湖。',
            openTime: '08:30-19:30（根据季节调整）',
            ticketPrice: '185元（含区间车）',
            status: 1,
            createTime: '2023-01-25T00:00:00.000Z',
            updateTime: '2023-01-25T00:00:00.000Z'
        },
        {
            spotId: 5,
            userId: 2,
            spotName: '九寨沟',
            city: '阿坝',
            address: '四川省阿坝藏族羌族自治州九寨沟县',
            intro: '九寨沟位于四川省阿坝藏族羌族自治州九寨沟县境内，是国家AAAAA级旅游景区，世界自然遗产，世界生物圈保护区。',
            openTime: '07:00-18:00（根据季节调整）',
            ticketPrice: '169元（旺季）, 80元（淡季）',
            status: 1,
            createTime: '2023-01-30T00:00:00.000Z',
            updateTime: '2023-01-30T00:00:00.000Z'
        }
    ],
    
    // 景点图片数据
    spotImages: [
        {
            imageId: 1,
            spotId: 1,
            imageUrl: 'https://picsum.photos/seed/potala1/800/600.jpg',
            sort: 0,
            createTime: '2023-01-10T00:00:00.000Z'
        },
        {
            imageId: 2,
            spotId: 1,
            imageUrl: 'https://picsum.photos/seed/potala2/800/600.jpg',
            sort: 1,
            createTime: '2023-01-10T00:00:00.000Z'
        },
        {
            imageId: 3,
            spotId: 2,
            imageUrl: 'https://picsum.photos/seed/erhai1/800/600.jpg',
            sort: 0,
            createTime: '2023-01-15T00:00:00.000Z'
        },
        {
            imageId: 4,
            spotId: 2,
            imageUrl: 'https://picsum.photos/seed/erhai2/800/600.jpg',
            sort: 1,
            createTime: '2023-01-15T00:00:00.000Z'
        },
        {
            imageId: 5,
            spotId: 3,
            imageUrl: 'https://picsum.photos/seed/kiyomizu1/800/600.jpg',
            sort: 0,
            createTime: '2023-01-20T00:00:00.000Z'
        },
        {
            imageId: 6,
            spotId: 3,
            imageUrl: 'https://picsum.photos/seed/kiyomizu2/800/600.jpg',
            sort: 1,
            createTime: '2023-01-20T00:00:00.000Z'
        },
        {
            imageId: 7,
            spotId: 4,
            imageUrl: 'https://picsum.photos/seed/kanas1/800/600.jpg',
            sort: 0,
            createTime: '2023-01-25T00:00:00.000Z'
        },
        {
            imageId: 8,
            spotId: 4,
            imageUrl: 'https://picsum.photos/seed/kanas2/800/600.jpg',
            sort: 1,
            createTime: '2023-01-25T00:00:00.000Z'
        },
        {
            imageId: 9,
            spotId: 5,
            imageUrl: 'https://picsum.photos/seed/jiuzhai1/800/600.jpg',
            sort: 0,
            createTime: '2023-01-30T00:00:00.000Z'
        },
        {
            imageId: 10,
            spotId: 5,
            imageUrl: 'https://picsum.photos/seed/jiuzhai2/800/600.jpg',
            sort: 1,
            createTime: '2023-01-30T00:00:00.000Z'
        }
    ],
    
    // 景点评论数据
    spotComments: [
        {
            commentId: 1,
            spotId: 1,
            userId: 2,
            score: 5,
            content: '布达拉宫真的太壮观了！建议提前预约门票，现场排队人很多。内部禁止拍照，但真的值得一看！',
            createTime: '2023-01-11T00:00:00.000Z',
            updateTime: '2023-01-11T00:00:00.000Z'
        },
        {
            commentId: 2,
            spotId: 1,
            userId: 3,
            score: 4,
            content: '很震撼的建筑，但爬楼梯有点累，高原反应要注意。建议慢慢走，不要着急。',
            createTime: '2023-01-12T00:00:00.000Z',
            updateTime: '2023-01-12T00:00:00.000Z'
        },
        {
            commentId: 3,
            spotId: 2,
            userId: 3,
            score: 5,
            content: '洱海太美了！建议租电动车环湖，走走停停很惬意。双廊古镇的风景特别棒！',
            createTime: '2023-01-16T00:00:00.000Z',
            updateTime: '2023-01-16T00:00:00.000Z'
        },
        {
            commentId: 4,
            spotId: 3,
            userId: 1,
            score: 5,
            content: '樱花季的清水寺真的太美了！建议早上去，人少一些。音羽瀑布的水很甜，可以尝一尝。',
            createTime: '2023-01-21T00:00:00.000Z',
            updateTime: '2023-01-21T00:00:00.000Z'
        },
        {
            commentId: 5,
            spotId: 4,
            userId: 2,
            score: 5,
            content: '喀纳斯的秋天太美了！湖水呈现出不同的颜色，建议住一晚，早晚的景色特别美。',
            createTime: '2023-01-26T00:00:00.000Z',
            updateTime: '2023-01-26T00:00:00.000Z'
        },
        {
            commentId: 6,
            spotId: 5,
            userId: 1,
            score: 5,
            content: '九寨沟的水真的太美了！五花海、珍珠滩瀑布都值得一看。建议早点去，避开人流高峰。',
            createTime: '2023-01-31T00:00:00.000Z',
            updateTime: '2023-01-31T00:00:00.000Z'
        }
    ],
    
    // 点赞数据
    praises: [
        {
            praiseId: 1,
            userId: 2,
            targetType: 1, // 1-攻略，2-景点
            targetId: 1,
            createTime: '2023-02-02T00:00:00.000Z'
        },
        {
            praiseId: 2,
            userId: 3,
            targetType: 1,
            targetId: 1,
            createTime: '2023-02-03T00:00:00.000Z'
        },
        {
            praiseId: 3,
            userId: 3,
            targetType: 1,
            targetId: 2,
            createTime: '2023-02-06T00:00:00.000Z'
        },
        {
            praiseId: 4,
            userId: 1,
            targetType: 1,
            targetId: 3,
            createTime: '2023-02-11T00:00:00.000Z'
        },
        {
            praiseId: 5,
            userId: 2,
            targetType: 2,
            targetId: 1,
            createTime: '2023-01-11T00:00:00.000Z'
        },
        {
            praiseId: 6,
            userId: 3,
            targetType: 2,
            targetId: 2,
            createTime: '2023-01-16T00:00:00.000Z'
        },
        {
            praiseId: 7,
            userId: 1,
            targetType: 2,
            targetId: 3,
            createTime: '2023-01-21T00:00:00.000Z'
        },
        {
            praiseId: 8,
            userId: 2,
            targetType: 2,
            targetId: 4,
            createTime: '2023-01-26T00:00:00.000Z'
        }
    ],
    
    // 收藏数据
    collects: [
        {
            collectId: 1,
            userId: 2,
            targetType: 1, // 1-攻略，2-景点
            targetId: 1,
            createTime: '2023-02-02T00:00:00.000Z'
        },
        {
            collectId: 2,
            userId: 3,
            targetType: 1,
            targetId: 1,
            createTime: '2023-02-03T00:00:00.000Z'
        },
        {
            collectId: 3,
            userId: 3,
            targetType: 1,
            targetId: 2,
            createTime: '2023-02-06T00:00:00.000Z'
        },
        {
            collectId: 4,
            userId: 1,
            targetType: 2,
            targetId: 1,
            createTime: '2023-01-11T00:00:00.000Z'
        },
        {
            collectId: 5,
            userId: 2,
            targetType: 2,
            targetId: 2,
            createTime: '2023-01-16T00:00:00.000Z'
        },
        {
            collectId: 6,
            userId: 3,
            targetType: 2,
            targetId: 3,
            createTime: '2023-01-21T00:00:00.000Z'
        }
    ]
};