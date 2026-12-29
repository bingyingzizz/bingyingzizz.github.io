# 逐次移去负测度的部分，再取正集测度的上确界
`imp.hahn` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `prop.positive-set-closure` 正集的封闭性 → `thm.hahn-decomposition` Hahn 分解定理

令 $N=X\setminus P$。若 $N$ 不是负集，有可测集 $E\subseteq N$ 使 $\nu(E)>0$（$\nu(E)<\infty$）。由上一步取正集 $B\subseteq E$，$\nu(B)>0$。则 $P\cup B$ 是正集（不交并），$\nu(P\cup B)=m+\nu(B)>m$，与 $m$ 的定义矛盾。故 $N$ 是负集，$X=P\sqcup N$ 为所求。

> 续见 proofs/imp.hahn.5.md
