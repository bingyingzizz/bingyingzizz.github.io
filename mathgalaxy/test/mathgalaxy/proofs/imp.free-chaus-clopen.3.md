# 延拓特征函数，再用闭开邻域区分点
`imp.free-chaus-clopen` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-universal` 自由紧空间的延拓与生成 + `def.hausdorff` Hausdorff 空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.clopen` 闭开集 + `def.cardinal` 基数 + `def.power-set` 幂集 𝒫(X) → `prop.free-chaus-clopen` 自由紧空间的闭开子集与基数界

对不同点 $x,y\in\beta I$，由 Hausdorff 性取不交开集 $V,W$，使 $x\in V$、$y\in W$。由闭包的邻域判据，$y\notin\overline V$。又 $V\cap I$ 在 $V$ 中稠密，所以 $\overline{V\cap I}$ 是包含 $x$ 而不含 $y$ 的闭开集。故
$$x\longmapsto\{A\subseteq I:x\in\overline A\}$$
给出从 $\beta I$ 到两次幂集 $\mathcal P(\mathcal P(I))$ 的单射。$\mathcal P(I)$ 的基数是 $2^{|I|}$，$\mathcal P(\mathcal P(I))$ 的基数是 $2^{2^{|I|}}$，故按基数的比较得所求上界。

> 续见 proofs/imp.free-chaus-clopen.4.md
