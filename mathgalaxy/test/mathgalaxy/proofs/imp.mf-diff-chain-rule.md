# 在坐标中对代表曲线求导，再复合像曲线
`imp.mf-diff-chain-rule` · 推出 · strong 边 · 根 `../`

`def.differential-map` 切映射 + `def.smooth-map` 光滑映射 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `def.jacobian` Jacobi 矩阵 + `thm.chain-rule-multi` 多元链式法则 + `prop.smooth-map-local-composition` 光滑映射的局部判据与复合 → `prop.differential-chain-rule` 切映射的链式法则

缩小源图卡使 $F(U)\subseteq V$。记 $x=\varphi(p)$，$\widehat F=\psi\circ F\circ\varphi^{-1}$。由光滑映射的定义，$\widehat F$ 在 $x$ 附近光滑。

对 $v=[\gamma]\in T_pN$，令 $\xi=(\varphi\circ\gamma)'(0)$。由多元链式法则，
$$(\psi\circ F\circ\gamma)'(0)=D\widehat F(x)\,\xi.$$
右侧仅依赖于 $\xi$，因此相切的曲线有相切的像。换卡时坐标速度由转移映射的导数变换，速度相等性不变。由 `prop.tangent-space-coordinates`，源和目标的坐标速度映射都是线性同构，故上式也证明 $\mathrm dF_p$ 线性。

> 续见 proofs/imp.mf-diff-chain-rule.2.md
