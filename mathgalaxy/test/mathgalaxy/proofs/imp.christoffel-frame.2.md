# 正交标架上的 Koszul 公式
`imp.christoffel-frame` · 推出 · strong 边 · 根 `../`

`prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `def.affine-connection` 仿射联络 → `prop.christoffel-frame` 标架下的联络系数

$$\omega^{1}_{2}(X) = \langle \nabla_{X}e_{2},e_{1}\rangle = \frac{1}{\sqrt{EG}}\langle \nabla_{X}\partial_{v},\partial_{u}\rangle ,$$
因为 $X$ 作用在系数 $1/\sqrt G$ 上那一项与 $\partial_{u}$ 正交。再用 $F = 0$ 得两条：
- $\partial_{v}\langle \partial_{u},\partial_{u}\rangle = 2\langle \nabla_{\partial_{v}}\partial_{u},\partial_{u}\rangle = 2\langle \nabla_{\partial_{u}}\partial_{v},\partial_{u}\rangle$（用无挠 $[\partial_{u},\partial_{v}] = 0$），故 $\langle \nabla_{\partial_{u}}\partial_{v},\partial_{u}\rangle = \frac{E_{v}}{2}$；

> 续见 proofs/imp.christoffel-frame.3.md
