# 按单侧极限穷尽分类
`imp.discontinuity-types` · 推出 · strong 边 · 根 `../`

`def.function-limit-onesided` 单侧极限 + `prop.two-sided-limit` 双侧极限的单侧判据 + `def.metric-continuity` 度量空间的连续 → `prop.discontinuity-types` 间断点分类

只改变 $f(x_0)$ 不会改变任何一个单侧极限，因为单侧极限的定义只用到 $x\ne x_0$ 处的函数值。

若左右极限都存在且等于有限的 $L$，由双侧极限判据，$\lim_{x\to x_0} f(x)=L$。已知原函数不连续，故 $f(x_0)\ne L$。改取 $f(x_0)=L$ 后恰好满足连续的定义，并且只有这个取值可行。

反过来，若改变点值后函数连续，则两个单侧极限都必须存在且等于新的点值。故两侧极限有限但不同的跳跃间断，以及至少一侧没有有限极限的第二类间断，都不能这样消除。这三个情形互斥并穷尽所有可能。
