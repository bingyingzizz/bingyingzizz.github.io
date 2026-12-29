# 用全忠实性提升态射并比较两种选择
`imp.right-derived-construction` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.right-derived-construction` 右导出函子的良定义性

另选 $t_X:X\to QJ_X$，相应的提升记为 $w_u$。同样地，$t_Xs_X^{-1}$ 唯一提升为同伦类 $c_X:I_X\to J_X$，其逆由逆同构提升。由 $Q(c_Yv_u)=t_Yus_X^{-1}=Q(w_uc_X)$ 及忠实性，得 $c_Yv_u=w_uc_X$。在逐项内射复形的同伦范畴中，这正是下图的交换性：

$$\begin{array}{ccc}I_X&\xrightarrow{v_u}&I_Y\\ {\scriptstyle c_X}\downarrow&&\downarrow{\scriptstyle c_Y}\\ J_X&\xrightarrow{w_u}&J_Y\end{array}$$

再作用 $Q^{\prime}F$ 得所求自然同构。三套代表间的比较满足复合律，因为局部化后如此且提升唯一。
