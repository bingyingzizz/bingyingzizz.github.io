# 内射的天际线层 $\implies$ 层范畴有足够多内射
`imp.enough-injectives-sheaf` · 推出 · strong 边 · 根 `../`

`prop.skyscraper-injective` 天际线层是内射层 + `prop.skyscraper-stalks` 天际线层的茎 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.stalk-separated` 茎与分离预层 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.right-derived-functor` 左/右导出函子 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `thm.pushforward-enough-injectives` 足够多内射层

延拓的任务转化为源端内射层沿逆像单射延拓。

> 先把各茎嵌入内射群，再由取茎与天际线层的伴随得到层映射。取茎正合保证相应天际线层内射，逐分量延拓则说明它们的积仍内射。
