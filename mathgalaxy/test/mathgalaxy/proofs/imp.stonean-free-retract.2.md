# 先在离散稠密子集上求闭包，再沿收缩拉回
`imp.stonean-free-retract` · 推出 · strong 边 · 根 `../`

`def.stonean-space` Stonean 空间 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间

**一般情形。** 对开集 $V\subseteq S$，有
$$\overline V=i^{-1}\bigl(\overline{p^{-1}(V)}\bigr).$$
右边是闭集。若 $v\in V$，则 $p(i(v))=v\in V$，故 $i(v)\in p^{-1}(V)$，所以右边含 $V$，因而含 $\overline V$。反过来，$p^{-1}(\overline V)$ 是含 $p^{-1}(V)$ 的闭集，故 $\overline{p^{-1}(V)}\subseteq p^{-1}(\overline V)$，再由 $pi=1_S$ 得到右边含于 $\overline V$。

$p^{-1}(V)$ 在 $\beta D$ 中开，由自由情形它的闭包开，所以 $\overline V$ 作为它在 $i$ 下的原像也开。故 $S$ 是 Stonean 空间。
