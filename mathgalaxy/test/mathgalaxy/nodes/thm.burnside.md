# Burnside 计数引理　`thm.burnside`
Burnside 计数引理
layer 22 · 定理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=thm.burnside)　·　[节点索引](../index.md)

设有限群 $G$ 作用于有限集 $X$。用 $X/G$ 表示轨道集，$X^g=\{x\in X:gx=x\}$ 表示 $g$ 的不动点集。用 $G_x$ 表示 $x$ 的稳定子。轨道数等于每个群元素的不动点数的平均值：
$$|X/G|=\frac{1}{|G|}\sum_{g\in G}|X^g|=\frac{1}{|G|}\sum_{x\in X}|G_x|.$$

## 为什么成立（入边，证明在 proofs/）
- [`prop.action-partition`](../nodes/prop.action-partition.md) 轨道构成划分 + [`thm.orbit-stabilizer`](../nodes/thm.orbit-stabilizer.md) 轨道–稳定子定理：按两个分量分别计数不动点对　[proofs/imp.mg4h1-burnside.md](../proofs/imp.mg4h1-burnside.md)

refs: K. Conrad, Group Actions, Theorem 3.29, pp. 17–18

- …另有入边，续页见 [第 2 页](./thm.burnside.2.md)

## 说明
固定群元素 $g$ 得到不动点集 $X^g$，固定点 $x$ 则得到稳定子 $G_x$。两种描述由 $x\in X^g\iff g\in G_x$ 联系起来。

引用：`thm.burnside`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
