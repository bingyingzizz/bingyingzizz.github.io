# 从增广构造自然比较，用核的泛性质判定可逆性
`imp.left-exact-iff-R0` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.kernel-cokernel` 核与余核 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.left-exact-criterion` 左正合性的判据 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 → `prop.left-exact-iff-R0` 左正合性与 R⁰

**对偶。** 对 $F^{\mathrm{op}}:\mathcal A^{\mathrm{op}}\to\mathcal B^{\mathrm{op}}$ 应用上述结论。投射消解 $P_1\to P_0\to M\to0$ 的开头在反范畴中变为内射消解的开头，核变为余核。比较态射反向后就是由 $F(P_0)\to F(M)$ 诱导的 $L_0F(M)=\operatorname{coker}(F(P_1)\to F(P_0))\to F(M)$，左正合也相应变为右正合。
