# 数列上下极限是尾滤子特例　`prop.limsup-sequence-filter-specialization`
数列尾部确界与一般滤子上下极限一致
layer 22 · 命题 · 收敛与紧性 · 拓扑学+数学分析
[在星图里打开](../#n=prop.limsup-sequence-filter-specialization)　·　[节点索引](../index.md)

所属主题 · [上、下极限（滤子/网）](./def.limsup-filter.md)

设 $(x_n)$ 为扩充实数列，令 $\mathcal F_\mathbb N$ 为自然数尾集生成的尾滤子，并把 $n\mapsto x_n$ 视为 $\mathbb N$ 上的函数。则一般滤子上下极限恰等于数列上下极限：

$$\limsup_{n\to\mathcal F_\mathbb N}x_n=\inf_n\sup_{k\ge n}x_k=\limsup_{n\to\infty}x_n,$$

$$\liminf_{n\to\mathcal F_\mathbb N}x_n=\sup_n\inf_{k\ge n}x_k=\liminf_{n\to\infty}x_n.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limsup-sequence-filter-specialization.2.md)

refs: D. H. Fremlin, Measure Theory, Vol. 2, online Appendix (version 3.8.2015), §2A3S(f)–(g), PDF pp. 18–19 (filter definition and specializations), https://www1.essex.ac.uk/maths/people/fremlin/chap2a.pdf

引用：`prop.limsup-sequence-filter-specialization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
