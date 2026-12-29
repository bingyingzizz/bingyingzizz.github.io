# 先证正则，再证正规
`imp.pcp-paracompact-hausdorff-normal` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.hausdorff` Hausdorff 空间 + `prop.locally-finite-closure` 局部有限族的闭包公式 → `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规

**再证正规。** 设 $A,B$ 为不交闭集。由正则性，所有闭包避开 $B$ 的开集覆盖 $A$。添入 $X\setminus A$ 后取此开覆盖的局部有限开加细，令 $U$ 为其中所有与 $A$ 相交的成员之并。同理 $A\subseteq U$ 且 $\overline U\cap B=\emptyset$，故 $U$ 和 $X\setminus\overline U$ 分开了 $A,B$。
