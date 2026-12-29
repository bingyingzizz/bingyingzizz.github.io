# 逐次射影化与拉回单射
`imp.splitting-principle` · 推出 · strong 边 · 根 `../`

`def.chern-class` 陈类 + `def.vector-bundle` 向量丛 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.splitting-principle` 分裂原理

 $1,u,\ldots,u^{r-1}$ 在每根纤维上限制为一组基。由此，
$$\bigoplus_{j=0}^{r-1}H^{m-2j}(X;\Lambda)\longrightarrow H^m(\mathbb P(V);\Lambda),\qquad (a_j)\longmapsto\sum_j p^*a_j\smile u^j$$
为同构。第零项正是 $p^*$，故单射。各步复合仍单，未除以纤维的任何特征数。这里引用的射影空间上同调计算与 Leray–Hirsch 定理是外部结果。

> 续见 proofs/imp.splitting-principle.4.md
