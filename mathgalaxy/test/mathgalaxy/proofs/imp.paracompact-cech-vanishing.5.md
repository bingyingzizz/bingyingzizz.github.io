# 按每点附近的有限多个分量选取加细
`imp.paracompact-cech-vanishing` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.locally-finite-family` 局部有限族 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 + `thm.sheafification` 层化 + `def.cech-functor` Čech 函子 + `def.cech-complex` Čech 复形 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 → `lem.paracompact-cech-vanishing` 局部零预层的 Čech 消失

**拉回为零。** $(W_x)_{x\in X}$ 是开覆盖，$x\mapsto\rho(j(x))$ 是到 $(U_i)$ 的加细映射。若 $W_{x_0}\cap\cdots\cap W_{x_p}$ 非空，则 $W_{x_0}$ 与每个 $V_{j(x_k)}$ 相交，因为 $W_{x_k}\subseteq V_{j(x_k)}$。故各 $j(x_k)\in J_{x_0}$，拉回上链的相应分量在 $W_{x_0}$ 上已经为零。交集为空时，该分量属于 $Q(\emptyset)=0$。所以拉回的上链为零，再取 $(W_x)$ 的局部有限开加细后仍为零。

> 续见 proofs/imp.paracompact-cech-vanishing.6.md
