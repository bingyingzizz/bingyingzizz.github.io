# 用相伴配对比较两个分解
`imp.ufd-prime-criterion` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `prop.domain-cancellation` 整环的消去律 + `def.prime-element` 素元 + `def.associate-elements` 相伴元 + `def.ring-unit` 环的可逆元 → `prop.ufd-prime-criterion` 唯一分解的素元判据

反之，设每个不可约元都是素元。由假设，分解的存在性已有保证。比较 $u\prod_{i=1}^m p_i=v\prod_{j=1}^n q_j$，其中 $u,v$ 是单位。若左边有因子 $p_1$，由素性反复使用整除条件，知它整除某个 $q_j$，因为它不能整除单位。由 $q_j$ 不可约，两者相伴。把单位并入 $v$，利用整环的消去律约去 $p_1$。如此配对，直到一侧只剩单位。另一侧也不能再有不可约因子，否则该因子整除单位。故两边因子数相等，且可逐个配成相伴元。
