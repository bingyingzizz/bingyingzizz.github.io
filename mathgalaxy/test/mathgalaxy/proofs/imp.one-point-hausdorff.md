# 考察无穷远点的邻域及其补集
`imp.one-point-hausdorff` · 推出 · strong 边 · 根 `../`

`def.one-point-compactification` 一点紧化 + `def.locally-compact-space` 局部紧空间 + `def.hausdorff` Hausdorff 空间 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.one-point-hausdorff` 一点紧化的分离性

**拓扑与稠密性。** 含无穷远点的开集作有限交时，补集是有限个紧闭集之并。任意并若含无穷远点，补集在原空间中闭，且包含于其中一个紧闭补集，由 `prop.compact-basic-operations` 知它仍紧。其余情形由原空间的开集运算得到。空集和全空间都在此族中，故这确实是拓扑。所有开集与 $X$ 的交都在原拓扑中开，且原有开集全部保留，所以 $X$ 是开子空间。若 $\{\infty\}$ 是开集，则它的补集 $X$ 紧，与假设矛盾。因此 $\infty$ 的每个开邻域都与 $X$ 相交，$X$ 在 $X^\ast$ 中稠密。

> 续见 proofs/imp.one-point-hausdorff.2.md
