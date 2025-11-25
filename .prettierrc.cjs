// Prettier 配置（CommonJS 格式，支持注释）
// 说明：.prettierrc（JSON）本身不支持注释。如果需要在项目中保留能注释的配置文件，
// 可以使用 .prettierrc.cjs 或把注释写入项目的 README.md 中。本文件为可注释版本，便于团队说明配置目的。

/**
 * 配置字段说明：
 * - singleQuote: 使用单引号替代双引号（boolean）
 * - semi: 在语句末尾是否添加分号（boolean，false 表示不添加）
 * - printWidth: 建议的最大行宽（number），Prettier 会在可能的位置换行以满足该值
 * - trailingComma: 尾随逗号策略，可选值 'none' | 'es5' | 'all'，'all' 会在多行时在更多位置保留逗号，便于 git diff
 */

module.exports = {
  // 使用单引号，许多前端风格指南推荐单引号以减少转义
  singleQuote: true,

  // 关闭语句末尾分号（如果你习惯分号，请改为 true）
  semi: false,

  // 将单行长度设置为 100，超过时 Prettier 会尽量换行。可根据团队偏好改为 80 或 120
  printWidth: 100,

  // 在多行结构（对象、数组、函数参数等）末尾保留逗号，有利于减少无意义 diff
  trailingComma: 'all',
}
