# 按尺度构造离散开集族，再用递增闭集截去后续各层
`imp.metric-paracompact` · 推出 · strong 边 · 根 `../`

`prop.metric-sigma-discrete-refinement` 度量空间开覆盖的可数层离散加细 + `def.metric-space` 距离空间 + `def.discrete-family` 离散族 + `def.paracompact` 仿紧空间 → `thm.metric-paracompact` Stone 定理

现在将第 $n$ 层的每个 $V$ 换成开集 $V\setminus F_{n-1}$。每点在首次被覆盖的那一层仍被覆盖，因为它不在先前各层的并中。对任意点选 $n$ 使它属于 $\operatorname{int}F_n$，这个邻域避开全部后续层。对前 $n$ 层各取只遇到该层有限个成员的邻域，再与上述邻域作有限交，便得只遇到有限个成员的邻域。每个新成员都含于同层对应的原成员，故每层仍离散；舍去空集及重复成员不改变覆盖或局部有限性。这样得到的开加细同时局部有限且为可数个离散族之并。
