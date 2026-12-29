# 在映射锥中逐行或逐列消元
`imp.bicomplex-total-comparison` · 推出 · strong 边 · 根 `../`

`prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `def.bicomplex` 双复形 + `def.mapping-cone` 映射锥 → `lem.bicomplex-total-comparison` 第一象限双复形的比较

水平微分把 $p$ 增加一，所以 $D^2$ 的两项混合微分相消。两条结论都用 `prop.quasi-iso-cone-acyclic`，只须证明相应的 `def.mapping-cone` 无环。

**正合增广。** 把 $A^q$ 放在 $p=-1$ 列。此列的竖直微分是 $-d_A$，水平微分为增广，所以增广后的总复形正是 $A\to\operatorname{Tot}B$ 的映射锥。取总次数 $n$ 的闭元，从非零分量中最小的 $q$ 开始。因为没有更小的 $q$，该分量水平闭。行正合性给出左边一项的原像，减去此原像的总微分即可消去该分量，新增的分量只可能在 $q+1$ 行。若已到最左列，增广单射直接迫使该分量为零。由于 $0\le q\le n+1$，有限步后闭元化为零。

> 续见 proofs/imp.bicomplex-total-comparison.2.md
