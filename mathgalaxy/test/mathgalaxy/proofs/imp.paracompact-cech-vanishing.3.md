# 按每点附近的有限多个分量选取加细
`imp.paracompact-cech-vanishing` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.cech-complex` Čech 复形 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失

**每点的小邻域。** 对 $x\in X$，取只与有限多个 $V_j$ 相交的开邻域。对这有限多个指标，若 $x\notin\overline{V_j}$，就从该邻域中去掉闭集 $\overline{V_j}$。所得开邻域只与指标属于有限集 $J_x=\{j:x\in\overline{V_j}\}$ 的 $V_j$ 相交。取 $j(x)$ 使 $x\in V_{j(x)}$。对每个 $(j_0,\ldots,j_p)\in J_x^{p+1}$，点 $x$ 属于 $\bigcap_kU_{\rho(j_k)}$，由首段可在这个交集内取 $x$ 的开邻域，使 $c_{\rho(j_0)\ldots\rho(j_p)}$ 在其上的限制为零。将

> 续见 proofs/imp.paracompact-cech-vanishing.4.md
