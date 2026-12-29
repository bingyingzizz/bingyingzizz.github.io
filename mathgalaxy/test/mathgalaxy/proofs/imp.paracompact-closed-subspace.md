# 添入闭子空间的补再限制加细
`imp.paracompact-closed-subspace` · 推出 · strong 边 · 根 `../`

`def.paracompact` 仿紧空间 + `def.subspace-topology` 子空间拓扑 + `def.closed-set` 闭集与闭包 → `prop.paracompact-closed-subspace` 仿紧空间的闭子空间

给定 $H$ 的相对开覆盖，取所有与 $H$ 的交为某个覆盖成员的环境开集，并添入 $X\setminus H$，得到 $X$ 的开覆盖。取局部有限开加细，与 $H$ 逐项相交并去掉空集。每个非空交都来自不含于 $X\setminus H$ 的加细成员，故落在某个原覆盖成员内。限制后的族仍覆盖 $H$，把见证局部有限的开邻域也限制到 $H$ 即得局部有限性。
