# 内射的天际线层 $\implies$ 层范畴有足够多内射
`imp.enough-injectives-sheaf` · 推出 · strong 边 · 根 `../`

`prop.skyscraper-injective` 天际线层是内射层 + `prop.skyscraper-stalks` 天际线层的茎 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.stalk-separated` 茎与分离预层 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.right-derived-functor` 左/右导出函子 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `thm.pushforward-enough-injectives` 足够多内射层

的分离性截面为零。于是该态射单。每个天际线层内射，任意积仍内射：给定单射和到积的映射，逐分量延拓再由积的泛性质合并。故有足够多内射层。

> 续见 proofs/imp.enough-injectives-sheaf.3.md
