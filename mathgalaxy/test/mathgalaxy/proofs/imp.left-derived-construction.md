# 用上有界投射代表提升态射并比较两种选择
`imp.left-derived-construction` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.left-derived-construction` 左导出函子的良定义性

记 $Q,Q^{\prime}$ 为两端的局部化，在容纳所讨论范畴的较大宇宙中选取代表。由 `thm.k-plus-injectives` 的对偶等价的本质满性，对每个对象 $X$ 选上有界逐项投射复形 $P_X$ 与同构 $p_X:QP_X\to X$。对 $u:X\to Y$，由全忠实性存在唯一同伦类 $v_u:P_X\to P_Y$ 满足
$$Q(v_u)=p_Y^{-1}u p_X.$$
唯一性给出 $v_{1_X}=1_{P_X}$，以及对 $w:Y\to Z$ 有 $v_{wu}=v_wv_u$。由 `prop.homotopy-ideal`，逐项作用加法函子 $F$ 在同伦类上良定义且保持复合，所得复形仍上有界。因此
$$LF(X)=Q^{\prime}F(P_X),\qquad LF(u)=Q^{\prime}F(v_u)$$
定义了所需函子。

> 续见 proofs/imp.left-derived-construction.2.md
