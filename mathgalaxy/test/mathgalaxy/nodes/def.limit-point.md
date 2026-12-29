# 聚点　`def.limit-point`
聚点 / 极限点
layer 20 · 定义 · 实数完备性的等价刻画 · 数学分析
[在星图里打开](../#n=def.limit-point)　·　[节点索引](../index.md)

相关性质与结果 · [集合聚点的数列刻画](./prop.limit-point-sequence.md)

设 $S \subseteq \mathbb{R}$，$x \in \mathbb{R}$。称 $x$ 是 $S$ 的**聚点**（也叫极限点），当且仅当 $x$ 的每个去心邻域都与 $S$ 相交：

$$\forall \varepsilon > 0,\ \exists s \in S :\ 0 < |s - x| < \varepsilon$$

数列的聚点指某个子列的极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.limit-point.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.limit-point.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 3.1.1

## 说明
集合 $\{1/n:n\ge1\}$ 的上确界是一，唯一聚点是零。任意正数附近都可取一个与零分离的邻域，其中只剩有限多个项，再缩小去心邻域即可避开它们。

引用：`def.limit-point`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
