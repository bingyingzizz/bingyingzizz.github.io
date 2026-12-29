# 天际线层 + 取茎 $\implies$ 系数内射则层内射
`imp.skyscraper-injective` · 推出 · strong 边 · 根 `../`

`def.skyscraper-sheaf` 阿贝尔群值天际线层 + `prop.skyscraper-stalks` 天际线层的茎 + `prop.injective-criterion` 内射对象的判据 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `prop.skyscraper-injective` 天际线层是内射层

取茎是点态射的逆像，故由`prop.topos-morphism-abelian-adjunction`在阿贝尔层上正合。由茎与天际线推前的伴随，
$$\operatorname{Hom}(\mathcal F,i_{x,*}A)\cong\operatorname{Hom}(\mathcal F_x,A).$$
由`prop.right-adjoint-injective`，若 $A$ 内射，推前也内射。具体地，任意单射取茎后仍单，因而右边对应的限制映射满，故 $i_{x,*}A$ 内射。

> 续见 proofs/imp.skyscraper-injective.2.md
