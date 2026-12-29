# 由单位球恢复所有赋值比较
`imp.adic-valuation-points` · 推出 · strong 边 · 根 `../`

`def.adic-spectrum` 离散 Huber 对的谱 + `def.prime-ideal` 素理想 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `def.ring-valuation` 交换环上的赋值 + `def.valuation-ring` 赋值环 → `prop.adic-valuation-points` 离散 Huber 对的谱点与赋值环

赋值的支撑 $\mathfrak p=\{a:|a|=0\}$ 由强三角不等式和乘法性构成理想；因非零值相乘非零且单位的值为一，它是素理想。若 $a-b\in\mathfrak p$，两次强三角不等式给出 $|a|\le|b|$ 及反向不等式，故赋值降到 $A/\mathfrak p$，再以 $|a/b|=|a|/|b|$ 延拓到剩余域 $K=\operatorname{Frac}(A/\mathfrak p)$。于是一个点可记为 $(\mathfrak p,V)$，其中 $V=\{u\in K:|u|\le1\}$ 是包含 $A^+$ 的像的赋值环，即每个 $u\in K^\times$ 至少有 $u,u^{-1}$ 之一属于 $V$。

> 续见 proofs/imp.adic-valuation-points.2.md
