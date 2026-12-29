# 用终拓扑、小测试族与余锥泛性质比较
`imp.cg-equivalent-conditions` · 推出 · strong 边 · 根 `../`

`def.compactly-generated` 紧生成空间 + `def.quotient-topology` 商拓扑 + `def.locally-compact-space` 局部紧空间 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.cg-equivalent-conditions` 紧生成空间的等价刻画

$q:Z\to X$ 为局部紧 Hausdorff 空间的商映射，且 $U$ 满足 (4) 的原像检验，则对 $z\in q^{-1}U$ 按 `def.locally-compact-space` 取紧邻域 $K$。由探针 $q|_K$ 知 $K\cap q^{-1}U$ 在 $K$ 中开，与 $K$ 的内部相交便得 $z$ 在 $q^{-1}U$ 中的开邻域。由商拓扑 $U$ 开。必要性由连续性直接得到。
**(4) 推出 (2)。** 由 `ax.choice` 为每个非开子集 $U\subseteq X$ 选一个使 $f^{-1}U$ 非开的探针，再为每个点加入相应单点探针。下标来自幂集与点集，属于原宇宙；由宇宙对小指标并的封闭性，所选定义域的不交并也在原宇

> 续见 proofs/imp.cg-equivalent-conditions.3.md
