// 引入 ESLint 插件和解析器
const vuePlugin = require('eslint-plugin-vue') // Vue 单文件组件语法检查
const tsPlugin = require('@typescript-eslint/eslint-plugin') // TypeScript 语法检查
const tsParser = require('@typescript-eslint/parser') // TypeScript 解析器
const prettierPlugin = require('eslint-plugin-prettier') // Prettier 格式化检查

module.exports = [
  // 忽略文件配置（类似 .eslintignore）
  {
    // 忽略构建产物、依赖、打包目录和部分配置文件
    ignores: ['dist', 'node_modules', 'unpackage', '*.config.ts'],
  },

  // JS/TS/Vue 主配置
  {
    // 匹配所有 JS、TS、Vue 文件
    files: ['**/*.{js,mjs,cjs,ts,tsx,vue}'],
    languageOptions: {
      // 使用 vue-eslint-parser 解析 .vue 文件
      parser: require('vue-eslint-parser'),
      parserOptions: {
        parser: tsParser, // .vue 文件中的 <script> 用 TypeScript 解析
        ecmaVersion: 'latest', // 支持最新 ECMAScript 语法
        sourceType: 'module', // 使用 ES 模块语法
      },
    },
    plugins: {
      vue: vuePlugin, // Vue 相关规则
      '@typescript-eslint': tsPlugin, // TypeScript 相关规则
      prettier: prettierPlugin, // Prettier 格式化规则
    },
    rules: {
      // 关闭 Vue 组件名必须多词的限制（方便快速开发）
      'vue/multi-word-component-names': 'off',
      // Vue 模板中未使用变量警告
      'vue/no-unused-vars': 'warn',
      // TypeScript 未使用变量规则关闭（避免和 Vue 冲突）
      '@typescript-eslint/no-unused-vars': 'off',
      // Prettier 格式化不通过时报错
      'prettier/prettier': 'warn',
      // 可选：控制台输出警告（如需可取消注释）
      // 'no-console': 'warn',
    },
  },
]
