# 逐次移去负测度的部分，再取正集测度的上确界
`imp.hahn` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `prop.positive-set-closure` 正集的封闭性 → `thm.hahn-decomposition` Hahn 分解定理

**约定。** 符号测度至多取 $\pm\infty$ 之一。若 $\nu$ 不取 $+\infty$，直接证明；否则对 $-\nu$ 证明，所得 $P,N$ 互换角色。下设 $\nu$ 不取 $+\infty$。

**抽取正集。** 设 $E$ 可测且 $\nu(E)>0$。则 $E$ 含有正集 $B$ 满足 $\nu(B)\ge\nu(E)$。

若 $E$ 是正集，取 $B=E$。否则令 $R_1=E$。在第 $j$ 步，若 $R_j$ 已是正集便停止。否则取最小的正整数 $n_j$，使 $R_j$ 含有可测集 $E_j$ 满足 $\nu(E_j)<-1/n_j$。选定这样的 $E_j$ 后令 $R_{j+1}=R_j\setminus E_j$。

> 续见 proofs/imp.hahn.2.md
