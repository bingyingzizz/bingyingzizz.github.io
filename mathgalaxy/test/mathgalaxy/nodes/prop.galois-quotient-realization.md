# 有限 Galois 群的商与核的不动域　`prop.galois-quotient-realization`
有限 Galois 群的商与核的不动域
layer 32 · 命题 · Galois 理论 · 抽象代数
[在星图里打开](../#n=prop.galois-quotient-realization)　·　[节点索引](../index.md)

一般结论 · [Galois 基本定理](./thm.galois-correspondence.md)

设 $L/F$ 是有限 Galois 扩张，$\pi:\operatorname{Gal}(L/F)\twoheadrightarrow A$ 是群满同态。则 $E=L^{\ker\pi}$ 在 $F$ 上是有限 Galois 扩张，且 $\operatorname{Gal}(E/F)\cong A$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.galois-quotient-realization.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.galois-quotient-realization.6.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), Theorem 3.17(d), pp. 39–40

## 说明
若 $G=\operatorname{Gal}(L/F)$，则限制到 $E$ 的同态以 $\ker\pi$ 为核。因此群的商 $G/\ker\pi$ 与 $\operatorname{Gal}(E/F)$ 同构。这里 $E/F$ 表示域扩张，见 `def.galois-extension`。

引用：`prop.galois-quotient-realization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
