# 用右分式演算合并相邻屋顶
`imp.derived-roof` · 推出 · strong 边 · 根 `../`

`def.derived-category` 导出范畴 + `prop.k-calculus-fractions` K(A) 允许分式演算 + `prop.calculus-of-fractions` 分式演算下的局部化 → `prop.derived-roof` 导出范畴的屋顶表示

按 `def.derived-category`，局部化的箭头由原箭头与拟同构的形式逆作有限次复合生成。前者可以取左腿为恒等，后者可以取右腿为恒等。现有相邻屋顶 $K\xleftarrow{s}X\xrightarrow fL$ 与 $L\xleftarrow tY\xrightarrow gM$。由 `prop.k-calculus-fractions`，可用 `def.right-calculus-of-fractions` 的 Ore 条件，取 $a:Z\to X$ 为拟同构和 $b:Z\to Y$，使 $fa=tb$。局部化后 $Q(t)^{-1}Q(f)=Q(b)Q(a)^{-1}$，故复合由 $K\xleftarrow{sa}Z\xrightarrow{gb}M$ 表示。拟同构对复合封闭，依次合并便得到单个屋顶。
