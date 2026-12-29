# 商构造 + $\mathbb{N}$ 的运算律 $\implies$ $\mathbb{Z}$ 是整环
`imp.int-ring` · 推出 · strong 边 · 根 `../`

`def.int` 整数 ℤ + `thm.nat-arith-laws` 自然数的运算律 + `prop.nat-well-order` 自然数的良序性 + `prop.nat-order-arithmetic` 自然数的序与运算 → `thm.int-ring` ℤ 是交换整环

乘法：先固定 $(c,d)$，设 $a + b' = a' + b =: s$。由 $\mathbb{N}$ 的分配律、交换律与结合律，
$$(ac+bd)+(a'd+b'c) = (a+b')c+(a'+b)d = sc+sd = (a'+b)c+(a+b')d = (a'c+b'd)+(ad+bc),$$
这恰是 $[ac+bd,\ ad+bc] = [a'c+b'd,\ a'd+b'c]$（等价关系的定义）：第一因子换代表元不改变乘积。乘法公式对两个因子对称（$\mathbb{N}$ 的交换律），所以第二因子换代表元同理；先换第一个、再换第二个，乘法良定义。

> 续见 proofs/imp.int-ring.3.md
