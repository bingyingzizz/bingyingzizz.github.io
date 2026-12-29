# 在局部有限加细上构造权函数，并由正值集恢复加细
`imp.pcp-shrink-unity` · 推出 · strong 边 · 根 `../`

`thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `prop.normal-partition-unity` 正规性与单位分解 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `def.partition-of-unity` 单位分解 + `def.t1-space` T1 空间 + `def.paracompact` 仿紧空间 + `ax.choice` 选择公理 → `prop.paracompact-partition-unity` 仿紧性与单位分解

按原覆盖的指标令 $\sigma_j=\sum_{\varphi(i)=j}\rho_i$，空和取零。每点附近只有有限项，故可以按 $\varphi$ 纤维重新分组而不改变和。局部有限性保证每个和连续，且 $\sum_j\sigma_j=1$；各项非负，所以 $0\le\sigma_j\le1$。由 `prop.locally-finite-closure`，每一组支撑的并是闭集，故
$$\operatorname{supp}\sigma_j\subseteq\bigcup_{\varphi(i)=j}\operatorname{supp}\rho_i\subseteq U_j.$$
每点都有邻域只与有限多个 $\operatorname{supp}\rho_i$ 相交，因而也只与这些指标对应的有限多个 

> 续见 proofs/imp.pcp-shrink-unity.3.md
