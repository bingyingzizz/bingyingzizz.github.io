# 将赋值比较编码成二值坐标
`imp.adic-spectral` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `thm.tykhonov` Tychonoff 定理 + `def.product-topology` 积拓扑 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-fip` 紧性的有限交判据 + `prop.t0-criteria` T₀ 空间的闭包判据 + `def.spectral-space` 谱空间 + `def.ring-valuation` 交换环上的赋值 + `def.discrete-adic-rational-open` 离散有理开集 → `prop.adic-spectral` 离散 Huber 对的谱是谱空间

把赋值类编码为 $\{0,1\}^{A\times A}$ 中的关系 $a\preceq b$，意为 $|a|\le|b|$。其像恰好满足以下条件：全预序，$0$ 最小且 $0\prec1$，$c\preceq0$ 时对所有 $a$ 都有 $ac\preceq0$，$c\succ0$ 时 $ac\preceq bc\iff a\preceq b$，$a\preceq b$ 时 $a+b\preceq b$，且 $A^+$ 中元素都不超过 $1$。事实上，将严格大于零的元素按双向比较取商，由消去条件，乘两个这样的元素仍严格大于零，且换代表元不改变乘积的类。乘法给出全序可消去交换幺半群。取

> 续见 proofs/imp.adic-spectral.2.md
