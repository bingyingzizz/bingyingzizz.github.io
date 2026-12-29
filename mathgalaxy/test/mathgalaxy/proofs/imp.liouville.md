# 在正交标架中计算协变导数
`imp.liouville` · 推出 · strong 边 · 根 `../`

`def.geodesic-curvature` 测地曲率 + `prop.christoffel-frame` 标架下的联络系数 → `thm.liouville-formula` Liouville 公式

**第一步：曲线在正交标架里的协变导数。** 取 $e_{1} = \partial_{u}/\sqrt E$、$e_{2} = \partial_{v}/\sqrt G$，写 $\dot\gamma = \cos\theta\,e_{1}+\sin\theta\,e_{2}$（$\theta$ 就是与正向 $u$ 坐标线的有向角）。由测地曲率定义中的正向直角旋转 $J$，有 $Je_1=e_2$、$Je_2=-e_1$，于是 $J\dot\gamma = -\sin\theta\,e_{1}+\cos\theta\,e_{2}$。

> 续见 proofs/imp.liouville.2.md
