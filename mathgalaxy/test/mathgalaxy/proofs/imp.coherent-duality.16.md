# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

若 $f$ 是局部完全交态射，固定的多项式表示也适用。由 Stacks Project 引理 37.62.3，向光滑环境 $\operatorname{Spec}R$ 的这个闭浸入是 Koszul 正则的。环境局部 Noether，由引理 31.22.3，它是正则浸入。因此理想 $I=\ker(R\to A)$ 局部由长度 $c$ 的正则序列生成。取基为这组生成元的自由模 $E$，按 `prop.koszul-regular-resolution`，第 $-j$ 项为 $\bigwedge^j E$ 的 Koszul 复形 $K$ 消解 

> 续见 proofs/imp.coherent-duality.17.md
