# 在顶点表开头添上最小顶点，构造收缩同伦
`imp.simplex-chain-contraction` · 推出 · strong 边 · 根 `../`

`def.simplicial-boundary` 边缘算子 + `def.chain-group` 链群 + `def.simplicial-homology` 单纯同调群 → `prop.simplex-chain-contraction` 单形的增广链复形可缩

记 $v$ 为最小顶点，次数 $-1$ 的群为 $\mathbb Z$，零次边缘取为 $\varepsilon$。有向棱的边缘是终点减起点，系数之和为零，故 $\varepsilon\partial_1=0$，增广后仍是链复形。

由 `def.chain-group`，只需在单形上规定同态。令 $h(1)=[v]$。若单形 $\sigma$ 不含 $v$，令 $h\sigma=[v,\sigma]$，即在递增的顶点表开头加上 $v$。若 $\sigma$ 含 $v$，令 $h\sigma=0$。因为 $K$ 含有 $V$ 的全部非空子集，$[v,\sigma]$ 仍是 $K$ 的单形。下面验证 $\partial h+h\partial=1$。

次数 $-1$ 时，$\varepsilon h(1)=\varepsilon[v]=1$。零次时，$h\varepsilon[w]=[v]$。若 $w\ne v$，则 $\partial h[w]=[w]-[v]$；若 $w=v$，则 $h[v]=0$。两种情形之和都是 $[w]$。

> 续见 proofs/imp.simplex-chain-contraction.2.md
