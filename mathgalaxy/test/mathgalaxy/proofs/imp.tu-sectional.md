# 反称性 $\implies$ 截面曲率与基的选取无关
`imp.tu-sectional` · 推出 · strong 边 · 根 `../`

`def.sectional-curvature` 截面曲率 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.gauss-curvature` Gauss 曲率 → `prop.sectional-curvature-invariance` 截面曲率的良定义性与逐点常曲率公式

**无关性。** 设 $X' = aX+bY$、$Y' = cX+dY$，$\Delta := ad-bc\ne0$。

由 $R$ 的多重线性与对前两变元的反称性，$R(X',Y') = \Delta\,R(X,Y)$；

再用 $\langle R(X,Y)X,X\rangle = \langle R(X,Y)Y,Y\rangle = 0$（对后两变元反称）得

$$\langle R(X',Y')Y',X'\rangle = \Delta^{2}\langle R(X,Y)Y,X\rangle .$$

分母是 Gram 行列式 $\langle X',X'\rangle\langle Y',Y'\rangle-\langle X',Y'\rangle^{2}$，它同样乘 $\Delta^{2}$。原来的分母等于 $\|X\|^2$ 乘以 $Y$ 在 $X^\perp$ 上投影的长度平方。两向量线性无关，故分母严格为正，比值有定义且不变。

> 续见 proofs/imp.tu-sectional.2.md
