# 实对称与复 Hermite 谱分解给出奇异值分解
`imp.svd` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.singular-value` 奇异值 → `thm.svd` 奇异值分解

$$\langle u_i,u_j\rangle=\frac{\langle v_i,Hv_j\rangle}{\sigma_i\sigma_j}=\frac{\lambda_j\delta_{ij}}{\sigma_i\sigma_j}=\delta_{ij}.$$

补全 $u_i$ 至标准正交基：每次选取原张成空间外的向量，用 Gram–Schmidt 正交化，直至张成 $\mathbb K^m$。初始组为空或已满维时亦适用。设 $U,V$ 分别以两组基为列，由酉矩阵判据知二者均为酉矩阵，实情形均为正交矩阵。对 $i>r$ 有 $Av_i=0$，故 $AV=U\Sigma$，右乘 $V^{\dagger}$ 得分解。

> 续见 proofs/imp.svd.4.md
