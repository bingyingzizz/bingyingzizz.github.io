# 实对称与复 Hermite 谱分解给出奇异值分解
`imp.svd` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 + `thm.rank-nullity` 秩-零化度定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.conjugate-transpose-laws` 共轭转置的运算律 + `def.singular-value` 奇异值 → `thm.svd` 奇异值分解

记 $H=A^{\dagger} A$。由共轭转置的运算律和标准内积公式，它是实对称或复 Hermite 矩阵，且 $\langle x,Hx\rangle=\|Ax\|^2$。因此 $Hx=0$ 蕴含 $Ax=0$，逆向由定义成立。所以 $\ker H$ 与 $\ker A$ 相同，由秩与零化度公式得 $\operatorname{rank}H=r$。

> 续见 proofs/imp.svd.2.md
