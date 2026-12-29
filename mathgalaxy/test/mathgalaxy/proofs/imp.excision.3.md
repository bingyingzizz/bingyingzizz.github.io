# 把小链子复形对子空间的链取商
`imp.excision` · 推出 · strong 边 · 根 `../`

`lem.small-chains` 小链定理 + `def.relative-homology` 相对同调群 + `thm.long-exact` 长正合列 + `thm.five-lemma` 五引理 → `thm.excision` 切除定理

**等价形式。** 给定 $Z\subseteq A$，令 $U=X\setminus Z$，$V=A$，则 $U\cap V=A\setminus Z$。因为 $\operatorname{int}(X\setminus Z)=X\setminus\overline Z$，两内部覆盖 $X$ 恰好表示 $\overline Z\subseteq\operatorname{int}A$。反过来，给定第一种形式中的 $U,V$，令 $A=V$，$Z=X\setminus U$，由 $U\cup V=X$ 得 $Z\subseteq A$，同一计算给出 $\overline Z\subseteq\operatorname{int}A$。

若 $C$ 闭而 $U$ 是含 $C$ 的开集，则 $V=X\setminus C$ 也开，且 $U\cup V=X$，$U\cap V=U\setminus C$。代入第一种形式即得最后一条。
