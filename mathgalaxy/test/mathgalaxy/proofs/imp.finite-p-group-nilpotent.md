# 上中心列到达全群前，每一步子群的阶至少变为原来的 p 倍
`imp.finite-p-group-nilpotent` · 推出 · strong 边 · 根 `../`

`prop.central-series-test` 上下中心列判据 + `cor.p-group-center` 非平凡有限 p 群的中心非平凡 + `thm.lagrange` Lagrange 定理 + `thm.fundamental-arithmetic` 算术基本定理 → `prop.finite-p-group-nilpotent` 有限 p 群是幂零群

考虑上中心列 $Z_0=\{e\}\le Z_1\le\cdots$。若 $Z_i\ne G$，则由 Lagrange 定理及素因数分解的唯一性，商群 $G/Z_i$ 是非平凡有限 $p$-群。由中心非平凡定理，商群的中心至少有 $p$ 个元素。这些元素恰是 $Z_{i+1}$ 中的元素所代表的不同 $Z_i$ 陪集，故
$$[Z_{i+1}:Z_i]=|Z(G/Z_i)|\ge p.$$
因此在达到 $G$ 之前，每一步子群的阶至少乘以 $p$。若 $n=0$，则 $Z_0=G$。一般地，群阶只有 $p^n$，故至多 $n$ 步就达到 $G$。由上下中心列判据得到结论。
