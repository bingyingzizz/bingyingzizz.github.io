# 邻域与邻域基　`def.neighborhood-basis`　·　说明
根 `../`

邻域不必开。自身是闭集的邻域称为闭邻域，自身是紧集的邻域称为紧邻域，见 `def.locally-compact-space`。

邻域基的成员也不必开。例如闭区间 $[x-1/n,x+1/n]$（$n\ge1$）构成实数 $x$ 的邻域基。拓扑的基则由开集组成，并同时控制所有点。若 $\mathcal B$ 是拓扑的基，则含 $x$ 的全体基元构成 $x$ 的邻域基，因为 $x$ 的每个邻域都包含一个含 $x$ 的开集，而这个开集是基元之并。

可数的情形见 `def.first-countable`，闭映射拉回邻域基的性质见 `prop.closed-map-neighborhood-basis`。
