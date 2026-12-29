# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

对商映射 $R\to A$，右伴随由限制标量的右伴随 $\underline{\operatorname{RHom}}_R(A,-)$ 给出。前面用余单位转置定义的比较在 $A$ 上线性。遗忘到 $R$ 后，左端由换环与张量的结合律化为 $M\otimes_R^L h_*D_h$。用 $A$ 的有限投射 $R$-消解 $Q$ 计算，此时比较就是逐项求值
$$\underline{\operatorname{Hom}}_R(Q,R)\otimes_R M\simeq
\underline{\operatorname{Hom}}_R(Q,M).$$
各项有限投射，故是同构

> 续见 proofs/imp.coherent-duality.13.md
