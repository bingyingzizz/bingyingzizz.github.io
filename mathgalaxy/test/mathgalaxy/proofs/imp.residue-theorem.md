# 挖洞 + 多连通 Cauchy–Goursat $\implies$ 留数定理
`imp.residue-theorem` · 推出 · strong 边 · 根 `../`

`thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `prop.residue-radius-independent` 留数与积分圆周的半径无关 → `thm.residue` 留数定理

**挖洞。** 取 $\varepsilon > 0$ 足够小，使闭圆盘 $\overline{B(z_k, \varepsilon)}$（$k = 1, \cdots, n$）两两不交、且都含在 $\Omega$ 内。令

$$\Omega_\varepsilon := \Omega \setminus \bigcup_{k=1}^{n}\overline{B(z_k, \varepsilon)}.$$

因所有奇点都已挖去，且原边界附近没有奇点，$f$ 在 $\overline{\Omega_\varepsilon}$ 的一个邻域上全纯。

**应用 Cauchy–Goursat 定理。** 对 $\Omega_\varepsilon$ 的全部边界分量使用定理的多连通形式。原有各分量保持区域边界的正向，即外圈逆时针、原有内圈顺时针。新增小圆是内边界，正向为顺时针，故改写成逆时针积分时带负号。于是

> 续见 proofs/imp.residue-theorem.2.md
