# 保极限给出左正合，紧提升给出覆盖意义下的满
`def-dep.exacttopo-abtopabcond` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界 + `prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.sheaf-epi-criterion` 满态射的局部判据 + `ax.choice` 选择公理 → `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性

**核。** 由子空间拓扑的假设，$u$ 给出拓扑阿贝尔群中的核。凝聚态化由 `prop.abtop-to-abcond` 保持极限，所以 $\underline{M'}\cong\ker\underline v$。

**局部提升。** 给定界内紧 Hausdorff 空间 $S$ 和连续映射 $f:S\to M''$。由 `prop.weak-hausdorff-basic`，$f(S)$ 紧且 Hausdorff。依假设取紧 Hausdorff 子空间 $K\subseteq M$ 使 $f(S)\subseteq v(K)$。同理 $v(K)$ 也 Hausdorff。

> 续见 proofs/def-dep.exacttopo-abtopabcond.2.md
