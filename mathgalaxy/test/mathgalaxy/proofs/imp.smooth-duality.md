# 用正则对角的余法模识别相对对偶复形
`imp.smooth-duality` · 推出 · strong 边 · 根 `../`

`prop.regular-immersion-dualizing` 正则闭浸入的对偶复形 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 → `thm.smooth-duality` 光滑映射的对偶复形

按 Scholze 第十一讲定理 11.6，在标准光滑仿射开集上计算。由 `prop.solid-shriek-laws`，开浸入的例外拉回就是限制，例外拉回与复合相容。标准光滑表示用 $n$ 个变量、$n-d$ 个方程，局部化后相应 Jacobian 子式可逆。把方程、局部化元及验证该子式可逆的有限等式的系数放入基环的有限生成整系数子代数，就得到Noether 底上的标准光滑模型。模型平坦，因此换到原基环无高次 Tor，投影与基变换公式适用。

> 续见 proofs/imp.smooth-duality.2.md
