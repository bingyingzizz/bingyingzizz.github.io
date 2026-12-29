# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

**合成及完全交。** 复合的右伴随按相反次序合成，故将每步的张量比较依次代入即可。对 $R=\mathbb Z[T_1,\ldots,T_n]$，结论为
$$f^!\mathbb Z\simeq\operatorname{RHom}_R(A,R)[n].$$
由于 $A$ Noether，有界且上同调有限生成的离散复形可取逐项有限自由的有上界消解，再在最低非零上同调处作好截断，得到有界有限生成模复形。

> 续见 proofs/imp.coherent-duality.16.md
