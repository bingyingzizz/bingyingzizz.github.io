# 将张量函子分解为两个正合函子
`imp.free-abelian-sheaf-flat` · 推出 · strong 边 · 根 `../`

`def.flat-abelian-sheaf` 平坦阿贝尔层 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.slice-shriek-projection` 切片的投影公式 + `prop.abelian-slice-adjunction` 切片上的正合左伴随 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 → `prop.free-abelian-sheaf-flat` 自由阿贝尔层平坦

令 $j_X:\mathcal T/X\to\mathcal T$ 为切片投影。由阿贝尔层张量的对称性和切片投影公式，自然地有
$$(\mathbb Z\cdot X)\otimes M\cong M\otimes(\mathbb Z\cdot X)\cong j_{X!}j_X^{-1}M.$$
几何态射的阿贝尔层逆像函子在阿贝尔群对象上正合。切片逆像的正合左伴随 $j_{X!}$ 也正合，故复合正合。
