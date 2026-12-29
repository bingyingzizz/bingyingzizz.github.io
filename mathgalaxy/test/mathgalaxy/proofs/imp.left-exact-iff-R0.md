# 从增广构造自然比较，用核的泛性质判定可逆性
`imp.left-exact-iff-R0` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.kernel-cokernel` 核与余核 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.left-exact-criterion` 左正合性的判据 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 → `prop.left-exact-iff-R0` 左正合性与 R⁰

**构造比较态射。** 对每个 $M$ 取从零次开始的内射消解
$$0\to M\xrightarrow{a_M}I_M^0\xrightarrow{d_M^0}I_M^1\to\cdots.$$
这样的消解可由依次把对象及其后续余核嵌入内射对象得到。由 `def.right-derived-functor`，负一次项为零，故
$$R^0F(M)=\ker F(d_M^0),\qquad k_M:R^0F(M)\hookrightarrow F(I_M^0).$$
因 $F(d_M^0)F(a_M)=F(0)=0$，由 `def.kernel-cokernel` 有唯一态射 $\eta_M:F(M)\to R^0F(M)$ 满足 $k_M\eta_M=F(a_M)$。

> 续见 proofs/imp.left-exact-iff-R0.2.md
