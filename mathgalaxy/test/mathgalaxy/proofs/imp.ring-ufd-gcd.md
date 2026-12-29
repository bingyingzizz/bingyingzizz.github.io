# 对不可约因子的重数取最小值
`imp.ring-ufd-gcd` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `def.gcd-domain` gcd 整环 + `def.domain-gcd` 整环的最大公因子 + `def.associate-elements` 相伴元 → `prop.ufd-gcd` 唯一分解整环是最大公因子整环

设 $A$ 是 UFD。若有一个元素为零，另一个就是最大公因子，二者都为零时取零。以下设 $a, b$ 非零。分别提出单位因子，再把不可约元按相伴类归并，得到

$$a \sim \prod_{i} p_{i}^{\,m_{i}}, \qquad b \sim \prod_{i} p_{i}^{\,n_{i}} .$$

只列出在至少一个分解中出现的相伴类，每类取一个代表 $p_i$。未出现的因子重数为零，若两者均为单位，则两个乘积都是空积。

令 $d := \prod_{i} p_{i}^{\,\min(m_{i}, n_{i})}$。则 $d \mid a$ 且 $d \mid b$，故 $d$ 是公因子。

> 续见 proofs/imp.ring-ufd-gcd.2.md
