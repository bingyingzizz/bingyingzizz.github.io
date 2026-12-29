# Bézout 系数：把余数逐次回代
`imp.nt-euclid-bezout` · 推出 · strong 边 · 根 `../`

`thm.euclid-algorithm` 辗转相除法 + `prop.integer-divisibility-laws` 整除的基本性质 → `thm.bezout` Bézout 恒等式

辗转相除法已经给出最后一个非零余数 $d=\gcd(a,b)$ 的整数系数组合表示：$d=ua+vb$。若一个输入为零，直接取另一个数的绝对值也给出这种表示。

反过来，因 $d\mid a$ 且 $d\mid b$，由整除的线性组合性质，每个 $u'a+v'b$ 都是 $d$ 的倍数。又将上面的两个系数同乘任意整数，就得到 $d$ 的所有整数倍。因此 $\{u'a+v'b:u',v'\in\mathbb Z\}=d\mathbb Z$。
