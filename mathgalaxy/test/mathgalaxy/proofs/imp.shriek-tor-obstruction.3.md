# 比较投射消解在 Hom 和张量下的次数
`imp.shriek-tor-obstruction` · 推出 · strong 边 · 根 `../`

`prop.ext-zmod-four` 模四剩余类环上各次 Ext 均可非零 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.analytic-modules` 解析环上的完备模与完备复形 → `ex.shriek-tor-obstruction` 非 Tor 独立基变换下扭转公式失效

恒等减移位逐项满射（先解稳定的尾部，再回代有限项），其核就是完整消解的内 Hom 复形。因此这里可直接逐项计算。对消解取到 $R$ 的 Hom，每次微分仍为乘二，其核与像均为 $2R$，仅零次留有 $2R\cong k$。改取到 $k$ 的 Hom，每个微分都为零，故 $f^!k$ 在所有非负次数均有上同调 $k$。而左边等价于 $k\otimes_R^L k$，因导出张量保持上述同伦余极限，逐个有限段换环后取并，所得复形只在非正次数有项。比较第一次上同调即见两边不等价。
