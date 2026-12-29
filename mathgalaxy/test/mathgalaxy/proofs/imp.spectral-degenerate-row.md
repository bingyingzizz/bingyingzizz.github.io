# 确定稳定项和唯一可能的非零分次片
`imp.spectral-degenerate-row` · 推出 · strong 边 · 根 `../`

`def.spectral-sequence` 谱序列 + `def.filtration` 过滤 → `prop.spectral-degenerate-row` 单行或单列谱序列的退化

第 $s$ 页的微分次数为 $(s,1-s)$。当只剩 $p=0$ 列且 $s\ge1$ 时，它改变列号；只剩 $q=0$ 行且 $s\ge2$ 时，它改变行号。故进出所剩各项的微分均为零，后续各页也一样。固定总次数 $n$，唯一可能非零的分次片为 $\operatorname{Gr}^aH^n$，两种情形分别取 $a=0,n$。其余分次片为零使过滤在 $p\le a$ 和 $p\ge a+1$ 两段分别恒定。穷尽性给出 $F^aH^n=H^n$，分离性给出 $F^{a+1}H^n=0$，所以稳定项自然同构于 $H^n$。
