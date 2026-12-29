# 从最小返回时间读出循环，再重标号
`imp.permutation-cycles` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `def.permutation-group` 置换群与对称群 + `thm.int-division` 整数的带余除法 + `def.divides` 整除 + `prop.nat-well-order` 自然数的良序性 → `prop.permutation-cycles` 循环分解、阶与共轭

的阶。空集上只有恒等置换，所有正指数都满足条件，最小的是一。共轭 $\tau\sigma\tau^{-1}$ 把每个循环中的 $a$ 改记为 $\tau(a)$，所以保持循环型。反过来，把等长循环配对，再按循环次序把各元素一一对应，就定义了所求的共轭置换 $\tau$。

> 有限集上的置换唯一分解为不交循环的积，所列字母恰好覆盖全集且不重复，固定点各算一个长度为一的循环，允许调整循环次序和各循环起点。置换的阶是循环长度的最小公倍数，即被每个循环长度整除的最小正整数。空族的最小公倍数为一。$S_n$ 中两个置换共轭当且仅当循环型相同。
