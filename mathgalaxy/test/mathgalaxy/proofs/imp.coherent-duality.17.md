# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

$A$。由 `prop.exterior-complementary-perfect-pairing`，外积配对识别
$$\operatorname{Hom}_R(\bigwedge^j E,R)\cong\bigwedge^{c-j}E\otimes_R(\det E)^\vee.$$
分次微分的 Leibniz 公式使此配对与对偶微分相容（相应符号由移位约定给出），故对偶复形仅第 $c$ 次有非零上同调，等于 $(\det E)^\vee\otimes_R A$。这里 $E\otimes_R A\to I/I^2$ 是同构：它由生成元满射；若线性组合落在 $I^2$，可先减去 $I$ 

> 续见 proofs/imp.coherent-duality.18.md
