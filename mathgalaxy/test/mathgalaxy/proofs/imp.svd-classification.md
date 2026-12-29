# 比较两个奇异值分解的左右基
`imp.svd-classification` · 推出 · strong 边 · 根 `../`

`thm.svd` 奇异值分解 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `prop.svd-classification` 奇异值与左右酉变换分类

若奇异值相同，按降序作奇异值分解 $A=U\Sigma V^\dagger$、$B=U'\Sigma (V')^\dagger$。取 $P=U'U^\dagger$、$Q=V'V^\dagger$。由共轭转置的乘积公式和酉矩阵判据，$P^\dagger P=I_m$、$Q^\dagger Q=I_n$（矩阵尺寸为 $m\times n$），且 $PAQ^\dagger=B$。

反之，若 $B=PAQ^\dagger$，则 $B=(PU)\Sigma(QV)^\dagger$。两个新因子仍为酉矩阵。于是 $B^\dagger B=(QV)\Sigma^\dagger\Sigma(QV)^\dagger$，它的正特征值按重数正是 $\Sigma$ 的正对角元的平方。矩阵同型，补零的项数也相同。实矩阵的相同计算只用转置。
