# 比较幂映射中具有相同像的整数
`imp.cyclic-model` · 推出 · strong 边 · 根 `../`

`prop.group-basic` 群的基本性质 + `thm.int-division` 整数的带余除法 + `prop.subgroup-test` 子群判据 + `def.group-order` 群的阶与元素的阶 → `prop.cyclic-model` 循环子群与元素的阶

若 $g$ 的阶为有限正整数 $n$，由整数带余除法写 $k=qn+r$，其中 $0\le r<n$。则 $g^k=(g^n)^qg^r=g^r$，由阶的最小性，$g^r=e$ 当且仅当 $r=0$。于是 $g^a=g^b$ 当且仅当 $n\mid a-b$，这既证明剩余类上的映射良定义，也证明它是双射。

> 续见 proofs/imp.cyclic-model.3.md
