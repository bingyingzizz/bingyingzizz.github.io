# 内射的天际线层 $\implies$ 层范畴有足够多内射
`imp.enough-injectives-sheaf` · 推出 · strong 边 · 根 `../`

`prop.skyscraper-injective` 天际线层是内射层 + `prop.skyscraper-stalks` 天际线层的茎 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.stalk-separated` 茎与分离预层 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.right-derived-functor` 左/右导出函子 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `thm.pushforward-enough-injectives` 足够多内射层

对每个点 $x$，选取单射 $\mathcal F_x\to I_x$ 到内射阿贝尔群。由伴随得到 $\mathcal F\to\prod_x i_{x,*}I_x$。若某开集上的截面在该映射下为零，则它在开集的每个点的茎都为零（指定点的分量是所选单射），故由层

> 续见 proofs/imp.enough-injectives-sheaf.2.md
