# Zorn 引理：紧 Hausdorff 满射有极小的闭定义域
`imp.zorn-minimal-closed` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.compact-fip` 紧性的有限交判据 + `prop.compact-basic-operations` 紧性的基本操作 → `lem.minimal-closed-surjection` 满射的极小闭子集

设 $f:S\to T$ 是紧 Hausdorff 空间之间的连续满射。令 $\mathcal S$ 为所有满足 $f(S')=T$ 的闭子集 $S'\subseteq S$ 组成的集合，按反包含排序，即 $S'\preceq S''\iff S'\supseteq S''$。这样偏序中的极大元就是包含意义下极小的闭满射子集。

> 续见 proofs/imp.zorn-minimal-closed.2.md
