# 将直和投影到最后一个分量
`imp.noetherian-finite-sum` · 推出 · strong 边 · 根 `../`

`prop.noetherian-module-short-exact` Noether 性与短正合列 + `def.module-constructions` 模的直积、直和与标量限制 + `def.noetherian-module` Noether 模 → `cor.noetherian-finite-sum` Noether 模的有限直和

空直和是零模，只有零子模。设前 $n-1$ 项的直和为 $U$，最后一项为 $V$。按坐标运算，$u\mapsto(u,0)$ 和 $(u,v)\mapsto v$ 都是模同态，前者单射，后者满射，后者的核恰为前者的像。于是
$$0\longrightarrow U\longrightarrow U\oplus V\longrightarrow V\longrightarrow0$$
是短正合列。由归纳假设 $U$ 是 Noether 模，$V$ 也满足条件，故由短正合列判据，中间的直和也是 Noether 模。

在可数直和中，令 $U_n$ 为第 $n$ 个坐标之后各坐标都为零的子模。取 $0\ne x\in N$，仅在第 $n+1$ 个坐标放入 $x$，就得到 $U_{n+1}$ 中不属于 $U_n$ 的元素。因此子模升链 $U_1\subset U_2\subset\cdots$ 永不稳定。
