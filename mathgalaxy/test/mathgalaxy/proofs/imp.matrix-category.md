# 用标准基的像恢复矩阵
`imp.matrix-category` · 推出 · strong 边 · 根 `../`

`def.matrix-operations` 矩阵的加法与乘法 + `prop.basis-unique-expansion` 基的唯一表示判据 + `prop.coordinate-isomorphism` 坐标同构 + `thm.equivalence-criterion` 等价函子的判据 → `prop.matrix-category` 矩阵范畴

矩阵乘法的结合律由两重有限求和交换次序得到，单位矩阵是双侧单位。经过对象 $0$ 的复合由空和给出零矩阵，这也包括零阶的情形。对象及全部矩阵构成集合。

若 $k$ 是域，把 $n$ 送到 $k^n$，把矩阵 $A$ 送到左乘 $A$ 的线性映射。矩阵乘法对应复合，且由基的唯一表示判据，每个线性映射由标准基的像唯一决定。把这些像排为列便得到唯一矩阵，所以函子全忠实。每个有限维空间取一组有限基并指定顺序，由坐标同构知它同构于某个 $k^n$，故函子本质满，由等价判据得到结论。∎
