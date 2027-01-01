# 按尺度构造离散开集族，再用递增闭集截去后续各层
`imp.metric-paracompact` · 推出 · strong 边 · 根 `../`

`prop.metric-sigma-discrete-refinement` 度量空间开覆盖的可数层离散加细 + `def.metric-space` 距离空间 + `def.discrete-family` 离散族 + `def.paracompact` 仿紧空间 → `thm.metric-paracompact` Stone 定理

由 `prop.metric-sigma-discrete-refinement`，取原开覆盖的可数层离散开加细，将各层编号为 $n\ge1$，令 $r_n=2^{-n}$。

**从可数层局部有限到局部有限。** 这里仍在度量空间中，前面得到的每层都是离散族，因而局部有限。令 $A_n$ 为前 $n$ 层成员的并，$F_0=\emptyset$，并令

$$F_n=\{x:d(x,X\setminus A_n)\ge r_n\},\qquad d(x,\emptyset)=+\infty.$$

> 续见 proofs/imp.metric-paracompact.2.md
