# 用正则对角的余法模识别相对对偶复形
`imp.smooth-duality` · 推出 · strong 边 · 根 `../`

`prop.regular-immersion-dualizing` 正则闭浸入的对偶复形 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 → `thm.smooth-duality` 光滑映射的对偶复形

**典范识别。** 记 $g:A\otimes_R A\to A$ 为对角的环映射，$p_1,p_2$ 为两个投影。对角局部由光滑坐标在两因子上的差定义：到相对仿射空间的坐标映射是平展的，其对角是开浸入，故在原对角附近这些差的零集正是对角。它们是仿射空间对角的坐标差正则序列的平坦拉回，长度为 $d$。又令 $I=\ker g$，由 $a\mapsto 1\otimes a-a\otimes1\bmod I^2$ 得 $I/I^2\simeq\Omega^1_{A/R}$，因为上述坐标差与坐标微分分别给出局部基。

> 续见 proofs/imp.smooth-duality.4.md
