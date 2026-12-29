# 化为一阶方程组
`imp.geodesic-existence` · 推出 · strong 边 · 根 `../`

`def.geodesic` 测地线 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `thm.smooth-autonomous-ode` 光滑自治方程的初值问题 + `def.levi-civita-connection` Levi-Civita 联络 + `def.metric-compatible-connection` 保度量联络 → `prop.geodesic-existence` 测地线的局部存在唯一性

定义 $\sigma(t) = \gamma_{v}(ct)$：由链式法则 $\dot\sigma(t) = c\dot\gamma_{v}(ct)$、$\ddot\sigma(t) = c^{2}\ddot\gamma_{v}(ct)$，代入方程得
$$\ddot\sigma^{k}+\Gamma^{k}_{ij}(\sigma)\dot\sigma^{i}\dot\sigma^{j} = c^{2}\left(\ddot\gamma_{v}^{k}+\Gamma^{k}_{ij}(\gamma_{v})\dot\gamma_{v}^{i}\dot\gamma_{v}^{j}\right) = 0,$$
且 $\sigma(0) = p$、$\dot\sigma(0) = cv$。由唯一性 $\sigma = \gamma_{cv}$，即 $\gamma_{cv}(t) = \gamma_{v}(ct)$。
**速率恒定。** 解出来的曲线满足 

> 续见 proofs/imp.geodesic-existence.5.md
