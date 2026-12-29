# 一维 Hurewicz 定理　`thm.hurewicz-one`
第一奇异同调群是基本群的交换化
layer 22 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.hurewicz-one)　·　[节点索引](../index.md)

设 $X$ 道路连通，$x_0\in X$。将闭道路视作奇异 $1$-闭链，得到满同态 $h:G=\pi_1(X,x_0)\to H_1(X;\mathbb Z)$，其核恰为换位子群 $[G,G]$。因此
$$G^{\mathrm{ab}}=G/[G,G]\cong H_1(X;\mathbb Z).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.hurewicz-one.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.hurewicz-one.4.md)

refs: A. Hatcher, Algebraic Topology, §2.A, Theorem 2A.1, pp. 166–167（下文用选路构造逆同态）

## 说明
道路的拼接对应同调类相加。交换子在第一同调中消失，挠元却可能保留。例如实射影平面的基本群是二阶循环群，已经交换，因而第一整同调也是二阶循环群。

引用：`thm.hurewicz-one`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
