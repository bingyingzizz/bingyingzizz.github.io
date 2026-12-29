# 正则值与临界值　`def.regular-value`
正则值与临界值（regular value, critical value）
layer 28 · 定义 · 多元微分 · 数学分析
[在星图里打开](../#n=def.regular-value)　·　[节点索引](../index.md)

设 $U\subseteq\mathbb R^n$ 是开集，$f:U\to\mathbb R^m$ 可微。若对每个 $x\in f^{-1}(c)$，都是正则点（即全微分 $Df(x)$ 都是满射），则称 $c\in\mathbb R^m$ 为 $f$ 的**正则值**。否则，称 $c$ 为**临界值**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.regular-value.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.regular-value.3.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., pp. 105–106（光滑映射的定义，取欧氏开集，逐点条件也适用于可微映射）

## 说明
原像为空时，满射条件自动满足。只要原像中有一点的全微分不是满射，该值就是临界值。例如取 $f:\mathbb R\to\mathbb R$，$f(x)=x^2(x-1)$。零的原像包含 $0$ 和 $1$，虽然在 $1$ 处导数为一，但在 $0$ 处导数为零，所以零是临界值。

引用：`def.regular-value`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
