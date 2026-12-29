# Gram–Schmidt 正交化
`dep.qr-gs` · 推出 · strong 边 · 根 `../`

`thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `def.orthonormal-family` 标准正交族 + `def.induced-norm` 诱导范数与距离 + `def.rank` 秩 + `def.triangular-matrix` 三角矩阵 → `thm.qr-decomposition` QR 分解

若列满秩，第一次出现零残差时，此前的 $q_i$ 与原来的前 $k-1$ 列张成相同空间，这会使第 $k$ 列与前面各列相关，矛盾。对任一满足条件的分解，左乘 $q_i^{\dagger}$ 得 $r_{ik}=q_i^{\dagger}a_k$。前 $k-1$ 列确定后，$w_k=q_kr_{kk}$ 便确定。由于 $r_{kk}>0$，只能取 $r_{kk}=\|w_k\|$ 和 $q_k=w_k/r_{kk}$，从第一列起归纳即得唯一性。

> 续见 proofs/dep.qr-gs.3.md
