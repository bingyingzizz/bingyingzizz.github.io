# 用邻域及其内的反例点构造网
`imp.net-continuity` · 推出 · strong 边 · 根 `../`

`def.net` 网 + `def.continuous-map` 连续映射 + `def.topological-convergence` 极限（滤子/网） → `prop.net-continuity` 连续性的网判据

若 $f$ 连续且网收敛到 $x$，则 $f(x)$ 的每个开邻域的原像都是 $x$ 的开邻域，网最终落入这个原像，像网便最终落入给定的邻域。反之，若某开集 $V$ 的原像不开，取其中一个非内点 $x$。以所有 $(U,y)$ 为指标，其中 $U$ 是 $x$ 的开邻域，$y\in U\setminus f^{-1}(V)$，按第一分量的反包含排序。任两开邻域之交仍含这样的反例点，故有向。网 $(U,y)\mapsto y$ 收敛到 $x$，其像却始终不在 $V$ 中。
