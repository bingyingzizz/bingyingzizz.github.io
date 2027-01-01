# 极限的保序性　`prop.limit-order-preservation`
实数列与实值函数极限保持非严格不等式
layer 23 · 命题 · 实数与极限 · 数学分析
[在星图里打开](../#n=prop.limit-order-preservation)　·　[节点索引](../index.md)

所属主题 · [数列极限](./def.sequence-limit.md)

1. 设实数列 $x_n\to x$、$y_n\to y$，其中 $x,y\in\mathbb R$。若存在 $N_0$ 使所有 $n\ge N_0$ 都有 $x_n\le y_n$，则 $x\le y$。
2. 设实值函数 $f,g$ 定义于同一实数集 $D$，$x_0$ 是 $D$ 的聚点，$\lim_{t\to x_0}f(t)=A$、$\lim_{t\to x_0}g(t)=B$ 均为有限实数。若存在 $\delta_0>0$，使 $t\in D$ 且 $0<|t-x_0|<\delta_0$ 时 $f(t)\le g(t)$，则 $A\le B$。同样适用于把 $D$ 限制到某一侧且 $x_0$ 仍为聚点的单侧极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limit-order-preservation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.limit-order-preservation.4.md)

refs: J. Lebl, Basic Analysis I, v6.3, §2.2, 3.1.9–3.1.13

> 说明见 `notes/prop.limit-order-preservation.md`

引用：`prop.limit-order-preservation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
