# 先判定矩阵块的大小，再解范数方程
`imp.quaternion-splitting-criteria` · 推出 · strong 边 · 根 `../`

`prop.quaternion-inverse` 四元数的可逆判据 + `prop.quaternion-central-simple` 四元数代数是中心单代数 + `cor.central-simple-wedderburn` 中心单代数的矩阵形式 → `thm.quaternion-splitting-criteria` 四元数代数分裂的判据

**矩阵形式与除法。** 四元数代数是中心单代数，故由中心单代数的矩阵形式，$D\cong M_n(\Delta)$，$4=n^2\dim_F\Delta$。若 $n=1$ 则是除法代数；若 $n=2$ 则 $\Delta=F$，且 $E_{11}$ 非零不可逆。故 (i) 与 (ii) 等价。由四元数的可逆判据，(ii) 又等价于 (iii)。

**从方程构造零范数元。** 若 $ax^2+by^2=1$，则 $1+xi+yj$ 的常数项为 $1$，约化范数为零。

> 续见 proofs/imp.quaternion-splitting-criteria.2.md
