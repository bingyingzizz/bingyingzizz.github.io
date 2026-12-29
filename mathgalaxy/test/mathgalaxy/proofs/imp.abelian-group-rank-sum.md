# 用共同分母与共同的零化整数比较各坐标
`imp.abelian-group-rank-sum` · 推出 · strong 边 · 根 `../`

`def.abelian-group-rank` 阿贝尔群的秩 + `def.module-constructions` 模的直积、直和与标量限制 + `prop.module-localization-universal` 模局部化的良定义与泛性质 + `thm.vsbasis` 基扩充定理 + `thm.dimension` 维数良定义 + `prop.abelian-rationalization` 阿贝尔群的有理化 → `prop.abelian-group-rank-sum` 直和与挠群的秩

由模局部化的泛性质，各坐标投影诱导线性映射，合起来把 $(a_i)_i/s$ 送到 $(a_i/s)_i$。该公式与逐项同态交换。给定 $(a_i/s_i)_i$，取 $s=\prod_i s_i$，把各分子乘以其余分母之积就得到原像。若每个坐标都是零，由零判据可取非零整数 $u_i$ 使 $u_i a_i=0$。它们的乘积同时消去各分量，故原分式为零。空直和两边都是零空间。

> 续见 proofs/imp.abelian-group-rank-sum.2.md
