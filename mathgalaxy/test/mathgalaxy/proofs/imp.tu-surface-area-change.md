# 展开换参后的叉积与余标架行列式
`imp.tu-surface-area-change` · 推出 · strong 边 · 根 `../`

`def.area-element` 面积元 + `def.first-fundamental-form` 第一基本形式 + `prop.cross-product-laws` 叉积的运算律 + `thm.chain-rule-multi` 多元链式法则 → `prop.surface-area-change` 曲面面积元的 Gram 公式与换卡律

由 `prop.cross-product-laws` 中的模长公式，$\|r_u\times r_v\|^2=\|r_u\|^2\|r_v\|^2-\langle r_u,r_v\rangle^2=\det g$。由链式法则，两条新偏导为旧偏导依 $Dh$ 的两列所作的线性组合。叉积双线性交错，故新叉积等于原叉积与 $h$ 复合后乘 $\det Dh$。取模得密度变换，除以模得单位法向变换。若余标架相对于坐标微分的系数矩阵为 $A$，则 $g=A^{\mathsf T}A$。定向相容给出 $\det A>0$，所以两余标架元的外积系数为 $\det A=\sqrt{\det g}$。
