# 曲面面积元的 Gram 公式与换卡律　`prop.surface-area-change`
曲面面积元的 Gram 公式与换卡律
layer 31 · 命题 · 曲面论 · 微分几何
[在星图里打开](../#n=prop.surface-area-change)　·　[节点索引](../index.md)

所属主题 · [面积元](./def.area-element.md)

正则参数曲面 $r$ 的第一基本形式矩阵为 $g$，则 $\|r_u\times r_v\|=\sqrt{\det g}$。若 $h:V\to U$ 是两个开参数域之间的双射，且 $h$ 与 $h^{-1}$ 都是 $C^2$ 映射，令 $\tilde r=r\circ h$，则换参数后，面积密度的系数乘 $|\det Dh|$，由参数顺序给出的单位法向乘 $\operatorname{sgn}\det Dh$（右侧各量先与 $h$ 复合，$Dh$ 为换参数映射的欧氏全微分）。与参数定向相容的正交单位余标架满足 $\omega^1\wedge\omega^2=\sqrt{\det g}\,\mathrm du\wedge\mathrm dv$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.surface-area-change.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.surface-area-change.5.md)

refs: do Carmo, Differential Geometry of Curves and Surfaces, §2-6, pp. 97–98

引用：`prop.surface-area-change`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
