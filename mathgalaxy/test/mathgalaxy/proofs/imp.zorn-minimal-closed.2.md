# Zorn 引理：紧 Hausdorff 满射有极小的闭定义域
`imp.zorn-minimal-closed` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 → `lem.minimal-closed-surjection` 满射的极小闭子集

**链有上界。** 设 $\{S_\alpha\}$ 是 $\mathcal S$ 中一条链，令 $S_*=\bigcap_\alpha S_\alpha$。它是闭集。对任意 $t\in T$，纤维 $F_t=f^{-1}(\{t\})$ 是 $S$ 的非空闭子集，由 `prop.compact-basic-operations` 知它紧。每个
$F_t\cap S_\alpha$
都是 $F_t$ 中的非空闭集。由于 $\{S_\alpha\}$ 是链，有限多个这样的集合中最小的一个包含于其余各个，故这族闭集具有有限交性质。由 $F_t$ 的紧性，
$F_t\cap S_*=\bigcap_\alpha(F_t\cap S_\alpha)\ne\emptyset.$
因此每个 $t\in T$ 都属于 $f(S_*)$，即 $f(S_*)=T$，所以 $S_*\in\mathcal S$。它是反包含序下这条链的上界。空链的上界为 $S$。

> 续见 proofs/imp.zorn-minimal-closed.3.md
