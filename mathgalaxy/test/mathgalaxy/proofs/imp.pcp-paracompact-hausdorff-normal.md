# 先证正则，再证正规
`imp.pcp-paracompact-hausdorff-normal` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.hausdorff` Hausdorff 空间 + `prop.locally-finite-closure` 局部有限族的闭包公式 → `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规

**先证正则。** 对任一点，其余各点均有避开它的开邻域，这些邻域的并就是该单点集的补，故单点集闭。 设 $F$ 闭且 $x\notin F$。由 Hausdorff 性，所有满足 $x\notin\overline G$ 的开集 $G$ 覆盖 $F$。向它们添入 $X\setminus F$，取所得开覆盖的局部有限开加细。令 $W$ 为加细中所有与 $F$ 相交的成员之并。它包含 $F$，且每个所选成员包含于某个这样的 $G$，其闭包都避开 $x$。

由 `prop.locally-finite-closure`，局部有限族的并的闭包等于各闭包之并。因此 $x\notin\overline W$，开集 $W$ 和 $X\setminus\overline W$ 分开了 $F$ 与 $x$。

> 续见 proofs/imp.pcp-paracompact-hausdorff-normal.2.md
