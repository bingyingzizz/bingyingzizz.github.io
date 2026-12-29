# 逐次射影化与拉回单射
`imp.splitting-principle` · 推出 · strong 边 · 根 `../`

`def.chern-class` 陈类 + `def.vector-bundle` 向量丛 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.splitting-principle` 分裂原理

**公理的唯一性。** 先看 $n$ 维流形 $X$ 上的复线丛 $L$。引用拓扑流形开覆盖的分色细化引理（Freire），可将平凡化开覆盖加细为局部有限的开覆盖，其成员分成 $n+1$ 色，同色成员互不相交，故每点至多属于其中 $n+1$ 个成员。取从属的光滑单位分解 $(\varphi_i)$。对非空有限指标集 $S$，令 $W_S$ 为所有 $i\in S$、$l\notin S$ 都满足 $\varphi_i>\varphi_l$ 且 $\varphi_i>0$ 的点集。由局部有限性 $W_S$ 开，且 $L$ 在其上平凡。元素个数同为 $j+1$ 的不同 $S$ 给出互不相交的 $W_S$，它们的并记为 $W_j$，故 $L$ 在 $W_j$ 上平凡。每点 $x$ 属于 $S=\{i:\varphi_i(x)>0\}$ 对应的 $W_S$，所以 $W_0,\ldots,W_n$ 覆盖 $X$。

> 续见 proofs/imp.splitting-principle.6.md
