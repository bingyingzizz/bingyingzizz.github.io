# 商映射是核对的余等化子；满态射用 $[0,1]$ 与 Urysohn 函数检验
`imp.chaus-quotient-equiv` · 推出 · strong 边 · 根 `../`

`prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `def.regular-epi` 正则满态射 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.open-or-closed-surjection-quotient` 开或闭的连续满射是商映射 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 → `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法

**(3) $\implies$ (4)。** 设 $\pi$ 是 $\mathbf{CHaus}$ 中的满态射。由 `prop.compact-hausdorff-closed-map`，$\pi(S)$ 在 $T$ 中闭。假设有 $y\in T\setminus\pi(S)$。由 `prop.compact-hausdorff-normal`，$T$ 正规，故由 `lem.urysohn` 取连续函数 $f:T\to[0,1]$，使 $f|_{\pi(S)}=0$、$f(y)=1$。令 $g\equiv0$。$[0,1]\in\mathbf{CHaus}$，$f\pi=g\pi$ 但 $f\ne g$，与 $\pi$ 是满态射矛盾。故 $\pi$ 满射。

> 续见 proofs/imp.chaus-quotient-equiv.5.md
