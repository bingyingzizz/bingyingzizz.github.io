# 用正则对角的余法模识别相对对偶复形
`imp.smooth-duality` · 推出 · strong 边 · 根 `../`

`prop.regular-immersion-dualizing` 正则闭浸入的对偶复形 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 → `thm.smooth-duality` 光滑映射的对偶复形

由 `prop.f-shriek-base-change`，沿光滑因而平坦的结构映射基变换有 $p_1^!A\simeq p_2^*D$。再用扭转公式及对角与第一投影的复合为恒等，得
$$D\simeq g^!p_1^!D\simeq g^!(p_1^*D\otimes p_2^*D)\simeq D\otimes D\otimes g^!(A\otimes_R A).$$
末步可直接由对角的有限 Koszul 消解计算：与有限局部自由模张量及移位都可移出其对偶复形。正则闭浸入公式给出 $g^!(A\otimes_R A)\simeq\det(I/I^2)^\vee[-d]$。张量消去可逆的 $D$，得到 $f^!R\simeq\det(\Omega^1_{A/R})[d]$。此识别只用对角、伴随比较及典范行列式识别，与开限制相容，故在重叠处一致并粘

> 续见 proofs/imp.smooth-duality.5.md
