# 关于一点的星形集　`def.star-shaped-at-point`
关于一点的星形：该点能看见全集合
layer 9 · 定义 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=def.star-shaped-at-point)　·　[节点索引](../index.md)

设 $V$ 是实向量空间，$C \subseteq V$，$x_{0} \in V$。称 $C$ **关于 $x_{0}$ 星形**，若 $x_{0} \in C$ 且对每个 $y \in C$、$t \in [0,1]$，

$$(1-t)x_{0} + t y \in C.$$

等价地：$x_{0} \in C$，且 $C$ 包含从 $x_{0}$ 到 $C$ 中任一点的整条线段。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.star-shaped-at-point.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.star-shaped-at-point.3.md)

refs: G. Hansen et al., Starshaped sets, Aequationes Math. 94 (2020), §4（原文在欧氏空间中定义，线段条件同样适用于实向量空间）

## 说明
这里预先指定了星点。只要求存在一个这样的点，就得到 `def.star-shaped`。非空凸集可任选其中一点作为星点，见 `thm.convex-star-shaped-every-point`。

引用：`def.star-shaped-at-point`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
