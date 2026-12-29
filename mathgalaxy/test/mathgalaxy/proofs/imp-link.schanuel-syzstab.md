# 先加直和项，再用比较引理
`imp-link.schanuel-syzstab` · 推出 · strong 边 · 根 `../`

`lem.schanuel` 合冲比较引理 + `def.syzygy` 合冲 + `def.projective-object` 投射 / 内射对象 → `prop.syzygy-stability` 合冲的稳定性

对 $n$ 归纳。$n = 0$：$M \cong M$。设 $\Omega^{n}M \oplus F \cong \Omega_{1}^{n}M \oplus F_{1}$，$F, F_{1}$ 投射。两条消解给出短正合列
$$0 \to \Omega^{n+1}M \to P_{n} \to \Omega^{n}M \to 0, \qquad 0 \to \Omega_{1}^{n+1}M \to Q_{n} \to \Omega_{1}^{n}M \to 0.$$
分别直和上 $F$ 与 $F_{1}$（加在中间项与右端项上，核不变）：
$$0 \to \Omega^{n+1}M \to P_{n} \oplus F \to \Omega^{n}M \oplus F \to 0, \qquad 0 \to \Omega_{1}^{n+1}M \to Q_{n} \oplus F_{1} \to \Omega_{1}^{n}M \oplus F_{1} \to 0.$$
两个右端项经归纳假设认同。两个投射模的直和仍投射，因为沿满射的提升可分别在两个直和项上选取，再合成直和上的映射。由 `lem.schanuel` 得


> 续见 proofs/imp-link.schanuel-syzstab.2.md
