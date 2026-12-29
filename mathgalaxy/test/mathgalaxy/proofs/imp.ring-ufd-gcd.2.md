# 对不可约因子的重数取最小值
`imp.ring-ufd-gcd` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `def.gcd-domain` gcd 整环 + `def.domain-gcd` 整环的最大公因子 + `def.associate-elements` 相伴元 → `prop.ufd-gcd` 唯一分解整环是最大公因子整环

反之若 $c\mid a$ 且 $c\mid b$，写 $a=cu$、$b=cv$。对非零的 $c,u,v$ 也先提出单位因子再分解。由分解的唯一性，$c$ 中每个不可约因子都与某个 $p_i$ 相伴，且重数既不超过 $m_i$ 也不超过 $n_i$，故 $c\mid d$。

故 $d$ 是 $a,b$ 的一个最大公因子，$A$ 是 gcd 整环。

> 在唯一分解整环中，对两个非零元的各个素因子取较小指数即可构造最大公因子。
