// API接口封装
const API = {
    // 用户相关接口
    user: {
        // 用户注册
        register: (data) => {
            return new Promise((resolve) => {
                // 模拟API延迟
                setTimeout(() => {
                    // 检查账号是否已存在
                    const existingUser = MockData.users.find(user => 
                        user.phone === data.account || user.email === data.account
                    );
                    
                    if (existingUser) {
                        resolve({
                            code: 400,
                            message: '该手机号/邮箱已注册，可直接登录或找回密码'
                        });
                        return;
                    }
                    
                    // 检查验证码是否正确（模拟）
                    if (data.verifyCode !== '123456') {
                        resolve({
                            code: 400,
                            message: '验证码错误，请重新输入'
                        });
                        return;
                    }
                    
                    // 创建新用户
                    const newUser = {
                        userId: MockData.users.length + 1,
                        username: data.username,
                        phone: /^1[3-9]\d{9}$/.test(data.account) ? data.account : '',
                        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.account) ? data.account : '',
                        password: md5(data.password), // 实际应用中应该使用更安全的加密方式
                        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
                        intro: '',
                        role: 0,
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    };
                    
                    MockData.users.push(newUser);
                    
                    // 生成token
                    const token = 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2);
                    
                    resolve({
                        code: 200,
                        message: '注册成功',
                        data: {
                            userId: newUser.userId,
                            username: newUser.username,
                            avatar: newUser.avatar,
                            token: token
                        }
                    });
                }, 800);
            });
        },
        
        // 用户登录
        login: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 查找用户
                    const user = MockData.users.find(user => 
                        (user.phone === data.account || user.email === data.account) && 
                        user.password === md5(data.password)
                    );
                    
                    if (!user) {
                        resolve({
                            code: 400,
                            message: '账号或密码错误'
                        });
                        return;
                    }
                    
                    // 生成token
                    const token = 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2);
                    
                    resolve({
                        code: 200,
                        message: '登录成功',
                        data: {
                            userId: user.userId,
                            username: user.username,
                            avatar: user.avatar,
                            intro: user.intro,
                            role: user.role,
                            token: token
                        }
                    });
                }, 800);
            });
        },
        
        // 发送验证码
        sendCode: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟发送验证码
                    console.log(`向 ${data.account} 发送验证码: 123456`);
                    
                    resolve({
                        code: 200,
                        message: '验证码已发送'
                    });
                }, 500);
            });
        },
        
        // 重置密码
        resetPassword: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 查找用户
                    const user = MockData.users.find(user => 
                        user.phone === data.account || user.email === data.account
                    );
                    
                    if (!user) {
                        resolve({
                            code: 400,
                            message: '用户不存在'
                        });
                        return;
                    }
                    
                    // 检查验证码是否正确（模拟）
                    if (data.verifyCode !== '123456') {
                        resolve({
                            code: 400,
                            message: '验证码错误，请重新输入'
                        });
                        return;
                    }
                    
                    // 更新密码
                    user.password = md5(data.newPassword);
                    user.updateTime = new Date().toISOString();
                    
                    resolve({
                        code: 200,
                        message: '密码重置成功'
                    });
                }, 800);
            });
        },
        
        // 获取用户信息
        getInfo: () => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    const user = MockData.users.find(user => user.userId === userId);
                    
                    if (!user) {
                        resolve({
                            code: 401,
                            message: '用户不存在或token无效'
                        });
                        return;
                    }
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            userId: user.userId,
                            username: user.username,
                            avatar: user.avatar,
                            intro: user.intro,
                            phone: user.phone,
                            email: user.email,
                            role: user.role
                        }
                    });
                }, 500);
            });
        },
        
        // 更新用户信息
        updateInfo: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    const user = MockData.users.find(user => user.userId === userId);
                    
                    if (!user) {
                        resolve({
                            code: 401,
                            message: '用户不存在或token无效'
                        });
                        return;
                    }
                    
                    // 更新用户信息
                    if (data.username) user.username = data.username;
                    if (data.avatar) user.avatar = data.avatar;
                    if (data.intro) user.intro = data.intro;
                    if (data.phone) user.phone = data.phone;
                    if (data.email) user.email = data.email;
                    
                    user.updateTime = new Date().toISOString();
                    
                    resolve({
                        code: 200,
                        message: '更新成功',
                        data: {
                            userId: user.userId,
                            username: user.username,
                            avatar: user.avatar,
                            intro: user.intro,
                            phone: user.phone,
                            email: user.email,
                            role: user.role
                        }
                    });
                }, 800);
            });
        }
    },
    
    // 攻略相关接口
    strategy: {
        // 发布攻略
        publish: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 创建新攻略
                    const newStrategy = {
                        strategyId: MockData.strategies.length + 1,
                        userId: userId,
                        title: data.title,
                        content: data.content,
                        destination: data.destination,
                        tags: data.tags,
                        status: data.status || 1, // 1-已发布
                        viewCount: 0,
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    };
                    
                    MockData.strategies.push(newStrategy);
                    
                    resolve({
                        code: 200,
                        message: '发布成功',
                        data: {
                            strategyId: newStrategy.strategyId
                        }
                    });
                }, 1000);
            });
        },
        
        // 上传攻略图片
        uploadImage: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟图片上传
                    const imageUrl = `https://picsum.photos/seed/${Date.now()}/800/600.jpg`;
                    
                    // 创建图片记录
                    const newImage = {
                        imageId: MockData.strategyImages.length + 1,
                        strategyId: data.strategyId,
                        imageUrl: imageUrl,
                        sort: data.sort || 0,
                        createTime: new Date().toISOString()
                    };
                    
                    MockData.strategyImages.push(newImage);
                    
                    resolve({
                        code: 200,
                        message: '上传成功',
                        data: {
                            imageUrl: imageUrl
                        }
                    });
                }, 800);
            });
        },
        
        // 获取攻略详情
        getById: (id) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 查找攻略
                    const strategy = MockData.strategies.find(s => s.strategyId === parseInt(id));
                    
                    if (!strategy) {
                        resolve({
                            code: 404,
                            message: '攻略不存在'
                        });
                        return;
                    }
                    
                    // 查找作者信息
                    const author = MockData.users.find(u => u.userId === strategy.userId);
                    
                    // 查找攻略图片
                    const images = MockData.strategyImages.filter(img => img.strategyId === strategy.strategyId);
                    
                    // 查找评论
                    const comments = MockData.strategyComments.filter(c => c.strategyId === strategy.strategyId);
                    
                    // 查找点赞数
                    const praiseCount = MockData.praises.filter(p => p.targetType === 1 && p.targetId === strategy.strategyId).length;
                    
                    // 查找收藏数
                    const collectCount = MockData.collects.filter(c => c.targetType === 1 && c.targetId === strategy.strategyId).length;
                    
                    // 增加浏览量
                    strategy.viewCount += 1;
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            ...strategy,
                            author: {
                                userId: author.userId,
                                username: author.username,
                                avatar: author.avatar
                            },
                            images: images,
                            comments: comments,
                            praiseCount: praiseCount,
                            collectCount: collectCount
                        }
                    });
                }, 500);
            });
        },
        
        // 检索攻略
        search: (params) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    let filteredStrategies = [...MockData.strategies];
                    
                    // 关键词过滤
                    if (params.keyword) {
                        const keyword = params.keyword.toLowerCase();
                        filteredStrategies = filteredStrategies.filter(s => 
                            s.title.toLowerCase().includes(keyword) || 
                            s.content.toLowerCase().includes(keyword) ||
                            s.tags.toLowerCase().includes(keyword)
                        );
                    }
                    
                    // 目的地过滤
                    if (params.destination) {
                        filteredStrategies = filteredStrategies.filter(s => 
                            s.destination.includes(params.destination)
                        );
                    }
                    
                    // 排序
                    if (params.sortType === 'hot') {
                        filteredStrategies.sort((a, b) => b.viewCount - a.viewCount);
                    } else {
                        filteredStrategies.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
                    }
                    
                    // 分页
                    const pageNum = params.pageNum || 1;
                    const pageSize = params.pageSize || 10;
                    const startIndex = (pageNum - 1) * pageSize;
                    const endIndex = startIndex + pageSize;
                    const paginatedStrategies = filteredStrategies.slice(startIndex, endIndex);
                    
                    // 添加作者信息
                    const strategiesWithAuthor = paginatedStrategies.map(strategy => {
                        const author = MockData.users.find(u => u.userId === strategy.userId);
                        const images = MockData.strategyImages.filter(img => img.strategyId === strategy.strategyId);
                        const praiseCount = MockData.praises.filter(p => p.targetType === 1 && p.targetId === strategy.strategyId).length;
                        const collectCount = MockData.collects.filter(c => c.targetType === 1 && c.targetId === strategy.strategyId).length;
                        
                        return {
                            ...strategy,
                            author: {
                                userId: author.userId,
                                username: author.username,
                                avatar: author.avatar
                            },
                            coverImage: images.length > 0 ? images[0].imageUrl : 'https://picsum.photos/seed/strategy/800/600.jpg',
                            praiseCount: praiseCount,
                            collectCount: collectCount
                        };
                    });
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            list: strategiesWithAuthor,
                            total: filteredStrategies.length,
                            pageNum: pageNum,
                            pageSize: pageSize
                        }
                    });
                }, 600);
            });
        },
        
        // 更新攻略
        update: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 查找攻略
                    const strategy = MockData.strategies.find(s => s.strategyId === data.strategyId);
                    
                    if (!strategy) {
                        resolve({
                            code: 404,
                            message: '攻略不存在'
                        });
                        return;
                    }
                    
                    // 检查权限
                    if (strategy.userId !== userId) {
                        resolve({
                            code: 403,
                            message: '无权限修改此攻略'
                        });
                        return;
                    }
                    
                    // 更新攻略
                    if (data.title) strategy.title = data.title;
                    if (data.content) strategy.content = data.content;
                    if (data.tags) strategy.tags = data.tags;
                    
                    strategy.updateTime = new Date().toISOString();
                    
                    resolve({
                        code: 200,
                        message: '更新成功'
                    });
                }, 800);
            });
        },
        
        // 删除攻略
        delete: (id) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 查找攻略
                    const strategyIndex = MockData.strategies.findIndex(s => s.strategyId === parseInt(id));
                    
                    if (strategyIndex === -1) {
                        resolve({
                            code: 404,
                            message: '攻略不存在'
                        });
                        return;
                    }
                    
                    // 检查权限
                    if (MockData.strategies[strategyIndex].userId !== userId) {
                        resolve({
                            code: 403,
                            message: '无权限删除此攻略'
                        });
                        return;
                    }
                    
                    // 删除攻略
                    MockData.strategies.splice(strategyIndex, 1);
                    
                    // 删除相关图片
                    MockData.strategyImages = MockData.strategyImages.filter(img => img.strategyId !== parseInt(id));
                    
                    // 删除相关评论
                    MockData.strategyComments = MockData.strategyComments.filter(c => c.strategyId !== parseInt(id));
                    
                    // 删除相关点赞
                    MockData.praises = MockData.praises.filter(p => !(p.targetType === 1 && p.targetId === parseInt(id)));
                    
                    // 删除相关收藏
                    MockData.collects = MockData.collects.filter(c => !(c.targetType === 1 && c.targetId === parseInt(id)));
                    
                    resolve({
                        code: 200,
                        message: '删除成功'
                    });
                }, 800);
            });
        }
    },
    
    // 景点相关接口
    spot: {
        // 发布景点
        publish: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 检查景点是否已存在
                    const existingSpot = MockData.scenicSpots.find(spot => spot.spotName === data.spotName);
                    
                    if (existingSpot) {
                        resolve({
                            code: 400,
                            message: '该景点已存在，可直接进入景点详情页评价'
                        });
                        return;
                    }
                    
                    // 创建新景点
                    const newSpot = {
                        spotId: MockData.scenicSpots.length + 1,
                        userId: userId,
                        spotName: data.spotName,
                        city: data.city,
                        address: data.address,
                        intro: data.intro,
                        openTime: data.openTime,
                        ticketPrice: data.ticketPrice,
                        status: 1, // 1-已发布
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    };
                    
                    MockData.scenicSpots.push(newSpot);
                    
                    resolve({
                        code: 200,
                        message: '发布成功',
                        data: {
                            spotId: newSpot.spotId
                        }
                    });
                }, 1000);
            });
        },
        
        // 上传景点图片
        uploadImage: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟图片上传
                    const imageUrl = `https://picsum.photos/seed/spot${Date.now()}/800/600.jpg`;
                    
                    // 创建图片记录
                    const newImage = {
                        imageId: MockData.spotImages.length + 1,
                        spotId: data.spotId,
                        imageUrl: imageUrl,
                        sort: data.sort || 0,
                        createTime: new Date().toISOString()
                    };
                    
                    MockData.spotImages.push(newImage);
                    
                    resolve({
                        code: 200,
                        message: '上传成功',
                        data: {
                            imageUrl: imageUrl
                        }
                    });
                }, 800);
            });
        },
        
        // 获取景点详情
        getById: (id) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 查找景点
                    const spot = MockData.scenicSpots.find(s => s.spotId === parseInt(id));
                    
                    if (!spot) {
                        resolve({
                            code: 404,
                            message: '景点不存在'
                        });
                        return;
                    }
                    
                    // 查找发布者信息
                    const publisher = MockData.users.find(u => u.userId === spot.userId);
                    
                    // 查找景点图片
                    const images = MockData.spotImages.filter(img => img.spotId === spot.spotId);
                    
                    // 查找评价
                    const comments = MockData.spotComments.filter(c => c.spotId === spot.spotId);
                    
                    // 查找点赞数
                    const praiseCount = MockData.praises.filter(p => p.targetType === 2 && p.targetId === spot.spotId).length;
                    
                    // 查找收藏数
                    const collectCount = MockData.collects.filter(c => c.targetType === 2 && c.targetId === spot.spotId).length;
                    
                    // 计算平均评分
                    let averageScore = 0;
                    if (comments.length > 0) {
                        const totalScore = comments.reduce((sum, comment) => sum + comment.score, 0);
                        averageScore = (totalScore / comments.length).toFixed(1);
                    }
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            ...spot,
                            publisher: {
                                userId: publisher.userId,
                                username: publisher.username,
                                avatar: publisher.avatar
                            },
                            images: images,
                            comments: comments,
                            praiseCount: praiseCount,
                            collectCount: collectCount,
                            averageScore: averageScore
                        }
                    });
                }, 500);
            });
        },
        
        // 检索景点
        search: (params) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    let filteredSpots = [...MockData.scenicSpots];
                    
                    // 关键词过滤
                    if (params.keyword) {
                        const keyword = params.keyword.toLowerCase();
                        filteredSpots = filteredSpots.filter(s => 
                            s.spotName.toLowerCase().includes(keyword) || 
                            s.city.toLowerCase().includes(keyword)
                        );
                    }
                    
                    // 城市过滤
                    if (params.city) {
                        filteredSpots = filteredSpots.filter(s => 
                            s.city.includes(params.city)
                        );
                    }
                    
                    // 评分过滤
                    if (params.minScore) {
                        // 计算每个景点的平均评分
                        filteredSpots = filteredSpots.filter(spot => {
                            const comments = MockData.spotComments.filter(c => c.spotId === spot.spotId);
                            if (comments.length === 0) return false;
                            
                            const totalScore = comments.reduce((sum, comment) => sum + comment.score, 0);
                            const averageScore = totalScore / comments.length;
                            
                            return averageScore >= params.minScore;
                        });
                    }
                    
                    // 价格过滤
                    if (params.maxPrice) {
                        filteredSpots = filteredSpots.filter(s => {
                            if (s.ticketPrice === '免费') return true;
                            
                            const price = parseInt(s.ticketPrice.replace(/[^0-9]/g, ''));
                            return price <= params.maxPrice;
                        });
                    }
                    
                    // 排序
                    if (params.sortType === 'rating') {
                        // 按评分排序
                        filteredSpots.sort((a, b) => {
                            const aComments = MockData.spotComments.filter(c => c.spotId === a.spotId);
                            const bComments = MockData.spotComments.filter(c => c.spotId === b.spotId);
                            
                            let aAvgScore = 0;
                            let bAvgScore = 0;
                            
                            if (aComments.length > 0) {
                                const aTotalScore = aComments.reduce((sum, comment) => sum + comment.score, 0);
                                aAvgScore = aTotalScore / aComments.length;
                            }
                            
                            if (bComments.length > 0) {
                                const bTotalScore = bComments.reduce((sum, comment) => sum + comment.score, 0);
                                bAvgScore = bTotalScore / bComments.length;
                            }
                            
                            return bAvgScore - aAvgScore;
                        });
                    } else {
                        // 默认按创建时间排序
                        filteredSpots.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
                    }
                    
                    // 分页
                    const pageNum = params.pageNum || 1;
                    const pageSize = params.pageSize || 10;
                    const startIndex = (pageNum - 1) * pageSize;
                    const endIndex = startIndex + pageSize;
                    const paginatedSpots = filteredSpots.slice(startIndex, endIndex);
                    
                    // 添加发布者信息和图片
                    const spotsWithPublisher = paginatedSpots.map(spot => {
                        const publisher = MockData.users.find(u => u.userId === spot.userId);
                        const images = MockData.spotImages.filter(img => img.spotId === spot.spotId);
                        const comments = MockData.spotComments.filter(c => c.spotId === spot.spotId);
                        const praiseCount = MockData.praises.filter(p => p.targetType === 2 && p.targetId === spot.spotId).length;
                        const collectCount = MockData.collects.filter(c => c.targetType === 2 && c.targetId === spot.spotId).length;
                        
                        // 计算平均评分
                        let averageScore = 0;
                        if (comments.length > 0) {
                            const totalScore = comments.reduce((sum, comment) => sum + comment.score, 0);
                            averageScore = (totalScore / comments.length).toFixed(1);
                        }
                        
                        return {
                            ...spot,
                            publisher: {
                                userId: publisher.userId,
                                username: publisher.username,
                                avatar: publisher.avatar
                            },
                            coverImage: images.length > 0 ? images[0].imageUrl : 'https://picsum.photos/seed/spot/800/600.jpg',
                            praiseCount: praiseCount,
                            collectCount: collectCount,
                            averageScore: averageScore,
                            commentCount: comments.length
                        };
                    });
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            list: spotsWithPublisher,
                            total: filteredSpots.length,
                            pageNum: pageNum,
                            pageSize: pageSize
                        }
                    });
                }, 600);
            });
        },
        
        // 评价景点
        comment: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 检查是否已评价过
                    const existingComment = MockData.spotComments.find(c => 
                        c.spotId === data.spotId && c.userId === userId
                    );
                    
                    if (existingComment) {
                        // 更新评价
                        existingComment.score = data.score;
                        existingComment.content = data.content;
                        existingComment.updateTime = new Date().toISOString();
                    } else {
                        // 创建新评价
                        const newComment = {
                            commentId: MockData.spotComments.length + 1,
                            spotId: data.spotId,
                            userId: userId,
                            score: data.score,
                            content: data.content,
                            createTime: new Date().toISOString(),
                            updateTime: new Date().toISOString()
                        };
                        
                        MockData.spotComments.push(newComment);
                    }
                    
                    resolve({
                        code: 200,
                        message: '评价成功'
                    });
                }, 800);
            });
        }
    },
    
    // 互动相关接口
    interaction: {
        // 点赞
        praise: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 检查是否已点赞
                    const existingPraise = MockData.praises.find(p => 
                        p.userId === userId && 
                        p.targetType === data.targetType && 
                        p.targetId === data.targetId
                    );
                    
                    if (existingPraise) {
                        // 取消点赞
                        const index = MockData.praises.indexOf(existingPraise);
                        MockData.praises.splice(index, 1);
                        
                        resolve({
                            code: 200,
                            message: '已取消点赞',
                            data: {
                                isPraised: false
                            }
                        });
                    } else {
                        // 添加点赞
                        const newPraise = {
                            praiseId: MockData.praises.length + 1,
                            userId: userId,
                            targetType: data.targetType, // 1-攻略，2-景点
                            targetId: data.targetId,
                            createTime: new Date().toISOString()
                        };
                        
                        MockData.praises.push(newPraise);
                        
                        resolve({
                            code: 200,
                            message: '点赞成功',
                            data: {
                                isPraised: true
                            }
                        });
                    }
                }, 500);
            });
        },
        
        // 评论
        comment: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 创建新评论
                    const newComment = {
                        commentId: data.targetType === 1 ? 
                            MockData.strategyComments.length + 1 : 
                            MockData.spotComments.length + 1,
                        strategyId: data.targetType === 1 ? data.targetId : null,
                        spotId: data.targetType === 2 ? data.targetId : null,
                        userId: userId,
                        content: data.content,
                        replyTo: data.replyTo || null,
                        createTime: new Date().toISOString(),
                        updateTime: new Date().toISOString()
                    };
                    
                    if (data.targetType === 1) {
                        MockData.strategyComments.push(newComment);
                    } else {
                        MockData.spotComments.push(newComment);
                    }
                    
                    resolve({
                        code: 200,
                        message: '评论成功',
                        data: newComment
                    });
                }, 600);
            });
        },
        
        // 收藏
        collect: (data) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 检查是否已收藏
                    const existingCollect = MockData.collects.find(c => 
                        c.userId === userId && 
                        c.targetType === data.targetType && 
                        c.targetId === data.targetId
                    );
                    
                    if (existingCollect) {
                        // 取消收藏
                        const index = MockData.collects.indexOf(existingCollect);
                        MockData.collects.splice(index, 1);
                        
                        resolve({
                            code: 200,
                            message: '已取消收藏',
                            data: {
                                isCollected: false
                            }
                        });
                    } else {
                        // 添加收藏
                        const newCollect = {
                            collectId: MockData.collects.length + 1,
                            userId: userId,
                            targetType: data.targetType, // 1-攻略，2-景点
                            targetId: data.targetId,
                            createTime: new Date().toISOString()
                        };
                        
                        MockData.collects.push(newCollect);
                        
                        resolve({
                            code: 200,
                            message: '收藏成功',
                            data: {
                                isCollected: true
                            }
                        });
                    }
                }, 500);
            });
        },
        
        // 获取收藏列表
        getCollections: (params) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // 模拟从token获取用户ID
                    const userId = 1; // 实际应用中应该从token解析
                    
                    // 获取用户收藏
                    let collections = MockData.collects.filter(c => c.userId === userId);
                    
                    // 按类型过滤
                    if (params.targetType) {
                        collections = collections.filter(c => c.targetType === params.targetType);
                    }
                    
                    // 排序
                    collections.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
                    
                    // 分页
                    const pageNum = params.pageNum || 1;
                    const pageSize = params.pageSize || 10;
                    const startIndex = (pageNum - 1) * pageSize;
                    const endIndex = startIndex + pageSize;
                    const paginatedCollections = collections.slice(startIndex, endIndex);
                    
                    // 获取收藏的详细内容
                    const collectionDetails = paginatedCollections.map(collection => {
                        if (collection.targetType === 1) {
                            // 攻略
                            const strategy = MockData.strategies.find(s => s.strategyId === collection.targetId);
                            const author = MockData.users.find(u => u.userId === strategy.userId);
                            const images = MockData.strategyImages.filter(img => img.strategyId === strategy.strategyId);
                            
                            return {
                                ...collection,
                                target: {
                                    ...strategy,
                                    author: {
                                        userId: author.userId,
                                        username: author.username,
                                        avatar: author.avatar
                                    },
                                    coverImage: images.length > 0 ? images[0].imageUrl : 'https://picsum.photos/seed/strategy/800/600.jpg'
                                }
                            };
                        } else {
                            // 景点
                            const spot = MockData.scenicSpots.find(s => s.spotId === collection.targetId);
                            const publisher = MockData.users.find(u => u.userId === spot.userId);
                            const images = MockData.spotImages.filter(img => img.spotId === spot.spotId);
                            const comments = MockData.spotComments.filter(c => c.spotId === spot.spotId);
                            
                            // 计算平均评分
                            let averageScore = 0;
                            if (comments.length > 0) {
                                const totalScore = comments.reduce((sum, comment) => sum + comment.score, 0);
                                averageScore = (totalScore / comments.length).toFixed(1);
                            }
                            
                            return {
                                ...collection,
                                target: {
                                    ...spot,
                                    publisher: {
                                        userId: publisher.userId,
                                        username: publisher.username,
                                        avatar: publisher.avatar
                                    },
                                    coverImage: images.length > 0 ? images[0].imageUrl : 'https://picsum.photos/seed/spot/800/600.jpg',
                                    averageScore: averageScore
                                }
                            };
                        }
                    });
                    
                    resolve({
                        code: 200,
                        message: '获取成功',
                        data: {
                            list: collectionDetails,
                            total: collections.length,
                            pageNum: pageNum,
                            pageSize: pageSize
                        }
                    });
                }, 600);
            });
        }
    }
};

// 简单的MD5加密函数（仅用于演示，实际应用中应使用更安全的加密方式）
function md5(string) {
    // 这里只是一个简单的模拟，实际应用中应该使用真正的MD5加密
    return 'md5_' + string;
}