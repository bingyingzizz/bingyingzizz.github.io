# 内射的天际线层 $\implies$ 层范畴有足够多内射
`imp.enough-injectives-sheaf` · 推出 · strong 边 · 根 `../`

`prop.skyscraper-injective` 天际线层是内射层 + `prop.skyscraper-stalks` 天际线层的茎 + `thm.mod-enough-injectives` 足够多内射对象 + `prop.stalk-separated` 茎与分离预层 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `def.right-derived-functor` 左/右导出函子 + `prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `thm.pushforward-enough-injectives` 足够多内射层

对对象先取到内射层的单射，再把其余核嵌入下一个内射层。反复进行，以商映射后接单射为微分，就得到内射消解。对下有界复形，由下有界内射复形和导出范畴的等价，可取拟同构到下有界逐项内射复

> 续见 proofs/imp.enough-injectives-sheaf.4.md
