# 实对称与复 Hermite 谱分解给出奇异值分解
`imp.svd` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.singular-value` 奇异值 → `thm.svd` 奇异值分解

实情形由实对称矩阵谱定理、复情形由 Hermite 矩阵谱定理取标准正交特征基 $v_1,\ldots,v_n$，记 $Hv_i=\lambda_iv_i$。由自伴性和单位长度，$\lambda_i=\langle Hv_i,v_i\rangle=\langle v_i,Hv_i\rangle=\|Av_i\|^2\ge0$。在这组基下，$H$ 的像由所有 $\lambda_i\ne0$ 的 $v_i$ 张成，所以按重数恰有 $r$ 个正特征值。将它们降序排在前面，取 $\sigma_i=\sqrt{\lambda_i}$、$u_i=Av_i/\sigma_i$（$1\le i\le r$）。因各 $\lambda_j$ 都是实数，对第二变元取共轭不改变这些系数，故对这些指标有

> 续见 proofs/imp.svd.3.md
