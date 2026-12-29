# 化为一阶方程组
`imp.geodesic-existence` · 推出 · strong 边 · 根 `../`

`def.geodesic` 测地线 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `thm.smooth-autonomous-ode` 光滑自治方程的初值问题 + `def.levi-civita-connection` Levi-Civita 联络 + `def.metric-compatible-connection` 保度量联络 → `prop.geodesic-existence` 测地线的局部存在唯一性

$\nabla_{\dot\gamma}\dot\gamma = 0$，正是测地线。由 `def.levi-civita-connection`，该联络保度量。在坐标标架中，把 `def.metric-compatible-connection` 的恒等式用于每对基向量，再沿曲线对速度分量用乘积法则，得到 $\frac{\mathrm{d}}{\mathrm{d}s}\langle \dot\gamma,\dot\gamma\rangle = 2\langle \nabla_{\dot\gamma}\dot\gamma,\dot\gamma\rangle = 0$，故速率恒为初速度的模。初速度为零时，由唯一性得到常值曲线。将所有同一初值的局部解在公共定义区间上拼合，得到唯一极大解；这些含零的开区间的并仍为开区间。

> 续见 proofs/imp.geodesic-existence.6.md
