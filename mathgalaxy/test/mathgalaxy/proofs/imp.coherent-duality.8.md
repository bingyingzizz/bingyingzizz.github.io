# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

**张量比较。** 在任一步 $h$，写 $h^*$ 为导出换环，$D_h=h^!R_0$，其中 $R_0$ 是这一步的底环。由投影公式和余单位可得
$$h_!(h^*M\otimes D_h)\simeq M\otimes h_!D_h\longrightarrow M.$$
转置得到 $h^*M\otimes D_h\to h^!M$。两边正合且保直和，故在既紧又投射的生成元 $M=\prod_I R_0$ 上检查足够。

> 续见 proofs/imp.coherent-duality.9.md
