# 扩大基域后极小多项式整除原多项式
`imp.separable-intermediate` · 推出 · strong 边 · 根 `../`

`lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.separable-extension` 可分扩张 + `def.separable-element` 可分代数元 + `def.separable-irreducible-polynomial` 可分不可约多项式 + `thm.splitting-field-exists` 分裂域的存在性 → `prop.separable-intermediate` 可分扩张传到中间域

由于 $E/F$ 是可分扩张，$L$ 的每个元素都在 $F$ 上可分，故 $L/F$ 可分。任取 $a\in E$。由 `lem.minimal-polynomial-base-change`，$a$ 在 $L$ 上代数，且它在 $L$ 上的极小多项式整除它在 $F$ 上的极小多项式。由 `thm.splitting-field-exists`，可在 $L$ 上取后者的分裂域。后者无重根，分解为互异首一一次因子的乘积。由 `thm.poly-ufd`，前者只能是其中一部分因子的乘积，因而也无重根。故 $a$ 在 $L$ 上可分，$E/L$ 也是可分扩张。
