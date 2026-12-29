# 由伴随同构与 Yoneda 引理
`imp.left-adjoint-unique` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `lem.yoneda` 米田引理 + `prop.adjunction-opposite` 伴随的对偶 → `prop.left-adjoint-unique` 左伴随唯一

**右伴随的唯一性。** 设 $F\dashv G_1$ 且 $F\dashv G_2$。由 `prop.adjunction-opposite`，$G_1^{\mathrm{op}}$ 与 $G_2^{\mathrm{op}}$ 都是 $F^{\mathrm{op}}$ 的左伴随。由已证的结论，$G_1^{\mathrm{op}}\cong G_2^{\mathrm{op}}$，因而 $G_1\cong G_2$。∎
