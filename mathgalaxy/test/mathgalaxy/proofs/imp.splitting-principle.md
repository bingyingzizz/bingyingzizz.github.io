# 逐次射影化与拉回单射
`imp.splitting-principle` · 推出 · strong 边 · 根 `../`

`def.chern-class` 陈类 + `def.vector-bundle` 向量丛 + `thm.smooth-partition-unity` 光滑单位分解 → `thm.splitting-principle` 分裂原理

**逐次分裂。** 对秩 $r>1$ 的丛 $V\to X$ 取直线射影丛 $p:\mathbb P(V)\to X$。局部平凡化诱导局部乘积 $U\times\mathbb{CP}^{r-1}$，过渡映射由可逆复矩阵在射影空间上的光滑作用给出。拉回 $p^*V$ 有典范线子丛 $S$，纤维就是所选直线。用光滑单位分解把局部 Hermitian 度量加权相加，取 $S$ 的光滑正交补，得 $p^*V\cong S\oplus(p^*V/S)$。对秩少一的商丛重复，直到剩余秩为一。商空间中所选直线逐次取原像，恰得到完整旗，故迭代空间为光滑完全旗丛。将各步的典范线子丛与最后剩下的秩一商丛拉回到最终空间，就得到 $L_1,\ldots,L_k$。秩零、一直接取恒等映射。

> 续见 proofs/imp.splitting-principle.2.md
