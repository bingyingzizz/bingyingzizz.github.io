# 逐次射影化与拉回单射
`imp.splitting-principle` · 推出 · strong 边 · 根 `../`

`def.chern-class` 陈类 + `def.vector-bundle` 向量丛 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.splitting-principle` 分裂原理

**拉回单射。** 取 $\Lambda=\mathbb Z$ 或 $\mathbb C$。先在整系数下令 $u=c_1(S^*)$。在每根纤维上，$S^*$ 限制为超平面线丛。对 $r>1$，线性射影直线的包含在二次上同调上诱导同构，因为射影空间在该直线之外只添了维数至少四的胞腔。故由第一陈数的归一化，$u$ 限制为二次整上同调的生成元。射影空间的胞腔链群只在偶次非零，换到复系数时各次整上同调的基仍给出基，且换系数保持杯积。以下仍用 $u$ 表示换系数后的类。由射影空间的上同调环计算，$1,u,\ldots,u^{r-1}$ 的限制是射影空间 $\Lambda$ 系数上同调的自由基。于是 Leray–Hirsch 定理（Hatcher 定理 4D.1）的两条假设成立：纤维的各次 $\Lambda$ 系数上同调都是有限秩自由模，且总空间上的整体类

> 续见 proofs/imp.splitting-principle.3.md
