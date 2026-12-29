# 化为一阶方程组
`imp.geodesic-existence` · 推出 · strong 边 · 根 `../`

`def.geodesic` 测地线 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `thm.smooth-autonomous-ode` 光滑自治方程的初值问题 + `def.levi-civita-connection` Levi-Civita 联络 + `def.metric-compatible-connection` 保度量联络 → `prop.geodesic-existence` 测地线的局部存在唯一性

**一阶化。** 测地线方程是二阶组 $\ddot x^{k} = -\Gamma^{k}_{ij}(x)\dot x^{i}\dot x^{j}$。令 $u^{k} = \dot x^{k}$，把它写成一阶组
$$\dot x^{k} = u^{k},\qquad \dot u^{k} = -\Gamma^{k}_{ij}(x)u^{i}u^{j}.$$
由 `prop.levi-civita-christoffel-formula`，右端关于 $(x,u)$ 光滑（$\Gamma$ 由光滑的 $g_{ij}$ 与 $g^{ij}$ 表出，因而光滑）。由 `thm.smooth-autonomous-ode`，在初始位置和初速度的一个公共邻域上，一阶组在同一小时间区间内有唯一的解，且联合光滑地依赖时间、初始位置和初速度。用逆图卡还原曲线。重叠处两种坐标解满足同一测地线方程，由局部唯一性

> 续见 proofs/imp.geodesic-existence.2.md
