# 仿射紧支撑函子与其右伴随
`imp.coherent-duality` · 推出 · strong 边 · 根 `../`

`thm.za-analytic` 有限生成代数的解析环 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.condab-section` 截面函子保极限余极限 + `prop.koszul-regular-resolution` 正则序列的 Koszul 消解 + `prop.exterior-complementary-perfect-pairing` 互补次数外幂的完美配对 → `thm.coherent-duality` 仿射相干对偶

对一元投影，写 $B=R_0[T]$，$h_*$ 表示限制标量。对基底上的任一完备复形 $U$，两次伴随与投影公式给出
$$\begin{aligned}
\operatorname{Map}(U,h_*D_h)&\simeq\operatorname{Map}(h^*U,h^!R_0)\\
&\simeq\operatorname{Map}(U\otimes h_!B,R_0).
\end{aligned}$$
这组等价对 $U$ 自然，并与 $B$ 上的乘法作用相容。由上述纤维公式及伴随，在固态底环的完备导出范畴中计算内导出 Hom，


> 续见 proofs/imp.coherent-duality.10.md
