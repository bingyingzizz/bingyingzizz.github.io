# 用正则对角的余法模识别相对对偶复形
`imp.smooth-duality` · 推出 · strong 边 · 根 `../`

`prop.regular-immersion-dualizing` 正则闭浸入的对偶复形 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 → `thm.smooth-duality` 光滑映射的对偶复形

**先证可逆。** 环境是 $\mathbb A^n_R$ 的开集。用方程替换相应的坐标，其余坐标不变，由 Jacobian 判据得到局部平展态射。于是方程是坐标正则序列的平坦拉回，给出余维 $n-d$ 的正则闭浸入。仿射直线投影的例外拉回将基环送到多项式环移位一（`lem.shriek-affine-line`）。逐次投影并限制到开集，得到环境的结构层移位 $[n]$。再用 `prop.regular-immersion-dualizing`，知 $D=f^!R$ 是线丛移位 $[d]$，故可逆。

> 续见 proofs/imp.smooth-duality.3.md
