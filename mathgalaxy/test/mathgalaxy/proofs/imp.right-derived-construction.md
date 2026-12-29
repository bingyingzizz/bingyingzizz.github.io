# 用全忠实性提升态射并比较两种选择
`imp.right-derived-construction` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.homotopy-ideal` 零伦态射理想 → `prop.right-derived-construction` 右导出函子的良定义性

记 $Q,Q^{\prime}$ 为两端的局部化。由 `thm.k-plus-injectives` 的本质满性，对每个对象 $X$ 选下有界逐项内射复形 $I_X$ 与同构 $s_X:X\to QI_X$。对 $u:X\to Y$，由同一定理的全忠实性存在唯一同伦类 $v_u:I_X\to I_Y$ 满足 $Q(v_u)=s_Yus_X^{-1}$。在导出范畴中，上式即下图交换：

$$\begin{array}{ccc}X&\xrightarrow{u}&Y\\ {\scriptstyle s_X}\downarrow&&\downarrow{\scriptstyle s_Y}\\ QI_X&\xrightarrow{Q(v_u)}&QI_Y\end{array}$$

唯一性给出 $v_1=1$ 和 $v_{wu}=v_wv_u$。由 `prop.homotopy-ideal`，逐项作用 $F$ 在同伦类上良定义且保持复合，故 $RF(X)=Q^{\prime}F(I_X)$、$RF(u)=Q^{\prime}F(v_u)$ 定义了函子。

> 续见 proofs/imp.right-derived-construction.2.md
