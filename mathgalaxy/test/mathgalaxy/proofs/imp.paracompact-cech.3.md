# 消去层化为零的预层，再比较谱序列与系数
`imp.paracompact-cech` · 推出 · strong 边 · 根 `../`

`lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失 + `thm.long-exact` 长正合列 + `prop.ab-axioms-examples` AB 公理的例子表 + `ax.choice` 选择公理 + `def.paracompact` 仿紧空间 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.higher-cohomology-presheaf-zero` 高次上同调预层的关联层为零 + `cor.cech-cohomology-spectral` Čech 到上同调的谱序列 + `prop.spectral-degenerate-row` 单行或单列谱序列的退化 → `thm.paracompact-cech-equals-sheaf` 仿紧空间上的 Čech 就是上同调

$$E_2^{p,q}=\check H^p(X,\mathcal H^q(M))\Longrightarrow H^{p+q}(X,M)$$
只剩 $q=0$ 行。因 $\mathcal H^0(M)=M$，由 `prop.spectral-degenerate-row`，边缘映射 $\check H^n(X,M)\to H^n(X,M)$ 是同构，它对 $M$ 自然。

> 续见 proofs/imp.paracompact-cech.4.md
