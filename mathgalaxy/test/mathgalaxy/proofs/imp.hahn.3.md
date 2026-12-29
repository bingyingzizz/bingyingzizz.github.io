# 逐次移去负测度的部分，再取正集测度的上确界
`imp.hahn` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `prop.positive-set-closure` 正集的封闭性 → `thm.hahn-decomposition` Hahn 分解定理

**存在性。** 记 $\mathcal P_+$ 为所有正集组成的族，令 $m=\sup_{P\in\mathcal P_+}\nu(P)\in[0,\infty]$。取正集 $P_j$ 使 $\nu(P_j)\to m$，令 $P=\bigcup P_j$，由 `prop.positive-set-closure` 知 $P$ 是正集。$P\setminus P_j$ 是正集的可测子集，故为正集，$\nu(P)=\nu(P_j)+\nu(P\setminus P_j)\ge\nu(P_j)$，所以 $\nu(P)=m$；又 $\nu$ 不取 $+\infty$，故 $m<\infty$。

> 续见 proofs/imp.hahn.4.md
