# Grothendieck 谱序列 $\implies$ 正合因子时退化
`imp-link.grothendieck-derivedexact` · 推出 · strong 边 · 根 `../`

`cor.grothendieck-spectral` Grothendieck 谱序列 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 + `def.right-derived-functor` 左/右导出函子 → `prop.derived-functor-exact-factor` 正合因子让谱序列退化

正合函子将对象的增广内射消解送到正合列，因此其高次右导出函子为零，零次给出原函子。由`cor.grothendieck-spectral`得到第一象限谱序列
$$E_2^{p,q}=R^pG(R^qF(K))\Longrightarrow R^{p+q}(G\circ F)(K).$$
若 $F$ 正合，只剩 $q=0$ 行，第 $n$ 次极限即 $E_2^{n,0}=R^nG(FK)$。若 $G$ 正合，只剩 $p=0$ 列，第 $n$ 次极限即 $E_2^{0,n}=G(R^nF(K))$。两次都在第二页应用`prop.spectral-degenerate-row`，唯一非零分次片就是整个极限，无须选择分裂。
