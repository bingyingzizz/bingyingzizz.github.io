# 逐项取乘法映射锥
`imp.koszul-regular-resolution` · 推出 · strong 边 · 根 `../`

`def.koszul-complex` Koszul 复形 + `def.regular-sequence` 正则序列 + `cor.cohomology-cohomological-functor` 导出三角的上同调长列 + `def.mapping-cone` 映射锥 → `prop.koszul-regular-resolution` 正则序列的 Koszul 消解

空序列的增广是恒等。对前 $i-1$ 个元素的 Koszul 复形 $K'$，新增一个生成元后，把含 $e_i$ 的外积写成 $e_i\wedge x$。第 $j$ 次项由 $e_i\wedge x+y$ 对应 $(x,y)\in K'^{j+1}\oplus K'^j$；微分为 $d(e_i\wedge x+y)=s_i x-e_i\wedge dx+dy$，所以对应 $(x,y)\mapsto(-dx,s_i x+dy)$，恰是乘以 $s_i:K'\to K'$ 的 `def.mapping-cone`。由 `cor.cohomology-cohomological-functor` 的长正合列，若 $K'$ 仅在零次有上同调 $R/(s_1,\ldots,s_{i-1})$，则新复形第 $-1$ 次上同调是 $s_i$ 在该商上的核，零次为其余核，其他次数均为零。正则性使核为零；余核是 $R/(s_1,\ldots,s_i)$，正由增广识别。归纳结束，各外幂有限自由，故为所求消解。
