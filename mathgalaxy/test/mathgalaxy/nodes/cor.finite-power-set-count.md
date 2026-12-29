# 有限集的子集个数　`cor.finite-power-set-count`
$n$ 个元素的集合有 $2^n$ 个子集
layer 12 · 推论 · 集合的构造 · 集合论
[在星图里打开](../#n=cor.finite-power-set-count)　·　[节点索引](../index.md)

所属主题 · [幂集 𝒫(X)](./def.power-set.md)

设 $n$ 是自然数，集合 $X$ 恰有 $n$ 个元素，即 $X$ 与 $n=\{0,\ldots,n-1\}$ 等势。则全体映射 $X\to\{0,1\}$ 组成的集合 $\{0,1\}^X$ 与幂集 $\mathcal P(X)$ 都恰有 $2^n$ 个元素。这里 $2^n$ 由
$$2^0=1,\qquad 2^{n+1}=2^n+2^n$$
递归确定。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.finite-power-set-count.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./cor.finite-power-set-count.5.md)

refs: T. Leinster, Basic Category Theory, arXiv:1612.09375v2, §3.1, p. 69（只用其中幂集与二值映射的双射；有限计数为自证）

## 说明
例如 $\{0,1\}$ 的四个子集是 $\emptyset$、$\{0\}$、$\{1\}$ 和 $\{0,1\}$。

对任意集合 $X$，$X$ 都不与 $\mathcal P(X)$ 等势，见 `thm.cantor`。

引用：`cor.finite-power-set-count`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
