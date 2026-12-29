# 维数转移与一阶扩张分裂
`imp-link.dimshift-pdvan` · 推出 · strong 边 · 根 `../`

`prop.dimension-shift` 维数转移 + `thm.ext1-extensions` 一阶扩展的分类 + `thm.ext-balanced` 扩展群的双边算法 + `prop.projective-module-summand` 投射模的直和项判据 + `thm.mod-enough-projectives` 足够多投射对象 + `def.projective-dimension` 投射维数 + `def.syzygy` 合冲 → `prop.pd-vanishing` 投射维数与消失

由`thm.ext-balanced`，长度至多 $n$ 的投射消解经 Hom 产生在 $k>n$ 时为零的项，故 $(1)\implies(3)$。$(3)\implies(4)$ 是取 $k=n+1$。由`thm.mod-enough-projectives`，可任取 $M$ 的投射消解，令 $\Omega^0 M=M$，并以 $\Omega^{i+1}M$ 表示相应的核。若 (4) 成立，在反环上对左模连续应用 `prop.dimension-shift` 共 $n$ 次（$n=0$ 时不移位）得 $\operatorname{Ext}^1(\Omega^nM,N)=0$ 对所有 $N$ 成立。于是任取到 $\Omega^n M$ 的自由模满射，令 $N$ 为其核，由`thm.ext1-extensions`，相应扩张类为零，故满射分裂。其目标是自由模直和项，由

> 续见 proofs/imp-link.dimshift-pdvan.2.md
