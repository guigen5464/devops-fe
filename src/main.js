import {createApp} from 'vue'
import {createRouter, createWebHistory} from "vue-router";
import HomePage from "@/components/HomePage";
import LoginPage from "@/components/login/LoginPage";
import UserListPage from "@/components/UserListPage";
import PipelinePage from "@/components/pipeline/PipelinePage";
import PipelineConfigPage from "@/components/pipeline/PipelineConfigPage";
import PipelineDeployPage from "@/components/pipeline/PipelineDeployPage";
import PipelineBuildPage from "@/components/pipeline/PipelineBuildPage";
import LogoutPage from "@/components/login/LogoutPage";
import FlowerPage from "@/components/examples/FlowerPage";
import PipelineBuildHistoryPage from "@/components/pipeline/PipelineBuildHistoryPage";


// 2. 定义一些路由
// 每个路由都需要映射到一个组件。
// 我们后面再讨论嵌套路由。
const routes = [
    {
        path: '/',
        name: 'homePage',
        components: {
            default: HomePage,
            // // LeftSidebar: LeftSidebar 的缩写
            // LeftSidebar,
            // // 它们与 `<router-view>` 上的 `name` 属性匹配
            // RightSidebar,
        },
    },
    {
        path: '/login',
        name: 'loginPage',
        component: LoginPage
    },
    {
        path: '/logout',
        name: 'logoutPage',
        component: LogoutPage
    },
    {path: '/users', component: UserListPage},
    {
        path: '/pipelines',
        name: 'pipelinePage',
        component: PipelinePage
    },
    {
        path: '/pipelines/:pipelineName/config',
        name: 'pipelineConfigPage',
        component: PipelineConfigPage,
        props: true
    },
    {
        path: '/pipelines/:pipelineName/build/:buildId',
        name: 'pipelineBuildPage',
        component: PipelineBuildPage,
        props: true
    },
    {
        path: '/pipelines/:pipelineName/build_history',
        name: 'pipelineBuildHistoryPage',
        component: PipelineBuildHistoryPage,
        props: true
    },
    {
        path: '/pipelines/:pipelineName/deploy',
        name: 'pipelineDeployPage',
        component: PipelineDeployPage,
        props: true
    },
    {
        path: '/flower',
        name: 'flowerPage',
        component: FlowerPage,
        props: true
    },
    // {path: '/', component: Home},
    // {path: '/about', component: About, name: 'about'},
    // {path: '/users/:id', name: 'user', component: Users},
    // {
    //     path: '/user/:id',
    //     component: User,
    //     children: [
    //         {
    //             // 当 /user/:id/profile 匹配成功
    //             // UserProfile 将被渲染到 User 的 <router-view> 内部
    //             path: 'profile',
    //             component: UserProfile,
    //         },
    //         {
    //             // 当 /user/:id/posts 匹配成功
    //             // UserPosts 将被渲染到 User 的 <router-view> 内部
    //             path: 'posts',
    //             component: UserPosts,
    //         },
    //     ],
    // },
    // // { path: '/home', redirect: '/' },
    // { path: '/home', redirect: { name: 'about' } }
]

// 3. 创建路由实例并传递 `routes` 配置
// 你可以在这里输入更多的配置，但我们在这里
// 暂时保持简单
export const router = createRouter({
    // 4. 内部提供了 history 模式的实现。为了简单起见，我们在这里使用 hash 模式。
    history: createWebHistory(),
    // history: createWebHashHistory(),
    routes, // `routes: routes` 的缩写
})


// 5. 创建并挂载根实例
const app = createApp({})
//确保 _use_ 路由实例使
//整个应用支持路由。
app.use(router)

app.mount('#app')