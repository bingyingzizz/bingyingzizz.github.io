# 级数的 Cauchy 准则　`thm.cauchy-criterion-series`
级数收敛 $\iff$ 尾部可以任意小
layer 29 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.cauchy-criterion-series)　·　[节点索引](../index.md)

设 $\{a_n\} \subseteq \mathbb{R}$，$s_N := \sum_{n=1}^{N} a_n$。则 $\sum a_n$ 收敛，当且仅当

$$\forall \varepsilon > 0,\ \exists N,\ \forall n > m \ge N :\ \Bigl| \sum_{k=m+1}^{n} a_k \Bigr| < \varepsilon$$

**必要条件**：$\sum a_n$ 收敛 $\implies$ $a_n \to 0$。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.absolute-implies-convergent`](../nodes/thm.absolute-implies-convergent.md) 绝对收敛 ⟹ 收敛
- ⇒ [`lem.abel-summation`](../nodes/lem.abel-summation.md) Abel 求和（分部求和）

- …另有出边，续页见 [第 3 页](./thm.cauchy-criterion-series.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cauchy-criterion-series.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.7–2.5.8

> 说明见 `notes/thm.cauchy-criterion-series.md`

引用：`thm.cauchy-criterion-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
