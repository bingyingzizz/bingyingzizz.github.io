# 在有限秩自由群的函子范畴中比较两个提升
`imp.bd-resolution-scalar-homotopy` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne-groups` 阿贝尔群的 Breen–Deligne 消解 + `thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `def.kernel-cokernel` 核与余核 + `prop.natural-composition` 自然变换的复合与大小 → `lem.breen-deligne-scalar-homotopy` 消解上两种数乘的链同伦

先在普通阿贝尔群中限制到有限秩自由群的一个小骨架 $\mathrm{Latt}$。由 `prop.natural-composition`，考虑 $\mathbf{Ab}$ 值协变函子所成的范畴 $\mathrm{Fun}(\mathrm{Latt},\mathbf{Ab})$（态射为自然变换）。其核、余核由逐对象的核、余核组成，因自然性诱导限制态射；故是阿贝尔范畴，正合性逐对象检验。令 $\iota:P\mapsto P$。由 `thm.breen-deligne-groups`，$F(P)_\bullet\to P$ 逐对象正合，且每项是有限个 $P\mapsto\mathbb Z[P^s]$ 的直和。由自由群泛性质与 `lem.yoneda`，对任意此

> 续见 proofs/imp.bd-resolution-scalar-homotopy.2.md
