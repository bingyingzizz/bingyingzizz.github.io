# Cesàro 平均收敛　`thm.cesaro-mean-limit`
Cesàro 平均：收敛数列的算术平均同极限
layer 22 · 定理 · 实数与极限 · 数学分析
[在星图里打开](../#n=thm.cesaro-mean-limit)　·　[节点索引](../index.md)

一般结论 · [Stolz–Cesàro 定理](./thm.stolz-cesaro.md)

若实数列 $a_n \to L\in\mathbb R$，则其前 $n$ 项算术平均 $\sigma_n := \dfrac{a_1 + \cdots + a_n}{n}$ 也满足 $\sigma_n \to L$。逆命题不成立。

## 为什么成立（入边，证明在 proofs/）
- [`def.sequence-limit`](../nodes/def.sequence-limit.md) 数列极限 + [`thm.triangle`](../nodes/thm.triangle.md) 三角不等式 + [`lem.archimedean`](../nodes/lem.archimedean.md) Archimedes 性质：分开估计固定的前段与误差小的尾段　[proofs/imp.cesaro-mean.md](../proofs/imp.cesaro-mean.md)

- …另有入边，续页见 [第 2 页](./thm.cesaro-mean-limit.2.md)

refs: Universidad Carlos III de Madrid, Calculus I OCW, Unit 3, §3.4, Corollary 3.4.2, p. 46；Gabriel Nagy, The Stolz-Cesaro Theorem, p. 2, formulas (8)–(9)（算术平均）

> 说明见 `notes/thm.cesaro-mean-limit.md`

引用：`thm.cesaro-mean-limit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
