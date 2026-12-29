# 由乘积法则得到导子，再展开交换子并消去混合二阶导数
`imp.mf-bracket-properties` · 推出 · strong 边 · 根 `../`

`def.lie-bracket` Lie 括号 + `def.vector-field` 向量场 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.mixed-partials` 混合偏导相等 → `prop.lie-bracket-coordinate` Lie 括号的坐标公式

这个等式对每个 $f\in C^\infty(M)$ 在卡内各点成立，两边都是该点的切向量对 $f$ 的作用。由 `prop.tangent-space-coordinates`，切向量由它给出的点导子唯一确定，故得所求的坐标公式。

**Leibniz 律。** 对光滑函数 $h$，
$$[X,fY]h = X\bigl(f\,Yh\bigr) - f\,Y(Xh) = (Xf)(Yh) + f\,X(Yh) - f\,Y(Xh) = (Xf)(Yh) + f\,[X,Y]h,$$
即 $[X,fY] = (Xf)Y + f[X,Y]$。交换子按定义反称，所以 $[fX,Y]=f[X,Y]-(Yf)X$。把 $Y$ 换成 $gY$，再用前一式，
$$[fX,gY]=f\,[X,gY]-g(Yf)X=fg\,[X,Y]+f(Xg)\,Y-g(Yf)\,X.$$
∎
