# 从增广构造自然比较，用核的泛性质判定可逆性
`imp.left-exact-iff-R0` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.kernel-cokernel` 核与余核 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.left-exact-criterion` 左正合性的判据 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 → `prop.left-exact-iff-R0` 左正合性与 R⁰

**三推一。** 设 $\alpha:F\to R^0F$ 为任一自然同构。任取左正合列 $0\to U\to V\to W$，由 `prop.right-derived-zero-left-exact`，施以 $R^0F$ 后仍左正合。自然性使 $\alpha_U,\alpha_V,\alpha_W$ 将施以 $F$ 后的整列同构到此列，因此 $F$ 也保持左正合列。再用 `prop.left-exact-criterion` 即得结论。

> 续见 proofs/imp.left-exact-iff-R0.6.md
