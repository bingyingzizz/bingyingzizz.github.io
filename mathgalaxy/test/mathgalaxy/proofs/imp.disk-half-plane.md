# 用 Cayley 变换连接两个标准区域
`imp.disk-half-plane` · 推出 · strong 边 · 根 `../`

`prop.mobius-group` 分式线性变换成群 + `prop.mobius-biholomorphic` 分式线性变换的球面全纯性 → `cor.disk-half-plane` 圆盘与半平面的分式线性等价

平移和缩放把任意开圆盘送到单位圆盘。平移和旋转把任意开半平面送到上半平面。连接这两个标准区域，取
$$C(z)=\frac{z-i}{z+i},\qquad C^{-1}(w)=i\frac{1+w}{1-w}.$$
因为 $|z+i|^2-|z-i|^2=4\operatorname{Im}z$，对有限的 $z\ne-i$，$|C(z)|<1$ 等价于 $\operatorname{Im}z>0$，$|C(z)|=1$ 等价于 $z$ 为实数。单位圆盘中的点，以及单位圆周上除 $1$ 以外的点，代入逆式都得到有限的原像。由上述等价，前者的原像在上半平面，后者的原像在实轴。又 $C(\infty)=1$，故 $C$ 将上半平面映满单位圆盘，将实轴连同无穷远点映满单位圆周。

> 续见 proofs/imp.disk-half-plane.2.md
