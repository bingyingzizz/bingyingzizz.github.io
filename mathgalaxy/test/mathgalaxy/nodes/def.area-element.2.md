# 面积元　`def.area-element`　·　续页（第 2 页）
[在星图里打开](../#n=def.area-element)　·　第 1 页 [nodes/def.area-element.md](./def.area-element.md)

## 陈述（续）
**在做什么**：给曲面装一把量面积的尺 —— 把参数域里的小矩形映成切平面上的小平行四边形，用它的面积当权重。

设 $r : U\to\mathbb{R}^{3}$ 是正则参数曲面，$g_{ij} = \langle r_{i},r_{j}\rangle$ 是第一基本形式的矩阵（$r_{1} = r_{u}$、$r_{2} = r_{v}$）。**面积元**是

$$\mathrm dA:=\lVert r_u\times r_v\rVert\,|\mathrm du\,\mathrm dv|.$$
这里 $\mathrm dA$ 是正密度。可测参数域 $D\subseteq U$ 的参数面积为 $\int_D\mathrm dA$，按参数覆盖的重数计数。选定参数定向后，对应面积形式为 $\lVert r_u\times r_v\rVert\,\mathrm du\wedge\mathrm dv$。

> 续见 [nodes/def.area-element.3.md](./def.area-element.3.md)
