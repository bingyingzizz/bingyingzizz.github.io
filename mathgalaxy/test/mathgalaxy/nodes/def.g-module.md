# 群模　`def.g-module`
$G$-模（$R[G]$-模）
layer 10 · 定义 · 群上同调 · 同调代数+抽象代数
[在星图里打开](../#n=def.g-module)　·　[节点索引](../index.md)

特例 · [有限群表示](./def.group-representation.md)
相关性质与结果 · [群模与群环模的对应](./prop.group-ring-action.md)

设 $R$ 是交换含幺环，$G$ 是群。以 $R$ 为系数的**左 $G$-模**是一个 $R$-模 $M$ 连同一个群同态
$$\rho:G\longrightarrow\operatorname{Aut}_R(M).$$
写 $gm=\rho(g)(m)$。每个 $g$ 都线性地作用，且 $1m=m$、$(gh)m=g(hm)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.g-module.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.g-module.3.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, §6.1, p. 160 and Exercise 6.1.2 (group modules and change of coefficients)

## 说明
把每个群元素都送到恒等映射，得到平凡作用。在群环上让群元素作左乘，得到左正则作用。见 `prop.group-ring-action`。

引用：`def.g-module`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
