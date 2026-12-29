# 过滤复形的第一页　`prop.filtered-first-page`
过滤复形谱序列的第一页
layer 28 · 命题 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=prop.filtered-first-page)　·　[节点索引](../index.md)

所属主题 · [过滤](./def.filtration.md)

设 $K^\bullet$ 为递降过滤的上链复形，过滤逐次有限。其谱序列满足
$$E_1^{p,q}\cong H^{p+q}(\operatorname{Gr}^pK^\bullet).$$

## 为什么成立（入边，证明在 proofs/）
- [`thm.filtered-complex-spectral`](../nodes/thm.filtered-complex-spectral.md) 过滤复形给出谱序列：上链复形的逐次有限过滤给出谱序列 $\implies$ 第一页是分次片的上同调　[proofs/imp-link.filteredss-firstpage.md](../proofs/imp-link.filteredss-firstpage.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.31, p. 134

- …另有入边，续页见 [第 2 页](./prop.filtered-first-page.2.md)

## 说明
第一页公式只用到零页及其微分。逐次有限的条件还保证这里的谱序列收敛。

引用：`prop.filtered-first-page`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
