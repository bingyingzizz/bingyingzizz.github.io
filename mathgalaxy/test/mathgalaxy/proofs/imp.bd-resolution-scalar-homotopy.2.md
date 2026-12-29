# 在有限秩自由群的函子范畴中比较两个提升
`imp.bd-resolution-scalar-homotopy` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne-groups` 阿贝尔群的 Breen–Deligne 消解 + `thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `def.kernel-cokernel` 核与余核 + `prop.natural-composition` 自然变换的复合与大小 → `lem.breen-deligne-scalar-homotopy` 消解上两种数乘的链同伦

类函子 $V$ 有
$$\operatorname{Hom}\left(\mathbb Z[\operatorname{Hom}(\mathbb Z^s,-)],V\right)\cong V(\mathbb Z^s).$$
右边是逐对象取值，保持正合性，因而每个这样的线性化可表函子是投射对象，有限直和也投射（向商对象的同态可在每个直和分量分别提升，按直和泛性质合并）。于是 $F(-)_\bullet\to\iota$ 是这个函子范畴中的投射消解，不是说拓扑斯中的 $F(M)_n$ 必投射。

> 续见 proofs/imp.bd-resolution-scalar-homotopy.3.md
