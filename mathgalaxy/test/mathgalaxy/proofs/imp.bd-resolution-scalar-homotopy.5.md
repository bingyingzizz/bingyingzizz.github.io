# 在有限秩自由群的函子范畴中比较两个提升
`imp.bd-resolution-scalar-homotopy` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne-groups` 阿贝尔群的 Breen–Deligne 消解 + `thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `def.kernel-cokernel` 核与余核 + `prop.natural-composition` 自然变换的复合与大小 → `lem.breen-deligne-scalar-homotopy` 消解上两种数乘的链同伦

**通用化。** 对有限幂 $s,t$，上述 Yoneda 双射给出自然变换 $P\mapsto\mathbb Z[P^s]$ 到 $P\mapsto\mathbb Z[P^t]$ 的群等于 $\mathbb Z[(\mathbb Z^s)^t]$。它是整数矩阵集合上的自由阿贝尔群；每个元素为有限整线性组合，复合按矩阵复合与双线性展开。由于 $F_n$ 各项是有限直和，每个 $h_n$ 各分量亦是这样的有限组合。同伦等式在通用元组（$P=\mathbb Z^s$ 的标准基）检验，故对应每个矩阵的净系数均为零。对任意 Grothendieck 拓扑斯的内部阿贝尔群 $M$，按照 

> 续见 proofs/imp.bd-resolution-scalar-homotopy.6.md
