# 将赋值比较编码成二值坐标
`imp.adic-spectral` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `thm.tykhonov` Tychonoff 定理 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-fip` 紧性的有限交判据 + `prop.t0-criteria` T₀ 空间的闭包判据 + `def.spectral-space` 谱空间 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.adic-spectral` 离散 Huber 对的谱是谱空间

例如零值吸收律失效，只需查看固定的 $c$ 与 $ac$ 各自同零的比较。每条条件的违反都只涉及有限坐标，所以像在离散二点空间的积中闭，由 Tychonoff 定理知紧。有理开集只规定有限坐标，因而在这种较细拓扑中开闭，故在原拓扑中拟紧，包括整个空间。两有理开集相交时将分母相乘，各自分子乘另一分母即可。由 $|b|\ne0$ 与 $|a|\le|b|\ne0$ 的真值可恢复所有比较，故为 $T_0$。

> 续见 proofs/imp.adic-spectral.4.md
