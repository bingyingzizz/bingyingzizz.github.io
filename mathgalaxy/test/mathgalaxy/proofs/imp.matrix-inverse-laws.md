# 在左逆和右逆之间插入原矩阵
`imp.matrix-inverse-laws` · 推出 · strong 边 · 根 `../`

`thm.matrix-ring` M_n(K) 是环 + `def.invertible-matrix` 可逆矩阵 → `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆

若 $CA=I_n$ 且 $AD=I_n$，由矩阵乘法结合律，$C=C(AD)=(CA)D=D$。这给出唯一性。对可逆的 $A,B$，有 $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I_n$，反向相乘也得到单位矩阵。故乘法封闭。单位矩阵是自身的逆，$A^{-1}$ 的逆为 $A$，结合律由矩阵环继承，群公理全部成立。
