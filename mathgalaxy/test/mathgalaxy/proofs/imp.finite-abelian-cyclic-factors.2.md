# 把整数模的不变因子分解限制到有限群
`imp.finite-abelian-cyclic-factors` · 推出 · strong 边 · 根 `../`

`prop.zmod-is-ab` Z-模就是阿贝尔群 + `thm.int-division` 整数的带余除法 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 + `prop.nat-well-order` 自然数的良序性 + `thm.int-ring` ℤ 是交换整环 → `prop.finite-abelian-cyclic-factors` 有限阿贝尔群的循环分解

由 `thm.pid-fg-module-structure`，$A$ 分解为自由部分与有限个循环商模的直和。因 $A$ 有限，自由部分为零。把非零非单位的不变因子换成其绝对值，不改变理想和整除关系。有限直和等于有限直积，忘掉模结构即得所述群同构。
