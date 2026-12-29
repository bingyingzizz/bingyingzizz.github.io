# 从开球基和仿紧性推出分离性质
`imp.pcp-stone-metrizable-paracompact` · 推出 · strong 边 · 根 `../`

`prop.metric-ball-basis` 度量开球基与分离性 + `thm.metric-paracompact` Stone 定理 + `thm.paracompact-hausdorff-normal` 仿紧 Hausdorff 空间正规 → `prop.metrizable-normal` 可度量化空间的性质

取相容度量 $d$。由 `prop.metric-ball-basis`，以每点为中心、半径 $1/n$ 的开球给出可数局部基，异点有不交开邻域，故空间第一可数且 Hausdorff。由 `thm.metric-paracompact`，每个开覆盖都有局部有限开加细。相容性保证这些开集和邻域正是原拓扑中的开集和邻域，故原空间仿紧。最后应用 `thm.paracompact-hausdorff-normal` 即得正规性；单点闭，故正规性的闭集分离条件也给出点与闭集的分离，即正则性。
