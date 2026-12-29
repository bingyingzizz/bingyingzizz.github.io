# 三角范畴　`def.triangulated-category`　·　说明
根 `../`

TR4 的四个等式合起来是说，$(1_X,g,a)$ 是第一个三角到第二个三角的态射，$(f,1_Z,b)$ 是第二个三角到第三个三角的态射。若把 $Q_1,Q_2,Q_3$ 想成商 $Y/X$、$Z/X$、$Z/Y$，最后的三角对应 $(Z/X)/(Y/X)\cong Z/Y$。

TR3 只断言 $c$ 存在，一般不唯一，TR4 中的 $a,b$ 也是如此。因此补成的第三项在同构意义下确定，却没有典范的函子性。

复形的例子见 `prop.homotopy-category-triangulated` 与 `prop.derived-category-triangulated`。
