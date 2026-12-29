# 用同伦交换方块在锥之间构造拟同构
`imp.derived-long-exact` · 推出 · strong 边 · 根 `../`

`prop.right-derived-construction` 右导出函子的良定义性 + `prop.exact-to-triangle` 正合列给出导出三角 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.mapping-cone` 映射锥 + `thm.five-lemma` 五引理 + `def.right-derived-functor` 左/右导出函子 + `prop.additive-functor-preserves-triangles` 加法函子保导出三角 + `thm.long-exact` 长正合列 → `thm.derived-long-exact` 导出函子的长正合列

记原列为 $K\xrightarrow fL\xrightarrow gM$。由`thm.k-plus-injectives`取下有界逐项内射替代 $a:K\to I$、$b:L\to J$。由`prop.quasi-iso-precompose-injective`，存在 $u:I\to J$ 及 $h$ 使 $bf-ua=dh+hd$。于是有锥映射
$$T:M(f)\to M(u),\qquad (x,y)\mapsto(ax,by+hx).$$
按`def.mapping-cone`展开，第二分量的交换条件正是 $uax+dhx=bfx-hdx$，第一分量由 $a$ 是上链映射得到。此映射连接两个锥短正合列，

> 续见 proofs/imp.derived-long-exact.2.md
