# Schwarz 引理 + 圆盘自同构 $\implies$ Schwarz–Pick 定理
`imp.schwarz-pick` · 推出 · strong 边 · 根 `../`

`lem.schwarz` Schwarz 引理 + `prop.disk-automorphisms` 单位圆盘的全纯自同构 → `thm.schwarz-pick` Schwarz–Pick 定理

$$F'(0) = \varphi_{f(z_0)}'(f(z_0))\cdot f'(z_0)\cdot \frac{1}{\varphi_{z_0}'(z_0)}.$$

同一命题给出 $\varphi_a'(w) = \dfrac{1 - |a|^2}{(1 - \overline{a}\, w)^2}$，故 $\varphi_a'(a) = \dfrac{1}{1 - |a|^2}$。代入得

$$F'(0) = \frac{f'(z_0)(1 - |z_0|^2)}{1 - |f(z_0)|^2}.$$

由 $|F'(0)| \le 1$ 即得微分形式。

**第五步：等号。** 两点不同时两点式取等或导数式取等 $\implies$ $F$ 是旋转（Schwarz 引理的 (3)）$\implies$ $f = \varphi_{f(z_0)}^{-1} \circ F \circ \varphi_{z_0}$ 是 $\mathbb{D}$ 的三个双全纯自映射的复合，由 `prop.disk-automorphisms`，它是分式线性自同构。

> 续见 proofs/imp.schwarz-pick.3.md
