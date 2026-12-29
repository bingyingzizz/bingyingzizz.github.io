# 用同伦交换方块在锥之间构造拟同构
`imp.derived-long-exact` · 推出 · strong 边 · 根 `../`

`prop.right-derived-construction` 右导出函子的良定义性 + `prop.exact-to-triangle` 正合列给出导出三角 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.mapping-cone` 映射锥 + `thm.five-lemma` 五引理 + `def.right-derived-functor` 左/右导出函子 + `prop.additive-functor-preserves-triangles` 加法函子保导出三角 + `thm.long-exact` 长正合列 → `thm.derived-long-exact` 导出函子的长正合列

由`prop.exact-to-triangle`的锥表示，$M(f)\to M$ 由 $(x,y)\mapsto gy$ 给出且是拟同构。因此 $M(u)$ 代表 $M$，并且 $J\to M(u)$ 代表 $g$。锥各项是有限个内射对象的直和，沿单射逐分量延拓即得内射性。由`prop.additive-functor-preserves-triangles`，逐项应用 $F$ 后仍得到锥三角。取上同调给出长正合列，按 `def.right-derived-functor` 各项正是相应的右导出函子。由 

> 续见 proofs/imp.derived-long-exact.4.md
