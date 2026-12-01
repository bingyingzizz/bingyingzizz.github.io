# K-有界正合　`def.k-bounded-exact`
$K$-有界正合与 $K$-有界零调
layer 18 · 定义 · 凝聚态导出函子 · 凝聚态数学+同调代数
[在星图里打开](../#n=def.k-bounded-exact)　·　[节点索引](../index.md)

设 $M^{\bullet}$ 是半范数阿贝尔群的复形，微分 $d^n:M^n\to M^{n-1}$ 为有界群同态，$K\ge0$。称复形在 $M^n$ 处 $K$-有界正合，若

$$\forall s\in M^n,\ \forall\varepsilon>0,\ \exists s'\in M^{n+1}:\quad\|s-d^{n+1}s'\|\le K\|d^ns\|+\varepsilon.$$
> 陈述续见 [nodes/def.k-bounded-exact.2.md](./def.k-bounded-exact.2.md)


## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [nodes/def.k-bounded-exact.3.md](./def.k-bounded-exact.3.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [nodes/def.k-bounded-exact.4.md](./def.k-bounded-exact.4.md)

refs: Le Stum, Definition 8.2.1

## 说明
条件等价于 $\operatorname{dist}(s,\operatorname{im}d^{n+1})\le K\|d^ns\|$。它控制的是到边界子群的距离，不是原像的范数。对闭链只能推出它属于边界的闭包；若值域闭且空间 Hausdorff，才直接推出通常正合性。

引用：`def.k-bounded-exact`（内容 v0.9.4）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
