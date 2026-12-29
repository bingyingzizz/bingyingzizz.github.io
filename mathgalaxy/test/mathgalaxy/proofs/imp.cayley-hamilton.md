# 特征多项式 + 伴随矩阵 $\implies$ Cayley–Hamilton
`imp.cayley-hamilton` · 推出 · strong 边 · 根 `../`

`def.char-poly` 特征多项式 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `thm.cayley-hamilton` Cayley–Hamilton 定理

零维时恒等算子即零算子。否则取基，记矩阵为 $A$，置 $B=xI-A$。多项式环 $K[x]$ 是整环，在其分式域 $K(x)$ 上应用古典伴随矩阵恒等式，得 $B\operatorname{adj} B=\chi_A(x)I$。各项都在 $K[x]$ 中，由自然嵌入的单射性，这也是多项式恒等式。

> 续见 proofs/imp.cayley-hamilton.2.md
