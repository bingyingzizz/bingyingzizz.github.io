# 用上有界投射代表提升态射并比较两种选择
`imp.left-derived-construction` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.left-derived-construction` 左导出函子的良定义性

另选上有界逐项投射复形 $P_X'$ 及同构 $q_X:QP_X'\to X$，相应提升记为 $w_u$。由全忠实性，$q_X^{-1}p_X$ 唯一提升为同伦类 $c_X:P_X\to P_X'$；逆同构也唯一提升，故 $c_X$ 是同伦范畴中的同构。局部化后
$$Q(c_Yv_u)=q_Y^{-1}u p_X=Q(w_uc_X),$$
由忠实性得到 $c_Yv_u=w_uc_X$。逐项作用 $F$ 后送入目标导出范畴，便得到两种选择之间的自然同构。三套投射代表之间的比较满足复合律，因为局部化后满足且提升唯一。
