# 在坐标中展开，并用括号对坐标函数的作用整理
`imp.exterior-derivative-one-form` · 推出 · strong 边 · 根 `../`

`prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `def.lie-bracket` Lie 括号 + `prop.lie-bracket-coordinate` Lie 括号的坐标公式 → `prop.exterior-derivative-one-form` 一形式外微分的括号公式

等式两边在一点的值只涉及该点附近的数据，故可在一张卡中验证。写 $\theta=\sum_ia_i\,\mathrm dx^i$，并记 $X^i=Xx^i$、$Y^i=Yx^i$。由 `prop.exterior-derivative-manifold`，$\mathrm d\theta=\sum_i\mathrm da_i\wedge\mathrm dx^i$，所以
$$\mathrm d\theta(X,Y)=\sum_i\bigl((Xa_i)Y^i-(Ya_i)X^i\bigr).$$
另一方面，$\theta(Y)=\sum_ia_iY^i$，$\theta(X)=\sum_ia_iX^i$。分别求导并相减，
$$X(\theta(Y))-Y(\theta(X))=\sum_i\bigl((Xa_i)Y^i-(Ya_i)X^i\bigr)+\sum_ia_i\bigl(XY^i-YX^i\bigr).$$
由 `prop.lie-bracket-coordinate`，$[X,Y]$ 是向量场，第 $i$ 个分量为 $[X,Y]x^i=X(Yx^i)-Y(Xx^i)=XY^i-YX^i$，故最后的和等于 

> 续见 proofs/imp.exterior-derivative-one-form.2.md
