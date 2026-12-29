# 同构延拓　`lem.isomorphism-extension`
同构延拓：把基域同构延到单代数扩张
layer 25 · 引理 · 可分性、正规扩张与代数闭包 · 抽象代数
[在星图里打开](../#n=lem.isomorphism-extension)　·　[节点索引](../index.md)

设 $\sigma:F\to F'$ 是域同构，$p\in F[x]$ 不可约，$p^{\sigma}\in F'[x]$ 是系数逐项取 $\sigma$ 的像所得多项式。若 $\alpha$ 是 $p$ 在 $F$ 的扩域中的根，$\alpha'$ 是 $p^{\sigma}$ 在 $F'$ 的扩域中的根，则 $\sigma$ 唯一地延拓为域同构 $\tilde\sigma:F(\alpha)\to F'(\alpha')$，且 $\tilde\sigma(\alpha)=\alpha'$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.isomorphism-extension.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.isomorphism-extension.4.md)

refs: J. S. Milne, Fields and Galois Theory (v5.10), Proposition 2.4, p. 28

## 说明
两个单扩张所用的不可约多项式 $p$ 与 $p^{\sigma}$ 通过系数同构对应，未必逐字相同。指定所选根的像后，延拓唯一。

引用：`lem.isomorphism-extension`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
