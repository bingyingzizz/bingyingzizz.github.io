# 用共轭转置构造反向映射
`imp.finite-adjoint` · 推出 · strong 边 · 根 `../`

`def.operator-adjoint` 伴随算子 + `def.inner-product` 内积 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `prop.conjugate-transpose-laws` 共轭转置的运算律 → `prop.finite-adjoint` 有限维伴随的存在唯一性

以下设两空间均为正维。由 Gram–Schmidt 在两空间各取一组标准正交基。展开两个向量的内积，交叉项因正交而消失，同指标的基向量内积为 $1$，故坐标中的内积是标准内积，第一变元线性。设 $T$ 的矩阵为 $A$。由线性映射与矩阵的对应，$A^{\dagger}$ 确定线性映射 $S:W\to V$。用共轭转置的运算律，若 $v,w$ 的坐标为 $x,y$，则
$$\langle Tv,w\rangle_W=y^{\dagger}Ax=(A^{\dagger}y)^{\dagger}x=\langle v,Sw\rangle_V.$$
若 $S'$ 也满足该等式，则对每个 $w$，向量 $(S-S')w$ 与全部 $v$ 正交。取 $v=(S-S')w$，由内积的正定性得它为零，故 $S=S'$。
