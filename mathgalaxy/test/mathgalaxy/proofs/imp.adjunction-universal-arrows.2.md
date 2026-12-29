# 由泛箭头的唯一分解定义函子
`imp.adjunction-universal-arrows` · 推出 · strong 边 · 根 `../`

`def.universal-arrow` 泛箭头 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.adjunction-unit` 单位与余单位 → `prop.adjunction-universal-arrows` 泛箭头与伴随

**第 2 条。** 对 $x:X\to X'$，$\eta$ 的自然性要求
$$G(F(x))\,\eta_X=\eta_{X'}\,x.$$
把 $(L_X,\eta_X)$ 的泛性质用于右端，满足此式的 $F(x):L_X\to L_{X'}$ 存在且唯一，所以 $F$ 至多有一个。这样定义的 $F$ 是函子：$1_{L_X}$ 满足 $x=1_X$ 时的等式。对 $x':X'\to X''$ 有
$$G\bigl(F(x')F(x)\bigr)\eta_X=G(F(x'))\,\eta_{X'}\,x=\eta_{X''}\,x'x,$$
由唯一性得 $F(x')F(x)=F(x'x)$。

> 续见 proofs/imp.adjunction-universal-arrows.3.md
