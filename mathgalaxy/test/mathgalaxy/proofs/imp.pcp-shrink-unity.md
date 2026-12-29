# 在局部有限加细上构造权函数，并由正值集恢复加细
`imp.pcp-shrink-unity` · 推出 · strong 边 · 根 `../`

`thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `prop.normal-partition-unity` 正规性与单位分解 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `def.partition-of-unity` 单位分解 + `def.t1-space` T1 空间 + `def.paracompact` 仿紧空间 + `ax.choice` 选择公理 → `prop.paracompact-partition-unity` 仿紧性与单位分解

**由仿紧 Hausdorff 性构造单位分解。** 给定任意开覆盖 $(U_j)_{j\in J}$，由仿紧性取局部有限开加细 $(V_i)_{i\in I}$，由 `ax.choice` 选取 $\varphi:I\to J$ 使 $V_i\subseteq U_{\varphi(i)}$。由 `thm.paracompact-hausdorff-normal`，$X$ 正规。对 $(V_i)$ 用 `prop.normal-partition-unity`，得到从属单位分解 $(\rho_i)$。

> 续见 proofs/imp.pcp-shrink-unity.2.md
