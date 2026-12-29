# 用光滑扭转公式证明保紧性，再由伴随构造迹
`imp.poincare-solid` · 推出 · strong 边 · 根 `../`

`thm.smooth-duality` 光滑映射的对偶复形 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 → `thm.poincare-solid` 固态 Serre 对偶

**保紧性。** 先看 $f^!$。取标准光滑仿射开覆盖。每片上的映射都来自Noether 环间的光滑映射：在标准光滑表示中，把有限多个方程、局部化元和证明相应 Jacobian 子式可逆的有限等式的系数都放入 $R$ 的一个有限生成整系数子代数上。所得表示仍标准光滑，因而平坦，Tor 维数为零。对开浸入 $u$，由 `prop.solid-shriek-laws` 的合成律和 $u^!=u^*$，有 $u^*f^!=(fu)^!$（Scholze，Lecture XI，命题 11.4 前的局部化说

> 续见 proofs/imp.poincare-solid.3.md
