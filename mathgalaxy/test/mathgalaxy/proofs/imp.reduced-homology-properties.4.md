# 限制到增广的核，用 $S^0$ 的对换排除自然分裂
`imp.reduced-homology-properties` · 推出 · strong 边 · 根 `../`

`def.reduced-homology` 约化同调 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.point-homology` 一点的奇异同调 → `prop.reduced-homology-properties` 约化同调的函子性

**没有自然的分裂。** 设截面族 $s_X$ 对一切连续映射满足 $f_*s_X=s_Y$。取两点离散空间 $S^0=\{p,q\}$。因 $\Delta^1$ 连通，$S^0$ 中的奇异 $1$-单形都是常值的，边界为零，故 $H_0(S^0)=S_0(S^0)$ 是以 $[p],[q]$ 为基的自由阿贝尔群。交换两点的映射 $\tau$ 满足 $\tau_*s_{S^0}=s_{S^0}$，故 $s_{S^0}(1)=a[p]+a[q]$，其中 $a\in\mathbb Z$。于是 $\bar\varepsilon\,s_{S^0}(1)=2a\ne1$，与 $s_{S^0}$ 是截面矛盾。
