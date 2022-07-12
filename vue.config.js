const {defineConfig} = require('@vue/cli-service')
module.exports = defineConfig({
    transpileDependencies: true,
    devServer: {
        proxy: 'http://localhost:3000',
    },
    // https://www.jianshu.com/p/4b0d7701103b
    runtimeCompiler: true,
    lintOnSave: false
})
