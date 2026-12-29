# 按两个分量分别计数不动点对
`imp.mg4h1-burnside` · 推出 · strong 边 · 根 `../`

`prop.action-partition` 轨道构成划分 + `thm.orbit-stabilizer` 轨道–稳定子定理 → `thm.burnside` Burnside 计数引理

把所有满足 $gx=x$ 的数对 $(g,x)$ 收集为集合 $A$。固定 $g$，第二个分量可在 $X^g$ 中任选。固定 $x$，第一个分量可在稳定子 $G_x$ 中任选。因此
$$\sum_{g\in G}|X^g|=|A|=\sum_{x\in X}|G_x|.$$
按轨道划分右端的求和。对轨道 $O$ 中任意 $x$，轨道–稳定子定理给出 $|G_x|=|G|/|O|$，所以这条轨道贡献 $|O|\cdot |G|/|O|=|G|$。总和为 $|X/G|\,|G|$，除以 $|G|$ 即得结论。

> 设有限群 $G$ 作用于有限集 $X$。用 $X/G$ 表示轨道集，$X^g=\{x\in X:gx=x\}$ 表示 $g$ 的不动点集。用 $G_x$ 表示 $x$ 的稳定子。轨道数等于每个群元素的不动点数的平均值：
$$|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|=\frac{1}{|G|}\sum_{x\in X}|G_x|.$$
