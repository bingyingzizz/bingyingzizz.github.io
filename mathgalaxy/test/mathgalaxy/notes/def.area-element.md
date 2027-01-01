# 面积元　`def.area-element`　·　说明
根 `../`

圆柱参数化 $r(u,v)=(\cos u,\sin u,v)$ 在 $(0,4\pi)\times(0,1)$ 上的参数面积是 $4\pi$，几何面积是 $2\pi$。换卡规律见 `prop.surface-area-change`。

**与一般体积密度的关系。** 叉积的 Gram 恒等式给出
$$\|r_u\times r_v\|^2=EG-F^2=\det(g_{ij}).$$
正则性使右端为正。开集上的面积密度因此就是诱导度量的密度公式，不要求给曲面选定定向；在光滑正则浸入的情形，这是 `def.submanifold-volume` 与 `def.volume-density` 的二维特例。原定义还允许 $C^2$ 参数曲面，其诱导度量至少为 $C^1$，上式仍直接成立。只有选定定向且使用相容定向的参数卡时，带符号的面积形式才是 `prop.riemannian-volume-form` 的二维光滑特例；参数面积仍按覆盖重数计，不自动等于像集的几何面积。
