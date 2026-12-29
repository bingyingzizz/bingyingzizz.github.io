# 比较两种删面次序，再对奇异单形作后复合
`imp.singular-chain-functor` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.standard-simplex` 标准单纯形 → `prop.singular-chain-functor` 奇异链与同调的函子性

在 `def.standard-simplex` 的顶点次序中，略去 $i<j$ 两个顶点，先略去 $i$ 时原来的 $j$ 变为 $j-1$。两条面包含的复合都是把余下顶点按原顺序嵌入的仿射映射。在 `def.singular-homology` 的二重边界中，它们与 $\sigma$ 复合所得的项相同，系数分别为 $(-1)^{i+j-1}$ 与 $(-1)^{i+j}$。逐对相消即得零，低维情形用 $\partial_0=0$。

由 $(f\circ\sigma)\circ d_i=f\circ(\sigma\circ d_i)$，线性延拓得 $\partial f_\#=f_\#\partial$。所以闭链映为闭链，而相差 $\partial c$ 的代表元的像相差 $\partial f_\#c$，从而 $[z]\mapsto[f_\#z]$ 良定义且可加。恒等与复合在生成元上已成立，故过商后仍成立。
