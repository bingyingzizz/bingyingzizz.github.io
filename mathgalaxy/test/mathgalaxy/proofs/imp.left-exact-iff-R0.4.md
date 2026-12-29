# 从增广构造自然比较，用核的泛性质判定可逆性
`imp.left-exact-iff-R0` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.kernel-cokernel` 核与余核 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.left-exact-criterion` 左正合性的判据 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 → `prop.left-exact-iff-R0` 左正合性与 R⁰

**一推二，二推三。** 若 $F$ 左正合，由 `prop.left-exact-criterion`，$F(a_M)$ 本身就是 $F(d_M^0)$ 的核。两个核的唯一比较 $\eta_M$ 因而可逆。由 `prop.natural-iso-pointwise`，$\eta$ 是自然同构，当然也给出第三条。

> 续见 proofs/imp.left-exact-iff-R0.5.md
