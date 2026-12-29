# 从增广构造自然比较，用核的泛性质判定可逆性
`imp.left-exact-iff-R0` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.kernel-cokernel` 核与余核 + `prop.injective-resolution-lift` 内射消解之间的提升 + `prop.right-derived-construction` 右导出函子的良定义性 + `prop.left-exact-criterion` 左正合性的判据 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 → `prop.left-exact-iff-R0` 左正合性与 R⁰

**验证自然性。** 给定 $f:M\to N$，由 `prop.injective-resolution-lift` 取提升 $u:I_M^\bullet\to I_N^\bullet$。这里两消解的零次上同调就是零次核，没有来自负一次的边界，故提升在零次上同调上的等式给出 $u^0a_M=a_N f$。由 `prop.right-derived-construction`，$R^0F(f)$ 是 $F(u^0)$ 在核上诱导的态射。于是
$$\begin{aligned}
k_N R^0F(f)\eta_M&=F(u^0)k_M\eta_M\\
&=F(u^0a_M)=F(a_N f)=k_N\eta_N F(f).
\end{aligned}$$
消去单态射 $k_N$ 即得自然性。提

> 续见 proofs/imp.left-exact-iff-R0.3.md
