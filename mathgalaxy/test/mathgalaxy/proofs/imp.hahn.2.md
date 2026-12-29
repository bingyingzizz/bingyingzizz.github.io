# 逐次移去负测度的部分，再取正集测度的上确界
`imp.hahn` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `prop.positive-set-closure` 正集的封闭性 → `thm.hahn-decomposition` Hahn 分解定理

令 $B=E\setminus\bigcup E_j$。移去的集合两两不交，由可数可加性，$\nu(E)=\nu(B)+\sum_j\nu(E_j)$。左端有限，右端各项都不可能是正无穷，且级数各项为负。因此 $\nu(B)$ 有限，级数绝对收敛，且 $\nu(B)=\nu(E)+\sum_j|\nu(E_j)|\ge\nu(E)$。

若过程终止，$B$ 就是最后的正集。否则 $\nu(E_j)\to0$，故 $n_j\to\infty$。若有可测集 $F\subseteq B$ 满足 $\nu(F)<0$，取正整数 $m$ 使 $\nu(F)<-1/m$。每个 $R_j$ 都包含 $F$，由最小性有 $n_j\le m$，矛盾。因此 $B$ 是正集。

> 续见 proofs/imp.hahn.3.md
