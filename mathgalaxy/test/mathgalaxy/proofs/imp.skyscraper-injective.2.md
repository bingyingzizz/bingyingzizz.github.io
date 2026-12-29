# 天际线层 + 取茎 $\implies$ 系数内射则层内射
`imp.skyscraper-injective` · 推出 · strong 边 · 根 `../`

`def.skyscraper-sheaf` 阿贝尔群值天际线层 + `prop.skyscraper-stalks` 天际线层的茎 + `prop.injective-criterion` 内射对象的判据 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `prop.skyscraper-injective` 天际线层是内射层

反向，对任意阿贝尔群单射 $B\hookrightarrow C$，天际线层的对应映射逐开集为该单射或零对象上的恒等，所以为单态射。茎公式给出 $(i_{x,*}B)_x=B$ 与 $(i_{x,*}C)_x=C$。由 $i_{x,*}A$ 内射，结合上述伴随，可知任何 $B\to A$ 延拓到 $C$。故 $A$ 内射。

> 这是茎正合及其右伴随的特殊性质，不能据此断言任意层的内射性可逐点检测。
