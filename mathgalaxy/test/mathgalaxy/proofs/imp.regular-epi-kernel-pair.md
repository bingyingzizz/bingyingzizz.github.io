# 把给定的平行对经核对分解
`imp.regular-epi-kernel-pair` · 推出 · strong 边 · 根 `../`

`def.regular-epi` 正则满态射 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 → `prop.regular-epi-kernel-pair` 正则满态射的核对刻画

按 `def.regular-epi`，取 $a,b:W\rightrightarrows X$ 使 $e$ 为其余等化子。记核对的两个投影为 $p_1,p_2$，由构造 $ep_1=ep_2$。因 $ea=eb$，由纤维积的泛性质存在 $c:W\to X\times_ZX$，使 $p_1c=a$、$p_2c=b$。

设 $g:X\to T$ 满足 $gp_1=gp_2$。则 $ga=gp_1c=gp_2c=gb$，故存在唯一的 $h:Z\to T$ 使 $he=g$。这就是所求的泛性质。∎
