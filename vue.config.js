const {defineConfig} = require('@vue/cli-service')
module.exports = defineConfig({
    transpileDependencies: true,
    devServer: {
        proxy: {
            'api': {
                target: 'http://localhost:3000',
            },
            'auth': {
                target: 'http://localhost:3000',
                // changeOrigin: true,
            },
            'login/oauth2': {
                target: 'http://localhost:3000',
                // changeOrigin: true,
            },
        },
    },
    // https://www.jianshu.com/p/4b0d7701103b
    runtimeCompiler: true,
    lintOnSave: false
})
