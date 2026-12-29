# 内射的天际线层 $\implies$ 层范畴有足够多内射
`imp.enough-injectives-sheaf` · 推出 · strong 边 · 根 `../`

`prop.skyscraper-injective` 天际线层是内射层 + `prop.skyscraper-stalks` 天际线层的茎 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.stalk-separated` 茎与分离预层 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.right-derived-functor` 左/右导出函子 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `thm.pushforward-enough-injectives` 足够多内射层

形；逐项作用加法左正合函子后取上同调，给出所述右导出函子，比较定理保证选择无关。连续映射的逆像在阿贝尔层上正合并左伴随推前，所以由`prop.right-adjoint-injective`可知右伴随推前保持内射：沿单射

> 续见 proofs/imp.enough-injectives-sheaf.5.md
