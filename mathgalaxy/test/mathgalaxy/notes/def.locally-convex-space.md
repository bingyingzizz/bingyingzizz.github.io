# 局部凸空间　`def.locally-convex-space`　·　说明
根 `../`

赋范空间的范数开球都是凸集，故局部凸。对于 $0<p<1$ 的无限维 $\ell^p(\mathbb N)$（见 `def.ell-p-space`），若单位开球内有凸零邻域，则该邻域含某个 $\|x\|_p<\varepsilon$ 的球，因而对某个 $a>0$ 含所有 $ae_j$，其中 $e_j$ 是单位坐标向量；由 `prop.convex-finite-combinations`，其凸包包含 $aN^{-1}\sum_{j=1}^Ne_j$，拟范数为 $aN^{1/p-1}\to\infty$。故单位开球内不存在凸零邻域，这个空间不局部凸。不能把 $p<1$ 本身当成非局部凸的判据。
