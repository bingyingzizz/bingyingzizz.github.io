# 最大秩在邻域内保持，再用常秩定理
`imp.immersion-local-form` · 推出 · strong 边 · 根 `../`

`def.manifold-immersion` 流形间的浸入与淹没 + `cor.rank-theorem` 常秩定理 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.immersion-local-form` 浸入与淹没的局部标准形

取 $p$ 与 $F(p)$ 附近的图卡 $(U,\varphi)$、$(V,\psi)$，使 $F(U)\subseteq V$。记局部表示为 $f=\psi\circ F\circ\varphi^{-1}$，$a=\varphi(p)$。由 `prop.differential-chain-rule`，$\mathrm dF_p$ 在坐标基下的矩阵就是 $Df(a)$。

**秩在 $a$ 附近恒定。** 若 $\mathrm dF_p$ 是单射，令 $r=n$。若它是满射，令 $r=m$。此时 $Df(a)$ 有一个 $r$ 阶子式非零，（$r=0$ 时取空子式为 $1$），而子式是 $x$ 的连续函数，所以它在 $a$ 附近仍非零，$\operatorname{rank}Df(x)\ge r$。另一方面，$Df(x)$ 是 $m\times n$ 矩阵，秩不超过 $\min(m,n)=r$。因此 $Df$ 的秩在 $a$ 附近恒等于 $r$。

> 续见 proofs/imp.immersion-local-form.2.md
