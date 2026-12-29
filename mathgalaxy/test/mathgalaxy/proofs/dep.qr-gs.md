# Gram–Schmidt 正交化
`dep.qr-gs` · 推出 · strong 边 · 根 `../`

`thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `def.orthonormal-family` 标准正交族 + `def.induced-norm` 诱导范数与距离 + `def.rank` 秩 + `def.triangular-matrix` 三角矩阵 → `thm.qr-decomposition` QR 分解

按列进行 Gram–Schmidt 正交化。已有标准正交列 $q_1,\ldots,q_{k-1}$ 时，令
$$r_{ik}=q_i^{\dagger}a_k\ (i<k),\qquad w_k=a_k-\sum_{i<k}q_i r_{ik},\qquad r_{kk}=\|w_k\|.$$
对 $i<k$ 有 $q_i^{\dagger}w_k=0$。若 $w_k\ne0$，取 $q_k=w_k/r_{kk}$。若 $w_k=0$，由正交补的维数公式，已有列的正交补维数为 $m-k+1\ge1$，任选其中的单位向量作 $q_k$。两种情形都有 $a_k=\sum_{i\le k}q_i r_{ik}$。对角线下方置零便得到分解。

> 续见 proofs/dep.qr-gs.2.md
