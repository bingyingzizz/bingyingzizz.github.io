# 两次用紧性取有限子覆盖
`imp.compact-hausdorff-normal` · 推出 · strong 边 · 根 `../`

`prop.compact-basic-operations` 紧性的基本操作 + `def.compact` 紧 + `def.hausdorff` Hausdorff 空间 + `def.normal-space` 正规空间 → `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规

**分离 $A$ 与 $B$。** 考虑所有满足下述条件的开集 $U$：存在包含 $B$ 的开集 $V$ 与 $U$ 不交。由上一步，它们覆盖 $A$。取有限子覆盖 $U_1^\prime,\ldots,U_m^\prime$，并取包含 $B$ 的开集 $V_1^\prime,\ldots,V_m^\prime$，使 $U_j^\prime\cap V_j^\prime=\emptyset$。则 $U_1^\prime\cup\cdots\cup U_m^\prime$ 与 $V_1^\prime\cap\cdots\cap V_m^\prime$ 是不交开集，分别包含 $A$ 和 $B$。

任意不交闭集因此都能用不交开集分离，结合 $T_{1}$ 即知 $X$ 是正规空间。

> 紧 Hausdorff 空间中闭集紧，可用有限子覆盖将点的分离推广到两个不交闭集的分离。
